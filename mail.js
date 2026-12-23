// Postcards. The Stork writes after each delivery; the family writes too, and theirs arrives after the delivery that follows.
// Every card is kept in an album that can be opened from the menu at any time.
// openCard(id, names, sounds) shows a card, front then back, and resolves once it is pinned.
// openBoard(owned, names, sounds, fresh) shows the album; fresh lists cards just pinned. Resolves when it is closed.
// due(log, owned) says which cards are waiting, given the trails delivered so far, in order.
import {nameArt} from './intro.js';
export const TRAILS=['bears','lions','penguins','monkeys','turtles','owls'];
export const CARDS={bears:{pic:'cards/bears.png',lines:['Still feeling','unwell.','Cough cough.'],mark:'DEC 22',alt:'The Stork in bed with an ice bag on his head and a thermometer in his bill. A packed suitcase and a beach ball are poking out from under the bed.'},
  'bears-home':{pic:'cards/bears-home.png',from:'bear',mark:'DEC 22',lines:['Thank you so much,','we love him!','Sincerely,'],alt:'A photo of the bear family by the fire on a snowy night. The baby bear is laughing between his parents and hugging a teddy, and a ginger cat is asleep beside them.'},
  lions:{pic:'cards/lions.png',lines:['Doctor says','I need rest.','And sunshine.'],mark:'DEC 23',alt:'The Stork stretched out on a sunlounger by the water in his sunglasses, being ill.'},
  'lions-home':{pic:'cards/lions-home.png',from:'lion',mark:'DEC 23',lines:['Thank you so much,','we love him!','Sincerely,'],alt:'A photo of the lions at sundown on the savanna. Papa is reading a very long sheet of instructions, Mama is holding up a diaper, and the baby is wearing another one on his head.'},
  penguins:{pic:'cards/penguins.png',lines:['Terrible fever.','Very hot here.'],mark:'DEC 24',alt:'The Stork sitting under a palm tree on a tiny island, fanning himself, with a cold drink and a crab beside him.'},
  'penguins-home':{pic:'cards/penguins-home.png',from:'penguin',mark:'DEC 24',lines:['Thank you so much,','we love him!','Sincerely,'],alt:'A photo of the penguins under the northern lights with mugs of hot chocolate, an igloo and a snowman. The chick is between them in a woolly hat.'},
  monkeys:{pic:'cards/monkeys.png',lines:['This is medicine.'],mark:'DEC 26',alt:'The Stork drinking from a coconut.'},
  'monkeys-home':{pic:'cards/monkeys-home.png',from:'monkey',mark:'DEC 26',lines:['Thank you so much,','we love him!','Sincerely,'],alt:'A photo of the monkeys outside their tree house. The baby is laughing in the middle while four older brothers and sisters swing, drum and dangle upside down around him.'},
  turtles:{pic:'cards/turtles.png',lines:['Physical therapy.'],mark:'DEC 27',alt:'The Stork riding a wave on a surfboard.'},
  'turtles-home':{pic:'cards/turtles-home.png',from:'turtle',mark:'DEC 27',lines:['Thank you so much,','we love him!','Sincerely,'],alt:'A photo of the turtles on the beach, with the baby in a red bucket and six older brothers and sisters lined up in party hats.'},
  owls:{pic:'cards/owls.png',by:'The Bears',lines:['Having a','lovely time!',"Isn't that",'your friend?'],mark:'DEC 29',alt:'A holiday photo of the bear family. The Stork, who is supposed to be ill, is in the background.'},
  // the very last card goes the other way
  gus:{pic:'cards/gus.png',to:'Stork',lines:['Still feeling','unwell.','Cough cough.'],mark:'JAN 1',alt:'The pelican asleep in a hammock on a beach at sunset, in a straw hat and sunglasses, being ill.'},
  'owls-home':{pic:'cards/owls-home.png',from:'owl',mark:'DEC 29',lines:['Thank you so much,','we love him!','Sincerely,'],alt:'A photo of the owls in their library at night, with a very wide-awake baby in a twig nest.'}};
