// The trails: winding roads, sculpted scenery drawn as upright pictures, and painted skies.
import * as THREE from 'three';
export const LANE=1.9, LENGTH=900;
// ---------- the road. These points are also the line drawn on the map, so the two always agree ----------
const MAPS={bears:[[10,55],[20,57.5],[33,54.5],[41,46.5],[36,37.5],[25,32],[18.5,24],[26,14.5],[41,14.5],[52,23],[60,35],[72,40.5],[83,34],[82,18]],
  lions:[[10,13],[21,10],[34,11.5],[42,20],[37,30],[25,35],[18,44],[25,54],[40,55],[51,47],[56,34],[65,24],[77,25],[84,35],[83,46]],
  penguins:[[86,54],[74,57],[62,53],[55,43],[61,32],[70,23],[64,12],[50,9],[38,15],[34,28],[38,41],[30,52],[18,50],[12,38],[14,24]],
  monkeys:[[9,55],[20,58],[30,51],[28,40],[16,34],[11,22],[21,11],[36,11],[45,21],[43,35],[48,48],[62,56],[76,51],[78,39],[66,32],[60,20],[69,12],[83,17]],
  turtles:[[9,12],[22,10],[34,14],[37,25],[27,33],[14,37],[10,48],[20,57],[35,56],[46,48],[50,36],[52,23],[63,14],[77,17],[82,29],[73,38],[65,46],[70,55],[84,57]],
  owls:[[9,34],[18,42],[16,54],[27,59],[38,52],[36,40],[28,30],[24,18],[34,9],[46,13],[50,25],[54,38],[62,52],[75,53],[80,42],[72,33],[68,22],[76,13],[85,16]]};
const spline=(P,n)=>{const Q=[[2*P[0][0]-P[1][0],2*P[0][1]-P[1][1]],...P,[2*P.at(-1)[0]-P.at(-2)[0],2*P.at(-1)[1]-P.at(-2)[1]]],o=[];for(let q=0;q<n;q++){const t=q/(n-1)*(P.length-1-1e-6),i=t|0,f=t-i,[a,b,c,d]=[Q[i],Q[i+1],Q[i+2],Q[i+3]];o.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*f+(2*a[k]-5*b[k]+4*c[k]-d[k])*f*f+(3*b[k]-a[k]-3*c[k]+d[k])*f*f*f)))}return o};
// one sample a metre, with straight run-ups at both ends, then smoothed so bends are wide and gentle
const PAD=60;
function road(pts){const raw=spline(pts,2400),cum=[0];for(let i=1;i<raw.length;i++)cum.push(cum[i-1]+Math.hypot(raw[i][0]-raw[i-1][0],raw[i][1]-raw[i-1][1]));const scale=LENGTH/cum.at(-1);
  const mapAt=u=>{const t=Math.max(0,Math.min(1,u))*cum.at(-1);let a=0,b=cum.length-1;while(b-a>1){const m=a+b>>1;cum[m]<=t?a=m:b=m}const f=(t-cum[a])/((cum[b]-cum[a])||1);return[raw[a][0]+(raw[b][0]-raw[a][0])*f,raw[a][1]+(raw[b][1]-raw[a][1])*f]};
  const X=[],Z=[],H=[],a=mapAt(0),a2=mapAt(.004),b=mapAt(1),b2=mapAt(.996),na=Math.hypot(a[0]-a2[0],a[1]-a2[1]),nb=Math.hypot(b[0]-b2[0],b[1]-b2[1]);
  for(let s=-PAD;s<=LENGTH+PAD;s++){let p;if(s<0)p=[a[0]*scale+(a2[0]-a[0])/na*s,a[1]*scale+(a2[1]-a[1])/na*s];else if(s>LENGTH)p=[b[0]*scale+(b[0]-b2[0])/nb*(s-LENGTH),b[1]*scale+(b[1]-b2[1])/nb*(s-LENGTH)];else p=mapAt(s/LENGTH).map(v=>v*scale);X.push(p[0]);Z.push(p[1])}
  for(let k=0;k<420;k++)for(const A of[X,Z]){const c=A.slice();for(let i=1;i<A.length-1;i++)A[i]=(c[i-1]+2*c[i]+c[i+1])/4}
  for(let i=0;i<X.length;i++){const j=Math.min(X.length-1,i+1),k=Math.max(0,i-1);let h=Math.atan2(-(X[j]-X[k]),-(Z[j]-Z[k]));if(i){while(h-H[i-1]>Math.PI)h-=2*Math.PI;while(h-H[i-1]<-Math.PI)h+=2*Math.PI}H.push(h)}
  return{X,Z,H,ring:0,scale,mapAt}}
export const MAP={w:97,h:66};const ROADS={};let onMap=null;const story=id=>ROADS[id]??=road(MAPS[id]);
export const mapAt=u=>onMap.mapAt(u);
let X,Z,H;
// the endless road is a wide, wobbly ring you never notice coming round again. useRoad() switches between the two
export const RING=960;let cur,LOOP=null;
function ring(){const scale=story('bears').scale,cx=scale*48,cz=scale*33,r=a=>1+.13*Math.sin(3*a)+.07*Math.sin(2*a+1)+.022*Math.sin(5*a+2),N=6000,P=[],c=[0];for(let i=0;i<=N;i++){const a=i/N*2*Math.PI;P.push([Math.cos(a)*r(a),Math.sin(a)*r(a)]);if(i)c.push(c[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]))}
  const k=RING/c[N],X=[],Z=[],H=[];let j=0;for(let s=0;s<=RING;s++){while(j<N-1&&c[j+1]*k<s)j++;const f=(s/k-c[j])/(c[j+1]-c[j]);X.push(cx+k*(P[j][0]+(P[j+1][0]-P[j][0])*f));Z.push(cz+k*(P[j][1]+(P[j+1][1]-P[j][1])*f))}
  for(let i=0;i<=RING;i++){const a=(i-1+RING)%RING,b=(i+1)%RING;let h=Math.atan2(-(X[b]-X[a]),-(Z[b]-Z[a]));if(i){while(h-H[i-1]>Math.PI)h-=2*Math.PI;while(h-H[i-1]<-Math.PI)h+=2*Math.PI}H.push(h)}
  return{X,Z,H,ring:RING,turn:H[RING]-H[0]}}
export function useRoad(id,endless=false){onMap=story(id);cur=endless?LOOP??=ring():onMap;({X,Z,H}=cur)}
useRoad('bears');
// a place on the road: s metres along, lat metres to the right. h is the heading
export function at(s,lat=0){const lap=cur.ring?Math.floor(s/cur.ring):0,t=cur.ring?Math.min(cur.ring-1e-6,s-lap*cur.ring):Math.max(0,Math.min(X.length-1.001,s+PAD)),i=t|0,f=t-i,h=H[i]+(H[i+1]-H[i])*f+(lap?lap*cur.turn:0),x=X[i]+(X[i+1]-X[i])*f,z=Z[i]+(Z[i+1]-Z[i])*f;return{x:x+Math.cos(h)*lat,z:z-Math.sin(h)*lat,h}}
export const bend=s=>(at(s+4).h-at(s-4).h)/8;
const clear=(x,z,r)=>{for(let i=0;i<X.length;i+=2)if((X[i]-x)**2+(Z[i]-z)**2<r*r)return false;return true};

let seed=77;const sr=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(seed/2147483647)*(b-a)},pick=a=>a[sr(0,a.length)|0];
export const FOG=new THREE.Color('#f1ddb0');
// the savanna goes from tall grass you ride between to wide open plains, turn and turn about
export const plain=s=>((s+PAD)%150+150)%150>78;
// the tundra goes between snowfields and the seashore: 0 is all snow, 1 has the sea on the right, -1 on the left
export const shore=s=>{const q=((s+PAD)%360+360)%360,k=q%180;return k>92&&k<172?(q<180?1:-1):0};
// the jungle is deep and dark under the leaves, then opens into a sunny clearing with a stream: 1 has it on the right, -1 on the left
export const glade=s=>{const q=((s+PAD)%320+320)%320,k=q%160;return k>100?(q<160?1:-1):0};
// the sea at the beach: on the right for a while, then a spit of sand and palms, then on the left
export const coast=s=>{const q=((s+PAD)%320+320)%320;return q%160>32?(q<160?1:-1):0};
// at night the road runs through dark woods, then past a sleeping village. A lamp post every so often
export const village=s=>((s+PAD)%160+160)%160>84;
export const LAMPS=32,lampAt=k=>({s:20+k*LAMPS,e:k%2?1:-1,x:3.4});
// after dark everything that stands up is painted in moonlight, except where a lamp reaches it: L holds x, z, reach and strength
export const NIGHT={on:{value:0},L:{value:Array.from({length:14},()=>new THREE.Vector4())}};
const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
function crisp(t,mip=true){t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.NearestFilter;t.minFilter=mip?THREE.LinearMipmapLinearFilter:THREE.NearestFilter;t.generateMipmaps=mip;return t}

