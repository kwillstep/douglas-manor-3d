// ---------- Dibble Dabble on the north float: the Dibble Queen dives with the stick, lets it go under water, and everyone races for it when it pops up ----------
// Five sticks a game. Spot the stick when it surfaces and tap it to shout "Dibble Dabble!", then tap fast to swim. Whoever grabs it keeps it.
const DD={at:[-383,655],q:[-380.6,661.5],bd:[-383,666.6],on:false,kids:['Skip','Bunny','Mack'],col:['#e9c46a','#e76f51','#4f9bd9','#7fbf6a']};
const ddRows=()=>allRows().filter(r=>r.dds>0).sort((a,b)=>b.ddw-a.ddw||b.dds-a.dds||b.ddb-a.ddb||a.ddg-b.ddg);
// the Queen and her little board, built once the town is up
function ddBuild(){if(DD.built||typeof sc=='undefined'||typeof person!='function')return;DD.built=1;
 const o=avGet(avFrom('Dibble Queen'));o.sex=1;o.beard=0;o.hat=11;o.hair=7;o.hairc=3;o.age=1;const q=person(avSet(o)),z=2.05;q.position.set(DD.q[0],z,-DD.q[1]);q.rotation.y=Math.atan2(DD.at[0]-DD.q[0],-(DD.at[1]-DD.q[1]))+Math.PI;sc.add(q);DD.queen=q;
 const k=document.createElement('canvas');k.width=512;k.height=384;const tex=new THREE.CanvasTexture(k);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 const g=new THREE.Group(),wood=new THREE.MeshLambertMaterial({color:'#1b3324'}),m=new THREE.Mesh(new THREE.PlaneGeometry(3.6,2.7),new THREE.MeshBasicMaterial({map:tex,toneMapped:false})),back=new THREE.Mesh(new THREE.BoxGeometry(3.9,3,.16),wood);m.position.set(0,4.6,.1);back.position.set(0,4.6,0);g.add(back,m);
 for(const x of[-1.6,1.6]){const p=new THREE.Mesh(new THREE.BoxGeometry(.22,6,.22),wood);p.position.set(x,3,-.15);g.add(p)}g.position.set(DD.bd[0],z,-DD.bd[1]);sc.add(g);DD.board={g:k.getContext('2d'),tex,sig:''};ddPaint()}
function ddPaint(){const B=DD.board;if(!B)return;const R=ddRows().slice(0,5),sig=JSON.stringify(R.map(r=>[r.n,r.ddw,r.dds,r.ddb]));if(sig===B.sig)return;B.sig=sig;const g=B.g,w=512,h=384;
 g.fillStyle='#17402b';g.fillRect(0,0,w,h);g.strokeStyle='#e9e2c6';g.lineWidth=6;g.strokeRect(9,9,w-18,h-18);g.fillStyle='#f4ecd2';g.textAlign='center';g.textBaseline='middle';g.font='700 46px Georgia,serif';g.fillText('DIBBLE DABBLE',w/2,50,w-50);
 g.font='600 21px Georgia,serif';g.fillStyle='#e9c46a';g.textAlign='left';g.fillText('PLAYER',34,98);g.textAlign='right';g.fillText('WINS',w-236,98);g.fillText('STICKS',w-126,98);g.fillText('BEST',w-34,98);g.fillStyle='#e9e2c6';g.fillRect(28,114,w-56,3);
 if(!R.length){g.fillStyle='#f4ecd2';g.textAlign='center';g.font='italic 28px Georgia,serif';g.fillText('No sticks grabbed yet',w/2,200);g.fillText('Ask the Dibble Queen',w/2,244)}
 R.forEach((r,i)=>{const y=150+i*46;g.fillStyle=r.me?'#ffe08a':'#f4ecd2';g.font='600 30px Georgia,serif';g.textAlign='left';g.fillText(`${i+1}  ${r.n}`,34,y,w-330);g.textAlign='right';g.font='700 32px "Courier New",monospace';g.fillText(r.ddw,w-236,y);g.fillText(r.dds,w-126,y);g.fillText(r.ddb+'/5',w-34,y)});B.tex.needsUpdate=true}
