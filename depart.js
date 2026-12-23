// The scene before each delivery. The pelican walks up to the map wall, finds the next house glowing, leaps up, plucks its map down with his bill, and leaves as the lights go out.
// filmPostman() photographs the 3D pelican, in whatever he is wearing, as small pixel pictures.
// makeWall() plays the scene on a 2D canvas: draw(x,w,h,dt) paints a frame, and done resolves when he has gone.
import * as THREE from 'three';
const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t,part=(t,a,b)=>clamp((t-a)/(b-a));

// ---------- the pelican, as pictures ----------
let doll=null;
export function filmPostman({renderer,chill,dresser,wearing,ending=false}){
  const v=(...a)=>new THREE.Vector3(...a),DOWN=v(0,-1,0),L=.37,PIV=v(.10,1.22,0);
  if(!doll){const set=new THREE.Scene(),g=new THREE.Group(),m=chill.clone(true);set.add(new THREE.HemisphereLight(0xfff2dc,0xa08470,2.6));const k=new THREE.DirectionalLight(0xffe0b0,2.4);k.position.set(1.5,6,5);set.add(k);g.add(m);set.add(g);m.position.set(0,0,0);const d=dresser.add(m,{scarf:[-.135,-.05],bow:[-.135,-.05]}),P=d.parts;
    for(const o of d.base.children)if(o.name.startsWith('patch'))o.visible=false;
    // his head and cap turn together, from the bottom of the neck
    const neck=new THREE.Group(),inner=new THREE.Group();neck.position.copy(PIV);inner.position.copy(PIV).negate();neck.add(inner);d.base.add(neck);for(const n of['neck','bill','pouch','eyes','eyeskin','eyelids','glint','capcrown','capband','capbadge'])if(P[n])inner.add(P[n]);
    // the tip of the bill, which is where he holds things
    let tip=v(0,1.2,0);P.bill.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)if(p.getX(i)>tip.x)tip=v(p.getX(i),p.getY(i),p.getZ(i))});tip.add(P.bill.position);const hold=new THREE.Object3D();hold.position.copy(tip);hold.position.x-=.05;inner.add(hold);
    doll={set,g,m,d,P,neck,inner,hold}}
  const{set,g,m,d,P,neck,inner,hold}=doll;dresser.wear(wearing());for(const s of['hat'])d.on[s]?.o&&inner.add(d.on[s].o);if(['shades','monocle'].includes(dresser.now.extra))inner.add(d.on.extra.o);
  for(const n of['bird','birddark','sleeves','cuffs','buttons'])P[n]?.traverse(o=>{if(o.morphTargetInfluences)o.morphTargetInfluences[0]=1});
  const leg=(n,hip,ankle,pitch,yaw=.2)=>{const q=ankle.clone().sub(hip),l=Math.min(q.length(),L*2-.001);q.normalize();const pole=v(1,0,0),p=pole.addScaledVector(q,-pole.dot(q)).normalize(),knee=hip.clone().addScaledVector(q,l/2).addScaledVector(p,Math.sqrt(L*L-l*l/4)),end=hip.clone().addScaledVector(q,l);
    for(const[o,a,b]of[['thigh',hip,knee],['shank',knee,end]]){P[o+n].position.copy(a);P[o+n].quaternion.setFromUnitVectors(DOWN,b.clone().sub(a).normalize())}P['foot'+n].position.copy(end);P['foot'+n].rotation.set(0,n?yaw:-yaw,pitch,'YZX');P['foot'+n].scale.setScalar(1.55)};
  const H1=v(-.04,.80,-.095),H2=v(-.035,.80,.10),stand=(low=0)=>{leg('001',H1,v(-.03,.065+low,-.10),0,.3);leg('',H2,v(.03,.065+low,.125),0,.35);m.position.y=-.045-low};
  const stride=a=>{const f=(n,h,z,b)=>{const s=Math.sin(b),c=Math.cos(b);leg(n,h,v(-.03+.24*s,.065+Math.max(0,c)*.13,z),c>0?-.35*c:.28*Math.max(0,s)-.30*Math.max(0,-s),.1)};f('001',H1,-.10,a);f('',H2,.11,a+Math.PI);m.position.y=-.045+.022*Math.abs(Math.cos(a))-.02};
  const fly=k=>{leg('001',H1,v(-.20,.16+.06*k,-.10),-1.0,.2);leg('',H2,v(-.06,.10+.10*k,.11),-.9,.2);m.position.y=-.045};
  function shoot(N,ppu,rot,tilt,lean=0,cx=0,CY=.98){const rt=new THREE.WebGLRenderTarget(N,N),c=new THREE.OrthographicCamera(-N/2/ppu,N/2/ppu,N/2/ppu,-N/2/ppu,.1,20),buf=new Uint8Array(N*N*4),cy=CY;g.rotation.set(0,rot,0);m.rotation.z=lean;neck.rotation.z=tilt;c.position.set(cx,cy+1.0,8);c.lookAt(cx,cy,0);set.updateMatrixWorld(true);c.updateMatrixWorld();
    renderer.setRenderTarget(rt);renderer.setClearColor(0,0);renderer.clear();renderer.render(set,c);renderer.readRenderTargetPixels(rt,0,0,N,N,buf);renderer.setRenderTarget(null);rt.dispose();
    const k=document.createElement('canvas');k.width=k.height=N;const x=k.getContext('2d'),im=x.createImageData(N,N),on=(i,j)=>i>=0&&j>=0&&i<N&&j<N&&buf[((N-1-j)*N+i)*4+3]>127;
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const p=(j*N+i)*4,q=((N-1-j)*N+i)*4;if(on(i,j)){for(let n=0;n<3;n++)im.data[p+n]=Math.min(255,Math.round(255*Math.pow(buf[q+n]/255,1/2.2)/18)*18);im.data[p+3]=255}else if(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1))im.data.set([35,21,46,255],p)}x.putImageData(im,0,0);
    const s=o=>{const q=o.project(c);return[Math.round((q.x*.5+.5)*N),Math.round((.5-q.y*.5)*N)]},tip=s(hold.getWorldPosition(v())),foot=s(v(0,.02,0));return{c:k,N,tip,foot,neck:s(neck.getWorldPosition(v())),back:Math.sin(rot)>.25}}
  const N=184,U=78,SIDE=-.30,BACK=.92,one=(r,t,l)=>shoot(N,U,r,t,l),f={};
  if(ending){   // for the last scene: the sunset behind him, cap off, sunglasses on, a walk into the light, and a nap
    const sun=new THREE.DirectionalLight(0xff8a3c,3.4);sun.position.set(1.5,3.2,-5);set.add(sun);const w=wearing(),hats=()=>['capcrown','capband','capbadge'].map(n=>P[n]).concat(d.on.hat?.o||[]),cap=v=>hats().forEach(o=>{if(o)o.visible=v&&(!o.name.startsWith('cap')||!d.on.hat?.o)}),dress=o=>{dresser.wear({...w,...o});for(const q of['hat','extra'])if(d.on[q]?.o&&(q==='hat'||['shades','monocle'].includes(dresser.now.extra)))inner.add(d.on[q].o)};
    stand();dress({});cap(true);f.watch=[.80,.45,.10,-.22].map(r=>one(r,.04));f.stare=[one(-.22,0),one(-.22,.10),one(-.22,-.06)];f.face=[.55,.10,-.35,-.75,-1.10].map(r=>shoot(300,205,r,0,0,.10,1.38)).concat(shoot(300,205,-1.10,-.13,0,.10,1.38));
    cap(false);f.bare=[one(-.22,0),one(-.22,.12)];
    {const vis=[];d.base.traverse(o=>{if(o.isMesh){vis.push([o,o.visible])}});const keep=new Set();cap(true);hats().forEach(h=>h?.traverse(o=>keep.add(o)));vis.forEach(([o])=>{if(!keep.has(o))o.visible=false});const a=one(0,0).c,x=a.getContext('2d'),q=x.getImageData(0,0,N,N).data;let b=[N,N,0,0];for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(q[(j*N+i)*4+3]){b=[Math.min(b[0],i),Math.min(b[1],j),Math.max(b[2],i),Math.max(b[3],j)]}const c=document.createElement('canvas');c.width=b[2]-b[0]+1;c.height=b[3]-b[1]+1;c.getContext('2d').drawImage(a,-b[0],-b[1]);f.cap=c;vis.forEach(([o,v])=>o.visible=v)}
    dress({extra:'shades'});cap(false);f.cool=[one(-.22,0),one(-.75,.04),one(-.22,.12)];
    {const vis=[],keep=new Set();d.on.extra.o.traverse(o=>keep.add(o));d.doll.traverse(o=>{if(o.isMesh){vis.push([o,o.visible]);if(!keep.has(o))o.visible=false}});const a=one(-.22,0),q=a.c.getContext('2d').getImageData(0,0,N,N).data;let b=[N,N,0,0];for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(q[(j*N+i)*4+3])b=[Math.min(b[0],i),Math.min(b[1],j),Math.max(b[2],i),Math.max(b[3],j)];const c=document.createElement('canvas');c.width=b[2]-b[0]+1;c.height=b[3]-b[1]+1;c.getContext('2d').drawImage(a.c,-b[0],-b[1]);f.specs={c,at:[(b[0]+b[2]+1)/2-f.cool[0].foot[0],(b[1]+b[3]+1)/2-f.cool[0].foot[1]]};vis.forEach(([o,v])=>o.visible=v)}
    f.go=Array.from({length:8},(_,i)=>{stride(i/8*TAU);return one(-.30,.03)});
    // Stork's suitcase, built in 3D so that it hangs from his wing and turns with him
    const std=c=>new THREE.MeshStandardMaterial({color:c,roughness:.7}),bag=new THREE.Group(),bx=(c,w,h,d,x,y,z)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),std(c));q.position.set(x,y,z);bag.add(q)};
    bx('#2f7a5c',.50,.35,.17,0,-.255,0);for(const k of[-.145,.145]){bx('#7a4a26',.05,.36,.18,k,-.255,0);bx('#7a4a26',.025,.07,.03,k*.55,-.05,0)}bx('#7a4a26',.185,.028,.034,0,-.012,0);for(const a of[-1,1])for(const b of[0,1])bx('#d8a030',.05,.05,.18,a*.23,-.105-.30*b,0);bx('#ffd24a',.12,.09,.01,.01,-.21,.09);bx('#ff8fb0',.08,.07,.01,-.08,-.345,.09);
    const hand=new THREE.Object3D();{let low=null,a=v();P.cuffs.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position,q=o.geometry.morphAttributes.position?.[0],rel=o.geometry.morphTargetsRelative;const pts=[];for(let i=0;i<p.count;i++){a.fromBufferAttribute(p,i);if(q){const b=v().fromBufferAttribute(q,i);rel?a.add(b):a.copy(b)}if(a.z>.05)pts.push(a.clone())}const c=pts.reduce((s,p)=>s.add(p),v()).multiplyScalar(1/pts.length);low=c});hand.position.copy(low);hand.position.y-=.115;hand.position.z+=.03;f.at=low.toArray()}
    d.base.add(hand);const hs=o=>{const w=v();hand.getWorldPosition(w);return w};
    const shot=(low,lean,tilt,has)=>{stand(low);bag.visible=has;hand.add(bag);const q=one(-.30,tilt,lean);return q};
    f.grab=[shot(.10,-.16,-.16,false),shot(.10,-.16,-.16,true),shot(0,0,0,true)];
    f.away=[78,68,58,49].map(u=>Array.from({length:8},(_,i)=>{stride(i/8*TAU);return shoot(Math.round(2.36*u/2)*2,u,1.02,.04)}));stand();f.gone=[shoot(116,49,1.02,.12)];
    // the suitcase alone, standing on the floor, seen from the same side
    {stand(.10);m.rotation.z=-.16;g.rotation.set(0,-.30,0);set.updateMatrixWorld(true);const h=hs();d.base.visible=false;g.add(bag);bag.position.copy(g.worldToLocal(h.clone()));bag.visible=true;const q=one(-.30,0,0);f.case=q;bag.position.set(0,0,0);bag.removeFromParent();hand.removeFromParent();d.base.visible=true}
    // his own head for the hammock, leaning back: straw hat, sunglasses, eyes shut behind them
    dress({hat:'straw',extra:'shades'});{const kids=d.base.children.map(o=>[o,o.visible]);kids.forEach(([o])=>o.visible=o===neck);f.nap=[0,.025].map(q=>{const a=shoot(142,71,-.10,0,.74+q,-.95,1.05);a.c.getContext('2d').clearRect(0,a.neck[1]+7,a.N,a.N);return a});kids.forEach(([o,k])=>o.visible=k)}
    set.remove(sun);dress({});cap(true);dresser.wear(w);m.rotation.z=0;neck.rotation.z=0;return f}
  f.walk=Array.from({length:8},(_,i)=>{stride(i/8*TAU);return one(SIDE,.03)});
  stand();f.stand=[one(SIDE,0)];f.turn=[.05,.40,.70].map(r=>one(r,0));f.look=[0,.10,.20,.30].map(t=>one(BACK,t));
  stand(.16);f.crouch=[one(BACK,.24,.10)];stand(.07);f.dip=[one(BACK,.28,.05)];
  fly(0);f.leap=[one(BACK,.36,.06)];fly(1);f.leap.push(one(BACK,.36,.02));fly(.4);f.fall=[one(BACK,.20,.0)];
  stand();f.round=[.60,.20,-.25,-.62,-.95].map(r=>one(r,.05));stand(.05);f.nod=[one(-.95,-.08)];
  stand();f.big=[shoot(264,117,BACK+.25,.30)];
  m.rotation.z=0;neck.rotation.z=0;return f}