// ---------- upright pictures that always face you ----------
const VS=`attribute vec3 aPos;attribute vec4 aData;uniform vec2 uSize;uniform float uFrames;varying vec2 vUv;varying float vD;varying float vL;uniform float uNight;uniform vec4 uL[14];
void main(){vL=0.;if(uNight>.5){for(int i=0;i<14;i++){float d=distance(aPos.xz,uL[i].xy);vL+=uL[i].w*(1.-smoothstep(uL[i].z*.25,uL[i].z+.01,d));}vL=min(vL,1.);}vec4 c=viewMatrix*vec4(aPos,1.);vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;vec3 p=c.xyz+vec3(position.x*uSize.x*aData.z,0.,0.)+up*(position.y*uSize.y*aData.z);
 float u=aData.y>0.?position.x+.5:.5-position.x;vUv=vec2((aData.x+clamp(u,.004,.996))/uFrames,position.y);vD=-c.z;gl_Position=projectionMatrix*vec4(p,1.);}`;
const FS=`uniform sampler2D map;uniform vec3 uFog;varying vec2 vUv;varying float vD;varying float vL;uniform float uNight;void main(){vec4 t=texture2D(map,vUv);if(t.a<.5)discard;t.rgb/=max(t.a,.5);if(uNight>.5){float g=max(step(.62,t.r)*step(.38,t.g)*step(t.b+.17,t.r)*step(t.b+.05,t.g)*step(t.r-t.g,.30),step(t.r+.22,t.g)*step(t.r+.22,t.b)*step(.42,t.b)*step(t.r,.35));t.rgb=mix(t.rgb*mix(vec3(.27,.33,.66),vec3(1.,.92,.78),vL),t.rgb*1.08,g*.95);}float f=clamp((vD-20.)/62.,0.,.82);gl_FragColor=vec4(mix(t.rgb,uFog,f),1.);
#include <colorspace_fragment>
}`;
const quad=new THREE.PlaneGeometry(1,1);quad.translate(0,.5,0);
export class Sheet{
  constructor(tex,w,h,frames,ppm,sink=.12){Object.assign(this,{w,h,frames,ppm,sink});this.mat=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{map:{value:tex},uSize:{value:new THREE.Vector2(w/ppm,h/ppm)},uFrames:{value:frames},uFog:{value:FOG},uNight:NIGHT.on,uL:NIGHT.L}})}
  mesh(n){const g=new THREE.InstancedBufferGeometry();g.index=quad.index;g.attributes.position=quad.attributes.position;g.setAttribute('aPos',new THREE.InstancedBufferAttribute(new Float32Array(n*3),3));g.setAttribute('aData',new THREE.InstancedBufferAttribute(new Float32Array(n*4),4));g.instanceCount=n;const m=new THREE.Mesh(g,this.mat);m.frustumCulled=false;return m}
  // moving things: clear() each frame, then put() each one
  live(scene,n){this.m=this.mesh(n);this.max=n;this.n=0;scene.add(this.m);return this}
  clear(){this.n=0}
  put(x,y,z,frame=0,flip=1,size=1){if(this.n>=this.max)return;const i=this.n++;this.m.geometry.attributes.aPos.setXYZ(i,x,y-this.sink*size,z);this.m.geometry.attributes.aData.setXYZW(i,((frame|0)%this.frames+this.frames)%this.frames,flip,size,0)}
  done(){const g=this.m.geometry;g.instanceCount=this.n;this.m.visible=this.n>0;g.attributes.aPos.needsUpdate=g.attributes.aData.needsUpdate=true}
}
const META=/*META*/{"badger":[62,96,6,40],"bush":[92,62,1,40],"cart":[108,90,1,40],"cheese":[46,78,6,40],"cottage":[212,184,1,34],"dog":[280,54,4,40],"duck":[62,66,6,40],"duckling":[30,34,6,40],"fish":[44,26,1,40],"frog":[50,62,6,40],"hog":[66,48,6,40],"hoglet":[40,28,6,40],"lamp":[66,108,1,40],"mole":[58,54,6,40],"mush":[56,48,1,40],"post":[40,66,1,40],"rabbit":[46,76,6,40],"sign":[58,78,1,40],"squirrel":[82,64,6,40],"stump":[72,48,1,40],"tree0":[200,244,1,28],"tree1":[200,244,1,28],"tree2":[200,244,1,28],"tree3":[200,244,1,28]};
const SAVANNA=/*SAV*/{"acacia0":[216,150,1,28],"acacia1":[216,150,1,28],"baobab":[166,150,1,28],"boulder":[72,46,1,40],"calf":[96,66,6,40],"cheetah":[112,64,6,40],"dead0":[180,190,1,28],"dead1":[180,190,1,28],"den":[212,146,1,34],"elephant":[184,122,6,40],"gazelle":[88,102,6,40],"giraffe":[108,176,6,40],"hippo":[76,104,6,40],"log":[280,44,1,40],"meerkat":[54,58,6,40],"ostrich":[60,102,6,40],"piglet":[50,38,6,40],"tall0":[100,92,1,40],"tall1":[114,104,1,40],"tall2":[74,64,1,40],"termite":[62,84,1,40],"warthog":[88,64,6,40]};
const TUNDRA=/*TUN*/{"berg0":[172,132,1,28],"berg1":[172,100,1,28],"drift":[144,30,1,40],"flag":[50,100,1,40],"fox":[104,62,6,40],"harbor":[232,132,1,34],"iceblock":[66,48,1,40],"igloo":[130,62,1,34],"kit":[62,38,6,40],"longseal":[280,48,4,40],"narwhal":[176,118,6,40],"polarbear":[190,88,6,40],"rocks":[96,50,1,40],"seal":[58,64,6,40],"slider":[62,50,6,40],"snowman":[80,92,6,40],"spikes":[100,84,1,40],"walrus":[72,90,6,40]};
const JUNGLE=/*JUN*/{"bigsnake":[328,60,6,40],"bough":[340,60,1,40],"canopy0":[286,92,1,28],"canopy1":[286,92,1,28],"capy":[68,86,6,40],"dart":[38,40,15,40],"fern":[108,56,1,40],"gorilla":[136,112,6,40],"gorkid":[74,52,6,40],"heli":[82,94,1,40],"jaguar":[120,64,6,40],"kapok0":[212,342,1,28],"kapok1":[212,342,1,28],"leafy0":[134,100,1,40],"leafy1":[118,90,1,40],"lemur":[74,90,6,40],"lemurkid":[46,54,6,40],"macaw0":[92,78,6,40],"macaw1":[92,78,6,40],"mosslog":[76,50,1,40],"mossrock":[96,50,1,40],"palm":[150,174,1,28],"sign2":[50,72,1,40],"sloth":[66,216,6,40],"snake":[172,50,6,40],"toucan":[74,60,6,40],"treehouse":[284,254,1,34]};
const BEACH=/*BEA*/{"bball":[44,44,8,40],"boards":[78,84,1,34],"bucket":[50,34,1,40],"castle":[100,104,1,40],"crab":[60,44,6,40],"crabkid":[36,28,6,40],"dolphin":[84,64,3,40],"flop":[62,54,12,40],"guard":[84,136,1,34],"gull":[84,64,6,40],"hut0":[78,114,1,34],"hut1":[78,114,1,34],"icecream":[74,126,1,34],"sail":[104,146,1,28],"sandwall":[302,46,1,40],"searock":[96,48,1,34],"shellhouse":[240,226,1,34],"starfish":[48,48,10,40],"stork":[132,104,1,40],"sun0":[96,86,1,34],"sun1":[96,86,1,34],"palm":[150,174,1,28]};
const DARK=/*NIG*/{"bat":[86,48,6,40],"bin":[48,76,6,40],"can":[58,48,8,40],"fence":[302,40,1,40],"glowmush":[66,42,1,40],"hollowtree":[286,296,1,34],"house0":[126,140,1,34],"house1":[126,140,1,34],"lamppost":[28,126,1,34],"lanhog":[88,50,6,40],"lanhoglet":[58,34,6,40],"nbush":[108,54,1,40],"nightoak":[182,188,1,28],"perch":[40,90,6,40],"pine0":[116,212,1,28],"pine1":[98,162,1,28],"pumpkins":[54,34,1,40],"raccoon":[74,68,6,40],"sheep":[52,52,6,40],"sleepbear":[88,116,6,40]};
const PACKS={bears:['bear',()=>META],lions:['lion',()=>SAVANNA],penguins:['penguin',()=>TUNDRA],monkeys:['monkey',()=>JUNGLE],turtles:['turtle',()=>BEACH],owls:['owl',()=>DARK]};
export async function loadSheets(trail='bears'){const[who,list]=PACKS[trail],L=new THREE.TextureLoader(),o={},one=async(k,url,w,h,f,p,s)=>{o[k]=new Sheet(crisp(await L.loadAsync(url)),w,h,f,p,s)};
  await Promise.all([...Object.entries(list()).map(([k,[w,h,f,p]])=>one(k,`world/${k}.png`,w,h,f,p)),...[0,1].map(i=>one(who+i,`animals/${who+i}.png`,104,140,10,56,.1))]);return o}

