// The morning mail: one letter a day from somebody along the road, a small thing for him to carry, and a note to pin up afterwards.
// LETTERS is the order they arrive in. A letter only comes once its trail has had its first delivery.
//   from/lines/sign: the letter. art: the writer's portrait, [sheet, x, y, width, height]. it: what he carries. to: who is at the door, [picture, x, size, frames a second, which way it faces].
//   back: the thank-you note ({from, lines, art, crayon}). then: a second note the next morning. pay: fish that come with the note.
import * as THREE from 'three';
import {nameArt} from './intro.js';
const std=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.8,...o}),mesh=(g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,typeof m==='string'?std(m):m);o.position.set(x,y,z);return o},group=(...k)=>{const g=new THREE.Group();if(k.length)g.add(...k);return g};
const cyl=(a,b,h,n=18)=>new THREE.CylinderGeometry(a,b,h,n),ball=(r,n=14)=>new THREE.SphereGeometry(r,n,Math.ceil(n*.7)),box=(a,b,c)=>new THREE.BoxGeometry(a,b,c);

export const LETTERS=[
  {id:'socks',trail:'bears',from:n=>n.bears[1],art:['animals/bear1.png',22,6,56,44],paper:'#fff3dc',ink:'#7a3a2a',
   lines:n=>["I have been working very hard on these socks.",`Please deliver them to our baby, ${n.baby('bears')}.`,"We do live together, but I am a fan of the dramatic."],sign:n=>n.bears[1],it:'tiny socks',oops:'The socks floated down safely.',
   back:{from:n=>n.baby('bears'),art:['animals/baby-bears.png',28,14,56,44],paper:'#ffffff',crayon:['thnk u','for soks!','-baby bear']}},
  {id:'head',trail:'penguins',from:()=>'the snowmen',art:['world/snowman.png',11,0,56,44],paper:'#eaf4ff',ink:'#2a4a8a',
   lines:()=>["We're sorry about the snowball on Tuesday.","It was Gerald's head.","Mind lobbing it back?"],sign:()=>'The Snowmen',it:"Gerald's head",oops:'Gerald floated down safely. He would like to be held with two hands.',to:[['snowman',-1.5,.95,0,1],['snowman',1.5,1.05,0,-1]],
   back:{lines:()=>["Gerald says thank you.","He also says you ride too fast."],sign:()=>'The Snowmen'}},
  {id:'water',trail:'lions',from:()=>'the hippo',art:['world/hippo.png',8,2,56,44],paper:'#dff3ff',ink:'#5a3a7a',
   lines:()=>["I HAVE RUN OUT OF WATER.","Please bring some.","Tell no one."],sign:()=>'Hippo',it:'a bucket of water',oops:'Not a drop was spilled.',to:[['hippo',0,1,7,1]],pay:45,
   back:{lines:()=>["Lifesaver!","Your services are worth at least 45 fish."],sign:()=>'Hippo'}},
  {id:'pancakes',trail:'owls',from:()=>'the sleepwalking bear',art:['world/sleepbear.png',18,4,56,44],paper:'#e6e2ff',ink:'#3a3470',
   lines:()=>["Zzz...","two pancakes, please...","zzz."],sign:()=>'Zzz',it:'two pancakes',oops:'The pancakes floated down safely, butter side up.',to:[['sleepbear',0,1,4,-1]],
   back:{lines:()=>["I woke up with pancakes on my chest.","Best dream I've ever had."],sign:()=>'Bear'}},
  {id:'cake',trail:'bears',from:()=>'the very long dog',art:['world/dog.png',2,6,56,44],paper:'#ffe9d6',ink:'#8a4a1e',
   lines:()=>["Please take this cake to my back half.","It's his birthday too."],sign:()=>'Front Half',it:'a birthday cake',oops:'The cake floated down safely. One candle is still lit.',to:[['dog',0,1.02,2.4,-1]],
   back:{lines:()=>["He loved it.","The news just reached me."],sign:()=>'Front Half'}},
  {id:'card',trail:'monkeys',from:()=>'the sloth',art:['world/sloth.png',5,118,56,44],paper:'#eaf7d2',ink:'#4a5a24',
   lines:()=>["This is urgent."],sign:()=>'Sloth',late:'Postmarked last March',it:'a birthday card',oops:'The card floated down safely. There is no rush.',to:[['sloth',0,.92,2,1]],
   back:{lines:()=>["Thank"]},then:{lines:()=>["you."],sign:()=>'Sloth'}},
  {id:'book',trail:'owls',from:n=>n.owls.join(' and '),art:['animals/owl1.png',22,8,56,44],paper:'#f4e4f6',ink:'#6a2a6a',
   lines:()=>["The baby is still awake.","Do you have a very boring book?"],sign:()=>'The Owls',it:'A History of Gravel',oops:'The book floated down safely, which is the most exciting thing it has ever done.',
   back:{lines:()=>["The baby adored it.","Please don't send volume two."],sign:()=>'The Owls'}},
  {id:'goodbye',trail:'bears',from:()=>'the runaway cheese',art:['world/cheese.png',0,0,46,44],paper:'#fff0b8',ink:'#a8641c',
   lines:()=>["I'm never going back.","Please tell the cheese shop I'm happy."],sign:()=>'The Cheese',it:'a farewell letter',oops:'The letter floated down safely.',to:[['hog',-1.1,1.1,0,1],['hog',1.1,1.1,0,-1]],
   back:{from:()=>'the cheese shop',art:['world/hog.png',10,2,56,44],lines:()=>["We understand.","But the paninis have not been the same since."],sign:()=>'The Cheese Shop'}},
  {id:'board',trail:'turtles',from:()=>'Stork',art:['world/stork.png',48,6,56,44],paper:'#fffaf0',ink:'#3a2a58',
   lines:()=>["I'm too weak to carry my medicine.","It's shaped like a surfboard.","Don't ask."],sign:()=>'Stork',it:"Stork's medicine",oops:'The medicine floated down safely. It seems to like the water.',to:[['stork',0,1.05,0,1]],
   back:{lines:()=>["Feeling better.","Not well enough to work, though.","Cough."],sign:()=>'Stork'}},
  {id:'scraps',trail:'owls',from:()=>'the raccoon',art:['world/raccoon.png',18,0,56,44],paper:'#e4e8ee',ink:'#3a4458',
   lines:()=>["Please bring me the best scraps you can find."],sign:()=>'Raccoon',it:'food scraps',oops:'The scraps floated down safely. The smell did not.',to:[['raccoon',-.9,1.15,9,1],['raccoon',.9,1.05,9,-1]],
   back:{lines:()=>["Thank you, we had a great dinner.","The litter was absolutely delicious."],sign:()=>'Raccoon'}}];
