// ---------- board game trophies: weekly, monthly and yearly, carried on the back of the winner's golf cart ----------
// A trophy goes to whoever gained the most ranking points in that week, month or year, counted separately for chess and Words.
const PERS=[['w','week','Weekly','bronze'],['m','month','Monthly','silver'],['y','year','Yearly','gold']];
const perKeys=(off=0)=>{const d=Date.now()+(globalThis.__skew||0)*1000;let Y,M,D;try{[Y,M,D]=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(d).split('-').map(Number)}catch{}if(!Y||!M||!D){const u=new Date(d);Y=u.getUTCFullYear();M=u.getUTCMonth()+1;D=u.getUTCDate()}
 const mi=Y*12+M-1-off;return{w:'W'+(Math.floor((Date.UTC(Y,M-1,D)/864e5+3)/7)-off),m:`${Math.floor(mi/12)}-${String(mi%12+1).padStart(2,'0')}`,y:String(Y-off)}};
const gpSlot=s=>Array.isArray(s)&&typeof s[0]=='string'&&s[0].length<10?[s[0],Math.round(num1(s[1],-9999,9999)??0),typeof s[2]=='string'&&s[2].length<10?s[2]:'',Math.round(num1(s[3],-9999,9999)??0)]:null;
const readGP=d=>{const o={};for(const k of['c','w']){o[k]={};for(const[p]of PERS){const s=gpSlot(d?.[k]?.[p]);if(s)o[k][p]=s}}return o};
const readTR=t=>[0,1,2].map(i=>int0(Array.isArray(t)?t[i]:0,999));
const readTK=t=>Array.isArray(t)?t.filter(x=>typeof x=='string'&&x.length<14).slice(-40):[];
function gpBump(p,k,d){const K=perKeys();p.gp=p.gp||readGP();for(const[per]of PERS){let s=p.gp[k][per];if(!s||s[0]!=K[per])s=[K[per],0,s?s[0]:'',s?s[1]:0];s[1]+=d;p.gp[k][per]=s}}
const gainOf=(c,k,per,key)=>{const s=c.gp?.[k]?.[per];return!s?null:s[0]==key?s[1]:s[2]==key?s[3]:null};
const perRows=(k,per,key)=>allRows().map(r=>({...r,g:gainOf(r,k,per,key)})).filter(r=>r.g>0).sort((a,b)=>b.g-a.g||(a.n<b.n?-1:1));
// when a week, month or year has ended, its winner's own game hands them the trophy, once
function trophySweep(){const p=ME.p;if(!p||!ME.db||!CARDS.ready)return;const prev=perKeys(1);let got=null;PERS.forEach(([per,nm,,metal],i)=>{for(const k of['c','w']){const id=k+per+prev[per];if(p.tk.includes(id))continue;const top=perRows(k,per,prev[per])[0];if(top&&top.me){p.tk.push(id);p.tk=p.tk.slice(-40);p.tr[i]++;p.eggs+=CR.trophy[i];got=`You won last ${nm}'s ${k=='c'?'chess':'Words'} trophy and ${crTxt(CR.trophy[i])}! The ${metal} cup is on the back of your golf cart.`}}});
 if(got){saveLocal();pushCloud();sound('win');say(got,7000);if(CART.g)cartTrophies(CART.g,p.tr)}}
