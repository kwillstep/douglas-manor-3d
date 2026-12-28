// The buildings around the two turning places at the station, from street-level photos.
// The east side of the 235th Street bulb is one straight building line that runs at an angle: a Tudor block, a brick block under a green metal roof, a small shop, then The Weeping Beech.
(()=>{mat('rGreen','#3f7d66',tW);mat('umb','#b3342a');mat('cafe','#c8372d');
 const d=[.598,-.801],A=Math.atan2(d[1],d[0]),F0=[1492.5,-2802],at=s=>[F0[0]+d[0]*s,F0[1]+d[1]*s];
 const R=(no,s,W,D,h,g,txt,fn,o={})=>{const[x,y]=at(s);reg({id:'R'+no,no,st:'',x,y,a:A,W,D,h,g,lift:o.lift??-1,min:.5,txt,ok:1,fn:()=>fn(W,D,h),bl:[],eye:[W/2,-50],walk:o.w})};
 // shop front: a run of big panes with a door, under a sign band
 const shop=(b,x0,x1,F,dx,sign='dk')=>{const L=fr(b);L('dk',x0,x1,F,F+1.2,0,.14);L('glass',x0+.3,x1-.3,F+1.2,F+7.4,.02,.1);for(let x=x0;x<=x1+.01;x+=(x1-x0)/Math.max(1,Math.round((x1-x0)/5)))L('dk',x-.14,x+.14,F,F+7.6,.04,.2);L(sign,x0,x1,F+7.6,F+9.2,.02,.22);if(dx!=null)door(L,dx,F,'dk',{l:'half',t:'dk'})};
 R('Tudor row','0',47.5,72,42,35,'Half-timbered Tudor block with shops below, by the station',(W,D)=>{const F=.8,e=30,r=42;hs({x:[0,W],b:[2,D],F,e,r,k:'g',w:'stw',rf:'slate',t:'dk',tr:'dk',ns:1,ch:[[W*.8,D*.3,'brick']]});
   low('cedar',0,W,2,D,F+9.6);tim(fr(2),0,W,F+10,e-.6,2.9);for(const y of[F+11,F+20.4]){for(const x of[W*.5])win(fr(2),x,y,2.6,4.4,{n:2,g:2,t:'dk'})}
   for(const[c,w]of[[11,20],[37,17]]){cg(c,w,0,12,e-1,r-2,'stw','slate',{tr:'dk'});timg(fr(0),c,w,F+10,e-1,r-2,2.4);for(const y of[F+11,F+20.4])win(fr(0),c,y,2.6,4.4,{n:2,g:2,t:'dk'});win(fr(0),c,e+1.2,2,3,{g:2,t:'dk'})}
   shop(0,1.5,21,F,5);shop(2,22.5,29,F);shop(0,29.5,W-1.5,F,41);pent(1,21.5,0,F+9.3,3.2,'rDark',1.6);pent(29,W-1,0,F+9.3,3.2,'awn',1.6);for(const b of[14,34,54]){win(le(0),-b,F+11,2.6,4.4,{g:2,t:'dk'});win(le(0),-b,F+20.4,2.6,4.4,{g:2,t:'dk'})}tim(le(0),-D,-2,F+10,e-.6,3.2)},{w:[10,0]});
 R('Green roof block',47.5,68.6,78,29,37,'Dark brick offices under a green metal roof, with a clock in the middle gable',(W,D)=>{const F=.8,e=23,r=30;hs({x:[0,W],b:[1,D],F,e,r,k:'h',w:'brick',rf:'rGreen',tr:'dk',ns:1});cg(W/2,24,0,10,e,r+1.5,'brick','rGreen',{tr:'dk'});bx('trim',W/2-1.4,W/2+1.4,e+2.2,e+5,-.14,0);bx('dk',W/2-.08,W/2+.08,e+3.6,e+4.6,-.2,-.14);bx('dk',W/2,W/2+.7,e+3.52,e+3.68,-.2,-.14);
   for(const[x,n]of[[10,3],[W/2,4],[W-10,3]])win(fr(x==W/2?0:1),x,F+12.6,3.6,5.6,{n,g:1,t:'dk'});
   for(const x of[2.5,15,27,W-27,W-15,W-2.5])bx('stone',x-1.3,x+1.3,-8,F+10.2,.3,1.4);bx('stone',0,W,F+10.2,F+11.3,.4,1.3);for(const[x0,x1]of[[4,13.6],[16.4,25.6],[W-25.6,W-16.4],[W-13.6,W-4]]){const L=fr(1);L('glass',x0,x1,F+.4,F+9.6,.02,.1);for(let x=x0;x<=x1+.01;x+=(x1-x0)/3)L('dk',x-.12,x+.12,F,F+10,.04,.2);for(const y of[F+3.4,F+6.6])L('dk',x0,x1,y-.1,y+.1,.04,.2)}
   door(fr(0),W/2,F,'dk',{l:'half',t:'dk'});for(const b of[16,36,56]){win(le(0),-b,F+12.6,3,5,{n:2,g:1,t:'dk'});win(ri(W),-b,F+12.6,3,5,{n:2,g:1,t:'dk'})}},{w:[34,0]});
 R('Corner shop',116.1,39.9,36,14,39,'One-storey brick shop beside The Weeping Beech',(W,D)=>{const F=.8;bx('brickr',0,W,-8,13,1,D);solid(0,W,1,D);bx('trim',-.4,W+.4,13,13.6,.6,D+.4);bx('dk',-.4,W+.4,12.4,13,.6,1);shop(1,2,W-2,F,W*.72,'tapR')},{w:[28,0]});
 // ---- single buildings, each turned toward the turning place it stands on
 const O=window.OVER??={};
 // plain commercial block: brick or stucco, flat roof, rows of windows
 const block=(m,o={})=>(W,D,h)=>{const F=.8,n=Math.max(1,Math.round((h-1)/10.5)),xs=k=>{const q=Math.max(1,Math.round(W/k)),a=[];for(let i=0;i<q;i++)a.push(W*(i+.5)/q);return a};bx(m,0,W,-8,h,0,D);solid(0,W,0,D);bx(o.cap||'trim',-.4,W+.4,h,h+.7,-.4,D+.4);
  for(let f=o.shop?1:0;f<n;f++){const y=F+2.2+f*10.2;for(const x of xs(o.sp||9))win(fr(0),x,y,o.ww||2.8,4.8,{n:o.wn||1,g:o.g??1,t:o.t});for(const Z of[ri(W),le(0)])for(const b of D>30?[D*.25,D*.5,D*.75]:[D*.5])win(Z,-b,y,2.6,4.6,{g:o.g??1,t:o.t})}
  if(o.shop)shop(0,1.5,W-1.5,F,o.dx??W*.5,o.sign);else door(fr(0),o.dx??W*.5,F,'dk',{l:'half',t:'dk'});if(o.steps)stp(o.dx??W*.5,7,F+o.steps,0,'conc','iron')};
 const set=(k,face,txt,fn,x={})=>{O[k]={st:'',txt,fn,face,...x}};
 // north side of the station plaza: a two-storey red brick row with shops, built in strips one behind another
 for(const[k,sh]of[['1314_-2659',1],['1301_-2646',0],['1286_-2634',0],['1274_-2618',0]])set(k,[1360,-2740],'Two-storey red brick row beside the station plaza',block('brickr',{shop:sh,sp:11,dx:38,sign:'dk'}));
 set('1252_-2681',[1300,-2760],'Brick shops on 41st Avenue',block('brick',{shop:1,sp:10,sign:'awn'}));set('1226_-2673',[1260,-2760],'Three-storey brick block with shops on 41st Avenue',block('bklt',{shop:1,sp:10,sign:'tapR'}));
 // the low white shops on the plaza's east side: gabled parapets, a brown shingled band, cafe tables outside
 set('1441_-2623',[1380,-2700],'Low white stucco shops with little gables: a cleaner, a shoe repair and a cafe',(W,D,h)=>{const F=.6,H=10.5;bx('stw',0,W,-8,H,2,D);solid(0,W,2,D);bx('trim',-.3,W+.3,H,H+.5,1.7,D+.3);pent(0,W,2,F+8.2,3,'rBrown',2.6);
   for(const[c,w,sg]of[[W*.2,18,'awn'],[W*.55,16,'tapR'],[W*.85,14,'dk']]){cg(c,w,1,6,H-1,H+7,'stw','rBrown',{tr:'dk'});timg(fr(1),c,w,H-.6,H-1,H+7,2.6);shop(1,c-w/2+1,c+w/2-1,F,c+w*.18,sg)}});
 // west side of the 235th Street bulb: tan brick offices with ribbon windows and a stair to the door, then red brick flats behind
 set('1436_-2939',[1500,-2885],'Tan brick offices with bands of windows and steps up to the door',(W,D,h)=>{const F=5;bx('buff',0,W,-8,27,0,D);solid(0,W,0,D);bx('trim',-.3,W+.3,27,27.6,-.3,D+.3);for(const y of[F+2.4,F+12.6]){fr(0)('dk',2,W-2,y-.3,y+5.4,.02,.14);for(const[a,b]of[[3,W*.42],[W*.62,W-3]])win(fr(0),(a+b)/2,y,(b-a)/4,5,{n:4,g:1,t:'dk'})}door(fr(0),W*.52,F,'dk',{l:'half',t:'dk'});stp(W*.52,7,F,0,'conc','iron');for(const Z of[ri(W),le(0)])for(const b of[D*.3,D*.7])for(const y of[F+2.4,F+12.6])win(Z,-b,y,3,5,{n:2,g:1,t:'dk'})});
 for(const k of['1430_-2973','1443_-2990','1455_-3006','1467_-3022'])set(k,[1560,-2990],'Three-storey red brick flats off 235th Street',block('brickr',{sp:10,wn:1}));
 set('1535_-3014',[1590,-3000],'Two-storey brick building on 235th Street',block('brick',{shop:1,sp:10,sign:'dk'}));
})();
