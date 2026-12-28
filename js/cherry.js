// Cherry Street, 300 block, modeled from the city's landmark photos. Drawn in its own frame, turned 8 degrees.
const C8=8*Math.PI/180,CW=(u,v)=>[2200+u*Math.cos(C8)-v*Math.sin(C8),-1750+u*Math.sin(C8)+v*Math.cos(C8)],CU=(x,y)=>{const e=x-2200,n=y+1750;return[e*Math.cos(C8)+n*Math.sin(C8),-e*Math.sin(C8)+n*Math.cos(C8)]},TW=new THREE.Matrix4().makeRotationY(C8).setPosition(2200,30,1750);
const place=(u,v,ang,base)=>{T=TW.clone().multiply(new THREE.Matrix4().makeRotationY(ang).setPosition(u,base,-v))};
const EL=[[-200,70],[-166,66],[-144,61.5],[-95,57],[-58,54],[-19,50],[28,43],[78,39],[128,34],[185,31],[250,28]];
const slope=u=>{for(let i=1;i<EL.length;i++)if(u<=EL[i][0]||i==EL.length-1){const[a,b]=[EL[i-1],EL[i]];return b[1]+(a[1]-b[1])*clamp((b[0]-u)/(b[0]-a[0]),0,1)-30}};
const roadV=u=>u<105?0:(u-105)**2*.00265,roadD=(u,v)=>(v-roadV(u))/Math.hypot(1,u<105?0:(u-105)*.0053);
const HALF=14,cuts=[];
function gyCherry(u,v){let d=Math.abs(roadD(u,v)),y=slope(u)+(d<HALF?0:.4+1.4*sm((d-20)/22));
 for(const c of cuts){const e=Math.min(u-c.u0,c.u1-u);const h=roadV(u)+HALF+1;if(e>-1&&v>h&&v<c.v1+1){const t=sm((v-h)/(c.v1-8-h)),k=clamp(e+1,0,1);y+=(slope(u)*(1-t)+c.y*t-y)*k}}return y}

function H(no,u0,u1,v0,v1,txt,ok,fn,o={}){const S=v0<0,b=(o.base??slope((u0+u1)/2)+1.8)+30,[x,y]=S?CW(u1,v1):CW(u0,v0);reg({id:'C'+no,no,st:'Cherry Street',x,y,a:C8+(S?Math.PI:0),W:u1-u0,D:v1-v0,g:b,base:b,h:o.h,txt,ok,fn,bl:o.bl||[[0,u1-u0,0,v1-v0]],eye:[(u1-u0)/2,-(Math.abs(S?v1:v0)+7)]})}

// 311 — altered bungalow
H('311',-104.7,-81.2,46.8,84.1,'Altered bungalow, about 1910',1,(w,D)=>{const F=2,p=[[-1.6,10],[7,14],[17.5,24.8],[38.6,11.5]];body(w,'cream','rDark',p,D,{f:F});shed(1.3,w-.4,7.2,14,20.8,17.5,24.9,'cream','rDark');
 const f=at(0,0,'f'),d=at(0,-7.2,'f');win(f,8.2,F+2.6,2.15,4.6,{n:4,g:2,sh:'grn',pic:1});door(f,17.6,F,'trim',{l:'fan'});win(d,6.5,15.3,2,4,{n:2,g:2,sh:'grn'});win(d,17,15.3,1.75,4,{n:2,g:2,sh:'grn'});
 const l=at(0,0,'w');win(l,-3.6,F+2.6,1.9,4.4,{n:2,g:2,pic:1});win(l,-24,F+2.8,2.4,4,{g:2});win(l,-22,14,2.4,3.6,{g:2});const r=at(w,0,'e');win(r,-10,F+3,2.4,4,{g:2});win(r,-24,F+3,2.4,4,{g:2});win(r,-19,14.5,2.4,3.8,{g:2});
 chim(-1,-12.5,2,3.6,-3,29.5);steps(17.6,5.6,F,0,'brick');box('lamp',19.9,20.4,F+6.2,F+7,.2,.7);box('iron',20.6,21.8,F+3.6,F+4.3,.1,.5)});
