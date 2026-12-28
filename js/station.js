// ---------- the railroad: tracks in their cut, Douglaston Parkway's bridge over them, and the station with its underpass ----------
// Everything is laid out along the tracks: s runs along them (east is up), n across them (south side is positive).
mat('asph','#5c5c5c');mat('ballast','#8d867a',tU);mat('tie','#4b3d31');mat('steelr','#77777a');mat('yel','#e0bd1e');mat('galv','#a9adb0');mat('tileW','#e4e1d6',tU);mat('sgn','#1d3f7a');
const RAIL=(()=>{const R=CITY.rail,[ux,uy]=R.U,[tx,ty]=R.t,nx=ty,ny=-tx,ang=Math.atan2(ty,tx),[cx,cy]=R.C,[px,py]=R.pd,PK=L2(R.pk),L={low:false};
 const SN=(x,y)=>[(x-ux)*tx+(y-uy)*ty,(x-ux)*nx+(y-uy)*ny],XY=(s,n)=>[ux+tx*s+nx*n,uy+ty*s+ny*n];
 const S0=-760,S1=1900,P0=-640,P1=235,DL=50,DW=20;
 const elev=s=>30+(s<-200?(s+200)*.012:s>330?(s-330)*.004:0);
 // the parkway's own grade, by distance along it from where the old street ended
 const PL=[0];for(let i=1;i<PK.length;i++)PL.push(PL[i-1]+Math.hypot(PK[i][0]-PK[i-1][0],PK[i][1]-PK[i-1][1]));
 const pkAt=(x,y)=>{let b=[1e9,0];for(let i=1;i<PK.length;i++){const[a,c]=PK[i-1],[d,e]=PK[i],l=(d-a)**2+(e-c)**2,q=clamp(((x-a)*(d-a)+(y-c)*(e-c))/l,0,1),r=Math.hypot(x-a-q*(d-a),y-c-q*(e-c));if(r<b[0])b=[r,PL[i-1]+q*Math.sqrt(l)]}return b};
 let PF=null;const prof=d=>{PF??=[[0,coarse(...PK[0])],[98,55.5],[400,53],[560,53],[700,57],[930,50],[1190,40]];if(d<=0)return PF[0][1];for(let i=1;i<PF.length;i++)if(d<=PF[i][0])return PF[i-1][1]+(PF[i][1]-PF[i-1][1])*(d-PF[i-1][0])/(PF[i][0]-PF[i-1][0]);return PF.at(-1)[1]};
 const DH=53,dk=(x,y)=>[(x-cx)*px+(y-cy)*py,-(x-cx)*py+(y-cy)*px],onDeck=(x,y)=>{const[a,b]=dk(x,y);return Math.abs(a)<DL&&Math.abs(b)<DW};
 const far=(x,y)=>x<450||y>-1300;
 // ---- the ground itself: flat at the station, banked up for the parkway, cut down for the tracks
 const ground=(x,y,h)=>{if(far(x,y))return h;const[s,n]=SN(x,y),an=Math.abs(n);
  if(s>-800&&s<220&&an<125){const w=(1-sm((an-75)/45))*sm((s+800)/70)*sm((220-s)/70);h+=(elev(s)-h)*w}
  if(y<-2250&&x>1150){const[r,d]=pkAt(x,y);if(r<60&&d>30){const w=(1-sm((r-20)/38))*sm((d-30)/60);h+=(prof(d)-h)*w}}
  if(s>S0-60&&s<S1+60&&an<56){const hw=14+14*sm((s-20)/40)*sm((P1+40-s)/40),w=(1-sm((an-hw)/26))*sm((s-S0+60)/60)*sm((S1+60-s)/60);h+=(elev(s)-h)*w}
  return h};
 const farH=(x,y,h)=>{if(far(x,y))return h;const[s,n]=SN(x,y),an=Math.abs(n);if(s>S0&&s<S1&&an<46)h=Math.min(h,elev(s)-3);if(s>-60&&s<55&&an<62)h=Math.min(h,14);return h};
 // ---- what you stand on above the ground: the bridge deck, the platforms and their ramps
 const up=(x,y)=>{if(onDeck(x,y))return DH;const[s,n]=SN(x,y),an=Math.abs(n);if(an>33||an<12.4||s<P0||s>P1+16)return null;
  if(an<=24.4)return s<=P1?elev(s)+4:elev(s)+4-4*(s-P1)/16;if(s>=-24&&s<=-16&&an<=32)return 34;if(an>=26&&an<=32&&s>=-56&&s<-24)return 30+4*(s+56)/32;return null};
 // ---- the underpass: 2 where there is only the tunnel, 1 where a platform lies above it
 const zone=(s,an)=>s<-16||s>14||an>32?0:an>=25.5?2:s>=6?(an<12.4||an>24.4?2:1):0;
 const lowZ=(s,an)=>an>=25.5&&s<6?34-14*clamp((s+15)/20,0,1):20;
 const h=(x,y,o)=>{if(x<900||x>1700||y>-2500)return null;const[s,n]=SN(x,y),an=Math.abs(n),z=zone(s,an);if(z==2||z==1&&(o||L).low)return lowZ(s,an);return up(x,y)};
 const track=(o,x,y)=>{if(far(x,y)){o.low=false;return}const[s,n]=SN(x,y),z=zone(s,Math.abs(n));o.low=z==2||z==1&&!!o.low};
 const blockedAt=(x,y)=>{if(far(x,y))return false;const[a,b]=dk(x,y);if(Math.abs(a)<DL&&Math.abs(b)<DW)return Math.abs(b)>DW-1.5;const[s,n]=SN(x,y),an=Math.abs(n);
  if(L.low)return!(zone(s,an)>0||an>=26.5&&an<=31&&s<-16&&s>-19.5);
  if(s>S0&&s<S1&&an<(s>P0-2&&s<P1+17?12.4:14))return true;
  if(an>=24.4&&an<=33&&s>=-17&&s<=15)return!(an>=26.5&&an<=31&&s<-13);
  if(s>=P0&&s<=P1+16&&an>=24.4&&an<=(s>=-56&&s<-24?26:25.5))return!(s>=-24&&s<=-16);
  return an>=32&&an<=33.2&&s>=-56&&s<=-16};
 const hole=(x,y)=>{if(x<1300||x>1500||y>-2700||y<-2900)return false;const[s,n]=SN(x,y),an=Math.abs(n);return s>-22&&s<20&&an>19.5&&an<34};
 const near=(x,y)=>{if(far(x,y))return false;if(inP(NP,x,y)||inP(SP,x,y)||inP(NZ,x,y))return true;const[s,n]=SN(x,y),an=Math.abs(n);if(s>S0-40&&s<S1+40&&an<24)return true;if(s>-680&&s<110&&an<66)return true;if(s>-430&&s<-40&&n>0&&n<104)return true;const[a,b]=dk(x,y);return Math.abs(a)<90&&Math.abs(b)<30};
 // ---- painted on the ground: ballast, the plaza, the parking lot
 const paint=(g,hit)=>{const q=(c,...r)=>{const p=[XY(r[0],r[2]),XY(r[1],r[2]),XY(r[1],r[3]),XY(r[0],r[3])];if(!hit(p,4))return;g.fillStyle=c;g.beginPath();p.forEach((a,i)=>i?g.lineTo(...a):g.moveTo(...a));g.fill()};
  q('#77756f',-430,-50,26,98);for(let s=-420;s<-56;s+=9.5){q('#d8d4c8',s,s+.5,30,48);q('#d8d4c8',s,s+.5,76,94)}
  q('#bdb8ac',-125,40,-44,-12);q('#bdb8ac',-60,40,12,44);
  const l=[XY(S0-40,0),XY(S1+40,0)];if(hit(l,30)){g.strokeStyle='#8d867a';g.lineWidth=27;g.lineCap='butt';g.beginPath();g.moveTo(...l[0]);g.lineTo(...l[1]);g.stroke()}};
 // ---- the two turning places, traced from the air photo: the station plaza loop off 41st Avenue, and the bulb at the end of 235th Street
 const NPT=(px,py)=>[1351+(px-550)*.39+9,-2726-(py-450)*.39-5],SPT=(px,py)=>[1480+(px-550)*.39+8,-2880-(py-450)*.39-5],keep=p=>{const[s,n]=SN(...p);return n>-37&&s>-60&&s<70?XY(s,-37):p};
 const NP=[[120,520],[390,482],[432,530],[480,575],[545,612],[600,600],[690,520],[712,440],[690,380],[640,335],[600,300],[592,262],[532,262],[520,330],[430,330],[250,395],[120,440]].map(p=>keep(NPT(...p)));
 const NI=[[462,440],[500,410],[545,388],[648,398],[657,440],[640,470],[600,503],[500,520],[460,492]].map(p=>NPT(...p)),NZ=[[390,482],[432,530],[480,575],[545,612],[520,640],[440,640],[380,560]].map(p=>keep(NPT(...p)));
 const SP=[SPT(395,300),SPT(450,262),SPT(540,235),[1500,-2815],[1530,-2850],[1552,-2902],[1626,-3001],[1578,-3004],SPT(700,650),SPT(640,585),SPT(530,550),SPT(470,520),SPT(410,450),SPT(390,380)];
 const SC=SPT(540,405),SI=[];for(let i=0;i<20;i++){const a=i/20*2*Math.PI,u=Math.cos(a)*17.5,v=Math.sin(a)*11;SI.push([SC[0]-.34*u+.94*v,SC[1]+.94*u+.34*v])}
 const paint2=(g,hit)=>{const poly=(p,fill,edge,lw)=>{if(!hit(p,20))return 0;g.beginPath();p.forEach((a,i)=>i?g.lineTo(...a):g.moveTo(...a));g.closePath();if(edge){g.lineJoin='round';g.strokeStyle=edge;g.lineWidth=lw;g.stroke()}if(fill){g.fillStyle=fill;g.fill()}return 1};
  for(const p of[NP,SP]){poly(p,null,'#c3bdae',16);poly(p,null,'#cfc9ba',1.8)}poly(NZ,'#bdb8ac','#bdb8ac',2);for(const p of[NP,SP])poly(p,'#5c5c5c');
  // the plaza island: planted, edged in stone, with a white line and posts around it; the 235th Street island: a low tan oval
  poly(NI,null,'#e9e6dc',7.5);poly(NI,null,'#5c5c5c',6.4);poly(NI,'#5f8a43','#9a958a',1.6);poly(SI,'#b9a98a','#cfc9ba',1.2);
  // crosswalk where 235th Street comes down into the plaza
  if(hit(NP,10)){g.fillStyle='#e9e6dc';const a=NPT(532,330),b=NPT(592,330);for(let i=0;i<7;i++){const f=(i+.25)/7,f2=(i+.75)/7;g.beginPath();g.moveTo(a[0]+(b[0]-a[0])*f,a[1]);g.lineTo(a[0]+(b[0]-a[0])*f2,a[1]);g.lineTo(a[0]+(b[0]-a[0])*f2,a[1]-7);g.lineTo(a[0]+(b[0]-a[0])*f,a[1]-7);g.fill()}}};
 // ---- everything built
 const fr=(f,a=ang,x=ux,y=uy)=>{const s=T;T=new THREE.Matrix4().makeRotationY(a).setPosition(x,0,-y);try{f()}finally{T=s}};
 const B=(m,s0,s1,n0,n1,z0,z1)=>box(m,Math.min(s0,s1),Math.max(s0,s1),z0,z1,Math.min(n0,n1),Math.max(n0,n1));
 const top=(m,s0,s1,n0,n1,z)=>face(m,V(s0,z,n0),V(s0,z,n1),V(s1,z,n1),V(s1,z,n0));
 const at=(s,n,f)=>{const[x,y]=XY(s,n);prop(x,y,()=>fr(f))};
 const post=(m,s,n,z0,z1,r=.08)=>limb(m,V(s,z0,n),V(s,z1,n),r,r,5);
 function grounds(){
  // rails and ties, the whole length of the line
  for(let s=S0;s<S1;s+=60)at(s+30,0,()=>{const e=elev(s+30);for(const c of[-7,7]){for(const r of[-2.45,2.2])B('steelr',s,s+60,c+r,c+r+.25,e,e+.55);for(let q=s;q<s+60;q+=2.6){const z=e+.14;face('tie',V(q,z,c-4.2),V(q,z,c+4.2),V(q+.8,z,c+4.2),V(q+.8,z,c-4.2))}}});
  // chain-link along both sides of the cut, away from the platforms
  for(let s=S0;s<S1;s+=40){if(s>P0-30&&s<P1+24)continue;for(const sg of[-1,1])at(s+20,sg*15.5,()=>{const n=sg*15.5,z=k=>gy(...XY(k,n)),a=z(s),b=z(s+40);for(let i=0;i<=4;i++){const k=s+i*10;post('steel',k,n,z(k)-.5,z(k)+8,.12)}limb('steel',V(s,a+8,n),V(s+40,b+8,n),.08,.08,4);face('mesh',V(s,a,n),V(s+40,b,n),V(s+40,b+8,n),V(s,a+8,n))})}
  // the two platforms: slab, yellow edge, back rail, lamps
  for(const sg of[-1,1])for(let s=P0;s<P1;s+=62){const s1=Math.min(P1,s+62);at((s+s1)/2,sg*18,()=>{const e=elev((s+s1)/2),n=k=>sg*k;B('conc',s,s1,n(12.4),n(24.4),e+3.5,e+4);top('yel',s,s1,n(12.6),n(14.2),e+4.03);B('found',s,s1,n(12.5),n(12.9),e-.5,e+3.5);B('found',s,s1,n(23.9),n(24.3),e-.5,e+3.5);
    let a=null;for(let q=s;q<=s1+.1;q+=7.75){if(q>-24.5&&q<15.5){a=null;continue}post('galv',q,n(24.15),e+4,e+7.5);if(a!=null)for(const z of[5.6,7.5])limb('galv',V(a,e+z,n(24.15)),V(q,e+z,n(24.15)),.05,.05,4);a=q}
    if(Math.round((s-P0)/62)%2==0){const q=s+31;post('iron',q,n(23.4),e+4,e+17,.16);limb('iron',V(q,e+17,n(23.4)),V(q,e+17,n(20.6)),.1,.1,4);blob('lamp',q,e+16.6,n(20.6),.7,.3,.7,6)}})}
  // the east end of each platform slopes down to the ground
  for(const sg of[-1,1])at(P1+8,sg*18,()=>{const n=k=>sg*k,e=elev(P1);face('conc',V(P1,e+4,n(12.4)),V(P1+16,e+.1,n(12.4)),V(P1+16,e+.1,n(24.4)),V(P1,e+4,n(24.4)));for(const k of[12.4,24.4])face('found',V(P1,e+4,n(k)),V(P1+16,e+.1,n(k)),V(P1,e,n(k)))});
  // around the underpass, on each side: paving, the ramp up to the platform, and the brick stair house
  for(const sg of[-1,1])at(0,sg*29,()=>{const n=k=>sg*k,P=(s0,s1,a,b)=>top('conc',s0,s1,n(a),n(b),30.06);P(-34,-16,10,42);P(14,32,10,42);P(-16,14,10,25.5);P(-16,14,32,42);
   // ramp and landing in front of the door
   B('conc',-24,-16,n(24.4),n(32),29.5,34);face('conc',V(-56,30.08,n(26)),V(-24,34,n(26)),V(-24,34,n(32)),V(-56,30.08,n(32)));for(const k of[26,32]){face('found',V(-56,30,n(k)),V(-24,30,n(k)),V(-24,34,n(k)));let a=null;for(let q=-56;q<=-16;q+=8){const z=30+4*clamp((q+56)/32,0,1);post('galv',q,n(k),z,z+3.5);if(a)for(const d of[1.8,3.5])limb('galv',V(a[0],a[1]+d,n(k)),V(q,z+d,n(k)),.05,.05,4);a=[q,z];if(k==26&&q>=-24)break}}
   // the stair house
   B('brick',-17,15,n(32),n(33),29.5,43.5);B('brick',-17,15,n(24.4),n(25.5),34,43.5);B('brick',14,15,n(24.4),n(33),29.5,43.5);B('brick',-17,-16,n(24.4),n(26.5),34,43.5);B('brick',-17,-16,n(31),n(33),29.5,43.5);B('brick',-17,-16,n(26.5),n(31),41,43.5);
   B('conc',-18.6,16.6,n(22.8),n(34.6),43.5,44.2);B('dk',-18.7,16.7,n(22.7),n(34.7),43.1,43.5);B('sgn',-7,7,n(33.02),n(33.14),38.6,40.4);B('trim',-6.4,6.4,n(33.14),n(33.17),39.2,39.8);
   for(let i=0;i<14;i++){const a=-15+i*20/14;B('conc',a,a+20/14+.02,n(25.5),n(32),19.4,lowZ(a+10/14,30))}
   B('tileW',-16,6,n(25.1),n(25.5),19.5,34);B('tileW',-16,14,n(32),n(32.4),19.5,34);B('tileW',14,14.4,n(25.1),n(32.4),19.5,34);B('tileW',-16.4,-16,n(25.1),n(32.4),19.5,34);blob('lamp',-4,42.6,n(28.7),.8,.3,.8,6);blk({x:ux,y:uy,a:ang,x0:-17,x1:15,b0:sg>0?-33:32,b1:sg>0?-32:33,top:44})});
  // the passage under the tracks
  at(10,0,()=>{B('conc',6,14,-32,32,19.4,20);B('tileW',5.6,6,-25.5,25.5,20,28.4);B('tileW',14,14.4,-25.5,25.5,20,28.4);B('conc',5.6,14.4,-25.5,25.5,28.4,29.3);for(const n of[-18,0,18])blob('lamp',10,28.2,n,.7,.2,.7,6)});
  // the station house on the city-bound side: one storey of brick under a wide flat roof
  at(-84,-39,()=>{B('brick',-111,-58,-53,-25.6,29,41);B('trim',-115,-54,-57,-22.6,41,41.5);B('rGrey',-114.6,-54.4,-56.6,-23,41.5,42.1);for(const q of[-104,-94,-74,-66]){B('glass',q,q+6,-53.12,-53,33.5,39);B('trim',q-.3,q+6.3,-53.18,-53.1,39,39.4)}B('dk',-87.5,-80.5,-53.12,-53,30,38.4);B('sgn',-91,-77,-53.14,-53.02,39.2,40.6);for(const q of[-108,-61]){B('glass',q,q+5,-25.6,-25.48,37,39.6)}
   for(const q of[-52,-46])B('grn',q,q+5,-41,-39.4,30,31.6);blk({x:ux,y:uy,a:ang,x0:-111,x1:-58,b0:25.6,b1:53,top:42})});
  // the bridge that carries the parkway over the cut
  prop(cx,cy,()=>fr(()=>{const e=elev(SN(cx,cy)[0]);box('conc',-DL,DL,DH-3,DH-.04,-DW,DW);face('asph',V(-DL,DH,-13),V(-DL,DH,13),V(DL,DH,13),V(DL,DH,-13));for(const b of[-13,13])box('found',-DL,DL,DH-.04,DH+.02,b-.4,b+.4);
   for(const b of[-12,-4,4,12])box('steel',-DL+16,DL-16,DH-6,DH-3,b-.6,b+.6);for(const a of[-34,30])box('found',a,a+4,e-4,DH-3,-DW-2,DW+2);
   for(const sg of[-1,1]){const b=sg*(DW-1);for(let a=-DL;a<=DL+.1;a+=8.33){limb('galv',V(a,DH,b),V(a,DH+3.6,b),.1,.1,5);limb('steel',V(a,DH,sg*DW),V(a,DH+9,sg*DW),.09,.09,4)}for(const z of[.9,1.8,2.7,3.6])limb('galv',V(-DL,DH+z,b),V(DL,DH+z,b),.07,.07,4);
    face('mesh',V(-DL,DH,sg*DW),V(DL,DH,sg*DW),V(DL,DH+9,sg*DW),V(-DL,DH+9,sg*DW));face('mesh',V(-DL,DH+9,sg*DW),V(DL,DH+9,sg*DW),V(DL,DH+11,sg*(DW-2.4)),V(-DL,DH+11,sg*(DW-2.4)))}},Math.atan2(py,px),cx,cy));
  PATHS.push(['#c3bdae',7,[XY(-56,29),XY(-70,60),XY(-30,74)]],['#c3bdae',7,[XY(-56,-29),XY(-52,-48)]]);
  // the plaza island: boulders along its edge, weeping trees and shrubs inside, white posts on the roadway around it
  {const c=NI.reduce((a,p)=>[a[0]+p[0]/NI.length,a[1]+p[1]/NI.length],[0,0]);prop(...c,()=>{const z=gy(...c);for(const[fx,fy,h]of[[-.35,.1,30],[.3,-.15,34],[0,.35,26]])tree(c[0]+fx*40,c[1]+fy*30,h,1.25,4);NI.forEach((p,i)=>{const q=NI[(i+1)%NI.length];for(const f of[.2,.7]){const x=p[0]+(q[0]-p[0])*f,y=p[1]+(q[1]-p[1])*f,ix=x+(c[0]-x)*.08,iy=y+(c[1]-y)*.08;blob('stone',ix,z+.7,-iy,1.5+((i*7+f*10)%3)*.3,1,1.3,5);const ox=x+(x-c[0])*.13,oy=y+(y-c[1])*.13;limb('trim',V(ox,z,-oy),V(ox,z+3,-oy),.13,.13,6)}});for(const[fx,fy]of[[.55,.25],[-.6,-.2],[.1,-.4],[-.15,.1]])blob('hedge',c[0]+fx*40,z+1.6,-(c[1]+fy*30),3,2,3,6)})}
  // the paved corner by the station house: big white pots with clipped evergreens, a bin and a lamp
  {const e=NZ.slice(0,4);e.forEach((p,i)=>{if(!i)return;const q=e[i-1];prop(...p,()=>{for(const f of[.25,.75]){const x=q[0]+(p[0]-q[0])*f,y=q[1]+(p[1]-q[1])*f,sn=SN(x,y),w=XY(sn[0],sn[1]+ -5),z=gy(...w);limb('trim',V(w[0],z,-w[1]),V(w[0],z+2.3,-w[1]),.9,1.25,8);spruce(w[0],w[1],8.5,1.6)}})});const b=NZ[5];prop(...b,()=>{const z=gy(...b);limb('gray',V(b[0],z,-b[1]),V(b[0],z+3.2,-b[1]),.9,1,8);const l=[b[0]+6,b[1]+4];limb('iron',V(l[0],z,-l[1]),V(l[0],z+13,-l[1]),.18,.12,6);blob('lamp',l[0],z+13.4,-l[1],.8,.9,.8,6)})}
  // cafe tables with red chairs and furled red umbrellas, outside the low shops on the east side of the plaza
  {const c=NPT(700,330);prop(...c,()=>{for(const[dx,dy]of[[0,0],[9,-7],[-8,6],[3,10]]){const x=c[0]+dx,y=c[1]+dy,z=gy(x,y);limb('cafe',V(x,z+2.4,-y),V(x,z+2.5,-y),1.1,1.1,8);limb('steel',V(x,z,-y),V(x,z+2.4,-y),.08,.08,4);limb('steel',V(x+2,z,-y),V(x+2,z+7.6,-y),.07,.07,4);limb('umb',V(x+2,z+3.2,-y),V(x+2,z+7.4,-y),.42,.12,6);for(const k of[-1,1]){box('cafe',x+k*1.9-.6,x+k*1.9+.6,z+1.4,z+1.5,-y-.6,-y+.6);box('cafe',x+k*2.45-.05,x+k*2.45+.05,z+1.5,z+2.9,-y-.6,-y+.6);for(const i of[-.5,.5])for(const j of[-.5,.5])limb('cafe',V(x+k*1.9+i,z,-y+j),V(x+k*1.9+i,z+1.4,-y+j),.04,.04,4)}}})}
  // the 235th Street island: a concrete oval with one small evergreen and a sign post
  prop(...SC,()=>{const z=gy(...SC);for(let i=0;i<SI.length;i++){const a=SI[i],b=SI[(i+1)%SI.length];face('conc',V(a[0],z+.5,-a[1]),V(b[0],z+.5,-b[1]),V(b[0],z-.3,-b[1]),V(a[0],z-.3,-a[1]))}face('dirt',...SI.map(p=>V(p[0],z+.5,-p[1])));spruce(SC[0]-2,SC[1]+3,7,1.6);limb('galv',V(SC[0]+5,z+.5,-(SC[1]-8)),V(SC[0]+5,z+8,-(SC[1]-8)),.1,.1,5);box('sgn',SC[0]+4,SC[0]+6,z+6.2,z+7.8,-(SC[1]-8)-.06,-(SC[1]-8)+.06)})}
 // carts roll on the deck as on a street
const ring=(P,w)=>{for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],s=[a[0],a[1],b[0],b[1],w,'Station'];const done=new Set();for(let k=0;k<=3;k++){const q=Math.floor((a[0]+(b[0]-a[0])*k/3)/200)+','+Math.floor((a[1]+(b[1]-a[1])*k/3)/200);if(!done.has(q)){done.add(q);G2(roadCells,q).push(s)}}}};
 const after=()=>{ring(NI.map(p=>{const c=[1349,-2731];return[p[0]+(p[0]-c[0])*.5,p[1]+(p[1]-c[1])*.5]}),40);ring(SI.map(p=>[p[0]+(p[0]-SC[0])*1.2,p[1]+(p[1]-SC[1])*1.2]),60);ring([[1500,-2905],[1560,-2960],[1602,-3001]],46);const a=[cx-px*(DL+6),cy-py*(DL+6)],b=[cx+px*(DL+6),cy+py*(DL+6)],s=[a[0],a[1],b[0],b[1],26,'Douglaston Parkway'],done=new Set();for(let k=0;k<=4;k++){const q=Math.floor((a[0]+(b[0]-a[0])*k/4)/200)+','+Math.floor((a[1]+(b[1]-a[1])*k/4)/200);if(!done.has(q)){done.add(q);G2(roadCells,q).push(s)}}};
 return{SN,XY,elev,ground,farH,up,h,track,blockedAt,hole,near,paint,paint2,grounds,after,L,C:[cx,cy],pd:[px,py],DH,onDeck}})();
