// The corner of Shore Road and Beverly Road, from street-level photos
(()=>{const H=STREET('Beverly Road','B');
H('7B','Blue-gray shingle house with a turret, a long porch and a big front gable, facing Shore Road',(W,D)=>{const F=3.4,X=W-27,m='gblue',rf='rBrown';
 // hip-roofed main block, set back behind the porch
 hs({x:[5,X+2],b:[9,D-9],F,e:21,r:31,k:'h',w:m,rf,up:[[14,2],[24,2,2.2],[33,2,2.2]],dn:[[15,2],[33,2]],door:[25,'panel','p','dk'],ch:[[X-4,D-14,'stone',3.2,4.4]]});
 // the gabled wing that steps forward on the Beverly Road end
 cg(X+13.5,27,2,D-14,22,34,m,rf,{});win(fr(2),X+13.5,F+11.6,2.9,4.8,{n:3,g:2});win(fr(2),X+13.5,F+2,2.9,5.2,{n:3,g:2});win(fr(2),X+13.5,24.6,2,2.6,{n:2,g:2});for(const b of[10,24]){win(ri(W),-b,F+11.6,2.6,4.6,{g:2});win(ri(W),-b,F+2,2.6,4.8,{g:2})}bx('stone',W-.3,W+2.7,-8,37,15,19.6);bx('conc',W-.5,W+2.9,37,37.4,14.8,19.8);
 // eight-sided turret on the far corner, with its little glazed cupola
 push(5.5,9.5,0,()=>{for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8,c=a+Math.PI/4,r=6,p=k=>V(Math.cos(k)*r,0,Math.sin(k)*r);const A=p(a),B2=p(c);face(m,V(A.x,-8,A.z),V(B2.x,-8,B2.z),V(B2.x,25,B2.z),V(A.x,25,A.z));face(rf,V(A.x*1.12,24.8,A.z*1.12),V(B2.x*1.12,24.8,B2.z*1.12),V(B2.x*.42,29.4,B2.z*.42),V(A.x*.42,29.4,A.z*.42));face('trim',V(A.x*.4,29.3,A.z*.4),V(B2.x*.4,29.3,B2.z*.4),V(B2.x*.4,32,B2.z*.4),V(A.x*.4,32,A.z*.4));face('glass',V(A.x*.405+ (B2.x-A.x)*.06,29.8,A.z*.405+(B2.z-A.z)*.06),V(B2.x*.405-(B2.x-A.x)*.06,29.8,B2.z*.405-(B2.z-A.z)*.06),V(B2.x*.405-(B2.x-A.x)*.06,31.6,B2.z*.405-(B2.z-A.z)*.06),V(A.x*.405+(B2.x-A.x)*.06,31.6,A.z*.405+(B2.z-A.z)*.06));face(rf,V(A.x*.5,31.9,A.z*.5),V(B2.x*.5,31.9,B2.z*.5),V(0,34.4,0));
   if(Math.sin((a+c)/2)>.2||Math.cos((a+c)/2)<-.2)for(const y of[F+2.6,F+12])face('glass',V(A.x*1.01+(B2.x-A.x)*.2,y,A.z*1.01+(B2.z-A.z)*.2),V(B2.x*1.01-(B2.x-A.x)*.2,y,B2.z*1.01-(B2.z-A.z)*.2),V(B2.x*1.01-(B2.x-A.x)*.2,y+4.6,B2.z*1.01-(B2.z-A.z)*.2),V(A.x*1.01+(B2.x-A.x)*.2,y+4.6,A.z*1.01+(B2.z-A.z)*.2))}});solid(0,11,4,15);
 // the porch with its dark metal roof, and the walk up from Shore Road
 por(10,X+1,3,9,F,'rDark',5,{gap:[21,29]});stp(25,7,F,3,'stone');
 // one storey on the Beverly Road side with a railed deck on top
 sunp(X+6,W,D-14,D-2,F,m,null,{rail:1})},{other:1,w:[25,1],eye:[30,-52],hg:[[40,62,-6,3]]});
H('7BG','Garage in the same blue-gray shingle',(W,D)=>{hs({x:[0,W],b:[0,D],F:.5,e:9.5,r:15,w:'gblue',rf:'rBrown',ns:1});gd(fr(-.1),W/2,Math.min(17,W-6),-.3,7.4,'gar')},{dr:[[14,0,16]],lift:-.6});
H('235-23','Red brick house above a curving brick walk and a flight of brick steps',(W,D)=>{const F=4.4;hs({x:[0,W],b:[5,D],F,e:22.5,r:34,w:'brickr',rf:'slate',six:1,sh:'dk',up:[[W*.18],[W*.5],[W*.82]],dn:[[W*.2,2],[W*.8,2]],door:[W*.5,'panel','f'],st:'brick',dm:[[W*.3,1,'g'],[W*.7,1,'g']],ch:[[-1.5,D*.45,'brickr']]})},{w:[25,3]});
})();
