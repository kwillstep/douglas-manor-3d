// ---- softball at Memorial Field: the diamond's place in town, teams, the menu, the board by the backstop and the game itself
const SBF={H:[1444,1402],d:[.515,.857],board:null,pick:0,at:0};
const sbSave=f=>{if(!ME.p)return;const s={...ME.p.sb,ro:[...ME.p.sb.ro],gr:ME.p.sb.gr.map(g=>[...g])};f(s);s.t=Date.now();ME.p.sb=s;saveLocal();pushCloud()};
const sbCards=()=>{const M=new Map();for(const[id,c]of CARDS)if(id!=ME.id&&c.sb)M.set(id,{n:c.n,sb:c.sb});if(ME.p&&ME.id)M.set(ME.id,{n:ME.p.handle,sb:ME.p.sb,me:1});return M};
const sbName=s=>rude(s)?'Team':s;
const SBT=['The Weeping Beech','Virginia Variety','Scobee Diner','Manor Market','Napoli Pizza','Patrick’s Pub'],SBPOS=['Pitcher','First base','Second base','Shortstop','Third base','Left field','Center field','Right field'];
// six set teams of eight. A spot belongs to whoever claimed it first; results are the games the players' cards agree on.
function sbTeams(){const M=sbCards(),T=SBT.map((name,i)=>({id:i+1,name,pos:Array(8).fill(null),mem:[],w:0,l:0,me:false,full:false}));
 const C=[...M].filter(([,c])=>c.sb.tm>=1&&c.sb.tm<=6).sort((a,b)=>a[1].sb.jt-b[1].sb.jt||(a[0]<b[0]?-1:1));
 for(const[id,c]of C){const t=T[c.sb.tm-1];if(t.pos[c.sb.ps]==null&&!t.mem.includes(id)){t.pos[c.sb.ps]=id;t.mem.push(id);if(id==ME.id)t.me=true}}
 let filled=0,on=false;for(const t of T){filled+=t.mem.length;t.full=t.mem.length==8}
 const seen=new Set();for(const[,c]of M){if(c.sb.ss)on=true;for(const g of c.sb.gr){if(seen.has(g[0]))continue;seen.add(g[0]);const a=T[g[1]-1],b=T[g[2]-1];if(!a||!b||a==b||g[3]==g[4])continue;if(g[3]>g[4]){a.w++;b.l++}else{b.w++;a.l++}}}
 return{M,T,on,filled}}
const sbMine=()=>{if(!ME.p||!ME.id)return null;return sbTeams().T.find(t=>t.me)||null};
const sbRank=T=>[...T].sort((a,b)=>b.w-a.w||a.l-b.l||a.id-b.id);
function sbSync(){if(!ME.p||!ME.id)return;const{M,T,filled}=sbTeams(),s=ME.p.sb;SBF.inv=null;
 if(!s.tm){const v=[...M].find(([id,c])=>id!=ME.id&&c.sb.ro.includes(ME.id)&&c.sb.tm&&!T[c.sb.tm-1].full&&T[c.sb.tm-1].mem.includes(id));if(v){const t=T[v[1].sb.tm-1];SBF.inv={by:v[1].n,t};if(SBF.told!=v[0]+t.id){SBF.told=v[0]+t.id;say(`${v[1].n} invited you to play softball for ${t.name}. Open Softball at Memorial Field to pick a position.`,6500)}}}
 if(s.tm&&!T[s.tm-1]?.me){sbSave(x=>{x.tm=0});say('Someone else took that spot first. Pick another position.',4500);return}
 if(filled==48&&s.tm&&!s.ss){sbSave(x=>{x.ss=Date.now()});say('Every team is full. The softball season has started!',6000);sound('win')}}
function openSoft(){if(GM.on)return;if(!ME.p)return signUp(true);watchGames();sbSync();const b=openSheet('soft','Softball at Memorial Field'),{M,T,on,filled}=sbTeams(),s=ME.p.sb,mine=T.find(t=>t.me),btn=(par,t,sub,f)=>{const k=el('button','',t);if(sub)k.append(el('span','',sub));k.onclick=f;par.append(k);return k};
 b.append(el('p','','Slow-pitch softball, three innings. Everyone in a game plays at once and sees the field from their own spot: the batter from the plate, each fielder from behind their position. At bat, slide a finger over the plate to place your bat and press Swing. In the field, drag to run to the ball, then tap a base to throw.'));
 const r=el('div','lv');btn(r,'Batting practice','Twelve pitches',()=>startGame('s',{bot:0,mode:'bat'},0));btn(r,'Fielding practice','Ten balls in play',()=>startGame('s',{bot:0,mode:'field'},0));btn(r,'Play the house team','You against the Douglaston Nine; teammates can join you',()=>startGame('s',{bot:0,mode:'live',house:1,solo:1},0));btn(r,'Open a game','Your teammates join your side, anyone else the other; then you press Play ball',()=>startGame('s',{bot:0,mode:'live'},0));b.append(r);
 b.append(el('h3','','Games to join'));const OG=softOpen();if(!OG.length)b.append(el('p','s','No games are open right now. Open one and others can join.'));else{const g=el('div','lv gl');for(const[id,d]of OG){const row=el('div','wtr');row.append(el('b','',`${sbName(String(d.n?.[0]||'Home')).slice(0,22)} v ${sbName(String(d.n?.[1]||'Visitors')).slice(0,22)}${d.s[7]?' · inning '+((d.s[0]>>1)+1):' · not started'}`));btn(row,'Join','',()=>startGame('s',{bot:0,mode:'live',join:id},0));g.append(row)}b.append(g)}
 b.append(el('h3','','Your team'));b.append(el('p','s',on?'The season is on. Games between two league teams count in the standings.':`The season starts when all six teams are full: ${filled} of 48 spots are taken. Until then every game is a warm-up.`));
 const roster=t=>{const g=el('div','lv gl');t.pos.forEach((id,k)=>{const row=el('div','wtr');row.append(el('b','',`${SBPOS[k]}: ${id?(M.get(id)?.n||'A player')+(id==ME.id?' (you)':''):'open'}`));if(id&&id!=ME.id&&CARDS.has(id))btn(row,'Profile','',()=>openProfile(id));if(!id&&!mine)btn(row,'Take it','',()=>{sbSave(x=>{x.tm=t.id;x.ps=k;x.jt=Date.now();x.ro=[]});SBF.pick=0;openSoft();say(`You are on ${t.name}! Invite others to join your team.`,5000)});g.append(row)});return g};
 if(mine){b.append(el('p','',`You play ${SBPOS[mine.pos.indexOf(ME.id)].toLowerCase()} for ${mine.name}. Team record ${mine.w}–${mine.l}.`));if(!mine.full){b.append(el('h3','',`Invite others to join ${mine.name}`));const taken=new Set(T.flatMap(t=>t.mem)),here=new Set([...players.values()].map(p=>p.ui).filter(Boolean)),C=[...M].filter(([id])=>id!=ME.id&&!taken.has(id)).sort((x,y)=>here.has(y[0])-here.has(x[0])).slice(0,24);
   if(!C.length)b.append(el('p','s','Everyone who has signed up in town is already on a team. Tell your neighbors to come and sign up.'));else{b.append(el('p','s',`${8-mine.mem.length} spots are still open. An invited player gets a message and picks one of your open positions.`));const g=el('div','lv gl');for(const[id,c]of C){const row=el('div','wtr'),done=s.ro.includes(id);row.append(el('b','',c.n+(here.has(id)?' · in town now':'')));btn(row,done?'Invited':'Invite','',()=>{if(done)return;sbSave(x=>{x.ro.push(id);x.ro=x.ro.slice(-14)});say(`${c.n} has been invited.`,2400);openSoft()});g.append(row)}b.append(g)}}
  b.append(el('h3','','Roster'));b.append(roster(mine));const d=el('div','lv');btn(d,'Leave the team','Your spot opens for someone else',()=>{sbSave(x=>{x.tm=0;x.ro=[]});openSoft()});b.append(d)}
 else{if(SBF.inv){const v=SBF.inv;b.append(el('p','',`${v.by} has invited you to play for ${v.t.name}.`));const d0=el('div','lv');btn(d0,'See the open positions','',()=>{SBF.pick=v.t.id;openSoft()});b.append(d0)}b.append(el('p','','Pick a team, then take one of its open positions.'));const d=el('div','lv');for(const t of T)btn(d,t.name,t.full?'Full':`${8-t.mem.length} of 8 spots open`,()=>{if(t.full)return say(`${t.name} is full.`,2600);SBF.pick=SBF.pick==t.id?0:t.id;openSoft()});b.append(d);const t=T[SBF.pick-1];if(t&&!t.full){b.append(el('h3','',t.name));b.append(roster(t))}}
 softBoards(b,M,T)}