// small things painted here
const px=(rows,cols)=>canvas(rows[0].length,rows.length,x=>rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(cols[c]){x.fillStyle=cols[c];x.fillRect(i,j,1,1)}})));
export const pxArt=px;
const tuft=(cols,n)=>canvas(24,17,x=>{for(let i=0;i<n;i++){let a=sr(6,18),b=17,l=sr(6,15),d=sr(-.55,.55);x.fillStyle=pick(cols);for(let k=0;k<l;k++){x.fillRect(a|0,(b-k)|0,k<l*.6?2:1,1);a+=d*(k/l)*1.6}}});
const G=['#567a2a','#6b9334','#86ab42','#a6c257'];
export function smallSheets(){const S=(c,f,p)=>new Sheet(crisp(new THREE.CanvasTexture(c)),c.width/f,c.height,f,p,.03);
  const flower=c=>canvas(12,16,x=>{x.fillStyle='#567a2a';x.fillRect(5,7,2,9);x.fillRect(3,11,2,1);x.fillRect(7,12,2,1);x.fillStyle=c;x.fillRect(3,1,6,6);x.fillRect(2,2,8,4);x.fillStyle='#f0a02c';x.fillRect(5,3,2,2)});
  const fly=px(['kk...kk....k...k.','kok.kok...kok.kok'.slice(0,17),'kookook...kookook'.slice(0,17),'.kokok.....kokok.','..kkk.......kkk..'].map(r=>r.padEnd(20,'.')),{k:'#23152e',o:'#f28a3c'});
  // a blue morpho: wings open, wings half shut
  const half=[['kkkk....','kbbbkk..','kblbbbk.','kbllbbbk','.kblllbk','..kbbbbk','.kbllbk.','.kbbbk..','..kkk...'],['....kk..','....kbk.','....klbk','....klbk','....klbk','....kbbk','....kbk.','....kbk.','.....k..']],morpho=px(half[0].map((_,j)=>half.map(h=>h[j]+'k'+[...h[j]].reverse().join('')).join('')),{k:'#101a3c',b:'#1c6cf0',l:'#74d4ff'});
  const Y=['#a87a2c','#c8983a','#deb552','#f0d27a'];
  return{y0:S(tuft(Y,11),1,34),y1:S(tuft(Y,8),1,38),y2:S(tuft(Y,14),1,28),g0:S(tuft(G,11),1,38),g1:S(tuft(G,8),1,38),g2:S(tuft(G,14),1,34),f0:S(flower('#fff4e0'),1,36),f1:S(flower('#f29ab0'),1,36),f2:S(flower('#ffd257'),1,36),fly:S(fly,2,30),spark:S(px(['..a....a..','.aba..aba.','abcba.aba.','.aba...a..','..a.......'],{a:'#e8b83a',b:'#ffe67a',c:'#fffbd8'}),2,34),zed:S(px(['kkkkkkk','kwwwwwk','kkkkwwk','.kkwwkk','kkwwkk.','kwwkkkk','kwwwwwk','kkkkkkk'],{k:'#23152e',w:'#fff6dc'}),1,26),m0:S(tuft(['#2c6a5c','#3c8068','#56a07c','#7cc09a'],11),1,36),m1:S(tuft(['#2c6a5c','#3c8068','#56a07c','#7cc09a'],15),1,28),d0:S(tuft(['#7f9a4c','#9ab45c','#b8c874','#d2d890'],9),1,30),d1:S(tuft(['#7f9a4c','#9ab45c','#b8c874','#d2d890'],14),1,24),h0:S(px(['..kkk..','.kpwpk.','kpwpwpk','kwpwpwk','.kpwpk.','..kkk..'],{k:'#a8584a',p:'#ffb8a4',w:'#fff4ea'}),1,24),h1:S(px(['.....k.','...kkk.','.kkwyk.','kwyywk.','kyyyk..','.kkk...'],{k:'#8a6038',y:'#f2cc84',w:'#fff6e0'}),1,26),h2:S(px(['...k...','..kok..','kkoookk','.koook.','.kokok.','kk...kk'],{k:'#b04a3a',o:'#ff9268'}),1,26),morpho:S(morpho,2,26),j0:S(tuft(['#2a6a34','#3f8a3c','#5aa844','#86c654'],12),1,34),j1:S(tuft(['#2a6a34','#3f8a3c','#5aa844','#86c654'],16),1,26),
    feather:S(px(['..kk..','.kwwk.','kwwwk.','kwwk..','kwk...','.k....'],{k:'#23152e',w:'#fffaf0'}),1,24),
    heart:S(px(['.kk.kk.','krrkrrk','krrrrrk','krrrrrk','.krrrk.','..krk..','...k...'],{k:'#23152e',r:'#e8453c'}),1,18),
    n0:S(canvas(26,10,x=>{x.fillStyle='#c3d3ee';x.fillRect(2,5,22,5);x.fillRect(5,3,15,3);x.fillStyle='#ffffff';x.fillRect(3,4,17,4);x.fillRect(6,2,11,3)}),1,34),
    n1:S(px(['...a....a.','..aba..aba','.aabba.abb','aabbbaabbb'],{a:'#9cc8ee',b:'#e4f4ff'}),1,30),
    flake:S(canvas(4,4,x=>{x.fillStyle='#ffffff';x.fillRect(1,0,2,4);x.fillRect(0,1,4,2)}),1,44),
    ball:S(px(['..kkkkk..','.kwwwwbk.','kwwwwwwbk','kwwwwwwbk','kwwwwwbbk','kwwwwwbbk','kbwwwbbbk','.kbbbbbk.','..kkkkk..'],{k:'#4a5a94',w:'#ffffff',b:'#c4d6f2'}),1,17),
    splat:S(px(['k...k......k...k','.w.kwk..k.ww..k.','..wwwwkwwwwwk...','k.wwwwwwwwwwww.k','.wwwwwwwwwwwwww.','wwwwwwwwwwwwwwww'],{k:'#dce8fa',w:'#ffffff'}),1,15),
    splash:S(canvas(84,24,x=>{for(let f=0;f<3;f++)for(let i=0;i<26;i++){const a=(i/26-.5)*2.6,l=(8+((i*7+f*5)%11))*(.55+f*.25),X=f*28+14+Math.sin(a)*l*.72,Y=23-Math.cos(a)*l;x.fillStyle=i%3?'#e8f8ff':'#8fd0ee';x.fillRect(X|0,Y|0,2,2);x.fillRect((f*28+14+Math.sin(a)*l*.4)|0,(23-Math.cos(a)*l*.5)|0,2,3)}}),3,20),
    puff:S((c=>{const x=c.getContext('2d');for(let f=0;f<4;f++)for(const[a,b,r]of[[8,13,5-f*.6],[15,12,6-f*.7],[21,14,4-f*.5]])for(let j=0;j<20;j++)for(let i=0;i<28;i++){const q=Math.hypot(i-a,j-b);if(q<r&&(f<2||(i+j)%2||q<r*.5)){x.fillStyle=j-b<-r*.2?'#fff3d8':'#ecc9a0';x.fillRect(f*28+i,j,1,1)}}return c})(Object.assign(document.createElement('canvas'),{width:112,height:20})),4,26),
    spray:S((c=>{const x=c.getContext('2d');for(let f=0;f<4;f++)for(const[a,b,r]of[[8,13,5-f*.6],[15,12,6-f*.7],[21,14,4-f*.5]])for(let j=0;j<20;j++)for(let i=0;i<28;i++){const q=Math.hypot(i-a,j-b);if(q<r&&(f<2||(i+j)%2||q<r*.5)){x.fillStyle=j-b<-r*.2?'#ffffff':'#c2d8f4';x.fillRect(f*28+i,j,1,1)}}return c})(Object.assign(document.createElement('canvas'),{width:112,height:20})),4,26),
    chute:null}}