export const letterOf=id=>LETTERS.find(l=>l.id===id);

// ---------- the things he carries. They ride on his back, so each is built to read from behind: x is the way he is going, z is across ----------
const THING={
  socks(){const g=group();for(const[z,c,t]of[[-.115,'#e8453c',.10],[.115,'#3f8fd8',-.10]]){const s=group();for(let i=0;i<5;i++)s.add(mesh(cyl(.070,.070,.052,14),i%2?'#fff6e2':c,0,.17-i*.052,0));const f=mesh(ball(.078),c,-.045,-.085,0);f.scale.set(1.35,.85,1);s.add(f,mesh(ball(.045),'#fff6e2',-.13,-.09,0));s.position.z=z;s.rotation.x=t;g.add(s)}return g},
  head(){const w=std('#f4f8ff'),k='#23202c',g=group(mesh(ball(.215,20),w)),X=-1;for(const z of[-.075,.075])g.add(mesh(ball(.030,8),k,X*.192,.055,z));const n=mesh(new THREE.ConeGeometry(.036,.20,10),'#f08a2c',X*.28,-.005,0);n.rotation.z=Math.PI/2;g.add(n);for(let i=0;i<5;i++){const a=(i-2)*.36;g.add(mesh(ball(.017,6),k,X*(.186-.012*Math.abs(i-2)),-.085+.018*Math.abs(i-2)**1.4,Math.sin(a)*.13))}
    const h=mesh(cyl(.115,.155,.19),'#3f7fd0',0,.235,0);g.add(h,mesh(cyl(.165,.165,.022),'#2f62a4',0,.145,0));return g},
  water(){const g=group(mesh(cyl(.20,.15,.30,20),'#8fa6b8'),mesh(cyl(.206,.206,.030,20),'#5f7890',0,.145,0),mesh(cyl(.186,.186,.02,20),'#5fc4f0',0,.158,0),mesh(cyl(.178,.170,.030,20),'#5f7890',0,-.06,0));const t=mesh(new THREE.TorusGeometry(.185,.014,6,20,Math.PI),'#4a4e60',0,.15,0);t.rotation.y=Math.PI/2;g.add(t);for(const[z,y]of[[-.08,.20],[.05,.23],[.12,.19]])g.add(mesh(ball(.030,8),'#a8e2fb',-.03,y,z));return g},
  pancakes(){const g=group(mesh(cyl(.27,.20,.030,22),'#8fc4e8',0,-.10,0));for(const[y,r]of[[-.045,.215],[.030,.205]])g.add(mesh(cyl(r,r,.064,20),'#e0a04c',0,y,0),mesh(cyl(r*.93,r*.93,.068,20),'#f6cf86',0,y,0));g.add(mesh(cyl(.13,.13,.016,16),'#a8541c',0,.068,0),mesh(box(.085,.055,.085),'#ffe45c',0,.098,0));for(const z of[-.12,.02,.13])g.add(mesh(box(.02,.13,.045),'#a8541c',-.200,.0,z));return g},
  cake(){const g=group(mesh(cyl(.23,.23,.17,20),'#ff9fb8',0,-.06,0),mesh(cyl(.238,.238,.055,20),'#fffaf0',0,.045,0),mesh(cyl(.25,.25,.02,20),'#8fc4e8',0,-.15,0));for(let i=0;i<8;i++)g.add(mesh(ball(.034,8),'#fffaf0',Math.cos(i*.785)*.225,.005,Math.sin(i*.785)*.225));for(const[z,c]of[[-.11,'#3f8fd8'],[0,'#e8453c'],[.11,'#5fae48']])g.add(mesh(cyl(.016,.016,.13,8),c,0,.13,z),mesh(ball(.028,8),std('#ffc93c',{emissive:'#ff9a20',emissiveIntensity:.7}),0,.215,z));return g},
  card(){const g=group(mesh(box(.02,.44,.36),'#fffaf0'),mesh(box(.026,.38,.30),'#8fd46a'));const s=[[0,.07,.085,'#ff6f9a'],[-.01,-.03,.012,'#23202c']];g.add(mesh(ball(.085),s[0][3],-.02,.06,-.03),mesh(ball(.070),'#ffd23e',-.02,.02,.07),mesh(box(.03,.13,.012),'#23202c',-.004,-.09,-.03),mesh(box(.03,.12,.012),'#23202c',-.004,-.10,.06));g.rotation.x=.12;return g},
  book(){const c='#6f6a72';return group(mesh(box(.20,.44,.36),'#f6eeda'),mesh(box(.026,.48,.40),c,-.105,0,0),mesh(box(.026,.48,.40),c,.105,0,0),mesh(box(.23,.48,.03),c,0,0,-.19),mesh(box(.03,.09,.24),'#d8d2c4',-.112,.09,0),mesh(ball(.040,7),'#b8b2ac',-.12,-.08,-.06),mesh(ball(.050,7),'#a49e9a',-.12,-.10,.04),mesh(ball(.030,7),'#cac4bc',-.12,-.06,.10))},
  goodbye(){const g=group(mesh(box(.035,.30,.44),'#fff6e2'));for(const s of[-1,1]){const f=mesh(box(.012,.022,.27),'#c9ab82',-.022,.055,s*.105);f.rotation.x=s*-.60;g.add(f)}const h='#e8453c';g.add(mesh(ball(.036,8),h,-.028,-.005,-.026),mesh(ball(.036,8),h,-.028,-.005,.026));const c=mesh(new THREE.ConeGeometry(.058,.085,8),h,-.026,-.050,0);c.rotation.x=Math.PI;c.scale.x=.4;g.add(c);return g},
  board(){const b=mesh(ball(.5,22),'#c9965a');b.scale.set(.10,1.12,.40);const g=group(b);for(const y of[-.26,0,.26])g.add(mesh(new THREE.TorusGeometry(1,.09,6,22).rotateX(Math.PI/2).scale(.056,.13,.205*Math.sqrt(1-(y/.56)**2)),'#e8453c',0,y,0));g.add(mesh(box(.02,.15,.15),'#fffaf0',-.052,.13,0),mesh(box(.03,.10,.032),'#e8453c',-.054,.13,0),mesh(box(.03,.032,.10),'#e8453c',-.054,.13,0));return g},
  scraps(){const g=group(mesh(cyl(.205,.165,.27,10),'#b98a54',0,-.04,0),mesh(cyl(.212,.205,.03,10),'#d8ac74',0,.10,0));const w='#f4f0e2';g.add(mesh(cyl(.013,.013,.22,6),w,0,.20,-.08));for(const y of[.17,.215,.26])g.add(mesh(box(.02,.016,.10),w,0,y,-.08));g.add(mesh(ball(.035,8),w,0,.31,-.08));const a=mesh(cyl(.050,.050,.07,10),'#fff0c8',0,.18,.05);g.add(a,mesh(cyl(.075,.052,.03,10),'#d8342c',0,.22,.05),mesh(cyl(.052,.075,.03,10),'#d8342c',0,.14,.05));for(const s of[-1,0,1]){const p=mesh(ball(.05,8),'#ffd23e',-.04,.12,.13+s*.045);p.scale.set(.5,1.3,.5);p.rotation.x=s*.8;g.add(p)}return g}};