// uniforms: shirt, cap, lettering and the word across the shirt; 0 is a side with no league team
const SBU=[{s:'#8a9299',c:'#5d656c',t:'#fff',n:''},{s:'#2f6b3a',c:'#1f4a28',t:'#f3efdc',n:'BEECH'},{s:'#c0392b',c:'#8e2319',t:'#fff',n:'VIRGINIA'},{s:'#2a5db0',c:'#1b3f7c',t:'#fff',n:'SCOBEE'},{s:'#e08a1e',c:'#9a5a0c',t:'#2b1a05',n:'MARKET'},{s:'#f1ede0',c:'#b3261e',t:'#1e7a3c',n:'NAPOLI'},{s:'#26262b',c:'#d9a521',t:'#e9b63b',n:'PATRICK’S'}];
const sbShort=n=>n.replace(/^The /,'');
function sbRecent(M){const seen=new Map();for(const[,c]of M)for(const g of c.sb.gr)if(!seen.has(g[0])&&SBT[g[1]-1]&&SBT[g[2]-1])seen.set(g[0],g);return[...seen.values()].sort((a,b)=>b[5]-a[5]).slice(0,6)}
function softBoards(b,M,T){const{on}=sbTeams();if(!on){b.append(el('h3','','Sign up for the upcoming season'));lbTable(b,['','Team','Spots open'],T.map(t=>({me:t.me,c:[t.name,t.full?'Full':8-t.mem.length]})),'');b.append(el('p','s','The season will begin when all spots are filled.'))}
 else{b.append(el('h3','','League standings'));lbTable(b,['','Team','Won','Lost'],sbRank(T).map(t=>({me:t.me,c:[t.name,t.w,t.l]})),'');b.append(el('h3','','Recent scores'));const G=sbRecent(M);if(!G.length)b.append(el('p','s','No league games have been played yet.'));else{const g=el('div','lv gl');for(const r of G)g.append(el('p','',`${SBT[r[1]-1]} ${r[3]}, ${SBT[r[2]-1]} ${r[4]}`));b.append(g)}}
 const R=[...M].map(([id,c])=>({id,n:c.n,me:c.me,...c.sb})),tm=id=>{const t=T.find(t=>t.mem.includes(id));return t?t.name:'—'};
 b.append(el('h3','','Batting leaders'));lbTable(b,['','Player','Team','At bats','Hits','Home runs','Average'],R.filter(r=>r.ab).sort((x,y)=>y.h-x.h||x.ab-y.ab).slice(0,15).map(r=>({me:r.me,c:[r.n,tm(r.id),r.ab,r.h,r.hr,(r.h/r.ab).toFixed(3).replace(/^0/,'')]})),'Nobody has batted in a game yet.');
 b.append(el('h3','','Practice bests'));lbTable(b,['','Player','Batting points','Fielding outs'],R.filter(r=>r.bb||r.fb).sort((x,y)=>y.bb+y.fb*2-x.bb-x.fb*2).slice(0,15).map(r=>({me:r.me,c:[r.n,r.bb,r.fb+' of 10']})),'No practice scores yet.')}
// the green scoreboard beside the backstop: standings and the leading hitters, repainted when they change
function softBoard(){if(SBF.board||typeof sc=='undefined'||!sc||typeof townY!='function')return;const k=document.createElement('canvas');k.width=640;k.height=480;const tex=new THREE.CanvasTexture(k);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 const p=[1412.1,1407.2],z=townY(p[0],p[1]),ry=Math.atan2(.987,.161),g=new THREE.Group(),m=new THREE.Mesh(new THREE.PlaneGeometry(13,9.75),new THREE.MeshBasicMaterial({map:tex})),back=new THREE.Mesh(new THREE.BoxGeometry(13.6,10.4,.3),new THREE.MeshLambertMaterial({color:'#1b3324'}));m.position.set(0,9.4,.2);back.position.set(0,9.4,0);g.add(back,m);for(const x of[-5.6,5.6]){const q=new THREE.Mesh(new THREE.BoxGeometry(.5,14.6,.5),new THREE.MeshLambertMaterial({color:'#1b3324'}));q.position.set(x,7.3,-.3);g.add(q)}g.position.set(p[0],z,-p[1]);g.rotation.y=ry;sc.add(g);SBF.board={g:k.getContext('2d'),tex,sig:''}}
function softPaint(){const B=SBF.board;if(!B)return;const{M,T:T0,on}=sbTeams(),T=on?sbRank(T0):T0,G=on?sbRecent(M).slice(0,4):[],sig=JSON.stringify([on,T.map(t=>[t.id,t.w,t.l,t.mem.length]),G]);if(sig===B.sig)return;B.sig=sig;const g=B.g,w=640,h=480;
 g.fillStyle='#1f4a30';g.fillRect(0,0,w,h);g.strokeStyle='#e9e4cf';g.lineWidth=5;g.strokeRect(9,9,w-18,h-18);g.fillStyle='#f3efdc';g.textBaseline='middle';g.textAlign='center';g.font='700 38px Georgia,serif';g.fillText('MEMORIAL FIELD SOFTBALL',w/2,44);g.font='700 24px Georgia,serif';g.fillStyle='#e9b63b';g.fillText(on?'LEAGUE STANDINGS':'SIGN UP FOR UPCOMING SEASON',w/2,84);
 g.font='700 24px "Courier New",monospace';g.fillStyle='#f3efdc';g.textAlign='left';g.fillText('TEAM',34,124);g.textAlign='right';if(on){g.fillText('W',w-110,124);g.fillText('L',w-44,124)}else g.fillText('SPOTS OPEN',w-34,124);g.fillRect(30,140,w-60,3);
 T.forEach((t,i)=>{const y=(on?162:170)+i*(on?30:38);g.textAlign='left';g.fillText(t.name.toUpperCase(),34,y);g.textAlign='right';if(on){g.fillText(t.w,w-110,y);g.fillText(t.l,w-44,y)}else g.fillText(t.full?'FULL':8-t.mem.length,w-34,y)});
 g.textAlign='center';if(!on){g.fillStyle='#e9b63b';g.font='700 21px Georgia,serif';g.fillText('THE SEASON WILL BEGIN',w/2,414);g.fillText('WHEN ALL SPOTS ARE FILLED',w/2,442)}
 else{g.fillStyle='#e9b63b';g.font='700 20px Georgia,serif';g.fillText('RECENT SCORES',w/2,352);g.fillStyle='#f3efdc';g.font='700 19px "Courier New",monospace';if(!G.length)g.fillText('NO GAMES PLAYED YET',w/2,384);G.forEach((r,i)=>g.fillText(`${sbShort(SBT[r[1]-1]).toUpperCase()} ${r[3]}  ${sbShort(SBT[r[2]-1]).toUpperCase()} ${r[4]}`,w/2,380+i*24))}B.tex.needsUpdate=true}
function softTick(t){if(t-SBF.at<300)return;SBF.at=t;const e=$('sbb');if(e){const d=Math.hypot(me.u-SBF.H[0],me.v-SBF.H[1]),ok=d<130&&!up&&!GM.on&&!TN.on&&!SL.on&&!F.on&&!CART.on&&sheet.hidden;if(e.hidden==ok)e.hidden=!ok}
 if(t-(softTick.s||0)>4000){softTick.s=t;softBoard();softPaint();sbSync()}}
