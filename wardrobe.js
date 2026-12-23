// The Pelican page: he stands in the mail shed next to his bike. Tap either one to see what it can wear and what that costs in fish.
import * as THREE from 'three';
import {SHOP,BIKE,BABY,item} from './outfits.js';
const CSS=`
#ward{position:fixed;inset:0;z-index:7;pointer-events:none;color:#fdf9ee;font:400 27px/1.1 "Jersey 15",ui-monospace,monospace;letter-spacing:1px}
#ward button,#ward .purse{pointer-events:auto}
#ward .bar{position:absolute;left:14px;right:14px;top:14px;display:flex;justify-content:space-between;align-items:center}
#ward .chip{min-height:46px;padding:0 14px;display:flex;align-items:center;gap:10px;background:#12111ae6;color:#fdf9ee;border-radius:12px;font:400 34px/1 "Jersey 20",monospace;letter-spacing:0;box-shadow:inset 0 0 0 2px #399fe6}
#ward .chip canvas{display:block}
#ward .sheet{position:absolute;left:0;right:0;bottom:0;margin:0 auto;max-width:560px;pointer-events:auto;background:#12111af2;border-radius:20px 20px 0 0;box-shadow:inset 0 2px 0 #399fe6;padding:16px 14px max(14px,env(safe-area-inset-bottom))}
@media(min-width:900px),(min-aspect-ratio:5/4){#ward .sheet{left:auto;right:24px;top:84px;bottom:24px;width:min(430px,46vw);max-width:none;margin:0;border-radius:20px;box-shadow:inset 0 0 0 2px #399fe6;display:flex;flex-direction:column}#ward .shelf{max-height:none!important;flex:1}}
#ward .sheet[hidden]{display:none}
#ward .tag{position:absolute;left:0;top:0;min-width:84px;min-height:104px;padding:4px 6px 8px;display:flex;flex-direction:column;justify-content:flex-start;align-items:flex-start;background:none;color:#fdf9ee;font:400 40px/1 "Jersey 20",monospace;letter-spacing:0;text-shadow:3px 3px 0 #12111a,-2px 0 0 #12111a,0 -2px 0 #12111a,2px 0 0 #12111a,0 2px 0 #12111a}
#ward .tag[hidden]{display:none}#ward .tag b{display:block;font:inherit;margin-left:20px;opacity:.72}#ward .tag.on b{opacity:1}#ward .hand{position:absolute;left:0;top:0;pointer-events:none}#ward .hand[hidden]{display:none}#ward .hand canvas{display:block;animation:wpoint .8s steps(3) infinite alternate}
@keyframes wpoint{to{transform:translate(-7px,-4px)}}
#ward .ask{text-align:center;padding:4px 6px 2px}
#ward .ask p{margin:0 0 12px;text-wrap:balance}
#ward .ask p b{display:block;font:400 34px/1.1 "Jersey 20",monospace;letter-spacing:0;margin-bottom:4px}
#ward .two{display:flex;gap:14px;padding:4px}
#ward .big{flex:1;min-height:56px;padding:0 10px;background:#399fe6;color:#15131c;border-radius:12px;font:400 34px/1 "Jersey 20",monospace;letter-spacing:0;box-shadow:inset 0 0 0 2px #86caf8}
#ward .big.no{background:#a4d2f0;box-shadow:inset 0 0 0 2px #cfeafb}
#ward .tabs{display:flex;gap:8px;padding:0 4px 12px}
#ward .tabs button{flex:1;min-height:46px;background:#2a2840;color:#cfcbe0;border-radius:10px;font:400 34px/1 "Jersey 20",monospace;letter-spacing:0;}
#ward .tabs button[aria-pressed=true]{background:#a4d2f0;color:#15131c}
#ward .shelf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:4px;max-height:min(300px,36vh);overflow-y:auto;align-content:start;touch-action:pan-y}
#ward .it{display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 2px 8px;background:#a4d2f0;color:#15131c;border-radius:12px;font-size:27px;line-height:.9;letter-spacing:0;min-height:142px}
#ward .it.on{background:#dff2ff;box-shadow:0 0 0 4px #399fe6}
#ward .it .nm{font-size:25px;letter-spacing:-.4px;flex:1;display:flex;align-items:center;text-align:center;line-height:.82}
#ward .it canvas{display:block;image-rendering:pixelated}
#ward .it .pr{display:flex;align-items:center;gap:6px;color:#1d4a70}#ward .it.poor .pr{opacity:.55}`;
// at ease: his weight on the far leg, the near one crossed in front with its toes on the floor
// k runs from 0, leaning on the saddle, to 1, standing on his own two feet
function relax(P,k=0){const DOWN=new THREE.Vector3(0,-1,0),v=(...a)=>new THREE.Vector3(...a),L=.37,leg=(n,hip,ankle,pole,foot)=>{const d=ankle.clone().sub(hip),l=Math.min(d.length(),L*2-.001);d.normalize();const p=pole.clone().addScaledVector(d,-pole.dot(d)).normalize(),knee=hip.clone().addScaledVector(d,l/2).addScaledVector(p,Math.sqrt(L*L-l*l/4)),end=hip.clone().addScaledVector(d,l);
    for(const[o,a,b]of[['thigh',hip,knee],['shank',knee,end]]){P[o+n].position.copy(a);P[o+n].quaternion.setFromUnitVectors(DOWN,b.clone().sub(a).normalize())}P['foot'+n].position.copy(end);P['foot'+n].rotation.set(...foot,'YZX');P['foot'+n].scale.setScalar(1.55)};
  leg('001',v(-.04,.80,-.095),v(-.055,.065,-.10),v(1,0,0),[0,.30,0]);const m=(a,b)=>a+(b-a)*k,up=.05*Math.sin(Math.PI*k);leg('',v(-.035,.80,.100),v(m(.115,.075),m(.135,.065)+up,m(-.085,.135)),v(1,0,.35),[0,m(.05,-.42),m(-.42,0)]);
  for(const n of['bird','birddark','sleeves','cuffs','buttons'])P[n]?.traverse(o=>{if(o.morphTargetInfluences)o.morphTargetInfluences[0]=k})}