// the cups: a small bronze one for a week, a silver one with handles for a month, a tall lidded gold one for a year
function mkTrophy(i){const g=new THREE.Group(),col=['#b87333','#dfe3e8','#f2c230'][i],m=new THREE.MeshPhongMaterial({color:col,specular:'#fff6d8',shininess:[40,110,130][i],emissive:col,emissiveIntensity:.16,side:THREE.DoubleSide}),wood=new THREE.MeshLambertMaterial({color:i==2?'#2a1810':'#3d2717'}),s=[.6,.82,1][i];
 const add=(geo,mat,x,y,z)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);g.add(o);return o};let y=0;
 if(i==2){add(new THREE.BoxGeometry(1.05,.22,1.05),wood,0,.11,0);add(new THREE.BoxGeometry(.82,.3,.82),wood,0,.37,0);add(new THREE.BoxGeometry(.5,.16,.02),m,0,.37,.42);y=.52}
 else if(i==1){add(new THREE.CylinderGeometry(.34,.4,.3,16),wood,0,.15,0);add(new THREE.CylinderGeometry(.35,.35,.05,16),m,0,.3,0);y=.32}
 else{add(new THREE.BoxGeometry(.5,.2,.5),wood,0,.1,0);y=.2}
 const prof=i==0?[[.2,0],[.2,.05],[.07,.12],[.06,.42],[.12,.5],[.3,.62],[.38,.9],[.4,1.15],[.37,1.15]]:[[.26,0],[.26,.05],[.1,.1],[.06,.2],[.11,.27],[.06,.34],[.06,.48],[.14,.55],[.3,.62],[.41,.8],[.45,1.05],[.42,1.22],[.46,1.27],[.43,1.27]];
 const cup=add(new THREE.LatheGeometry(prof.map(([r,h])=>new THREE.Vector2(r*s,h*s)),i?22:14),m,0,y,0),top=y+prof.at(-1)[1]*s;
 if(i){for(const sx of[-1,1]){const h=add(new THREE.TorusGeometry(.2*s,.035*s,6,14,Math.PI),m,sx*.44*s,y+.98*s,0);h.rotation.z=-sx*Math.PI/2}add(new THREE.TorusGeometry(.44*s,.03*s,6,22),m,0,y+.92*s,0).rotation.x=Math.PI/2}
 if(i==2){add(new THREE.SphereGeometry(.44*s,20,8,0,6.2832,0,1.45),m,0,top-.04,0).scale.y=.62;add(new THREE.CylinderGeometry(.05*s,.09*s,.14*s,10),m,0,top+.3*s,0);const f=add(new THREE.OctahedronGeometry(.13*s),m,0,top+.5*s,0);f.scale.y=1.5;add(new THREE.OctahedronGeometry(.07*s),new THREE.MeshPhongMaterial({color:'#c2182b',emissive:'#70101a',shininess:120}),0,y+.84*s,.43*s)}
 return g}
// up to five cups across the back deck of a cart, the grandest in the middle
function cartTrophies(g,tr){tr=readTR(tr);if(g.tro){g.remove(g.tro);g.tro.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}g.tro=null;g.trk=tr.join();const L=[];for(const[i,max]of[[2,2],[1,2],[0,3]])for(let n=0;n<Math.min(tr[i],max)&&L.length<5;n++)L.push(i);if(!L.length)return;
 const t=new THREE.Group(),xs=[0,-.95,.95,-1.8,1.8],zs=[.22,-.3,-.3,.22,.22];L.forEach((i,n)=>{const c=mkTrophy(i);c.position.set(L.length==2?(n?.8:-.8):xs[n],0,L.length<3?0:zs[n]);t.add(c)});t.position.set(0,2.97,(g.hz||3.8)-1.12);t.scale.setScalar(.8);g.add(t);g.tro=t}
function trophyBoard(b){const p=ME.p,now=perKeys(),prev=perKeys(1);b.append(el('h3','','Trophies'));b.append(el('p','','Whoever gains the most ranking points in a week, a month and a year wins that trophy, for chess and for Words separately: a bronze cup for the week, a silver cup for the month and a lidded gold cup for the year. Winners carry their cups on the back of their golf cart. Weeks run Monday to Sunday, New York time.'));
 for(const[k,gn]of[['c','Chess'],['w','Words']])for(const[per,nm]of PERS){const a=perRows(k,per,now[per]).slice(0,3),z=perRows(k,per,prev[per])[0];b.append(el('p','s',`${gn}, this ${nm}: ${a.length?a.map((r,i)=>`${i+1}. ${r.n} +${r.g}`).join(', '):'nobody has gained points yet'}. Last ${nm}: ${z?`${z.n} won with +${z.g}`:'no winner'}.`))}
 if(p)b.append(el('p','',`Your trophies: ${p.tr[0]} weekly, ${p.tr[1]} monthly, ${p.tr[2]} yearly.`))}