// 315 — shingled bungalow with recessed porch
H('315',-69.5,-45.9,46.8,84.8,'Shingled bungalow, about 1910',1,(w,D)=>{const F=2.6,P=7.4,p=[[-1.6,11.2],[7.4,15],[18.5,27.6],[39.5,12.2]];
 // walls start behind the porch
 for(const x of[0,w])poly('brown',[[P,-6],[P,14.7],[18.5,27.2],[D,13],[D,-6]],(d,y)=>V(x,y,-d));face('brown',V(0,-6,-P),V(w,-6,-P),V(w,15,-P),V(0,15,-P));face('brown',V(0,-6,-D),V(w,-6,-D),V(w,13,-D),V(0,13,-D));
 for(let i=1;i<p.length;i++){const[a,b]=[p[i-1],p[i]];slab('rGrey',V(-1.3,a[1],-a[0]),V(w+1.3,a[1],-a[0]),V(w+1.3,b[1],-b[0]),V(-1.3,b[1],-b[0]),.4)}
 shed(.9,w-.9,7.5,15,22.4,18.5,27.7,'brown','rGrey');box('found',.0,w,-6,F-.3,-D,0);box('conc',-.1,w+.1,F-.3,F,-P,.1);
 box('trim',0,w,10,11,-.9,0);for(const x of[0,w-.9])box('trim',x,x+.9,10,11,-P,0);for(const x of[.7,13.5,w-.75])box('trim',x-.7,x+.7,F,10,-1.4,0);box('brown',1.4,12.8,F,F+2.4,-.9,-.3);box('trim',1.4,12.8,F+2.4,F+2.65,-1,-.2);
 const f=at(0,-P,'f'),d=at(0,-7.5,'f');win(f,6.8,F+1.9,2.1,4.9,{n:3});door(f,16.2,F,'asb',{l:'half'});win(d,5.8,15.9,2.7,5);win(d,17.4,15.9,2.7,5);
 const r=at(w,0,'e');win(r,-15.5,17.3,2.4,4.3);win(r,-22,13.5,2.2,4.3);win(r,-15,F+4.8,1.9,2.6,{g:2,pic:1});win(r,-28.5,F+3.2,2.3,4);win(r,-18.6,23.2,1.7,1.7,{g:2,pic:1});r('trim',-24.9,-22.1,F-1.6,F+5.4,0,.2);slab('rGrey',V(w+3,F+6.1,-21),V(w+3,F+6.1,-26),V(w,F+7.9,-26),V(w,F+7.9,-21),.3);
 const l=at(0,0,'w');win(l,-15.5,17.3,2.4,4.3);win(l,-14,F+2.6,2.4,4.6);win(l,-18.6,23.2,1.7,1.7,{g:2,pic:1});win(l,-28,F+3,2.4,4.2);
 for(const x of[-1.2,w+1.2])for(const[z,y]of[[-1.2,10.6],[-9,16.4],[-15,23],[-24,23],[-31,18]])box('trim',x-.9,x+.1,y-.9,y-.4,z-.2,z+.2);
 chim(w*.55,-20.5,2.8,2,24,31.6);steps(18.4,6,F,0,'brick','iron')});