// ---------- the wall ----------
const COLS=[0,1,1,0,0,1],ROWS=[0,0,1,1,2,2];
const WIDE={k:2/3,x:139,y:48,w:162,h:176,mw:66,mh:46},NEAR={k:1,x:98,y:88,w:243,h:264,mw:99,mh:69};
const place=(B,i)=>{const gx=(B.w-2*B.mw)/3,gy=(B.h-3*B.mh)/4;return[Math.round(B.x+gx+COLS[i]*(B.mw+gx)),Math.round(B.y+gy+ROWS[i]*(B.mh+gy))]};
const STAR=['....k....','...kyk...','...kyk...','kkkkykkkk','kyyyyyyyk','.kyyyyyk.','..kyyyk..','.kyykyyk.','.kkk.kkk.'];
const loadImg=src=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=src});
let wall,near;export const wallArt=async()=>{[wall,near]=await Promise.all([wall||loadImg('world/mapwall.png'),near||loadImg('world/mapwall-near.png')])};
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// trails: [{id, paper, path(u) -> [x,y], home:[x,y]}] in order. goal is the index of the next one; done lists the ones delivered
// post: {pinned:[{row,i,img}], fresh:[{row,i,img}], read()} are the postcards. Fresh ones flutter down first; he catches them, read() shows them, then they go up on the line.
// only: just the post, no map
export function makeWall({film,trails,goal,done,fx={},post=null,only=false}){
  let t=0,ended,over=false;const finished=new Promise(r=>ended=r),said={},once=(k,f)=>{if(!said[k]){said[k]=1;f?.()}},rot=trails.map((_,i)=>((i*37)%5-2)*.5|0);
  // each map, full size and two thirds size, with its trail inked in: orange once it has been ridden
  const sheet=(T,i,k)=>{const c=canvas(k===1?99:66,k===1?69:46),x=c.getContext('2d'),full=canvas(99,69),q=full.getContext('2d');q.drawImage(T.paper,0,0);for(let u=0;u<=1;u+=1/44){const[a,b]=T.path(u);q.fillStyle=done.includes(i)?'#e8662c':'#7a4a28';q.fillRect(a+1|0,b+1|0,2,2)}
    if(k===1)x.drawImage(full,0,0);else{x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(full,0,0,99,69,0,0,66,46);const im=x.getImageData(0,0,66,46),d=im.data;for(let p=0;p<d.length;p+=4){for(let n=0;n<3;n++)d[p+n]=Math.min(255,Math.round((128+(d[p+n]-128)*1.18)/14)*14);d[p+3]=d[p+3]>120?255:0}x.putImageData(im,0,0)}
    if(done.includes(i)){const X=k===1?84:54,Y=k===1?54:35;STAR.forEach((r,j)=>[...r].forEach((o,n)=>{if(o!=='.'){x.fillStyle=o==='k'?'#23152e':j<4?'#ffe27a':'#ffc02e';x.fillRect(X+n,Y+j,1,1)}}))}return c};
  const small=trails.map((T,i)=>sheet(T,i,.5)),large=trails.map((T,i)=>sheet(T,i,1));
  const at=(B,i,[a,b])=>{const[X,Y]=place(B,i);return[X+(a+1)*B.k,Y+(b+1)*B.k]};
  // the string that ties one house to the next mailbox, sagging a little
  const string=(B,i)=>{const a=at(B,i,trails[i].path(1)),b=at(B,i+1,trails[i+1].path(0)),n=Math.max(8,Math.hypot(b[0]-a[0],b[1]-a[1])|0);return Array.from({length:n+1},(_,j)=>{const u=j/n;return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+Math.sin(u*Math.PI)*9*B.k]})};
  // a board, drawn once: back wall, maps, string and pins. The next map is left off, because it moves
  function board(B,img,sheets){const c=canvas(440,440),x=c.getContext('2d');x.drawImage(img,0,0);
    sheets.forEach((s,i)=>{const[X,Y]=place(B,i);if(i===goal){x.fillStyle='#5a321866';x.fillRect(X+1,Y+1,B.mw-2,B.mh-3);return}x.fillStyle='#3a1c1088';x.fillRect(X+2,Y+3,B.mw-1,B.mh-3);x.drawImage(s,X,Y);if(i>goal&&!done.includes(i)){x.fillStyle='#1a102844';x.fillRect(X,Y,B.mw,B.mh-(B.k===1?3:2))}});return c}
  const bg=[board(WIDE,wall,small),board(NEAR,near,large)],strings=[WIDE,NEAR].map(B=>trails.slice(1).map((_,i)=>string(B,i)));
  const pin=(x,X,Y,k)=>{X|=0;Y|=0;x.fillStyle='#23152e';x.fillRect(X-1,Y-2,4,4);x.fillStyle='#e23b2e';x.fillRect(X,Y-1,2,2);if(k===1){x.fillStyle='#23152e';x.fillRect(X-2,Y-2,5,5);x.fillStyle='#e23b2e';x.fillRect(X-1,Y-1,3,3);x.fillStyle='#ff9a86';x.fillRect(X-1,Y-1,1,1)}};
  function trim(x,n,skip){const B=n?NEAR:WIDE;strings[n].forEach((s,i)=>{if(skip&&(i===goal||i+1===goal))return;for(const[a,b]of s){x.fillStyle='#4a1a1a66';x.fillRect(a|0,(b|0)+2,1,1);x.fillStyle='#e2473a';x.fillRect(a|0,b|0,1,1);if(n){x.fillStyle='#a82c28';x.fillRect(a|0,(b|0)+1,1,1)}}});
    trails.forEach((_,i)=>{if(skip&&i===goal)return;const[X,Y]=place(B,i);pin(x,X+B.mw/2,Y+3*B.k,B.k)})}
  // light: rings of flat colour added on top, so it looks painted
  function halo(x,X,Y,r,k,col=[255,176,70]){x.save();x.globalCompositeOperation='lighter';for(const[q,a]of[[1,.10],[.70,.14],[.44,.20],[.24,.26]]){x.fillStyle=`rgba(${col},${a*k})`;const R=r*q;for(let j=-R|0;j<=R;j++){const m=Math.sqrt(Math.max(0,R*R-j*j))|0;x.fillRect((X|0)-m,(Y|0)+j,m*2+1,1)}}x.restore()}
  function rays(x,X,Y,r,k,T){x.save();x.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const a=i/8*TAU+T*.16,l=r*(.72+.28*Math.sin(T*2.2+i*2.4));for(let q=r*.30;q<l;q++){const w=1+(l-q)/l*2.2|0;x.fillStyle=`rgba(255,206,110,${.30*k*(1-q/l)})`;x.fillRect(X+Math.cos(a)*q-w/2|0,Y+Math.sin(a)*q-w/2|0,w,w)}}x.restore()}
  const spark=(x,X,Y,s,c='#fff6cc')=>{x.fillStyle=c;X|=0;Y|=0;x.fillRect(X,Y,1,1);if(s>0){x.fillRect(X-s,Y,s*2+1,1);x.fillRect(X,Y-s,1,s*2+1)}};
  // the lit house: an amber pool painted over the map (so it shows on snow too), light added on top, then the house itself, crisp and bright
  const lamp=(()=>{const[hx,hy]=trails[goal].home,W=19,c=canvas(W,W),x=c.getContext('2d');x.drawImage(large[goal],hx+1-9,hy+1-9,W,W,0,0,W,W);const im=x.getImageData(0,0,W,W),d=im.data,n=[...d.slice(0,3)],m=(W-1)*4,o=[...d.slice(m,m+3)],far=(p,q)=>Math.abs(d[p]-q[0])+Math.abs(d[p+1]-q[1])+Math.abs(d[p+2]-q[2]);
    for(let p=0;p<d.length;p+=4){const i=p/4%W-9,j=(p/4/W|0)-9;if(i<-7||i>7||j<-7||j>7||far(p,n)<70||far(p,o)<70)d[p+3]=0;else{d[p]=Math.min(255,d[p]*1.12+22);d[p+1]=Math.min(255,d[p+1]*1.06+10)}}x.putImageData(im,0,0);return c})();
  function glow(x,X,Y,k,B,T,bare){const p=.88+.12*Math.sin(T*3.2),r=(B.k===1?40:30)*p;for(const[q,a]of[[1,.16],[.74,.22],[.50,.34],[.30,.5]]){x.fillStyle=`rgba(255,168,50,${a*k})`;const R=r*q;for(let j=-R|0;j<=R;j++){const m=Math.sqrt(Math.max(0,R*R-j*j))|0;x.fillRect((X|0)-m,(Y|0)+j,m*2+1,1)}}
    rays(x,X,Y,r*1.6,k,T);halo(x,X,Y,r*1.25,k*.45);if(!bare)x.drawImage(lamp,Math.round(X)-9,Math.round(Y)-9);for(let i=0;i<7;i++){const u=(T*.42+i/7)%1,a=i*2.4+T*.3,q=r*(.35+.75*u);x.globalAlpha=clamp(k*(1-u));spark(x,X+Math.cos(a)*q,Y+Math.sin(a)*q-u*10,u<.45?1:0)}x.globalAlpha=1}
  const bits=[],feather=(X,Y,n)=>{for(let i=0;i<n;i++)bits.push({x:X+(Math.random()-.5)*40,y:Y+(Math.random()-.5)*60,vx:(Math.random()-.5)*70,vy:-20-Math.random()*50,p:Math.random()*6,t:0,k:0})};
  // ---------- the running order, in seconds
  const G=goal,[gx,gy]=place(WIDE,G),sheetX=gx+33,FLOOR=356,HX=sheetX,LANDX=186,MARK=Math.round(clamp(HX-58,166,214)),A={walk:1.75,look:2.55,near:3.15,back:6.75};
  const from=G?G-1:G,run=[];if(G)run.push(...strings[1][G-1].map(p=>[...p]));const nS=run.length;for(let u=0;u<=1;u+=1/110)run.push(at(NEAR,G,trails[G].path(u)));
  const home=trails[G].home,S={crouch:A.back+.45,up:A.back+.80,hang:A.back+1.22,off:A.back+1.72,land:A.back+2.12,turn:A.back+2.42,face:A.back+2.80,go:A.back+4.75,end:A.back+6.95};
  const DIM=[[S.face+.95,.34],[S.face+1.30,.60],[S.face+1.65,.80]];
  const grab=film.leap[1],apex=[HX-grab.tip[0]+grab.foot[0],gy+44-grab.tip[1]+grab.foot[1]];
  let camY=null;
  // the postcards hang on two strings under the maps: the Stork's on the top one, the families' below
  const mini=(img)=>{const c=canvas(24,17),x=c.getContext('2d');x.fillStyle='#23152e';x.fillRect(0,0,24,17);x.fillStyle='#fffaf0';x.fillRect(1,1,22,15);if(img){x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(img,2,2,20,13)}return c},nail=p=>[220-81+p.i*27,p.row?263:241],hung=(post?.pinned||[]).map(p=>[mini(p.img),...nail(p)]),fresh=(post?.fresh||[]).map(p=>({c:mini(p.img),to:nail(p)}));
  let m=fresh.length?0:-1,back=-1;   // m: how long the post has been going on; back: how long since it was read
  function line(x){if(!hung.length&&!fresh.length)return;for(const y of[240,262]){if(y===262&&!hung.some(h=>h[2]>250)&&!fresh.some(f=>f.to[1]>250))continue;x.fillStyle='#e8d8b4';for(let i=0;i<=172;i++)x.fillRect(134+i,y+Math.round(Math.sin(i/172*Math.PI)*2),1,1)}for(const[c,X,Y]of hung){x.fillStyle='#23152e66';x.fillRect(X+1,Y+2,24,17);x.drawImage(c,X,Y);x.fillStyle='#e23b2e';x.fillRect(X+11,Y-1,2,3)}}
  // the catch: returns his picture while the post is being dealt with
  function catching(dt){m+=dt;if(back>=0)back+=dt;const X=MARK,f=m<1.15?film.stand[0]:back>.55+fresh.length*.16?film.stand[0]:film.round[Math.min(4,1+((m-1.15)/.07|0))];
    if(m>.05)once('post',fx.post);if(m>1.12)once('caught',fx.pop);if(m>1.95)once('read',()=>post.read().then(()=>{back=0}));
    if(back>.75+fresh.length*.16){m=-1;fresh.forEach(q=>hung.push([q.c,...q.to]));if(only)t=S.end-.45}
    return{f,x:X,y:FLOOR+(m>1.15&&m<1.30?-3:0),post:1}}
  function cardsOut(x,tip){fresh.forEach((q,i)=>{let X,Y;if(back<0){const u=clamp((m-i*.07)/1.1),e=1-(1-u)*(1-u);X=tip[0]-12+(1-e)*(Math.sin(u*9)*46-20)+i*3;Y=mix(-40,tip[1]-4+i*2,e)}else{const u=clamp((back-.05-i*.16)/.5),e=ease(u);if(u>=1)once('pin'+i,fx.pin);X=mix(tip[0]-12,q.to[0],e);Y=mix(tip[1]-4,q.to[1],e)-Math.sin(u*Math.PI)*30}x.drawImage(q.c,Math.round(X),Math.round(Y))})}
  function bird(){ // which picture, where his feet are, and whether the map is in his bill
    const pick=(a,u)=>a[Math.min(a.length-1,Math.max(0,u*a.length|0))];
    if(t<A.walk){const u=t/A.walk;return{f:film.walk[(t*11|0)%8],x:mix(view.l-60,MARK,u),y:FLOOR}}
    if(t<A.walk+.36)return{f:pick([film.stand[0],...film.turn],(t-A.walk)/.36),x:MARK,y:FLOOR};
    if(t<S.crouch)return{f:pick(film.look,part(t,A.walk+.4,A.look)),x:MARK,y:FLOOR};
    if(t<S.up){const u=part(t,S.crouch,S.up);return{f:u<.25||u>.92?film.dip[0]:film.crouch[0],x:MARK+(u>.3&&u<.9?((t*30|0)%2):0),y:FLOOR}}
    if(t<S.hang){const u=part(t,S.up,S.hang),e=1-(1-u)**2.4;return{f:film.leap[u<.5?0:1],x:mix(MARK,apex[0],ease(u)),y:mix(FLOOR,apex[1],e)}}
    if(t<S.off)return{f:film.leap[(t*14|0)%2],x:apex[0]+Math.round(Math.sin((t-S.hang)*34)*2),y:apex[1]+Math.round(Math.sin((t-S.hang)*17)*2)};
    if(t<S.land){const u=part(t,S.off,S.land);return{f:film.fall[0],x:mix(apex[0],LANDX,u),y:mix(apex[1],FLOOR,u*u),map:u}}
    const X=LANDX;if(t<S.land+.22)return{f:t<S.land+.13?film.crouch[0]:film.dip[0],x:X,y:FLOOR,map:1};
    if(t<S.face)return{f:pick(film.round,part(t,S.turn,S.face)),x:X,y:FLOOR,map:1};
    if(t<S.go){const u=t-S.face;return{f:(u>.22&&u<.36)||(u>.5&&u<.64)?film.nod[0]:film.round[4],x:X,y:FLOOR,map:1}}
    const u=t-S.go;return{f:u<.12?film.round[2]:film.walk[(u*11|0)%8],x:X+Math.max(0,u-.1)*92,y:FLOOR,map:1}}
  let view={l:0};
  function draw(x,w,h,dt){const busy=m>=0&&t>=A.walk;if(!busy)t+=dt;if(m>=0&&t>A.walk)t=A.walk;x.globalAlpha=1;x.fillStyle='#0a0508';x.fillRect(0,0,w,h);
    if(t>S.end&&!over){over=true;ended()}
    if(!only&&t>A.near&&t<A.back)return close(x,w,h);
    view.l=(440-w)/2;const b=busy?catching(dt):only&&t>A.walk?{f:film.stand[0],x:MARK,y:FLOOR}:bird();
    // the camera: all of it on a phone; on a short screen it looks up at the board, then follows him
    const low=clamp(FLOOR+34-h,0,440-h),high=clamp(gy+23-h*.42,0,440-h);let want=only?low:t<A.look?mix(low,high,ease(part(t,A.walk+.2,A.look))):t<A.back?high:clamp(b.y+30-h,Math.min(0,440-h),440-h);if(t>S.hang&&t<S.off)want=Math.min(want,high);if(h>=440)want=(440-h)/2;
    if(camY===null||(t>=A.back&&!said.cut)){camY=t>=A.back?mix(low,high,.35):want;if(h>=440)camY=want}if(t>=A.back)once('cut');camY+=(want-camY)*Math.min(1,dt*(t<A.back?20:9));
    const ox=Math.round((w-440)/2),oy=Math.round(-camY);x.save();x.translate(ox,oy);x.drawImage(bg[0],0,0);line(x);
    const taken=t>=S.off,[hx,hy]=[gx+(home[0]+1)*2/3,gy+(home[1]+1)*2/3];
    if(only)x.drawImage(small[G],gx,gy);else if(!taken){const j=t>S.hang?Math.round(Math.sin(t*44)*1.5):0;x.fillStyle='#3a1c1088';x.fillRect(gx+2,gy+3,65,43);x.drawImage(small[G],gx+j,gy+(t>S.hang?1:0))}
    trim(x,0,t>=S.hang+.30);{const d=only||t>S.land?.10:.30;x.fillStyle=`rgba(24,10,34,${d})`;x.fillRect(-ox,-oy,w,h)}const lit0=m>=0?0:fresh.length?.95*part(t,A.walk+.1,A.walk+.6):.95;if(!taken&&!only&&lit0>0){glow(x,hx,hy,lit0,WIDE,t)}
    // footsteps, the leap, the pins, the landing
    if(t<A.walk)once('w'+(t*2.75|0),fx.step);if(!only){if(t>S.go)once('g'+((t-S.go)*2.75|0),fx.step);if(t>A.walk+.45)once('hm',fx.hm);if(t>S.up)once('up',()=>{fx.leap?.();feather(MARK,FLOOR-80,5)});if(t>S.hang)once('hang',()=>{fx.tug?.();feather(b.x,b.y-90,6)});if(t>S.hang+.3)once('pop',()=>{fx.pop?.();for(const s of[-1,1,0])bits.push({x:sheetX,y:gy+3,vx:s*46+8,vy:-60-20*s,t:0,k:1,p:0})});
    if(t>S.off)once('rip',fx.rip);if(t>S.land)once('land',()=>{fx.land?.();for(let i=0;i<9;i++)bits.push({x:b.x+(i-4)*9,y:FLOOR,vx:(i-4)*13,vy:-8-Math.random()*14,t:0,k:2,p:0})});if(t>S.face)once('ta',fx.proud)}
    // shadow, then him, with the map in front or behind
    const hi=clamp((FLOOR-b.y)/130);x.fillStyle=`rgba(40,16,14,${.42-.22*hi})`;for(let j=-6;j<=6;j++){const m=Math.sqrt(1-j*j/42)*(33-14*hi)|0;x.fillRect((b.x|0)-m,FLOOR+j,m*2,1)}
    const X=Math.round(b.x-b.f.foot[0]),Y=Math.round(b.y-b.f.foot[1]),tip=[X+b.f.tip[0],Y+b.f.tip[1]];let lit=null;
    const paper=()=>{if(b.map===undefined)return;const s=small[G],u=ease(clamp(b.map*1.5-.35)),ht=Math.max(5,Math.round(46*Math.abs(1-2*u))),sway=Math.round(Math.sin(t*7)*(t>S.go?2:1)*(b.map===1?1:0)),top=u<.5?tip[1]-ht+2:tip[1]-3,l=tip[0]-33;
      for(let j=0;j<ht;j++)x.drawImage(s,0,j*46/ht|0,66,1,l+Math.round(sway*j/ht),top+j,66,1);lit=[l+(home[0]+1)*2/3+sway*.5,top+(home[1]+1)*2/3*ht/46]};
    if(b.f.back){paper();if(lit)glow(x,lit[0],lit[1],.7*part(b.map,.6,1),WIDE,t,b.map<1)}x.drawImage(b.f.c,X,Y);if(!b.f.back)paper();if(b.post&&m>=0)cardsOut(x,tip);
    for(let i=bits.length;i--;){const q=bits[i];q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.k===1){q.vy+=300*dt;if(q.y>FLOOR-14&&q.vy>0){q.y=FLOOR-14;q.vy*=-.35;q.vx*=.5}pin(x,q.x,q.y,.5)}else if(q.k===2){const r=3-q.t*4|0;if(r>0){x.fillStyle='#e8cfa4';x.fillRect(q.x-r|0,q.y-r|0,r*2,r*2)}}else{q.vy+=(26-q.vy)*dt*2;q.vx*=1-dt;const s=Math.sin(q.t*5+q.p)*5;const X=q.x+s|0,Y=q.y|0,f=Math.cos(q.t*5+q.p)>0?1:-1;x.globalAlpha=clamp((2.1-q.t)*3);for(const[c,g]of[['#23152e',1],['#fffaf0',0]]){x.fillStyle=c;for(const[i,j,n]of[[0,0,2],[2*f,-1,2],[4*f,-2,1]])x.fillRect(X+i-g,Y+j-g,n+g*2,1+g*2)}x.globalAlpha=1}if(q.t>(q.k===2?.7:2.1))bits.splice(i,1)}
    // lights out, one bank at a time; only the little house on the map stays lit
    let d=0;for(const[s,v]of DIM)if(!only&&t>s){once('d'+s,fx.clunk);d=v}if(only)d=part(t,S.end-.45,S.end);else if(t>S.go+.9)d=mix(.80,1,part(t,S.go+.9,S.end-.2));if(d){x.fillStyle=`rgba(9,6,20,${d})`;x.fillRect(-ox,-oy,w,h)}
    if(lit&&!b.f.back)glow(x,lit[0],lit[1],.85+.25*part(t,DIM[0][0],DIM[2][0]),WIDE,t,b.map<1);x.restore();
    if(t<.5){x.fillStyle=`rgba(10,5,8,${1-t/.5})`;x.fillRect(0,0,w,h)}}
  function close(x,w,h){const u=t-A.near,len=A.back-A.near,go=ease(part(u,.25,1.55)),c=B=>{const[X,Y]=place(NEAR,B);return[X+49,Y+34]},a=c(from),b=c(G),z=G?go:1;
    once('zoom',fx.zoom);const px=mix(a[0],b[0],z),py=mix(a[1],b[1],z)+(G?0:(1-go)*-14),lim=(v,s,n)=>s>=n?(n-s)/2:clamp(v,0,n-s),tight=w>=243?220:mix(220,px,.55),ox=-Math.round(lim(tight-w/2,w,440)),oy=-Math.round(lim(mix(220,py,h<300?1:.45)-h*(h<300?.42:.46),h,440));
    x.save();x.translate(ox,oy);x.drawImage(bg[1],0,0);const[X,Y]=place(NEAR,G);x.fillStyle='#3a1c1088';x.fillRect(X+2,Y+3,98,66);x.drawImage(large[G],X,Y);trim(x,1);
    x.fillStyle=`rgba(24,10,34,${.12+.34*part(u,1.7,2.2)})`;x.fillRect(-ox,-oy,w,h);
    // a light runs down the string and along the trail to the house
    const r=part(u,.30,2.05),n=ease(r)*(run.length-1)|0;for(let i=nS;i<=n;i++){const p=run[i];x.fillStyle='#ffb52e';x.fillRect(p[0]|0,p[1]|0,2,2)}if(u>.3)once('run',fx.run);
    const hx=X+home[0]+1,hy=Y+home[1]+1,k=part(u,1.95,2.25);glow(x,hx,hy,.30+.80*k,NEAR,t);if(r>0&&r<1){const p=run[n];halo(x,p[0],p[1],13,1.1);spark(x,p[0],p[1],3,'#fffbe0')}
    if(k>0){once('home',fx.home);const q=u-1.95;if(q<.9)for(let i=0;i<14;i++){const g=i/14*TAU,R=8+q*62*(i%2?1:.7);x.globalAlpha=1-q/.9;spark(x,hx+Math.cos(g)*R,hy+Math.sin(g)*R,q<.4?2:1,i%2?'#fff6cc':'#ffc94d')}x.globalAlpha=1}x.restore();
    // the back of his head, looking up
    const f=film.big[0],right=COLS[G]===1,X0=Math.round(w*(right?.30:.62)-f.N/2+(w>243?(right?-50:50):0)),up=h<300?64:112,bob=Math.round(Math.sin(t*2)*1.4);x.drawImage(f.c,X0,h-up+bob-(1-ease(part(u,0,.3)))*-30-22);}
  return{draw,done:finished,post:()=>m,skip(){t=S.end+1},time:()=>t,to(v){t=v},times:{A,S}}}