export const due=(log,owned)=>{const q=[];log.forEach((t,i)=>{if(log.indexOf(t)===i&&i<log.length-1)q.push(t+'-home')});for(const t of new Set(log))q.unshift(t);return q.filter(c=>CARDS[c]&&!owned.includes(c))};
// a family card says him or her, whichever was picked for their baby
const her=(id,names)=>names.sexes?.[id.replace('-home','')]==='f',spoken=(id,names)=>{const C=CARDS[id];return C.from&&her(id,names)?{...C,lines:C.lines.map(l=>l.replace('love him','love her')),alt:C.alt.replace('his parents','her parents').replace('on his head','on her head').replace('around him','around her')}:C};
const couple=(names,k)=>{const[a,b]=names[k]||[];return[a||'Papa '+k,b||'Mama '+k]};
const CSS=`
#mail{position:fixed;inset:0;z-index:8;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:26px;padding:16px;background:#12111ae0;color:#fdf9ee;font:400 27px/1.1 "Jersey 15",ui-monospace,monospace;letter-spacing:1px;animation:mfade .3s steps(4) both;overflow:auto}
@keyframes mfade{from{opacity:0}}
#mail h2{margin:0;font:400 34px/1.05 "Jersey 20",monospace;letter-spacing:0;text-align:center;text-shadow:3px 3px 0 #23152e}
#card{--k:2;position:relative;width:calc(164px*var(--k) + 20px);height:calc(110px*var(--k) + 20px);padding:0;color:#23152e;letter-spacing:0;animation:flutter 1.15s cubic-bezier(.25,.7,.35,1) both}
@media(min-width:620px) and (min-height:560px){#card{--k:3}}
@media(max-width:358px){#card,#board{zoom:.86}}
@keyframes flutter{0%{transform:translate(70vw,-80vh) rotate(38deg)}35%{transform:translate(-16vw,-34vh) rotate(-20deg)}65%{transform:translate(8vw,-8vh) rotate(11deg)}85%{transform:translate(-2vw,0) rotate(-5deg)}100%{transform:rotate(-2deg)}}
#card.away{animation:pinup .5s ease-in both}
@keyframes pinup{0%{transform:rotate(-2deg)}100%{transform:translateY(-70vh) rotate(8deg) scale(.4)}}
#card .side{position:absolute;inset:0;background:#fffaf0;box-shadow:0 -4px 0 #23152e,0 4px 0 #23152e,-4px 0 0 #23152e,4px 0 0 #23152e,0 12px 0 #23152e77}
#card .turn{position:absolute;inset:0;transition:transform .16s steps(4)}
#card.edge .turn{transform:scaleX(.04)}
#card .front{padding:10px}#card .front img{display:block;width:100%;height:100%;image-rendering:pixelated}
#card .photo img{height:auto;aspect-ratio:164/91}#card .cap{position:absolute;left:0;right:0;bottom:0;height:calc(19px*var(--k) + 10px);display:flex;align-items:center;justify-content:center}
#card .back{display:none}#card.over .back{display:block}#card.over .front{display:none}
#card .say{position:absolute;left:14px;top:14px;display:flex;flex-direction:column;align-items:flex-start;gap:0}
#card .say canvas{margin-bottom:-9px}#card .say canvas:last-child{margin-top:4px}
#card .thanks .say{right:10px;top:12px}#card .thanks .say canvas{margin-bottom:-6px}#card .thanks .say canvas:last-child{margin-top:0}#card .thanks .rule,#card .thanks .to{display:none}#card .thanks .stamp{top:37%}#card .thanks .post{right:60px;top:41%}@media(min-width:620px) and (min-height:560px){#card .thanks .post{right:80px!important}}
#card .say.long{top:4px}#card .say.long canvas{margin-bottom:-15px}#card .say.long canvas:last-child{margin-top:0}
#card .rule{position:absolute;left:66%;top:40%;bottom:16px;width:2px;background:#c9ab82}
#card .to{position:absolute;left:69%;right:12px;bottom:14px;display:flex;flex-direction:column;gap:9px;align-items:flex-start}
#card .to i{display:block;width:100%;height:2px;background:#c9ab82}#card .to canvas{margin-bottom:-6px;margin-left:-11px}#card .to canvas:first-child{margin-bottom:-20px}
#card .stamp{position:absolute;right:12px;top:12px}
#card .post{position:absolute;right:62px;top:20px;opacity:.8}
#mail .do{min-height:56px;min-width:230px;padding:0 24px;background:#399fe6;color:#15131c;border-radius:12px;font:400 34px/1 "Jersey 20",monospace;letter-spacing:0;box-shadow:inset 0 0 0 2px #86caf8}
#mail .do:active{background:#2b86c8}
#tabs{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}#tabs button{min-height:48px;padding:0 16px;background:#2a2840;color:#cfcbe0;border-radius:10px;font:400 34px/1 "Jersey 20",monospace;letter-spacing:0;}#tabs button:nth-last-child(n+3),#tabs button:nth-last-child(n+3)~button{padding:0 10px}#board+.do{position:sticky;bottom:0;z-index:1}#tabs button[aria-pressed=true]{background:#a4d2f0;color:#15131c}
#board .photo{padding-bottom:16px!important}
#board{--k:1;display:grid;grid-template-columns:repeat(2,auto);gap:14px 10px;padding:18px 12px;background-color:#c98f56;background-image:radial-gradient(#b77d47 2px,transparent 2.5px),radial-gradient(#dba66c 2px,transparent 2.5px);background-size:14px 14px,18px 18px;background-position:0 0,7px 5px;box-shadow:0 0 0 4px #23152e,0 0 0 12px #7a4520,0 0 0 16px #23152e,0 26px 0 #23152e77;margin:16px 0}
@media(min-width:900px),(min-width:600px) and (max-height:560px){#board{grid-template-columns:repeat(3,auto)}}
#board .spot{position:relative;width:154px;height:104px;display:grid;place-items:center;border:3px dashed #8f5c31;color:#8f5c31;font:400 34px/1 "Jersey 20",monospace}
#board button.spot{border:0;background:#fffaf0;padding:5px;box-shadow:0 0 0 3px #23152e,0 6px 0 #23152e55;transform:rotate(-2deg)}
#board button.spot img{width:100%;height:100%;object-fit:cover;image-rendering:pixelated;display:block}
#board button.spot::after{content:"";position:absolute;left:50%;top:-7px;width:12px;height:12px;margin-left:-6px;background:#e23b2e;box-shadow:0 0 0 3px #23152e,inset 3px 3px 0 #ff9a86}
#board .fresh{animation:stick .4s steps(6) both}
@keyframes stick{0%{transform:scale(1.9) rotate(9deg);opacity:0}70%{transform:scale(.94) rotate(-3deg)}100%{transform:rotate(-2deg)}}`;
const px=(rows,c,s)=>{const k=document.createElement('canvas');k.width=rows[0].length;k.height=rows.length;const x=k.getContext('2d');rows.forEach((r,j)=>[...r].forEach((q,i)=>{if(c[q]){x.fillStyle=c[q];x.fillRect(i,j,1,1)}}));k.style.cssText=`width:${k.width*s}px;height:${k.height*s}px;display:block;image-rendering:pixelated`;k.setAttribute('aria-hidden','true');return k};
// a stamp with a palm tree on it, which is not where poorly storks usually live
const STAMP=['w.w.w.w.w.w.w.w.w','wwwwwwwwwwwwwwwww','.wbbbbbbbbbbbbbw.','wwbbbbbgbbbbyybww','.wbbgggbgggbyybw.','wwbggbggggbgbbbww','.wbgbbgtgbbgbbbw.','wwbbbgbtbgbbbbbww','.wbbbbbtbbbbbbbw.','wwbbbbbttbbbbbbww','.wbbbbbbtbbbbbbw.','wwssssssttssssaww','.wsssssssssssaaw.','wwaaaaaaaaaaaaaww','.waaaaaaaaaaaaaw.','wwwwwwwwwwwwwwwww','w.w.w.w.w.w.w.w.w'];
const PINE=['w.w.w.w.w.w.w.w.w','wwwwwwwwwwwwwwwww','.wbbbbbbbbbbbbbw.','wwbbbbbgbbbbbbbww','.wbbbbgggbbbbbbw.','wwbbbbgggbbrrbbww','.wbbbgggggrrrrbw.','wwbbbbgggrrrrrrww','.wbbbgggggccccbw.','wwbbgggggggctcbww','.wbbbgggggcctcbw.','wwbggggggggctcbww','.wsssstsssssssss.','wwsssstssssssssww','.wssssssssssssww.','wwwwwwwwwwwwwwwww','w.w.w.w.w.w.w.w.w'];
function postmark(t){const k=document.createElement('canvas');k.width=46;k.height=22;const x=k.getContext('2d');x.fillStyle='#6b5a86';for(let j=0;j<22;j++)for(let i=0;i<46;i++){const r=Math.hypot(i-10.5,j-10.5);if((r>9.2&&r<10.4)||(r>5.6&&r<6.6)||(i>21&&[5,9,13,17].includes(j-Math.round(Math.sin(i*.55)*1))))x.fillRect(i,j,1,1)}k.style.cssText='width:92px;height:44px;display:block;image-rendering:pixelated';k.setAttribute('aria-hidden','true');return k}
let css;export const shell=label=>{if(!css){css=document.createElement('style');css.textContent=CSS;document.head.append(css)}const m=document.createElement('div');m.id='mail';m.setAttribute('role','dialog');m.setAttribute('aria-label',label);document.body.append(m);return m};
const btn=(t,c='do')=>{const b=document.createElement('button');b.type='button';b.className=c;b.textContent=t;return b};
const wait=ms=>new Promise(r=>setTimeout(r,ms));