// ---------- ground, sky and everything that stands still ----------
const LOOK={bears:{fog:'#f1ddb0',road:['#dcae74','#d5a469','#cd9a5f','#96663a'],verge:['#9db552','#8fa948','#829d41'],ground:['#93ad4b','#8aa545','#809b3f'],sky:[[127,185,207],[169,210,208],[243,217,174],[250,230,189]],cloud:['#f6dfc0','#fff8e8']},
  lions:{fog:'#f7d596',road:['#e0a272','#d99867','#d08d5c','#96532f'],verge:['#e0bd62','#d6b156','#c9a34a'],ground:['#dfba5e','#d4ae53','#c8a149'],sky:[[104,182,206],[158,208,200],[250,212,140],[255,226,158]],cloud:['#f8d8a4','#fff4da']},
  penguins:{fog:'#c9cdee',road:['#a9c4ec','#9db9e6','#91aede','#5878b8'],verge:['#f4f8ff','#e8f0fd','#dbe6f8'],ground:['#f0f5ff','#e6eefc','#dae5f7'],sky:[[34,50,112],[62,92,160],[158,150,206],[236,196,206]],cloud:['#8f94cc','#b9b6e0']},
  monkeys:{fog:'#b9dba0',road:['#c98a58','#c07f4e','#b67445','#6e4526'],verge:['#5f9c3e','#548f38','#498232'],ground:['#4f8b38','#468033','#3d742e'],sky:[[142,204,176],[178,222,176],[214,236,176],[236,242,190]],cloud:['#d4ecc0','#eef8d8']},
  turtles:{fog:'#d2eef2',road:['#d8a566','#cf9b5b','#c79150','#94643a'],verge:['#f5dfa6','#f0d797','#ebcf8a'],ground:['#f3dca0','#efd595','#e9cd89'],sky:[[74,172,232],[120,202,240],[178,228,244],[222,244,244]],cloud:['#e4f4fa','#ffffff']},
  owls:{fog:'#2a3468',road:['#6c669a','#645e92','#5c568a','#322e60'],verge:['#2f5c62','#2a545c','#264c56'],ground:['#29525a','#254b54','#21444e'],sky:[[12,14,50],[24,30,84],[50,56,128],[86,84,152]],cloud:['#2c3270','#3a4284']}};
const shades={};let shared;
export function buildWorld(scene,S,sm,endless=false,trail='bears'){useRoad(trail,endless);const K=LOOK[trail],lions=trail==='lions',scale=onMap.scale;shared=shades[trail];const home=new THREE.Group();scene.add(home);const S0=endless?0:-PAD+1,S1=endless?RING+.1:LENGTH+4;
  const fogged=(map,o={})=>new THREE.MeshBasicMaterial({map,...o});scene.fog=new THREE.Fog(FOG,20,95);
  const hash=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5;return v-Math.floor(v)},vn=(u,v,p,q)=>{const i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j,m=(a,b)=>((a%b)+b)%b,s=t=>t*t*(3-2*t),h=(a,b)=>hash(m(a,p),m(b,q));return(h(i,j)*(1-s(f))+h(i+1,j)*s(f))*(1-s(g))+(h(i,j+1)*(1-s(f))+h(i+1,j+1)*s(f))*s(g)};
  // calm, flat colours: easy on the eyes and nothing hides on them
  const W=9.6,U=16,TW=192,TH=320,road=shared?null:canvas(TW,TH,x=>{for(let j=0;j<TH;j++)for(let i=0;i<TW;i++){const a=(i+.5)/20-W/2,b=j/20,w=(vn(a*.9+20,b*.75,40,12)-.5)*.30+(vn(a*3+9,b*3,48,48)-.5)*.045,l=Math.min(Math.abs(a),Math.abs(a-LANE),Math.abs(a+LANE))+w,t=vn(a*.8+30,b*.5,30,8),g=vn(a*.7+5,b*.75+3,30,12);
    x.fillStyle=l<.60?(t>.62?K.road[0]:t>.36?K.road[1]:K.road[2]):l<.72?K.road[3]:g>.6?K.verge[0]:g>.35?K.verge[1]:K.verge[2];if(Math.abs(a)>4.45+w)x.fillStyle=g>.5?K.verge[1]:K.verge[2];x.fillRect(i,j,1,1)}});
  const rt=shared?.rt??crisp(new THREE.CanvasTexture(road));rt.wrapT=THREE.RepeatWrapping;rt.anisotropy=4;
  const P=[],UV=[],I=[];let n=0;for(let s=S0;s<=S1;s+=1.5){for(const e of[-1,1]){const p=at(s,e*W/2);P.push(p.x,.02,p.z);UV.push((e+1)/2,s/U)}if(n){const k=n*2;I.push(k-2,k-1,k,k-1,k+1,k)}n++}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setIndex(I);const rm=new THREE.Mesh(g,fogged(rt,{side:2}));rm.frustumCulled=false;home.add(rm);
  if(!shared){
  const gt=crisp(new THREE.CanvasTexture(canvas(160,160,x=>{for(let j=0;j<160;j++)for(let i=0;i<160;i++){const v=vn(i/20,j/20,8,8);x.fillStyle=v>.6?K.ground[0]:v>.36?K.ground[1]:K.ground[2];x.fillRect(i,j,1,1)}})));gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(140,140);const gp=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),fogged(gt));gp.rotation.x=-Math.PI/2;gp.position.set(scale*48,-.02,scale*33);scene.add(gp);
  // sky, clouds and far hills on a drum that travels with you, so they swing past as the road turns
  const SW=1536,SH=220,sky=canvas(SW,SH,x=>{const st=[0,.42,.70,1].map((q,i)=>[q,K.sky[i]]);for(let j=0;j<SH;j+=4){const t=Math.round(j/SH*40)/40;let i=0;while(i<2&&t>st[i+1][0])i++;const u=(t-st[i][0])/(st[i+1][0]-st[i][0]);x.fillStyle=`rgb(${st[i][1].map((v,k)=>v+(st[i+1][1][k]-v)*u|0)})`;x.fillRect(0,j,SW,4)}
    for(let c=0;c<17;c++){const X0=c*92+sr(0,40),Y0=sr(26,110),z=sr(.5,1.2);x.fillStyle=K.cloud[0];x.fillRect(X0-22*z,Y0+4*z,46*z,3);x.fillStyle=K.cloud[1];for(const[a,b,r]of[[-14,2,7],[-5,-3,10],[7,-1,9],[16,3,6]])for(let j=-r*z;j<Math.min(r*z,5*z-b*z);j++){const q=Math.sqrt(Math.max(0,(r*z)**2-j*j));x.fillRect(X0+a*z-q|0,Y0+b*z+j|0,q*2|0,1)}}
    const w=k=>k*2*Math.PI/SW;if(lions){plains(x,SW,SH,w);return}if(trail==='penguins'){farIce(x,SW,SH,w);return}if(trail==='monkeys'){farJungle(x,SW,SH,w);return}if(trail==='turtles'){farBeach(x,SW,SH,w);return}if(trail==='owls'){farNight(x,SW,SH,w);return}for(let i=0;i<SW;i++){const a=Math.sin(w(i)*5)*9+Math.sin(w(i)*11+2)*5,b=Math.sin(w(i)*7+1)*7+Math.sin(w(i)*17)*3;x.fillStyle='#dcd79f';x.fillRect(i,SH-44+a|0,1,60);x.fillStyle='#c3cc86';x.fillRect(i,SH-26+b|0,1,60);const u=((i*1.0)%13)/13-.5,h=(9+7*Math.abs(Math.sin((i/13|0)*12.9)))*Math.max(0,1-Math.abs(u)*2.2);x.fillStyle='#a5b772';x.fillRect(i,SH-15+b*.4-h|0,1,60)}});
  const dt=crisp(new THREE.CanvasTexture(sky),false);dt.wrapS=THREE.RepeatWrapping;const drum=new THREE.Mesh(new THREE.CylinderGeometry(120,120,118,48,1,true),new THREE.MeshBasicMaterial({map:dt,side:THREE.BackSide,fog:false,depthWrite:false}));drum.renderOrder=-5;drum.position.y=50;scene.add(drum);shared=shades[trail]={rt,drum,gp}}
  const drum=shared.drum;
  // scenery in blocks of 40 metres, shown only when near
  const blocks=[],put=(s,name,x,z,size=1,flip=1,f=0,y=0)=>{const k=endless?Math.floor(((s%RING)+RING)%RING/40):Math.max(0,Math.floor((s+PAD)/40)),b=blocks[k]??={};(b[name]??=[]).push([x,z,size,flip,f,y])};
  const side=(s,lat,name,size,r=0)=>{const p=at(s,lat);if(r&&!clear(p.x,p.z,r))return;put(s,name,p.x,p.z,size,sr()<.5?-1:1)};
  if(lions)savanna({side,put,endless});else if(trail==='penguins')tundra({side,put,endless,home,S0,S1});else if(trail==='monkeys')jungle({side,put,endless,home,S0,S1});else if(trail==='turtles')beach({side,put,endless,home,S0,S1});else if(trail==='owls')night({side,put,endless});else{
  const trees=['tree0','tree3','tree1','tree0','tree2','tree3'];
  const a0=q=>endless?0:q,a1=q=>endless?RING:LENGTH+q;
  for(let s=a0(-34);s<a1(46);s+=5.4)for(const e of[-1,1]){const end=!endless&&s>LENGTH-6;side(s+sr(-1.3,1.3),e*(sr(4.7,6.2)+(end?3:0)),pick(trees),sr(.86,1.1),4.2);side(s+sr(-2,2),e*sr(9.5,13),pick(trees),sr(.9,1.25),7);if(sr()<.75)side(s+sr(-2,2),e*sr(16,24),pick(trees),sr(1,1.4),11)}
  for(let s=a0(-20);s<a1(4);s+=3.4){const e=sr()<.5?-1:1,k=sr();side(s,e*sr(3.3,4.0),k<.42?'mush':k<.80?'bush':k<.88?'post':k<.95?'sign':'mush',k<.42?sr(.6,1):k<.8?sr(.55,.85):.95,3.0)}
  for(let s=8;s<a1(0);s+=27)side(s+sr(-3,3),(s/27|0)%2?3.15:-3.15,'lamp',1.05);
  for(let s=a0(-24);s<a1(6);s+=.42){const k=sr(),e=sr()<.5?-1:1;side(s,k<.5?e*(LANE/2+sr(-.10,.10)):e*sr(2.75,4.3),pick(['g0','g1','g2']),sr(.7,1.25));if(sr()<.10)side(s,e*sr(2.85,4.4),pick(['f0','f1','f2']),sr(.8,1.2))}
  }
  if(!endless){const p=at(LENGTH+8.5,0);put(LENGTH+8,{lions:'den',penguins:'harbor',monkeys:'treehouse',turtles:'shellhouse',owls:'hollowtree'}[trail]||'cottage',p.x,p.z,1.12)}
  const all={...S,...sm};blocks.forEach((b,k)=>{const gr=new THREE.Group();for(const[name,L]of Object.entries(b)){const sh=all[name],m=sh.mesh(L.length);L.forEach(([x,z,size,flip,f,y],i)=>{m.geometry.attributes.aPos.setXYZ(i,x,y-sh.sink*size,z);m.geometry.attributes.aData.setXYZW(i,f,flip,size,0)});gr.add(m)}gr.userData.k=k;home.add(gr);blocks[k]=gr});
  const nb=RING/40;return{home,trail,show(on){home.visible=on;if(on)for(const k in shades){const v=k===trail;shades[k].drum.visible=shades[k].gp.visible=v;if(v){NIGHT.on.value=trail==='owls'?1:0;FOG.set(K.fog);scene.fog.color.set(K.fog)}}},see(s,cam){const k=endless?(((s%RING)+RING)%RING)/40:(s+PAD)/40;for(const b of blocks)if(b){let d=b.userData.k-k;if(endless)d=((d+2)%nb+nb)%nb-2;b.visible=d>-1.4&&d<2.4}drum.position.x=cam.x;drum.position.z=cam.z}}}

