// ---------- Chess at the club tables: the rules, a computer opponent at four strengths, and a walnut-and-maple board ----------
// Squares are 0..63, a1 = 0, h8 = 63. White pieces are capital letters, black are small.
const CE=(()=>{const W=p=>p<'a',VAL={p:100,n:320,b:330,r:500,q:900,k:0},ND=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],KD=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],BD=[[1,1],[-1,1],[-1,-1],[1,-1]],RD=[[1,0],[0,1],[-1,0],[0,-1]];
 const start=()=>({b:[...'RNBQKBNR','P','P','P','P','P','P','P','P',...Array(32).fill(null),'p','p','p','p','p','p','p','p',...'rnbqkbnr'],w:true,c:[true,true,true,true],ep:-1,hm:0,n:1,k:[4,60]});
 const fromFen=f=>{const[bd,t,c,e]=f.split(' '),b=Array(64).fill(null),k=[0,0];bd.split('/').forEach((row,i)=>{let x=0;for(const ch of row){if(ch>='1'&&ch<='8')x+=+ch;else{const q=(7-i)*8+x++;b[q]=ch;if(ch=='K')k[0]=q;if(ch=='k')k[1]=q}}});return{b,w:t=='w',c:['K','Q','k','q'].map(x=>c.includes(x)),ep:e=='-'?-1:(e.charCodeAt(0)-97)+(+e[1]-1)*8,hm:0,n:1,k}};
 const clone=s=>({b:s.b.slice(),w:s.w,c:s.c.slice(),ep:s.ep,hm:s.hm,n:s.n,k:s.k.slice()});
 // is this square attacked by the given side
 function hit(s,q,byW){const b=s.b,f=q&7,r=q>>3;let p;
  const pr=r+(byW?-1:1);if(pr>=0&&pr<8){if(f>0&&b[pr*8+f-1]==(byW?'P':'p'))return true;if(f<7&&b[pr*8+f+1]==(byW?'P':'p'))return true}
  for(const[x,y]of ND){const F=f+x,R=r+y;if(F>=0&&F<8&&R>=0&&R<8&&b[R*8+F]==(byW?'N':'n'))return true}
  for(const[x,y]of KD){const F=f+x,R=r+y;if(F>=0&&F<8&&R>=0&&R<8&&b[R*8+F]==(byW?'K':'k'))return true}
  for(const[x,y]of BD){let F=f+x,R=r+y;while(F>=0&&F<8&&R>=0&&R<8){if(p=b[R*8+F]){if(p==(byW?'B':'b')||p==(byW?'Q':'q'))return true;break}F+=x;R+=y}}
  for(const[x,y]of RD){let F=f+x,R=r+y;while(F>=0&&F<8&&R>=0&&R<8){if(p=b[R*8+F]){if(p==(byW?'R':'r')||p==(byW?'Q':'q'))return true;break}F+=x;R+=y}}
  return false}
 const inCheck=s=>hit(s,s.k[s.w?0:1],!s.w);
 // every move that follows how the pieces move; whether it leaves the king in check is tested later. A move is [from,to,promotion,flag]: flag 1 en passant, 2 castle short, 3 castle long, 4 pawn double step
 function gen(s,caps){const b=s.b,w=s.w,M=[];for(let q=0;q<64;q++){const p=b[q];if(!p||W(p)!=w)continue;const f=q&7,r=q>>3,t=p.toLowerCase();
   if(t=='p'){const d=w?8:-8,R=r+(w?1:-1),last=R==(w?7:0),add=(to,fl)=>{if(last)for(const x of'qrbn')M.push([q,to,x,fl||0]);else M.push([q,to,'',fl||0])};
    if(!caps){if(!b[q+d]){add(q+d);if(r==(w?1:6)&&!b[q+2*d])M.push([q,q+2*d,'',4])}}else if(last&&!b[q+d])M.push([q,q+d,'q',0]);
    for(const x of[-1,1]){const F=f+x;if(F<0||F>7)continue;const to=R*8+F,c=b[to];if(c&&W(c)!=w)add(to);else if(to==s.ep)M.push([q,to,'',1])}}
   else if(t=='n'||t=='k'){for(const[x,y]of t=='n'?ND:KD){const F=f+x,R=r+y;if(F<0||F>7||R<0||R>7)continue;const to=R*8+F,c=b[to];if(c?W(c)!=w:!caps)M.push([q,to,'',0])}
    if(t=='k'&&!caps&&q==(w?4:60)){const o=w?0:2;if(s.c[o]&&!b[q+1]&&!b[q+2]&&b[q+3]==(w?'R':'r')&&!hit(s,q,!w)&&!hit(s,q+1,!w)&&!hit(s,q+2,!w))M.push([q,q+2,'',2]);if(s.c[o+1]&&!b[q-1]&&!b[q-2]&&!b[q-3]&&b[q-4]==(w?'R':'r')&&!hit(s,q,!w)&&!hit(s,q-1,!w)&&!hit(s,q-2,!w))M.push([q,q-2,'',3])}}
   else for(const[x,y]of t=='b'?BD:t=='r'?RD:KD){let F=f+x,R=r+y;while(F>=0&&F<8&&R>=0&&R<8){const to=R*8+F,c=b[to];if(c){if(W(c)!=w)M.push([q,to,'',0]);break}if(!caps)M.push([q,to,'',0]);F+=x;R+=y}}}return M}
 function make(s,m){const b=s.b,[f,t,pr,fl]=m,p=b[f],w=s.w,u=[b[t],s.c[0],s.c[1],s.c[2],s.c[3],s.ep,s.hm,p];b[t]=pr?(w?pr.toUpperCase():pr):p;b[f]=null;
  if(fl==1)b[t+(w?-8:8)]=null;else if(fl==2){b[t-1]=b[t+1];b[t+1]=null}else if(fl==3){b[t+1]=b[t-2];b[t-2]=null}
  s.ep=fl==4?(f+t)>>1:-1;if(p=='K'){s.k[0]=t;s.c[0]=s.c[1]=false}else if(p=='k'){s.k[1]=t;s.c[2]=s.c[3]=false}
  if(f==7||t==7)s.c[0]=false;if(f==0||t==0)s.c[1]=false;if(f==63||t==63)s.c[2]=false;if(f==56||t==56)s.c[3]=false;
  s.hm=p=='P'||p=='p'||u[0]||fl==1?0:s.hm+1;if(!w)s.n++;s.w=!w;return u}
 function unmake(s,m,u){const b=s.b,[f,t,,fl]=m;s.w=!s.w;const w=s.w;if(!w)s.n--;b[f]=u[7];b[t]=u[0];if(fl==1)b[t+(w?-8:8)]=w?'p':'P';else if(fl==2){b[t+1]=b[t-1];b[t-1]=null}else if(fl==3){b[t-2]=b[t+1];b[t+1]=null}
  s.c[0]=u[1];s.c[1]=u[2];s.c[2]=u[3];s.c[3]=u[4];s.ep=u[5];s.hm=u[6];if(u[7]=='K')s.k[0]=f;else if(u[7]=='k')s.k[1]=f}
 const ok=(s,m)=>{const u=make(s,m),good=!hit(s,s.k[s.w?1:0],s.w);unmake(s,m,u);return good};
 const legal=s=>gen(s).filter(m=>ok(s,m));
 const perft=(s,d)=>{if(!d)return 1;let n=0;for(const m of gen(s)){const u=make(s,m);if(!hit(s,s.k[s.w?1:0],s.w))n+=perft(s,d-1);unmake(s,m,u)}return n};
 // ---- judging a position: material, and where the pieces stand ----
 const PST={p:[0,0,0,0,0,0,0,0,5,10,10,-20,-20,10,10,5,5,-5,-10,0,0,-10,-5,5,0,0,0,22,22,0,0,0,5,5,10,27,27,10,5,5,10,10,20,32,32,20,10,10,50,50,50,50,50,50,50,50,0,0,0,0,0,0,0,0],
  n:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,5,5,0,-20,-40,-30,5,10,15,15,10,5,-30,-30,0,15,20,20,15,0,-30,-30,5,15,20,20,15,5,-30,-30,0,10,15,15,10,0,-30,-40,-20,0,0,0,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
  b:[-20,-10,-10,-10,-10,-10,-10,-20,-10,5,0,0,0,0,5,-10,-10,10,10,10,10,10,10,-10,-10,0,10,10,10,10,0,-10,-10,5,5,10,10,5,5,-10,-10,0,5,10,10,5,0,-10,-10,0,0,0,0,0,0,-10,-20,-10,-10,-10,-10,-10,-10,-20],
  r:[0,0,0,5,5,0,0,0,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,5,10,10,10,10,10,10,5,0,0,0,0,0,0,0,0],
  q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,5,0,0,0,0,-10,-10,5,5,5,5,5,0,-10,0,0,5,5,5,5,0,-5,-5,0,5,5,5,5,0,-5,-10,0,5,5,5,5,0,-10,-10,0,0,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
  k:[20,30,10,0,0,10,30,20,20,20,0,0,0,0,20,20,-10,-20,-20,-20,-20,-20,-20,-10,-20,-30,-30,-40,-40,-30,-30,-20,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30]};
 const score=s=>{let v=0;const b=s.b;for(let q=0;q<64;q++){const p=b[q];if(!p)continue;if(p<'a')v+=VAL[p.toLowerCase()]+PST[p.toLowerCase()][q];else v-=VAL[p]+PST[p][q^56]}return s.w?v:-v};
 let nodes=0,stop=0,dead=0;const rank=(s,m)=>{const c=s.b[m[1]];return(c?VAL[c.toLowerCase()]*10-VAL[s.b[m[0]].toLowerCase()]+10000:0)+(m[2]?8000:0)};
 function quiet(s,a,b,d){const v=score(s);if(v>=b)return b;if(v>a)a=v;if(d<=0)return a;const M=gen(s,true).sort((x,y)=>rank(s,y)-rank(s,x));for(const m of M){const u=make(s,m);if(hit(s,s.k[s.w?1:0],s.w)){unmake(s,m,u);continue}const x=-quiet(s,-b,-a,d-1);unmake(s,m,u);if(x>=b)return b;if(x>a)a=x}return a}
 function seek(s,d,a,b,ply,qs){if((++nodes&1023)==0&&performance.now()>dead)stop=1;if(stop)return 0;if(d<=0)return qs?quiet(s,a,b,4):score(s);const M=gen(s).sort((x,y)=>rank(s,y)-rank(s,x));let any=0;
  for(const m of M){const u=make(s,m);if(hit(s,s.k[s.w?1:0],s.w)){unmake(s,m,u);continue}any=1;const x=-seek(s,d-1,-b,-a,ply+1,qs);unmake(s,m,u);if(stop)return 0;if(x>=b)return b;if(x>a)a=x}
  return any?a:inCheck(s)?-90000+ply:0}
 // the computer's move. Level 1 is a beginner who often blunders, level 4 looks five moves deep
 const LV=[{n:'Beginner',d:1,ms:200,rnd:.4},{n:'Casual',d:2,ms:400,rnd:.12},{n:'Club player',d:3,ms:900,rnd:0,qs:1},{n:'Master',d:5,ms:2200,rnd:0,qs:1}];
 function best(s0,lv,ms){const L=LV[lv],s=clone(s0),M=legal(s);if(!M.length)return null;if(Math.random()<L.rnd)return M[Math.floor(Math.random()*M.length)];stop=0;dead=performance.now()+(ms||L.ms);let pick=M[0],order=M.slice().sort((x,y)=>rank(s,y)-rank(s,x));
  for(let d=1;d<=L.d;d++){let a=-1e6,cur=null;const sc=[];for(const m of order){const u=make(s,m),x=-seek(s,d-1,-1e6,-a+(lv<2?60:0),1,L.qs);unmake(s,m,u);if(stop)break;sc.push([x,m]);if(x>a){a=x;cur=m}}if(stop&&d>1)break;if(cur){pick=cur;sc.sort((x,y)=>y[0]-x[0]);order=sc.map(x=>x[1]).concat(order.filter(m=>!sc.some(x=>x[1]==m)));if(lv<2&&sc.length>1&&Math.random()<.3&&sc[0][0]-sc[1][0]<80)pick=sc[1][1]}if(stop||a>80000)break}return pick}
 const sq=q=>'abcdefgh'[q&7]+((q>>3)+1),str=m=>sq(m[0])+sq(m[1])+m[2],parse=(s,t)=>typeof t=='string'&&legal(s).find(m=>str(m)==t)||null;
 // the move as it is written down, such as Nf3, exd5, O-O or e8=Q#
 function san(s,m){const p=s.b[m[0]],t=p.toUpperCase(),cap=s.b[m[1]]||m[3]==1;let o;if(m[3]==2)o='O-O';else if(m[3]==3)o='O-O-O';else{o=t=='P'?'':t;if(t=='P'){if(cap)o+=sq(m[0])[0]}else{const tw=legal(s).filter(x=>x[1]==m[1]&&x[0]!=m[0]&&s.b[x[0]]==p);if(tw.length)o+=tw.some(x=>(x[0]&7)==(m[0]&7))?tw.some(x=>(x[0]>>3)==(m[0]>>3))?sq(m[0]):sq(m[0])[1]:sq(m[0])[0]}o+=(cap?'x':'')+sq(m[1])+(m[2]?'='+m[2].toUpperCase():'')}const u=make(s,m),chk=inCheck(s),none=!legal(s).length;unmake(s,m,u);return o+(chk?none?'#':'+':'')}
 const key=s=>s.b.map(p=>p||'.').join('')+(s.w?'w':'b')+s.c.map(x=>x?1:0).join('')+s.ep;
 const bare=s=>{const r=s.b.filter(p=>p&&p!='K'&&p!='k');return!r.length||r.length==1&&'NnBb'.includes(r[0])};
 return{start,fromFen,clone,gen,legal,make,unmake,hit,inCheck,perft,best,san,str,parse,sq,key,bare,LV,VAL,W}})();