// 321 — Dutch Colonial with enclosed porch
H('321',-29.2,-8.8,47.8,83.6,'Altered Dutch Colonial, about 1920',1,(w,D)=>{const F=3.2,p=[[-1.5,11.2],[7,13.4],[10.5,20.6],[20,27.8],[29.5,20.6],[34.5,12.6],[37.2,11.2]];body(w,'white','rDark',p,D,{f:F-1.2,ov:.9});shed(1.3,w-1.3,7.2,13.6,21,20,27.9,'white','rDark');
 const f=at(0,0,'f'),d=at(0,-7.2,'f'),K={t:'dk',s:'trim'};for(const x of[4,10.2,16.4])win(d,x,14.7,2.6,5,K);
 f('trim',.3,w-.3,F,F+7.7,0,.12);f('white',.3,w-.3,F-1.2,F+2.2,.12,.2);const pane=(F2,a,b,y0,y1)=>{F2('dk',a,b,y0,y1,.12,.24);F2('glass',a+.15,b-.15,y0+.15,y1-.15,.24,.3)};
 pane(f,.9,3.3,F+2.4,F+7.2);door(f,5.6,F-.4,'dk',{t:'trim',l:'full'});pane(f,7.7,9.2,F+2.4,F+7.2);for(let i=0;i<5;i++)pane(f,9.8+i*1.98,11.7+i*1.98,F+2.4,F+7.2);
 const r=at(w,0,'e');for(let i=0;i<2;i++)pane(r,-6.4+i*3,-3.6+i*3,F+2.4,F+7.2);win(r,-9.6,F+2.6,2.4,4.4,K);win(r,-27,F+2.6,2.3,4.4,{...K,n:2});win(r,-12.4,14.8,2.3,4.6,K);win(r,-25,14.8,2.3,4.6,K);win(r,-20,22.3,2,2.4,K);chim(w+1,-16.5,2,3.6,-4,33.5);
 const l=at(0,0,'w');win(l,-20,22.3,2,2.4,K);win(l,-14,14.8,2.3,4.6,K);win(l,-27,F+3,2.3,4,K);l('trim',-24,-21,F-2,F+5,0,.2);steps(5.6,4.4,F-.4,0,'conc')});
// 325 — centre-door Colonial, stucco below, siding above
H('325',12.8,43.8,55.2,80.7,'Colonial Revival, about 1920',1,(w,D)=>{const F=4.4,Y=13.6;const p=[[-1.3,22],[12.7,31.4],[26.8,22]];body(w,'ivory','rGrey',p,D,{});box('stuc',-.12,w+.12,-6,Y,-D-.12,.12);
 const f=at(0,.12,'f'),q=at(0,0,'f');for(const x of[6.3,w-6.3])win(f,x,F+2.4,2.7,5,{n:2,g:3,up:1});for(const x of[6.6,w/2,w-6.6])win(q,x,16.2,2.8,4.6,{g:3,up:1});for(const x of[6.3,w-6.3])win(f,x,1,2.6,1.3,{pic:1});
 const c=w/2,a=4.4;box('ivory',c-a,c+a,-6,F+8.4,0,5);gab(c,2*a+1,F+8.6,3.4,-.5,5,'rGrey','trim',{ov:1});box('trim',c-a-.4,c+a+.4,F+7.9,F+8.6,0,5.4);const g=at(0,5,'f');door(g,c,F,'trim',{l:'full'});for(const s of[-1,1]){g('trim',c+s*2.45-.55,c+s*2.45+.55,F,F+7.3,0,.2);g('glass',c+s*2.45-.3,c+s*2.45+.3,F+1,F+6.6,.2,.25);g('iron',c+s*3.6-.35,c+s*3.6+.35,F+4.6,F+6.4,0,.7)}
 for(const s of['e','w']){const S=at(s=='e'?c+a:c-a,0,s);win(S,2.6,F+2.4,1.9,4.6,{g:0})}
 steps(c,7,F,5,'brick','iron');chim(w+1.1,-12.7,2.1,3.4,-4,35.5);box('stuc',w,w+2.6,-6,5,-14.8,-10.6);
 for(const[s,x]of[['e',w],['w',0]]){const S=at(x,0,s),L=at(s=='e'?x+.12:x-.12,0,s);win(S,-5,16.2,2.6,4.6,{g:3,up:1});win(S,-20,16.2,2.6,4.6,{g:3,up:1});win(L,-5,F+2.4,2.5,4.8,{g:3,up:1});win(L,-20,F+2.4,2.5,4.8,{g:3,up:1})}});
