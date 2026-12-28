// Textures, materials and the parts every house is built from. Units are feet.
const $=i=>document.getElementById(i),phone=matchMedia('(pointer:coarse)').matches;
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R();
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sm=t=>(t=clamp(t,0,1),t*t*(3-2*t));

// ---------- textures ----------
const tex=(s,f,ft)=>{const c=document.createElement('canvas');c.width=c.height=s;f(c.getContext('2d'),s);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.repeat.set(1/ft,1/ft);return t};
const speck=(g,s,n,a)=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(${R()<.5?'0,0,0':'255,255,255'},${R()*a})`;g.fillRect(R()*s,R()*s,rr(1,4),rr(1,4))}};
const clap=n=>(g,s)=>{g.fillStyle='#fff';g.fillRect(0,0,s,s);const h=s/n;for(let i=0;i<n;i++){const q=g.createLinearGradient(0,i*h,0,i*h+h);q.addColorStop(0,'#d9d9d9');q.addColorStop(.25,'#fff');q.addColorStop(.86,'#f1f1f1');q.addColorStop(.9,'#777');q.addColorStop(1,'#9a9a9a');g.fillStyle=q;g.fillRect(0,i*h,s,h)}};
const shing=(rows,cols,lo,joint)=>(g,s)=>{g.fillStyle='#777';g.fillRect(0,0,s,s);const h=s/rows,w=s/cols;for(let r=0;r<rows;r++)for(let c=-1;c<=cols;c++){const l=rr(lo,255)|0;g.fillStyle=`rgb(${l},${l},${l})`;g.fillRect(c*w+(r%2)*w/2+joint,r*h,w-joint,h-joint*1.6)}speck(g,s,900,.12)};
const M={},mat=(k,color,map,o={})=>M[k]=new THREE.MeshLambertMaterial({color,...(map?{map}:{}),side:THREE.DoubleSide,...o});
const tC=tex(256,clap(6),3.2),tW=tex(256,clap(4),4),tS=tex(256,shing(6,9,150,2),4.4),tR=tex(256,shing(8,8,175,2),6),tB=tex(256,shing(12,6,160,3),3.2),tA=tex(256,shing(3,2,225,2),3);
const tU=tex(256,(g,s)=>{g.fillStyle='#f2f2f2';g.fillRect(0,0,s,s);speck(g,s,5000,.13)},6);
const tF=tex(256,(g,s)=>{g.fillStyle='#f6f6f6';g.fillRect(0,0,s,s);g.strokeStyle='#c4c4c4';g.lineWidth=2;for(let r=0;r<9;r++)for(let c=-1;c<9;c++){g.beginPath();g.arc((c+(r%2?.5:0)+.5)*s/8,r*s/8,s/16,0,Math.PI);g.stroke()}},6);
mat('cream','#e6dfcb',tC);mat('white','#f1efe8',tW);mat('ivory','#eeeade',tC);mat('brown','#6b4a35',tS);mat('asb','#a9a493',tA);
mat('stuc','#e9e2d2',tU);mat('buff','#b8a78c',tU);mat('scal','#f3efe4',tF);mat('found','#b9b4a8',tU);
mat('rDark','#4c4a4a',tR);mat('rGrey','#8d8b86',tR);mat('rBrown','#54443b',tR);mat('brick','#8b5a4b',tB);
mat('trim','#f7f5ee');mat('dk','#2f2a27');mat('grn','#26382d');mat('iron','#1b1b1c');mat('gar','#e9e5da');mat('conc','#bdb8ac',tU);mat('fence','#8a7a66');mat('rail','#94826a');
mat('clay','#c9b8a6');mat('clayR','#a08f80');mat('bark','#5d5148');mat('spr','#2d5a3c');mat('hedge','#6d9a45');mat('bush','#5f8f42');mat('lamp','#ffe9b0',null,{emissive:'#ffcf70',emissiveIntensity:.7});
M.glass=new THREE.MeshPhongMaterial({color:'#33424c',specular:'#3c4850',shininess:40,side:THREE.DoubleSide});

// ---------- geometry collector: everything merges to one mesh per material ----------
let G={},T=new THREE.Matrix4();const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function tri(m,P,I){const g=G[m]??={p:[],n:[],t:[]};P=P.map(p=>p.clone().applyMatrix4(T));
 let n=V(0,0,0);for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];n.x+=(a.y-b.y)*(a.z+b.z);n.y+=(a.z-b.z)*(a.x+b.x);n.z+=(a.x-b.x)*(a.y+b.y)}n.normalize();
 const h=Math.abs(n.y)>.98?V(1,0,0):V(n.z,0,-n.x).normalize(),w=V().crossVectors(n,h);if(w.y<0||Math.abs(n.y)>.98&&w.z>0)w.negate();
 for(const i of I){const p=P[i];g.p.push(p.x,p.y,p.z);g.n.push(n.x,n.y,n.z);g.t.push(p.dot(h),p.dot(w))}}
const face=(m,...P)=>{const I=[];for(let i=1;i<P.length-1;i++)I.push(0,i,i+1);tri(m,P,I)};
function box(m,x0,x1,y0,y1,z0,z1){const a=V(x0,y0,z0),b=V(x1,y0,z0),c=V(x1,y0,z1),d=V(x0,y0,z1),e=V(x0,y1,z0),f=V(x1,y1,z0),g=V(x1,y1,z1),h=V(x0,y1,z1);
 // outward winding
 face(m,d,c,g,h);face(m,b,a,e,f);face(m,c,b,f,g);face(m,a,d,h,e);face(m,h,g,f,e);face(m,a,b,c,d)}
const poly=(m,P2,f)=>{const p=P2.map(q=>new THREE.Vector2(...q)),I=THREE.ShapeUtils.triangulateShape(p,[]).flat();tri(m,P2.map(q=>f(...q)),I)};
function slab(m,a,b,c,d,t=.45,tr='trim'){const q=[a,b,c,d],lo=q.map(p=>V(p.x,p.y-t,p.z));face(m,...q);face(tr,...[...lo].reverse());for(let i=0;i<4;i++){const j=(i+1)%4;face(tr,q[i],lo[i],lo[j],q[j])}}
function limb(m,a,b,ra,rb,n=5){const d=b.clone().sub(a).normalize(),s=(Math.abs(d.y)<.9?V(0,1,0):V(1,0,0)).cross(d).normalize(),t=d.clone().cross(s),P=(c,r,i)=>c.clone().addScaledVector(s,Math.cos(i/n*6.283)*r).addScaledVector(t,Math.sin(i/n*6.283)*r);for(let i=0;i<n;i++)face(m,P(a,ra,i),P(a,ra,i+1),P(b,rb,i+1),P(b,rb,i))}
function blob(m,x,y,z,rx,ry,rz,n=8){const k=n/2+1|0,P=[];for(let i=0;i<=k;i++){P.push([]);for(let j=0;j<n;j++){const a=i/k*Math.PI,b=(j+i*.5)/n*6.283,q=rr(.86,1.12);P[i].push(V(x+Math.sin(a)*Math.cos(b)*rx*q,y+Math.cos(a)*ry*q,z+Math.sin(a)*Math.sin(b)*rz*q))}}for(let i=0;i<k;i++)for(let j=0;j<n;j++){const l=(j+1)%n;face(m,P[i][j],P[i][l],P[i+1][l]);face(m,P[i][j],P[i+1][l],P[i+1][j])}}

// ---------- house parts. Local frame: x = right as seen from the street, z = 0 at the front wall, back is -z ----------
const at=(ox,oz,s,dx)=>(m,a0,a1,y0,y1,d0,d1)=>{ // wall faces: s = 'f' front, 'e' right side, 'w' left side
 if(s=='f')box(m,ox+a0,ox+a1,y0,y1,oz+d0,oz+d1);else if(s=='e')box(m,ox+d0,ox+d1,y0,y1,oz+a0,oz+a1);else box(m,ox-d1,ox-d0,y0,y1,oz+a0,oz+a1)};
function win(F,c,y,w,h,o={}){const n=o.n||1,W=w*n,t=o.t||'trim',s=o.s||'trim',b=.32;F(t,c-W/2-b,c+W/2+b,y-b-.1,y+h+b,0,.16);
 for(let i=0;i<n;i++){const a=c-W/2+i*w+.1,e=a+w-.2;F(s,a,e,y,y+h,.16,.21);if(o.pic){F('glass',a+.12,e-.12,y+.12,y+h-.12,.21,.25)}else{F('glass',a+.16,e-.16,y+.16,y+h/2-.09,.21,.25);F('glass',a+.16,e-.16,y+h/2+.09,y+h-.16,.21,.25)}
  const g=o.g||0;for(let k=1;k<g;k++){const x=a+(e-a)*k/g;F(s,x-.045,x+.045,o.up?y+h/2:y,y+h,.25,.28)}if(g){for(const f of o.up?[.75]:o.pic?[.33,.66]:[.25,.75])F(s,a,e,y+h*f-.045,y+h*f+.045,.25,.28)}}
 if(o.sh)for(const q of[-1,1]){const x=c+q*(W/2+b+.6);F(o.sh,x-.55,x+.55,y-.2,y+h+.2,0,.18);for(let k=0;k<7;k++)F('iron',x-.4,x+.4,y+.2+k*h/7,y+.26+k*h/7,.18,.2)}}
function door(F,c,y,m,o={}){F(o.t||'trim',c-1.85,c+1.85,y,y+7.3,0,.18);F(m,c-1.5,c+1.5,y,y+6.9,.18,.28);const L=o.l;
 if(L=='fan')F('glass',c-.8,c+.8,y+5.5,y+6.2,.28,.31);if(L=='half'){F('glass',c-1,c+1,y+3.6,y+6.4,.28,.31);for(const k of[-.33,.33])F(m,c+k-.04,c+k+.04,y+3.6,y+6.4,.31,.34);for(const k of[4.5,5.5])F(m,c-1,c+1,y+k-.04,y+k+.04,.31,.34)}
 if(L=='full'){F('glass',c-1.1,c+1.1,y+.7,y+6.4,.28,.31);for(const k of[-.36,.36])F(m,c+k-.04,c+k+.04,y+.7,y+6.4,.31,.34);for(let k=1;k<5;k++)F(m,c-1.1,c+1.1,y+.7+k*1.14,y+.77+k*1.14,.31,.34)}
 if(L=='panel')for(const a of[-.75,.75])for(const b of[.6,2.6,4.7])F(m=='trim'?'lite':'iron',c+a-.5,c+a+.5,y+b,y+b+1.5,.28,.3)}
function steps(c,w,F,z0,m='brick',rail){const n=Math.max(2,Math.round(F/.65));for(let i=0;i<n;i++)box(m,c-w/2,c+w/2,-3,F-i*F/n,z0+(i?2.5+(i-1)*.95:0),z0+2.5+i*.95);
 if(rail)for(const s of[-1,1]){const x=c+s*(w/2-.15),zE=z0+2.3+(n-1)*.95,yE=F/n;limb(rail,V(x,F+2.9,z0+.2),V(x,F+2.9,z0+2.3),.09,.09,4);limb(rail,V(x,F+2.9,z0+2.3),V(x,yE+2.9,zE),.09,.09,4);limb(rail,V(x,yE,zE),V(x,yE+2.9,zE),.11,.11,4);limb(rail,V(x,F,z0+2.3),V(x,F+2.9,z0+2.3),.11,.11,4);for(let k=1;k<5;k++){const f=k/5;limb(rail,V(x,F+(yE-F)*f,z0+2.3+(zE-z0-2.3)*f),V(x,F+2.9+(yE-F)*f,z0+2.3+(zE-z0-2.3)*f),.05,.05,4)}}}
// body under a roof profile [[depth from front, height],...]; ridge runs along the street
function body(w,wall,roof,prof,D,o={}){const x0=o.x0||0,x1=x0+w,ov=o.ov??1.1,tr=o.tr||'trim',W=[[0,-6]];const yAt=d=>{for(let i=1;i<prof.length;i++)if(d<=prof[i][0]){const[a,b]=[prof[i-1],prof[i]];return a[1]+(b[1]-a[1])*(d-a[0])/(b[0]-a[0])}return prof.at(-1)[1]};
 W.push([0,yAt(0)-.3]);for(const p of prof)if(p[0]>0&&p[0]<D)W.push([p[0],p[1]-.3]);W.push([D,yAt(D)-.3],[D,-6]);
 for(const x of[x0,x1])poly(wall,W,(d,y)=>V(x,y,-d));if(!o.noFront)face(wall,V(x0,-6,0),V(x1,-6,0),V(x1,yAt(0)-.2,0),V(x0,yAt(0)-.2,0));face(wall,V(x0,-6,-D),V(x1,-6,-D),V(x1,yAt(D)-.2,-D),V(x0,yAt(D)-.2,-D));
 for(let i=1;i<prof.length;i++){const[a,b]=[prof[i-1],prof[i]];slab(roof,V(x0-ov,a[1],-a[0]),V(x1+ov,a[1],-a[0]),V(x1+ov,b[1],-b[0]),V(x0-ov,b[1],-b[0]),.4,tr)}
 // foundation band
 const f=o.f;if(f)box('found',x0-.08,x1+.08,-6,f-.3,-D-.08,.08);return yAt}
function shed(x0,x1,d,y0,y1,rd,ry,wall,roof,tr='trim'){face(wall,V(x0,y0-1,-d),V(x1,y0-1,-d),V(x1,y1,-d),V(x0,y1,-d));for(const x of[x0,x1])poly(wall,[[d,y0-1],[d,y1],[rd,ry-.3],[rd,y0]],(a,y)=>V(x,y,-a));
 const k=(ry-y1)/(rd-d);slab(roof,V(x0-.9,y1+.2-k*1.5,-d+1.5),V(x1+.9,y1+.2-k*1.5,-d+1.5),V(x1+.9,ry+.1,-rd),V(x0-.9,ry+.1,-rd),.45,tr)}
// gable roof whose ridge runs front to back
function gab(c,w,y,h,z0,z1,roof,wall,o={}){const tr=o.tr||'trim',ov=o.ov??.7,k=h/(w/2);for(const s of[-1,1])slab(roof,V(c+s*(w/2+ov),y-k*ov,z1+ov*.8),V(c,y+h,z1+ov*.8),V(c,y+h,z0),V(c+s*(w/2+ov),y-k*ov,z0),.4,tr);if(wall)face(wall,V(c-w/2,y-.1,z1),V(c+w/2,y-.1,z1),V(c,y+h-.2,z1))}
const chim=(x,z,w,d,y0,y1)=>{box('brick',x-w/2,x+w/2,y0,y1,z-d/2,z+d/2);box('brick',x-w/2-.2,x+w/2+.2,y1-1,y1-.4,z-d/2-.2,z+d/2+.2);box('conc',x-w/2+.2,x+w/2-.2,y1,y1+.3,z-d/2+.2,z+d/2-.2)};
const hip=(roof,x0,x1,y,h,z0,z1,o=1,tr='trim')=>{const a=V(x0,y,z1+o),b=V(x1+o,y,z1+o),c=V(x1+o,y,z0-o),d=V(x0,y,z0-o),m=(z0+z1)/2,p=V(x0,y+h,m),q=V(x1-(z1-z0)*.28,y+h,m);face(roof,a,b,q,p);face(roof,b,c,q);face(roof,c,d,p,q);box(tr,x0,x1+o,y-.4,y,z0-o,z1+o)};


// ---------- planting ----------
// Summer trees: trunk and main limbs, then a crown of leafy clumps faced with leaf cards
const leafy=(g,s,cut)=>{const T0=['#fff','#e4e8d8','#c3ccb0','#9aa886','#f4f7e6'];if(!cut){g.fillStyle='#8d9a78';g.fillRect(0,0,s,s)}for(let i=0;i<(cut?250:900);i++){let x=R()*s,y=R()*s;if(cut){const a=R()*6.283,q=Math.sqrt(R())*s*.43*(.78+.22*Math.sin(a*5+1));x=s/2+Math.cos(a)*q;y=s/2+Math.sin(a)*q}const l=rr(.035,.06)*s,a=R()*6.283;g.fillStyle=T0[Math.min(4,i/(cut?250:900)*3+R()*2.4|0)];for(const X of cut?[0]:[-s,0,s])for(const Y of cut?[0]:[-s,0,s]){if(x+X<-l||x+X>s+l||y+Y<-l||y+Y>s+l)continue;g.save();g.translate(x+X,y+Y);g.rotate(a);g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(0,-l*.75,l,0);g.quadraticCurveTo(0,l*.75,-l,0);g.fill();g.restore()}}};
const tLeaf=tex(256,(g,s)=>leafy(g,s,0),7),tCard=(()=>{const t=tex(256,(g,s)=>leafy(g,s,1),1);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t})();
const LEAF={A:'#5f8f3a',B:'#466f33',C:'#7da447',D:'#6b3a3c'};for(const k in LEAF){mat('leaf'+k,LEAF[k],tLeaf,{emissive:LEAF[k],emissiveIntensity:.1});const m=mat('card'+k,LEAF[k],tCard,{alphaTest:.45,emissive:LEAF[k],emissiveIntensity:.1});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.0;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')}}
for(const k of['hedge','bush'])M[k].map=tex(256,(g,s)=>leafy(g,s,0),2.6);mat('hydB','#7f9bd6');mat('hydP','#d991b4');mat('hydW','#f3f1e4');
const put3=(m,P,N,U)=>{const g=G[m]??={p:[],n:[],t:[]};for(const i of P.length==4?[0,1,2,0,2,3]:[0,1,2]){const p=P[i].clone().applyMatrix4(T);g.p.push(p.x,p.y,p.z);g.n.push(N[i].x,N[i].y,N[i].z);g.t.push(U[i][0],U[i][1])}};
function crown(k,cx,cy,cz,rx,ry,cards){const N0=phone?5:7,c0=V(cx,cy-ry*.35,cz),nor=p=>p.clone().sub(c0).divide(V(rx,ry,rx)).normalize();const clump=(x,y,z,r)=>{const n=6,K=4,P=[];for(let i=0;i<=K;i++){P.push([]);for(let j=0;j<n;j++){const a=i/K*Math.PI,b=(j+i*.5)/n*6.283,q=r*rr(.86,1.1);P[i].push(V(x+Math.sin(a)*Math.cos(b)*q,y+Math.cos(a)*q*.86,z+Math.sin(a)*Math.sin(b)*q))}}const m='leaf'+k;for(let i=0;i<K;i++)for(let j=0;j<n;j++){const l=(j+1)%n;for(const q of[[P[i][j],P[i][l],P[i+1][l]],[P[i][j],P[i+1][l],P[i+1][j]]]){if(i==0&&q[0]===P[0][j]&&q[1]===P[0][l]&&0)continue;put3(m,q,q.map(nor),q.map(p=>[p.x+p.z*.6,p.y+p.z*.3]))}}
  for(let i=0;i<cards;i++){const u=rr(-.75,1),b=R()*6.283,w=Math.sqrt(1-u*u),d=V(w*Math.cos(b),u,w*Math.sin(b)),c=V(x,y,z).addScaledVector(d,r*.93),s=r*rr(.5,.72),t=V(rr(-1,1),rr(-1,1),rr(-1,1)).cross(d).normalize(),o=d.clone().cross(t).addScaledVector(d,rr(-.7,.7)).normalize(),q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,f])=>c.clone().addScaledVector(t,e*s).addScaledVector(o,f*s));put3('card'+k,q,q.map(nor),[[0,0],[1,0],[1,1],[0,1]])}};
 clump(cx,cy+ry*.12,cz,Math.min(rx,ry)*.72);for(let i=0;i<N0;i++){const a=i*2.4+cx,u=-.45+1.15*i/(N0-1),w=Math.sqrt(Math.max(0,1-u*u));clump(cx+Math.cos(a)*w*rx*.58,cy+u*ry*.62,cz+Math.sin(a)*w*rx*.58,Math.min(rx,ry)*rr(.48,.6))}}
function tree(u,v,h,r=.9,lv=5){const b=V(u,gy(u,v)-.5,-v),lean=V(rr(-.05,.05),1,rr(-.05,.05)).normalize(),t=b.clone().addScaledVector(lean,h*.36);limb('bark',b,b.clone().addScaledVector(lean,h*.05),r*1.35,r,7);limb('bark',b,t,r,r*.68,7);const n=4;for(let i=0;i<n;i++){const a=i*1.571+rr(-.4,.4),e=t.clone().add(V(Math.cos(a)*h*.15,h*rr(.2,.3),Math.sin(a)*h*.15));limb('bark',t.clone().addScaledVector(lean,-h*.05),e,r*.5,r*.18,4)}
 const q=R(),k=q<.4?'A':q<.7?'B':q<.96?'C':'D',w=h*rr(.25,.31);crown(k,t.x+lean.x*h*.3,b.y+h*.68,t.z,w,h*rr(.28,.32),phone?4:8);blk({x:u,y:v,a:0,x0:-r,x1:r,b0:-r,b1:r,tr:r,top:b.y+h*.38})}
function spruce(u,v,h,lo=7){const y=gy(u,v);limb('bark',V(u,y-.5,-v),V(u,y+h*.9,-v),.95,.15,7);const n=11;for(let i=0;i<n;i++){const f=i/n,yy=y+lo+(h-lo)*f,rad=(1-f)*h*.2+.7,k=11,t=V(u,yy+(h-lo)/n*1.9,-v),P=Array.from({length:k},(_,j)=>{const q=rad*(j%2?.62:1)*rr(.85,1.12);return V(u+Math.cos(j/k*6.283+i)*q,yy-rr(.2,1.2),-v+Math.sin(j/k*6.283+i)*q)});for(let j=0;j<k;j++)face('spr',t,P[(j+1)%k],P[j])}blk({x:u,y:v,a:0,x0:-1,x1:1,b0:-1,b1:1,tr:.95,top:y+h,cone:[y+lo,h-lo,h*.2]})}
const bush=(u,v,r,h=r*.85,m='bush')=>blob(m,u,gy(u,v)+h*.7,-v,r,h,r);
function hedge(u0,u1,v,h,w=1.5){for(let u=u0;u<u1;u+=1.7)blob('hedge',u+.8,gy(u,v)+h*.45,-v,1.5,h*.62,w,7)}
const segD=(p,x,y)=>{let b=1e9;for(let i=1;i<p.length;i++){const[a,c]=p[i-1],[d,e]=p[i],l=(d-a)**2+(e-c)**2,t=l?clamp(((x-a)*(d-a)+(y-c)*(e-c))/l,0,1):0,q=Math.hypot(x-a-t*(d-a),y-c-t*(e-c));if(q<b)b=q}return b};
const inP=(P,x,y)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[c,d]=P[j];if(b>y!=d>y&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r};
const lerpAt=(P,y)=>{for(let i=1;i<P.length;i++)if(y>=P[i][1]){const[a,b]=P[i-1],[c,d]=P[i];return b==d?c:c+(a-c)*clamp((y-d)/(b-d),0,1)}return P.at(-1)[0]};

// extra materials
mat('bk','#84503f',tB);mat('tile','#8a5b48',tR);mat('slate','#74777d',tR);mat('deep','#5d6b58',tC);mat('cwh','#f4f2ea',tC);mat('whb','#f6f3ec',tex(256,(g,s)=>{g.fillStyle='#fff';g.fillRect(0,0,s,s);g.strokeStyle='#d2cfc8';g.lineWidth=1.5;for(let i=0;i<12;i++){const y=i*s/12;g.strokeRect(-2,y,s+4,s/12);for(let k=0;k<7;k++){g.beginPath();g.moveTo((k+(i%2)/2)*s/6,y);g.lineTo((k+(i%2)/2)*s/6,y+s/12);g.stroke()}}},3.2));mat('navy','#1f2f4d');mat('deck','#9a8a74',tC);mat('stw','#efe8da',tU);
const tT=tex(256,(g,s)=>{g.fillStyle='#8f8a80';g.fillRect(0,0,s,s);for(let i=0;i<230;i++){const l=rr(150,245)|0,x=R()*s,y=R()*s,w=rr(16,40),h=rr(12,24);for(const a of[0,-s])for(const b of[0,-s]){g.fillStyle='#7d786f';g.fillRect(x+a-1.5,y+b-1.5,w+3,h+3);g.fillStyle=`rgb(${l},${l-6},${l-16})`;g.fillRect(x+a,y+b,w,h)}}speck(g,s,1200,.12)},7);mat('stone','#c4b9a6',tT);

// more parts: b is distance back from the front line
const bx=(m,x0,x1,y0,y1,b0,b1)=>box(m,x0,x1,y0,y1,-b1,-b0);
function push(x,b,deg,fn){const s=T;T=s.clone().multiply(new THREE.Matrix4().makeRotationY(deg*Math.PI/180).setPosition(x,0,-b));fn();T=s}
function hip4(roof,x0,x1,b0,b1,y,h,ov=2,tr='trim'){const X=x0-ov,Y=x1+ov,F=-b0+ov,B=-b1-ov,w=Y-X,d=F-B,k=Math.min(w,d)/2;const a=V(X,y,F),b=V(Y,y,F),c=V(Y,y,B),e=V(X,y,B);
 if(w>=d){const p=V(X+k,y+h,(F+B)/2),q=V(Y-k,y+h,(F+B)/2);face(roof,a,b,q,p);face(roof,b,c,q);face(roof,c,e,p,q);face(roof,e,a,p)}else{const p=V((X+Y)/2,y+h,F-k),q=V((X+Y)/2,y+h,B+k);face(roof,a,b,p);face(roof,b,c,q,p);face(roof,c,e,q);face(roof,e,a,p,q)}box(tr,X,Y,y-.5,y-.02,B,F)}
function xbody(prof,wall,roof,b0,b1,ov=.9,tr='trim'){const P=[[prof[0][0],-8],...prof.map(p=>[p[0],p[1]-.2]),[prof.at(-1)[0],-8]];for(const b of[b0,b1])poly(wall,P,(x,y)=>V(x,y,-b));for(const p of[prof[0],prof.at(-1)])face(wall,V(p[0],-8,-b0),V(p[0],-8,-b1),V(p[0],p[1]-.2,-b1),V(p[0],p[1]-.2,-b0));
 for(let i=1;i<prof.length;i++){let[a,b]=[prof[i-1],prof[i]];const k=(b[1]-a[1])/(b[0]-a[0]);if(i==1)a=[a[0]-ov,a[1]-k*ov];if(i==prof.length-1)b=[b[0]+ov,b[1]+k*ov];slab(roof,V(a[0],a[1],-b0+ov),V(b[0],b[1],-b0+ov),V(b[0],b[1],-b1-ov),V(a[0],a[1],-b1-ov),.4,tr)}}
const col=(x,b,y0,y1,r=.55,m='trim')=>{limb(m,V(x,y0,-b),V(x,y1,-b),r,r*.85,10);bx(m,x-r*1.4,x+r*1.4,y0,y0+.4,b-r*1.4,b+r*1.4);bx(m,x-r*1.4,x+r*1.4,y1-.45,y1,b-r*1.4,b+r*1.4)};
const disc=(m,x,y,z,r,a0=0,a1=6.2832,n=20)=>face(m,...Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return V(x+Math.cos(a)*r,y+Math.sin(a)*r,z)}));
const rail=(x0,b0,x1,b1,y,h=2.8,m='trim',s=.8,lat)=>{const a=V(x0,y+h,-b0),b=V(x1,y+h,-b1),l=a.distanceTo(b),n=Math.max(1,Math.round(l/s));limb(m,a,b,.1,.1,4);const d=V(0,h-.3,0);limb(m,a.clone().sub(d),b.clone().sub(d),.08,.08,4);for(let i=0;i<=n;i++){const p=a.clone().lerp(b,i/n);if(lat&&i<n){const q=a.clone().lerp(b,(i+1)/n);limb(m,p,q.clone().sub(d),.06,.06,4);limb(m,p.clone().sub(d),q,.06,.06,4)}limb(m,p,p.clone().sub(d),.05,.05,4)}};
const cornice=(x0,x1,b0,b1,y,m='trim',s=2.6)=>{bx(m,x0-1.2,x1+1.2,y-.9,y,b0-1.2,b1+1.2);for(let x=x0+.5;x<x1;x+=s){bx(m,x,x+.5,y-1.6,y-.9,b0-1,b0);bx(m,x,x+.5,y-1.6,y-.9,b1,b1+1)}for(let b=b0+.5;b<b1;b+=s){bx(m,x0-1,x0,y-1.6,y-.9,b,b+.5);bx(m,x1,x1+1,y-1.6,y-.9,b,b+.5)}};
const row=(F,xs,y,w,h,o)=>xs.forEach(x=>win(F,x,y,w,h,o));
function dorm(x,b,y,w,h,deg,wall,roof,o={},tr='trim'){push(x,b,deg,()=>{bx(wall,-w/2,w/2,y-3,y+h,0,o.l||9);hip4(roof,-w/2,w/2,0,o.l||9,y+h,o.rh||1.8,.8,tr);win(at(0,0,'f'),0,y+.7,o.w||2.4,h-1.4,o)})}

mat('thatch','#6f6656',tR);mat('vic','#56636c',tC);mat('lite','#d9d3c4',tS);mat('taupe','#8a7561',tW);mat('wood','#b39872',tC);mat('gsid','#7f8a8c',tW);
const KIT=(()=>{const K={t:'dk'},B={sh:'dk'},T1={sh:'trim'},f=at(0,0,'f'),fr=b=>at(0,-b,'f'),ri=(x,b=0)=>at(x,-b,'e'),le=(x,b=0)=>at(x,-b,'w');
 // house shapes used again and again
 const gb=(x0,x1,b0,b1,e,r,w,rf,o={})=>push(0,b0,0,()=>{const d=b1-b0;body(x1-x0,w,rf,[[-1.2,e-1],[d/2,r],[d+1.2,e-1]],d,{x0,ov:.8,...o})});
 const dutch=(x0,x1,b0,b1,lo,up,r,w,rf,o={})=>push(0,b0,0,()=>{const d=b1-b0,m=lo+(up-lo)*.85;body(x1-x0,w,rf,[[-1.8,lo],[d*.17,m],[d/2,r],[d*.83,m],[d+1.8,lo]],d,{x0,ov:.7,...o});shed(x0+1,x1-1,2,lo+1.2,up,d/2,r+.1,w,rf,o.tr)});
 const low=(m,x0,x1,b0,b1,y)=>bx(m,x0-.12,x1+.12,-8,y,b0-.12,b1+.12);
 const pent=(x0,x1,b,y,p,rf,h=2.4)=>slab(rf,V(x0-.8,y,-b+p),V(x1+.8,y,-b+p),V(x1+.8,y+h,-b),V(x0-.8,y+h,-b),.3);
 const aw=(b,x,y,w,h,o={})=>{win(fr(b),x,y,w,h,{pic:1,...o});disc(o.t||'trim',x,y+h,-b+.2,w/2+.35,0,Math.PI);disc('glass',x,y+h+.1,-b+.27,w/2-.15,0,Math.PI)};
 const gd=(F,c,w,y,h=7,m='gar')=>{F('trim',c-w/2-.5,c+w/2+.5,y,y+h+.5,0,.16);F(m,c-w/2,c+w/2,y,y+h,.16,.26);for(let i=1;i<4;i++)F('found',c-w/2,c+w/2,y+i*h/4,y+i*h/4+.08,.26,.3)};
 const ent=(c,b,p,w,F,rf,h=3,o={})=>{bx('conc',c-w/2,c+w/2,-6,F-.05,b-p,b);if(!o.nc)for(const s of[-1,1])col(c+s*(w/2-.6),b-p+.7,F,F+8,.4,o.m||'trim');gab(c,w+1,F+8.1,h,-b-.2,-b+p,rf,o.m||'trim',{ov:.6})};
 const gdorm=(x,b,y,w,h,wall,rf,o={})=>{const z=-b;face(wall,V(x-w/2,y-1,z),V(x+w/2,y-1,z),V(x+w/2,y+h,z),V(x-w/2,y+h,z));for(const s of[-1,1])face(wall,V(x+s*w/2,y-1,z),V(x+s*w/2,y+h,z),V(x+s*w/2,y+h,z-8));gab(x,w,y+h,o.rh||2.2,z-9,z,rf,wall,{ov:.5});if(o.arch)aw(b,x,y+.5,o.w||2.4,h-1.6,{g:2});else win(fr(b),x,y+.6,o.w||2.4,h-1,o)};
 const sides=(x0,x1,bs,ys,o,w=2.6,h=4.7)=>{for(const b of bs)for(const y of ys){win(ri(x1),-b,y,w,h,o);win(le(x0),-b,y,w,h,o)}};
 const stp=(c,w,F,b,m='conc',r)=>push(0,b,0,()=>steps(c,w,F,0,m,r));
return{K,B,T1,f,fr,ri,le,gb,dutch,low,pent,aw,gd,ent,gdorm,sides,stp}})();
