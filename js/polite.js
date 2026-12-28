// ---------- keeping it clean: nothing obscene in public chat, or in the names players give themselves and their things ----------
// rude(s) says whether a piece of text has language that is not allowed; scrub(s) stars those words out of text from others.
const RUDE=(()=>{const rx=w=>[...w].map(c=>c+'+').join('');
 // found anywhere, even inside a longer word
 const any=['fuck','fuk','phuck','shit','cunt','nigger','nigga','faggot','bitch','asshole','arsehole','whore','slut','pussy','dildo','jizz','blowjob','handjob','cocksuck','dickhead','dickface','motherf','penis','vagina','porn','pedo','rapist','wanker','tits','titties','boobs','bastard','douchebag','jackass','dumbass','fatass','badass','nazi','hitler','kkk','milf'];
 // only as a whole word, because they sit inside ordinary words
 const whole=['ass','asses','arse','cock','cocks','dick','dicks','tit','cum','cums','fag','fags','twat','twats','rape','raped','raping','retard','retarded','kike','spic','chink','coon','dyke','wank','wanking','piss','pissed','pissing','anal','anus','prick','boob','clit','homo','tranny','hoe','hoes','sex','sexy','horny','milf','fap','stfu','gtfo','wtf','fu','fk','fck','fcuk','sht','btch','cnt','azz'];
 return{any:new RegExp(any.map(rx).join('|')),whole:new RegExp('^(?:'+whole.map(rx).join('|')+')$'),ok:/sh+i+t+a+k+e|sh+i+t+e|cockt|cocka|cocke|cockp|cockr|peacock|hancock|hitchcock|scunthorpe|matsushita|bitche?n|bastardize/g}})();
const LEET={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','8':'b','@':'a','$':'s','!':'i','|':'i','+':'t'};
function rudeWord(w){w=w.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'');if(/\p{L}|[@$!]/u.test(w))w=w.replace(/[013457 8@$!|+]/g,c=>LEET[c]||c);w=w.replace(/[^a-z]/g,'');if(!w||/^(assess|asses+s|as|pas+|tite|tit+le)$/.test(w)&&w!='asses')return false;return RUDE.whole.test(w)||RUDE.any.test(w.replace(RUDE.ok,' '))}
// split on spaces and on capitals in the middle (BigWord), try each piece, then the whole thing run together, which catches "s p a c e d" letters
function rude(s){s=String(s??'');if(!s.trim())return false;const T=s.split(/[\s_.\-,;:/\\*'"()]+/).flatMap(t=>[t,...t.split(/(?<=\p{Ll})(?=\p{Lu})/u)]).filter(Boolean);if(T.some(rudeWord))return true;const one=s.replace(/\s+/g,'');if(rudeWord(one)&&(T.length<=1||T.every(t=>t.length<3)))return true;
 // single letters with gaps between them: join each run and test it
 return(s.match(/(?:(?<![^\s])[^\s]{1,2}\s+){2,}[^\s]{1,2}(?![^\s])/g)||[]).some(r=>rudeWord(r.replace(/\s+/g,'')))}
function scrub(s){s=String(s??'');if(!rude(s))return s;const o=s.split(/(\s+)/).map(t=>/\s/.test(t)||!rude(t)?t:'*'.repeat(Math.min(t.length,8))).join('');return rude(o)?'***':o}
const RUDEMSG='That has language that is not allowed here.';
