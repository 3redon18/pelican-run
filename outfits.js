// Everything the pelican and his bike can wear, and how each thing looks.
import * as THREE from 'three';
export const SHOP={
  bird:[
    {slot:'hat',name:'Hats',items:[['cap','Mail cap',0],['beanie','Woolly hat',80],['straw','Straw hat',120],['party','Party hat',150],['flowers','Flower crown',200],['top','Top hat',320],['crown','Gold crown',900]]},
    {slot:'coat',name:'Coats',items:[['blue','Mail blue',0],['green','Forest green',90],['yellow','Raincoat',140],['pink','Rose pink',140],['sailor','Sailor stripes',240],['berry','Strawberry',280],['night','Starry night',420],['holiday','Hawaiian shirt',0]]},
    {slot:'extra',name:'Extras',items:[['none','Nothing',0],['scarf','Red scarf',90],['bow','Bow tie',110],['shades','Sunglasses',180],['monocle','Monocle',220]]}],
  bike:[
    {slot:'paint',name:'Paint',items:[['red','Mail red',0],['sky','Sky blue',90],['mint','Mint',90],['sun','Sunflower',140],['plum','Plum',140],['zebra','Zebra',320],['gold','Solid gold',900]]},
    {slot:'wheels',name:'Wheels',items:[['black','Classic',0],['cream','Cream',100],['cherry','Cherry',120],['blue','Bluebell',120],['rainbow','Rainbow',360]]},
    {slot:'gear',name:'Extras',items:[['none','Nothing',0],['bell','Brass bell',70],['flag','Little flag',110],['ribbons','Ribbons',150],['basket','Flower basket',240]]}]};
export const SLOTS=[...SHOP.bird,...SHOP.bike],FIRST=Object.fromEntries(SLOTS.map(s=>[s.slot,s.items[0][0]]));
export const item=(slot,id)=>{const s=SLOTS.find(q=>q.slot===slot);return s.items.find(i=>i[0]===id)||s.items[0]};
export const BIKE=['frame','bars','grips','saddle','fenders','wheel','wheel001','crank','chain','pedal','pedal001'],BABY=['blanket','dots','cub','cubface','cubdark','straps','buckles'];