// 329 — stucco gambrel with skirt roof and garage under the wing
const B329=slope(79.6)+1.8,B333=slope(129)+1.8;cuts.push({u0:87.3,u1:98.6,v1:55.8,y:B329-3.6},{u0:134.5,u1:147,v1:59.3,y:B333-3.6});
H('329',59.8,99.5,55.8,80,'Stucco gambrel Colonial, about 1925',1,(W,D)=>{const F=4.4,w=26,Y=13,p=[[-.4,13.2],[2.6,21.6],[12,27.4],[21.4,21.6],[24.6,13.2]];
 body(w,'buff','rBrown',p,D,{ov:.35});shed(1.6,w-1.6,.9,13.6,21.6,12,27.5,'buff','rBrown');
 // wing
 const x0=w,x1=W;box('buff',x0,x1,F-.6,Y-.6,-D,0);box('found',x1-1.6,x1,-9,F-.6,-D,0);box('found',x0,x0+.9,-9,F-.6,-D,0);box('iron',x0+.9,x1-1.6,-9,F-.6,-D,-3);hip('rBrown',x0,x1,Y,4.2,-D,0,1.4,'dk');
 // skirt roof
 slab('rBrown',V(-2,Y-.4,2),V(w,Y-.4,2),V(w,Y+2.4,-.9),V(0,Y+2.4,-.9),.35,'dk');slab('rBrown',V(-2,Y-.4,2),V(-2,Y-.4,-D-1),V(.1,Y+2.4,-D+1),V(.1,Y+2.4,-.9),.35,'dk');
 const K={t:'dk'},f=at(0,0,'f'),d=at(0,-.9,'f');win(f,4.9,F+2,2.8,5.2,K);win(f,20.8,F+2,2.8,5.2,K);win(d,6.6,15.8,2.6,4.8,K);win(d,18.8,15.8,2.6,4.8,K);win(f,w+7,F+2.6,2.7,4.5,{...K,n:2,g:2});
 const c=w/2,a=3.9;box('buff',c-a,c+a,-6,Y-1.2,0,4);gab(c,2*a+1.6,Y-1,4,-2,4,'rBrown','buff',{ov:.9});const g=at(0,4,'f');door(g,c,F,'dk',{t:'buff',l:'panel'});for(const s of[-1,1])g('lamp',c+s*2.7-.25,c+s*2.7+.25,F+6,F+6.8,.1,.6);win(at(c+a,0,'e'),2.1,F+2.4,1.7,4.6,K);
 steps(c,5.6,F,4,'conc','iron');const l=at(0,0,'w');win(l,-6,F+2,2.6,5,K);win(l,-17,F+2,2.6,5,K);win(l,-7,16,2.4,4.6,{...K,n:2});win(l,-12,22,2,2.8,K);const r=at(w,0,'e');win(r,-12,20.5,2,3.4,K);win(at(W,0,'e'),-12,F+2.6,2.6,4.5,{...K,n:2})},{base:B329});
// 333 — white textured stucco, centre chimney, sunroom over garage
H('333',109.7,148.5,59.2,78,'Colonial Revival, about 1920',1,(W,D)=>{const F=4.2,w=23.4,p=[[-1,20.6],[9.4,28.9],[19.8,20.6]];body(w,'scal','rDark',p,D,{});const K={t:'dk'},S={...K,sh:'dk'},Y=12.6;
 box('scal',w,W,F-.6,Y-.4,-D,0);box('found',W-1.5,W,-9,F-.6,-D,0);box('found',w,w+1,-9,F-.6,-D,0);box('dk',w+1,W-1.5,-9,F-.6,-D,-1.2);for(let i=0;i<4;i++)box('iron',w+1,W-1.5,F-7.6+i*1.8,F-7.5+i*1.8,-1.25,-1.1);box('scal',w,w+10.6,-6,Y-.4,-D-7,-D);hip('rDark',w,W,Y,4,-D,0,1.2,'dk');box('rDark',w-.2,w+11,Y-.4,Y,-D-7.5,-D);
 const f=at(0,0,'f');win(f,6.4,14.6,2.7,4.5,S);win(f,18,14.6,2.7,4.5,S);win(f,5.3,F+2.6,2.3,3.9,S);win(f,18.6,F+2.2,2.6,4.6,{...K,n:2});win(f,w+7.9,F+2.4,3,4.6,{...K,n:3});
 const c=11.7,a=2.9;box('scal',c-a,c+a,-6,F+7.3,0,4);gab(c,2*a+.8,F+7.4,3.5,-.4,4,'rDark','scal',{ov:.8,tr:'dk'});door(at(0,4,'f'),c,F,'dk',{t:'dk',l:'half'});box('iron',c-.3,c+.3,F+8,F+9.1,4.1,4.6);steps(c,5,F,4,'brick');
 const l=at(0,0,'w');win(l,-5,14.6,2.5,4.5,S);win(l,-14,F+2.4,2.5,4.4,K);win(l,-9.4,22.4,1.8,2.8,K);const r=at(w,0,'e');win(r,-9.4,22.4,1.8,2.8,K);win(r,-5,17,2.2,3.4,K);win(at(W,0,'e'),-9,F+2.4,2.8,4.6,{...K,n:3});chim(w*.52,-9.4,2.6,2.2,25,34)},{base:B333});
