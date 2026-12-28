// ---------- The Weeping Beech: a bar on 235th Street by the station, with an inside you can walk into ----------
// Laid out in its own frame: x runs along the front (east is up), b runs back from the street. Heights are above its floor.
let BEECH_CK;{const dots=(bg,cols,n,r)=>(g,s)=>{g.fillStyle=bg;g.fillRect(0,0,s,s);for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];g.beginPath();g.ellipse(Math.random()*s,Math.random()*s,r*(.6+Math.random()),r*(.5+Math.random()*.6),Math.random()*3,0,6.3);g.fill()}};
 mat('pebble','#ffffff',tex(256,dots('#c9b68c',['#e2d2a8','#d8c596','#b9a57c','#efe3c0','#a89670','#d1bd92'],1500,5),3));
 mat('check','#ffffff',BEECH_CK=tex(64,(g,s)=>{g.fillStyle='#f1efe8';g.fillRect(0,0,s,s);g.fillStyle='#16161a';g.fillRect(0,0,s/2,s/2);g.fillRect(s/2,s/2,s/2,s/2)},2.4));
 const lit=(k,c,m,e=.5)=>mat(k,c,m,{emissive:c,emissiveIntensity:e,...(m?{emissiveMap:m}:{})});lit('floorW','#6a4630',tW);lit('wain','#3a251d',tW);lit('barW','#36221a',null,.6);lit('barT','#70482a');lit('pubG','#1f4a33',null,.55);lit('ceil','#2c2925');lit('brickIn','#8b5a4b',tB,.45);mat('tapR','#b3261e',null,{emissive:'#b3261e',emissiveIntensity:.4});mat('awn','#1d5a38');mat('brass','#b08d3c');mat('btA','#7a4a18');mat('btG','#2f6b3d');mat('btC','#c9d4d6');mat('mirr','#8fa3a8');
M.check.emissive=new THREE.Color('#ffffff');M.check.emissiveMap=BEECH_CK;M.check.emissiveIntensity=.4;
 M.win2=new THREE.MeshLambertMaterial({color:'#b9d3d8',transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false})}