// ---- the live game. One player hosts and owns the score; everyone else at the field can join either side. The host's packet (sg) carries the state, each guest's packet (sp) carries what that player did.
const LG={sp:new Map(),sg:new Map(),out:null,sent:'',at:0};
const softBits=()=>LG.out;
function hearSoft(id,p,sg,sp){if(sg&&typeof sg=='object'&&Number.isFinite(sg.i)&&Array.isArray(sg.s))LG.sg.set(id,sg);else LG.sg.delete(id);if(sp&&typeof sp=='object'&&Number.isFinite(sp.i))LG.sp.set(id,sp);else LG.sp.delete(id);const G=GM.g;if(G&&G.kind=='s'&&G.hear)G.hear(id)}
const softOpen=()=>[...LG.sg].filter(([id,g])=>players.has(id)&&g.s[8]<-1&&g.m=='live');
function softGame(o){const vs=o.vs,mode=vs.mode||'live',host=!vs.join,INN=vs.inn||3,MAXI=5,HRD=235,MY=typeof myPeer=='string'&&myPeer?myPeer:'me';
 const G={kind:'s',title:mode=='bat'?'Batting practice':mode=='field'?'Fielding practice':'Softball',vs,me:0,id:o.id,hist:[],over:null,quiet:false,tLast:Date.now(),anim:1,note:'',drag:false,aim:null,pa:null,play:null,pick:null,fast:0};vs.name=G.title;
 const R=Math.random,gs=()=>{let u=0;for(let i=0;i<4;i++)u+=R();return(u-2)*1.73},cl=(v,a,b)=>Math.max(a,Math.min(b,v)),now=()=>performance.now();
 const CODE={F:'Caught for the out',O:'Out at the base',S:'Single',D:'Double',T:'Triple',H:'Home run!',K:'Strike three',W:'Ball four: take your base'},acc={ab:0,h:0,hr:0},tmine=sbMine(),myName=tmine?tmine.name:ME.p.handle,pref=new Map([[MY,tmine?tmine.pos.indexOf(ME.id):-1]]);
 const BS=[[0,0],[42.43,42.43],[0,84.85],[-42.43,42.43]],F0=[[0,43],[44,58],[22,84],[-22,84],[-44,58],[-110,160],[0,200],[110,160]],FN=['pitcher','first base','second base','shortstop','third base','left field','center field','right field'],ORDER=[0,3,6,1,5,2,7,4];
 // ---- the state the host owns
 let N=host?{i:G.id,m:mode,n:[myName,vs.house?'The Douglaston Nine':'Visitors'],a:[MY],b:[],s:[0,0,1,1,0,0,0,0,-2],q:0,ph:0,e:[],bt:0,f:[0,0,0,0,0,0,0,0],ai:[],l:[[],[]],t:mode=='field'?[0,tmine?tmine.id:0]:[tmine?tmine.id:0,0]}:null,lastQ=-1,hw=null,P=null,bi=[0,0],pr=mode=='live'?null:{n:0,pts:0,outs:0,total:mode=='bat'?12:10};
 const st={half:0,outs:0,b:1,s:1,bases:0,sc:[0,0],line:[[],[]],over:null};
 const pack=()=>{N.s=[st.half,st.outs,st.b,st.s,st.bases,st.sc[0],st.sc[1],N.s[7],st.over?st.over.w:-2];N.l=st.line};
 const push=()=>{pack();N.q++;LG.out={sg:N};LG.sent='';flush(1);onPhase()};
 const flush=force=>{const t=now();if(!LG.out||!force&&t-LG.at<95)return;const k=JSON.stringify(LG.out);if(k==LG.sent)return;LG.sent=k;LG.at=t;try{send()}catch{}};
 const after=(ms,fn)=>{hw={at:now()+ms,fn}};
 const here=id=>id==MY||players.has(id),humans=s=>(s?N.b:N.a).filter(here),batSide=()=>st.half%2;
 const endHalf=()=>{st.outs=0;st.bases=0;st.b=1;st.s=1;st.half++;const btm=st.half%2,h=st.sc[1],v=st.sc[0];if(st.half>=2*INN-1&&btm&&h>v)st.over={w:1};else if(st.half>=2*INN&&!btm&&h!=v)st.over={w:h>v?1:0};else if(st.half>=2*MAXI&&!btm)st.over={w:-1}};
 const score=n=>{if(!n)return;const p=batSide(),i=st.half>>1;st.sc[p]+=n;st.line[p][i]=(st.line[p][i]||0)+n;if(p==1&&st.half>=2*INN-1&&st.sc[1]>st.sc[0])st.over={w:1}};
 const out=()=>{st.outs++;st.b=1;st.s=1;if(st.outs>=3)endHalf()};
 const walk=()=>{let m=st.bases,r=0;if(m&1){if(m&2){if(m&4)r=1;m|=4}m|=2}m|=1;st.bases=m;st.b=1;st.s=1;score(r)};
 const botPitch=()=>[Math.round(cl(gs()*58,-160,160)),Math.round(cl(gs()*58,-160,160)),Math.round(1050+R()*450)];
 const botHit=()=>`c${Math.round(50+58*(.25+.75*R()))},${Math.round(cl(14+gs()*15,-12,58))},${Math.round(cl(gs()*23,-70,70))}`;
 const botSwing=e=>{const inz=Math.abs(e[0])<=100&&Math.abs(e[1])<=100;if(R()>(inz?.85:.28))return'k';if(R()>(inz?.8:.4))return'w';return botHit()};
 // each plate appearance: who bats, who is where in the field, then the pitch
 const place=sd=>{const H=humans(sd).slice(0,8),L=[0,0,0,0,0,0,0,0],rest=[];for(const id of H){const p=pref.get(id)??-1;if(p>=0&&!L[p])L[p]=id;else rest.push(id)}for(const id of rest){const k=ORDER.find(k=>!L[k]);if(k!=null)L[k]=id}return L};
 const assign=()=>{const sd=batSide();N.f=place(1-sd);if(N.t[0]&&N.t[1])N.bt=place(sd)[bi[sd]%8];else{const B=humans(sd);N.bt=B.length?B[bi[sd]%B.length]:0}};
 const newPA=()=>{if(st.over)return toOver();if(pr)return prNext();assign();toPitch()};
 const toPitch=()=>{N.ph=1;N.e=[];push();if(N.f[0]&&N.f[0]!=MY)after(14000,()=>throwPitch(botPitch()));else if(!N.f[0])after(1300,()=>throwPitch(botPitch()))};
 const throwPitch=e=>{if(N.ph!=1)return;N.ph=2;N.e=e;push();if(!N.bt){const mv=botSwing(e);after(e[2]+950,()=>applySwing(mv))}else if(N.bt!=MY)after(e[2]+900+3200,()=>applySwing('k'))};
 const say1=(code,text,ms=1300)=>{N.ph=4;N.e=[code,text];push();after(ms,()=>{if(code)bi[N.e[2]??batSide()]++;newPA()})};
 const applySwing=mv=>{if(N.ph!=2)return;hw=null;const e=N.e,inz=Math.abs(e[0])<=100&&Math.abs(e[1])<=100,bs=batSide(),end=(code,text)=>{N.ph=4;N.e=[code,text,bs];push();after(1500,()=>{bi[bs]++;newPA()})},more=text=>{N.ph=4;N.e=['',text];push();after(1100,()=>pr?prNext():toPitch())};
  if(pr){if(mv=='k')return more('You let it go by');if(mv=='w')return more('Swing and a miss')}
  if(mv=='k'){if(inz){st.s++;if(st.s>=3){out();return end('K','Called out on strikes')}return more('Called strike')}st.b++;if(st.b>=4){walk();return end('W',CODE.W)}return more('Ball')}
  if(mv=='w'){st.s++;if(st.s>=3){out();return end('K','Struck out swinging')}return more('Swing and a miss')}
  const m=/^c(\d{2,3}),(-?\d{1,2}),(-?\d{1,2})$/.exec(String(mv));if(!m)return more('Swing and a miss');const v=cl(+m[1],30,125),th=cl(+m[2],-15,62),ph=cl(+m[3],-90,90);
  if(Math.abs(ph)>45){if(pr)return more('Foul ball');if(st.s>=2){out();return end('K','Foul with two strikes: out')}st.s++;return more('Foul ball')}
  toPlay([v,th,ph])};
 //<phys> a 12 inch softball: quadratic air drag, lift and curve from spin, bounces that scrub speed, then a roll that grass slows faster than dirt
 const step1=(b,dt)=>{if(b.stop)return;b.t+=dt;const sp=Math.hypot(b.vx,b.vy),dirt=Math.hypot(b.x,b.y)<97;
  if(b.roll){const d=Math.max(0,sp-(dirt?6:9.5)*dt),k=sp?d/sp:0;b.vx*=k;b.vy*=k;if(d<.8)b.stop=1}
  else{const v=Math.hypot(sp,b.vz)||1,hx=sp>.01?b.vx/sp:0,hy=sp>.01?b.vy/sp:1,kd=.00262*v,cb=Math.max(-.3,Math.min(.3,.159*b.wb/v)),cw=Math.max(-.3,Math.min(.3,.159*b.ws/v)),lb=.00749*cb*v*v,lw=.00749*cw*v*v;
   b.vx+=(-kd*b.vx-lb*b.vz/v*hx+lw*hy)*dt;b.vy+=(-kd*b.vy-lb*b.vz/v*hy-lw*hx)*dt;b.vz+=(-32.17-kd*b.vz+lb*sp/v)*dt;b.wb*=1-dt/6;b.ws*=1-dt/6;b.z+=b.vz*dt;
   if(b.z<=0&&b.vz<0){b.z=0;b.bn++;const e=dirt?.5:.42,s1=Math.hypot(b.vx,b.vy),s2=Math.max(s1*.45,s1-.45*(1+e)*-b.vz-.012*Math.max(0,b.wb)),k=s1?s2/s1:0;b.vx*=k;b.vy*=k;b.vz=-b.vz*e;b.wb=-s2*2.5;b.ws*=.4;if(b.vz<5){b.roll=1;b.vz=0}}}
  b.x+=b.vx*dt;b.y+=b.vy*dt};
 const stepBall=(b,dt)=>{b.acc+=dt;while(b.acc>=.01){step1(b,.01);b.acc-=.01}};
 const ball0=h=>{const a=h[1]*Math.PI/180,p=h[2]*Math.PI/180;return{x:0,y:0,z:3,vx:h[0]*Math.cos(a)*Math.sin(p),vy:h[0]*Math.cos(a)*Math.cos(p),vz:h[0]*Math.sin(a),wb:Math.max(-90,Math.min(230,(h[1]-6)*5.5)),ws:Math.max(-70,Math.min(70,h[2]*1.6)),bn:0,t:0,acc:0}};
 //</phys>
 const path=h=>{const c=ball0(h),pts=[];while(!c.stop&&c.t<12){stepBall(c,.04);pts.push([c.t,c.x,c.y,c.z,c.bn])}return pts};
 const chaser=(pts,ok)=>{let ch=-1,bt=1e9,tp=null;F0.forEach((f,i)=>{if(!ok(i))return;for(const q of pts)if(q[3]<8&&Math.hypot(f[0]-q[1],f[1]-q[2])<=16*Math.max(0,q[0]-.7)+3){if(q[0]<bt){bt=q[0];ch=i;tp=q}break}});if(ch<0){tp=pts[pts.length-1];let bd=1e9;F0.forEach((f,i)=>{const d=Math.hypot(f[0]-tp[1],f[1]-tp[2]);if(ok(i)&&d<bd){bd=d;ch=i}});bt=tp[0]}return{ch,bt,tp}};
 const toPlay=h=>{const pts=path(h),land=pts.find(q=>q[4])||pts[pts.length-1],c=chaser(pts,i=>!N.f[i]);P={h,b:ball0(h),pts,ld:Math.hypot(land[1],land[2]),hr:h[1]>8&&Math.hypot(land[1],land[2])>=HRD,ch:c.ch,bt:c.bt,tgt:c.tp?[c.tp[1],c.tp[2]]:null,f:F0.map(f=>[f[0],f[1]]),t:0,got:null,m:st.bases,o:st.outs,wait:0,bs:batSide()};N.ph=3;N.e=h;N.ai=F0.flat();push()};
 const tB=k=>1.2+3*k,thrT=d=>d/95*(1+d/1100),thr=(k,t)=>t+.45+thrT(Math.hypot(P.got.x-BS[k%4][0],P.got.y-BS[k%4][1]));
 const fin=(code,k)=>{let o=0,m=P.m,r=0;if(code=='F'){o=1;if(m&4&&P.ld>190&&P.o<2){r=1;m&=~4}}
  else if(code=='O'){o=1;const f1=m&1,f2=f1&&m&2,f3=f2&&m&4;let n=0;if(f3&&k!=0)r=1;if(m&4&&!f3)n|=4;if(f2&&k!=3)n|=4;if(m&2&&!f2)n|=2;if(f1&&k!=2)n|=2;if(k!=1)n|=1;m=n}
  else{const n='SDTH'.indexOf(code)+1;let q=0;for(let j=1;j<=3;j++)if(m&1<<j-1){if(j+n>=4||n==1&&j==2&&Math.hypot(P.got?.x||0,P.got?.y||0)>150)r++;else q|=1<<j+n-1}if(n==4)r++;else q|=1<<n-1;m=q}
  if(o&&P.o==2)r=0;const bs=P.bs,text=CODE[code]+(r?` · ${r} run${r>1?'s':''} in`:''),who=P.got?.i;P=null;
  if(pr){if(mode=='bat')pr.pts+={S:1,D:2,T:3,H:4}[code]||0;else if(o)pr.outs++;N.ph=4;N.e=[code,text,0,who??-1,k??-1];push();return after(1700,prNext)}
  st.bases=m;score(r);if(!st.over){if(o)out();else{st.b=1;st.s=1}}N.ph=4;N.e=[code,text,bs,who??-1,k??-1];push();after(2100,()=>{bi[bs]++;newPA()})};
 const aiBase=c=>{const k=c.filter(k=>k!=1).pop();return k!=null&&thr(k,P.t)<3.25?k:1};
 const throwTo=k=>{hw=null;const tA=thr(k,P.t);if(tA<(k==1?tB(1):3.25))fin('O',k);else fin('S',k)};
 const onGot=(i,x,y,air)=>{if(!P||P.got)return;P.got={i,x,y,t:P.t};if(air)return fin('F');let n=0;for(let k=1;k<=4;k++){if(tB(k)<thr(k,P.t)-(k>1?.3:0))n=k;else break}if(n)return fin('SDTH'[n-1]);
  const c=[1],m=P.m;if(m&1){c.push(2);if(m&2){c.push(3);if(m&4)c.push(0)}}if(N.f[i]&&c.length>1){P.cand=c;N.ph=5;N.e=[i,...c];push();after(2400,()=>throwTo(aiBase(c)))}else throwTo(N.f[i]?1:aiBase(c))};
 const hostPlay=dt=>{if(!P||P.got)return;P.t+=dt;stepBall(P.b,dt);
  if(P.ch>=0){const f=P.f[P.ch];if(P.t>P.bt+.15||P.b.stop)P.tgt=[P.b.x,P.b.y];const T=P.tgt;if(T&&P.t>.7){const dx=T[0]-f[0],dy=T[1]-f[1],d=Math.hypot(dx,dy),m=Math.min(d,(P.b.bn?20:16)*dt);if(d>.01){f[0]+=dx/d*m;f[1]+=dy/d*m}}}
  for(const[i,k]of[[1,1],[4,3],[P.ch==2?3:2,2]])if(i!=P.ch&&!N.f[i]){const q=P.f[i],dx=BS[k][0]-q[0],dy=BS[k][1]-q[1],d=Math.hypot(dx,dy),m=Math.min(d,15*dt);if(d>.01){q[0]+=dx/d*m;q[1]+=dy/d*m}}
  N.ai=P.f.flat().map(Math.round);LG.out={sg:N};
  if(P.hr&&P.b.bn)return fin('H');
  if(P.ch>=0&&Math.hypot(P.f[P.ch][0]-P.b.x,P.f[P.ch][1]-P.b.y)<3.8&&P.b.z<8.5)return onGot(P.ch,P.f[P.ch][0],P.f[P.ch][1],!P.b.bn);
  if(P.t>13){let bi_=0,bd=1e9;fpos().forEach((f,i)=>{const d=Math.hypot(f[0]-P.b.x,f[1]-P.b.y);if(d<bd){bd=d;bi_=i}});onGot(bi_,P.b.x,P.b.y,0)}};
 const toOver=()=>{N.ph=9;N.e=[];push()};
 const prNext=()=>{if(pr.n>=pr.total){N.ph=9;N.e=[];return push()}pr.n++;st.bases=mode=='field'&&pr.n%2==0?1:0;st.outs=0;st.b=1;st.s=1;
  if(mode=='bat'){N.f=[0,0,0,0,0,0,0,0];N.bt=MY;toPitch()}else{let h;do h=/^c(\d+),(-?\d+),(-?\d+)$/.exec(botHit());while(Math.abs(+h[3])>45);const hit=[+h[1],+h[2],+h[3]],c=chaser(path(hit),()=>true);N.f=[0,0,0,0,0,0,0,0];N.f[c.ch]=MY;N.bt=0;N.ph=1;N.e=[];push();after(1200,()=>toPlay(hit))}};
 // what guests tell the host
 const hostHear=id=>{const d=LG.sp.get(id);if(!d||d.i!=N.i)return;if(d.j&&!N.a.includes(id)&&!N.b.includes(id)&&N.a.length+N.b.length<18){const p=players.get(id),T=sbTeams().T,tm=p?.ui&&T.find(t=>t.mem.includes(p.ui)),side=vs.house||tmine&&tm&&tm.id==tmine.id?0:1;(side?N.b:N.a).push(id);pref.set(id,tm?tm.pos.indexOf(p.ui):-1);if(side&&tm&&!N.t[1]){N.t[1]=tm.id;N.n[1]=tm.name}LG.out={sg:N};flush(1);gameRefresh()}
  const ok=a=>Array.isArray(a)&&a[0]===N.q;if(N.ph==1&&N.f[0]==id&&ok(d.pt)){hw=null;throwPitch([cl(Math.round(+d.pt[1]||0),-160,160),cl(Math.round(+d.pt[2]||0),-160,160),cl(Math.round(+d.pt[3]||1300),950,1550)])}
  else if(N.ph==2&&N.bt==id&&ok(d.sw))applySwing(String(d.sw[1]).slice(0,16));
  else if(N.ph==3&&P&&!P.got&&ok(d.got)){const i=N.f.indexOf(id),x=+d.got[1],y=+d.got[2];if(i>=0&&Math.hypot(x-P.b.x,y-P.b.y)<40)onGot(i,x,y,d.got[3]&&!P.b.bn?1:0)}
  else if(N.ph==5&&N.f[N.e[0]]==id&&ok(d.th)&&P&&P.cand.includes(d.th[1]))throwTo(d.th[1])};
 // ---- what every player's own screen does with the state
 const myPos=()=>N.f.indexOf(MY),sp=()=>{if(host)return null;const o=LG.out?.sp;if(o&&o.i==N.i)return o;LG.out={sp:{i:N.i,j:1}};return LG.out.sp};
 const fpos=()=>{const A=host&&P?P.f:null,ai=N.ai||[];return F0.map((f,i)=>{const id=N.f[i];if(id==MY&&G.play)return[G.play.me[0],G.play.me[1]];if(id&&id!=MY){const d=LG.sp.get(id);if(d&&Array.isArray(d.fp)&&d.fp[0]===N.q)return[+d.fp[1]||0,+d.fp[2]||0]}if(A)return A[i];if(N.ph>=3&&N.ph<=5&&ai.length>=16&&!id)return[ai[i*2],ai[i*2+1]];return f})};
 const mine=c=>{if(!c||c=='W')return;acc.ab++;if('SDTH'.includes(c))acc.h++;if(c=='H')acc.hr++};
 const onPhase=()=>{if(N.q==lastQ)return;lastQ=N.q;const e=N.e,i=myPos();G.pick=null;if(!host){const o=sp();delete o.sw;delete o.pt;delete o.got;delete o.th;delete o.fp}
  if(N.ph==1){G.pa=null;G.play=null;G.aim=null;G.thr=null;G.spot=null;G.note=i==0&&mode=='live'?'Tap the plate where you want to pitch.':''}
  else if(N.ph==2){G.play=null;G.spot=null;G.pa={t0:now()+900,T:e[2],x:e[0]/100,y:e[1]/100,mine:N.bt==MY,sw:null,fin:0};G.note=''}
  else if(N.ph==3){G.pa=null;const pts=path(e),land=pts.find(q=>q[4])||pts[pts.length-1];G.play={b:ball0(e),h:e,land,t:0,me:i>=0?[F0[i][0],F0[i][1]]:[0,0],tgt:null,got:0,t0:now()};G.note=i>=0?'Drag to run to the ball.':''}
  else if(N.ph==5){if(e[0]==i){G.pick=e.slice(1);G.note='Tap a base to throw there.'}}
  else if(N.ph==4){G.note=e[1]||'';if(e[4]>=0&&e[3]>=0){const f=fpos()[e[3]],to=BS[e[4]%4],dd=Math.hypot(f[0]-to[0],f[1]-to[1]);G.thr={a:[f[0],f[1]],b:to,t0:now()+300,T:Math.max(250,thrT(dd)*1000)}}if(G.pa&&!G.pa.fin)G.pa.fin=1;if(e[0]){if(N.bt==MY&&e[2]!=null&&mode=='live')mine(e[0]);sound('FOK'.includes(e[0])?'pick':'bounce')}}
  else if(N.ph==9)done();
  gameRefresh()};
 const done=()=>{if(G.over)return;const w=N.s[8],side=N.b.includes(MY)?1:0;G.pa=null;G.play=null;
  if(pr){const best=mode=='bat'?pr.pts>ME.p.sb.bb:pr.outs>ME.p.sb.fb;G.over={w:0,why:'practice'};if(best)sbSave(x=>{if(mode=='bat')x.bb=pr.pts;else x.fb=pr.outs});G.note=(mode=='bat'?`${pr.pts} points from ${pr.total} pitches.`:`${pr.outs} outs from ${pr.total} balls.`)+(best?' A new best!':'');if(best){GM.party=now();sound('win')}return}
  const win=w==side,tie=w<0;G.over={w:tie?-1:win?0:1,why:'runs'};const lg=N.t&&N.t[0]&&N.t[1]&&N.t[0]!=N.t[1]&&sbTeams().on;sbSave(x=>{x.ab+=acc.ab;x.h+=acc.h;x.hr+=acc.hr;if(lg&&!tie){x.gr.push([N.i,N.t[0],N.t[1],N.s[5],N.s[6],Date.now()]);x.gr=x.gr.slice(-30)}});if(win){GM.party=now();sound('win')}G.note=tie?'It ends level.':`${N.n[w]} win${win?'!':'.'}`};
 // swinging, pitching, fielding: mine to do, then tell the host (or act, if I am the host)
 const meter=()=>{const u=(now()-G.mt0)/700%2;return u<1?u:2-u};
 const pitchNow=()=>{if(N.ph!=1||myPos()!=0||!G.spot)return;const m=meter(),sg=.07+1.7*Math.abs(m-.79)+(m>.93?.9:0),e=[Math.round(cl((G.spot.x+gs()*sg)*100,-160,160)),Math.round(cl((G.spot.y+gs()*sg)*100,-160,160)),Math.round(1500-500*m)];G.spot=null;sound('toss');if(host){hw=null;throwPitch(e)}else{sp().pt=[N.q,...e];flush(1)}};G.pitchNow=pitchNow;G.meter=meter;G.dbg=(x,y,S)=>({K:K.S,cam:cam.C.map(Math.round),pick:G.pick,pos:myPos(),hp:hitIdeal(x,y,1,0),ph:N.ph,mode,hw:hw?Math.round(hw.at-now()):null});
 const swing=()=>{const p=G.pa;if(!p||!p.mine||p.sw||p.fin)return;const t=now()-p.t0;if(t<0)return;const a=G.aim||{x:0,y:0};p.sw={t,x:a.x,y:a.y};sound('toss')};G.swing=swing;
 const sendSwing=mv=>{if(host)applySwing(mv);else{sp().sw=[N.q,mv];flush(1)}};
 const tickMine=dt=>{const p=G.pa;if(p&&p.mine&&!p.fin){const t=now()-p.t0;if(t>=p.T+(p.sw?0:280)){p.fin=1;let mv='k';if(p.sw){const d=(p.sw.t-p.T)/1000,dx=p.sw.x-p.x,dy=p.y-p.sw.y;if(Math.abs(d)>.17||Math.hypot(dx,dy)>.7)mv='w';else{const psi=cl(dy/.7,-1,1)*58,off=Math.abs(dx)/.7,bat=88*(1-.38*(d/.17)**2)*(1-.25*off*off),ea=.21*(1-.5*off),v=(ea*44000/p.T+(1+ea)*bat)*Math.cos(psi*.0157);mv=`c${Math.round(cl(v,30,125))},${Math.round(cl(9+psi*.85+gs()*2,-12,58))},${Math.round(cl(d/.17*50+dx*9+gs()*2,-80,80))}`}}sendSwing(mv)}}
  const Q=G.play,i=myPos();if(Q&&N.ph==3){Q.t+=dt;stepBall(Q.b,dt);if(i>=0&&!Q.got){const T=Q.tgt;if(T){const dx=T[0]-Q.me[0],dy=T[1]-Q.me[1],d=Math.hypot(dx,dy),m=Math.min(d,21*dt);if(d>.01){Q.me[0]+=dx/d*m;Q.me[1]+=dy/d*m}}
    if(Math.hypot(Q.me[0]-Q.b.x,Q.me[1]-Q.b.y)<3.8&&Q.b.z<8.5){Q.got=1;sound('pick');if(host)onGot(i,Q.me[0],Q.me[1],!Q.b.bn);else{sp().got=[N.q,+Q.me[0].toFixed(1),+Q.me[1].toFixed(1),Q.b.bn?0:1]}}
    if(!host)sp().fp=[N.q,Math.round(Q.me[0]),Math.round(Q.me[1])]}}};
 const tick=()=>{if(GM.g!==G){clearInterval(iv);if(LG.out){LG.out=null;try{send()}catch{}}return}const n=now(),el_=Math.min(1.5,(n-(tick.t||n))/1000);tick.t=n;if(G.over)return;for(let rem=el_;rem>1e-4;rem-=.05)step(Math.min(.05,rem));flush()};
 const step=dt=>{const n=now();
  if(host){for(const id of LG.sp.keys())if(id!=MY&&players.has(id))hostHear(id);if(N.ph==3)hostPlay(dt);if(hw&&n>=hw.at){const f=hw.fn;hw=null;f()}}
  else{const g=LG.sg.get(vs.join);if(!g||!players.has(vs.join)){if(n-(tick.lost??(tick.lost=n))>6000&&!G.over){G.over={w:-1,why:'host left'};G.note='The host left, so the game is over.';gameRefresh()}return}tick.lost=null;N=g;sp();onPhase()}
  tickMine(dt);flush()};
 G.hear=id=>{if(!host&&id==vs.join){const g=LG.sg.get(id);if(g){N=g;onPhase()}}};
 // ---- the picture: a camera in the field for each role
 const cam={C:[1.4,-13.5,6.6],T:[0,46,3.5]},K={};
 const want=()=>{const i=myPos(),ph=N.ph;if(mode=='bat'||N.bt==MY&&ph<3)return[[1.4,-13.5,6.6],[0,46,3.5]];if(i==0&&ph<3)return[[0,60,8],[0,0,2.5]];if(i>=0){const f=G.play&&ph>=3?G.play.me:F0[i],d=Math.hypot(f[0],f[1])||1,k=24;return[[f[0]+f[0]/d*k,f[1]+f[1]/d*k,15+d*.03],[f[0]*.35,f[1]*.35,0]]}return[[0,-48,40],[0,100,0]]};
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],nrm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
 const setCam=S=>{const[c,t]=want(),tn=now(),k=K.S?1-Math.exp(-Math.min(.25,(tn-(K.t||tn))/1000)*9):1;K.t=tn;for(let i=0;i<3;i++){cam.C[i]+=(c[i]-cam.C[i])*k;cam.T[i]+=(t[i]-cam.T[i])*k}const f=nrm(sub(cam.T,cam.C)),r=nrm([f[1],-f[0],0]),u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];K.f=f;K.r=r;K.u=u;K.F=S*.95;K.S=S};
 const cs=p=>{const d=sub(p,cam.C);return[dot(d,K.r),dot(d,K.u),dot(d,K.f)]},sc_=c=>[K.S/2+c[0]/c[2]*K.F,K.S*.46-c[1]/c[2]*K.F],proj=p=>{const c=cs(p);return c[2]<.6?null:[...sc_(c),c[2]]};
 const poly=(g,pts,col)=>{let c=pts.map(cs),o=[];for(let i=0;i<c.length;i++){const a=c[i],b=c[(i+1)%c.length];if(a[2]>=.6)o.push(a);if(a[2]>=.6!=b[2]>=.6){const t=(.6-a[2])/(b[2]-a[2]);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,.6])}}if(o.length<3)return;g.fillStyle=col;g.beginPath();o.forEach((q,i)=>{const[x,y]=sc_(q);i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.fill()};
 const ray=(x,y)=>{const a=(x-K.S/2)/K.F,b=(K.S*.46-y)/K.F;return[K.f[0]+K.r[0]*a+K.u[0]*b,K.f[1]+K.r[1]*a+K.u[1]*b,K.f[2]+K.r[2]*a+K.u[2]*b]};
 const hitPlane=(x,y,ax,v)=>{const d=ray(x,y),t=(v-cam.C[ax])/d[ax];return t>0?[cam.C[0]+d[0]*t,cam.C[1]+d[1]*t,cam.C[2]+d[2]*t]:null};
 // taps that place a pitch or a bat are read against where the camera is headed, so they are right even while it is still gliding there
 const hitIdeal=(x,y,ax,v)=>{const[c,t]=want(),f=nrm(sub(t,c)),r=nrm([f[1],-f[0],0]),u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]],a=(x-K.S/2)/K.F,b=(K.S*.46-y)/K.F,d=[f[0]+r[0]*a+u[0]*b,f[1]+r[1]*a+u[1]*b,f[2]+r[2]*a+u[2]*b],q=(v-c[ax])/d[ax];return q>0?[c[0]+d[0]*q,c[1]+d[1]*q,c[2]+d[2]*q]:null};
 const disc=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(.5,r),0,7);g.fill()},ring=(n,r,cx,cy)=>Array.from({length:n},(_,i)=>[cx+Math.cos(i/n*6.283)*r,cy+Math.sin(i/n*6.283)*r,0]);
 const COLS=[0,1].map(sd=>({get s(){return SBU[N.t?.[sd]||0].s},get c(){return SBU[N.t?.[sd]||0].c},get t(){return SBU[N.t?.[sd]||0].t},get n(){return SBU[N.t?.[sd]||0].n||(N.t?.[sd]?'':(sd?'VISITORS':'HOME'))}}));
 const figure=(g,x,y,col,o={})=>{const a=proj([x,y,0]),b=proj([x,y,5.9]);if(!a||!b)return;const h=a[1]-b[1],w=h*.2,X=a[0];if(h<2)return;g.fillStyle='#0003';g.beginPath();g.ellipse(X,a[1],w*1.1,w*.35,0,0,7);g.fill();g.fillStyle='#e9e4cf';g.fillRect(X-w*.55,a[1]-h*.46,w*1.1,h*.46);g.fillStyle=col.s;g.fillRect(X-w*.7,a[1]-h*.82,w*1.4,h*.4);g.fillRect(X-w*1.05,a[1]-h*.82,w*2.1,h*.13);disc(g,X,a[1]-h*.9,h*.085,'#e8c39e');g.fillStyle=col.c;g.beginPath();g.arc(X,a[1]-h*.92,h*.092,Math.PI,0);g.fill();g.fillRect(X-h*.092,a[1]-h*.93,h*.26,h*.025);
  if(h>44&&col.n){g.font=`700 ${Math.min(h*.075,w*2.3/col.n.length*1.5)}px Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col.t;g.fillText(col.n,X,a[1]-h*.66)}
  if(o.ring){g.strokeStyle='#e9b63b';g.lineWidth=Math.max(1.5,h*.04);g.beginPath();g.ellipse(X,a[1],w*1.9,w*.6,0,0,7);g.stroke()}
  if(o.bat){const p=proj(o.bat),q=proj([x+.9,y,3.9]);if(p&&q){g.strokeStyle='#8a5a2b';g.lineWidth=Math.max(2,h*.035);g.lineCap='round';g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(p[0],p[1]);g.stroke();g.lineCap='butt'}}
  if(o.name&&h>14){g.font=`700 ${Math.max(10,Math.min(K.S*.03,h*.2))}px sans-serif`;g.textAlign='center';g.textBaseline='bottom';g.fillStyle='#000a';g.fillText(o.name,X+1,b[1]-h*.06+1);g.fillStyle='#fff';g.fillText(o.name,X,b[1]-h*.06)}};
 const nameOf=id=>id==MY?'You':players.get(id)?.name||'';
 G.draw=(g,S)=>{setCam(S);const n=now(),sky=g.createLinearGradient(0,0,0,S*.6);sky.addColorStop(0,'#6f9fd8');sky.addColorStop(1,'#d6e6f2');g.fillStyle=sky;g.fillRect(0,0,S,S);
  poly(g,[[-900,-300,0],[900,-300,0],[900,1500,0],[-900,1500,0]],'#6f9a4c');const fan=[[0,0,0]];for(let i=0;i<=14;i++){const a=.7854+i*.1122;fan.push([Math.cos(a)*97,Math.sin(a)*97,0])}poly(g,fan,'#b79a6b');poly(g,[[0,14,0],[35,49,0],[0,78,0],[-35,49,0]],'#6f9a4c');poly(g,ring(10,8,0,43),'#b79a6b');poly(g,ring(12,12,0,0),'#b79a6b');
  for(const k of[-1,1])poly(g,[[.3*k,-.3,0],[230*k+.3*k,230-.3,0],[230*k-.3*k,230+.3,0],[-.3*k,.3,0]],'#f3efdc');
  g.strokeStyle='#f3efdc99';g.lineWidth=Math.max(1,S*.003);g.setLineDash([S*.01,S*.01]);g.beginPath();let pen=0;for(let i=0;i<=30;i++){const a=.7854+i*.05236,p=proj([Math.cos(a)*HRD,Math.sin(a)*HRD,0]);if(p){pen?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);pen=1}else pen=0}g.stroke();g.setLineDash([]);
  const bases=N.s[4];BS.forEach((q,i)=>{const hot=G.pick&&G.pick.includes(i);poly(g,i?[[q[0]-1.3,q[1],0],[q[0],q[1]+1.3,0],[q[0]+1.3,q[1],0],[q[0],q[1]-1.3,0]]:[[-.9,.9,0],[.9,.9,0],[.9,0,0],[0,-.9,0],[-.9,0,0]],hot?'#e9b63b':'#fff');if(hot){const p=proj([q[0],q[1],0]);if(p){g.strokeStyle='#e9b63b';g.lineWidth=S*.008;g.beginPath();g.arc(p[0],p[1],S*.035,0,7);g.stroke()}}});
  // everyone on the field, far to near
  const bs=N.s[0]%2,fs=1-bs,L=[],pa=G.pa,Q=G.play,ph=N.ph,i0=myPos();fpos().forEach((f,i)=>L.push({x:f[0],y:f[1],c:COLS[fs],name:N.f[i]?nameOf(N.f[i]):'',ring:i==i0&&ph>=3}));if(cam.C[1]>-6)L.push({x:0,y:-5,c:COLS[fs]});
  [1,2,3].forEach(k=>{if(bases&1<<k-1&&!(Q&&ph==3))L.push({x:BS[k][0]-1.5,y:BS[k][1]+1.5,c:COLS[bs]})});
  if(Q&&ph>=3&&ph!=4){const tr=Math.max(0,Q.t-.5),d=cl(tr<1.43?7*tr*tr:14.3+20*(tr-1.43),0,240),sg=Math.min(3,Math.floor(d/60)),u=d>=240?0:d/60-sg,A=BS[sg],B=BS[(sg+1)%4];L.push({x:A[0]+(B[0]-A[0])*u,y:A[1]+(B[1]-A[1])*u,c:COLS[bs],name:N.bt?nameOf(N.bt):''})}
  else if(ph==1||ph==2||ph==0){let bat=[-.6,1.2,5.6];if(pa){const a=pa.sw||(pa.mine?G.aim:null);if(pa.sw){const u=cl((n-pa.t0-pa.sw.t)/160,0,1);bat=[pa.sw.x-1.8*(1-u)+1.5*u*0,.2+1.2*(1-u),2.6+pa.sw.y+(1-u)*2]}else if(a)bat=[a.x,.6,2.6+a.y]}L.push({x:-2.7,y:-.2,c:COLS[bs],name:N.bt?nameOf(N.bt):'',bat})}
  L.map(o=>({o,z:cs([o.x,o.y,3])[2]})).sort((a,b)=>b.z-a.z).forEach(({o})=>figure(g,o.x,o.y,o.c,o));
  // the strike zone over the plate, and the ball
  if(ph<3&&(N.bt==MY||i0==0||mode=='bat')){const c=[[-1,0,1.6],[1,0,1.6],[1,0,3.6],[-1,0,3.6]].map(proj);if(c.every(Boolean)){g.strokeStyle='#ffffffc0';g.lineWidth=Math.max(1,S*.004);g.beginPath();c.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke()}
   if(pa&&pa.mine&&!pa.sw&&G.aim){const p=proj([G.aim.x,0,2.6+G.aim.y]);if(p){g.strokeStyle='#e9b63b';g.lineWidth=S*.006;g.beginPath();g.arc(p[0],p[1],S*.03,0,7);g.stroke()}}}
  let bp=null;if(pa){const t=n-pa.t0,u=cl(t/pa.T,0,1.12);if(t>=0&&!(pa.fin&&u>=1)&&!(pa.sw&&u>=1)){const zt=2.6+pa.y,Ts=pa.T/1000,tt=u*Ts,vz=(zt-4+16.09*Ts*Ts)/Ts;bp=[pa.x*u,44*(1-u),Math.max(.2,4+vz*tt-16.09*tt*tt)]}}else if(ph==4&&G.thr&&n>=G.thr.t0){const h=G.thr,u=cl((n-h.t0)/h.T,0,1),Ts=h.T/1000;if(u<1)bp=[h.a[0]+(h.b[0]-h.a[0])*u,h.a[1]+(h.b[1]-h.a[1])*u,5+4.02*Ts*Ts*4*u*(1-u)]}else if(Q&&ph>=3&&!(ph==4)){bp=[Q.b.x,Q.b.y,Q.b.z+.2]}
  if(bp){const s=proj([bp[0],bp[1],0]),p=proj(bp);if(s){g.fillStyle='#0004';g.beginPath();g.ellipse(s[0],s[1],Math.max(1.5,K.F*.3/s[2]),Math.max(.8,K.F*.12/s[2]),0,0,7);g.fill()}if(p)disc(g,p[0],p[1],Math.max(2,K.F*.22/p[2]),'#fffbe8')}
  if(Q&&ph==3&&!Q.b.bn&&Q.h[1]>8&&i0>=0){const p=proj([Q.land[1],Q.land[2],0]);if(p){g.strokeStyle='#ffffffb0';g.lineWidth=S*.005;g.beginPath();g.ellipse(p[0],p[1],K.F*4/p[2],K.F*1.6/p[2],0,0,7);g.stroke()}}
  if(i0==0&&ph==1&&G.spot){const p=proj([G.spot.x,0,2.6+G.spot.y]);if(p){g.strokeStyle='#e9b63b';g.lineWidth=S*.006;g.beginPath();g.arc(p[0],p[1],S*.022,0,7);g.moveTo(p[0]-S*.035,p[1]);g.lineTo(p[0]+S*.035,p[1]);g.moveTo(p[0],p[1]-S*.035);g.lineTo(p[0],p[1]+S*.035);g.stroke()}
   const mx=S*.045,my=S*.22,mw=S*.055,mh=S*.6,m=meter();g.fillStyle='#000a';g.fillRect(mx-3,my-3,mw+6,mh+6);g.fillStyle='#31465c';g.fillRect(mx,my,mw,mh);g.fillStyle='#b3402e';g.fillRect(mx,my,mw,mh*.07);g.fillStyle='#3f9a4a';g.fillRect(mx,my+mh*.14,mw,mh*.14);g.fillStyle='#fff';g.fillRect(mx-S*.012,my+mh*(1-m)-S*.006,mw+S*.024,S*.012);G.anim=1}
  // the old-time board across the top
  g.fillStyle='#1f4a30';g.fillRect(0,0,S,S*.085);g.fillStyle='#f3efdc';g.font=`700 ${S*.034}px "Courier New",monospace`;g.textBaseline='middle';g.textAlign='left';
  if(pr)g.fillText(mode=='bat'?`PITCH ${Math.min(pr.n,pr.total)}/${pr.total}   POINTS ${pr.pts}`:`BALL ${Math.min(pr.n,pr.total)}/${pr.total}   OUTS ${pr.outs}`,S*.03,S*.045);
  else{g.fillText(N.s[8]>-2?'FINAL':N.s[7]?`INN ${(N.s[0]>>1)+1}${N.s[0]%2?'▼':'▲'} OUT ${N.s[1]} B${N.s[2]} S${N.s[3]}`:'WARMING UP',S*.03,S*.045);g.textAlign='right';g.fillText(`${N.s[5]} - ${N.s[6]}`,S*.97,S*.045);
   const bx=S*.9,by=S*.15,r=S*.016;[[1,1,0],[2,0,-1],[4,-1,0]].forEach(([bit,dx,dy])=>{g.save();g.translate(bx+dx*r*1.7,by+dy*r*1.7);g.rotate(.785);g.fillStyle=bases&bit?'#e9b63b':'#ffffff66';g.fillRect(-r*.7,-r*.7,r*1.4,r*1.4);g.restore()})}
  if(G.note){g.textAlign='center';g.font=`700 ${S*.036}px Georgia,serif`;const w=g.measureText(G.note).width+S*.04;g.fillStyle='#000a';g.fillRect(S/2-w/2,S*.105,w,S*.06);g.fillStyle='#fff';g.fillText(G.note,S/2,S*.136)}
  G.anim=G.over?null:1};
 // ---- touch: aim the bat, place a pitch, run a fielder, pick a base
 const point=(x,y,S)=>{if(G.over||!K.S)return;const ph=N.ph,i=myPos();
  if(G.pick){let bk=-1,bd=S*.14;for(const k of G.pick){const p=proj([BS[k][0],BS[k][1],0]);if(p){const d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;bk=k}}}if(bk>=0){G.pick=null;if(host)throwTo(bk);else{sp().th=[N.q,bk];flush(1)}}return}
  if(ph==3&&i>=0&&G.play&&!G.play.got){const p=hitPlane(x,y-S*.05,2,0);if(p&&Math.hypot(p[0],p[1])<420)G.play.tgt=[p[0],p[1]];return}
  if(ph==1&&i==0&&mode=='live'){const p=hitIdeal(x,y,1,0);if(!p)return;const first=!G.spot;G.spot={x:cl(p[0],-1.5,1.5),y:cl(p[2]-2.6,-1.5,1.5)};if(first){G.mt0=now();G.note='Press Pitch when the meter is in the green.';gameRefresh()}return}
  if((ph==1||ph==2)&&N.bt==MY){const p=hitIdeal(x,y-S*.07,1,0);if(p)G.aim={x:cl(p[0],-2.4,2.4),y:cl(p[2]-2.6,-2.2,2.4)}}};
 G.down=(x,y,S)=>{G.drag=true;point(x,y,S)};G.dragTo=(px,py)=>{const[ox,oy]=gameOff();point(px-ox,py-oy,GM.S)};G.drop=()=>{G.drag=false};
 G.panel=b=>{panel0(b);const d=el('div','lv'),k=el('button','',G.over?'Back to the softball menu':pr?'Leave practice':'Leave the game');if(!G.over&&!pr&&host){const q=el('span','','You are the host, so this ends the game for everyone');q.style.cssText='display:block;font-size:13px;font-weight:400;margin-top:4px';k.append(q)}k.onclick=()=>{closeGame();openSoft()};d.append(k);b.append(d)};
 const panel0=b=>{const btn=(t,sub,f,c='')=>{const d=el('div','lv'),k=el('button',c,t);if(sub){const q=el('span','',sub);q.style.cssText='display:block;font-size:13px;font-weight:400;margin-top:4px';k.append(q)}k.onclick=f;d.append(k);b.append(d);return k},i=myPos(),ph=N.ph;
  if(G.over){b.append(el('p','gst',G.note));if(pr)btn('Go again','',()=>{closeGame();startGame('s',{bot:0,mode},0)});return}
  if(pr){b.append(el('p','gst',mode=='bat'?'Slide a finger over the plate to place your bat, then press Swing as the ball arrives. Singles score 1, doubles 2, triples 3, home runs 4.':'Drag on the grass to run your ringed fielder to the ball. Catch it or pick it up, then tap a gold base to throw.'));if(mode=='bat'){const k=btn('SWING','',()=>swing(),'go');k.style.minHeight='84px';k.style.fontSize='26px'}return}
  const side=N.b.includes(MY)?1:0,names=s=>(s?N.b:N.a).filter(here).map(nameOf).join(', ')||(s&&!N.b.length?'computer players, unless someone joins':'nobody yet');
  if(!N.s[7]){b.append(el('p','gst',host?'Your game is open. Players at the field can join from the Softball menu. Press Play ball when you are ready.':'You are in. Waiting for the host to start.'));b.append(el('p','',`${N.n[0]}: ${names(0)}`));b.append(el('p','',`${N.n[1]}: ${names(1)}`));if(host)btn('Play ball','',()=>{N.s[7]=1;if(!N.b.length&&!vs.house)N.n[1]='The Douglaston Nine';newPA()},'go');return}
  const t=el('table','lb dsc'),inn=Math.max(INN,(N.s[0]>>1)+1),hd=el('tr');hd.append(el('th','',''));for(let k=0;k<inn;k++)hd.append(el('th','',k+1));hd.append(el('th','','R'));t.append(hd);for(const s of[0,1]){const tr=el('tr',s==side?'me':'');tr.append(el('td','',N.n[s]));for(let k=0;k<inn;k++)tr.append(el('td','',N.l[s]?.[k]??(k<(N.s[0]+(s?0:1)>>1)?0:'')));tr.append(el('td','',N.s[5+s]));t.append(tr)}b.append(t);
  const bat=N.s[0]%2==side,role=N.bt==MY&&ph<3?'You are at bat.':i>=0?`You are playing ${FN[i]}.`:bat?(N.bt?`${nameOf(N.bt)} is batting. You are waiting your turn.`:'Your side is batting.'):'You are on the bench this inning.';if(N.t[0]&&N.t[1])b.append(el('p','s','League game: computer players fill every spot whose player is not here.'));b.append(el('p','gst',`${N.s[0]%2?'Bottom':'Top'} of inning ${(N.s[0]>>1)+1}, ${N.s[1]} out. ${role}`));
  if(N.bt==MY&&ph<3){const k=btn('SWING','Slide a finger over the plate to place your bat first',()=>swing(),'go');k.style.minHeight='84px';k.style.fontSize='26px'}
  else if(i==0&&ph==1){const k=btn(G.spot?'PITCH':'Tap the plate to pick a spot',G.spot?'Press when the meter is in the green. Low is a soft lob, high is quick, past the top is wild.':'',()=>pitchNow(),G.spot?'go':'');k.style.minHeight='84px';if(G.spot)k.style.fontSize='26px'}
  else if(i>0)b.append(el('p','s','When the ball is hit, drag on the grass to run. Tap a gold base to throw.'))};
 G.wake=()=>{if(host){LG.out={sg:N};if(pr){N.s[7]=1;prNext()}else if(vs.house&&vs.solo){N.s[7]=1;newPA()}else{flush(1);gameRefresh()}}else{LG.out={sp:{i:0,j:1}};const g=LG.sg.get(vs.join);if(g){N=g;LG.out.sp.i=g.i;flush(1);onPhase()}}};
 G.load=()=>{};G.st=()=>N;if(!host){N=LG.sg.get(vs.join)||{i:0,m:'live',n:['',''],a:[],b:[],s:[0,0,1,1,0,0,0,0,-2],q:-1,ph:0,e:[],bt:0,f:[0,0,0,0,0,0,0,0],ai:[],l:[[],[]],t:[0,0]}}
 const iv=setInterval(tick,33);return G}
$('sbb').onclick=openSoft;