// ---------- drawing: turned boxwood and ebony pieces on a walnut and maple board ----------
const WOOD={c:new Map()};
// a sheet of wood grain, drawn once and reused
function woodTex(w,h,base,dark,seed,n=60){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');let s=seed;const R=()=>(s=(s*16807)%2147483647)/2147483647;g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const y=R()*h,a=R()*.16+.03,wob=R()*h*.05;g.strokeStyle=dark;g.globalAlpha=a;g.lineWidth=R()*h*.012+.4;g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=w/8)g.lineTo(x,y+Math.sin(x/w*6.3*(R()+.4)+i)*wob);g.stroke()}g.globalAlpha=1;return c}
const PIECE={
 base(g){g.beginPath();g.moveTo(.19,.91);g.lineTo(.81,.91);g.lineTo(.81,.86);g.quadraticCurveTo(.81,.82,.75,.82);g.lineTo(.25,.82);g.quadraticCurveTo(.19,.82,.19,.86);g.closePath();g.rect(.26,.755,.48,.065)},
 p(g){g.moveTo(.27,.76);g.quadraticCurveTo(.41,.66,.43,.47);g.lineTo(.57,.47);g.quadraticCurveTo(.59,.66,.73,.76);g.closePath();g.moveTo(.64,.455);g.ellipse(.5,.455,.14,.04,0,0,7);g.moveTo(.63,.31);g.arc(.5,.31,.13,0,7)},
 r(g){g.moveTo(.28,.76);g.lineTo(.34,.36);g.lineTo(.66,.36);g.lineTo(.72,.76);g.closePath();g.moveTo(.26,.37);g.lineTo(.26,.17);g.lineTo(.36,.17);g.lineTo(.36,.24);g.lineTo(.45,.24);g.lineTo(.45,.17);g.lineTo(.55,.17);g.lineTo(.55,.24);g.lineTo(.64,.24);g.lineTo(.64,.17);g.lineTo(.74,.17);g.lineTo(.74,.37);g.closePath()},
 b(g){g.moveTo(.28,.76);g.quadraticCurveTo(.43,.66,.44,.5);g.lineTo(.56,.5);g.quadraticCurveTo(.57,.66,.72,.76);g.closePath();g.moveTo(.65,.49);g.ellipse(.5,.49,.15,.04,0,0,7);g.moveTo(.5,.16);g.bezierCurveTo(.67,.27,.65,.41,.58,.47);g.lineTo(.42,.47);g.bezierCurveTo(.35,.41,.33,.27,.5,.16);g.closePath();g.moveTo(.54,.125);g.arc(.5,.125,.04,0,7)},
 n(g){g.moveTo(.29,.76);g.bezierCurveTo(.31,.6,.45,.54,.42,.43);g.bezierCurveTo(.36,.47,.3,.52,.24,.52);g.bezierCurveTo(.18,.52,.16,.46,.2,.42);g.bezierCurveTo(.26,.35,.32,.27,.39,.2);g.lineTo(.42,.11);g.lineTo(.49,.18);g.bezierCurveTo(.66,.21,.76,.4,.73,.76);g.closePath()},
 q(g){g.moveTo(.26,.76);g.quadraticCurveTo(.4,.63,.4,.46);g.lineTo(.6,.46);g.quadraticCurveTo(.6,.63,.74,.76);g.closePath();g.moveTo(.66,.455);g.ellipse(.5,.455,.16,.04,0,0,7);g.moveTo(.34,.43);g.lineTo(.25,.2);g.lineTo(.38,.32);g.lineTo(.42,.15);g.lineTo(.5,.31);g.lineTo(.58,.15);g.lineTo(.62,.32);g.lineTo(.75,.2);g.lineTo(.66,.43);g.closePath();for(const[x,y]of[[.25,.18],[.42,.13],[.58,.13],[.75,.18]]){g.moveTo(x+.032,y);g.arc(x,y,.032,0,7)}},
 k(g){g.moveTo(.26,.76);g.quadraticCurveTo(.4,.63,.4,.46);g.lineTo(.6,.46);g.quadraticCurveTo(.6,.63,.74,.76);g.closePath();g.moveTo(.66,.455);g.ellipse(.5,.455,.16,.04,0,0,7);g.moveTo(.34,.43);g.bezierCurveTo(.24,.36,.29,.22,.42,.25);g.bezierCurveTo(.46,.26,.5,.29,.5,.33);g.bezierCurveTo(.5,.29,.54,.26,.58,.25);g.bezierCurveTo(.71,.22,.76,.36,.66,.43);g.closePath();g.rect(.482,.07,.036,.2);g.rect(.435,.115,.13,.036)}};
function pieceImg(p,s){const k=p+s;let c=WOOD.c.get(k);if(c)return c;c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d'),w=p<'a',t=p.toLowerCase();g.scale(s,s);g.fillStyle='#0006';g.beginPath();g.ellipse(.52,.915,.33,.05,0,0,7);g.fill();
 const gr=g.createLinearGradient(.2,0,.82,0);if(w){gr.addColorStop(0,'#fff6dd');gr.addColorStop(.45,'#ecd09a');gr.addColorStop(1,'#b0844b')}else{gr.addColorStop(0,'#7a543a');gr.addColorStop(.45,'#3f2617');gr.addColorStop(1,'#170b05')}
 g.fillStyle=gr;g.strokeStyle=w?'#6a4a24':'#0c0603';g.lineWidth=.022;g.lineJoin='round';for(const part of[t,'base']){g.beginPath();PIECE[part](g);g.fill();g.stroke()}
 // a soft shine down the left, and the marks carved into each piece
 g.strokeStyle=w?'#ffffffb0':'#ffffff38';g.lineWidth=.02;g.lineCap='round';g.beginPath();if(t=='p'){g.arc(.5,.31,.085,2.6,4.1)}else if(t=='n'){g.moveTo(.4,.26);g.quadraticCurveTo(.32,.34,.27,.42)}else{g.moveTo(.37,.7);g.quadraticCurveTo(.44,.62,.445,.52)}g.stroke();
 g.strokeStyle=g.fillStyle=w?'#6a4a24':'#d9b98a';g.lineWidth=.02;g.beginPath();if(t=='b'){g.moveTo(.545,.25);g.lineTo(.47,.36)}else if(t=='n'){g.moveTo(.5,.24);g.quadraticCurveTo(.62,.34,.61,.56);g.moveTo(.415,.275);g.arc(.4,.275,.015,0,7)}else if(t=='r'){g.moveTo(.3,.37);g.lineTo(.7,.37)}g.stroke();WOOD.c.set(k,c);return c}
function chessBoardImg(S,flip){const k='cb'+S+flip;let c=WOOD.c.get(k);if(c)return c;c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),m=Math.round(S*.058),q=(S-2*m)/8;
 g.drawImage(woodTex(S,S,'#4b2a17','#1c0d06',7,90),0,0);const fr=g.createLinearGradient(0,0,S,S);fr.addColorStop(0,'#ffffff26');fr.addColorStop(.5,'#0000');fr.addColorStop(1,'#00000055');g.fillStyle=fr;g.fillRect(0,0,S,S);
 const lt=woodTex(256,256,'#ecd3a4','#b88d55',11,46),dk=woodTex(256,256,'#8b5a36','#4a2a14',23,52);for(let r=0;r<8;r++)for(let f=0;f<8;f++){const d=(r+f)%2==0,x=m+f*q,y=m+(7-r)*q,o=((r*13+f*29)%5)*30;g.save();g.beginPath();g.rect(x,y,q+.5,q+.5);g.clip();g.translate(x+q/2,y+q/2);if((r*3+f)%2)g.rotate(Math.PI);g.drawImage(d?dk:lt,o,o,100,100,-q/2,-q/2,q+.5,q+.5);g.restore()}
 g.strokeStyle='#e2b96a';g.lineWidth=Math.max(1.5,S*.004);g.strokeRect(m-g.lineWidth*1.5,m-g.lineWidth*1.5,S-2*m+g.lineWidth*3,S-2*m+g.lineWidth*3);g.strokeStyle='#00000066';g.lineWidth=1;g.strokeRect(m,m,S-2*m,S-2*m);
 g.fillStyle='#e9c987';g.font=`600 ${Math.round(m*.5)}px Cabin,sans-serif`;g.textAlign='center';g.textBaseline='middle';for(let i=0;i<8;i++){const a=flip?7-i:i;g.fillText('abcdefgh'[a],m+(i+.5)*q,S-m*.48);g.fillText(String(flip?i+1:8-i),m*.48,m+(i+.5)*q)}WOOD.c.set(k,c);return c}