const made={};export const thing=id=>made[id]??=(()=>{const g=THING[id]();g.name='parcel';return g})();
// where it sits on him, and how big
export const SEAT={socks:[-.40,1.26,1.12],head:[-.42,1.27,1.05],water:[-.42,1.25,1.02],pancakes:[-.43,1.24,1.02],cake:[-.42,1.23,1.02],card:[-.42,1.28,1.05],book:[-.42,1.27,.92],goodbye:[-.42,1.24,1.08],board:[-.42,1.42,.98],scraps:[-.42,1.22,1.02]};

// a small pixel picture of one of them, on its own
const shots={};export function picture(renderer,id){if(shots[id])return shots[id];const N=64,g=THING[id](),s=new THREE.Scene(),rt=new THREE.WebGLRenderTarget(N,N),buf=new Uint8Array(N*N*4),turn=new THREE.Group();turn.add(g);s.add(turn,new THREE.HemisphereLight(0xfffaf0,0xa89888,2.7));const l=new THREE.DirectionalLight(0xffe8c4,2.3);l.position.set(-2,5,6);s.add(l);turn.rotation.y=Math.PI/2+.42;s.updateMatrixWorld(true);
  const b=new THREE.Box3().setFromObject(turn),c=b.getCenter(new THREE.Vector3()),z=b.getSize(new THREE.Vector3()),r=Math.max(z.x,z.y)*.56,cam=new THREE.OrthographicCamera(-r,r,r,-r,.1,20);cam.position.set(c.x,c.y+1.6,c.z+8);cam.lookAt(c);
  renderer.setRenderTarget(rt);renderer.setClearColor(0,0);renderer.clear();renderer.render(s,cam);renderer.readRenderTargetPixels(rt,0,0,N,N,buf);renderer.setRenderTarget(null);rt.dispose();
  const k=document.createElement('canvas');k.width=k.height=N;const x=k.getContext('2d'),im=x.createImageData(N,N),on=(i,j)=>i>=0&&j>=0&&i<N&&j<N&&buf[((N-1-j)*N+i)*4+3]>127;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const p=(j*N+i)*4,q=((N-1-j)*N+i)*4;if(on(i,j)){for(let n=0;n<3;n++)im.data[p+n]=Math.min(255,Math.round(255*Math.pow(buf[q+n]/255,1/2.2)/18)*18);im.data[p+3]=255}else if(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1))im.data.set([35,21,46,255],p)}
  x.putImageData(im,0,0);return shots[id]=k}

