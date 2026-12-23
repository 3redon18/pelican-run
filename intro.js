// The opening story: the pelican dreams among the stars and the player names everyone.
// runIntro({ready, titleOnly, sound, saved}): `ready` gives the pelican pictures once the model has loaded.
// titleOnly shows just the opening title. Resolves with {names, shout}.

const DARK='#150f26', TAU=Math.PI*2;
const rnd=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0], ease=t=>t*t*(3-2*t), clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// ---------- the animals: sculpted in 3D, then turned into pixels; each picture is a strip of frames ----------
const CAST=['bear0','bear1','lion0','lion1','penguin0','penguin1','monkey0','monkey1','turtle0','turtle1','owl0','owl1'];
const strip=(name,w,h)=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(Array.from({length:im.width/w},(_,i)=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,-i*w,0);return c}));im.onerror=no;im.src='animals/'+name+'.png'});
const loadCast=async()=>{const a=await Promise.all([...CAST.map(n=>strip(n,104,140)),strip('bundle',64,64),strip('bed',172,132),strip('wake',172,132)]),o={wake:a.pop(),bed:a.pop(),bundle:a.pop()};CAST.forEach((n,i)=>(o[n.slice(0,-1)]??=[]).push(a[i]));return o};

// cursive lettering as pixels: drawn tiny, made hard-edged, then enlarged
const SCRIPT='"Lobster","Kaushan Script",cursive';
export function lettering(text,px,scale,maxW,color,shade){
  const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});const font=()=>x.font=`400 ${px}px ${SCRIPT}`;font();while(px>9&&x.measureText(text).width>maxW-8){px--;font()}
  const w=c.width=Math.ceil(x.measureText(text).width)+8,h=c.height=Math.ceil(px*1.42)+4;font();x.textBaseline='alphabetic';x.fillStyle='#fff';x.fillText(text,4,Math.round(px*1.02)+1);
  const im=x.getImageData(0,0,w,h),d=im.data,on=new Uint8Array(w*h);for(let i=0;i<w*h;i++)on[i]=d[i*4+3]>105?1:0;const A=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&on[j*w+i],ink=rgb(color),dk=rgb(DARK),sh=shade&&rgb(shade);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){let o=null;if(A(i,j))o=ink;else if(sh&&(A(i,j-1)||A(i,j-2)))o=sh;else if(A(i-1,j)||A(i+1,j)||A(i,j-1)||A(i,j+1)||(sh&&(A(i,j-3)||A(i-1,j-2)||A(i+1,j-2))))o=dk;d.set(o?[...o,255]:[0,0,0,0],(j*w+i)*4)}
  x.putImageData(im,0,0);c.style.cssText=`position:static;inset:auto;flex:none;width:${w*scale}px;height:${h*scale}px;vertical-align:top`;c.setAttribute('aria-hidden','true');return c}

// names: each letter is drawn large, then averaged down to small, even pixels, with a clear gap and a dark edge.
// That keeps the open spaces inside letters like m and s from filling in.
export function nameArt(text,px,scale,maxW,color,edge=DARK){
  const Q=6,CUT=.56,GAP=1,q=document.createElement('canvas').getContext('2d',{willReadFrequently:true}),face=()=>q.font=`400 ${px*Q}px "Courgette","Merienda",cursive`,ch=[...text];let ws;
  const fit=()=>{face();ws=ch.map(k=>Math.round(q.measureText(k).width/Q)+GAP);return ws.reduce((a,b)=>a+b,14)};let w=fit();const least=px>14?14:9;while(px>least&&w>maxW){px--;w=fit()}
  const h=Math.ceil(px*1.5)+4,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),out=x.createImageData(w,h),on=new Uint8Array(w*h),ink=[...rgb(color),255],dk=edge?[...rgb(edge),255]:[0,0,0,0];let X=6;
  ch.forEach((k,n)=>{const W=ws[n]+14,mine=new Uint8Array(W*h);q.canvas.width=W*Q;q.canvas.height=h*Q;face();q.fillStyle='#fff';q.fillText(k,6*Q,Math.round(px*1.08+1)*Q);const d=q.getImageData(0,0,W*Q,h*Q).data;
    for(let j=0;j<h;j++)for(let i=0;i<W;i++){let t=0;for(let a=0;a<Q;a++)for(let b=0;b<Q;b++)t+=d[((j*Q+a)*W*Q+i*Q+b)*4+3];mine[j*W+i]=t>CUT*255*Q*Q?1:0}
    const A=(i,j)=>i>=0&&j>=0&&i<W&&j<h&&mine[j*W+i];
    for(let j=0;j<h;j++)for(let i=0;i<W;i++){const u=X-6+i,p=j*w+u;if(u<0||u>=w)continue;if(A(i,j)){out.data.set(ink,p*4);on[p]=1}else if(!on[p]&&(A(i-1,j)||A(i+1,j)||A(i,j-1)||A(i,j+1)))out.data.set(dk,p*4)}X+=ws[n]});
  x.putImageData(out,0,0);c.style.cssText=`position:static;inset:auto;flex:none;width:${w*scale}px;height:${h*scale}px`;c.setAttribute('aria-hidden','true');return c}