// ---------- one game of chess on the screen ----------
function chessGame(o){const G={kind:'c',title:'Chess',vs:o.vs,me:o.me,id:o.id,s:CE.start(),log:[],myMoves:[],seen:0,sel:-1,tg:[],last:null,hint:null,over:null,flip:o.me==1,took:[[],[]],past:[],keys:[],busy:false,promo:null,anim:null,hist:[],quiet:false,tLast:Date.now()};G.keys.push(CE.key(G.s));
 const mine=()=>G.s.w==(G.me==0),geo=S=>{const m=Math.round(S*.058),q=(S-2*m)/8;return{m,q,xy:i=>{const f=i&7,r=i>>3;return[m+(G.flip?7-f:f)*q,m+(G.flip?r:7-r)*q]}}};
 G.draw=(g,S)=>{const{m,q,xy}=geo(S),b=G.s.b;g.drawImage(chessBoardImg(S,G.flip),0,0);const tint=(i,c)=>{const[x,y]=xy(i);g.fillStyle=c;g.fillRect(x,y,q,q)};if(G.last){tint(G.last[0],'#f5d76e55');tint(G.last[1],'#f5d76e77')}if(G.hint){tint(G.hint[0],'#6fd08c77');tint(G.hint[1],'#6fd08c99')}if(G.sel>=0)tint(G.sel,'#ffe27a99');
  if(CE.inCheck(G.s)){const[x,y]=xy(G.s.k[G.s.w?0:1]),r=g.createRadialGradient(x+q/2,y+q/2,q*.1,x+q/2,y+q/2,q*.7);r.addColorStop(0,'#ff3b2fcc');r.addColorStop(1,'#ff3b2f00');g.fillStyle=r;g.fillRect(x,y,q,q)}
  const a=G.anim,k=a?Math.min(1,(performance.now()-a.t)/170):1,ps=Math.round(q*1.04);for(let i=0;i<64;i++){const p=b[i];if(!p||a&&i==a.to&&k<1)continue;const[x,y]=xy(i);g.drawImage(pieceImg(p,ps),x+(q-ps)/2,y+(q-ps)/2-q*.03)}
  for(const t of G.tg){const[x,y]=xy(t);g.beginPath();if(b[t]){g.arc(x+q/2,y+q/2,q*.44,0,7);g.strokeStyle='#1d2a22aa';g.lineWidth=q*.08;g.stroke()}else{g.arc(x+q/2,y+q/2,q*.15,0,7);g.fillStyle='#1d2a2288';g.fill()}}
  if(G.puff){const u=(performance.now()-G.puff[1])/450;if(u>=1)G.puff=null;else if(u>0){const[x,y]=xy(G.puff[0]);for(const[r,w2]of[[.3+u*.6,.09],[.15+u*.4,.05]]){g.beginPath();g.arc(x+q/2,y+q/2,q*r,0,7);g.strokeStyle=`rgba(255,244,214,${(1-u)*.9})`;g.lineWidth=q*w2*(1-u)+1;g.stroke()}}}
  if(a&&k<1){const[x0,y0]=xy(a.from),[x1,y1]=xy(a.to),e=k*k*(3-2*k);g.drawImage(pieceImg(a.p,ps),x0+(x1-x0)*e+(q-ps)/2,y0+(y1-y0)*e+(q-ps)/2-q*.03)}else G.anim=null};
 const finish=(w,why)=>{G.over={w,why};G.sel=-1;G.tg=[];gameOver(G)};
 const status=()=>{const L=CE.legal(G.s);if(!L.length)return finish(CE.inCheck(G.s)?(G.s.w?1:0):-1,CE.inCheck(G.s)?'checkmate':'stalemate');if(CE.bare(G.s))return finish(-1,'not enough pieces left to win');if(G.s.hm>=100)return finish(-1,'fifty moves without a capture or pawn move');const k=CE.key(G.s);if(G.keys.filter(x=>x==k).length>=3)return finish(-1,'the same position three times')};
 G.play=(m,own)=>{const p=G.s.b[m[0]],cap=m[3]==1?(G.s.w?'p':'P'):G.s.b[m[1]],n=CE.san(G.s,m);G.past.push([CE.clone(G.s),G.last,G.took.map(x=>x.slice())]);if(cap)G.took[G.s.w?0:1].push(cap);G.hist.push(CE.str(m));CE.make(G.s,m);G.log.push(n);G.keys.push(CE.key(G.s));G.last=[m[0],m[1]];G.sel=-1;G.tg=[];G.hint=null;G.promo=null;if(G.quiet){status();return}G.anim={from:m[0],to:m[1],p:m[2]?p:G.s.b[m[1]],t:performance.now()};if(cap){G.puff=[m[3]==1?m[1]+(G.s.w?8:-8):m[1],performance.now()+150];G.fxEnd=performance.now()+650}sound(cap?'splat':'pick');status();gameMoved(G,own);gameRefresh();if(!G.over&&G.vs.bot!=null&&!mine())think()};
 G.load=L=>{G.quiet=true;for(const t of L){if(G.over)break;const m=CE.parse(G.s,t);if(!m)break;G.play(m)}G.quiet=false;G.anim=null;G.seen=G.hist.filter((_,i)=>i%2!=G.me).length};G.wake=()=>{if(G.vs.bot!=null&&!mine()&&!G.busy)think()};
 const think=()=>{G.busy=true;gameRefresh();setTimeout(()=>{if(GM.g!==G||G.over)return;const m=CE.best(G.s,G.vs.bot);G.busy=false;if(m)G.play(m)},380)};
 G.tap=(x,y,S)=>{if(G.over||G.busy||!mine()||G.promo)return;const{m,q}=geo(S),fx=Math.floor((x-m)/q),fy=Math.floor((y-m)/q);if(fx<0||fx>7||fy<0||fy>7){G.sel=-1;G.tg=[];return gameRefresh()}const i=(G.flip?fy:7-fy)*8+(G.flip?7-fx:fx),p=G.s.b[i];
  if(G.sel>=0&&G.tg.includes(i)){const L=CE.legal(G.s).filter(v=>v[0]==G.sel&&v[1]==i);if(L.length>1){G.promo=L;return gameRefresh()}return G.play(L[0],true)}
  if(p&&CE.W(p)==G.s.w){G.sel=i;G.tg=CE.legal(G.s).filter(v=>v[0]==i).map(v=>v[1])}else{G.sel=-1;G.tg=[]}gameRefresh()};
 // moves that arrive from the other player: each one must be legal or it is ignored
 G.peer=L=>{while(!G.over&&G.seen<L.length&&!mine()){const m=CE.parse(G.s,L[G.seen]);if(!m)return;G.seen++;G.play(m)}};
 G.back=()=>{if(G.busy||G.vs.pvp||!G.past.length)return;let n=mine()&&G.past.length>1?2:1;if(G.over&&!mine())n=1;while(n--&&G.past.length){const[s,l,t]=G.past.pop();G.s=s;G.last=l;G.took=t;G.log.pop();G.keys.pop();G.hist.pop()}G.over=null;G.done=0;gameMoved(G);G.sel=-1;G.tg=[];G.hint=null;gameRefresh();if(!mine())think()};
 G.panel=b=>{const you=G.me==0?'White':'Black',GL={P:'♙',N:'♘',B:'♗',R:'♖',Q:'♕',K:'♔',p:'♟',n:'♞',b:'♝',r:'♜',q:'♛',k:'♚'},cap=i=>G.took[i].slice().sort((x,y)=>CE.VAL[y.toLowerCase()]-CE.VAL[x.toLowerCase()]).map(p=>GL[p]).join('');
  const who=el('div','gwho');who.append(el('b','',G.vs.pvp?G.vs.name:`${CE.LV[G.vs.bot].n} (computer)`),el('span','',` plays ${G.me==0?'Black':'White'}`),el('div','gcap',cap(G.me==0?1:0)));b.append(who);
  b.append(el('p','gst',G.over?gameResult(G):G.busy?'Thinking…':mine()?(CE.inCheck(G.s)?'Check! Your move.':'Your move.'):G.vs.pvp?`Waiting for ${G.vs.name}…`:'…'));if(G.vs.pvp&&!G.over)b.append(el('p','s',`${mine()?'You have':G.vs.name+' has'} ${gameLeft(G.tLast)} to move. No move for 3 days means resigning.${G.vs.peer?'':' '+G.vs.name+' is away: your move is saved for them.'}`));
  if(G.promo){const r=el('div','gpromo');b.append(el('p','s','Promote the pawn to:'));for(const m of G.promo){const k=el('button','',{q:'Queen',r:'Rook',b:'Bishop',n:'Knight'}[m[2]]);k.onclick=()=>G.play(m,true);r.append(k)}b.append(r)}
  const ml=el('ol','gml');for(let i=0;i<G.log.length;i+=2){const li=el('li');li.append(el('span','',G.log[i]),el('span','',G.log[i+1]||''));ml.append(li)}b.append(ml);setTimeout(()=>ml.scrollTop=1e6);
  const me=el('div','gwho');me.append(el('b','','You'),el('span','',` play ${you}`),el('div','gcap',cap(G.me)));b.append(me);const r=el('div','gbt'),B=(t,f,c)=>{const k=el('button',c||'',t);k.onclick=f;r.append(k);return k};
  if(G.vs.bot!=null){B('Take back',G.back).disabled=!G.past.length||G.busy;if(!G.over)B('Hint',()=>{if(G.busy||!mine())return;const m=CE.best(G.s,2,350);if(m){G.hint=[m[0],m[1]];gameRefresh()}}).disabled=G.busy||!mine()}
  B('Turn board',()=>{G.flip=!G.flip;gameRefresh()});if(G.over){if(G.vs.bot!=null)B('Play again',()=>startGame('c',{bot:G.vs.bot},1-G.me),'go');B('Leave the table',()=>closeGame(),'go')}else{B('Leave the table',()=>closeGame());B(G.vs.pvp?'Resign':'Give up this game',()=>gameResign(G))}b.append(r)};
 return G}