function ddTick(){ddBuild();if(!DD.built)return;const e=$('ddb');if(!e)return;let ok=false;try{ok=!DD.on&&Math.hypot(me.u-DD.at[0],me.v-DD.at[1])<24&&floatH(me.u,me.v)!=null&&!up&&!GM.on&&!TN.on&&!SL.on&&!F.on&&!CART.on&&sheet.hidden}catch{}if(e.hidden==ok)e.hidden=!ok;
 const t=Date.now();if(t-(ddTick.p||0)>4000){ddTick.p=t;ddPaint()}if(DD.queen&&!DD.on)DD.queen.rotation.y=Math.atan2(me.u-DD.q[0],-(me.v-DD.q[1]))+Math.PI}
function openDibble(){if(!ME.p)return signUp(true);const b=openSheet('dd','Dibble Dabble'),p=ME.p;
 b.append(el('p','','The Dibble Queen dives off the float with the dibble, a popsicle stick, and lets it go under water. Watch for it to pop up.'));
 const ul=el('ul','s');for(const x of['Tap the stick the moment you see it to shout “Dibble Dabble!” and get a head start.','Then tap fast to swim. First one to the stick keeps it.','Tap empty water and you are stuck treading for a moment.','Five sticks a game, against Skip, Bunny and Mack.'])ul.append(el('li','',x));b.append(ul);
 const go=el('button','go','Play Dibble Dabble');go.onclick=()=>{closeSheet();ddStart()};b.append(go);
 b.append(el('h3','','Dibble Dabble leaderboard'));lbTable(b,['','Player','Wins','Sticks','Best game','Games'],ddRows().slice(0,12).map(r=>({me:r.me,c:[r.n,r.ddw,r.dds,r.ddb+' of 5',r.ddg]})),'Nobody has grabbed a stick yet.');
 if(p.ddg)b.append(el('p','s',`You have won ${p.ddw|0} of ${p.ddg} game${p.ddg==1?'':'s'} and grabbed ${p.dds} stick${p.dds==1?'':'s'}.`));own(b)}
// ----- the game itself, drawn on its own canvas over the town -----
function ddStart(){if(DD.on||!ME.p)return;window.MANOR_EV?.('dibble');const A=$('app'),box=el('div');box.id='ddg';const cv=document.createElement('canvas'),lv=el('button','','Leave');lv.id='ddl';box.append(cv,lv);A.append(box);
 const S=DD.S={box,cv,g:cv.getContext('2d'),rnd:0,got:[0,0,0,0],ph:'intro',t:0,T:performance.now(),lock:0,msg:'',sw:[],st:null,rip:[],taps:0};DD.on=true;$('ddb').hidden=true;
 lv.onclick=e=>{e.stopPropagation();ddEnd()};box.addEventListener('pointerdown',e=>{if(e.target==lv)return;e.preventDefault();const[x,y]=loc(e);ddTap(x,y)});
 ddRound();const loop=()=>{if(!DD.on||DD.S!==S)return;ddStep();S.raf=requestAnimationFrame(loop)};S.raf=requestAnimationFrame(loop);if(window.__test)DD.step=ddStep}
function ddEnd(){const S=DD.S;if(!S)return;cancelAnimationFrame(S.raf);S.box.remove();DD.S=null;DD.on=false}
const ddDim=()=>{const S=DD.S,w=VW,h=VH,d=Math.min(w,h*1.25);return{w,h,d,fy:h*.84,x0:w*.08,x1:w*.92,y0:h*.16,y1:h*.6}};
function ddRound(){const S=DD.S,D=ddDim();S.rnd++;S.ph='dive';S.t=0;S.lock=0;S.caller=-1;S.win=-1;S.taps=0;S.msg='';
 S.sw=[0,1,2,3].map(i=>({x:D.w*(.2+.2*i),y:D.fy-D.h*.035,v:0,go:0,me:i==1}));
 S.under=2.4+Math.random()*3.6;S.st={x:D.x0+Math.random()*(D.x1-D.x0),y:D.y0+Math.random()*(D.y1-D.y0),a:Math.random()*3.14,up:0};
 // how long each neighbor takes to notice it, and how fast they swim; they sharpen up as the game goes on
 const k=1-.07*(S.rnd-1);S.npc=[0,2,3].map(i=>({i,see:(1.5+Math.random()*2.6)*k,sp:(.2+Math.random()*.07)}))}