// 345 — Cape with centre gable, turned to follow the bend
reg({id:'C345',no:'345',st:'Cherry Street',x:CW(176.1,83.7)[0],y:CW(176.1,83.7)[1],a:C8+Math.atan2(15.5,29.4),W:33.2,D:25,g:slope(186)+32,base:slope(186)+32,txt:'Colonial Revival cottage, about 1920',ok:1,bl:[[0,33,0,25],[8,24,-6,0]],eye:[20,-44],fn:()=>{
 const w=33.2,D=24.8,F=3,p=[[-1.6,11],[12.4,25.3],[26.4,11]];body(w,'asb','rGrey',p,D,{f:F});const f=at(0,0,'f');for(const x of[4.2,w-4.2])win(f,x,F+2,2.7,5,{n:2,g:3,up:1});
 for(const x of[5.2,w-5.2]){const z=-3.6;face('asb',V(x-2.6,12,z),V(x+2.6,12,z),V(x+2.6,19,z),V(x-2.6,19,z));for(const s of[-2.6,2.6])face('asb',V(x+s,12,z),V(x+s,19,z),V(x+s,19,-9.5));gab(x,5.2,19,3,-11,z,'rGrey','asb',{ov:.5});win(at(0,z,'f'),x,14.1,2.7,4.6,{g:3,up:1})}
 const c=16.1,a=7.4,z=6;gab(c,2*a+1.6,11.6,10.4,-9.5,z,'rGrey','asb',{ov:1.2,tr:'dk'});slab('rGrey',V(c-a-1.6,11,z+1.5),V(c+a+1.6,11,z+1.5),V(c+a,12.6,z),V(c-a,12.6,z),.4);
 {const n=12;face('trim',...Array.from({length:n+1},(_,i)=>V(c+Math.cos(i/n*Math.PI)*2.5,14.6+Math.sin(i/n*Math.PI)*2.4,z+.12)));face('glass',...Array.from({length:n+1},(_,i)=>V(c+Math.cos(i/n*Math.PI)*2,14.9+Math.sin(i/n*Math.PI)*1.8,z+.18)));for(const k of[.8,1.57,2.34])limb('trim',V(c,14.9,z+.2),V(c+Math.cos(k)*2,14.9+Math.sin(k)*1.8,z+.2),.05,.05,4)}
 box('brick',c-a,c+a,-5,F,0,z);box('trim',c-a,c+a,F,F+.5,0,z);box('trim',c-a,c+a,10,11.2,0,z);for(const x of[-a+.45,-2.3,2.3,a-.45])box('trim',c+x-.4,c+x+.4,F,10.4,z-.8,z);const g=at(0,z-.6,'f');for(const s of[-1,1])for(const k of[0,1]){const m=c+s*(3.6+k*2.3);g('glass',m-1.05,m+1.05,F+.6,F+4.7,0,.2);g('glass',m-1.05,m+1.05,F+5,F+7,0,.2)}for(const s of[-1,1])g('trim',c+s*4.75-.1,c+s*4.75+.1,F,F+7.2,0,.35);door(at(0,z-.2,'f'),c,F,'trim',{l:'half'});steps(c,5.4,F,z,'brick','iron');
 const l=at(0,0,'w');win(l,-7,F+2,2.6,5,{n:2,g:3,up:1});win(l,-17,F+2,2.4,5,{g:3,up:1});win(l,-12.4,14.4,2.6,4.8,{g:3,up:1});const r=at(w,0,'e');win(r,-7,F+2,2.6,5,{g:3,up:1});win(r,-17,F+2,2.6,5,{g:3,up:1});win(r,-12.4,14.4,2.6,4.8,{g:3,up:1});chim(w*.41,-14,2.6,2.2,21,29);}});

