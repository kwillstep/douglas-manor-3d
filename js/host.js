// When the game runs on its own server, this stands in for the page it was built in: saved data, the live room and who you are.
// Inside that page it does nothing. Each device gets its own key the first time it visits; the key is the player's account.
(()=>{if(window.claude?.use||!/^https?:$/.test(location.protocol)||!/meta-manor-host/.test(document.documentElement.dataset.host||''))return;window.MANOR_HOSTED=1;
 const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
 let token=LS('manor-token');if(!token||!/^[a-f0-9]{32,64}$/.test(token)){const a=new Uint8Array(24);crypto.getRandomValues(a);token=[...a].map(b=>b.toString(16).padStart(2,'0')).join('');LS('manor-token',token)}
 {const u=new URL(location.href),k=u.searchParams.get('owner');if(k){LS('manor-owner',k);u.searchParams.delete('owner');history.replaceState(null,'',u)}}
 let ws=null,me=null,tries=0,nid=0,lastPres=null,ver='',banned=false;const wait=new Map(),subs=new Map(),peers=new Map(),conn=[],heard=[];let ready,go;const fresh=()=>{ready=new Promise(r=>go=r)};fresh();
 const raw=m=>{if(ws&&ws.readyState==1)ws.send(JSON.stringify(m))},tell=on=>{for(const f of conn)try{f(on)}catch{}};
 const say=()=>{const L=[...peers.values()];if(me)L.push({peer:me.peer,by:me.uid,kind:'viewer',sameTab:true,isMe:true,presence:lastPres});for(const f of heard)try{f({peers:L})}catch{}};
 const fire=s=>{try{if(s.col)s.cb({docs:[...s.m].map(([id,v])=>({id,data:()=>v}))});else s.cb({id:s.p.split('/').pop(),exists:s.v!==undefined,data:()=>s.v})}catch{}};
 function open(){try{ws=new WebSocket((location.protocol=='https:'?'wss://':'ws://')+location.host+'/ws')}catch{return setTimeout(open,3000)}
  ws.onopen=()=>raw({t:'hello',token,owner:LS('manor-owner')||undefined,link:LS('manor-link')||undefined});
  ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch{return}
   if(m.t=='hello'){if(m.link===false){try{localStorage.removeItem('manor-link');localStorage.removeItem('manor-me')}catch{}return location.reload()}if(m.wipe&&m.wipe>+(LS('manor-wipe')||0)){LS('manor-wipe',String(m.wipe));try{localStorage.removeItem('manor-me')}catch{}return location.reload()}if(ver&&m.ver&&m.ver!=ver)window.MANOR_NOTE?.();ver=ver||m.ver;me={uid:m.uid,peer:m.peer,owner:m.owner};tries=0;peers.clear();for(const[s,q]of subs){if(q.col)q.m.clear();raw({t:'sub',s,p:q.p,col:q.col?1:0})}if(lastPres)raw({t:'pres',d:lastPres});go(true);tell(true);say()}
   else if(m.t=='reload'){if(m.wipe){LS('manor-wipe',String(m.wipe));try{localStorage.removeItem('manor-me')}catch{}}location.reload()}else if(m.t=='note'){window.MANOR_NOTE?.()}else if(m.t=='banned'){banned=true;const d=document.createElement('p');d.textContent='This device has been blocked from Meta Manor.';d.style.cssText='position:fixed;inset:0;z-index:2147483647;font:20px Georgia,serif;color:#f3ecd6;background:#23402f;padding:40px;margin:0';document.body.append(d)}else if(m.t=='r'){const w=wait.get(m.i);if(w){wait.delete(m.i);m.err?w[1]({code:m.err}):w[0](m)}}
   else if(m.t=='snap'){const s=subs.get(m.s);if(!s)return;if(m.err){s.err?.({code:m.err});return}if(s.col){for(const[id,v]of m.up||[])s.m.set(id,v);for(const id of m.rm||[])s.m.delete(id)}else s.v=m.exists?m.data:undefined;fire(s)}
   else if(m.t=='peers'){for(const[p,by,d]of m.up)peers.set(p,{peer:p,by,kind:'viewer',sameTab:false,isMe:false,presence:d});for(const p of m.gone)peers.delete(p);say()}};
  ws.onclose=()=>{const was=!!me;me=null;fresh();for(const[,w]of wait)w[1]({code:'unavailable'});wait.clear();if(was){tell(false);peers.clear();say()}if(!banned)setTimeout(open,Math.min(15000,800*2**tries++))};ws.onerror=()=>{}}
 open();
 const up=ms=>Promise.race([ready,new Promise(r=>setTimeout(()=>r(false),ms))]);
 const req=async m=>{if(!await up(8000))throw{code:'unavailable'};return new Promise((ok,no)=>{const i=++nid;wait.set(i,[ok,no]);raw({...m,i});setTimeout(()=>{if(wait.delete(i))no({code:'deadline_exceeded'})},12000)})};
 const sub=(p,col,cb,err)=>{const s=++nid,q={p,col,cb,err,m:new Map(),v:undefined};subs.set(s,q);up(8000).then(o=>{if(o)raw({t:'sub',s,p,col:col?1:0})});return()=>{subs.delete(s);raw({t:'unsub',s})}};
 const db={doc:p=>({id:p.split('/').pop(),get:async()=>{const r=await req({t:'get',p});return{id:p.split('/').pop(),exists:!!r.exists,data:()=>r.data}},set:async d=>{await req({t:'set',p,d})},delete:async()=>{await req({t:'del',p})},acquire:async()=>({acquired:!!(await req({t:'acq',p})).acquired}),onSnapshot:(cb,err)=>sub(p,false,cb,err)}),collection:p=>({onSnapshot:(cb,err)=>sub(p,true,cb,err)})};
 const user={id:async()=>(await up(8000))?me.uid:null,isOwner:async()=>(await up(8000))?!!me.owner:false};
 const room={presence:async d=>{lastPres=d;raw({t:'pres',d})},onPeers:f=>{heard.push(f);if(me)say()},onConnection:f=>{conn.push(f);if(me)f(true)}};
 const fresh0=()=>{try{localStorage.removeItem('manor-me')}catch{}location.reload()};
 window.MANOR_AUTH={state:async()=>(await req({t:'auth',op:'state'})).data,set:async pw=>(await req({t:'auth',op:'set',pw})).data,login:async(h,pw)=>{const d=(await req({t:'auth',op:'login',h,pw})).data;LS('manor-link',d.link);fresh0()},logout:async()=>{const l=LS('manor-link');try{await req({t:'auth',op:'logout',link:l})}catch{}try{localStorage.removeItem('manor-link')}catch{}fresh0()}};
 window.MANOR_ADMIN=async(op,a={})=>(await req({t:'adm',op,...a})).data;window.MANOR_EV=k=>raw({t:'ev',k});
 window.claude={use:async n=>(await up(6000))?({db,user,room})[n]??null:null}})();
