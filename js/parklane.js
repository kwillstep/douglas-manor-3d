// Park Lane, modeled from street-level photos where the house can be seen; the ones hidden by trees take their shape from city records
(()=>{const H=STREET('Park Lane','PK');mat('sage','#cfd6bf',tW);mat('fstone','#7b766e',tT);mat('rhod','#3f6638',M.bush.map);mat('yelw','#e6d58a',tW);
 const mk=(m,rf,o={})=>(W,D,h)=>{const F=o.F??2.6,e=o.e??Math.max(10.5,Math.min(21,h-10.5)),two=e>15,r=o.r??e+Math.min(13,Math.max(6,h-e)),x0=o.x0||0,x1=W-(o.x1||0),L=x1-x0;
  hs({x:[x0,x1],b:[o.b0??5,D],F,e,r,k:o.k||'g',w:m,rf,six:o.six,sh:o.sh,t:o.t,tr:o.tr,lw:o.lw,g:o.g,
   up:two?(o.up?o.up(x0,L):[[x0+L*.2,o.n||1],[x0+L*.5],[x0+L*.8,o.n||1]]):[],dn:o.dn?o.dn(x0,L):[[x0+L*.2,2],[x0+L*.8,2]],door:[x0+L*(o.dx??.5),'panel',o.d||'f',o.dc||'trim'],
   dm:o.dm?o.dm(x0,L):two?[]:[[x0+L*.28,1,'g'],[x0+L*.72,1,'g']],ch:o.ch===0?[]:[[o.chL?x0-1.4:x1+1.4,D*.5,o.chm||'bk']],st:o.st,ir:o.ir});
  o.more&&o.more(W,D,F,e,r,x0,x1)};
 const hidden=(m,rf='rDark',k='g')=>mk(m,rf,{k,six:1});
 // half-timbered: stucco and dark timbers, with a cross gable to one side of the door
 const tudor=(rf,o={})=>mk('stw',rf,{t:'dk',tr:'dk',g:3,dx:.68,d:'s',chm:'brick',lw:o.lw,up:(a,L)=>[[a+L*.75,2,2.3]],dn:(a,L)=>[[a+L*.25,2,2.3]],more:(W,D,F,e,r)=>{cg(W*.3,W*.44,0,D*.5,e-2,r-1,'stw',rf,{tr:'dk'});timg(fr(0),W*.3,W*.44,F+9.4,e-2,r-1,2.3);win(fr(0),W*.3,F+11,2.4,4.4,{n:2,g:3,t:'dk'});win(fr(0),W*.3,F+2,2.4,4.8,{n:3,g:3,t:'dk'});o.more&&o.more(W,D,F,e,r)}});
 // ---- north side, from the west end going east
 H('105','Low cream stucco house with a garage at one end',mk('cream','rGrey',{k:'h',e:9.5,r:17,x0:18,dm:()=>[],chL:0,more:(W,D,F)=>{hs({x:[0,18],b:[9,D-4],F:.6,e:9,r:14,k:'h',w:'cream',rf:'rGrey',ns:1});gd(fr(8.9),9,13,-.6,7,'gar')}}));
 H('115','Long white house under a gray roof',mk('cwh','rGrey',{six:1,d:'h'}));
 H('125','White cottage with dormers, dark shutters and a brick chimney',mk('cwh','rDark',{e:10.5,r:21,sh:'dk',six:1,chm:'brick',d:'h'}));
 H('139','House hidden by a big tree',hidden('cream','rBrown'));
 H('141','Big Victorian with a round corner tower and a porch that wraps around',mk('cream','rGrey',{k:'h',lw:'pink',d:'p',x1:13,ch:0,more:(W,D,F,e,r)=>{por(0,W-15,0,7,F,'rGrey',6,{gap:[W*.4,W*.52]});stp(W*.46,7,F,0,'bk');
   push(W-8,7,0,()=>{for(let i=0;i<10;i++){const a=i*Math.PI/5,c=a+Math.PI/5,q=8,p=k=>V(Math.cos(k)*q,0,Math.sin(k)*q),A=p(a),B=p(c);face('cream',V(A.x,-8,A.z),V(B.x,-8,B.z),V(B.x,e+7,B.z),V(A.x,e+7,A.z));face('rGrey',V(A.x*1.1,e+6.8,A.z*1.1),V(B.x*1.1,e+6.8,B.z*1.1),V(0,e+15,0));if(Math.sin((a+c)/2)>.1||Math.cos((a+c)/2)>.3)for(const y of[F+2.4,F+12.4])face('glass',V(A.x*1.01+(B.x-A.x)*.2,y,A.z*1.01+(B.z-A.z)*.2),V(B.x*1.01-(B.x-A.x)*.2,y,B.z*1.01-(B.z-A.z)*.2),V(B.x*1.01-(B.x-A.x)*.2,y+4.8,B.z*1.01-(B.z-A.z)*.2),V(A.x*1.01+(B.x-A.x)*.2,y+4.8,A.z*1.01+(B.z-A.z)*.2))}});solid(W-16,W,0,15)}}));
 H('203','Low red brick house behind a tall hedge',mk('brickr','rDark',{e:10.5,r:21,chm:'brickr',six:1,d:'f'}));
 H('225','Dark cedar shingle house with blue-gray shutters, a columned portico and a garage wing',mk('cedar','rDark',{six:1,sh:'gblue',d:'g',x1:20,more:(W,D,F)=>{hs({x:[W-20,W],b:[9,D-10],F:.6,e:10,r:17,w:'cedar',rf:'rDark',ns:1});gd(fr(8.9),W-10,10,-.6,7.4,'gar');pent(W-19,W-1,9,8.6,2.4,'rDark',1.6)}}));
 H('233','Plain white clapboard house',mk('cwh','rDark',{six:1,d:'h'}));
 H('237','Red brick house with a tall white-columned portico',mk('brickr','rDark',{six:1,sh:'trim',d:'p',chm:'brickr',more:(W,D,F,e)=>{for(const x of[W*.3,W*.43,W*.57,W*.7])bx('trim',x-.5,x+.5,F,e-.9,.8,1.8);bx('trim',W*.3-1,W*.7+1,e-.9,e+.2,0,5.4);hip4('rDark',W*.3-1.4,W*.7+1.4,0,5.4,e+.2,2.4,.3);bx('conc',W*.3-1,W*.7+1,-8,F,0,5);stp(W*.5,8,F,0,'bk')}}));
 H('247','White Dutch colonial with black shutters',mk('cwh','rDark',{k:'d',sh:'dk',six:1,d:'h'}));
 H('255','Cream stucco house under a brown roof, behind trees',mk('cream','rBrown',{k:'h',d:'f'}));
 H('265','Pale stucco house with a hip roof, black shutters and a sun room on each side',mk('stuc','rGrey',{k:'h',sh:'dk',six:1,x0:11,x1:11,d:'a',more:(W,D,F)=>{sunp(0,11,9,D-9,F,'stuc','rGrey',{});sunp(W-11,W,9,D-9,F,'stuc','rGrey',{})}}));
 H('301','Brown shingle bungalow with a dormer and a brick chimney',mk('cedar','rBrown',{e:10.5,r:22,chm:'brick',chL:1,d:'h',dm:(a,L)=>[[a+L*.5,2,'g']]}));
 H('311','Low brown brick ranch house',mk('brown','rBrown',{k:'h',e:9,r:16,d:'f',dm:()=>[]}));
 H('327','Modern white house with a flat roof and long bands of windows, above its garage',(W,D)=>{const F=7,T=F+18;bx('stw',0,W,-8,T,4,D);solid(0,W,4,D);bx('trim',-.4,W+.4,T,T+.6,3.6,D+.4);for(const[c,n,y]of[[W*.36,5,F+9.6],[W*.36,5,F+1.2]])win(fr(4),c,y,3,5,{n,g:0,t:'dk'});win(fr(4),W*.86,F+10.6,2.6,4,{n:2,g:0,t:'dk'});gd(fr(3.9),W*.84,10,-.8,F,'gar');door(fr(4),W*.66,F,'dk',{l:'half',t:'dk'});stp(W*.66,5,F,4,'conc','iron');for(const b of[D*.35,D*.7])for(const Z of[ri(W),le(0)])win(Z,-b,F+9.6,3,5,{n:2,g:0,t:'dk'})});
 H('345','Raised brick ranch with a wall of windows over two garage doors',(W,D)=>{const F=9;hs({x:[0,W],b:[4,D],F,e:19,r:24,k:'h',w:'brickr',rf:'rBrown',ns:1,ch:[]});fr(4)('trim',W*.2,W*.8,F+.6,F+8.2,.02,.2);win(fr(4),W*.5,F+1.2,W*.6/6-.1,6.4,{n:6,g:2,t:'trim'});for(const c of[W*.34,W*.66])gd(fr(3.9),c,W*.26,-.8,F-.6,'gar');for(const b of[D*.4,D*.75])for(const Z of[ri(W),le(0)])win(Z,-b,F+2.4,2.8,4.4,{g:1})});
 H('351','Split-level house: white siding over red brick',mk('cwh','rGrey',{lw:'brickr',k:'h',e:17,r:25,d:'s',F:4}));
 // ---- south side, from the west end going east
 H('102','House hidden behind its hedge',hidden('cwh'));
 H('118','Cream clapboard house under a dark gambrel roof, with dark red shutters',mk('cream','rDark',{k:'d',sh:'redw',six:1,d:'f'}));
 H('130','White house with a hip roof and dark shutters',mk('cwh','rGrey',{k:'h',sh:'dk',six:1,d:'f'}));
 // 132 — on the corner of Center Drive. Read from the February 2013 photos, the one date its planting lets the house show: cream clapboard under a steep slate roof whose
 // ridge runs back from Park Lane, a tall fieldstone chimney up the middle of the gable end, a lower wing toward Center Drive, and rhododendrons as high as the eaves along both streets.
 H('132','Cream clapboard house with a steep slate roof and a tall fieldstone chimney on its gable end, behind low rhododendrons',(W,D)=>{const F=2.2,c=31,w=30,e=F+10.5,r=F+28,sh={sh:'dk',g:3};
  // planting first: rhododendrons along Park Lane and round the corner, white hydrangeas down Center Drive, a board fence at the back
  for(let x=-30;x<W+2;x+=5.2){if(Math.abs(x-13.5)<3.4)continue;blob('rhod',x+rr(-.6,.6),1.3,36+rr(-1,1),3.6,rr(1.9,2.4),3.2);if(Math.abs(x+2.6-13.5)>3.4)blob('rhod',x+2.6+rr(-.6,.6),1.1,31.5+rr(-1,1),3.2,rr(1.6,2),2.9)}
  for(let b=-30;b<2;b+=6.5)blob('rhod',-30+rr(-1,1),1.3,-b,3.5,rr(1.9,2.4),3.4);
  for(let b=6;b<40;b+=4.4){const x=-31+rr(-1,1);blob('bush',x,1.5,-b,2.7,2.1,2.5);for(let i=0;i<4;i++)blob('hydW',x+rr(-2,2),rr(2.4,3.5),-b+rr(-2,2),.8,.7,.8,6)}
  bx('cedar',-33.3,-33,-3,5.6,40,D+6);for(let b=40;b<D+6;b+=7)bx('cedar',-33,-32.6,-3,5.9,b,b+.4);
  for(const x of[c-9,c+9])blob('bush',x,1.5,-2.6,2.3,1.9,2);for(const b of[20,34])blob('bush',c+w/2+2.6,1.5,-b,2.2,1.8,2.2);
  // the lower wing toward Center Drive, its ridge running into the main roof
  hs({x:[0,22],b:[17,41],F,e:F+9.6,r:F+18,k:'g',w:'cream',rf:'slate',sh:'dk',six:1,ns:1,up:[],dn:[[3.6,1],[8.6,1]],dm:[],ch:[[6,35,'bk']],door:[13.3,'panel','h','dk']});
  for(const b of[22,36])win(le(0),-b,F+2.2,2.6,4.8,sh);win(le(0),-29,F+11.4,2,3,{g:2});
  // the main block, gable end and stone chimney to Park Lane
  cg(c,w,6,D,e,r,'cream','slate',{});
  bx('fstone',c-3.6,c+3.6,-8,F+14,3.4,6.1);bx('fstone',c-3.1,c+3.1,F+14,F+16,3.9,6.1);bx('fstone',c-2.5,c+2.5,F+16,r+5.5,4.3,6.1);bx('fstone',c-2.8,c+2.8,r+4.9,r+5.5,4,6.4);bx('conc',c-1.6,c+1.6,r+5.5,r+6.3,4.8,5.6);
  for(const s of[-1,1]){win(fr(6),c+s*9.6,F+2.2,2.7,4.9,sh);win(fr(6),c+s*5.6,F+12.6,1.9,3.6,{g:2,sh:'dk'})}
  for(const b of[14,28,44])win(ri(c+w/2),-b,F+2.2,2.7,4.9,sh);win(le(c-w/2),-48,F+2.2,2.7,4.9,sh);win(le(c-w/2),-11,F+2.2,2.7,4.9,sh);
  // the west side stands two full floors above the drive: a long shed dormer set into the roof
  {const x1=c+w/2,y0=e+.3,y1=e+8.2;bx('cream',x1-8,x1-.5,y0-2,y1,15,45);slab('slate',V(x1-8.6,y1+1.7,-14.4),V(x1-8.6,y1+1.7,-45.6),V(x1+.3,y1,-45.6),V(x1+.3,y1,-14.4),.35,'trim');for(const b of[21,30,39])win(ri(x1-.5),-b,y0+1.6,2.5,4.2,sh)}},{w:[13.3,17],dr:[[54,24,9]]});
 H('200','Pale green clapboard house with dark green shutters and a slate hip roof',mk('sage','slate',{k:'h',sh:'grn',six:1,d:'h',more:(W,D,F)=>{for(const x of[W*.2,W*.8])pent(x-4.2,x+4.2,5,F+7.6,1.8,'rDark',1.2)}}));
 H('212','White Dutch colonial',mk('cwh','rDark',{k:'d',six:1,d:'h'}));
 H('218','Yellow clapboard colonial with black shutters and a pedimented portico',mk('yelw','rDark',{sh:'dk',six:1,d:'g',dm:(a,L)=>[[a+L*.5,1,'g']]}));
 H('226','Tudor in brick and half-timbering under a brown roof',tudor('rBrown',{lw:'brick'}));
 H('232','Half-timbered Tudor under a brown roof',tudor('rBrown'));
 H('240','White stucco Tudor with a stone-arched doorway and a slate roof',tudor('slate',{more:(W,D,F)=>{cg(W*.62,9,2,8,F+8.4,F+14.5,'stone','slate',{});door(fr(2),W*.62,F,'cedar',{l:'arch',t:'stone'})}}));
 H('246','White-painted brick colonial under a gray slate roof',mk('wbk','slate',{six:1,d:'g',dm:(a,L)=>[[a+L*.3,1,'g'],[a+L*.7,1,'g']]}));
 H('264','Wide white house with dormers, green shutters and an arched doorway',mk('cwh','rGrey',{sh:'grn',six:1,d:'a',dm:(a,L)=>[[a+L*.3,1,'g'],[a+L*.7,1,'g']]}));
 H('302','White clapboard colonial with black shutters and a sun porch',mk('cwh','rDark',{sh:'dk',six:1,x1:10,chL:1,d:'h',more:(W,D,F)=>sunp(W-10,W,8,D-6,F,'cwh','rDark',{})}));
 H('308','Cream stucco house on a terraced garden, with a dormer and a porch to one side',mk('cream','rBrown',{k:'h',d:'p',F:3.4,dm:(a,L)=>[[a+L*.5,1,'g']],more:(W,D,F)=>{por(W*.55,W,0,5,F,'rBrown',3,{});stp(W*.45,7,F,0,'stone')}}));
 H('350','Small house hidden by trees',hidden('cream','rBrown'));
 H('360','White clapboard cape over a brick garage',mk('cwh','rBrown',{F:6.5,e:15.5,r:24,d:'s',lw:'brick',dm:(a,L)=>[[a+L*.5,1,'g']],more:(W,D,F)=>gd(fr(4.9),W*.22,10,-.8,F,'gar')}));
})();