function ddTap(x,y){const S=DD.S,D=ddDim();if(!S)return;if(S.ph=='over'){if(S.t>.8)ddEnd(),openDibble();return}if(S.ph=='race'){const m=S.sw[1];if(m.go<=S.t){m.v=Math.min(.36,m.v+.075);S.taps++}return}
 if(S.ph!='under'&&S.ph!='up')return;if(S.lock>0||y>D.fy-D.h*.07)return;S.rip.push({x,y,t:0});
 if(S.ph=='up'&&Math.hypot(x-S.st.x,y-S.st.y)<Math.max(30,D.d*.075)){S.caller=1;ddCall();return}S.lock=1.6;S.msg=S.ph=='under'?'Too soon! Nothing there yet.':'Nothing there! Keep looking.';S.mt=1.6}
function ddCall(){const S=DD.S;S.ph='race';S.t=0;S.msg=S.caller==1?'DIBBLE DABBLE!  Tap fast to swim!':`${DD.kids[S.caller>1?S.caller-1:0]} shouts “Dibble Dabble!”  Tap fast to swim!`;S.mt=9;for(const s of S.sw)s.go=.55+Math.random()*.25;S.sw[S.caller].go=0;if(S.caller!=1)S.sw[1].go=Math.max(.35,S.lock)}
function ddStep(dt0){const S=DD.S;if(!S)return;const D=ddDim(),now=performance.now(),dt=dt0??Math.min(.05,(now-S.T)/1000);S.T=now;S.t+=dt;S.lock=Math.max(0,S.lock-dt);if(S.mt>0&&(S.mt-=dt)<=0&&S.ph!='race')S.msg='';for(const r of S.rip)r.t+=dt;S.rip=S.rip.filter(r=>r.t<.9);
 if(S.ph=='dive'&&S.t>2.2){S.ph='under';S.t=0}
 else if(S.ph=='under'&&S.t>S.under){S.ph='up';S.t=0}
 else if(S.ph=='up'){S.st.up=Math.min(1,S.t/.7);const n=S.npc.reduce((a,b)=>a.see<b.see?a:b);if(S.t>n.see){S.caller=n.i;ddCall()}}
 else if(S.ph=='race'){for(const s of S.sw){if(S.t<s.go)continue;const dx=S.st.x-s.x,dy=S.st.y-s.y,L=Math.hypot(dx,dy)||1;let v;if(s.me){s.v=Math.max(0,s.v-.16*dt);v=s.v}else v=S.npc.find(n=>S.sw[n.i]===s).sp;const step=Math.min(L,v*D.d*dt);s.x+=dx/L*step;s.y+=dy/L*step;s.ang=Math.atan2(dy,dx);if(L-step<D.d*.02&&S.win<0){S.win=S.sw.indexOf(s);S.got[S.win]++;S.ph='got';S.t=0;S.msg=s.me?'You got the dibble!':`${DD.kids[S.win>1?S.win-1:0]} got the dibble.`;S.mt=9}}}
 else if(S.ph=='got'&&S.t>2){if(S.rnd>=5)ddOver();else ddRound()}
 ddDraw(D)}
function ddOver(){const S=DD.S,p=ME.p,n=S.got[1];S.ph='over';S.t=0;p.dds=(p.dds||0)+n;p.ddg=(p.ddg||0)+1;p.ddb=Math.max(p.ddb||0,n);saveLocal();pushCloud();if(typeof pushCard=='function')pushCard();DD.board&&(DD.board.sig='');ddPaint();
 const best=Math.max(...S.got),won=n==best&&S.got.filter(x=>x==best).length==1;if(won){p.ddw=(p.ddw|0)+1;saveLocal();pushCloud();if(typeof pushCard=='function')pushCard();DD.board&&(DD.board.sig='');ddPaint()}S.msg=won?`You win with ${n} of 5!`:n==best?`A tie at the top: you got ${n} of 5.`:`You got ${n} of 5.`}