const BEECH=(()=>{const O=[1586,-2927],A=Math.atan2(-.801,.598),c=Math.cos(A),s=Math.sin(A),Z=40,W=48,D=66,H=10.8;
 const LC=(x,y)=>[(x-O[0])*c+(y-O[1])*s,-(x-O[0])*s+(y-O[1])*c],XY=(x,b)=>[O[0]+x*c-b*s,O[1]+x*s+b*c];
 const far=(x,y)=>x<1550||x>1705||y<-3000||y>-2855;
 const ground=(x,y,h)=>{if(far(x,y))return h;const[u,b]=LC(x,y),e=Math.max(-6-u,u-(W+6),-8-b,b-(D+6));return e<=0?Z:Z+(h-Z)*sm(e/14)};
 // the dining floor is one step up
 const up=(x,y)=>{if(far(x,y))return null;const[u,b]=LC(x,y);return u>13.1&&u<29.3&&b>21&&b<57.3?Z+(b<22?.3:.6):null};
 const inBar=(x,y)=>{if(far(x,y))return false;const[u,b]=LC(x,y);return u>0&&u<W&&b>0&&b<58&&(u<30||b<15)};
 const near=(x,y)=>{if(far(x,y))return false;const[u,b]=LC(x,y);return u>-8&&u<W+8&&b>-14&&b<D+8};
 const fr=(f,ox=0,ob=0,a=0)=>{const k=T,[x,y]=XY(ox,ob);T=new THREE.Matrix4().makeRotationY(A+a).setPosition(x,Z,-y);try{f()}finally{T=k}};
 const X=(m,x0,x1,b0,b1,z0,z1)=>box(m,x0,x1,z0,z1,-b1,-b0),bk=(x0,x1,b0,b1,top=12.4)=>blk({x:O[0],y:O[1],a:A,x0,x1,b0,b1,top:Z+top});
 const P=(x,b,z)=>V(x,z,-b);
 // a wall with pebble-dash to the waist, glass above, and a plain band over the glass; drawn along x from 0 to L in whatever frame is set
 const front=(L,gap)=>{const seg=(a,b)=>{if(b-a<.1)return;X('pebble',a,b,-.1,.7,0,3.4);X('trim',a,b,-.22,.8,3.4,3.62);X('win2',a,b,.3,.36,3.62,8.6);X('awn',a,b,0,.7,8.6,12.4);for(let q=a;q<=b+.01;q+=(b-a)/Math.max(1,Math.round((b-a)/4.2)))X('barW',q-.12,q+.12,.12,.56,3.62,8.6);X('wain',a,b,.7,.84,0,3.4);X('wain',a,b,.7,.92,3.4,3.55);X('pubG',a,b,.7,.8,8.6,H)};
   if(gap){seg(0,gap[0]);seg(gap[1],L);X('awn',gap[0],gap[1],0,.7,8,12.4);X('win2',gap[0],gap[1],.3,.36,7.5,8)}else seg(0,L)};
 const awning=(a,b)=>{face('awn',P(a,-.1,11.7),P(b,-.1,11.7),P(b,-3.3,8.3),P(a,-3.3,8.3));face('awn',P(a,-3.3,8.3),P(b,-3.3,8.3),P(b,-3.3,7.4),P(a,-3.3,7.4));for(const q of[a,b])face('awn',P(q,-.1,11.7),P(q,-3.3,8.3),P(q,-.1,8.3))};
 const DG=Math.atan2(-10,9),DL=Math.hypot(9,10);
 function shell(){fr(()=>{
   // side and back walls, and the plain block that fills the rest of the building behind the foyer
   X('brick',0,.7,10,D,0,12.4);X('brick',0,30,D-.7,D,0,12.4);X('brick',30,W,15,D,0,12.4);X('brick',W-.7,W,0,15,0,12.4);X('brick',42.3,43,.7,4,0,H);X('brick',42.3,43,9,14.3,0,H);X('brick',42.3,43,4,9,7.2,H);
   // roof and ceiling
   X('rDark',9,W,0,D,H+.1,12.5);X('rDark',0,9,10,D,H+.1,12.5);for(const z of[H+.1,12.5])face('rDark',P(9,0,z),P(9,10,z),P(0,10,z));X('ceil',9,W,0,D,H,H+.1);X('ceil',0,9,10,D,H,H+.1);face('ceil',P(9,0,H),P(9,10,H),P(0,10,H));
   // floors
   X('floorW',9,29.3,.7,57.3,-.3,.06);X('floorW',.7,9,10,57.3,-.3,.06);face('floorW',P(9,.7,.06),P(9,10,.06),P(.7,10,.06));X('check',30,42.3,.7,14.3,-.3,.07);X('floorW',43,W-.7,.7,14.3,-.3,.06);X('conc',-1,W+1,-5,0,-.6,.03);
   bk(0,.7,10,D);bk(0,30,D-.7,D);bk(30,W,15,D);bk(W-.7,W,0,15);bk(42.3,43,0,15)});
  // the street front: the long run with the way in, and the corner cut back along 235th Street
  fr(()=>{front(39,[26,31]);awning(-.3,39.3);X('barW',25.75,26,-.05,.75,0,8);X('barW',31,31.25,-.05,.75,0,8);X('awn',31.2,31.4,.7,5.6,.1,7.4);X('brass',31.15,31.45,4.4,4.7,3.4,3.9)},9,0);
  fr(()=>{front(DL);awning(-.2,DL+.4)},0,10,DG);
  fr(()=>{bk(9,35,0,.7);bk(40,W,0,.7)});blk({x:XY(0,10)[0],y:XY(0,10)[1],a:A+DG,x0:0,x1:DL,b0:0,b1:.7,top:Z+12.4})}
 const stool=(x,b)=>{limb('brass',P(x,b,.05),P(x,b,2.45),.12,.1,6);limb('brass',P(x,b,.05),P(x,b,.12),.75,.75,8);limb('barW',P(x,b,2.45),P(x,b,2.7),.62,.62,10)};
 const NPC=[['#7a2e2e','#2d3550','#d7a783','#3a2a1c'],['#2f5d7a','#3a3a3a','#c58f6b','#1c1a18'],['#e6dfcb','#34425e','#e0b796','#8a5a2c'],['#5b7a3a','#4a3b2e','#8a5f44','#111111'],['#c9a23a','#2a2a30','#d7a783','#b9b5a6'],['#6a3f7a','#34425e','#e0b796','#5a3418'],['#b65a2e','#2d3550','#c58f6b','#2a1a10'],['#3a6a6a','#3a3a3a','#d7a783','#6a4a2a']];
 const tone=(k,c)=>{if(!M[k])mat(k,c,null,{emissive:c,emissiveIntensity:.45});return k};
 const person=(i,h,sit)=>{const[a,b,c,d]=NPC[i%NPC.length],sh=tone('np'+a,a),pa=tone('np'+b,b),sk=tone('np'+c,c),hr=tone('np'+d,d);
  if(sit){for(const k of[-.32,.32]){box(pa,-.2,1.25,h,h+.42,k-.22,k+.22);box(pa,.95,1.3,Math.max(0,h-1.55),h+.1,k-.2,k+.2);box('dk',.95,1.65,Math.max(0,h-1.55),Math.max(.22,h-1.33),k-.2,k+.2)}}else for(const k of[-.32,.32]){box(pa,-.22,.22,.2,h,k-.22,k+.22);box('dk',-.24,.5,0,.24,k-.24,k+.24)}
  const y=h+(sit?.3:0);box(sh,-.36,.36,y,y+2.05,-.64,.64);for(const k of[-1,1]){box(sh,-.14,.26,y+1.15,y+2,k*.64,k*.9);box(sk,.1,1.15,y+1.1,y+1.34,Math.min(k*.62,k*.86),Math.max(k*.62,k*.86))}box(sk,-.15,.15,y+2.05,y+2.3,-.15,.15);box(sk,-.3,.34,y+2.28,y+3.12,-.32,.32);box(hr,-.36,.3,y+2.85,y+3.25,-.36,.36);box(hr,-.38,-.12,y+2.4,y+3.1,-.36,.36);return y};
 const seat=(i,x,b,h,a,extra)=>{const k=T;T=T.clone().multiply(new THREE.Matrix4().makeRotationY(a).setPosition(x,0,-b));try{const y=person(i,h,1);extra&&extra(y)}finally{T=k}};
 const DIN={i:0,who:[[0,1],[2,3],[],[0,1,3],[1,3],[0,2],[]]};
 function inside(){DIN.i=0;fr(()=>{
   // dark wood to the waist, dark green above
   const pan=(x0,x1,b0,b1)=>{X('wain',x0,x1,b0,b1,0,3.4);X('pubG',x0+(x1-x0>1?0:.03),x1-(x1-x0>1?0:.03),b0+(b1-b0>1?0:.03),b1-(b1-b0>1?0:.03),3.4,H)};
   pan(.7,.86,10,22);X('brickIn',.7,.86,22,57.3,0,H);pan(29.14,29.3,15,57.3);pan(43.02,43.16,.7,4);pan(W-.86,W-.7,.7,14.3);pan(43,W-.7,14.14,14.3);pan(30,42.3,14.14,14.3);
   for(const[x0,x1,b0,b1]of[[.86,.96,10,22],[29.04,29.14,15,57.3]])X('barW',x0,x1,b0,b1,3.4,3.56);
   // the wall between the foyer and the bar, with glass French doors standing open
   X('wain',29.3,30,.7,4.5,0,3.4);X('pubG',29.3,30,.7,4.5,3.4,H);X('wain',29.3,30,10.5,15,0,3.4);X('pubG',29.3,30,10.5,15,3.4,H);X('pubG',29.3,30,4.5,10.5,7.6,H);X('barW',29.25,30.05,4.38,4.5,0,7.6);X('barW',29.25,30.05,10.5,10.62,0,7.6);X('barW',29.25,30.05,4.38,10.62,7.6,7.76);bk(29.3,30,.7,4.5,H);bk(29.3,30,10.5,15,H);
   for(const b of[4.3,10.56]){X('win2',26.5,29.2,b+.05,b+.09,.9,7.3);for(const q of[26.3,29.05])X('barW',q,q+.2,b,b+.14,0,7.5);for(const z of[0,.7,3,5.2,7.3])X('barW',26.3,29.25,b,b+.14,z,z+(z?.14:.7));X('barW',27.72,27.86,b,b+.14,.7,7.3);X('brass',26.7,26.82,b-.12,b+.26,3.3,3.5)}
   // coat room: a counter in its doorway and a rail of coats behind
   X('barW',42.2,43.1,4,9,0,3.4);X('barT',42,43.3,3.9,9.1,3.4,3.55);limb('brass',P(45.5,2,6.2),P(45.5,13,6.2),.07,.07,5);for(let b=2.6;b<12.6;b+=.9)X(['dk','wain','btG','barW','grn'][Math.round(b*7)%5],45,46,b,b+.5,2.6,6.1);bk(42.3,43.1,4,9,3.6);
   // the kitchen wall at the back: swing door and a lit pass
   X('wain',.7,29.3,57.3,58,0,3.4);X('pubG',.7,29.3,57.3,58,3.4,H);X('barW',20.4,24,57.22,57.3,0,7.4);X('awn',20.7,23.7,57.16,57.24,.1,7.2);limb('mirr',P(22.2,57.15,5.4),P(22.2,57.1,5.4),.55,.55,10);X('barW',8.6,14.6,57.2,57.3,3.5,6.6);X('lamp',8.9,14.3,57.14,57.22,3.8,6.3);X('barT',8.4,14.8,56.5,57.3,3.4,3.56);bk(.7,29.3,57.3,58,H);
   // the bar down the left wall: counter, foot rail, back bar with shelves of bottles and a long mirror
   X('barW',4.6,7,24,54,0,3.5);X('barW',.86,7,53.2,54,0,3.5);X('barT',4.4,7.3,23.8,54.2,3.5,3.7);limb('brass',P(7.5,24.2,.6),P(7.5,53.8,.6),.09,.09,5);for(let b=25.5;b<53;b+=3.1)stool(8.9,b);
   // back bar, from the photograph: dark carved wood against the brick, turned columns, bottles on two shelves, glasses along the top, a taller cabinet in the middle and a speaker at each end
   X('barW',.86,2.5,25,53,0,3.4);X('barT',.86,2.6,24.9,53.1,3.4,3.5);const col=(b,z1)=>{let z=3.5;for(const[h,r]of[[.35,.2],[.5,.12],[.25,.19],[(z1-3.5)-2.2,.13],[.25,.19],[.5,.12],[.35,.2]]){limb('barW',P(2.2,b,z),P(2.2,b,z+h),r,r,7);z+=h}};
   for(const b of[25.3,30.5,36,42,47.5,52.7])col(b,b>35&&b<43?9.6:8.4);
   const bottles=(b0,b1,z)=>{for(let b=b0;b<b1;b+=.58){const k=Math.round(b*13+z*7)%6,m=['btA','btG','btC','btA','dk','btA'][k],h=.8+(k%3)*.12;X(m,1.25,1.53,b,b+.28,z,z+h);X(m,1.33,1.45,b+.08,b+.2,z+h,z+h+.32);if(k%2)X(['btG','btA','btC'][k%3],1.62,1.86,b+.2,b+.44,z,z+h*.8)}};
   const glasses=(b0,b1,z)=>{for(let b=b0;b<b1;b+=.42)for(const x of[1.2,1.6,2])limb('btC',P(x,b,z),P(x,b,z+.42),.09,.14,5)};
   for(const[b0,b1]of[[25.3,36],[42,52.7]]){for(const z of[5.2,6.8]){X('barT',.86,2.35,b0,b1,z,z+.12);bottles(b0+.4,b1-.5,z+.12)}bottles(b0+.4,b1-.5,3.5);X('barW',.86,2.6,b0-.3,b1+.3,8.4,8.85);X('barW',.86,2.75,b0-.4,b1+.4,8.85,9);glasses(b0+2.2,b1-2.2,9)}
   X('barW',.86,1,36,42,3.5,9.6);bottles(36.4,41.5,3.5);for(const b of[36.05,41.75])X('brass',1,1.12,b,b+.2,4,9.4);for(const z of[3.95,9.3])X('brass',1,1.12,36.05,41.95,z,z+.15);X('barW',.86,2.7,35.6,42.4,9.6,10.1);
   for(const b of[26.2,51.8])X('dk',.9,2.1,b-.6,b+.6,9,10.5);
   for(const b of[31,39,47]){limb('brass',P(5.8,b,3.7),P(5.8,b,4.5),.07,.07,6);limb('brass',P(5.8,b,4.5),P(6.3,b,4.5),.06,.06,5);for(const d of[-.25,.25]){limb('brass',P(6.1,b+d,4.5),P(6.1,b+d,4.75),.04,.04,4);limb('tapR',P(6.1,b+d,4.75),P(6.25,b+d,5.6),.08,.11,6)}}
   [[0,28.6],[2,34.8],[5,44.1],[7,47.2]].forEach(([i,b],n)=>{seat(i,8.9,b,2.7,Math.PI);const m=n%2?'btA':'dk';X(m,6.2,6.55,b-.18,b+.18,3.7,4.35);if(n%2)X('trim',6.2,6.55,b-.18,b+.18,4.35,4.42);bk(8.2,9.6,b-.7,b+.7,6)});
   {const k=T;T=T.clone().multiply(new THREE.Matrix4().makeRotationY(0).setPosition(3.5,0,-40.5));try{tone('npW','#f1efe8');tone('npV','#17171a');tone('npS','#e0b796');tone('npH','#7a5a34');for(const q of[-.32,.32]){box('npV',-.22,.22,.2,3.05,q-.22,q+.22);box('dk',-.24,.5,0,.24,q-.24,q+.24)}box('npW',-.36,.36,3,5.1,-.66,.66);box('npV',-.4,.4,3,4.9,-.56,.56);box('npW',.36,.42,3.9,5,-.2,.2);for(const q of[-1,1]){box('npW',-.16,.26,4.1,5.05,q*.66,q*.94);box('npW',.1,.9,4.05,4.3,Math.min(q*.64,q*.9),Math.max(q*.64,q*.9));box('npS',.9,1.2,4.03,4.32,Math.min(q*.64,q*.9),Math.max(q*.64,q*.9))}box('npS',-.15,.15,5.1,5.35,-.15,.15);box('npS',-.3,.34,5.33,6.17,-.32,.32);box('npH',-.4,.34,5.9,6.4,-.4,.4);box('npH',-.42,-.1,5.4,6.2,-.4,.4);box('npH',.3,.36,5.5,5.62,-.2,.2)}finally{T=k}}
   bk(4.4,7.3,23.8,54.2,3.7);bk(.86,7,53.2,54.2,3.7);bk(.86,2.6,24.9,53.1,10);
   // the partition, and the raised dining floor behind it
   X('wain',12.6,13.1,24,56,0,4);X('barW',12.5,13.2,23.9,56.1,4,4.15);for(const b of[24.2,34.8,45.4,55.8]){X('barW',12.65,13.05,b-.2,b+.2,4.15,H)}for(let b=24.8;b<55.6;b+=1.2)if(Math.abs((b-24.2)%10.6-0)>.5)limb('barW',P(12.85,b,4.15),P(12.85,b,6.4),.07,.07,4);X('barW',12.65,13.05,24,56,6.4,6.6);bk(12.6,13.1,24,56,6.6);
   X('floorW',13.1,29.14,22,57.3,0,.6);X('barW',13.1,29.14,21,22,0,.3);X('brass',13.1,29.14,21.96,22.04,.56,.62);
   // lights
   for(let b=27;b<53;b+=6.5)limb('dk',P(5.9,b,8.2),P(5.9,b,H),.03,.03,4)});
  fr(()=>{for(let b=27;b<53;b+=6.5)blob('lamp',5.9,7.9,-b,.45,.4,.45,6);for(const[x,b]of[[21,30],[21,42],[21,52],[36,7.5],[18,10]]){limb('dk',P(x,b,8.6),P(x,b,H),.03,.03,4);blob('lamp',x,8.3,-b,.55,.4,.55,6)}
   {const x=11.4,b=11.2;mat('lthr','#17140f',null,{emissive:'#17140f',emissiveIntensity:.5});mat('jean','#34425e',null,{emissive:'#34425e',emissiveIntensity:.4});mat('skinN','#d7a783',null,{emissive:'#d7a783',emissiveIntensity:.35});
    for(const k of[-.32,.32]){X('jean',x+k-.24,x+k+.24,b-.22,b+.22,.2,3.05);X('dk',x+k-.26,x+k+.26,b-.3,b+.42,.06,.32)}X('lthr',x-.72,x+.72,b-.34,b+.34,3,5.15);X('lthr',x-.8,x+.8,b-.3,b+.3,4.6,5.2);X('btC',x-.2,x+.2,b+.3,b+.36,4.3,5.1);for(const k of[-1,1])X('lthr',x+k*.78-.2,x+k*.78+.2,b-.2,b+.5,3.9,5.1);X('lthr',x-.7,x+.7,b+.3,b+.62,3.75,4.25);X('skinN',x-.16,x+.16,b-.14,b+.14,5.15,5.4);X('skinN',x-.34,x+.34,b-.36,b+.36,5.38,6.25);X('dk',x-.37,x+.37,b-.4,b+.2,5.95,6.38);X('dk',x-.37,x+.37,b-.42,b-.2,5.5,6.2);bk(x-.8,x+.8,b-.5,b+.7,6.4)}
   // dart boards on the left wall near the front, with a mat and a throw line each
   for(const b of[13.4,18.6]){X('barW',.86,.98,b-1.5,b+1.5,4,7.5);X('dk',2,9.2,b-1,b+1,.06,.075);X('trim',8.55,8.7,b-1,b+1,.075,.09)}});
  for(const[x,b]of[[17.6,53],[17.6,45],[17.6,37],[17.6,29],[25,49],[25,41],[25,33]]){const t0=T,[wx,wy]=XY(x,b);T=new THREE.Matrix4().makeRotationY(A+Math.PI/4).setPosition(wx,Z+.6,-wy);try{limb('barW',P(0,0,0),P(0,0,2.9),.16,.16,6);limb('barW',P(0,0,0),P(0,0,.1),.9,.9,8);X('barT',-1.4,1.4,-1.4,1.4,2.9,3.04);const tn=DIN.i++;[[2.3,0,Math.PI],[-2.3,0,0],[0,2.3,-Math.PI/2],[0,-2.3,Math.PI/2]].forEach(([u,v,a],q)=>{if(!DIN.who[tn]?.includes(q))return;seat(tn*3+q+1,u-Math.sign(u)*.15,v-Math.sign(v)*.15,1.62,a);const pu=u*.36,pv=v*.36;limb('trim',P(pu,pv,3.04),P(pu,pv,3.1),.5,.5,9);X(['tapR','btG','barT','btA'][(tn+q)%4],pu-.22,pu+.22,pv-.18,pv+.18,3.1,3.22);const gu=u*.36+(v?.5:0),gv=v*.36+(u?.5:0);X('btC',gu-.1,gu+.1,gv-.1,gv+.1,3.04,3.5)});for(const[u,v]of[[2.3,0],[-2.3,0],[0,2.3],[0,-2.3]]){X('wain',u-.7,u+.7,v-.7,v+.7,1.5,1.62);for(const i of[-.6,.6])for(const j of[-.6,.6])limb('wain',P(u+i,v+j,0),P(u+i,v+j,1.5),.06,.06,4);const p=Math.sign(u),q=Math.sign(v);X('wain',u+p*.62-(p?.07:.7),u+p*.62+(p?.07:.7),v+q*.62-(q?.07:.7),v+q*.62+(q?.07:.7),1.62,3.3)}}finally{T=t0}
   blk({x:wx,y:wy,a:A+Math.PI/4,x0:-1.4,x1:1.4,b0:-1.4,b1:1.4,top:Z+3.7})}}
 // ---- pictures: the awning's tree, the name, the mirrors, the neon and the dart boards are flat panels with their own drawings
 let WALL=null;const pic=(w,h,x,b,z,lx,lb,draw,o={})=>{const k=document.createElement('canvas'),r=o.res||96;k.width=Math.round(w*r);k.height=Math.round(h*r);const g=k.getContext('2d');draw(g,k.width,k.height);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),o.glow?new THREE.MeshBasicMaterial({map:t,transparent:true,side:THREE.DoubleSide,toneMapped:false,depthWrite:false}):new THREE.MeshLambertMaterial({map:t,transparent:!!o.clear,side:THREE.DoubleSide})),[X0,Y0]=XY(x,b),ne=lx*c-lb*s,nn=lx*s+lb*c;m.position.set(X0,Z+z,-Y0);m.rotation.set(o.tilt||0,Math.atan2(ne,-nn),0,'YXZ');if(o.wall)WALL={g,w:k.width,h:k.height,tex:t,sig:null};return m};
 const tree=(g,w,h,col)=>{const r=Math.min(w,h)/2,cx=w/2,cy=h/2;g.strokeStyle=g.fillStyle=col;g.lineCap='round';g.lineWidth=r*.07;g.beginPath();g.arc(cx,cy,r*.9,0,6.3);g.stroke();
  // trunk, then long branches that rise a little and fall almost to the ground
  g.lineWidth=r*.09;g.beginPath();g.moveTo(cx-r*.05,cy+r*.62);g.quadraticCurveTo(cx+r*.06,cy+r*.1,cx,cy-r*.42);g.stroke();g.lineWidth=r*.035;
  for(let i=0;i<13;i++){const f=(i-6)/6,sx=cx+f*r*.08,sy=cy-r*(.42-Math.abs(f)*.1),ex=cx+f*r*.72,ey=cy+r*(.6-Math.abs(f)*.22);g.beginPath();g.moveTo(sx,sy);g.bezierCurveTo(cx+f*r*.5,cy-r*(.78-Math.abs(f)*.1),cx+f*r*.86,cy-r*.3,ex,ey);g.stroke();
   for(let k=1;k<7;k++){const q=.35+k*.1,px=cx+f*r*(.3+q*.45),py=cy-r*.45+q*q*r*1.05;g.beginPath();g.ellipse(px,py,r*.028,r*.06,f*.4,0,6.3);g.fill()}}
  g.lineWidth=r*.05;g.beginPath();g.moveTo(cx-r*.5,cy+r*.62);g.lineTo(cx+r*.5,cy+r*.62);g.stroke()};
 const words=(txt,col,font,bg)=>(g,w,h)=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';let px=h*.7;g.font=`${font} ${px}px Georgia,serif`;const m=g.measureText(txt).width;if(m>w*.94){px*=w*.94/m;g.font=`${font} ${px}px Georgia,serif`}g.fillText(txt,w/2,h*.54)};
 const neon=(lines,col)=>(g,w,h)=>{g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const n=lines.length;lines.forEach((t,i)=>{let px=h/n*.62;g.font=`italic 700 ${px}px "Brush Script MT","Segoe Script",cursive`;const m=g.measureText(t).width;if(m>w*.86){px*=w*.86/m;g.font=`italic 700 ${px}px "Brush Script MT","Segoe Script",cursive`}const y=h*(i+.5)/n,c0=Array.isArray(col)?col[i%col.length]:col;g.shadowColor=c0;g.shadowBlur=px*.45;g.strokeStyle=c0;g.lineWidth=px*.1;g.strokeText(t,w/2,y);g.shadowBlur=px*.15;g.strokeStyle='#ffffff';g.lineWidth=px*.03;g.strokeText(t,w/2,y)});g.shadowBlur=h*.05;g.shadowColor=Array.isArray(col)?col[0]:col;g.strokeStyle=(Array.isArray(col)?col[0]:col);g.lineWidth=h*.018;g.strokeRect(w*.04,h*.07,w*.92,h*.86)};
 const mirror=(top,mid,low)=>(g,w,h)=>{g.fillStyle='#8a6a22';g.fillRect(0,0,w,h);g.fillStyle='#c9a545';g.fillRect(w*.02,h*.02,w*.96,h*.96);const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#aebfc2');q.addColorStop(.45,'#dfe9ea');q.addColorStop(.55,'#93a7ab');q.addColorStop(1,'#c3d1d3');g.fillStyle=q;g.fillRect(w*.06,h*.06,w*.88,h*.88);g.strokeStyle='#1c1a17';g.lineWidth=h*.008;g.strokeRect(w*.09,h*.09,w*.82,h*.82);
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#17140f';g.font=`700 ${h*.11}px Georgia,serif`;g.fillText(top,w/2,h*.24);g.fillStyle='#8c1d18';g.font=`italic 700 ${h*.2}px Georgia,serif`;g.fillText(mid,w/2,h*.5);g.fillStyle='#17140f';g.font=`${h*.075}px Georgia,serif`;g.fillText(low,w/2,h*.76);g.strokeStyle='#b8912f';g.lineWidth=h*.012;for(const y of[.36,.65]){g.beginPath();g.moveTo(w*.25,h*y);g.lineTo(w*.75,h*y);g.stroke()}};
 const darts=(g,w,h)=>{const cx=w/2,cy=h/2,r=w/2;g.fillStyle='#111';g.beginPath();g.arc(cx,cy,r,0,6.3);g.fill();const ring=(a,b,cols)=>{for(let i=0;i<20;i++){g.fillStyle=cols[i%2];g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r*b,(i-.5)*Math.PI/10,(i+.5)*Math.PI/10);g.closePath();g.fill()}g.fillStyle='#000';};
  ring(0,.78,['#b3261e','#1e7a3c']);ring(0,.72,['#15130f','#e9dfc0']);ring(0,.48,['#b3261e','#1e7a3c']);ring(0,.42,['#15130f','#e9dfc0']);g.fillStyle='#1e7a3c';g.beginPath();g.arc(cx,cy,r*.07,0,6.3);g.fill();g.fillStyle='#b3261e';g.beginPath();g.arc(cx,cy,r*.032,0,6.3);g.fill();g.fillStyle='#e9e4d2';g.font=`${r*.12}px sans-serif`;g.textAlign='center';g.textBaseline='middle';[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5].forEach((n,i)=>{const a=-Math.PI/2+i*Math.PI/10;g.fillText(n,cx+Math.cos(a)*r*.89,cy+Math.sin(a)*r*.89)})};
 function pictures(){const G=new THREE.Group(),add=(...a)=>G.add(pic(...a)),til=-.755;
  // awning: the tree in its circle over the door and on the corner, the name along the edge
  add(3.9,3.9,37.5,-1.78,10.06,0,-1,(g,w,h)=>tree(g,w,h,'#ffffff'),{clear:1,tilt:til});add(11,.74,22,-3.36,7.86,0,-1,words('THE WEEPING BEECH','#ffffff','700'),{clear:1});
  {const dx=9/DL,db=-10/DL,nx=db,nb=-dx,mx=4.5,mb=5;add(3.6,3.6,mx+nx*1.78,mb+nb*1.78,10.06,nx,nb,(g,w,h)=>tree(g,w,h,'#ffffff'),{clear:1,tilt:til});add(9,.74,mx+nx*3.36,mb+nb*3.36,7.86,nx,nb,words('THE WEEPING BEECH','#ffffff','700'),{clear:1})}
  add(2.6,1.3,14,.5,6.6,0,-1,neon(['Open'],'#ff4a5a'),{glow:1});
  // inside: mirrors on the dining wall, neon on the green
  add(5,3.4,29.02,29,6.4,-1,0,mirror('GENUINE','Extra Stout','DRAUGHT · SINCE 1926'));add(5,3.4,29.02,41,6.4,-1,0,mirror('THE WEEPING BEECH','Irish Ale','DOUGLASTON · LONG ISLAND'));add(4.2,3,29.02,52,6.4,-1,0,mirror('FINE OLD','Whiskey','AGED IN OAK'));
  add(4.4,2.2,5,57.2,7.6,0,-1,neon(['Cold Beer'],'#ffb02e'),{glow:1});add(3.6,2.4,17,57.2,7.6,0,-1,neon(['Stout','on tap'],['#f4f0dc','#ff4a5a']),{glow:1});add(3.4,1.8,26,57.2,8,0,-1,neon(['Cocktails'],'#49d6ff'),{glow:1});add(3.6,2,.99,14,8.9,1,0,neon(['Lager'],'#6dff8b'),{glow:1});add(3.4,2,29.02,19,7.4,-1,0,neon(['Whiskey'],'#ff7ad1'),{glow:1});add(3,1.7,36,14.1,7.6,0,-1,neon(['Welcome'],'#ffd84a'),{glow:1});
  add(5.5,5.2,1.04,39,6.7,1,0,(g,w,h)=>{const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#b8892a');q.addColorStop(.3,'#f0d27a');q.addColorStop(.5,'#c79a38');q.addColorStop(.72,'#f6e19a');q.addColorStop(1,'#a87a22');g.fillStyle=q;g.fillRect(0,0,w,h);g.strokeStyle='#5a3d10';g.lineWidth=h*.012;g.strokeRect(w*.05,h*.05,w*.9,h*.9);g.strokeRect(w*.075,h*.075,w*.85,h*.85);
   g.save();g.translate(w*.25,h*.1);tree(g,w*.5,w*.5,'#3d2a0c');g.restore();g.fillStyle='#3d2a0c';g.textAlign='center';g.textBaseline='middle';g.font=`700 ${h*.085}px Georgia,serif`;g.fillText('THE WEEPING BEECH',w/2,h*.71);g.font=`italic ${h*.06}px Georgia,serif`;g.fillText('Douglaston, Long Island',w/2,h*.81);g.strokeStyle='#3d2a0c';g.lineWidth=h*.006;for(const k of[-1,1]){g.beginPath();g.moveTo(w/2+k*w*.12,h*.88);g.lineTo(w/2+k*w*.33,h*.88);g.stroke()}g.beginPath();g.arc(w/2,h*.88,h*.012,0,7);g.fill()},{glow:1});
  for(const b of[13.4,18.6])add(1.5,1.5,1,b,5.75,1,0,darts,{clear:1,res:128});
  // the darts ladder, chalked up on the wall beside the French doors
  add(3.4,4.4,29.26,12.75,6.3,-1,0,(g,w,h)=>{g.fillStyle='#1d2420';g.fillRect(0,0,w,h)},{wall:1});
  sc.add(G);return G}
 function grounds(){const[x,y]=XY(24,30);prop(x,y,shell);prop(x,y,inside);pictures();PATHS.push(['#c3bdae',6,[XY(37.5,-1),XY(37.5,-12)]])}
 return{ground,up,near,inBar,grounds,XY,LC,Z,A,get wall(){return WALL}}})();
