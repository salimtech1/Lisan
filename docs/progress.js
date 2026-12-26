// Backward-compatible browser-local state; no identity or intention data.
export const blank=()=>({done:{},last:1,review:{},history:[],mistakes:{}});
export function normalizeProgress(raw){
 const value=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
 const result={...blank(),...value};
 for(const k of ['done','review','mistakes'])if(!result[k]||typeof result[k]!=='object'||Array.isArray(result[k]))result[k]={};
 if(!Array.isArray(result.history))result.history=[];
 if(!Number.isInteger(result.last)||result.last<1)result.last=1;
 return result;
}
export const questionKey=(lessonId,questionIndex)=>lessonId+':'+questionIndex;
export function recordAnswer(data,lessonId,questionIndex,answer,correct,now=Date.now()){
 const key=questionKey(lessonId,questionIndex);
 if(answer===correct)delete data.mistakes[key];
 else data.mistakes[key]={lessonId,questionIndex,answer,attempts:(data.mistakes[key]?.attempts||0)+1,date:now};
 return data;
}
export function queuedQuestions(data,lessons){
 return Object.entries(data.mistakes).map(([key,entry])=>{
   const lesson=lessons.find(l=>l.id===entry.lessonId),q=lesson?.quiz[entry.questionIndex];
   return q?{key,lesson,q,questionIndex:entry.questionIndex}:null;
 }).filter(Boolean).sort((a,b)=>a.lesson.id-b.lesson.id||a.questionIndex-b.questionIndex);
}