function ddDraw(D){const S=DD.S,{w,h,d,fy}=D,cv=S.cv,pr=Math.min(2,devicePixelRatio||1);if(cv.width!=Math.round(w*pr)||cv.height!=Math.round(h*pr)){cv.width=Math.round(w*pr);cv.height=Math.round(h*pr);cv.style.width=w+'px';cv.style.height=h+'px'}const g=S.g,T=performance.now()/1000;g.setTransform(pr,0,0,pr,0,0);
 // water, with moving glints so the stick is not the only thing catching the eye
 const gr=g.createLinearGradient(0,0,0,fy);gr.addColorStop(0,'#3f7f9d');gr.addColorStop(1,'#2f6c8c');g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let i=0;i<70;i++){const a=i*12.9898,x=((Math.sin(a)*43758.5453)%1+1)%1*w,y=((Math.sin(a*1.7)*24634.6345)%1+1)%1*fy,ph=T*(.5+i%5*.13)+i,k=Math.max(0,Math.sin(ph));g.strokeStyle=`rgba(210,235,245,${.05+.2*k*k})`;g.lineWidth=1.6;g.beginPath();g.moveTo(x-d*.022+Math.sin(ph*.7)*6,y);g.quadraticCurveTo(x+Math.sin(ph*.7)*6,y-2.5,x+d*.022+Math.sin(ph*.7)*6,y);g.stroke()}
 for(const r of S.rip){g.strokeStyle=`rgba(235,245,250,${.7*(1-r.t/.9)})`;g.lineWidth=2;g.beginPath();g.ellipse(r.x,r.y,8+r.t*46,(8+r.t*46)*.55,0,0,7);g.stroke()}
 // the float along the bottom, and the Queen
 g.fillStyle='#b9a88c';g.fillRect(0,fy,w,h-fy);g.fillStyle='#8f7f66';g.fillRect(0,fy,w,4);g.strokeStyle='#a39176';g.lineWidth=1;for(let x=0;x<w;x+=d*.06){g.beginPath();g.moveTo(x,fy+4);g.lineTo(x,h);g.stroke()}
 const qx=w*.5,qy=fy+(h-fy)*.5,diving=S.ph=='dive',gone=S.ph=='under'||diving&&S.t>1.1;
 if(!gone||S.ph=='dive'&&S.t<=1.1){const hop=diving?Math.min(1,S.t/1.1):0,x=qx,y=qy-hop*(qy-fy+d*.05)-Math.sin(hop*3.14)*d*.07;ddHead(g,x,y,d*.03,'#b0457a',true)}
 if(diving&&S.t>1.1){const k=(S.t-1.1)/1.1;g.strokeStyle=`rgba(240,248,252,${1-k})`;g.lineWidth=3;for(const m of[1,1.7])g.beginPath(),g.ellipse(qx,fy-d*.05,d*.03+k*d*.09*m,(d*.03+k*d*.09*m)*.5,0,0,7),g.stroke()}
 if(S.ph=='up'||S.ph=='race'||S.ph=='got'||S.ph=='over'){if(S.ph!='got'&&S.ph!='over')ddHead(g,qx,qy,d*.03,'#b0457a',true)}
 // the stick
 if(S.st&&(S.ph=='up'||S.ph=='race')){const s=S.st,a=S.ph=='race'?1:s.up*.85,bob=Math.sin(T*2.4)*1.5,L=Math.max(15,d*.036);g.save();g.translate(s.x,s.y+bob);g.strokeStyle=`rgba(230,242,248,${.35*a})`;g.lineWidth=1.5;g.beginPath();g.ellipse(0,0,L*.9,L*.42,0,0,7);g.stroke();g.rotate(s.a+Math.sin(T*.8)*.2);g.fillStyle=`rgba(226,196,140,${a})`;g.strokeStyle=`rgba(120,90,50,${a})`;g.lineWidth=1;g.beginPath();g.roundRect(-L/2,-L*.12,L,L*.24,L*.12);g.fill();g.stroke();g.restore();
  if(S.ph=='race'){g.strokeStyle='rgba(255,240,170,.9)';g.lineWidth=2.5;g.beginPath();g.arc(s.x,s.y,L*1.2+Math.sin(T*6)*3,0,7);g.stroke()}}
 // swimmers
 S.sw.forEach((s,i)=>{const moving=S.ph=='race'&&S.t>=s.go;if(moving){g.strokeStyle='rgba(235,245,250,.55)';g.lineWidth=2;const a=(s.ang||0)+Math.PI;for(const o of[-.5,.5]){g.beginPath();g.moveTo(s.x,s.y);g.lineTo(s.x+Math.cos(a+o)*d*.05,s.y+Math.sin(a+o)*d*.05);g.stroke()}}
  ddHead(g,s.x,s.y+Math.sin(T*2+i)*1.5,d*.027,DD.col[i],false,S.win==i&&(S.ph=='got'||S.ph=='over'));g.fillStyle=s.me?'#fff3c4':'#eaf3f6';g.font=`${s.me?700:500} ${Math.max(11,d*.032)}px Inter,system-ui,sans-serif`;g.textAlign='center';g.textBaseline='top';g.fillText(s.me?'You':DD.kids[i>1?i-1:0],s.x,s.y+d*.04)});
 // words
 const big=Math.max(17,d*.05),line=(t,y,sz=big,c='#fff')=>{g.font=`700 ${sz}px Georgia,serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='rgba(15,40,55,.7)';g.strokeText(t,w/2,y,w-24);g.fillStyle=c;g.fillText(t,w/2,y,w-24)};
 line(`Stick ${Math.min(5,S.rnd)} of 5     You ${S.got[1]}   ${DD.kids.map((n,j)=>n+' '+S.got[j?j+1:0]).join('   ')}`,h*.055,Math.max(12,d*.033),'#eaf3f6');
 const top=h*.12;if(S.msg)line(S.msg,top,big,S.ph=='race'||S.ph=='got'?'#ffe08a':'#ffd0c0');else if(S.ph=='dive')line('The Dibble Queen dives with the dibble…',top);else if(S.ph=='under')line('It is under water. Watch for it to pop up…',top);else if(S.ph=='up')line('Tap the stick when you see it!',top);
 if(S.ph=='over'){g.fillStyle='rgba(15,40,55,.55)';g.fillRect(0,h*.3,w,h*.3);line(S.msg,h*.4,big*1.25,'#ffe08a');line('Tap to finish',h*.52,big*.8)}}
function ddHead(g,x,y,r,col,queen,has){g.fillStyle='rgba(20,50,70,.25)';g.beginPath();g.ellipse(x,y+r*.9,r*1.5,r*.6,0,0,7);g.fill();g.fillStyle=col;g.beginPath();g.ellipse(x,y+r*.75,r*1.15,r*.7,0,0,7);g.fill();g.fillStyle='#e8b890';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='rgba(60,40,30,.5)';g.lineWidth=1;g.stroke();
 if(queen){g.fillStyle='#e9c46a';g.beginPath();g.moveTo(x-r*.8,y-r*.55);g.lineTo(x-r*.8,y-r*1.45);g.lineTo(x-r*.4,y-r*1.05);g.lineTo(x,y-r*1.6);g.lineTo(x+r*.4,y-r*1.05);g.lineTo(x+r*.8,y-r*1.45);g.lineTo(x+r*.8,y-r*.55);g.closePath();g.fill();g.strokeStyle='#8a6d1c';g.stroke()}
 if(has){g.save();g.translate(x+r*1.3,y-r*1.1);g.rotate(-.6);g.fillStyle='#e2c48c';g.strokeStyle='#785a32';g.beginPath();g.roundRect(-r*.9,-r*.2,r*1.8,r*.4,r*.2);g.fill();g.stroke();g.restore()}}
{const e=document.createElement('button');e.id='ddb';e.hidden=true;e.textContent='Play Dibble Dabble';e.onclick=openDibble;(document.getElementById('app')||document.body).append(e);setInterval(ddTick,300)}