// far away on the savanna: a snowy mountain, flat red hills, and a line of umbrella trees
function plains(x,SW,SH,w){const R=(a,b,c,d,f)=>{x.fillStyle=f;x.fillRect(a|0,b|0,c,d)};
  for(const[cx,h,wd]of[[250,74,150],[1050,58,120]])for(let i=-wd;i<wd;i++){const t=Math.abs(i)/wd,top=h*Math.max(0,Math.min(1,(1-t)*1.35))**1.35+Math.sin(i*.31)*1.6+Math.sin(i*.13)*2,y=SH-18-top;R(cx+i,y,1,90,i<0?'#c9b0a8':'#b89c9c');if(top>h*.70)R(cx+i,y,1,(top-h*.70)*(.8+.35*Math.sin(i*.7)),i<0?'#fff8ea':'#ecdfd8')}
  for(let i=0;i<SW;i++){const m=q=>Math.max(0,Math.min(1,Math.sin(w(i)*q)*4)),a=22*m(4)+9*m(9);R(i,SH-20-a,1,90,'#dfae78');if(a>4&&i%5<2)R(i,SH-18-a,1,a*.6,'#d09c68');const b=Math.sin(w(i)*7+1)*4+Math.sin(w(i)*17)*2;R(i,SH-18+b,1,60,'#e8c27a');R(i,SH-9+b*.5,1,60,'#d9b05e')}
  for(let c=0;c<44;c++){const X=c*35+sr(0,22),y=SH-12+Math.sin(w(X)*7+1)*3,h=sr(9,17),l=sr(9,16);R(X,y-h,1,h+3,'#8a6a40');R(X-l*.35,y-h+2,1,2,'#8a6a40');R(X-l,y-h-2,l*2,3,'#8f8a4a');R(X-l*.6,y-h-4,l*1.2,2,'#a09a56')}}
// dressing the savanna: walls of tall grass, then nothing but plains
function savanna({side,put,endless}){const a0=q=>endless?0:q,a1=q=>endless?RING:LENGTH+q,near=s=>!endless&&s>LENGTH-14;
  for(let s=a0(-34);s<a1(40);s+=1.35)for(const e of[-1,1]){if(near(s))continue;
    if(!plain(s)){side(s+sr(-.5,.5),e*sr(4.1,4.7),pick(['tall0','tall0','tall2']),sr(.75,1.0),3.6);side(s+sr(-.5,.5),e*sr(5.6,7.2),pick(['tall1','tall0']),sr(.9,1.2),5);if(sr()<.55)side(s+sr(-.6,.6),e*sr(8.4,11),'tall1',sr(1,1.35),7.5)}
    else if(sr()<.16)side(s,e*sr(4.4,16),'tall2',sr(.6,.9),4)}
  for(let s=a0(-30);s<a1(46);s+=11)for(const e of[-1,1]){const open=plain(s),k=sr();if(near(s)&&s<LENGTH+16)continue;
    if(open){if(k<.34)side(s+sr(-3,3),e*sr(7,13),pick(['dead0','dead1']),sr(.8,1.1),6);else if(k<.52)side(s+sr(-3,3),e*sr(4.6,8),'termite',sr(.85,1.25),4.2);else if(k<.60)side(s,e*sr(14,20),'baobab',sr(1.1,1.4),12);if(sr()<.55)side(s+sr(-4,4),e*sr(20,44),pick(['acacia0','acacia1']),sr(1,1.35),17)}
    else{if(k<.72)side(s+sr(-3,3),e*sr(7.5,12),pick(['acacia0','acacia1','acacia0']),sr(.95,1.2),6.8);else side(s+sr(-3,3),e*sr(6.5,9),pick(['dead0','dead1']),sr(.85,1.05),5.6);if(sr()<.5)side(s+sr(-4,4),e*sr(15,24),pick(['acacia1','baobab']),sr(1,1.3),12)}}
  for(let s=a0(-24);s<a1(6);s+=.5){const k=sr(),e=sr()<.5?-1:1;side(s,k<.5?e*(LANE/2+sr(-.10,.10)):e*sr(2.75,4.2),pick(['y0','y1','y2']),sr(.6,1.15));if(plain(s)&&sr()<.6)side(s,e*sr(4.4,15),pick(['y0','y2']),sr(.9,1.6))}}