// ---------- the page itself ----------
const CSS=`
#mail.letter{gap:16px}
#mail.letter>*{flex:none}
#page{position:relative;width:336px;max-width:calc((100vw - 32px)/var(--z,1));min-height:200px;padding:16px 16px 20px;color:#23152e;letter-spacing:0;text-align:left;box-shadow:0 -4px 0 #23152e,0 4px 0 #23152e,-4px 0 0 #23152e,4px 0 0 #23152e,0 12px 0 #23152e77;animation:flutter 1.15s cubic-bezier(.25,.7,.35,1) both}
#page.away{animation:pinup .5s ease-in both}
#page .who{float:right;margin:0 0 6px 10px;padding:5px;background:#fff;box-shadow:0 0 0 3px #23152e;transform:rotate(3deg)}
#page .who canvas,#page .gift canvas{display:block;image-rendering:pixelated}
#page .who canvas{background:#a4d2f0}
#page .ln{display:block;margin-bottom:-15px}#page .gap{display:block;height:10px}#page .sg{display:block;margin-top:14px}
#page .late{display:inline-block;margin-top:8px;padding:2px 8px 4px;border:3px solid #c8483a;color:#c8483a;font:400 27px/1 "Jersey 15",monospace;transform:rotate(-4deg);opacity:.85}
#gift{display:flex;align-items:center;gap:12px;font:400 34px/1.05 "Jersey 20",monospace;letter-spacing:0;text-align:left;min-height:96px}#gift canvas{display:block;image-rendering:pixelated}
#mail .two{display:contents}#mail .acts{display:flex;gap:10px;position:sticky;bottom:0;z-index:1}#mail .acts .do{min-width:0;padding:0 20px;min-height:52px}
#mail .do.alt{background:#a4d2f0;box-shadow:inset 0 0 0 2px #cfeafb}
@media(max-width:560px) and (max-height:730px){#mail.letter{gap:12px;padding:10px 16px}#page{zoom:.8;--z:.8}#gift{min-height:68px}#gift canvas:first-child:last-child,#gift canvas{zoom:.7}}
@media(max-width:560px) and (max-height:600px){#page{zoom:.76;--z:.76}}
@media(max-height:560px) and (min-width:561px){#mail.letter{flex-direction:row;flex-wrap:wrap;gap:12px 24px}#mail.letter h2{width:100%}#page{min-height:0}#mail .do{min-width:190px}#mail.letter .side{display:flex;flex-direction:column;align-items:center;gap:12px;align-self:flex-start;position:sticky;top:70px}#mail .acts{position:static}}`;
let styled=false;const style=()=>{if(styled)return;styled=true;const s=document.createElement('style');s.textContent=CSS;document.head.append(s)};
const portrait=([src,x,y,w,h],k=1)=>{const c=document.createElement('canvas');c.width=56;c.height=44;c.style.cssText=`width:${56*k}px;height:${44*k}px`;const i=new Image();i.onload=()=>c.getContext('2d').drawImage(i,x,y,w,h,(56-w)/2,0,w,h);i.src=src;return c};
// handwriting, broken into lines that fit; the first few leave room for the portrait
function write(lines,ink,wide,narrow,rows){const q=document.createElement('canvas').getContext('2d');q.font='400 14px "Courgette","Merienda",cursive';const len=t=>[...t].reduce((a,k)=>a+Math.round(q.measureText(k).width)+1,14),out=[];let n=0;
  for(const L of lines){let row='';const flush=()=>{const s=document.createElement('span');s.className='ln';s.append(nameArt(row,14,2,999,ink,null));out.push(s);n++;row=''};for(const w of L.split(' ')){const t=row?row+' '+w:w;if(row&&len(t)>(n<rows?narrow:wide)){flush();row=w}else row=t}flush();const g=document.createElement('span');g.className='gap';out.push(g)}out.pop();return out}
