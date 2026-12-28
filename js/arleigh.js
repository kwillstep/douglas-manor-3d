// Arleigh Road, modeled from street-level photos where the house can be seen; the ones hidden by trees or blurred take their shape from city records
(()=>{const H=STREET('Arleigh Road','A');
 // one builder for the street: wall and roof materials, then whatever the photo showed
 const mk=(m,rf,o={})=>(W,D,h)=>{const F=o.F??2.6,e=o.e??Math.max(10.5,Math.min(21,h-10.5)),two=e>15,r=o.r??e+Math.min(13,Math.max(6,h-e)),x0=o.x0||0,x1=W-(o.x1||0),L=x1-x0;
  hs({x:[x0,x1],b:[o.b0??5,D],F,e,r,k:o.k||'g',w:m,rf,six:o.six,sh:o.sh,t:o.t,tr:o.tr,lw:o.lw,g:o.g,
   up:two?(o.up?o.up(x0,L):[[x0+L*.2,o.n||1],[x0+L*.5],[x0+L*.8,o.n||1]]):[],dn:o.dn?o.dn(x0,L):[[x0+L*.2,2],[x0+L*.8,2]],door:[x0+L*(o.dx??.5),'panel',o.d||'f',o.dc||'trim'],
   dm:o.dm?o.dm(x0,L):two?[]:[[x0+L*.28,1,'g'],[x0+L*.72,1,'g']],ch:o.ch===0?[]:[[o.chL?x0-1.4:x1+1.4,D*.5,o.chm||'bk']],st:o.st,ir:o.ir});
  o.more&&o.more(W,D,F,e,r,x0,x1)};
 const hidden=(m,rf='rDark',k='g')=>mk(m,rf,{k,six:1});
 // ---- north side, from Shore Road going east
 H('9','House behind tall planting',hidden('cwh'));
 H('25','Red brick Georgian with black shutters and a white balconied portico',mk('brick','rDark',{six:1,sh:'dk',d:'p',more:(W,D,F)=>{por(W*.34,W*.66,0,5,F,'rDark',4,{flat:1,deckRail:1});stp(W*.5,7,F,0,'bk')}}));
 H('103','Cream stucco house',hidden('cream','rBrown','h'));
 H('111','White colonial with black shutters',mk('cwh','rGrey',{six:1,sh:'dk',d:'h'}));
 H('121','White house with a glazed porch at one end',mk('cwh','rDark',{six:1,x0:11,d:'h',more:(W,D,F)=>sunp(0,11,8,D-8,F,'cwh','rDark',{})}));
 H('129','White house with a glazed porch at one end',mk('cwh','rDark',{six:1,x1:11,chL:1,d:'h',more:(W,D,F)=>sunp(W-11,W,8,D-8,F,'cwh','rDark',{})}));
 H('139','Gray shingle gambrel house with an arbor over the walk',mk('gsid','rDark',{k:'d',six:1,d:'h',more:(W,D,F)=>{for(const x of[W*.5-3,W*.5+3])for(const b of[-14,-9])bx('trim',x-.25,x+.25,-2,7.4,b-.25,b+.25);bx('trim',W*.5-4,W*.5+4,7.4,7.9,-15,-8)}}));
 H('203','House hidden by trees, with a brick chimney',hidden('gray'));
 H('211','White clapboard colonial with green shutters and a gabled portico',mk('cwh','rDark',{six:1,sh:'grn',d:'g'}));
 H('221','White clapboard house with green shutters and a long back wing',mk('cwh','rDark',{six:1,sh:'grn',d:'h',chL:1}));
 H('233','White stucco house under a broad brown hip roof',mk('stw','rBrown',{k:'h',n:2,d:'f',chm:'brick'}));
 H('237','House set back behind its hedge',hidden('cream','rBrown'));
 H('245','White clapboard house with a balcony over the door and a red brick chimney',mk('cwh','rDark',{six:1,d:'p',chm:'brickr',more:(W,D,F)=>{por(W*.3,W*.7,0,5,F,'rDark',4,{flat:1,deckRail:1});stp(W*.5,7,F,0,'bk')}}));
 H('259','Tall house hidden by trees',hidden('cream','rGrey'));
 H('303','Half-timbered Tudor: stucco, dark timbers and a brick chimney',mk('stuc','rDark',{t:'dk',tr:'dk',g:3,dx:.7,d:'s',chm:'brick',up:(a,L)=>[[a+L*.75,2,2.3]],dn:(a,L)=>[[a+L*.25,2,2.3]],more:(W,D,F,e,r)=>{cg(W*.3,W*.44,0,D*.5,e-2,r-1,'stw','rDark',{tr:'dk'});timg(fr(0),W*.3,W*.44,F+9.4,e-2,r-1,2.3);win(fr(0),W*.3,F+11,2.4,4.4,{n:2,g:3,t:'dk'});win(fr(0),W*.3,F+2,2.4,4.8,{n:3,g:3,t:'dk'})}}));
 H('315','White stucco house under a steep gray shingle roof',mk('stw','rGrey',{e:14,r:33,dm:(a,L)=>[[a+L*.3,1,'g'],[a+L*.7,1,'g']],d:'a'}));
 H('321','Buff brick house',mk('buff','rDark',{k:'h',six:1,d:'f'}));
 H('335','Tall house hidden by trees',hidden('cwh','rDark'));
 H('345','Red brick house behind evergreens',mk('brickr','rDark',{six:1,sh:'dk',d:'f',chm:'brickr'}));
 H('357','House hidden by evergreens',hidden('stuc','rBrown','h'));
 H('361','House at the east end',hidden('cwh','rGrey'));
 // ---- south side, from Shore Road going east
 H('6','Pale shingle house with dormers',mk('wbk','rDark',{six:1,d:'h',dm:(a,L)=>[[a+L*.25,1,'g'],[a+L*.5,1,'g'],[a+L*.75,1,'g']]}));
 H('14','Cream stucco house with a brown hip roof, a brick porch and a garage beneath',mk('cream','rBrown',{k:'h',F:5,d:'p',x1:0,more:(W,D,F)=>{por(W*.3,W*.72,0,5,F,'rBrown',3,{deck:'bk'});stp(W*.5,7,F,0,'bk');gd(fr(4.9),W*.86,9,-1,F+1,'gar')}}));
 H('110','White house hidden by trees',hidden('cwh'));
 H('116','White house hidden by trees',hidden('cwh','rGrey'));
 H('122','White clapboard house with a hip roof and a sun room',mk('cwh','rDark',{k:'h',six:1,x1:12,chL:1,d:'f',more:(W,D,F)=>sunp(W-12,W,8,D-8,F,'cwh','rDark',{})}));
 H('130','Gray shingle colonial with green shutters',mk('gsid','rDark',{six:1,sh:'grn',d:'h'}));
 H('140','Cream stucco house',mk('cream','rBrown',{k:'h',d:'f'}));
 H('200','Long house hidden by trees',hidden('gray'));
 H('208','Older cream stucco house with green shutters',mk('cream','rDark',{sh:'grn',six:1,d:'h'}));
 H('220','Newer cream house in a Mediterranean style: red tile roof, balcony, stone base and a garage beneath',mk('cream','tile',{k:'h',F:5.2,lw:'stone',n:2,d:'p',more:(W,D,F)=>{por(W*.32,W*.68,0,5,F,'tile',2,{flat:1,deckRail:1});stp(W*.5,7,F,0,'stone');gd(fr(4.9),W*.84,10,-1,F+1.2,'gar')}}));
 H('222','Deep house hidden by trees',hidden('cwh','rGrey'));
 H('236','White stucco house with green trim and a gabled hood over the door',mk('stw','rDark',{t:'grn',d:'h',dc:'grn',r:35}));
 H('250','Long low house hidden by trees',hidden('cream','rBrown','h'));
 H('260','Tall white shingle house with a front gable and a porch',mk('wbk','rDark',{k:'f',d:'p',ch:0,more:(W,D,F)=>{por(0,W,0,5,F,'rDark',4,{gap:[W*.4,W*.6]});stp(W*.5,6,F,0,'conc')}}));
 H('300','Wide brick house, mostly hidden',hidden('brick','rDark','h'));
 H('312','White house over a brick ground floor, with a bay and iron-railed steps',mk('cwh','rDark',{lw:'brick',six:1,d:'s',ir:'iron',dn:(a,L)=>[[a+L*.22,3,2.2],[a+L*.8,2]]}));
 H('316','Dark brown shingle house with a balcony over the porch and a garage beneath',mk('cedar','rDark',{F:6,t:'trim',d:'p',more:(W,D,F)=>{por(W*.1,W*.6,0,5,F,'rDark',3,{flat:1,deckRail:1,deck:'bk'});stp(W*.35,6,F,0,'bk');gd(fr(4.9),W*.78,10,-1,F+.6,'gar')}}));
 H('326','White stucco house with dark trim and a porch',mk('stw','rDark',{t:'dk',tr:'dk',d:'p',more:(W,D,F)=>{por(0,W*.55,0,5,F,'rDark',3,{});stp(W*.3,6,F,0,'conc')}}));
 H('330','White stucco cottage with arched windows and green trim, up on a stone-walled garden',mk('stw','rDark',{e:11,r:20,t:'grn',d:'a',dc:'grn',chm:'stw',dm:()=>[]}));
 H('334','Low gray ranch house',mk('gray','rDark',{k:'h',e:9.5,r:17,d:'f',dm:()=>[]}));
 H('342','White clapboard cottage with black shutters',mk('cwh','rDark',{e:10.5,r:20,six:1,sh:'dk',d:'h'}));
 H('348','Small house hidden behind planting',mk('cream','rGrey',{e:10.5,r:20}));
 H('350','House hidden behind planting',hidden('gray','rDark'));
 H('358','Blue-gray clapboard house up a flight of steps',mk('gblue','rDark',{six:1,F:4.4,d:'s',lw:'brick'}));
})();