// far away on the tundra: northern lights over a line of icebergs
function farIce(x,SW,SH,w){const R=(a,b,c,d,f)=>{x.fillStyle=f;x.fillRect(a|0,b|0,c,d)};
  for(let i=0;i<150;i++)R(sr(0,SW),sr(0,150),1,1,sr()<.3?'#ffffff':'#b8c8f4');
  x.globalCompositeOperation='lighter';for(const[c,y0,k,p]of[['64,240,170',112,3,0],['70,200,240',134,5,1.7],['150,110,240',92,4,4]])for(let i=0;i<SW;i+=2){const y=y0+Math.sin(w(i)*k+p)*20+Math.sin(w(i)*k*3+p)*7,h=36+20*Math.sin(w(i)*(k*7)+p),q=.5+.5*Math.sin(w(i)*(k-1)+p*2);for(let j=0;j<h;j+=3)R(i,y-j,2,3,`rgba(${c},${(.40*q*(1-j/h)).toFixed(3)})`);R(i,y+3,2,2,`rgba(${c},${(.16*q).toFixed(3)})`)}
  x.globalCompositeOperation='source-over';
  for(let i=0;i<SW;i++){const a=Math.sin(w(i)*4)*8+Math.sin(w(i)*9+1)*6;R(i,SH-40-a,1,90,'#b9b4dc')}
  for(let c=0;c<26;c++){const X=c*59+sr(0,30),l=sr(16,42),h=sr(14,44),flat=sr()<.4,k=sr(.25,.75);for(let i=-l;i<l;i++){const t=(i+l)/(2*l),up=flat?Math.min(1,Math.min(t,1-t)*7):t<k?t/k:(1-t)/(1-k),y=SH-18-h*up+((i/5|0)%2);R(X+i,y,1,90,t<k?'#e4ecfc':'#a9bfe6');if(up>.3)R(X+i,y,1,3,'#ffffff')}}
  for(let i=0;i<SW;i++){const b=Math.sin(w(i)*7+1)*4+Math.sin(w(i)*17)*2;R(i,SH-18+b,1,60,'#dbe2f6');R(i,SH-9+b*.5,1,60,'#e9effb')}}