// boy or girl: a small blue sign and a small pink one, with no button behind them. The chosen one is bright and underlined. pick is told 'm' or 'f'
const SIGNS={m:['Boy','#5cb4ff',['......wwwww','........www','.......wwww','......ww.ww','..wwwww...w','.ww...ww...','ww.....ww..','ww.....ww..','ww.....ww..','.ww...ww...','..wwwww....']],f:['Girl','#ff8fc0',['..wwwww..','.ww...ww.','ww.....ww','ww.....ww','.ww...ww.','..wwwww..','...www...','.wwwwwww.','.wwwwwww.','...www...','...www...']]};
function signs(now,pick){const d=document.createElement('div');d.className='signs';d.setAttribute('role','group');d.setAttribute('aria-label','Boy or girl');
  for(const k of['m','f']){const[t,c,rows]=SIGNS[k],b=document.createElement('button'),v=document.createElement('canvas');b.type='button';b.dataset.k=k;b.setAttribute('aria-label',t);b.style.setProperty('--c',c);v.width=rows[0].length+2;v.height=rows.length+2;const x=v.getContext('2d');for(const[o,n]of[[DARK,1],[c,0]]){x.fillStyle=o;rows.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='w')x.fillRect(i+1-n,j+1-n,1+n*2,1+n*2)}))}v.style.cssText=`position:static;inset:auto;width:${v.width*2}px;height:${v.height*2}px`;b.append(v);b.onclick=()=>{set(k);pick(k)};d.append(b)}
  const set=k=>[...d.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));set(now);d.set=set;return d}

// ---------- page ----------
const CSS=`
#story{position:fixed;inset:0;z-index:5;background:#0c1a22;color:#fdf6e3;font:400 27px/1.15 "Jersey 15","VT323",ui-monospace,monospace;letter-spacing:1px;-webkit-font-smoothing:none;overflow:hidden;transition:opacity 1.1s}
#story canvas{image-rendering:pixelated}
#story>canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
#story .line{position:absolute;left:0;right:0;bottom:11%;margin:0 auto;padding:0 14px;max-width:640px;text-align:center;text-shadow:2px 2px 0 #0a0b18,-1px 0 0 #0a0b18,0 -1px 0 #0a0b18;transition:opacity .5s;pointer-events:none;text-wrap:balance}
#story .line p{margin:0 0 3px;font:400 34px/1.06 "Jersey 20","Jersey 15",monospace;letter-spacing:0;transition:opacity .7s}
#story .title{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-bottom:9vh;pointer-events:none;transition:opacity 1s}
#story .title h2{margin:0;height:auto;line-height:0}
#story .title p{margin:26px 0 0;font:400 34px/1.1 "Jersey 20","Jersey 15",monospace;letter-spacing:0;color:#dbe6f7;padding:0 24px;text-align:center;text-shadow:2px 2px 0 #0a0b18}
#story .skip{position:absolute;top:14px;left:12px;min-height:46px;padding:0 16px;background:none;color:#cbd4ea;font-size:27px;text-shadow:1px 1px 0 #0a0b18}
#ask{position:absolute;inset:auto 0 0;margin:0 auto;max-width:430px;padding:0 14px max(16px,env(safe-area-inset-bottom));transition:opacity .4s;text-align:center}
#ask h3{margin:0 0 10px;font:inherit;color:#d9dbf2;text-shadow:2px 2px 0 #0a0b18}
#story .signs{display:flex;gap:2px;flex:none}
#story .signs button{position:relative;width:44px;height:46px;display:grid;place-items:center;background:none}
#story .signs button[aria-pressed=false] canvas{opacity:.55}
#story .signs button[aria-pressed=true]::after{content:"";position:absolute;left:10px;right:10px;bottom:3px;height:3px;background:var(--c)}
#ask .row{display:flex;align-items:center;gap:8px;padding-right:4px}#ask .row #names{flex:1}
#names{display:flex;gap:10px;margin-bottom:10px}
#names button{flex:1;background:none;padding:0 4px 4px;min-height:88px;border-bottom:3px solid #56608f;opacity:.62}
#names button[aria-current=true]{border-color:#399fe6;opacity:1}
#names b{display:flex;justify-content:center;align-items:center;height:64px;overflow:hidden}
#names button[aria-current=true] b::after{content:"";display:inline-block;width:4px;height:28px;margin-left:2px;background:#6cc0ff;flex:none;animation:blink 1.1s steps(2) infinite}
@keyframes blink{50%{opacity:0}}
#names span{font-size:27px;line-height:1;color:#b7bfe4}
#keys{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px}
#keys button{min-height:42px;background:#1c2447b8;color:#c3cbff;font-size:27px;border-radius:8px}
#keys button:active{background:#399fe6;color:#15131c}
#card2{position:absolute;inset:auto 0 0;margin:0 auto;max-width:430px;padding:0 20px max(26px,env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;text-align:center;transition:opacity .5s}
#card2 p{margin:0;font:400 34px/1.06 "Jersey 20","Jersey 15",monospace;letter-spacing:0;text-shadow:2px 2px 0 #0a0b18,-1px 0 0 #0a0b18,0 -1px 0 #0a0b18}
#card2 .nm{display:flex;justify-content:center;min-height:62px;margin:2px 0;line-height:0;background:none}
#card2 .both{display:flex;align-items:center;gap:10px;margin:12px 0 18px}
#card2 .re{min-height:46px;padding:0 10px;color:#cbd4ea;background:none;text-decoration:underline;text-underline-offset:4px;text-shadow:1px 1px 0 #0a0b18}
#card2 .nx{width:100%;min-height:58px;background:#399fe6;color:#15131c;border-radius:12px;font:400 34px/1 "Jersey 20",monospace;letter-spacing:0;box-shadow:inset 0 0 0 2px #86caf8}
#card2 .nx:active{background:#2b86c8}
@media(min-aspect-ratio:5/4){#card2{width:46%;inset:0 4% 0 auto;justify-content:center;padding-bottom:0}}@media(max-height:560px){#card2 .both{margin:6px 0 12px}}
#acts{display:flex;gap:8px;margin-top:9px}
#acts button{flex:1;min-height:50px;padding:0 2px 2px;border-radius:12px;font:400 34px/1 "Jersey 20",monospace;letter-spacing:0;background:#a4d2f0;color:#15131c;box-shadow:inset 0 0 0 2px #cfeafb}
#acts #dice{flex:1.3}#acts #ok{background:#399fe6;box-shadow:inset 0 0 0 2px #86caf8}
@media(max-height:560px){#ask{max-width:760px}#keys{grid-template-columns:repeat(14,minmax(0,1fr))}#keys button{min-height:36px}#names button{min-height:58px}#names b{height:46px}#ask h3{margin-bottom:4px}#acts button{min-height:42px}#story .line{bottom:8%}}`;