export function makeRoom({chill,renderer,RT,inkM,quad,art3d,dresser,stand,fishPic,purse,owns,buy,wearing,purseTap,wear,name,fx,wing}){
  let tex=null;new THREE.TextureLoader().loadAsync('world/mailroom.png').then(t=>{t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;back.uniforms.map.value=t;tex=t});
  const cam=new THREE.PerspectiveCamera(24,1,.5,60),set=new THREE.Scene(),room=new THREE.Scene();
  set.add(new THREE.HemisphereLight(0xfffaf0,0xb09c88,2.7));const k=new THREE.DirectionalLight(0xffe8c4,2.3);k.position.set(3,6,7);set.add(k);
  const back=new THREE.ShaderMaterial({uniforms:{map:{value:null},off:{value:new THREE.Vector2()}},depthTest:false,depthWrite:false,vertexShader:'void main(){gl_Position=vec4(position.xy*2.,0.,1.);}',fragmentShader:'uniform sampler2D map;uniform vec2 off;void main(){vec2 p=clamp((floor(gl_FragCoord.xy)+off+.5)/440.,.002,.998);gl_FragColor=vec4(texture2D(map,p).rgb,1.);}'});
  const b=new THREE.Mesh(quad,back),ink=new THREE.Mesh(quad,inkM);b.frustumCulled=ink.frustumCulled=false;b.renderOrder=-5;ink.renderOrder=5;room.add(b,ink);
  const shade=()=>{const m=new THREE.Mesh(new THREE.CircleGeometry(1,20).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x3a1d14,transparent:true,opacity:.30,depthTest:false,depthWrite:false}));room.add(m);return m},s1=shade(),s2=shade();
  // two copies of the model: one shows only him, the other only the bike
  const baby=new Set(BABY),bikeParts=new Set(BIKE),mk=(show,pose,from=art3d)=>{const g=new THREE.Group(),m=from.clone(true);m.position.set(0,0,0);const old=[];m.traverse(o=>{if(o.name.startsWith('wear-'))old.push(o)});old.forEach(o=>o.removeFromParent());g.add(m);set.add(g);const d=dresser.add(m,from===chill?{scarf:[-.135,-.05],bow:[-.135,-.05]}:null);d.show=show;const top=d.base.children;for(const o of top)o.visible=show(o.name);dresser.caps(d);pose?.(d.parts);return{g,m,d}};
  const bird=mk(n=>!bikeParts.has(n)&&!baby.has(n)&&n!=='wear-gear'&&!(chill&&n.startsWith('patch')),chill?relax:p=>stand(p,-.10,.10),chill||art3d),bike=mk(n=>bikeParts.has(n)||n==='wear-gear');const LOW=chill?-.045:-.20;bird.m.position.y=LOW;
  bike.d.parts.foot&&['pedal','pedal001'].forEach((n,i)=>{const s=i?1:-1,a=.6;bike.d.parts[n].position.set(-.04+s*.135*Math.sin(a),.29+s*.135*Math.cos(a),-s*.112);bike.d.parts.crank.rotation.z=-a});
  let sink=0,stance=0,posed=0,el=null,focus=null,tab=0,view=null,done=null,clock=0,hop=9,turn={bird:0,bike:0},want={x:0,y:.9,w:2.5,h:2.1};const cur={...want,ox:0,oy:0,snap:true};
  const SHOT={hat:[.23,1.80,.27],coat:chill?[0,1.0,.36]:[-.03,1.08,.37],extra:chill?[.16,1.50,.36]:[.20,1.52,.36],paint:[0,.52,.94],wheels:[.54,.34,.39],gear:[0,.7,1.0],bell:[.235,1.02,.16],flag:[-.88,1.2,.42],ribbons:[.17,.93,.34],basket:[.52,.93,.29]};
  // a small picture of one thing, taken from the model itself
  const N=44,trt=new THREE.WebGLRenderTarget(N,N),oc=new THREE.OrthographicCamera(-1,1,1,-1,.1,20),buf=new Uint8Array(N*N*4),cache={};
  function thumb(slot,id){const key=slot+id+(slot==='hat'||slot==='extra'?wearing().coat:slot==='gear'?wearing().paint+wearing().wheels:'');if(cache[key])return cache[key];
    const onBird=SHOP.bird.some(s=>s.slot===slot),d=onBird?bird:bike,o=onBird?bike:bird,save=[d.g.position.clone(),d.g.rotation.y,d.g.scale.y],[x,y,z]=SHOT[id]||SHOT[slot],was=dresser.now;
    dresser.wear({...was,[slot]:id});o.g.visible=false;d.g.position.set(0,0,0);d.g.scale.y=1;d.g.rotation.y=onBird?-.55:-.38;d.g.updateMatrixWorld(true);const c=new THREE.Vector3(x,y+(onBird?LOW:0),0).applyMatrix4(d.g.matrixWorld);
    oc.left=oc.bottom=-z;oc.right=oc.top=z;oc.position.set(c.x,c.y+.7,c.z+8);oc.lookAt(c);oc.updateProjectionMatrix();renderer.setRenderTarget(trt);renderer.setClearColor(0,0);renderer.clear();renderer.render(set,oc);renderer.readRenderTargetPixels(trt,0,0,N,N,buf);renderer.setRenderTarget(null);
    o.g.visible=true;d.g.position.copy(save[0]);d.g.rotation.y=save[1];d.g.scale.y=save[2];dresser.wear(was);
    const cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d'),im=g.createImageData(N,N),on=(i,j)=>i>=0&&j>=0&&i<N&&j<N&&buf[((N-1-j)*N+i)*4+3]>127;
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const p=(j*N+i)*4,q=((N-1-j)*N+i)*4;if(on(i,j)){for(let n=0;n<3;n++)im.data[p+n]=Math.min(255,Math.round(255*Math.pow(buf[q+n]/255,1/2.2)/18)*18);im.data[p+3]=255}else if(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1))im.data.set([35,21,46,255],p)}
    g.putImageData(im,0,0);return cache[key]=cv.toDataURL()}
  const mkb=(t,c)=>{const q=document.createElement('button');q.type='button';q.className=c;q.textContent=t;return q},pic=(slot,id)=>{const i=new Image(88,88);i.src=thumb(slot,id);i.alt='';i.draggable=false;i.style.imageRendering='pixelated';return i};
  const cash=()=>{const p=el.querySelector('.purse');p.replaceChildren(fishPic(),document.createTextNode(purse()));p.setAttribute('aria-label',purse()+' fish')};
  const his=()=>focus==='bird'?name():'the bike';
  function sheet(...kids){const s=el.querySelector('.sheet');s.replaceChildren(...kids);return s}
  function ask(title,text,...buttons){const a=document.createElement('div');a.className='ask';const p=document.createElement('p'),t=document.createElement('b');t.textContent=title;p.append(t,text);const two=document.createElement('div');two.className='two';two.append(...buttons);a.append(p,two);sheet(a);buttons[0]?.focus({preventScroll:true})}
  // nothing in the way at first: just the two of them with their names, and one wing that works like a cursor.
  // It rests on one until the other is pressed; pressing the one it rests on opens the shelves
  const tags={};let over='bird',hand=null,hx=null,hy=0;
  function rest(k,quiet){if(over!==k&&!quiet)fx.tap?.();over=k;for(const n in tags){tags[n].classList.toggle('on',n===k);tags[n].setAttribute('aria-pressed',n===k)}}
  const press=k=>over===k?look(k):rest(k);
  function home(){focus=null;view=null;dresser.wear(wearing());el.querySelector('.back').textContent='Menu';el.querySelector('.sheet').hidden=true;if(!hand?.isConnected){hand=document.createElement('span');hand.className='hand';hand.append(wing());el.append(hand);hx=null}hand.hidden=false;
    for(const[k,t]of[['bird',name()],['bike','Bike']]){if(!tags[k]?.isConnected){const q=mkb('','tag');q.append(document.createElement('b'));q.onclick=()=>press(k);q.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')rest(k)});q.addEventListener('focus',()=>{if(q.matches(':focus-visible'))rest(k)});el.append(q);tags[k]=q}tags[k].firstChild.textContent=t;tags[k].setAttribute('aria-label',t);tags[k].hidden=false}rest(over,true)}
  function pointers(){if(focus||!el)return;const w=innerWidth,h=innerHeight,spot={},put=(k,x,y)=>{const q=tags[k];spot[k]=[Math.max(6,Math.min(w-q.offsetWidth-6,x)),Math.max(66,Math.min(h-q.offsetHeight-10,y))];q.style.transform=`translate(${spot[k].map(Math.round).join('px,')}px)`},at=(o,x,y,z=0)=>{V.set(x,y,z).applyMatrix4(o.g.matrixWorld).project(cam);return[(V.x*.5+.5)*w,(.5-V.y*.5)*h]};
    if(tags.bird){const[x]=at(bird,.12,1.45),[tip]=at(bird,.74,1.25),[,y]=at(bird,0,1.42);put('bird',Math.max(x+30,tip+4),y-54)}if(tags.bike){const[a]=at(bike,.42,.95),[b]=at(bike,-.42,.95),[,y]=at(bike,0,1.02);put('bike',Math.max(a,b)+4,y-50)}
    const p=spot[over];if(p&&hand){const X=p[0]+6,Y=p[1]+44;if(hx==null){hx=X;hy=Y}hx+=(X-hx)*.32;hy+=(Y-hy)*.32;hand.style.transform=`translate(${Math.round(hx)}px,${Math.round(hy)}px)`}}
  function look(f){focus=f;rest(f,true);hand.hidden=true;for(const k in tags)tags[k].hidden=true;el.querySelector('.sheet').hidden=false;tab=0;fx.tap?.();el.querySelector('.back').textContent='Back';shelf()}
  function shelf(){const S=SHOP[focus];view=S[tab].slot;dresser.wear(wearing());const tabs=document.createElement('div'),g=document.createElement('div');tabs.className='tabs';g.className='shelf';
    S.forEach((s,i)=>{const q=mkb(s.name,'');q.setAttribute('aria-pressed',i===tab);q.onclick=()=>{tab=i;fx.tap?.();shelf()};tabs.append(q)});
    const slot=S[tab].slot;for(const[id,nm,cost]of S[tab].items){if(id==='holiday'&&!owns(slot,id))continue;   // a present from Stork, once the story is finished
      const on=wearing()[slot]===id,own=owns(slot,id),q=mkb('','it'+(on?' on':'')+(!own&&cost>purse()?' poor':'')),n=document.createElement('span'),p=document.createElement('span');n.className='nm';n.textContent=nm;p.className='pr';if(on)p.textContent='On';else if(own)p.textContent='Yours';else p.append(fishPic(2),document.createTextNode(cost));q.append(pic(slot,id),n,p);q.onclick=()=>choose(slot,id);g.append(q)}
    sheet(tabs,g)}
  function choose(slot,id){const[,nm,cost]=item(slot,id),own=owns(slot,id);fx.tap?.();view=slot;dresser.wear({...wearing(),[slot]:id});hop=0;
    if(wearing()[slot]===id){const ok=mkb('Good','big');ok.onclick=shelf;return ask(nm,id==='none'?'Nothing extra on right now.':focus==='bird'?`${name()} has this on already.`:'This is on the bike already.',ok)}
    if(own)return offer(slot,id,false);
    const no=mkb('Not now','big no');no.onclick=shelf;
    if(cost>purse()){no.textContent='Okay';return ask(nm,`This costs ${cost} fish. You need ${cost-purse()} more. Go catch some!`,no)}
    const yes=mkb('Buy it','big');yes.onclick=()=>{buy(slot,id,cost);cash();fx.buy?.();offer(slot,id,true)};ask(nm,`This costs ${cost} fish. You have ${purse()}.`,yes,no)}
  function offer(slot,id,fresh){const nm=item(slot,id)[1],yes=mkb('Yes!','big'),no=mkb('Later','big no'),none=id==='none';yes.onclick=()=>{wear(slot,id);dresser.wear(wearing());hop=0;fx.wear?.();shelf()};no.onclick=shelf;
    ask(fresh?"It's yours!":nm,none?'Take the extra off?':focus==='bird'?`Should ${name()} put it on now?`:'Put it on the bike now?',yes,no)}
  const ray=new THREE.Raycaster(),V=new THREE.Vector3(),nearest=x=>{const at=o=>(V.set(0,.8,0).applyMatrix4(o.g.matrixWorld).project(cam).x*.5+.5)*innerWidth;return Math.abs(at(bird)-x)<Math.abs(at(bike)-x)*.8?'bird':'bike'};
  return{
    open(){el=document.createElement('div');el.id='ward';el.setAttribute('role','dialog');el.setAttribute('aria-label','Pelican');el.innerHTML=`<style>${CSS}</style><div class="bar"><button type="button" class="chip back">Menu</button><span class="chip purse"></span></div><div class="sheet"></div>`;document.body.append(el);cur.snap=true;turn={bird:0,bike:0};stance=0;cash();home();
      el.querySelector('.purse').onclick=()=>purseTap?.(()=>{cash();focus?shelf():home()});
      el.querySelector('.back').onclick=()=>{fx.tap?.();if(focus)home();else{dresser.wear(wearing());el.remove();el=null;done()}};return new Promise(r=>done=r)},
    // a tap in the room picks whoever is nearest; a sideways drag turns them round
    tap(x,y){if(!el||focus==='bike')return;if(!focus)return press(nearest(x));
      // while he is being dressed, a tap on the bike behind him goes to its shelves; a tap on him or the room does nothing
      ray.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),cam);if(ray.intersectObject(bird.g,true).length)return;
      const b=new THREE.Box3();for(const o of bike.d.base.children)if(o.visible)b.expandByObject(o);const r=[1e9,1e9,-1e9,-1e9];for(let i=0;i<8;i++){V.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).project(cam);const X=(V.x*.5+.5)*innerWidth,Y=(.5-V.y*.5)*innerHeight;r[0]=Math.min(r[0],X);r[1]=Math.min(r[1],Y);r[2]=Math.max(r[2],X);r[3]=Math.max(r[3],Y)}
      if(x>r[0]-8&&x<r[2]+8&&y>r[1]-8&&y<r[3]+8)look('bike')},
    drag(dx,x0,who=focus==='bike'?'bike':nearest(x0)){turn[who]+=dx*.012;return who},
    update(dt){clock+=dt;hop+=dt;const f=focus,j=f&&hop<.5?Math.abs(Math.sin(hop/.5*Math.PI))*.16:0;
      // each turns on its own. At rest his wing is on the saddle; turning him never moves the bike, he takes a step forward instead; only turning the bike rolls it back
      const base=chill?-.30:0,off=a=>Math.min(1,Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))/1.1),e=v=>v*v*(3-2*v),c=Math.cos(base),s=Math.sin(base),bx=chill?.52:1.12,bz=chill?-.27:-.50,gap=.95*e(off(turn.bike)),free=Math.max(off(turn.bird),off(turn.bike))>.11;stance+=((free?1:0)-stance)*(1-Math.exp(-dt*9));if(Math.abs(stance-(free?1:0))<.002)stance=free?1:0;const step=f==='bike'?0:stance;if(chill&&posed!==stance){posed=stance;relax(bird.d.parts,stance)}
      bird.g.position.set((f==='bike'?-2.6:-.62)-.07*step,(f==='bird'?j:0),.25+.20*step);if(f==='bike')bike.g.position.set(0,j,-.25);else bike.g.position.set(-.62+bx*c+bz*s+.12*gap,0,.25-bx*s+bz*c-gap);
      bird.g.rotation.y=-.62+base+turn.bird+(chill?.012:.07)*Math.sin(clock*.9);bird.g.scale.y=1+.007*Math.sin(clock*1.7);bird.g.rotation.z=(chill?-.035*(1-stance):0)+.010*Math.sin(clock*.85);bike.g.rotation.y=-.42+(f==='bike'?0:base)+turn.bike;
      const fl=bike.d.on.gear?.o?.getObjectByName('flap');if(fl)fl.rotation.y=.35*Math.sin(clock*3);
      const close=f==='bird'&&(view==='hat'||view==='extra');want=f==='bird'?close?{x:chill?-.44:-.56,y:chill?1.36:1.24,w:1.26,h:1.12}:{x:chill?-.44:-.66,y:.86,w:1.4,h:1.95}:f==='bike'?{x:0,y:.62,w:2.0,h:1.6}:chill?{x:-.10,y:.90,w:2.56,h:2.1}:{x:-.02,y:.86,w:2.74,h:2.0};
      const q=cur.snap?1:1-Math.exp(-dt*7);for(const n in want)cur[n]+=(want[n]-cur[n])*q;
      // leave room for the sheet, below on a phone or to the right on a wide screen
      const w=innerWidth,h=innerHeight,sh=el?.querySelector('.sheet'),r=sh&&!sh.hidden?sh.getBoundingClientRect():{left:0,top:h-40,width:w},wide=r.left>w*.3,rw=wide?r.left:w,rh=(wide?h:r.top)-70,ppu=Math.min(rw/cur.w,rh/cur.h),fov=cam.fov*Math.PI/360,d=h/(2*Math.tan(fov)*ppu),ox=(w-rw)/2,oy=(h-(rh+140))/2;
      cur.ox+=(ox-cur.ox)*q;cur.oy+=(oy+(focus?0:sink)-cur.oy)*q;cur.snap=false;cam.aspect=w/h;cam.position.set(cur.x,cur.y+d*.16,d);cam.lookAt(cur.x,cur.y,0);cam.setViewOffset(w,h,cur.ox,cur.oy,w,h);cam.updateMatrixWorld();
      for(const[s,o,rx,rz]of[[s1,bird,.34,.24],[s2,bike,.98,.24]]){s.position.set(o.g.position.x,.01,o.g.position.z);s.rotation.y=o.g.rotation.y;s.scale.set(rx*(1-j),1,rz*(1-j))}pointers();
      const W=renderer.domElement.width,H=renderer.domElement.height,y=(V.set(0,0,-1.05).project(cam).y*.5+.5)*H,_=!focus&&el&&(sink=Math.min(0,(97-y)*h/H+cur.oy-oy)),x=(V.set(0,.8,0).project(cam).x*.5+.5)*W;back.uniforms.off.value.set(Math.round(THREE.MathUtils.clamp(220-x,0,Math.max(0,440-W))),Math.round(101-y))},
    render(){renderer.setRenderTarget(RT);renderer.setClearColor(0,0);renderer.clear();renderer.render(set,cam);renderer.setRenderTarget(null);inkM.uniforms.d.value=0;renderer.render(room,cam)},
    state:()=>({focus,tab,view,bike:[...bike.g.position.toArray(),bike.g.rotation.y].map(v=>+v.toFixed(4)).join()}),turnTo:(a,who=focus||'bird')=>{turn[who]=a}}}
