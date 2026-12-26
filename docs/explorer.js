// Word annotations are original concise study explanations based on the linked Quranic Arabic Corpus
// morphology entries. A null root signifies a particle, pronoun, or proper name not assigned a root here.
// Attached particles/pronouns are explained within their written word, not counted as standalone tokens.
const A=(ar,roman,meaning,root,grammar,note,position)=>({ar,roman,meaning,root,grammar,note,position});
const R=(ref,title,words,gloss)=>({ref,title,words,gloss,arabic:words.map(w=>w.ar).join(' ')});
const lord=(pos)=>A('رَبِّ','rabbi','My Lord','ر ب ب','Noun in direct address + possessive suffix','The omitted yāʾ of “my” is indicated by kasra. This is an invocation.',pos);
const god=(word,roman,grammar,position)=>A(word,roman,'Allah',null,grammar,'The divine name is kept as a proper name; no root is assigned in this study aid.',position);
const forMe=pos=>A('لِي','lī','for me',null,'Preposition + attached pronoun','Li- means “for” here; -ī is the first-person singular pronoun.',pos);
const merciful=(ar,roman,meaning,pos)=>A(ar,roman,meaning,'ر ح م','Definite masculine adjective, genitive','One of the divine names associated with the root for mercy. Consult tafsir for its fuller significance.',pos);
export const passages=[
R('1:1','Al-Fātiḥah · In the name of Allah',[
 A('بِسْمِ','bismi','in the name','س م و','Prefixed preposition + genitive noun','Bi- is a preposition and has no root of its own; ism is a noun. The Corpus assigns its noun root s-m-w.',1),
 god('اللَّهِ','llāhi','Genitive proper noun',2),
 merciful('الرَّحْمَٰنِ','ar-raḥmāni','the All-Compassionate',3),
 merciful('الرَّحِيمِ','ar-raḥīmi','the Merciful',4)
],'In Allah’s name, the All-Compassionate, the Merciful.'),
R('1:2','Al-Fātiḥah · Praise',[
 A('الْحَمْدُ','al-ḥamdu','praise','ح م د','Definite noun, nominative','Al- marks definiteness; ḥamd denotes praise.',1),
 A('لِلَّهِ','lillāhi','for Allah',null,'Prefixed preposition + genitive proper noun','Li- means “for” or “to” here. Allah is a proper name; no root is assigned.',2),
 A('رَبِّ','rabbi','Lord','ر ب ب','Genitive noun','This noun stands in an iḍāfa (of-relationship) with the next word.',3),
 A('الْعَالَمِينَ','al-ʿālamīn','the worlds','ع ل م','Definite plural noun, genitive','It completes the expression “Lord of the worlds.”',4)
],'Praise is due to Allah, Lord of the worlds.'),
R('1:3','Al-Fātiḥah · Mercy',[
 merciful('الرَّحْمَٰنِ','ar-raḥmāni','the All-Compassionate',1),
 merciful('الرَّحِيمِ','ar-raḥīmi','the Merciful',2)
],'The All-Compassionate, the Merciful.'),
R('1:4','Al-Fātiḥah · Day of Judgment',[
 A('مَالِكِ','māliki','master / owner','م ل ك','Active participle, genitive','A form related to ownership and mastery; it begins an iḍāfa here.',1),
 A('يَوْمِ','yawmi','day','ي و م','Genitive noun','The day is described by the following noun in an iḍāfa.',2),
 A('الدِّينِ','ad-dīni','judgment / reckoning here','د ي ن','Definite noun, genitive','Dīn has other senses in other contexts. Here it relates to judgment.',3)
],'Master of the Day of Judgment.'),
R('1:5','Al-Fātiḥah · Worship and help',[
 A('إِيَّاكَ','iyyāka','You, emphasized object',null,'Independent second-person object pronoun','Moving this pronoun before the verb emphasizes who is worshipped.',1),
 A('نَعْبُدُ','naʿbudu','we worship','ع ب د','Imperfect verb, first-person plural','Na- shows the subject “we” here. The root relates to worship and servitude.',2),
 A('وَإِيَّاكَ','wa iyyāka','and You, emphasized object',null,'Prefixed conjunction + object pronoun','Wa- connects the phrases; iyyāka is the object pronoun.',3),
 A('نَسْتَعِينُ','nastaʿīnu','we seek help','ع و ن','Form X imperfect verb, first-person plural','The form here conveys seeking help; na- marks “we.”',4)
],'You alone we worship, and from You alone we seek help.'),
R('1:6','Al-Fātiḥah · Guidance',[
 A('اهْدِنَا','ihdinā','guide us','ه د ي','Imperative + attached object pronoun','The imperative is a request in this supplication; -nā refers to “us.”',1),
 A('الصِّرَاطَ','aṣ-ṣirāṭa','the path','ص ر ط','Definite noun, accusative','This is the path for which guidance is requested.',2),
 A('الْمُسْتَقِيمَ','al-mustaqīma','straight / upright','ق و م','Form X active participle, accusative','It describes the preceding noun and agrees with it in definiteness and case.',3)
],'Guide us to the straight path.'),
R('112:1','Al-Ikhlāṣ · Oneness',[
 A('قُلْ','qul','say','ق و ل','Imperative, second-person masculine singular','An instruction to speak.',1),
 A('هُوَ','huwa','he',null,'Independent third-person singular pronoun','This is a pronoun, not a root-derived word.',2),
 god('اللَّهُ','llāhu','Nominative proper noun',3),
 A('أَحَدٌ','aḥadun','One','أ ح د','Indefinite masculine noun, nominative','The word means One in this verse; tafsir explains the significance.',4)
],'Say: He is Allah, One.'),
R('112:2','Al-Ikhlāṣ · Al-Ṣamad',[
 god('اللَّهُ','allāhu','Nominative proper noun',1),
 A('الصَّمَدُ','aṣ-ṣamadu','the One on whom all depend','ص م د','Definite masculine noun, nominative','This divine name has rich meanings beyond a brief gloss; refer to trusted tafsir.',2)
],'Allah, on whom all depend.'),
R('112:3','Al-Ikhlāṣ · Negation',[
 A('لَمْ','lam','did not',null,'Negative particle','It negates an imperfect verb with a past-time sense and governs the jussive form.',1),
 A('يَلِدْ','yalid','beget','و ل د','Active imperfect verb, third-person singular, jussive','In context lam negates this action.',2),
 A('وَلَمْ','wa lam','and did not',null,'Prefixed conjunction + negative particle','Wa- joins the second negation to the first.',3),
 A('يُولَدْ','yūlad','be begotten','و ل د','Passive imperfect verb, third-person singular, jussive','The same root appears in the earlier verb, but this form is passive.',4)
],'He did not beget, nor was He begotten.'),
R('112:4','Al-Ikhlāṣ · None equal',[
 A('وَلَمْ','wa lam','and not',null,'Conjunction + negative particle','Lam governs the following verb.',1),
 A('يَكُنْ','yakun','be / exist','ك و ن','Imperfect verb, third-person singular, jussive','With lam it expresses negation; the weak verb changes form.',2),
 A('لَهُ','lahu','for Him',null,'Preposition + attached third-person pronoun','Li- joins the pronoun -hu; no lexical root is assigned.',3),
 A('كُفُوًا','kufuwan','an equal / equivalent','ك ف أ','Indefinite noun, accusative','It conveys equivalence in this verse; the Corpus assigns the root k-f-ʾ.',4),
 A('أَحَدٌ','aḥadun','anyone / one','أ ح د','Indefinite noun, nominative','In this negative context it means anyone.',5)
],'And no one is equal to Him.'),
R('20:114','Ṭā-Hā · Dua for knowledge (excerpt)',[
 lord(15),
 A('زِدْنِي','zidnī','increase me','ز ي د','Imperative + attached first-person object pronoun','Zid is the request for increase; -nī refers to me.',16),
 A('عِلْمًا','ʿilman','knowledge','ع ل م','Indefinite noun, accusative','The root relates to knowing and knowledge.',17)
],'My Lord, grant me more knowledge.'),
R('20:25','Ṭā-Hā · Dua of Mūsā (excerpt)',[
 lord(2),A('اشْرَحْ','ishraḥ','expand','ش ر ح','Imperative, second-person masculine singular','Used here as a request in supplication.',3),forMe(4),
 A('صَدْرِي','ṣadrī','my chest','ص د ر','Accusative noun + possessive pronoun','The -ī suffix carries the meaning “my.”',5)
],'My Lord, expand my chest for me.'),
R('20:26','Ṭā-Hā · Ease',[
 A('وَيَسِّرْ','wa yassir','and ease','ي س ر','Conjunction + Form II imperative','The doubled consonant marks the Form II pattern; here it is a request.',1),forMe(2),
 A('أَمْرِي','amrī','my task','أ م ر','Accusative noun + possessive pronoun','The -ī suffix marks the first-person possessive.',3)
],'And make my task easy.'),
R('20:27','Ṭā-Hā · Speech',[
 A('وَاحْلُلْ','waḥlul','and untie','ح ل ل','Conjunction + imperative','Wa- links the request; the verb asks for releasing or loosening.',1),
 A('عُقْدَةً','ʿuqdatan','a knot','ع ق د','Indefinite feminine noun, accusative','The noun is the object of the request to untie.',2),
 A('مِنْ','min','from',null,'Preposition','Min governs the noun or phrase after it.',3),
 A('لِسَانِي','lisānī','my tongue','ل س ن','Genitive noun + possessive pronoun','The -ī suffix indicates “my.”',4)
],'And untie a knot from my tongue.'),
R('20:28','Ṭā-Hā · Understanding',[
 A('يَفْقَهُوا','yafqahū','so they understand','ف ق ه','Imperfect verb, third-person masculine plural, jussive','The suffix marks a plural subject; the clause expresses the intended result.',1),
 A('قَوْلِي','qawlī','my words / speech','ق و ل','Accusative verbal noun + possessive pronoun','Qawl is speech or saying; -ī indicates “my.”',2)
],'So they understand my words.')
];
export const lookup=ref=>passages.find(p=>p.ref===ref);
export const morphologyUrl=(ref,position)=>'https://corpus.quran.com/wordmorphology.jsp?location=('+ref+':'+position+')';
