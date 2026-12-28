// Oak Lane, Bay Street and Douglas Road, from street-level photos (winter captures where trees hid the house); blurred or hidden houses take their shape from city records
(()=>{mat('vyel','#e3d48c',tW);mat('vblu','#8494a8',tW);mat('vgry','#a7a9a8',tW);mat('rtile2','#9c4a3a');mat('tanst2','#d6c49c',tU);mat('grnsh','#3f6b5a',tS);
 const mk=(m,rf,o={})=>(W,D,h)=>{const F=o.F??2.6,e=o.e??Math.max(10.5,Math.min(21,h-10.5)),two=e>15,r=o.r??e+Math.min(13,Math.max(6,h-e)),x0=o.x0||0,x1=W-(o.x1||0),L=x1-x0;
  hs({x:[x0,x1],b:[o.b0??5,D],F,e,r,k:o.k||'g',w:m,rf,six:o.six,sh:o.sh,t:o.t,tr:o.tr,lw:o.lw,g:o.g,
   up:two?(o.up?o.up(x0,L):[[x0+L*.2,o.n||1],[x0+L*.5],[x0+L*.8,o.n||1]]):[],dn:o.dn?o.dn(x0,L):[[x0+L*.2,2],[x0+L*.8,2]],door:[x0+L*(o.dx??.5),'panel',o.d||'f',o.dc||'trim'],
   dm:o.dm?o.dm(x0,L):two?[]:[[x0+L*.28,1,'g'],[x0+L*.72,1,'g']],ch:o.ch===0?[]:[[o.chL?x0-1.4:x1+1.4,D*.5,o.chm||'bk']],st:o.st,ir:o.ir});
  o.more&&o.more(W,D,F,e,r,x0,x1)};
 const hidden=(m,rf='rDark',k='g')=>mk(m,rf,{k,six:1});
 const cott=(m,rf,o={})=>(W,D,h)=>{const F=2.4;hs({x:[0,W],b:[8,D],F,e:12,r:25,w:m,rf,t:'dk',g:3,up:[],dn:[[W*.72,3,2.3]],door:[W*.95,'panel','f','dk'],dm:[[W*.72,2,'g']],ch:[[W+1.2,D*.5,'brick']],ns:1});cg(W*.3,W*.46,0,D*.6,12,29,m,rf,{tr:'dk'});door(fr(0),W*.3,F,'cedar',{l:'arch',t:'dk'});win(fr(0),W*.3,F+11,2.4,4.6,{n:2,g:3,t:'dk'});stp(W*.3,6,F,0,'bk');o.more&&o.more(W,D,F)};
 // a Victorian: clapboard, a porch on turned posts across the front, and a bay tower at one corner
 const vic=(m,rf,o={})=>mk(m,rf,{k:'h',d:'p',ch:0,x1:o.tw?11:0,more:(W,D,F,e,r)=>{por(0,W-(o.tw?12:0),0,7,F,rf,Math.max(3,Math.round(W/11)),{gap:[W*.3,W*.44]});stp(W*.37,7,F,0,'conc');cg(W*.3,W*.34,3,D*.5,e,r,m,rf,{});win(fr(3),W*.3,e-5.4,2.4,4.4,{n:2,g:2});if(o.tw){bx(m,W-12,W,-8,e+6,1,13);solid(W-12,W,1,13);hip4(rf,W-12,W,1,13,e+6,7,.8);for(const y of[F+2.2,F+11.6]){win(fr(1),W-6,y,2.4,4.8,{n:2,g:2});win(ri(W),-7,y,2.4,4.8,{g:2})}}}});
 { const H=STREET('Oak Lane','OK');
 H('240-12','Red brick house with a white balcony porch and a tall chimney',mk('brickr','rDark',{six:1,d:'p',chm:'brickr',chL:1,more:(W,D,F)=>{por(W*.3,W-1,0,6,F,null,3,{flat:1,deckRail:1});stp(W*.6,6,F,0,'bk')}}));
 H('4','Wide cream stucco house with dark green trim under a brown hip roof',mk('cream','rBrown',{k:'h',t:'grn',d:'f',n:2}));
 H('6','Yellow clapboard over red brick, with black shutters and the garage below',mk('yelw','rGrey',{lw:'brickr',sh:'dk',six:1,F:6.5,d:'s',more:(W,D,F)=>gd(fr(4.9),W*.26,9,-.6,F-.6,'gar')}));
 H('8','Large newer house in tan brick with wooden garage doors',mk('buff','rDark',{k:'h',d:'f',x0:22,more:(W,D,F)=>{hs({x:[0,22],b:[2,D-4],F:.6,e:19,r:25,k:'h',w:'buff',rf:'rDark',ns:1});for(const c of[6,16])gd(fr(1.9),c,8.4,-.6,7.4,'cedar');win(fr(2),11,11.5,2.6,4.4,{n:3,g:2})}}));
 // 26 — white clapboard with black shutters and a screened porch across the whole front; terraced garden behind a low stone wall
 mat('scrn','#262a28');mat('ogr','#a9bd58');mat('fern','#4c8a3a');
 H('26','White clapboard house with black shutters and a screened porch across the front',mk('cwh','rDark',{sh:'dk',six:1,d:'f',more:(W,D,F)=>{const x0=.5,x1=W-.5,b0=-1.5,y=F+8,dc=9;
  por(x0,x1,b0,5,F,'rDark',5,{h:8});
  for(const[a,b]of[[x0,dc-1.6],[dc+1.6,x1]]){bx('cwh',a,b,F,F+1.2,b0+.45,b0+.95);bx('scrn',a+.2,b-.2,F+1.2,y,b0+.62,b0+.72)}
  for(const x of[x0+.05,x1-.55]){bx('cwh',x,x+.5,F,F+1.2,b0+.7,5);bx('scrn',x+.2,x+.3,F+1.2,y,b0+.7,5)}
  for(const x of[dc-1.6,dc+1.4])bx('trim',x,x+.2,F,y,b0+.45,b0+.95);bx('trim',dc-1.6,dc+1.6,F+6.9,F+7.1,b0+.45,b0+.95);bx('scrn',dc-1.4,dc+1.4,F+.3,F+6.9,b0+.64,b0+.7);
  for(let x=x0+4.4;x<x1-2;x+=4.4)if(Math.abs(x-dc)>2.2)bx('trim',x-.08,x+.08,F+1.2,y,b0+.55,b0+.78);
  stp(dc,3.6,F,b0,'bk')}}));
 {const h=ITEMS.find(q=>q.id=='OK26');if(h){const P=(x,b)=>ax(h,x,b),ln=(c,w,...q)=>{const L=[];for(let i=0;i<q.length;i+=2)L.push(P(q[i],q[i+1]));PATHS.push([c,w,L])};
   ln('#8f9196',3.8,-2.5,-29,-2.5,-6,9,-6,9,-2);
   const[px,py]=P(14,-15);prop(px,py,()=>{const R=new THREE.Matrix4().makeRotationY(h.a),at=(x,b)=>{const[u,v]=P(x,b);T=R.clone().setPosition(u,gy(u,v),-v)},B=(x,b,r,hh,m)=>{const[u,v]=P(x,b);bush(u,v,r,hh,m)};
    // plants first: they are placed in town coordinates, before the walls set their own frame
    // clipped hedge sweeping across the middle of the yard
    for(let k=0;k<=12;k++){const t=k/12;B(12.5+17*t,-13.5+3.4*Math.sin(t*Math.PI*.9),1.55,1.9,'hedge')}
    // ornamental grasses and ferns on the lower terrace
    for(const[x,b,r]of[[4,-24,1.9],[8.5,-22.5,1.6],[13,-24.5,2],[18,-22.5,1.7],[23,-24.5,1.9],[28,-22.5,1.6]])B(x,b,r,r*.62,'ogr');
    for(const[x,b,r]of[[6,-20,1.3],[11,-20.5,1.2],[16,-20,1.4],[21,-20.5,1.2],[26,-20,1.3],[2,-12,1.4],[4.5,-9,1.2]])B(x,b,r,r*.55,'fern');
    // round shrubs under the porch screens
    for(const[x,b,r]of[[13.5,-4,2.1],[17.6,-4.4,2.4],[22,-4.2,2.2],[26.2,-3.8,2],[3.4,-4,1.9]])B(x,b,r,r*.9,'bush');
    for(const[x,b]of[[30.5,-9],[30.8,-5]])B(x,b,1.5,1.4,'azalea');
    // dry-stone wall at the sidewalk, and the stone edge of the upper terrace
    at(15,-27.5);box('stone',-15.5,16,-1,1.5,-.7,.7);for(let k=0;k<11;k++)box('conc',-15+k*2.9,-12.6+k*2.9,1.5,1.62,-.8,.8);
    at(17,-17);box('stone',-13,14,-1,.9,-.5,.5);})}}
 H('30','White stucco cottage with dark trim and a steep roof',cott('stuc','rDark'));
 H('34','Cream stucco house under a steep brown roof, at the Douglas Road corner',cott('cream','rBrown'));
 H('3','White clapboard colonial with black shutters and a sun room with a railed roof',mk('cwh','rDark',{sh:'dk',six:1,x0:11,d:'h',more:(W,D,F)=>sunp(0,11,8,D-6,F,'cwh',null,{rail:1})}));
 H('7','Brown shingle over red brick, with white shutters',mk('cedar','rBrown',{lw:'brickr',sh:'trim',six:1,d:'s',more:(W,D,F)=>pent(W*.56,W*.94,5,F+8,1.6,'rBrown',1.2)}));
 H('11','Low brick ranch raised over its garage, with a bay window',mk('brown','rBrown',{k:'h',F:7,e:16,r:21,d:'f',dm:()=>[],dn:(a,L)=>[[a+L*.6,4,2.2]],dx:.2,more:(W,D,F)=>{gd(fr(4.9),W*.62,10,-.6,F-.8,'gar');stp(W*.2,5,F,5,'bk','iron')}}));
 H('19','Cream stucco Tudor cottage with a steep sweeping gable and an arched door',cott('cream','rDark'));
 H('21','Gray-blue clapboard house from the 1970s with a stone chimney up the front and tall angled windows',(W,D)=>{const F=8;bx('vblu',0,W,-8,F+17,5,D);solid(0,W,5,D);face('rDark',V(-1,F+17,-4),V(W+1,F+19.5,-4),V(W+1,F+19.5,-D-1),V(-1,F+17,-D-1));bx('stone',W*.42,W*.56,-8,F+19.6,4,6.4);for(const[c,y]of[[W*.2,F+2],[W*.2,F+10],[W*.78,F+2],[W*.78,F+10]])win(fr(5),c,y,3,5,{n:2,g:0,t:'dk'});gd(fr(4.9),W*.76,11,-.6,F-.8,'gar');door(fr(5),W*.34,F,'trim',{l:'half'});stp(W*.34,6,F,5,'conc','iron')});
 H('23','Red brick house with a white sun room, behind a blue cedar',mk('brickr','rBrown',{k:'h',d:'f',x0:10,chm:'brickr',more:(W,D,F)=>sunp(0,10,8,D-6,F,'cwh','rBrown',{})}));
 }
 { const H=STREET('Bay Street','BS');
 H('233-03','House set back behind trees',hidden('cwh','rGrey','h'));
 H('233-43','House set back behind trees',hidden('cream','rBrown','h'));
 H('233-38','House far back from the street',hidden('cwh'));
 H('233-20','Yellow Victorian with a porch on turned posts and a bay tower at the corner',vic('vyel','rDark',{tw:1}));
 H('233-34','Blue-gray Victorian with a wraparound porch on white columns',vic('vblu','rDark',{tw:1}));
 H('233-40','Gray Victorian with decorated gables and a front porch',vic('vgry','rDark'));
 H('233-48','White colonial with black shutters, a flat-roofed columned porch and two brick chimneys, behind a stone wall',mk('cwh','rDark',{sh:'dk',six:1,d:'p',chm:'brick',more:(W,D,F,e)=>{por(W*.38,W*.62,0,5,F,null,2,{flat:1});stp(W*.5,6,F,0,'stone');bx('brick',-2.6,-.6,-8,e+16,D*.4,D*.4+3)}}));
 H('234-04','Blue-gray clapboard house with white trim',mk('vblu','rDark',{six:1,d:'h'}));
 H('226','Tan stucco house with an arched porch and a brick chimney',mk('taupe','rGrey',{k:'h',d:'a',chm:'brick',chL:1,more:(W,D,F)=>{por(2,W*.5,0,7,F,'rGrey',3,{});stp(W*.26,7,F,0,'bk')}}));
 H('222','Tall dark brick house with a copper-roofed bay, behind brick gateposts',mk('brown','rDark',{k:'h',t:'dk',d:'f',chm:'brown',more:(W,D,F)=>pent(W*.1,W*.5,5,F+8.2,1.8,'grnsh',1.6)}));
 H('205','Tan stucco house with dormers in a red tile roof',mk('tanst2','rtile2',{d:'a',dm:(a,L)=>[[a+L*.3,1,'g'],[a+L*.7,1,'g']]}));
 H('215','Gray stucco house under a red tile hip roof, with a sun room',mk('stuc','rtile2',{k:'h',d:'f',x1:10,more:(W,D,F)=>sunp(W-10,W,8,D-8,F,'stuc','rtile2',{})}));
 }
 { const H=STREET('Douglas Road','DG'),O={other:1};
 H('25-42','White stucco house near the water',mk('stuc','rGrey',{k:'h',six:1,d:'f'}),O);
 H('31-07','Low white modern house at the end of a long drive',mk('stw','rDark',{k:'h',e:9.5,r:14,t:'dk',d:'f',dm:()=>[]}),O);
 H('31-09','House hidden by maples',hidden('cwh','rGrey','h'),O);
 H('31-17','Raised ranch with brown board siding over tan stucco and a red deck stair',mk('cedar','rBrown',{lw:'buff',F:7,e:16,r:20,d:'f',dm:()=>[],more:(W,D,F)=>{bx('redw',W-8,W+2,F-.5,F,0,6);stp(W-3,5,F,0,'redw')}}),O);
 H('32-01','Long low house behind spruces',mk('cream','rGrey',{k:'h',e:9.5,r:15,d:'f',dm:()=>[]}),O);
 H('32-17','House behind trees',hidden('cwh','rGrey'));
 H('36-34','Red brick below a white clapboard gable, with green shutters and the garage beneath',(W,D,h)=>{const F=7;hs({x:[0,W],b:[6,D],F,e:F+9,r:F+19,w:'brickr',rf:'rGrey',sh:'grn',six:1,up:[],dn:[[W*.3,2],[W*.75,3]],door:[W*.52,'panel','f','trim'],dm:[[W*.2,1,'g']],ch:[[W+1.4,D*.5,'brick']]});cg(W*.68,W*.56,3,D*.5,F+9,F+21,'cwh','rGrey',{});bx('brickr',W*.4,W*.96,-8,F+9,3,6.2);win(fr(3),W*.68,F+2,2.4,4.6,{n:3,g:2,sh:'grn'});win(fr(3),W*.68,F+11.5,2.4,4.2,{n:2,g:2,sh:'grn'});gd(fr(5.9),W*.2,9,-.6,F-.8,'gar')});
 H('37-35','Green shingled garage building at the foot of the wooded bank',(W,D)=>{bx('grnsh',0,W,-8,11,0,D);solid(0,W,0,D);hip4('rGrey',0,W,0,D,11,3,.8);gd(fr(-.1),W*.42,W*.7,-.4,8,'gar')},O);
 H('359','White clapboard colonial with black shutters, a red arched door and a low wing each side',mk('cwh','rGrey',{sh:'dk',six:1,d:'a',dc:'redw',x0:14,x1:9,chm:'brick',more:(W,D,F)=>{hs({x:[0,14],b:[9,D-6],F,e:9.5,r:15,w:'cwh',rf:'rGrey',ns:1,dn:[[7,4,2.2]]});hs({x:[W-9,W],b:[10,D-6],F,e:9.5,r:15,w:'cwh',rf:'rGrey',ns:1,dn:[[W-4.5,2]]})}}),O);
 H('1111','Red brick house behind a tall hedge',mk('brickr','rGrey',{six:1,d:'f',chm:'brickr'}),O);
 H('1115','White stucco house with a steep gable and dark windows',cott('stuc','rDark'),O);
 }
})();