// ---- south side, from the city outlines and street photos. Local x runs west from each house's east corner ----
mat('tan','#c8a563',tS);mat('gryb','#a3afb5',tC);mat('ltblue','#a8c6e2',tC);mat('red','#a3262c');
// 312 — shingled gambrel-front house with a side wing and a pent roof over the ground floor
H('312',-165.5,-125.4,-107.4,-43.9,'Shingled gambrel-front house, about 1930',1,(w,D)=>{const F=3,m='tan',rf='rBrown',x0=14,c=(x0+w)/2;
 xbody([[x0,11],[x0+3.6,25.4],[c,34],[w-3.6,25.4],[w,11]],m,rf,0,D,.9);solid(x0,w,0,D);low('bk',x0,w,0,D,10.4);
 gb(0,x0,0,19,18.6,24.6,m,rf);solid(0,x0,0,19);low('bk',0,x0,0,19,10.4);pent(0,w,-.12,10.5,3,rf,1.7);
 const U=fr(0),L=fr(-.12);win(U,c,27,2.1,3.4,{n:2,g:2});win(U,c-1.2,15.2,2.5,4.8,{n:3,g:2});win(U,w-5.6,15.6,2.1,4.2,{g:2});win(U,7,13.4,2.3,4.3,{n:3,g:2});
 win(L,22,F+2,2.5,4.9,{n:3,g:2});win(L,7,F+2,2.3,4.9,{n:3,g:2});door(L,33,F,'dk',{l:'half'});stp(33,5.4,F,-.12,'bk','iron');
 row(ri(w+.12),[-9,-22,-36,-50],F+2,2.5,4.7,{g:2});row(le(x0-.12),[-30,-44,-56],F+2,2.5,4.7,{g:2});win(le(-.12),-9.5,F+2,2.5,4.7,{g:2});win(le(0),-9.5,13.4,2.4,4.3,{g:2});
 for(const b of[14,40])for(const[x,dg]of[[w-1.9,90],[x0+1.9,-90]])dorm(x,b,17,9,5,dg,m,rf,{n:2,g:2,rh:.6,l:4.5});
 win(at(0,-D,'f'),c,15,2.5,4.6,{n:2,g:2});chim(w-8,-31,2.6,2.8,27,37.5)},{h:34,bl:[]});
// 240-24 — centre-chimney Colonial with an arched entry porch and a low west wing
H('240-24',-78.7,-41.3,-82.6,-47,'Clapboard Colonial, about 1930',1,(w,D)=>{const F=2.8,m='gryb',rf='rGrey';
 hs({x:[0,29],b:[0,26.5],F,e:19.4,r:28,w:m,rf,up:[4.2,11,18,24.8],dn:[4.2,18,24.8],door:[11,'panel','g','brown'],st:'conc',ch:[[14.5,13.2]]});
 cg(9.2,15.6,26.5,D,17,23.5,m,rf);solid(29,w,1.5,18);bx(m,29,w,-8,F+8,1.5,18);hip4(rf,29,w,1.5,18,F+8.4,2.6,.9);win(fr(1.5),(29+w)/2,F+2,2.3,4.8,{n:2,g:2});win(ri(w),-9.7,F+2,2.4,4.8,{n:2,g:2})},{h:29,bl:[]});