// dressing the tundra
let water;
function tundra({side,put,endless,home,S0,S1}){const a0=q=>endless?0:q,a1=q=>endless?RING:LENGTH+q,near=s=>!endless&&s>LENGTH-26,sea=s=>endless||s<LENGTH-30?shore(s):0;
  water??=(()=>{const t=crisp(new THREE.CanvasTexture(canvas(128,128,x=>{x.fillStyle='#3f86bc';x.fillRect(0,0,128,128);for(let i=0;i<70;i++){const X=sr(0,128),Y=sr(0,128),l=sr(6,22);x.fillStyle=pick(['#4a94c8','#377bb0','#62aad8']);for(const o of[0,-128]){x.fillRect((X+o)|0,Y|0,l|0,2);x.fillRect((X+4+o)|0,(Y+2)|0,l*.6|0,1)}}})));t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
  const strip=(f,mat)=>{const P=[],U=[],I=[];let on=false;for(let s=S0;s<=S1;s+=1.5){const e=sea(s);if(!e){on=false;continue}const[a,b]=f(s,e),p=at(s,e*a),q=at(s,e*b),n=P.length/3;P.push(p.x,mat.userData.y,p.z,q.x,mat.userData.y,q.z);U.push(p.x/9,p.z/9,q.x/9,q.z/9);if(on)I.push(n-2,n-1,n,n-1,n+1,n);on=true}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);const m=new THREE.Mesh(g,mat);m.frustumCulled=false;home.add(m)};
  const edge=s=>{const k=((s+PAD)%180+180)%180,q=Math.min(k-92,172-k);return 5.0+Math.max(0,9-q)*1.5+.35*Math.sin(s*.7)+.2*Math.sin(s*1.9)},wide=(s,e)=>{let w=edge(s)+1;for(;w<36;w+=2){const p=at(s,e*w);if(!clear(p.x,p.z,Math.min(w-1.5,9)))break}return Math.max(edge(s)+1,w-2)};
  const mk=(o,y)=>{const m=new THREE.MeshBasicMaterial({side:2,...o});m.userData.y=y;return m};
  strip((s,e)=>[edge(s),wide(s,e)],mk({map:water},.0));strip((s,e)=>[edge(s)-.45,edge(s)+.12],mk({color:'#ffffff'},.03));strip((s,e)=>[edge(s)+.12,edge(s)+.6],mk({color:'#9fdcf0'},.025));
  const land=(s,lat,...a)=>{if(sea(s)!==Math.sign(lat))side(s,lat,...a)};
  for(let s=a0(-34);s<a1(46);s+=6)for(const e of[-1,1]){if(near(s)&&s<LENGTH+16)continue;const k=sr();
    if(sea(s)===e){if(k<.30)side(s,e*sr(15,24),pick(['berg0','berg1']),sr(.55,.95),12);continue}
    if(k<.24)side(s+sr(-2,2),e*sr(4.6,7),'spikes',sr(.65,1.1),4);else if(k<.46)side(s+sr(-2,2),e*sr(5,9),'drift',sr(.8,1.3),4.4);else if(k<.60)side(s+sr(-2,2),e*sr(4.6,8),'rocks',sr(.7,1.1),4);else if(k<.66)side(s,e*sr(9,13),'igloo',sr(.95,1.15),7.5);
    if(sr()<.42)side(s+sr(-2,2),e*sr(14,34),pick(['berg0','berg1','berg0']),sr(.8,1.35),12);if(sr()<.4)side(s+sr(-2,2),e*sr(9,18),pick(['drift','spikes']),sr(1,1.6),7)}
  for(let s=10;s<a1(0);s+=24)land(s,(s/24|0)%2?3.3:-3.3,'flag',.95);
  for(let s=a0(-24);s<a1(6);s+=.8){const k=sr(),e=sr()<.5?-1:1;land(s,k<.4?e*(LANE/2+sr(-.10,.10)):e*sr(2.8,4.4),k<.75?'n0':'n1',sr(.6,1.2))}}

// far away in the jungle: layer on layer of treetops in the mist, sunbeams, and a couple of waterfalls
function farJungle(x,SW,SH,w){const R=(a,b,c,d,f)=>{x.fillStyle=f;x.fillRect(a|0,b|0,c,d)};
  const tops=(base,amp,size,cols,seed)=>{for(let i=0;i<SW;i++)R(i,SH-base+amp*.4,1,200,cols[1]);for(let c=0,X=0;X<SW;X+=size*.62,c++){const h=base+Math.sin(w(X)*5+seed)*amp+sr(-amp,amp)*.5,z=size*sr(.75,1.25);for(const o of[-SW,0,SW])for(let j=-z*.62;j<0;j++){const q=Math.sqrt(Math.max(0,z*z-(j/.62)**2));R(X+o-q,SH-h+j,q*2,1,j<-z*.34?cols[0]:cols[1]);if(j>-z*.2&&(j+c|0)%3===0)R(X+o-q*.6,SH-h+j,q*1.1,1,cols[2])}}};
  tops(66,9,34,['#a9d2a0','#9cc896','#92c08e'],0);
  tops(50,9,26,['#86ba78','#78ae6c','#6ea464'],2);
  for(const cx of[330,1130]){for(let i=-46;i<46;i++){const t=1-Math.abs(i)/46,h=30+52*Math.min(1,t*2.2)+Math.sin(i*.4)*2;R(cx+i,SH-h,1,h,i%9<2?'#90b090':'#9cbc9a');if(t>.05)R(cx+i,SH-h,1,6,'#7fb870')}for(let i=-11;i<11;i++){R(cx+i,SH-81,1,81,i%4===0?'#cfeef4':'#f4fdff')}for(let i=0;i<60;i++)R(cx+sr(-24,24),SH-sr(46,58),3,2,'#ffffff')}
  for(let c=0;c<60;c++){const X=c*26+sr(0,14),h=sr(40,74);R(X,SH-h,sr()<.4?3:2,h,'#7a9c68')}
  tops(28,7,19,['#66a358','#58964c','#4e8a44'],4);
  x.globalCompositeOperation='lighter';for(let c=0;c<16;c++){const X=c*96+sr(0,60),l=sr(8,22);for(let j=0;j<SH;j+=2){x.fillStyle=`rgba(255,246,190,${(.15*(1-j/SH)).toFixed(3)})`;x.fillRect(X-j*.45,j,l,2)}}x.globalCompositeOperation='source-over'}
// dressing the jungle: walls of big leaves, giants standing over them, and a roof of branches. Then a clearing, and a stream
let brook;
function jungle({side,put,endless,home,S0,S1}){const a0=q=>endless?0:q,a1=q=>endless?RING:LENGTH+q,near=s=>!endless&&s>LENGTH-16,g=s=>endless||s<LENGTH-34?glade(s):0;
  brook??=(()=>{const t=crisp(new THREE.CanvasTexture(canvas(128,128,x=>{x.fillStyle='#3f9c98';x.fillRect(0,0,128,128);for(let i=0;i<70;i++){const X=sr(0,128),Y=sr(0,128),l=sr(6,22);x.fillStyle=pick(['#4cb0a8','#35908c','#6ac8bc']);for(const o of[0,-128]){x.fillRect((X+o)|0,Y|0,l|0,2);x.fillRect((X+4+o)|0,(Y+2)|0,l*.6|0,1)}}})));t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
  const strip=(f,mat,y)=>{const P=[],U=[],I=[];let on=false;for(let s=S0;s<=S1;s+=1.5){const e=g(s),v=e?f(s,e):null;if(!v){on=false;continue}const p=at(s,e*v[0]),q=at(s,e*v[1]),n=P.length/3;P.push(p.x,y,p.z,q.x,y,q.z);U.push(p.x/9,p.z/9,q.x/9,q.z/9);if(on)I.push(n-2,n-1,n,n-1,n+1,n);on=true}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);const m=new THREE.Mesh(G,new THREE.MeshBasicMaterial({side:2,...mat}));m.frustumCulled=false;home.add(m)};
  const shape=s=>{const k=((s+PAD)%160+160)%160,q=Math.min(k-100,160-k),w=2.9*Math.min(1,q/9)*(1+.12*Math.sin(s*.5)),mid=9.4+.8*Math.sin(s*.21);return w>.3?[mid-w,mid+w]:null},wider=o=>s=>{const v=shape(s);return v&&[v[0]-o,v[1]+o]};
  strip(wider(.75),{color:'#d8c088'},.003);strip(wider(.22),{color:'#c8f0e4'},.008);strip(shape,{map:brook},.013);
  const big=['kapok0','kapok1','kapok0'],bank=(s,e,x)=>{const v=g(s)===e&&shape(s);return v&&x>v[0]-1.4&&x<v[1]+1.4};
  const set=(s,e,x,...a)=>{if(!bank(s,e,x))side(s,e*x,...a)};
  for(let s=a0(-34);s<a1(44);s+=1.9)for(const e of[-1,1]){if(near(s)&&s<LENGTH+12)continue;const open=glade(s)&&!near(s);
    if(!open){const k=sr();set(s+sr(-.6,.6),e,sr(4.0,4.6),k<.46?'fern':k<.80?'leafy0':k<.93?'leafy1':'heli',sr(.62,.86),3.5);set(s+sr(-.6,.6),e,sr(5.2,7.4),pick(['leafy1','leafy0','leafy1','fern']),sr(1.0,1.5),4.6);if(sr()<.6)set(s+sr(-.6,.6),e,sr(8.5,13),pick(['leafy1','leafy0']),sr(1.4,2.1),7.5)}
    else{const k=sr();if(k<.34)set(s,e,sr(4.2,6.2),k<.10?'heli':k<.24?'fern':'mossrock',sr(.6,.95),3.6);if(sr()<.5)set(s+sr(-.6,.6),e,sr(13.6,18),pick(['leafy1','leafy0','heli']),sr(1.2,1.9),9)}}
  for(let s=a0(-30);s<a1(50);s+=7.2)for(const e of[-1,1]){if(near(s)&&s<LENGTH+15)continue;const open=glade(s)&&!near(s);
    if(!open){side(s+sr(-2,2),e*sr(6.4,8.4),pick(big),sr(.82,1.05),5.8);if(sr()<.8)side(s+sr(-3,3),e*sr(12,19),pick(big),sr(.95,1.25),10)}
    else{if(sr()<.42)set(s+sr(-2,2),e,sr(5.6,7),'palm',sr(.9,1.15),5);side(s+sr(-2,2),e*sr(17,24),pick(big),sr(1,1.25),13)}}
  for(let s=a0(-20);s<a1(-20);s+=8.5){const k=((s+PAD)%160+160)%160;if(!endless&&s>LENGTH-22||k>97&&k<158)continue;const p=at(s,sr(-1.2,1.2));put(s,pick(['canopy0','canopy0','canopy1']),p.x,p.z,sr(1.15,1.4),sr()<.5?-1:1,0,sr(5.5,6.5))}
  for(let s=14;s<a1(-20);s+=46)side(s,(s/46|0)%2?3.35:-3.35,'sign2',.95);
  for(let s=a0(-24);s<a1(6);s+=.55){const k=sr(),e=sr()<.5?-1:1;side(s,k<.42?e*(LANE/2+sr(-.10,.10)):e*sr(2.8,4.1),pick(['j0','j1','j0']),sr(.6,1.15));if(sr()<.07)side(s,e*sr(2.9,4),pick(['f1','f2','f0']),sr(.8,1.1))}}

// far away at the beach: the sea all the way round, islands, sails and a lighthouse
function farBeach(x,SW,SH,w){const R=(a,b,c,d,f)=>{x.fillStyle=f;x.fillRect(a|0,b|0,c,d)},H=SH-27;
  for(let i=0;i<SW;i++){const a=Math.sin(w(i)*6)*5+Math.sin(w(i)*13+1)*3;R(i,H-7-a,1,60,'#a8d6e4')}
  for(const[cx,l,h]of[[180,70,20],[640,46,14],[1010,86,26],[1390,40,12]]){for(let i=-l;i<l;i++){const t=1-(i/l)**2,y=h*Math.sqrt(t)+Math.sin(i*.35)*1.6;R(cx+i,H-y,1,y+8,'#7fbf9a');if(y>5)R(cx+i,H-y,1,3,'#98d2a6');R(cx+i,H-2,1,6,'#f6e4b4')}
    for(const o of[-l*.4,-l*.1,l*.3]){const b=H-h*.8;for(let j=0;j<13;j++)R(cx+o+j*.18,b-j,2,1,'#8a7a5a');for(let a=0;a<6;a++)for(let j=0;j<8;j++)R(cx+o+2+Math.cos(a*Math.PI/5)*j,b-13-Math.sin(a*Math.PI/5)*j*.6+j*j*.07,2,1,'#5fa678')}}
  for(let k=0;k<11;k++)for(let j=0;j<2;j++)R(842-3,H-14-k*3-j*2,j?7:7,3,(k>>1)%2?'#e8655a':'#fff8ee');R(837,H-49,11,3,'#7a4a4a');R(839,H-55,7,6,'#ffe68a');R(838,H-58,9,3,'#e8655a');
  for(let i=0;i<SW;i++)for(const[y,c]of[[0,'#4fb0dc'],[4,'#46a6d6'],[9,'#3f9ed0'],[15,'#58b6da']])R(i,H+y,1,60,c);
  for(let i=0;i<520;i++)R(sr(0,SW),H+sr(1,26),sr(2,9),1,sr()<.6?'#a8e2f2':'#ffffff');
  for(const[X,z,c]of[[80,1,'#ffffff'],[470,1.3,'#ffd86a'],[560,.8,'#ffffff'],[930,1,'#ff9a8a'],[1230,1.4,'#ffffff'],[1480,.9,'#ffd86a']]){for(let j=0;j<16*z;j++){const l=(16*z-j)*.55;R(X-l,H-2-j,l,1,c);R(X+1,H-2-j,l*.7,1,'#e8f4f8')}R(X-9*z,H-1,17*z,3,'#b0554a')}}
// dressing the beach: the sea, its foam, parasols and huts, and palms where the sand runs wide
let tide;
function beach({side,put,endless,home,S0,S1}){const a0=q=>endless?0:q,a1=q=>endless?RING:LENGTH+q,near=s=>!endless&&s>LENGTH-24,sea=s=>endless||s<LENGTH-30?coast(s):0;
  tide??=(()=>{const t=crisp(new THREE.CanvasTexture(canvas(128,128,x=>{x.fillStyle='#35aed0';x.fillRect(0,0,128,128);for(let i=0;i<80;i++){const X=sr(0,128),Y=sr(0,128),l=sr(6,24);x.fillStyle=pick(['#48c0dc','#2c9fc6','#8ce2ee']);for(const o of[0,-128]){x.fillRect((X+o)|0,Y|0,l|0,2);x.fillRect((X+4+o)|0,(Y+2)|0,l*.6|0,1)}}})));t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
  const k_=s=>((s+PAD)%160+160)%160,edge=s=>{const q=Math.min(k_(s)-32,160-k_(s));return 5.6+Math.max(0,9-q)*1.5+.4*Math.sin(s*.5)+.22*Math.sin(s*1.7)},wide=(s,e)=>{let w=edge(s)+1;for(;w<40;w+=2){const p=at(s,e*w);if(!clear(p.x,p.z,Math.min(w-1.5,9)))break}return Math.max(edge(s)+1,w-2)};
  const strip=(f,y,mat,roll)=>{const P=[],U=[],I=[];let on=0;for(let s=S0;s<=S1;s+=1.5){const e=sea(s);if(!e||on&&on!==e){on=0;if(!e)continue}const[a,b]=f(s,e),p=at(s,e*a),q=at(s,e*b),n=P.length/3;P.push(p.x,y,p.z,q.x,y,q.z);U.push(p.x/9,p.z/9,q.x/9,q.z/9);if(on)I.push(n-2,n-1,n,n-1,n+1,n);on=e}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({side:2,...mat}));m.frustumCulled=false;if(roll)m.onBeforeRender=()=>{const t=performance.now()/1000;tide.offset.set(Math.round((t*.03+.03*Math.sin(t*.7))*128)/128,Math.round(t*.018*128)/128)};home.add(m)};
  strip((s,e)=>[edge(s)-1.15,edge(s)+.2],.006,{color:'#dcb878'});strip((s,e)=>[edge(s)-.1,wide(s,e)],.010,{color:'#7fdce4'});strip((s,e)=>[edge(s)+1.5+.3*Math.sin(s*.9),Math.max(edge(s)+1.6,wide(s,e))],.014,{map:tide},1);strip(s=>[edge(s)-.42,edge(s)+.10],.018,{color:'#ffffff'});strip(s=>[edge(s)+1.25+.3*Math.sin(s*.9),edge(s)+1.55+.3*Math.sin(s*.9)],.020,{color:'#dff8fa'});
  const land=(s,e,x,...a)=>{if(sea(s)!==e||x<edge(s)-1.6)side(s,e*x,...a)};
  for(let s=a0(-34);s<a1(46);s+=5.4)for(const e of[-1,1]){if(near(s)&&s<LENGTH+14)continue;const k=sr(),j=sr(-1.6,1.6);
    if(sea(s)===e){if(k<.13)side(s,e*sr(17,27),'sail',sr(.8,1.2),14);else if(k<.24)side(s+j,e*sr(9,14),'searock',sr(.8,1.3),8);continue}
    const open=sea(s)===-e;
    if(k<.30)land(s+j,e,sr(5.2,7.6),pick(['sun0','sun1']),sr(.92,1.08),4.8);else if(k<.40)land(s+j,e,sr(4.6,6),'boards',1,4);else if(k<.48)land(s+j,e,sr(4,5),'bucket',1.1,3.6);else if(k<.55)land(s+j,e,sr(6,7.5),'icecream',1.05,5);else if(k<.61)land(s+j,e,sr(6,8),'guard',1.05,5.2);else if(k<.72)land(s+j,e,sr(5,7),'palm',sr(.95,1.2),4.6);
    if(open&&sr()<.75)land(s+sr(-1,1),e,sr(9.5,12),pick(['hut0','hut1']),sr(1,1.12),8);if(sr()<(open?.5:.85))land(s+sr(-2,2),e,sr(11,22),'palm',sr(1,1.45),9.5)}
  for(let s=a0(-24);s<a1(6);s+=.8){const k=sr(),e=sr()<.5?-1:1;if(k<.30)side(s,e*(LANE/2+sr(-.10,.10)),pick(['h0','h1','h2']),sr(.7,1.05));else land(s,e,sr(2.9,4.6),k<.52?pick(['h0','h1','h2']):pick(['d0','d1','d0']),sr(.6,1.1))}}

// far away at night: stars, a big moon, hills asleep, and here and there somebody still up
function farNight(x,SW,SH,w){const R=(a,b,c,d,f)=>{x.fillStyle=f;x.fillRect(a|0,b|0,c,d)};
  for(let i=0;i<520;i++){const X=sr(0,SW),Y=sr(0,170);R(X,Y,1,1,pick(['#ffffff','#c8d0ff','#8f9ae0','#ffe9b8']))}
  for(let i=0;i<700;i++){const X=sr(0,SW),Y=62+Math.sin(w(X)*2+1)*34+(sr(-1,1)+sr(-1,1))*13;R(X,Y,sr()<.2?2:1,1,pick(['#4a52a0','#5a62b4','#7a82d0']))}
  for(let i=0;i<26;i++){const X=sr(0,SW)|0,Y=sr(8,130)|0;R(X-1,Y,3,1,'#dfe4ff');R(X,Y-1,1,3,'#dfe4ff');R(X,Y,1,1,'#ffffff')}
  for(const cx of[150,918]){const cy=126,r=23;for(let j=-46;j<46;j++)for(let i=-46;i<46;i++){const q=Math.hypot(i,j);if(q>r&&q<46){const a=q<30?.20:q<38?.11:.05;R(cx+i,cy+j,1,1,`rgba(255,240,190,${a})`)}else if(q<=r)R(cx+i,cy+j,1,1,Math.hypot(i+6,j+5)<r-3?'#fff6d2':'#f2e2ac')}for(const[a,b,c]of[[-9,-6,4],[5,2,5],[-3,10,3],[10,-10,3],[-14,5,2]])for(let j=-c;j<=c;j++){const q=Math.sqrt(c*c-j*j)|0;R(cx+a-q,cy+b+j,q*2+1,1,'#e6d398')}}
  for(let i=0;i<SW;i++){const a=Math.sin(w(i)*4)*9+Math.sin(w(i)*9+2)*6;R(i,SH-46-a,1,90,'#343c80')}
  for(let i=0;i<SW;i++){const a=Math.sin(w(i)*7+1)*7+Math.sin(w(i)*15)*3,u=(i%11)/11-.5,h=(8+7*Math.abs(Math.sin((i/11|0)*12.9)))*Math.max(0,1-Math.abs(u)*2.1);R(i,SH-32-a-h,1,90,'#28306c')}
  for(let c=0;c<30;c++){const X=c*51+sr(0,34),Y=SH-26-sr(0,8);R(X-3,Y-3,7,6,'#1e2456');R(X-4,Y-5,9,2,'#1e2456');R(X-2,Y-6,5,1,'#1e2456');R(X-1,Y-1,2,2,'#ffd678');if(sr()<.5)R(X+2,Y-1,1,2,'#ffd678')}
  for(let i=0;i<SW;i++){const b=Math.sin(w(i)*9+3)*3,u=(i%8)/8-.5,h=(6+6*Math.abs(Math.sin((i/8|0)*7.7)))*Math.max(0,1-Math.abs(u)*2.1);R(i,SH-18+b-h,1,60,'#1f2658')}}
// dressing the night: tall pines and one or two bony old oaks, then a village with its lamps lit
function night({side,endless}){const a0=q=>endless?0:q,a1=q=>endless?RING:LENGTH+q,near=s=>!endless&&s>LENGTH-22;
  for(let k=endless?0:-1;;k++){const l=lampAt(k);if(l.s>a1(endless?-12:-12))break;side(l.s,l.e*l.x,'lamppost',1)}
  for(let s=a0(-34);s<a1(46);s+=3.6)for(const e of[-1,1]){if(near(s)&&s<LENGTH+14)continue;const v=village(s)&&!near(s),k=sr(),j=sr(-1.2,1.2);
    if(v){if(k<.26)side(s+j,e*sr(4.2,5.6),'nbush',sr(.75,1),4);else if(k<.36)side(s+j,e*sr(4,5),'pumpkins',1,3.6);if(sr()<.18)side(s+j,e*sr(11,17),pick(['pine0','pine1']),sr(.9,1.2),9)}
    else{if(k<.42)side(s+j,e*sr(4.9,7.6),pick(['pine1','pine0','pine1']),sr(.72,1.02),4.4);else if(k<.52)side(s+j,e*sr(5.4,7),'nightoak',sr(.85,1.05),4.8);else if(k<.68)side(s+j,e*sr(3.7,5),'glowmush',sr(.6,.95),3.4);else if(k<.82)side(s+j,e*sr(4,6),'nbush',sr(.7,1),3.8);if(sr()<.8)side(s+j,e*sr(8.5,19),pick(['pine0','pine1','pine0']),sr(.95,1.35),7.5)}}
  for(let s=a0(-30);s<a1(-20);s+=9.5)for(const e of[-1,1])if(village(s)&&sr()<.86)side(s+sr(-1.5,1.5),e*sr(8.2,10.4),pick(['house0','house1']),sr(1,1.18),7);
  for(let s=a0(-24);s<a1(6);s+=.62){const k=sr(),e=sr()<.5?-1:1;side(s,k<.42?e*(LANE/2+sr(-.10,.10)):e*sr(2.8,4.4),pick(['m0','m1','m0']),sr(.6,1.1));if(sr()<.06)side(s,e*sr(2.9,4),'f0',sr(.8,1))}}