export async function openCard(id,names,fx={},again=false){
  const C=spoken(id,names),m=shell('A postcard from the Stork'),h=document.createElement('h2');const fam=C.from&&couple(names,C.from),who=C.from?`the ${C.from[0].toUpperCase()+C.from.slice(1)}s`:C.by?C.by.toLowerCase().replace('bears','Bears'):'the Stork';const me=names.pelican||'Pelican';h.textContent=C.to?`${me} sent ${C.to} a postcard!`:again?'From '+who:`A postcard from ${who}!`;if(fam||C.by)m.setAttribute('aria-label','A postcard from '+who);
  const card=btn('','');card.id='card';card.setAttribute('aria-label',C.alt+' Turn it over.');card.innerHTML='<span class="turn"><span class="side front"><img alt="" draggable="false"></span><span class="side back"><span class="say"></span><span class="rule"></span><span class="to"></span><span class="post"></span><span class="stamp"></span></span></span>';
  const img=card.querySelector('img');img.src=C.pic;await img.decode?.().catch(()=>{});try{await document.fonts.load('60px Courgette')}catch{}
  const k=+getComputedStyle(document.documentElement).getPropertyValue('--none')||0,big=matchMedia('(min-width:620px) and (min-height:560px)').matches,s=big?3:2,w=n=>nameArt(n,14,s,200,'#3a2a58',null),q=x=>card.querySelector(x);
  if(fam){card.classList.add('fam');q('.front').classList.add('photo');q('.back').classList.add('thanks');const cap=document.createElement('span');cap.className='cap';cap.append(nameArt(fam.join(' and '),14,s,160,'#3a2a58',null));q('.front').append(cap);
    const one=nameArt(fam.join(' and '),14,s,160,'#3a2a58',null);q('.say').append(...C.lines.map(w),...(one.width<118?[one]:[w(fam[0]),w('and '+fam[1])]))}
  else{if(C.lines.length>3)q('.say').classList.add('long');q('.say').append(nameArt(`Dear ${C.to||names.pelican||'pelican'},`,14,s,92,'#3a2a58',null),...C.lines.map(w),nameArt('From '+(C.to?me:(C.by||'Stork').replace('The ','the ')),14,s,98,'#3a2a58',null))}
  q('.to').append(nameArt('To',14,s,40,'#a9875a',null),nameArt(C.to||names.pelican||'Pelican',14,s,s===3?48:46,'#3a2a58',null),document.createElement('i'),document.createElement('i'));q('.stamp').append(px(...(fam?[PINE,{w:'#fff',b:'#8fb4dc',g:'#2f7a4a',t:'#7a4a2a',s:'#eef4fb',r:'#c8483c',c:'#f3e0b8'}]:[STAMP,{w:'#fff',b:'#8fd3ec',g:'#2f8f4e',t:'#9a6232',s:'#f4d58a',a:'#3f9ccc',y:'#ffb52e'}]),big?4:3));q('.stamp').firstChild.style.filter='drop-shadow(0 0 1px #23152e)';q('.post').append(postmark(C.mark));if(big&&!fam)q('.post').style.right='80px';
  const go=btn('Turn it over');m.append(h,card,go);fx.flutter?.();let over=false,busy=false;
  await new Promise(done=>{
    const flip=async()=>{if(busy)return;busy=true;fx.flip?.();card.classList.add('edge');await wait(170);over=!over;card.classList.toggle('over',over);card.setAttribute('aria-label',over?(fam?`${C.lines.join(' ')} ${fam.join(' and ')}.`:`Dear ${names.pelican||'pelican'}, ${C.lines.join(' ')} ${C.by||'Stork'}.`)+' Turn it over.':C.alt+' Turn it over.');card.classList.remove('edge');await wait(170);busy=false;if(over){go.textContent=C.to?'The End':again?'Back':'Pin it up';if(!go.seen){go.seen=1;(fam||C.by?fx.happy:fx.cough)?.()}}};
    card.onclick=flip;go.onclick=async()=>{if(busy)return;if(!go.seen)return flip();busy=true;if(!again){card.classList.add('away');await wait(420)}done()};go.focus({preventScroll:true})});
  m.remove()}