// colours: main, second, pattern (0 plain, 1 stripes, 2 dots, 3 rainbow round a wheel, 4 zebra, 5 hibiscus)
const COAT={blue:[null,null,0,null],green:['#3f7a45','#3f7a45',0,'#24482a'],yellow:['#f2b92c','#f2b92c',0,'#b87a14'],pink:['#e88aa4','#e88aa4',0,'#b8506e'],sailor:['#f6f1e2','#2f5fa8',1,'#23407a'],berry:['#d8403a','#fff0d8',2,'#4d8a3f'],night:['#2b2a5e','#ffd45e',2,'#15143a'],holiday:['#0f8a8e','#ff5f86',5,'#0b6268']};
const PAINT={red:[null,null,0],sky:['#5fb0e0','#5fb0e0',0],mint:['#6fcfa4','#6fcfa4',0],sun:['#f6bd2e','#f6bd2e',0],plum:['#8a4fb0','#8a4fb0',0],zebra:['#fbf6ea','#262029',4],gold:['#f0ae28','#ffe08a',0]};
const TIRE={black:[null,0,null],cream:['#f3e4c4',0,null],cherry:['#d8403a',0,null],blue:['#4f86d8',0,null],rainbow:['#ffffff',3,'#fff4dc']};
const std=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.75,metalness:0,...o});
function patterned(m){const u=m.userData.u={uB:{value:new THREE.Color()},uK:{value:0}};m.userData.base=m.color.clone();
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='varying vec3 vP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
    s.fragmentShader='varying vec3 vP;uniform vec3 uB;uniform float uK;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      if(uK>.5&&uK<1.5)diffuseColor.rgb=mix(diffuseColor.rgb,uB,step(.55,fract(vP.y*11.)));
      else if(uK>1.5&&uK<2.5){vec3 q=vP*9.;q.x+=.5*floor(mod(q.y,2.));diffuseColor.rgb=mix(uB,diffuseColor.rgb,step(.34,length(fract(q)-.5)));}
      else if(uK>2.5&&uK<3.5){float h=atan(vP.y,vP.x)/6.2832+.5;vec3 c=clamp(abs(mod(floor(h*7.)/7.*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);diffuseColor.rgb=mix(vec3(.9),c,.88)*.8;}
      else if(uK>4.5){vec3 N=abs(cross(dFdx(vP),dFdy(vP)));vec2 p=(N.x>N.z?vec2(vP.z+3.17,vP.y):vec2(vP.x,vP.y))*5.4;p.x+=.5*mod(floor(p.y),2.);vec2 id=floor(p),q=fract(p)-.5;float h=fract(sin(dot(id,vec2(12.99,78.23)))*43758.5),a=atan(q.y,q.x)+h*6.28,r=length(q);
        float pet=.27+.16*cos(a*5.),leaf=.50*pow(max(0.,abs(cos(a+h*4.))),7.);vec3 f=h<.36?uB:h<.70?vec3(1.,.88,.70):vec3(1.,.47,.05);
        if(r<leaf)diffuseColor.rgb=mix(vec3(.02,.17,.08),vec3(.12,.42,.10),step(.5,fract(h*7.)));if(r<pet)diffuseColor.rgb=f;if(r<.11)diffuseColor.rgb=h<.70&&h>=.36?vec3(.95,.22,.05):vec3(1.,.72,.05);}
      else if(uK>3.5)diffuseColor.rgb=mix(diffuseColor.rgb,uB,step(.5,fract((vP.x+vP.y*.6)*9.)));`)};
  m.customProgramCacheKey=()=>'patterned';return m}

const mesh=(g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o},group=(...o)=>{const g=new THREE.Group();if(o.length)g.add(...o);return g};
const cyl=(a,b,h,n=18,open=false)=>new THREE.CylinderGeometry(a,b,h,n,1,open),ball=(r,n=12)=>new THREE.SphereGeometry(r,n,Math.ceil(n*.7)),torus=(r,t,n=20)=>new THREE.TorusGeometry(r,t,8,n).rotateX(Math.PI/2);
const flower=(c,r=.028)=>{const g=group();for(let i=0;i<5;i++)g.add(mesh(ball(r*.62,7),std(c),Math.cos(i*1.257)*r*.72,0,Math.sin(i*1.257)*r*.72));g.add(mesh(ball(r*.5,7),std('#ffd23e'),0,r*.35,0));return g};
const HAT={
  beanie(){const c=std('#d8483c'),w=std('#fff3dc');const d=mesh(new THREE.SphereGeometry(.102,16,8,0,6.2832,0,1.57),c,0,.012,0);d.scale.y=1.05;return group(d,mesh(torus(.094,.026),w,0,.016,0),mesh(ball(.040),w,0,.135,0))},
  straw(){const s=std('#ecc86c');return group(mesh(cyl(.205,.205,.014,26),s),mesh(cyl(.082,.100,.085),s,0,.045,0),mesh(cyl(.102,.106,.030),std('#d8403a'),0,.022,0))},
  party(){const g=group(mesh(new THREE.ConeGeometry(.092,.25,18),std('#4f9ade'),0,.125,0),mesh(ball(.036),std('#ffe27a'),0,.26,0));for(const[y,r]of[[.05,.077],[.12,.050],[.185,.027]])g.add(mesh(torus(r,.011),std('#ff8fb0'),0,y,0));return g},
  flowers(){const g=group(mesh(torus(.096,.014),std('#5c9a44')));['#ff8fb0','#fff6e6','#f8b13e','#c58af0','#fff6e6','#ff8fb0','#f8b13e','#c58af0'].forEach((c,i)=>{const f=flower(c,.040),a=i*Math.PI/4;f.position.set(Math.cos(a)*.102,.014,Math.sin(a)*.102);f.rotation.set(Math.sin(a)*.8,0,-Math.cos(a)*.8);g.add(f)});return g},
  top(){const k=std('#2b2434');return group(mesh(cyl(.158,.158,.014,24),k),mesh(cyl(.098,.086,.185),k,0,.095,0),mesh(cyl(.091,.090,.036),std('#c8383a'),0,.028,0))},
  crown(){const y=std('#f6b92c',{roughness:.35,metalness:.25,emissive:'#6a3c00',emissiveIntensity:.5}),g=group(mesh(cyl(.100,.090,.062,20,true),y,0,.028,0));y.side=2;for(let i=0;i<6;i++){const a=i*Math.PI/3,x=Math.cos(a)*.098,z=Math.sin(a)*.098;g.add(mesh(new THREE.ConeGeometry(.032,.085,6),y,x,.092,z),mesh(ball(.017,8),std(i%2?'#4f9ade':'#e2403c'),x*1.03,.030,z*1.03),mesh(ball(.014,8),std('#fff6dc'),x,.138,z))}return g}};
const EXTRA={
  scarf(){const m=patterned(std('#d8403a'));m.userData.u.uB.value.set('#fff0d8');m.userData.u.uK.value=1;const g=group(),r=mesh(torus(.122,.040),m,.135,1.335,0);r.rotation.z=-.35;const t=mesh(new THREE.BoxGeometry(.045,.27,.085),m,.275,1.17,.055);t.rotation.set(.12,0,.10);g.add(r,t);return g},
  bow(){const m=std('#f0a62c'),g=group(mesh(ball(.026),std('#d8862c'),.268,1.295,0));for(const s of[-1,1]){const c=mesh(new THREE.ConeGeometry(.052,.095,10),m,.268,1.295,s*.052);c.rotation.x=-s*1.5708;c.scale.set(.6,1,1);g.add(c)}return g},
  shades(){const k=std('#1c1626',{roughness:.25}),g=group();for(const s of[-1,1]){const l=mesh(cyl(.047,.047,.018,16),k,.282,1.717,s*.076);l.rotation.x=1.5708;g.add(l,mesh(ball(.010,6),std('#fff'),.270,1.735,s*.088),mesh(new THREE.BoxGeometry(.15,.013,.012),k,.205,1.735,s*.080))}g.add(mesh(new THREE.BoxGeometry(.018,.016,.15),k,.312,1.742,0));return g},
  monocle(){const y=std('#f6b92c',{emissive:'#6a3c00',emissiveIntensity:.5}),g=group();const r=mesh(new THREE.TorusGeometry(.050,.011,8,20),y,.277,1.717,.078);g.add(r);for(let i=0;i<9;i++)g.add(mesh(ball(.010,6),y,.262-.026*i,1.665-.036*i,.076+.004*i));return g}};
const GEAR={
  bell(){const y=std('#f6b92c',{emissive:'#6a3c00',emissiveIntensity:.5});return group(mesh(new THREE.SphereGeometry(.052,14,8,0,6.2832,0,1.57),y,.235,1.004,.155),mesh(ball(.014,8),y,.235,1.062,.155),mesh(cyl(.022,.022,.06,8),y,.235,.985,.155))},
  // the pole is bolted to the back axle, runs up beside the wheel and is clipped to the mudguard on the way
  flag(){const g=group(),w=std('#fff6dc'),y=std('#c9973a'),A=new THREE.Vector3(-.50,.34,.085),B=new THREE.Vector3(-.80,1.45,.085),d=B.clone().sub(A),L=d.length(),p=mesh(cyl(.014,.014,L,8),w),m=A.clone().lerp(B,.5),at=t=>A.clone().lerp(B,t),lean=Math.atan2(-d.x,d.y);
    p.position.copy(m);p.rotation.z=lean;const nut=mesh(cyl(.042,.042,.045,8),y,A.x,A.y,.075);nut.rotation.x=Math.PI/2;const foot=mesh(cyl(.024,.024,.17,8),y);foot.position.copy(at(.08));foot.rotation.z=lean;const c=at(.335),clip=mesh(new THREE.BoxGeometry(.05,.035,.10),y,c.x,c.y,.05);clip.rotation.z=lean;g.add(p,nut,foot,clip,mesh(ball(.024,8),y,B.x,B.y+.01,B.z));
    const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(-.32,-.10);s.lineTo(0,-.21);const f=mesh(new THREE.ShapeGeometry(s),std('#f0862c',{side:2}));f.name='flap';const h=group(f);h.position.copy(at(.975));h.rotation.z=lean*.25;g.add(h);return g},
  ribbons(){const g=group();for(const s of[-1,1])['#ff6f9a','#ffd23e','#5fb0e0','#8fd46a'].forEach((c,i)=>{const r=mesh(new THREE.BoxGeometry(.016,.25,.016),std(c),.155-.022*i,.86,s*(.292+.014*i));r.rotation.set(-s*(.20+.12*i),0,.25*(i-1.5));g.add(r)});return g},
  basket(){const w=std('#c98f4a'),d=std('#a06a30'),g=group(mesh(cyl(.150,.115,.17,14),w,.52,.86,0),mesh(torus(.150,.016),d,.52,.945,0),mesh(torus(.133,.012),d,.52,.86,0));['#ff8fb0','#fff6e6','#f8b13e','#c58af0','#ff8fb0','#fff6e6','#f8b13e'].forEach((c,i)=>{const a=i*1.047,r=i<6?.092:0,f=flower(c,.058);f.position.set(.52+Math.cos(a)*r,.985+(i===6?.035:0),Math.sin(a)*r);g.add(f)});g.add(mesh(ball(.11),std('#5c9a44'),.52,.915,0));return g}};
const WEAR={hat:HAT,extra:EXTRA,gear:GEAR};

// the model's own spokes are finer than one of our pixels and flicker, so each wheel gets a rim and eight spokes thick enough to draw cleanly
function cleanWheel(){const P=[],N=[],I=[],put=g=>{const a=g.attributes.position,n=g.attributes.normal,o=P.length/3;P.push(...a.array);N.push(...n.array);for(const i of g.index.array)I.push(i+o)};
  put(new THREE.TorusGeometry(.300,.017,8,40));put(new THREE.CylinderGeometry(.034,.034,.075,12).rotateX(Math.PI/2));
  for(let i=0;i<8;i++)put(new THREE.CylinderGeometry(.0125,.0125,.285,6).translate(0,.150,0).rotateZ(i*Math.PI/4+.2));
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g}

// his mail cap: it sits where every other hat sits, wide enough that no feathers come through, with a peak that clears his brows
const join=gs=>{const P=[],N=[];for(let g of gs){if(g.index)g=g.toNonIndexed();P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array)}const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return o};
let CAPS;const capShapes=()=>CAPS??=(()=>{
  const crown=new THREE.LatheGeometry([[.107,.036],[.122,.052],[.139,.090],[.145,.106],[.140,.120],[.114,.132],[.060,.142],[0,.144]].map(p=>new THREE.Vector2(...p)),28);{const p=crown.attributes.position;for(let i=0;i<p.count;i++){const k=Math.max(0,(p.getY(i)-.036)/.108);p.setY(i,p.getY(i)+p.getX(i)*.22*k)}crown.computeVertexNormals()}
  const peak=new THREE.Shape(),W=1.15;peak.absarc(0,0,.098,-W,W,false);for(let i=0;i<=20;i++){const a=W-2*W*i/20,q=.098+.092*Math.pow(Math.max(0,Math.cos(a/W*1.5708)),.55);peak.lineTo(q*Math.cos(a),q*Math.sin(a))}
  const visor=new THREE.ExtrudeGeometry(peak,{depth:.016,bevelEnabled:false,curveSegments:16}).rotateX(-Math.PI/2).translate(0,-.004,0);
  const badge=cyl(.027,.027,.016,12).rotateZ(-Math.PI/2-.62).translate(.127,.080,0);
  const band=join([cyl(.108,.106,.052,26).translate(0,.016,0),visor]);{const n=band.attributes.position.count,v=visor.attributes.position.count,a=new THREE.Color('#24488c'),b=new THREE.Color('#15162a'),C=[];for(let i=0;i<n;i++)C.push(...(i<n-v?a:b).toArray());band.setAttribute('color',new THREE.Float32BufferAttribute(C,3))}
  return{cloth:{capcrown:std('#2f5fb0',{side:2}),capband:std('#ffffff',{roughness:.5,vertexColors:true}),capbadge:std('#f6b92c',{emissive:'#6a3c00',emissiveIntensity:.5})},capcrown:crown,capband:band,capbadge:badge}})();
function fitCap(parts,shift){const g=capShapes();for(const n in g.cloth){const o=parts[n],ms=[];if(!o)continue;o.traverse(q=>{if(q.isMesh)ms.push(q)});ms.forEach((m,i)=>{m.geometry=i?new THREE.BufferGeometry():g[n];m.material=g.cloth[n];if(m!==o){m.position.set(0,0,0);m.rotation.set(0,0,0);m.scale.setScalar(1)}});o.position.set(.232+(shift?.cap?.[0]||0),1.752+(shift?.cap?.[1]||0),0);o.rotation.set(0,0,.10);o.scale.setScalar(1)}}

// one dresser looks after the shared materials and every copy of the model
export function makeDresser(root){
  const dolls=[],wheel=cleanWheel();root.traverse(o=>{if(o.isMesh&&(o.name==='rim'||o.name==='rim001'))o.geometry=wheel});
  // each group of parts gets its own material, so recolouring a coat leaves the cap alone
  const claim=(names,pat)=>{let m;root.traverse(o=>{if(!o.isMesh||!names.includes(o.name))return;m??=pat?patterned(o.material.clone()):o.material.clone();m.userData.base??=m.color.clone();o.material=m});return m};
  const coat=claim(['jacket','sleeves'],1),trim=claim(['trim','cuffs']),paint=claim(['frame','fenders'],1),tire=claim(['tire','tire001'],1),rim=claim(['rim','rim001']);
  let now={};
  const set=(m,c)=>c?m.color.set(c):m.color.copy(m.userData.base),pattern=(m,b,k)=>{if(b)m.userData.u.uB.value.set(b);m.userData.u.uK.value=k};
  const api={
    add(doll,shift){const parts={};doll.traverse(o=>parts[o.name]=o);fitCap(parts,shift);const base=parts.jacket.parent,d={doll,parts,base,shift,on:{}};dolls.push(d);api.wear(now,d);return d},
    get now(){return now},
    wear(w,only){now={...FIRST,...w};const c=COAT[now.coat]||COAT.blue,p=PAINT[now.paint]||PAINT.red,t=TIRE[now.wheels]||TIRE.black;
      set(coat,c[0]);pattern(coat,c[1],c[2]);set(trim,c[3]);set(paint,p[0]);pattern(paint,p[1],p[2]);set(tire,t[0]);pattern(tire,null,t[1]);set(rim,t[2]);
      for(const d of only?[only]:dolls){for(const slot in WEAR){const id=now[slot];if(d.on[slot]?.id===id)continue;d.on[slot]?.o?.removeFromParent();const make=WEAR[slot][id];let o=null;if(make){o=make();o.name='wear-'+slot;if(slot==='hat'){o.position.set(.232,1.752,0);o.rotation.z=.10}const q=d.shift?.[id];if(q){o.position.x+=q[0];o.position.y+=q[1]}o.visible=d.show?d.show('wear-'+slot):true;d.base.add(o)}d.on[slot]={id,o}}
        api.caps(d)}},
    caps(d){const plain=!HAT[now.hat];for(const n of['capcrown','capband','capbadge'])d.parts[n].visible=plain&&(d.show?d.show(n):true);d.parts.tie.visible=now.extra!=='bow'&&now.extra!=='scarf'&&(d.show?d.show('tie'):true)}};
  return api}