// a baby bear with a box of crayons
const ABC={t:[[[.5,.08],[.52,1]],[[.12,.40],[.88,.36]]],h:[[[.2,0],[.2,1]],[[.2,.62],[.5,.44],[.8,.60],[.82,1]]],n:[[[.2,.44],[.2,1]],[[.2,.62],[.5,.44],[.8,.60],[.82,1]]],k:[[[.2,0],[.2,1]],[[.82,.36],[.2,.72],[.88,1]]],u:[[[.16,.44],[.18,.86],[.45,1],[.8,.84]],[[.82,.42],[.82,1]]],f:[[[.85,.10],[.55,.04],[.45,.28],[.45,1]],[[.1,.46],[.82,.44]]],o:[[[.5,.42],[.16,.58],[.2,.92],[.55,1],[.86,.82],[.78,.50],[.48,.42]]],r:[[[.22,.44],[.24,1]],[[.24,.66],[.5,.46],[.82,.50]]],s:[[[.82,.50],[.40,.42],[.22,.60],[.74,.76],[.66,.98],[.16,.94]]],'!':[[[.5,0],[.48,.68]],[[.48,.95],[.5,1]]],'-':[[[.15,.70],[.85,.68]]],b:[[[.2,0],[.2,1]],[[.2,.56],[.6,.46],[.84,.72],[.6,1],[.2,.94]]],a:[[[.8,.50],[.42,.42],[.16,.70],[.38,1],[.8,.86]],[[.82,.44],[.86,1]]],y:[[[.16,.44],[.48,.92]],[[.86,.42],[.26,1.34]]],e:[[[.18,.72],[.84,.68],[.66,.44],[.24,.52],[.18,.84],[.48,1],[.84,.90]]]};
export function crayon(rows){const W=148,H=rows.length*34+30,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');let s=11;const R=()=>(s=s*16807%2147483647)/2147483647,COL=['#e8453c','#3f7fd0','#f08a2c','#3f9a48','#9a4fc0','#e85a9a'],dab=(a,b,f)=>{x.fillStyle=f;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if((i&&j?R()<.45:R()<.93))x.fillRect(Math.round(a)+i,Math.round(b)+j,1,1)},
    line=(p,X,Y,w,h,f)=>{for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[d,e]=p[i],n=Math.ceil(Math.hypot((d-a)*w,(e-b)*h)*1.3);for(let q=0;q<=n;q++){const u=q/n;dab(X+(a+(d-a)*u)*w+Math.sin(q*.9+X)*.35,Y+(b+(e-b)*u)*h+Math.cos(q*.7)*.35,f)}}};
  let n=0;rows.forEach((t,j)=>{let X=6+R()*6+(t[0]==='-'?26:0);const small=t[0]==='-',w=small?9.5:14,h=small?15:20;for(const k of t){if(k===' '){X+=w*.7;continue}const y=8+j*34+(R()-.5)*5,a=w*(.88+R()*.2),b=h*(.92+R()*.22),f=COL[n++%6];for(const q of ABC[k]||ABC.o)line(q,X,y,a,b,f);X+=(k==='!'?w*.7:w)+3}});
  // and a drawing of the socks
  const y=H-24;for(const[a,f]of[[16,'#e8453c'],[42,'#3f7fd0']]){line([[0,0],[0,.62],[-.55,.80],[-.45,1.05],[.55,1],[.5,0],[0,0]],a,y-4,12,20,f);line([[0,.3],[.5,.28]],a,y-4,12,20,f)}
  c.style.cssText=`width:${W*2}px;height:${H*2}px;display:block;image-rendering:pixelated;max-width:100%`;c.setAttribute('role','img');c.setAttribute('aria-label',rows.join(' '));return c}