// 320 — white Colonial, black shutters, pent roof between the floors, sun room on the west
H('320',-29.8,7.4,-75.6,-49.6,'Colonial Revival, about 1930',1,(w,D)=>{const F=2.8;
 hs({x:[0,29.2],b:[0,D],F,e:20,r:27.5,w:'white',rf:'rDark',sh:'dk',uy:13.6,up:[5,12.2,[22,2]],dn:[3.6,[21.6,2]],door:[10,'half','h'],st:'bk',ch:[[26.6,13]]});
 pent(0,29.2,0,11,2.2,'rDark',1.7);sunp(29.2,w,5,20,F,'white','rDark')},{h:27,bl:[]});
// 324 — blue clapboard Colonial with red shutters and a columned entry
H('324',28.5,59.3,-84.2,-51.5,'Colonial Revival, about 1930',1,(w,D)=>{const F=4.2,m='ltblue';
 hs({x:[0,w],b:[0,22.5],F,e:21.6,r:29,w:m,rf:'rDark',sh:'red',up:[[5.6,2,2.3],15.4,[25.2,2,2.3]],dn:[[5.6,2,2.3],[25,2,2.3]],door:[14.6,'panel','g','red'],st:'conc',ir:'iron',ch:[[w+1.2,11]]});
 cg(24,13.6,22.5,D,18,24,m,'rDark')},{h:29,bl:[]});
// 328 — Colonial with an attached garage wing; blurred in the street photos, so kept plain
H('328',65,114.4,-72,-47,'Colonial with garage wing, about 1930. Shape from city records',1,(w,D)=>{const F=3,g=19.4,m='cwh',rf='rGrey';
 hs({x:[g,w],b:[0,19],F,e:19.6,r:27,w:m,rf,sh:'dk',up:[g+5.5,g+15,g+24.5],dn:[g+5.5,g+24.5],door:[g+15,'panel','h'],st:'bk',ch:[[w+1.2,9.5]]});
 cg(g+11,19,19,D,17,23,m,rf);solid(0,g,2,20);gb(0,g,2,20,10.5,16.5,m,rf);gd(fr(2),g/2,14,-.6,7.2);win(le(0),-11,F+1.4,2.4,4.2,{g:2})},{h:27,bl:[]});

// garages from the city outlines
function garage(u0,u1,v0,v1,h,wall,roof){prop(...CW(u0,v0),()=>{const b=gyCherry((u0+u1)/2,v0)-.2;place(u0,v0,0,b);const w=u1-u0,D=v1-v0,e=h*.66;box(wall,0,w,-4,e,-D,0);gab(w/2,w,e,h-e,-D-.6,0,roof,wall,{ov:.8});face(wall,V(0,e,-D),V(w,e,-D),V(w/2,h-.2,-D));const f=at(0,0,'f');f('trim',1,w-1,0,e-.5,0,.15);f('gar',1.4,w-1.4,.1,e-.9,.15,.25);for(let i=1;i<4;i++)f('found',1.4,w-1.4,i*(e-1)/4,i*(e-1)/4+.09,.25,.28);{const[x,y]=CW(u0,v0);blk({x,y,a:C8,x0:0,x1:u1-u0,b0:0,b1:v1-v0})}})}
garage(-50,-38.2,107.5,126,12.3,'brown','rGrey');garage(-35,-23.5,109.8,129.8,11.4,'white','rDark');garage(35.4,53.4,112.7,133.8,13.3,'ivory','rGrey');garage(155.4,167.7,112,131.5,10.9,'asb','rGrey');