// letters: {list, thumb(id), read(id)} adds a third tab for the notes that came with the morning mail; first opens it there
export async function openBoard(owned,names,fx={},fresh=[],letters=null,first=false){
  let tab=first?2:fresh.length&&fresh.every(c=>CARDS[c].from)?1:0;
  for(;;){const m=shell('Postcards'),h=document.createElement('h2'),tabs=document.createElement('div'),b=document.createElement('div'),go=btn('Done');h.textContent='Postcards';b.id='board';tabs.id='tabs';let pick;const p=new Promise(r=>pick=r);
    const T=['Stork','Families',...(letters?.list.length?['Notes']:[])].map((t,i)=>{const c=btn(t,'');c.onclick=()=>{if(tab!==i){tab=i;fx.flip?.();fill()}};tabs.append(c);return c});
    const fill=()=>{T.forEach((c,i)=>c.setAttribute('aria-pressed',i===tab));if(tab===2){const l=letters.list,n=Math.max(6,Math.ceil((l.length+1)/2)*2);b.replaceChildren(...Array.from({length:Math.min(n,10)},(_,i)=>{const id=l[i];if(!id){const c=document.createElement('div');c.className='spot';c.textContent='?';return c}const c=btn('','spot'+(first&&i===l.length-1?' fresh':''));c.setAttribute('aria-label','Read the note');c.append(letters.thumb(id));c.onclick=()=>pick('note:'+id);return c}));return}b.replaceChildren(...TRAILS.map(t=>{const id=tab?t+'-home':t;if(!owned.includes(id)||!CARDS[id]){const c=document.createElement('div');c.className='spot';c.textContent='?';return c}
      const c=btn('','spot'+(CARDS[id].from?' photo':'')+(fresh.includes(id)?' fresh':''));c.setAttribute('aria-label','Read the postcard: '+spoken(id,names).lines.join(' '));const i=new Image();i.src=CARDS[id].pic;i.alt='';c.append(i);c.onclick=()=>pick(id);return c}))};
    fill();go.onclick=()=>pick(null);m.append(h,tabs,b,go);if(fresh.length)fx.pin?.();go.focus({preventScroll:true});const t=await p;fresh=[];first=false;m.remove();if(!t)return;if(t.startsWith('note:')){await letters.read(t.slice(5));continue}await openCard(t,names,fx,true)}}