const btn=(t,c)=>{const b=document.createElement('button');b.type='button';b.className=c;b.textContent=t;return b},cap=t=>t[0].toUpperCase()+t.slice(1);
// shows a letter (or, with note, the thank-you that follows it). Resolves true when the big button is pressed, false for the other one
export async function openPage({letter:L,note,names,shell,fx={},renderer,again,fish}){
  style();const N=note||L,art=N.art||L.art,from=(N.from||L.from)(names),m=shell(note?'A thank-you note':'A letter'),h=document.createElement('h2');m.classList.add('letter');h.textContent=again?cap(from):note?(note.crayon?`A note from ${from}!`:`A note from ${from}!`):`A letter from ${from}!`;
  try{await document.fonts.load('60px Courgette')}catch{}
  const p=document.createElement('div');p.id='page';p.style.background=N.paper||L.paper;const w=Math.min(336,(innerWidth-32)/(innerWidth>560?1:innerHeight<=600?.76:innerHeight<=730?.8:1))-32,who=document.createElement('span');who.className='who';who.append(portrait(art,1));p.append(who);
  if(N.crayon){p.append(crayon(N.crayon))}else{const ink=N.ink||L.ink,ls=N.lines(names);p.append(...write(ls,ink,w/2+4,w/2-42,3));if(N.sign){const s=document.createElement('span');s.className='sg';s.append(nameArt(N.sign(names),17,2,w/2,ink,null));p.append(s)}if(N.late){const q=document.createElement('span');q.className='late';q.textContent=N.late;p.append(q)}p.setAttribute('role','img');p.setAttribute('aria-label',ls.join(' ')+(N.sign?' '+N.sign(names):''))}
  const side=document.createElement('div');side.className='side two';if(!note||fish){const g=document.createElement('div');g.id='gift';if(note)g.append(fish);else{const c=document.createElement('canvas'),k=picture(renderer,L.id);c.width=c.height=64;c.getContext('2d').drawImage(k,0,0);c.style.cssText='width:96px;height:96px';const t=document.createElement('span');t.textContent=cap(L.it);g.append(c,t)}side.append(g)}
  const yes=btn(again?'Back':note?'Pin it up':'Deliver it','do'),no=note||again?null:btn('Later','do alt');const acts=document.createElement('div');acts.className='acts';if(no)acts.append(no);acts.append(yes);side.append(acts);m.append(h,p,side);(note?fx.happy:fx.flutter)?.();
  const r=await new Promise(y=>{yes.onclick=()=>y(true);if(no)no.onclick=()=>y(false);yes.focus({preventScroll:true})});if(note&&!again){p.classList.add('away');yes.onclick=null;await new Promise(r=>setTimeout(r,420))}m.remove();return r}
// the note as it looks pinned to the board
export function pinned(renderer,id){const L=letterOf(id),c=document.createElement('canvas');c.width=72;c.height=47;const x=c.getContext('2d');x.fillStyle=L.back.paper||L.paper;x.fillRect(0,0,72,47);x.fillStyle=(L.ink||'#3a2a58')+'66';for(const[y,w]of[[8,24],[14,20],[20,26],[26,16]])x.fillRect(5,y,w,1);x.imageSmoothingEnabled=false;x.drawImage(picture(renderer,id),0,0,64,64,31,3,40,40);c.style.cssText='width:100%;height:100%;display:block;image-rendering:pixelated';return c}