prop(...CW(20,60),()=>{const keep=gy;gy=gyCherry;T=TW.clone();FRAME=1;try{
// evergreens and hedges seen in the archive photos
spruce(-117,52,38,3);spruce(41,38,40,9);spruce(80.5,31,52,15);spruce(103.2,38,46,13);spruce(105,58,48,12);spruce(208,82,30,3);
hedge(-29,-12,29,3.6);hedge(-70,-50,28,2);hedge(108,119,38,4.4);hedge(125,134,38,4.4);hedge(60,69,48,3.2);
for(const[u,v,r]of[[-99,43.5,1.7],[-95.5,43,2],[-91.5,43,1.8],[-88.8,43.6,1.1],[-63,41.5,2.6],[-68,42.5,2],[-44.6,42,2.2],[19.5,51.5,1],[36.6,51.5,1],[85,50,2.1],[180,79,3],[199,86,2.4],[185,80,2],[205,92,2.6],[-18,42,1.8],[-12.5,42.5,2]])bush(u,v,r);
for(const[u,v,h,r]of[[-122,78,48,1.2],[-75.5,27,44,1.1],[-6,41,40,.8],[2,34,46,1],[0,62,44,.9],[7,90,50,1.1],[-60,102,46,1],[-92,108,50,1.2],[20,102,48,1.1],[70,102,52,1.2],[118,104,46,1],[151.5,50,54,1.3],[210,122,46,1],[-188,60,50,1.3],[-160,75,52,1.2],[-140,48,46,1.1],[-110,-32,50,1.2],[-36,-30,46,1],[17,-34,50,1.2],[118,-34,48,1.1],[-95,-70,52,1.2],[18,-92,50,1.1],[90,-94,52,1.2],[150,-46,50,1.1],[186,-26,46,1],[222,2,48,1.1],[-60,-104,52,1.2],[165,-92,50,1.1]])tree(u,v,h,r);
// 333 board fence, 311 lamp post, 345 lamp post
{let v=30;for(let u=109;u<120;u+=.55){const y=gy(u,v);box('fence',u,u+.5,y-.5,y+5.4+rr(-.1,.1),-v-.1,-v+.1)}}
// south side: clipped shrubs at 312, foundation planting at the others
hedge(-150,-129,-27,4);bush(-153.5,-26,2.8,5.2);bush(-162.5,-26,2.8,5.2);hedge(-26,-8,-27,3);
for(const[u,v,r]of[[-47,-43,2.6],[-58,-43,2.4],[-66,-43.5,2.6],[-44,-44,2],[-9,-45.6,2.2],[-15,-45.4,2],[3,-45.6,2.2],[-20,-45.6,2.4],[35,-47.6,2.2],[31.5,-47.4,1.8],[52.5,-47.6,2.2],[57,-47.4,1.8],[70.5,-43,2],[87,-43,2.2],[74.5,-43.2,1.7],[91,-43.2,1.8]])bush(u,v,r);
for(const[u,v]of[[-89.4,37],[180.6,74]]){const y=gy(u,v);limb('iron',V(u,y-.5,-v),V(u,y+6.4,-v),.14,.1,6);box('lamp',u-.3,u+.3,y+6.5,y+7.4,-v-.3,-v+.3);limb('iron',V(u,y+7.4,-v),V(u,y+8,-v),.5,.05,6);box('iron',u,u+1.5,y+5,y+5.5,-v-.05,-v+.05)}

}finally{gy=keep;FRAME=0;T=new THREE.Matrix4()}});
for(const[u,v]of[[-51,44],[-23.6,44],[28.3,45],[72.8,46],[121.4,50]])PATHS.push(['#c3bdae',3.6,[CW(u,10),CW(u,v)]]);for(const[u,v]of[[-158.4,-41],[-52.3,-39],[-2.6,-46],[44.7,-43],[80,-43.5]])PATHS.push(['#c3bdae',3.6,[CW(u,-10),CW(u,v)]]);PATHS.push(['#a06a55',3.6,[CW(-87.1,10),CW(-87.1,44)]],['#c3bdae',4,[CW(203,30),CW(191.6,78)]]);for(const[w,...p]of[[8.4,[-110,0],[-110,86]],[10,[-38,0],[-38,112]],[8.5,[50,0],[50,113]],[11,[93,0],[93,58]],[12,[140.7,0],[140.7,62]],[9,[158,8],[161.5,114]],[9,[-118.5,0],[-118.5,-120]],[9,[-85,0],[-85,-84]],[9,[-35.5,0],[-35.5,-78]],[13,[104.7,0],[104.7,-48.5]]])PATHS.push(['#77756f',w,p.map(q=>CW(...q))]);
