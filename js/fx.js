// ---------- head shots: worth an extra point, and they look like it ----------
const FXP=[],DZ=[],fxShell=new THREE.MeshLambertMaterial({color:'#fdf8ea',side:THREE.DoubleSide}),fxYolk=new THREE.MeshLambertMaterial({color:'#f2a81d',emissive:'#7a4a00'}),fxG1=new THREE.BoxGeometry(.26,.04,.2),fxG2=new THREE.SphereGeometry(.13,7,5),
 fxRing=new THREE.Mesh(new THREE.RingGeometry(.72,1,28),new THREE.MeshBasicMaterial({color:'#ffe08a',transparent:true,depthTest:false,side:THREE.DoubleSide,fog:false})),
 fxStar=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#ffd84a';x.strokeStyle='#8a5a00';x.lineWidth=3;x.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,r=k%2?12:28;x.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r)}x.closePath();x.fill();x.stroke();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
fxRing.visible=false;fxRing.renderOrder=6;sc.add(fxRing);
// p is whoever got hit; mineShot is true when you threw the egg
function headshot(p,mineShot=true){const o=p.o.position,hy=o.y+(p.dk?4:6.3);
 // shell and yolk fly everywhere
 for(let i=0;i<22;i++){const y=i%3==0,m=new THREE.Mesh(y?fxG2:fxG1,y?fxYolk:fxShell),a=Math.random()*6.283,s=5+Math.random()*9;m.position.set(o.x,hy,o.z);sc.add(m);FXP.push({m,vx:Math.cos(a)*s,vz:Math.sin(a)*s,vy:6+Math.random()*11,r:[Math.random()*9,Math.random()*9],t:0})}
 fxRing.position.set(o.x,hy,o.z);fxRing.t=0;fxRing.visible=true;
 // a fried egg for a hat, and stars going round
 p.yk=4.5;const S=[];for(let i=0;i<5;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:fxStar,depthTest:false,fog:false,transparent:true}));s.renderOrder=6;s.scale.setScalar(.75);p.o.add(s);S.push(s)}DZ.push({p,S,t:0});
 if(!mineShot)return;const b=$('hs');b.hidden=false;b.classList.remove('go');cv.classList.remove('kick');void b.offsetWidth;b.classList.add('go');cv.classList.add('kick');clearTimeout(headshot.t);headshot.t=setTimeout(()=>{b.hidden=true},1650);sound('head');say(`Head shot! You got ${p.name}.`,1700)}
function fxTick(dt){for(let i=FXP.length;i--;){const q=FXP[i];q.t+=dt;q.vy-=34*dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.m.position.z+=q.vz*dt;q.m.rotation.x+=q.r[0]*dt;q.m.rotation.z+=q.r[1]*dt;if(q.t>1.1){sc.remove(q.m);FXP.splice(i,1)}}
 if(fxRing.visible){fxRing.t+=dt;const k=fxRing.t/.5;fxRing.scale.setScalar(1+k*7);fxRing.material.opacity=Math.max(0,1-k);fxRing.lookAt(cam.position);if(k>=1)fxRing.visible=false}
 for(let i=DZ.length;i--;){const d=DZ[i];d.t+=dt;const gone=d.t>2.8||!d.p.o.parent;d.S.forEach((s,k)=>{const a=d.t*5+k*1.2566;s.position.set(Math.cos(a)*1.25,7.35+Math.sin(d.t*9+k)*.12,Math.sin(a)*1.25);s.material.opacity=Math.min(1,(2.8-d.t)*3);if(gone){d.p.o.remove(s);s.material.dispose()}});if(gone)DZ.splice(i,1)}}
