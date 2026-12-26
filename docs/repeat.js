/* Device-only speech and temporary learner recording. No account, network call,
 * recognition service, upload, scoring or storage. Injectable dependencies allow
 * testing without ever using a real microphone. */
export const localArabicVoice = voices => (voices || []).find(v =>
  v?.localService === true && /^ar(?:[-_]|$)/i.test(String(v.lang || ''))
) || null;
export function speakLocal(word, synth=globalThis.speechSynthesis, Utterance=globalThis.SpeechSynthesisUtterance, callbacks={}){
  const fail=message=>{callbacks.error?.(message);return false;};
  if(!synth||!Utterance)return fail('No device-local Arabic voice found. Use the Quran.com listening link.');
  let voice;try{voice=localArabicVoice(synth.getVoices())}catch{return fail('The device voice is unavailable. Use Quran.com.')}
  if(!voice)return fail('No device-local Arabic voice found. Use Quran.com to hear the verse.');
  try{
    const utterance=new Utterance(word);
    // Never leave voice unset or use a remote voice fallback.
    utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=.78;
    utterance.onstart=()=>callbacks.start?.();
    utterance.onend=()=>callbacks.end?.();
    utterance.onerror=()=>callbacks.error?.('The local voice could not speak this word. Use Quran.com.');
    synth.cancel?.();synth.speak(utterance);return true;
  }catch{return fail('The local voice could not speak this word. Use Quran.com.');}
}
function mediaError(e){
  switch(e?.name){
    case 'NotAllowedError': case 'SecurityError': return 'Microphone permission wasn’t granted. You can still listen, or enable access in your browser and try again.';
    case 'NotFoundError': case 'DevicesNotFoundError': return 'No microphone was found. Connect one or practice aloud without recording.';
    case 'NotReadableError': case 'AbortError': return 'The microphone may be unavailable or in use. Try again after checking your device.';
    case 'NotSupportedError': return 'This browser does not support the recording format. Try another current browser or repeat aloud.';
    default:return 'Recording could not start. Check your browser and microphone settings and try again.';
  }
}
export function createRecorder({
 mediaDevices=globalThis.navigator?.mediaDevices,
 Recorder=globalThis.MediaRecorder,
 BlobType=globalThis.Blob,
 urls=globalThis.URL,
 secure=globalThis.isSecureContext===true,
 onChange=()=>{},
 setTimer=globalThis.setTimeout.bind(globalThis),
 clearTimer=globalThis.clearTimeout.bind(globalThis),
 maxMs=15000,requestMs=20000
}={}){
  let state={status:'idle',message:'Ready when you are. Nothing is recorded yet.',url:null};
  let stream=null,rec=null,parts=[],timer=null,generation=0;
  const supported=()=>!!(secure&&mediaDevices?.getUserMedia&&Recorder&&BlobType&&urls?.createObjectURL&&urls?.revokeObjectURL);
  const update=(status,message,url=state.url)=>{state={status,message,url};onChange({...state});};
  const clearTimeouts=()=>{if(timer!==null){clearTimer(timer);timer=null}};
  const stopTracks=s=>{try{s?.getTracks?.().forEach(t=>{try{t.stop()}catch{}})}catch{}};
  const release=()=>{const s=stream;stream=null;stopTracks(s)};
  const revoke=()=>{if(state.url){try{urls.revokeObjectURL(state.url)}catch{}state={...state,url:null}}};
  // Abandon any recording or pending permission, release every track, invalidate late callbacks.
  function clear(message='Ready when you are. Nothing is recorded yet.'){
    generation++;clearTimeouts();const old=rec;rec=null;parts=[];
    try{if(old&&old.state!=='inactive')old.stop()}catch{}
    release();revoke();update('idle',message,null);
  }
  function stop(){
    if(state.status==='requesting'){clear('Microphone request cancelled.');return;}
    if(state.status!=='recording')return;
    clearTimeouts();const activeRec=rec;update('stopping','Finishing your temporary recording…',null);
    try{if(activeRec&&activeRec.state!=='inactive')activeRec.stop();else{clear('No recording is available. Try again.');return;}}
    catch{clear();update('error','Could not finish recording. Try again.',null);return;}
    // Recorder dataavailable/stop events can finish asynchronously. No mic remains open.
    release();
    // Never leave a stuck finalization state if the browser drops the stop event.
    if(state.status==='stopping')timer=setTimer(()=>{clear('Recording did not finish. Please try again.');},2500);
  }
  async function start(){
    if(['requesting','recording','stopping'].includes(state.status))return;
    clear();if(!supported()){update('error',secure?'Recording is not supported in this browser. You can still repeat aloud.':'Microphone practice requires a secure HTTPS page.',null);return;}
    const token=generation;update('requesting','Allow microphone access if you want to record. You can cancel.',null);
    timer=setTimer(()=>{if(token===generation&&state.status==='requesting')clear('Microphone request timed out. Tap Record to try again.');},requestMs);
    let acquired;
    try{
      // This is run only from the learner's intentional Record click.
      acquired=await mediaDevices.getUserMedia({audio:true,video:false});
      if(token!==generation||state.status!=='requesting'){stopTracks(acquired);return;}
      clearTimeouts();stream=acquired;
      if(!acquired?.getAudioTracks?.().length)throw Object.assign(new Error('No audio track'),{name:'NotFoundError'});
      const preferred=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'];
      let mime;try{mime=preferred.find(t=>Recorder.isTypeSupported?.(t))}catch{}
      rec=mime?new Recorder(acquired,{mimeType:mime}):new Recorder(acquired);
      const current=rec;parts=[];
      rec.ondataavailable=e=>{if(token===generation&&rec===current&&e.data?.size)parts.push(e.data)};
      rec.onerror=()=>{if(token===generation&&rec===current){clear();update('error','Recording was interrupted. Check your microphone and try again.',null)}};
      rec.onstop=()=>{
        if(token!==generation||rec!==current)return;
        clearTimeouts();release();rec=null;
        const captured=parts;parts=[];
        if(!captured.length){update('error','No audio was captured. Try recording again.',null);return;}
        try{
          const blob=new BlobType(captured,{type:current.mimeType||captured[0]?.type||'audio/webm'});
          if(!blob.size){update('error','No audio was captured. Try recording again.',null);return;}
          revoke();const url=urls.createObjectURL(blob);
          update('ready','Recording stopped. Play it back and compare for yourself.',url);
        }catch{update('error','This recording could not be played back. Please try again.',null);}
      };
      acquired.getAudioTracks().forEach(t=>t.addEventListener?.('ended',()=>{if(token===generation&&state.status==='recording')stop()}));
      current.start();
      update('recording','Recording… Stop when finished (maximum 15 seconds).',null);
      timer=setTimer(()=>{if(token===generation&&state.status==='recording')stop()},maxMs);
    }catch(e){
      if(token!==generation){stopTracks(acquired);return;}
      clear();stopTracks(acquired);update('error',mediaError(e),null);
    }
  }
  return {start,stop,clear,supported,getState:()=>({...state})};
}