const FAMILIES=[
  {id:'bear', say:['These two keep a cottage in the forest.','She has knitted eleven pairs of tiny socks.'],ask:'What are their names?',who:['Papa bear','Mama bear'],ideas:[['Bruno','Otis','Barnaby','Moss'],['Hazel','Juniper','Maple','Olive']]},
  {id:'lion', say:['He is a retired colonel. She has seen the world.','Neither of them has ever changed a diaper.'],ask:'And who are they?',who:['Papa lion','Mama lion'],ideas:[['Leopold','Duke','Rufus','Amari'],['Zuri','Goldie','Honey','Saffron']]},
  {id:'penguin',say:['These two look after the harbor, out on the ice,','sipping hot chocolate occasionally.'],ask:'What do their friends call them?',who:['Papa penguin','Mama penguin'],ideas:[['Percy','Frost','Monty','Waldo'],['Pearl','Opal','Winnie','Dot']]}];

// With deliver, it plays the scene before a delivery instead: the mailroom (deliver.stage), then the baby floating down.
// With finale, it plays the ending.
export function runIntro({ready,titleOnly,sound,saved,deliver,finale}){return new Promise(resolve=>{
  const root=document.createElement('div');root.id='story';root.innerHTML=`<style>${CSS}</style><canvas aria-hidden="true"></canvas>
   <div class="title"><h2 aria-label="Pelican Run"></h2><p>Loading</p></div><div class="line" aria-live="polite" style="opacity:0"></div><button class="skip" type="button" hidden>Skip</button>`;
  document.body.append(root);if(!deliver&&!finale)document.body.classList.add('title');
  const cv=root.querySelector('canvas'),x=cv.getContext('2d'),line=root.querySelector('.line'),title=root.querySelector('.title'),skip=root.querySelector('.skip');
  let art,bundle;
  const out={names:{...(saved?.names||{})},shout:saved?.shout||''};let touched=false,dead=false;

  // ---------- sky ----------
  let S=2,w=0,h=0,neb,stars=[],moon;
  function size(){S=Math.max(2,Math.round(Math.min(innerWidth,innerHeight)/190));w=Math.ceil(innerWidth/S);h=Math.ceil(innerHeight/S);cv.width=w;cv.height=h;x.imageSmoothingEnabled=false;
    stars=Array.from({length:Math.round(w*h/520)},()=>({x:Math.random()*w,y:Math.random()*h,z:Math.random()**2*.9+.1,p:rnd(0,TAU),c:pick(['#ffffff','#dfe9ff','#ffeccb','#bcd0ff'])}));neb=nebula()}
  function noise(n){const g=Float32Array.from({length:n*n},Math.random);return(u,v)=>{u*=n;v*=n;let i=u|0,j=v|0,f=ease(u-i),k=ease(v-j);const G=(a,b)=>g[(b%n)*n+a%n];return(G(i,j)*(1-f)+G(i+1,j)*f)*(1-k)+(G(i,j+1)*(1-f)+G(i+1,j+1)*f)*k}}
  function nebula(){const N=256,c=document.createElement('canvas');c.width=c.height=N;const q=c.getContext('2d'),im=q.createImageData(N,N),a=noise(4),b=noise(9),d=noise(24),pal=['#0a161d','#0d1d24','#11252c','#172338','#211f42','#2c2354','#392d69'].map(rgb);
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=i/N,v=j/N;let t=a(u,v)*.55+b(u,v)*.3+d(u,v)*.15;t=clamp((t-.3)*2.3)*6;const k=Math.min(6,Math.floor(t+((i+j)%2?.22:-.22)+.3)),o=pal[Math.max(0,k)],p=(j*N+i)*4;im.data.set([...o,255],p)}q.putImageData(im,0,0);return c}
  function makeMoon(){const R=78,c=document.createElement('canvas');c.width=c.height=R*2;const q=c.getContext('2d'),im=q.createImageData(R*2,R*2),a=noise(5),b=noise(14),pal=['#4d4a78','#7a78a6','#a9a9cd','#d2d3e6','#f2f0ea'].map(rgb),cr=Array.from({length:15},()=>[rnd(-.8,.8),rnd(-.8,.8),rnd(.05,.2)]);
    for(let j=0;j<R*2;j++)for(let i=0;i<R*2;i++){const u=(i-R+.5)/R,v=(j-R+.5)/R,r=u*u+v*v;if(r>1)continue;let t=.92-.5*clamp((u*.6+v*.75)*.9)-(a((u+1)/2.1,(v+1)/2.1)>.55?.2:0)+(b((u+1)/2.1,(v+1)/2.1)-.5)*.24-.18*r;for(const[cx,cy,s]of cr){const D=Math.hypot(u-cx,v-cy)/s;if(D<.8)t-=.16;else if(D<1&&u-cx+v-cy>0)t+=.16}
      im.data.set([...pal[clamp(Math.floor(t*5+((i+j)%2?.18:-.18)),0,4)],255],(j*R*2+i)*4)}q.putImageData(im,0,0);return c}
  moon={img:makeMoon(),y:9,ty:9,on:false};
  const drawTitle=()=>title.querySelector('h2').replaceChildren(lettering('Pelican Run',44,S,w-6,'#fff6dc','#7a5bc7'));
  size();drawTitle();const resized=()=>{size();drawTitle()};addEventListener('resize',resized);let redraw=()=>{};
  Promise.all([document.fonts?.load(`40px "Lobster"`),document.fonts?.load(`40px "Courgette"`)]).then(()=>{if(!dead){drawTitle();redraw()}}).catch(()=>{});

  // ---------- actors: positions are fractions of the screen ----------
  let stage=null,form=null,actors=[],rush=0,rushTo=0,ground=0,groundTo=0,fade=1,fadeTo=0,scroll=0,T=0,day=0,dayTo=0,road=0,stride=0,veil='#05070f';
  // sky colours from top to bottom, as night turns to morning; the last one matches the forest in the game
  const SKY=[[0,'#0a161d','#172338','#2c2354'],[.3,'#1d2450','#54407e','#a8588c'],[.55,'#4a6aa6','#e08f92','#ffc06e'],[1,'#8fc0cc','#c4d8bc','#e4e2b8']].map(([t,...c])=>[t,...c.map(rgb)]);
  const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),css=c=>`rgb(${c.map(v=>v|0).join()})`,tint=(a,b,c)=>{const A=rgb(a),B=rgb(b),C=rgb(c);return css(day<.5?blend(A,B,ease(day*2)):blend(B,C,ease(day*2-1)))};
  function dawn(){let i=0;while(i<SKY.length-2&&day>SKY[i+1][0])i++;const a=SKY[i],b=SKY[i+1],t=clamp((day-a[0])/(b[0]-a[0])),c=[1,2,3].map(n=>blend(a[n],b[n],t));
    x.globalAlpha=clamp(day*3.2);for(let y=0;y<h;y+=4){let u=Math.round(clamp(y/(h*.86))*22)/22;x.fillStyle=css(u<.55?blend(c[0],c[1],u/.55):blend(c[1],c[2],(u-.55)/.45));x.fillRect(0,y,w,4)}
    const sy=h*(1.02-.60*ease(clamp((day-.22)/.78))),sx=w*.74,r=17;x.fillStyle='#fff0bd';for(const[q,o]of[[3.4,.10],[2.3,.14],[1.5,.22]]){x.globalAlpha=o*clamp(day*2-.3);disc(sx,sy,r*q)}x.globalAlpha=clamp(day*3-.5);x.fillStyle=css(blend(rgb('#ff9a5a'),rgb('#fff6d0'),clamp(day*1.4-.4)));disc(sx,sy,r);x.globalAlpha=1}
  function disc(cx,cy,r){for(let j=-r|0;j<=r;j++){const q=Math.sqrt(Math.max(0,r*r-j*j))|0;x.fillRect(cx-q|0,cy+j|0,q*2+1,1)}}
  const actor=(o)=>{const a={x:.5,y:.4,a:0,ta:1,sp:1.4,ph:rnd(0,TAU),size:1,...o};a.tx??=a.x;a.ty??=a.y;actors.push(a);return a};
  function draw(dt){if(stage){stage.draw(x,w,h,dt);return}T+=dt;rush+=(rushTo-rush)*Math.min(1,dt*1.6);ground+=(groundTo-ground)*Math.min(1,dt*.9);fade+=(fadeTo-fade)*Math.min(1,dt*1.8);scroll+=dt*(3+rush*46);day+=clamp(dayTo-day,0,dt/8.5);
    const o=scroll*.35%256;for(let j=0;j*256<h+256;j++)for(let i=0;i*256<w;i++)x.drawImage(neb,i*256,Math.round(j*256-o));
    for(const s of stars){s.y-=dt*(4+rush*190)*s.z;if(s.y<-34){s.y=h+rnd(2,30);s.x=Math.random()*w}const tw=.55+.45*Math.sin(T*1.7+s.p),X=s.x|0,Y=s.y|0,L=calm?0:rush*26*s.z;x.globalAlpha=clamp(tw*.6+s.z*.5)*clamp(1-day*2.6);if(day>.38)continue;x.fillStyle=s.c;
      if(L>2){x.globalAlpha*=.55;x.fillRect(X,Y+2,1,L|0);x.globalAlpha=1;x.fillRect(X,Y,1,2)}else{x.fillRect(X,Y,1,1);if(s.z>.62){x.globalAlpha*=.55;const r=tw>.8?2:1;x.fillRect(X-r,Y,r*2+1,1);x.fillRect(X,Y-r,1,r*2+1)}}}
    x.globalAlpha=1;
    if(day>.002)dawn();
    if(moon.on){moon.y+=(moon.ty-moon.y)*Math.min(1,dt*.55);x.drawImage(moon.img,Math.round(w*.5-78-w*.22),Math.round(moon.y*h-78))}
    if(ground>.01){const g=(k,col,f)=>{x.fillStyle=col;const base=h*(1.28-ground*.5+k*.075);for(let i=0;i<w;i++){const y=f(i)+base;x.fillRect(i,y|0,1,h)}};
      const pine=(i,W,H,o)=>{const u=((i+o)%W+W)%W/W-.5,n=Math.floor((i+o)/W);return -(H*(.65+.35*Math.abs(Math.sin(n*12.9))))*Math.max(0,1-Math.abs(u)*2.3)-((Math.abs(u)*W|0)%4?0:2)};
      g(-1,tint('#1d2a52','#7a5f86','#a9bf96'),i=>pine(i,17,44,road*.5));g(-.2,tint('#162241','#4b3d60','#6f9654'),i=>pine(i,25,58,40+road));g(1,tint('#0e1730','#3a3040','#5d7a35'),i=>Math.sin((i+road*1.4)*.045)*5);g(1.55,tint('#0a1024','#5a3f3a','#b98a58'),i=>Math.sin((i+road*2)*.045)*3+((i+(road*2|0))%23<2?-1:0))}
    road+=dt*(3+stride);
    for(const a of actors){if(a.tw){const q=a.tw;q.t=Math.min(1,q.t+dt/q.d);const u=ease(q.t);a.x=a.tx=q.x0+(q.x1-q.x0)*u;a.y=a.ty=q.y0+(q.y1-q.y0)*u-Math.sin(q.t*Math.PI)*q.up;if(q.t>=1)a.tw=null}const k=Math.min(1,dt*a.sp);a.x+=(a.tx-a.x)*k;if(a.pass)a.y+=a.pass*dt;else if(a.fall){a.vy=(a.vy||0)+((a.ty-a.y)*a.fall-(a.vy||0)*(calm?2.9:1.55))*dt;a.y+=a.vy*dt}else a.y+=(a.ty-a.y)*k;a.a+=(a.ta-a.a)*Math.min(1,dt*2.4);if(a.a<.02)continue;
      const im=a.frames?a.frames[Math.floor(T*(a.fps||0)+(a.off||0))%a.frames.length]:a.img;if(a.tall){const f=form?.isConnected?form.offsetTop/S:0,top=f?Math.min(1,(w-4)/im.width,(f-14)/im.height):Math.min(1,(w-4)/im.width,h*.66/im.height);a.size+=(top-a.size)*Math.min(1,dt*5);if(f&&!a.gone)a.ty=(f-im.height*top/2-9)/h}const b=calm?0:Math.sin(T*1.3+a.ph)*3*(a.still?0:1)*(a.tall&&form?.isConnected?.5:1),X=Math.round(a.x*w-im.width*a.size/2),Y=Math.round(a.y*h-im.height*a.size/2+b);
      x.globalAlpha=a.a;if(a.glow){x.globalAlpha=a.a*.16;x.fillStyle='#ffe9ad';for(const r of a.big?[78,64]:[46,37]){x.beginPath();x.arc(X+im.width/2+(a.gx||0),Y+im.height/2+(a.gy||0),r+Math.sin(T*2)*1.5,0,TAU);x.fill()}x.globalAlpha=a.a}
      x.drawImage(im,X,Y,Math.round(im.width*a.size),Math.round(im.height*a.size));
      if(a.sleepy&&a.a>.9)for(let n=0;n<3;n++){const u=(T*.2+n/3)%1,z=4+Math.round(u*5),zx=Math.round(X+im.width*a.size*.33+u*30+Math.sin(u*6+n)*3),zy=Math.round(Y+im.height*a.size*.17-u*34);x.globalAlpha=Math.min(1,u*5,(1-u)*3);
        for(const[c,g]of[['#150f26',1],['#eaf1ff',0]]){x.fillStyle=c;const t=z>6?2:1;x.fillRect(zx-g,zy-g,z+1+g*2,t+g*2);x.fillRect(zx-g,zy+z-g,z+1+g*2,t+g*2);for(let q=0;q<=z;q++)x.fillRect(zx+z-q-g,zy+q-g,t+g*2,1+g*2)}}
      x.globalAlpha=1}
    if(fade>.004){x.globalAlpha=clamp(fade);x.fillStyle=veil;x.fillRect(0,0,w,h);x.globalAlpha=1}}
  const dropIn=(a,ty,x)=>{if(x!=null)a.x=a.tx=x;a.gone=false;a.y=-.32;a.vy=.12;a.ty=ty;a.a=a.ta=1},hop=(a,x1,y1,d,up)=>{a.tw={x0:a.x,y0:a.y,x1,y1,d,up,t:0};a.vy=0},dropOut=a=>{a.gone=true;a.vy=(a.vy||0)-.10;a.ty=1.5};
  let last=performance.now(),raf;function loop(t){if(dead)return;raf=requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);if(t-last<30)return;last=t;draw(dt)}
  raf=requestAnimationFrame(loop);

  // ---------- music box: a slow, quiet lullaby made on the spot ----------
  let mt,step=0,bus;const CH=[[53,57,60,64],[50,57,60,65],[46,53,58,62],[48,55,60,64]],TUNE=[72,0,76,0,77,76,72,0, 69,0,72,0,74,0,0,0, 70,0,74,0,77,0,74,72, 67,0,72,0,71,0,0,0];
  function note(m,len,g,type,at=0){const c=sound.ctx();if(!c||!bus)return;const o=c.createOscillator(),v=c.createGain(),n=c.currentTime+.03+at;o.type=type;o.frequency.value=440*2**((m-69)/12);v.gain.setValueAtTime(0,n);v.gain.linearRampToValueAtTime(g,n+.012);v.gain.exponentialRampToValueAtTime(.0006,n+len);o.connect(v).connect(bus);o.start(n);o.stop(n+len+.05)}
  function music(){const c=sound.ctx();if(!c)return;bus=c.createGain();const dl=c.createDelay(1),fb=c.createGain();dl.delayTime.value=.42;fb.gain.value=.34;bus.connect(c.destination);bus.connect(dl);dl.connect(fb).connect(dl);fb.connect(c.destination);
    mt=setInterval(()=>{if(document.hidden||c.state!=='running')return;bus.gain.value=sound.quiet()?0:1;const i=step%32,ch=CH[(i/8|0)%4];if(i%8===0){note(ch[0]-12,3.4,.06,'sine');note(ch[2],3,.022,'triangle')}if(i%2===0)note(ch[(i/2)%4]+12,1.3,.022,'triangle');if(TUNE[i]&&step>=32){note(TUNE[i],1.8,.05,'sine');note(TUNE[i]+12,.9,.012,'sine')}step++},330)}
  const bell=()=>{if(bus&&!sound.quiet())for(const t of[0,.13,.26,.9,1.03,1.16]){note(91,.5,.05,'triangle',t);note(96,.4,.03,'sine',t+.03)}},click=()=>{if(bus&&!sound.quiet()){note(60,.06,.10,'square');note(84,.05,.05,'square',.03)}};
  const blip=()=>{if(bus&&!sound.quiet())note(pick([84,86,88,91]),.25,.03,'triangle')};

  // ---------- telling the story ----------
  let onTap=null;const live=()=>{if(dead)throw 'stop'};
  // the story holds its breath while the game is out of sight
  const wait=s=>new Promise(r=>{let left=s*1000,t=performance.now();const tick=()=>{const n=performance.now();if(!document.hidden)left-=Math.min(n-t,700);t=n;left<=4?r():setTimeout(tick,Math.min(left,250))};setTimeout(tick,Math.min(left,250))}).then(live);
  root.addEventListener('pointerup',e=>{if(!e.target.closest('button,#ask'))onTap?.()});
  const key=e=>{if(dead)return;if(document.getElementById('ask')){typed(e);return}if((e.key==='Enter'||e.key===' ')&&document.activeElement!==skip){e.preventDefault();onTap?.()}if(e.key==='Escape'&&!skip.hidden)finish()};
  addEventListener('keydown',key);
  async function say(lines,hold=1){line.replaceChildren(...lines.map(t=>{const p=document.createElement('p');p.textContent=t;p.style.opacity=0;return p}));line.style.opacity=1;let rushOn=false;
    const tap=()=>new Promise(r=>{onTap=()=>{rushOn=true;r()}});let next=tap();
    for(const p of line.children){p.style.opacity=1;await Promise.race([wait(.9+p.textContent.length*.03),next]);live();if(rushOn){for(const q of line.children)q.style.opacity=1;break}}
    next=tap();await Promise.race([wait(hold+lines.join('').length*.035),next]);onTap=null;live();line.style.opacity=0;await wait(.45)}
  let typed=()=>{};
  // one screen, one or two names. Letters on screen for phones; a real keyboard works too.
  function ask(q,who,ideas,start,max=10,sex){return new Promise(done=>{const v=who.map((_,i)=>start?.[i]||'');let cur=0;const el=document.createElement('form');el.id='ask';el.style.opacity=0;
    el.innerHTML=`<h3></h3><div id="names"></div><div id="keys"></div><div id="acts"><button type="button" id="dice">Surprise</button><button type="submit" id="ok">OK</button></div>`;el.querySelector('h3').textContent=q;
    const names=el.querySelector('#names'),keys=el.querySelector('#keys');if(max>12)names.dataset.long='';if(sex){const row=document.createElement('div');row.className='row';names.replaceWith(row);row.append(names,signs(sex.now,k=>{sex.now=k;blip()}))}
    who.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.append(document.createElement('b'),document.createElement('span'));b.lastChild.textContent=t;b.onclick=()=>{cur=i;show()};names.append(b)});
    const upper=()=>!v[cur]||(max<=12&&/[ -]$/.test(v[cur]));
    const add=c=>{if([...v[cur]].length<max){v[cur]+=c;blip();show()}},back=()=>{v[cur]=[...v[cur]].slice(0,-1).join('');show()};
    const L=[...'abcdefghijklmnopqrstuvwxyz'];if(max>12)L.push('!');else L.push('-');
    for(const c of L){const b=document.createElement('button');b.type='button';b.dataset.c=c;b.onclick=()=>add(b.textContent);keys.append(b)}
    const sp=document.createElement('button');sp.type='button';sp.textContent='␣';sp.setAttribute('aria-label','Space');sp.onclick=()=>v[cur]&&add(' ');keys.append(sp);
    const del=document.createElement('button');del.type='button';del.textContent='Erase';del.onclick=back;del.style.flex='.8';el.querySelector('#acts').prepend(del);
    const roll=i=>{let n;do n=pick(ideas[i]);while(n===v[i]);v[i]=n};
    el.querySelector('#dice').onclick=()=>{roll(cur);blip();show()};
    function show(){[...names.children].forEach((b,i)=>{const room=(b.clientWidth||innerWidth*.4)/S-6;b.firstChild.replaceChildren(...(v[i]?[nameArt(v[i],Math.round((max>12?42:who.length>1?46:58)/(S/1.5)),S/1.5,(room+4)*1.5,i===cur?'#fff6dc':'#c9cbe6')]:[]));b.setAttribute('aria-current',i===cur);b.setAttribute('aria-label',who[i]+': '+(v[i]||'no name yet'))});for(const b of keys.children)if(b.dataset.c)b.textContent=upper()?b.dataset.c.toUpperCase():b.dataset.c;
      el.querySelector('#ok').textContent=who.length>1&&!v.every(s=>s.trim())&&v[cur].trim()?'Next':'OK'}
    const ok=()=>{if(!v[cur].trim())roll(cur);const n=v.findIndex(s=>!s.trim());if(n>=0){cur=n;blip();show();return}who.forEach((_,i)=>{v[i]=v[i].trim();if(!v[i])roll(i)});show();typed=()=>{};redraw=()=>{};blip();touched=true;el.style.opacity=0;el.style.pointerEvents='none';setTimeout(()=>{el.remove();if(!dead)done(v)},420)};
    el.onsubmit=e=>{e.preventDefault();ok()};
    typed=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Backspace'){back();e.preventDefault()}else if(e.key==='Enter'&&document.activeElement?.tagName!=='BUTTON'){ok();e.preventDefault()}else if(/^[\p{L}\p{M}'’!-]$/u.test(e.key)){add(upper()&&!e.shiftKey?e.key.toUpperCase():e.key);e.preventDefault()}else if(e.key===' '&&document.activeElement?.tagName!=='BUTTON'){if(v[cur])add(' ');e.preventDefault()}};
    root.append(el);form=el;redraw=show;show();requestAnimationFrame(()=>el.style.opacity=1)})}

  function finish(){if(dead)return;dead=true;out.ended=true;onTap=null;clearInterval(mt);if(bus){const c=sound.ctx();bus.gain.setTargetAtTime(0,c.currentTime,.4)}removeEventListener('keydown',key);removeEventListener('resize',resized);document.body.classList.remove('title');cancelAnimationFrame(raf);
    root.style.opacity=0;root.style.pointerEvents='none';setTimeout(()=>root.remove(),1100);resolve({...out,touched})}
  skip.onclick=finish;
  // ---------- before a delivery: the mailroom, then the next baby comes down out of the stars
  async function delivery(){
    title.remove();fade=fadeTo=0;let D;try{D=await deliver.load()}catch(e){console.error(e);return finish()}
    if(dead)return;if(!D.stage&&D.read)await D.read();if(D.stage){stage=D.stage;skip.style.cssText='background:#12111ad0;color:#fdf9ee;border-radius:10px';skip.hidden=false;let cut;const early=new Promise(r=>cut=r);skip.onclick=()=>{skip.hidden=true;cut()};await Promise.race([stage.done,early]);live();if(D.only)return finish();stage=null}if(D.only)return finish();
    skip.hidden=true;deliver.sky?.();music();veil='#05070f';fade=1;fadeTo=0;rush=1;rushTo=.55;
    const low=()=>innerWidth>innerHeight*1.25,baby=actor({frames:D.baby,fps:4,fall:2.1,x:low()?.27:.5,y:-.5,ty:-.5,glow:true,big:true});await wait(.5);dropIn(baby,low()?.48:.33);await wait(1.5);rushTo=.06;await wait(.7);
    // the card: who it is, and one button to set off
    const el=document.createElement('div');el.id='card2';el.style.opacity=0;el.innerHTML='<p>Deliver baby</p><span class="nm"></span><p>to their parents!</p><div class="both"><button type="button" class="re">Change name</button></div><button type="button" class="nx">Continue</button>';
    let name=D.name;const sex={now:D.sex},pickers=signs(sex.now,k=>{sex.now=k;blip()});el.querySelector('.both').prepend(pickers);const q=s=>el.querySelector(s),show=()=>{const n=q('.nm'),k=S/1.5;n.replaceChildren(nameArt(name,Math.round(62/k),k,(Math.min(innerWidth*(low()?.5:1),430)-30)/k,'#ffd76a'));n.setAttribute('role','img');n.setAttribute('aria-label',name)};show();redraw=show;root.append(el);requestAnimationFrame(()=>el.style.opacity=1);
    [74,79,83,86].forEach((m,i)=>!sound.quiet()&&note(m,1.2,.05,'sine',i*.13));
    q('.re').onclick=async()=>{el.style.opacity=0;el.style.pointerEvents='none';baby.ty=low()?.34:.17;if(low())baby.tx=.11;blip();const[n]=await ask("What is the baby's name?",[D.kind],[D.ideas],[name],10,sex);form=null;name=n;pickers.set(sex.now);show();redraw=show;baby.ty=low()?.48:.33;baby.tx=low()?.27:.5;el.style.opacity=1;el.style.pointerEvents=''};
    await new Promise(r=>{q('.nx').onclick=r;q('.nx').focus({preventScroll:true})});out.name=name;out.sex=sex.now;out.go=true;blip();el.style.pointerEvents='none';el.style.opacity=0;rushTo=1;dropOut(baby);await wait(.55);finish()}
  async function ending(){title.remove();fade=fadeTo=0;let D;try{D=await finale.load()}catch(e){console.error(e);return finish()}if(dead)return;stage=D;skip.hidden=false;skip.style.cssText='background:#12111ad0;color:#fdf9ee;border-radius:10px';
    line.style.bottom='auto';line.style.top=innerHeight<560?'9%':'13%';
    await D.at('text1');await say(['Far below the clouds,','the postal worker is fast asleep.'],1.6);await D.at('text2');await say(['This is Stork...','Pelican called in sick.'],2.4);
    await D.done;live();skip.hidden=true;out.done=true;await Promise.race([new Promise(r=>onTap=r),new Promise(r=>setTimeout(r,9000))]);finish()}
  if(finale){ending().catch(e=>{if(e!=='stop'){console.error(e);finish()}});return}
  if(deliver){delivery().catch(e=>{if(e!=='stop'){console.error(e);finish()}});return}

  (async()=>{
    fadeTo=0;const hint=title.querySelector('p');let pelican,ride,day1;
    try{const got=await Promise.all([ready,titleOnly?null:loadCast()]);day1=got[0];ride=day1.riding;art=got[1];bundle=art?.bundle;pelican=art?.bed}catch(e){console.error(e);hint.textContent="The game couldn't load. Check your connection, then tap to try again.";await new Promise(r=>onTap=r);location.reload();return}
    hint.textContent='Tap to begin';await new Promise(r=>onTap=r);onTap=null;live();sound.start();document.body.classList.remove('title');title.style.opacity=0;
    if(titleOnly){blip();return finish()}
    music();skip.hidden=false;const pel=actor({frames:pelican,fps:calm?0:3,tall:true,x:.5,y:-.4,ty:-.4,sp:.9,fall:2.1,sleepy:true});rushTo=.8;await wait(1.8);rushTo=0;
    await say(['High above the clouds,','the postal worker is fast asleep.']);
    dropIn(pel,.36,.5);await wait(3.2);
    await say(['This is Pelican...','Stork called in sick.'],1.4);
    pel.ty=.17;const[n]=await ask('What is his name?',['Pelican'],[['Gus','Walter','Pip','Humphrey','Bill','Otto']],[out.names.pelican]);out.names.pelican=n;
    // ---- the families: the pelican leaves, because these scenes are about them
    rushTo=.7;dropOut(pel);await wait(1.2);rushTo=.15;
    await say([`Tonight ${n} is dreaming of the families`,'who are waiting for their babies.'],1.3);
    for(const f of FAMILIES){const[a,b]=art[f.id];rushTo=.75;
      const A=actor({frames:a,fps:4,tall:true,fall:2.1,x:.27}),B=actor({frames:b,fps:4,off:4,tall:true,fall:1.8,x:.73,y:-.6,ty:-.6});dropIn(A,.42);await wait(.45);dropIn(B,.43);await wait(.9);rushTo=0;await wait(1.3);
      await say(f.say);out.names[f.id]=await ask(f.ask,f.who,f.ideas,out.names[f.id]);
      rushTo=.75;dropOut(A);await wait(.3);dropOut(B);await wait(1.1);actors=actors.filter(q=>q!==A&&q!==B)}
    // the rest fall past in pairs; they get their names when their own delivery comes up
    rushTo=.35;
    ['monkey','turtle','owl'].forEach((k,i)=>art[k].forEach((f,j)=>actor({frames:f,fps:4,off:i*3+j*5,tall:true,x:j?.74:.26,y:-.3-i*.66-j*.12,pass:.36})));
    await say(['And there are more families out there,',"some he hasn't even met."],5);rushTo=.6;for(const a of actors)if(a.pass)a.pass=.9;await wait(1.2);
    // ---- the pelican again: this question is about him
    actors=[pel];dropIn(pel,.36,.5);await wait(1.5);rushTo=0;await wait(1.2);
    await say(['Every time he reaches a front door,','he rings his bell and shouts the same thing.'],1.2);
    pel.ty=.17;[out.shout]=await ask('What does he shout?',['His call'],[['Special delivery!','Baby on board!','Ring ring!','Fresh from the sky!']],[out.shout],18);
    rushTo=1;moon.on=true;moon.y=1.6;moon.ty=.36;pel.tx=.55;pel.ty=.32;await wait(1.6);
    await say(['It is a long way to all those front doors.',`But ${n} never gets lost.`],1.4);
    // ---- the first delivery: the bears and their baby, so the pelican leaves again
    moon.ty=-1.1;rushTo=.7;dropOut(pel);await wait(1.5);
    const[pa,ma]=out.names.bear,A=actor({frames:art.bear[0],fps:4,tall:true,fall:2.1,x:.25}),B=actor({frames:art.bear[1],fps:4,off:4,tall:true,fall:1.8,x:.75,y:-.6,ty:-.6}),bu=actor({frames:bundle,fps:4,fall:1.6,x:.5,y:-.6,ty:-.6,glow:true});
    dropIn(A,.50);dropIn(B,.51);await wait(1);dropIn(bu,.17);await wait(1.1);rushTo=.1;await wait(1.2);
    await say(["Tomorrow's first delivery is small and warm,",`and it belongs to ${pa} and ${ma}.`],1.6);
    rushTo=.6;dropOut(A);dropOut(B);await wait(1);rushTo=.1;
    const sex={now:saved?.sexes?.bears||'m'},[cub]=await ask("What is the baby's name?",['Baby bear'],[['Moss','Teddy','Bramble','Acorn']],[saved?.babies?.bears],10,sex);out.baby={name:cub,sex:sex.now};
    rushTo=.6;dropOut(bu);await wait(1.5);
    // ---- morning: the dream sets him down at the edge of the forest
    actors=[];moon.on=false;rushTo=0;groundTo=1;dayTo=.30;await wait(1.6);
    const G=.925,at=(px)=>G-px/h,bed=actor({frames:pelican,fps:calm?0:3,x:.5,y:-.35,ty:-.35,sleepy:true,still:true});hop(bed,.5,at(58),2.6,0);await wait(2.6);bed.fps=0;bed.sleepy=false;bed.frames=[pelican[0]];hop(bed,.5,at(58),.3,.012);await wait(.5);bed.sleepy=true;
    await sayTop(['And then, just before sunrise...'],.7);
    bell();hop(bed,.5,at(58),.25,.01);await wait(.35);bed.sleepy=false;bed.frames=[art.wake[0]];await wait(.9);bell();await wait(.7);
    // out of bed
    dayTo=.52;bed.frames=[art.wake[1]];const me=actor({frames:day1.bare,a:1,x:.46,y:at(74),still:true}),foot=at(33);hop(me,.64,foot,.6,.09);blip();await wait(.9);
    // cap: from the bedpost to his head
    bed.frames=[art.wake[2]];const cap=actor({frames:day1.cap,a:1,x:bed.x-85/w,y:bed.y+10/h,still:true});hop(cap,me.x,me.y,.8,.20);await wait(.8);me.frames=day1.capped;actors=actors.filter(a=>a!==cap);blip();hop(me,me.x,foot,.25,.015);
    await sayTop(['Cap on.'],.5);
    // baby: down from the sky, onto his back, and buckled in
    const baby=actor({frames:day1.baby,a:1,x:me.x,y:-.3,ty:-.3,still:true,glow:true,gx:-15,gy:-16});hop(baby,me.x,foot,2,0);await wait(2);me.frames=day1.loaded;actors=actors.filter(a=>a!==baby);blip();hop(me,me.x,foot,.25,-.008);await wait(.5);
    me.frames=day1.ready;click();await wait(.28);click();hop(me,me.x,foot,.22,.012);
    await sayTop([`${cub} is on. Straps buckled.`],.7);
    // a short walk to the bike, leaving the bed behind
    dayTo=1;me.frames=day1.walk;me.fps=8;me.tx=.42;me.sp=1.2;stride=34;const bike=actor({frames:day1.bike,a:1,x:1.35,y:G-41/h,still:true}),pan=34/w/.5;
    const T0=2.3;hop(bed,bed.x-1.25,bed.y,T0*1.1,0);hop(bike,.60,bike.y,T0,0);await wait(T0);stride=0;me.frames=day1.ready;me.fps=0;await wait(.35);
    hop(me,bike.x,G-41/h-.02,.5,.07);await wait(.5);actors=[];const r=actor({frames:ride,fps:0,a:1,x:.60,y:G-41/h,still:true});blip();hop(r,.60,r.y,.25,-.008);await wait(.5);
    // and off he goes
    r.fps=calm?0:9;r.tx=.46;r.sp=.8;stride=60;await wait(.6);
    await sayTop(['The story begins at the edge of the forest,','early in the morning.'],1.6);while(day<.97)await wait(.2);
    veil='#c6c9a8';r.tx=1.6;r.sp=.7;await wait(1.5);fadeTo=1;await wait(1.6);
    out.done=true;finish()
  })().catch(e=>{if(e!=='stop'){console.error(e);finish()}});
  async function sayTop(l,hold){line.style.bottom='auto';line.style.top='20%';await say(l,hold)}
  if(location.hash==='#test')window.story={actors:()=>actors,draw,day:()=>day};
})}
