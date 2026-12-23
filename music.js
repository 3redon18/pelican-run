// Pelican Run's music. Every note is worked out here when the game opens, so there are no sound files to load.
// The riding tune is the bedtime lullaby from the intro, wide awake.
const hz=m=>440*2**((m-69)/12),TAU=Math.PI*2;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647*2-1;
// ---- instruments: each adds one note into the loop, and wraps round its end so the loop has no seam ----
function pluck(o,sr,at,m,len,g,soft=.5,damp=.996){const p=sr/hz(m),n=Math.floor(p),fr=p-n,b=new Float32Array(n+1);let l=0;for(let i=0;i<=n;i++){l+=(rnd()-l)*soft;b[i]=l}
  const N=len*sr|0,rel=.04*sr;let j=0,prev=0,s=at*sr|0;for(let i=0;i<N;i++){const k=(j+1)%(n+1),a=b[j]*(1-fr)+b[k]*fr,y=(a+prev)*.5*damp;prev=a;b[j]=y;j=k;const e=i>N-rel?(N-i)/rel:1;o[(s+i)%o.length]+=y*g*e*Math.min(1,i/30)}}
function whistle(o,sr,at,m,len,g){const f=hz(m),N=(len+.07)*sr|0,s=at*sr|0;let ph=0,l=0;for(let i=0;i<N;i++){const t=i/sr,v=Math.min(1,t/.14);ph+=TAU*f*(1+.0045*v*Math.sin(TAU*5.4*t)-.03*Math.exp(-t*55))/sr;l+=(rnd()-l)*.35;
  const e=Math.min(1,t/.028)*(t>len?Math.max(0,1-(t-len)/.07):1)*(.8+.2*Math.exp(-t*7));o[(s+i)%o.length]+=g*e*(Math.sin(ph)+.10*Math.sin(2*ph)+.035*Math.sin(3*ph)+.05*l)}}
function bell(o,sr,at,m,len,g){const f=hz(m),N=len*sr|0,s=at*sr|0;for(let i=0;i<N;i++){const t=i/sr,x=TAU*f*t;o[(s+i)%o.length]+=g*Math.min(1,t/.002)*Math.min(1,(N-i)/200)*(Math.sin(x)*Math.exp(-t*3.6)+.28*Math.sin(x*3.01)*Math.exp(-t*8)+.10*Math.sin(x*6.2)*Math.exp(-t*20))}}
function pad(o,sr,at,m,len,g){const N=len*sr|0,s=at*sr|0;for(const d of[.9985,1.0015]){const f=hz(m)*d;for(let i=0;i<N;i++){const t=i/sr,x=TAU*f*t,e=Math.min(1,t/.35,(len-t)/.45);o[(s+i)%o.length]+=g*e*(Math.sin(x)+.22*Math.sin(2*x)+.07*Math.sin(3*x))}}}
function shake(o,sr,at,g,len=.05){const N=len*3*sr|0,s=at*sr|0;let a=0,b=0;for(let i=0;i<N;i++){const r=rnd(),h=r-a;a=r;b+=(h-b)*.6;const t=i/sr;o[(s+i)%o.length]+=g*b*Math.min(1,t/.008)*Math.exp(-t/len*1.6)}}
function thump(o,sr,at,g){const N=.2*sr|0,s=at*sr|0;let ph=0;for(let i=0;i<N;i++){const t=i/sr;ph+=TAU*(52+95*Math.exp(-t*42))/sr;o[(s+i)%o.length]+=g*Math.sin(ph)*Math.exp(-t*17)*Math.min(1,(N-i)/200)}}
function tock(o,sr,at,f,g){const N=.09*sr|0,s=at*sr|0;for(let i=0;i<N;i++){const t=i/sr;o[(s+i)%o.length]+=g*Math.sin(TAU*f*t)*Math.exp(-t*62)*Math.min(1,t/.001)}}
function drum(o,sr,at,f,g){const N=.26*sr|0,s=at*sr|0;let ph=0;for(let i=0;i<N;i++){const t=i/sr;ph+=TAU*f*(1+.35*Math.exp(-t*60))/sr;o[(s+i)%o.length]+=g*(Math.sin(ph)+.25*Math.sin(ph*1.59))*Math.exp(-t*20)*Math.min(1,t/.002)*Math.min(1,(N-i)/200)}}
function room(o,sr,wet){const src=o.slice();for(const[d,g]of[[.083,.42],[.127,.34],[.191,.26],[.293,.17],[.41,.11]]){const n=d*sr|0;let l=0;for(let i=0;i<o.length;i++){l+=(src[(i-n+o.length)%o.length]-l)*.35;o[i]+=l*g*wet}}}
function finish(o,peak){let p=0;for(const v of o)p=Math.max(p,Math.abs(v));const k=1.35/p;for(let i=0;i<o.length;i++)o[i]=Math.tanh(o[i]*k)*peak/.874}
// ---- the tune ----
const F=[53,57,60,65],Dm=[50,57,62,65],Bb=[46,58,62,65],C7=[48,58,60,64],Gm=[43,58,62,67],Am=[45,57,60,64];
const A=[[72,0,76,0,77,76,72,0],[69,0,72,0,74,0,72,0],[70,0,74,0,77,0,74,70],[72,0,76,0,79,0,76,0],[81,0,79,77,76,77,79,0],[77,0,74,0,69,0,74,0],[70,74,79,0,76,0,72,76]],
  B=[[82,0,81,82,0,77,0,74],[79,0,0,76,79,0,84,0],[81,0,79,81,0,76,0,72],[77,0,0,74,77,0,81,0],[74,0,77,0,82,0,81,79],[79,0,76,0,72,0,76,79],[81,0,77,0,72,0,77,0],[79,0,0,0,72,74,76,0]],
  cA=[F,Dm,Bb,C7,F,Dm,[Gm,C7],F],cB=[Bb,C7,Am,Dm,Bb,C7,F,C7];
const lead=[...A,[77,0,0,0,0,72,74,76],...A,[77,0,81,0,77,0,0,0],...B,...A,[77,0,84,0,77,0,0,0]],chords=[...cA,...cA,...cB,...cA];
const steps=(bar,beat,sw)=>i=>(bar*4+(i>>1)+(i&1?sw:0))*beat;   // eighths, with a lilt
const pause=()=>new Promise(r=>setTimeout(r));
async function ride(sr){const beat=60/118,o=new Float32Array(Math.round(128*beat*sr));
  for(let b=0;b<32;b++){const at=steps(b,beat,.62),two=Array.isArray(chords[b][0])?chords[b]:[chords[b],chords[b]],sec=b>>3,L=lead[b];
    for(let h=0;h<2;h++){const c=two[h];pluck(o,sr,at(h*4),h&&two[0]===two[1]?(c[0]-5<41?c[0]+7:c[0]-5):c[0],beat*1.5,.85,.16,.994);       // bass, boom
      for(const i of[2,3])if(i===2||h||sec===3)c.slice(1).forEach((m,k)=>pluck(o,sr,at(h*4+i)+(i&1?2-k:k)*.011,m+12,i===2?.34:.2,i===2?.30:.17,.55,.991))}                     // ukulele, chick-a
    for(let i=0;i<8;i++)shake(o,sr,at(i),(i%4===2?.11:i&1?.045:.03),i%4===2?.05:.028);
    thump(o,sr,at(0),.34);thump(o,sr,at(4),.24);if(sec>0){tock(o,sr,at(3),880,.06);tock(o,sr,at(6),660,.07)}
    for(let i=0;i<8;i++){const m=L[i];if(!m)continue;let n=1;while(i+n<8&&!L[i+n])n++;const t=at(i),len=Math.min((i+n<8?at(i+n):at(0)+4*beat)-t,beat*1.7)*.86;
      if(sec===2){bell(o,sr,t,m+12,1.1,.13);pluck(o,sr,t,m,.7,.34,.5,.996)}else whistle(o,sr,t,m+12,len,.10);
      if(sec===1&&i%2===0)bell(o,sr,t,m+12,.8,.045);
      if(sec===3){const c=two[i>>2].map(x=>x%12);let h=m-3;while(!c.includes(h%12))h--;whistle(o,sr,t+.012,h+12,len,.05)}}
    await pause()}
  room(o,sr,.55);finish(o,.8);return o}
// the savanna has a tune of its own: warm and unhurried, with fingerpicked guitar, marimba, soft strings and a low flute
function marimba(o,sr,at,m,g){const f=hz(m),N=1.1*sr|0,s=at*sr|0;for(let i=0;i<N;i++){const t=i/sr,x=TAU*f*t;o[(s+i)%o.length]+=g*Math.min(1,t/.003)*Math.min(1,(N-i)/400)*(Math.sin(x)*Math.exp(-t*4.6)+.22*Math.sin(x*3.98)*Math.exp(-t*17))}}
async function savanna(sr){const beat=60/100,o=new Float32Array(Math.round(128*beat*sr)),
  D=[50,57,62,66],A=[45,57,61,64],B=[47,59,62,66],G=[43,55,59,62],F=[42,57,61,66],E=[40,55,59,64],
  a=[[78,0,0,78,76,0,74,0],[76,0,0,0,73,0,76,0],[78,0,0,78,81,0,78,0],[79,0,78,0,74,0,0,0],[78,0,0,78,76,0,74,0],[76,0,0,0,81,0,78,0],[79,0,0,78,76,0,73,0]],
  b=[[83,0,0,81,79,0,83,0],[81,0,0,0,76,0,0,0],[81,0,0,81,78,0,81,0],[78,0,0,0,74,0,0,0],[79,0,0,81,83,0,79,0],[81,0,0,78,74,0,78,0],[79,0,0,78,76,0,79,0],[76,0,0,0,0,0,0,0]],
  ca=[D,A,B,G,D,A,[G,A],D],tune=[...a,[74,0,0,0,0,0,0,0],...a,[74,0,0,0,0,0,74,76],...b,...a,[74,0,0,0,0,0,0,0]],ch=[...ca,...ca,G,A,F,B,G,D,E,A,...ca];
  for(let q=0;q<32;q++){const at=steps(q,beat,.55),two=Array.isArray(ch[q][0])?ch[q]:[ch[q],ch[q]],same=two[0]===two[1],sec=q>>3,L=tune[q];
    pluck(o,sr,at(0),two[0][0],same?beat*2.6:beat*1.7,.62,.10,.997);if(same)pluck(o,sr,at(5),two[0][0]+12,beat*1.2,.26,.10,.996);else pluck(o,sr,at(4),two[1][0],beat*1.7,.58,.10,.997);   // a round, slow bass
    [1,2,3,2,1,3,2,3].forEach((k,i)=>pluck(o,sr,at(i),two[i>>2][k],beat*1.6,i%4?.20:.25,.30,.997));                      // the guitar
    for(let h=0;h<2;h++)if(!h||!same)for(const m of two[h].slice(1))pad(o,sr,at(h*4),m,beat*(same?4.5:2.4),sec===0?.010:.019);        // strings, far back
    for(let i=0;i<8;i++)shake(o,sr,at(i),i%4===2?.040:.016,.035);
    if(sec){drum(o,sr,at(0),92,.20);drum(o,sr,at(3),165,.08);drum(o,sr,at(4),92,.12);drum(o,sr,at(6),205,.08)}
    for(let i=0;i<8;i++){const m=L[i];if(!m)continue;let n=1;while(i+n<8&&!L[i+n])n++;const t=at(i),len=Math.min(n,5)*beat/2*.94;
      if(sec!==1)marimba(o,sr,t,m,sec===2?.13:.25);if(sec)whistle(o,sr,t,m,len,sec===3?.105:.125);
      if(sec===3){const c=two[i>>2].map(x=>x%12);let h=m-3;while(!c.includes(h%12))h--;whistle(o,sr,t+.014,h,len,.05)}}
    await pause()}
  room(o,sr,.95);finish(o,.66);return o}
// the tundra: a slow snowy waltz. Celesta and guitar first, then the flute, then everybody
async function tundra(sr){const beat=60/126,o=new Float32Array(Math.round(192*beat*sr)),
  G=[43,55,59,62],E=[40,55,59,64],C=[48,55,60,64],D=[50,57,62,66],A=[45,57,60,64],B=[47,59,62,66],
  a=[[74,0,79,0,83,0],[83,0,0,0,79,0],[76,0,79,0,84,0],[81,0,0,0,0,0],[74,0,79,0,83,0],[86,0,0,0,83,0],[84,0,81,0,76,0],[78,0,0,0,0,0],[79,0,0,0,83,0],[86,0,0,0,83,0],[84,0,0,0,79,0],[83,0,0,0,74,0],[76,0,0,0,81,0],[84,0,81,0,78,0],[79,0,0,0,0,0],[0,0,0,0,0,0]],
  b=[[83,0,0,0,88,0],[86,0,0,0,83,0],[84,0,0,0,88,0],[86,0,0,0,0,0],[84,0,83,0,81,0],[83,0,0,0,79,0],[81,0,79,0,76,0],[78,0,0,0,0,0],[83,0,0,0,88,0],[86,0,0,0,83,0],[84,0,83,0,79,0],[83,0,0,0,0,0],[84,0,83,0,81,0],[86,0,84,0,81,0],[79,0,0,0,0,0],[0,0,0,0,74,0]],
  ca=[G,E,C,D,G,E,A,D,G,B,C,G,A,D,G,G],cb=[E,B,C,G,A,E,A,D,E,B,C,G,A,D,G,D],ch=[...ca,...ca,...cb,...ca],tune=[...a,...a,...b,...a];
  for(let q=0;q<64;q++){const c=ch[q],at=i=>(q*3+i/2)*beat,sec=q>>4,L=tune[q];
    pluck(o,sr,at(0),c[0],beat*2.8,.56,.10,.997);[1,2,3,2,3,2].forEach((k,i)=>i&&pluck(o,sr,at(i),c[k],beat*1.8,i%2?.15:.23,.30,.997));
    for(const m of c.slice(1))pad(o,sr,at(0),m,beat*3.5,[.010,.016,.022,.022][sec]);
    for(const i of[0,2,4])shake(o,sr,at(i),i?(sec?.032:.018):.05,.045);if(sec>1)for(const i of[2,4])bell(o,sr,at(i),c[i>>1]+24,.7,.020);if(sec)drum(o,sr,at(0),82,.13);
    for(let i=0;i<6;i++){const m=L[i];if(!m)continue;let n=1;while(i+n<6&&!L[i+n])n++;const t=at(i),len=Math.min(n+(n===6?1:0),7)*beat/2*.95;
      if(sec!==2)bell(o,sr,t,m+12,1.5,sec===1?.045:.10);if(sec===0||sec===3)marimba(o,sr,t,m,.15);if(sec)whistle(o,sr,t,m,len,sec===3?.10:.12);
      if(sec===3){const w=c.map(x=>x%12);let h=m-3;while(!w.includes(h%12))h--;whistle(o,sr,t+.014,h,len,.048)}}
    if(q%2)await pause()}
  room(o,sr,1.05);finish(o,.66);return o}
// the jungle: an easy sway in the shade. Nylon guitar, marimba and shakers, then the flute comes in over the top
async function jungle(sr){const beat=60/116,o=new Float32Array(Math.round(128*beat*sr)),
  C=[48,55,60,64],A=[45,57,60,64],D=[50,57,62,65],G=[43,55,59,65],F=[41,57,60,65],Fm=[41,56,60,65],D7=[50,57,60,66],
  a=[[79,0,76,79,0,81,0,79],[76,0,72,76,0,0,0,74],[77,0,74,77,0,81,0,77],[79,0,0,74,0,0,0,0],[79,0,76,79,0,84,0,83],[81,0,76,81,0,0,0,79],[77,0,81,77,0,74,0,71]],
  b=[[81,0,84,81,0,77,0,0],[80,0,84,80,0,77,0,0],[79,0,84,79,0,76,0,0],[81,0,76,0,72,0,0,0],[81,0,84,81,0,77,0,81],[78,0,81,78,0,74,0,78],[79,0,0,83,0,86,0,0],[83,0,79,77,74,0,71,74]],
  ca=[C,A,D,G,C,A,[D,G],C],tune=[...a,[72,0,0,0,0,0,0,0],...a,[72,0,0,0,0,76,77,79],...b,...a,[72,0,0,0,0,0,0,0]],ch=[...ca,...ca,F,Fm,C,A,F,D7,G,G,...ca];
  for(let q=0;q<32;q++){const at=steps(q,beat,.5),two=Array.isArray(ch[q][0])?ch[q]:[ch[q],ch[q]],sec=q>>3,L=tune[q],odd=q%2,low=m=>m>47?m-5:m+7;
    for(const[i,k]of[[0,0],[3,1],[4,1],[7,0]]){const c=two[i>>2];pluck(o,sr,at(i),k?low(c[0]):c[0],i%4===3?beat*.45:beat*1.3,i%4===3?.26:.56,.11,.996)}                      // the bass leans forward
    for(const i of odd?[1,2,5,6]:[0,2,3,6])two[i>>2].slice(1).forEach((m,k)=>pluck(o,sr,at(i)+k*.007,m,beat*.8,i===0||i===6?.17:.13,.26,.995));                              // guitar, off the beat
    for(let h=0;h<2;h++)if(!h||two[0]!==two[1])for(const m of two[h].slice(1))pad(o,sr,at(h*4),m,beat*(two[0]===two[1]?4.5:2.4),sec?.016:.008);
    for(let i=0;i<8;i++)shake(o,sr,at(i),i%2?.026:i%4===2?.060:.036,i%4===2?.04:.026);
    for(const i of odd?[2,4]:[0,3,6])tock(o,sr,at(i),sec===2?1180:980,.040);                                                                                               // woodblock
    if(sec){drum(o,sr,at(0),88,.16);drum(o,sr,at(3),190,.07);drum(o,sr,at(6),190,.09);drum(o,sr,at(7),150,.08)}
    for(let i=0;i<8;i++){const m=L[i];if(!m)continue;let n=1;while(i+n<8&&!L[i+n])n++;const t=at(i),len=Math.min(n,4)*beat/2*.92;
      if(sec!==2)marimba(o,sr,t,m,sec===1?.13:.24);else bell(o,sr,t,m+12,.9,.035);if(sec)whistle(o,sr,t,m,len,sec===2?.125:.10);
      if(sec===3){const c=two[i>>2].map(x=>x%12);let h=m-3;while(!c.includes(h%12))h--;marimba(o,sr,t+.012,h,.12)}}
    if(q%2)await pause()}
  room(o,sr,.85);finish(o,.66);return o}
// a steel pan: a round, bright note that shimmers, and rolls if it has to last
function pan(o,sr,at,m,len,g){const f=hz(m),hit=(t0,k)=>{const N=.9*sr|0,s=(at+t0)*sr|0;for(let i=0;i<N;i++){const t=i/sr,x=TAU*f*t;o[(s+i)%o.length]+=k*Math.min(1,t/.004)*Math.min(1,(N-i)/400)*(Math.sin(x+.35*Math.sin(x*2)*Math.exp(-t*9))*Math.exp(-t*4.4)+.34*Math.sin(x*2.003)*Math.exp(-t*5.5)+.10*Math.sin(x*3.01)*Math.exp(-t*9))}};hit(0,g);if(len>.8)for(let t=.17,i=0;t<len-.12;t+=.092,i++)hit(t,g*(.30+.05*(i%2)))}
// the beach: a ukulele, a steel pan and nowhere to be
async function beach(sr){const beat=60/104,o=new Float32Array(Math.round(128*beat*sr)),
  G=[43,67,71,74],E=[40,67,71,76],C=[48,67,72,76],D=[50,66,69,74],A=[45,69,72,76],
  a=[[74,0,71,74,0,79,0,78],[76,0,0,74,0,71,0,0],[72,0,76,79,0,76,0,74],[74,0,0,69,0,0,0,0],[74,0,71,74,0,79,0,81],[83,0,0,81,0,79,0,0],[76,0,79,76,0,74,0,69]],
  b=[[79,0,76,0,79,81,0,79],[83,0,79,0,74,0,0,0],[76,0,72,0,76,79,0,76],[78,0,74,0,69,0,0,0],[79,0,76,0,79,81,0,84],[83,0,79,0,83,0,0,0],[81,0,79,76,0,72,0,76],[74,0,78,0,81,0,84,81]],
  ca=[G,E,C,D,G,E,[C,D],G],tune=[...a,[71,0,67,0,0,0,0,0],...a,[71,0,67,0,0,71,74,76],...b,...a,[71,0,67,0,0,0,0,0]],ch=[...ca,...ca,C,G,A,D,C,G,A,D,...ca];
  for(let q=0;q<32;q++){const at=steps(q,beat,.57),two=Array.isArray(ch[q][0])?ch[q]:[ch[q],ch[q]],sec=q>>3,L=tune[q];
    for(const[i,k]of[[0,0],[3,1],[4,1],[7,0]]){const c=two[i>>2];pluck(o,sr,at(i),k?c[0]+(c[0]>46?-5:7):c[0],i%4===3?beat*.45:beat*1.3,i%4===3?.24:.52,.11,.996)}
    for(const[i,g,up]of[[0,.10,0],[2,.13,0],[3,.09,1],[5,.10,1],[6,.13,0],[7,.09,1]]){const c=two[i>>2].slice(1);(up?[...c].reverse():c).forEach((m,k)=>pluck(o,sr,at(i)+k*.013,m,beat*.62,g,.42,.990))}   // down, down-up, up-down-up
    for(let i=0;i<8;i++)shake(o,sr,at(i),i%2?.022:.036,.026);
    if(sec){drum(o,sr,at(0),84,.15);drum(o,sr,at(4),84,.12);for(const i of[2,6])tock(o,sr,at(i),720,.045);if(q%2)drum(o,sr,at(7),180,.07)}
    if(sec>1)for(let h=0;h<2;h++)if(!h||two[0]!==two[1])for(const m of two[h].slice(1))pad(o,sr,at(h*4),m-12,beat*(two[0]===two[1]?4.5:2.4),.013);
    for(let i=0;i<8;i++){const m=L[i];if(!m)continue;let n=1;while(i+n<8&&!L[i+n])n++;const t=at(i),len=n*beat/2;pan(o,sr,t,m,len,sec===2?.17:.21);
      if(sec===1||sec===3){const c=two[i>>2].slice(1).map(x=>x%12);let h=m-3;while(!c.includes(h%12))h--;pan(o,sr,t+.010,h,.1,.09)}if(sec===2)whistle(o,sr,t,m,Math.min(len,beat*2)*.92,.085)}
    if(q%2)await pause()}
  room(o,sr,.85);finish(o,.66);return o}
// the night: a lullaby by the fire. A slow fingerpicked guitar, a low flute, and strings a long way off
async function night(sr){const beat=60/84,o=new Float32Array(Math.round(128*beat*sr)),
  G=[43,55,59,62],E=[40,55,59,64],C=[48,55,60,64],D=[50,57,62,66],B=[47,59,62,66],A=[45,57,60,64],
  a=[[71,0,0,74,71,0,69,0],[67,0,0,0,0,0,69,71],[72,0,0,71,67,0,64,0],[69,0,0,0,0,0,0,0],[71,0,0,74,71,0,74,0],[74,0,0,0,71,0,69,0],[72,0,71,67,69,0,66,0]],
  b=[[76,0,0,74,71,0,67,0],[76,0,0,0,72,0,0,0],[74,0,0,71,67,0,71,0],[69,0,0,0,0,0,0,0],[76,0,0,74,71,0,74,0],[79,0,0,0,76,0,72,0],[72,0,0,71,69,0,72,0],[74,0,0,0,72,0,69,0]],
  ca=[G,E,C,D,G,B,[C,D],G],tune=[...a,[67,0,0,0,0,0,0,0],...a,[67,0,0,0,0,0,71,74],...b,...a,[67,0,0,0,0,0,0,0]],ch=[...ca,...ca,E,C,G,D,E,C,A,D,...ca];
  for(let q=0;q<32;q++){const at=steps(q,beat,.54),two=Array.isArray(ch[q][0])?ch[q]:[ch[q],ch[q]],same=two[0]===two[1],sec=q>>3,L=tune[q];
    pluck(o,sr,at(0),two[0][0],same?beat*3.2:beat*1.8,.60,.09,.998);if(same)pluck(o,sr,at(5),two[0][0]+12,beat*1.3,.20,.09,.997);else pluck(o,sr,at(4),two[1][0],beat*1.8,.55,.09,.998);
    [1,2,3,2,1,3,2,3].forEach((k,i)=>pluck(o,sr,at(i)+(i%2)*.006,two[i>>2][k],beat*1.9,i%4?.18:.23,.22,.998));                    // the guitar never hurries
    for(let h=0;h<2;h++)if(!h||!same)for(const m of two[h].slice(1))pad(o,sr,at(h*4),m,beat*(same?4.6:2.5),sec===0?.012:.021);
    if(sec>1){drum(o,sr,at(0),80,.12);drum(o,sr,at(4),80,.07);shake(o,sr,at(2),.018,.05);shake(o,sr,at(6),.018,.05)}
    for(let i=0;i<8;i++){const m=L[i];if(!m)continue;let n=1;while(i+n<8&&!L[i+n])n++;const t=at(i),len=Math.min(n,6)*beat/2*.95;
      if(sec===0||sec===3)pluck(o,sr,t,m,beat*2.4,sec?.26:.44,.20,.998);                                                       // the guitar sings it first
      if(sec)whistle(o,sr,t,m,len,sec===1?.115:.105);
      if(sec===3){const c=two[i>>2].map(x=>x%12);let h=m-3;while(!c.includes(h%12))h--;whistle(o,sr,t+.016,h,len,.045)}}
    if(q%2)await pause()}
  room(o,sr,1.05);finish(o,.62);return o}
async function mailroom(sr){const beat=60/84,o=new Float32Array(Math.round(64*beat*sr)),ch=[...cA,...cB],mel=[...A,[77,0,0,0,0,0,0,0],...B];
  for(let b=0;b<16;b++){const at=steps(b,beat,.56),two=Array.isArray(ch[b][0])?ch[b]:[ch[b],ch[b]];
    pluck(o,sr,at(0),two[0][0],beat*3,.6,.12,.997);pluck(o,sr,at(4),two[1][0]+(two[0]===two[1]?12:0),beat*2,.38,.12,.997);
    two[0].slice(1).forEach(m=>pad(o,sr,at(0),m,two[0]===two[1]?beat*4.4:beat*2.2,.022));if(two[0]!==two[1])two[1].slice(1).forEach(m=>pad(o,sr,at(4),m,beat*2.3,.022));
    [1,2,3,2,1,3,2,3].forEach((k,i)=>i&&pluck(o,sr,at(i),two[i>>2][k]+12,.8,.17,.4,.996));
    for(let i=0;i<8;i++)if(mel[b][i])bell(o,sr,at(i),mel[b][i]+12,1.6,i%2?.05:.085);
    await pause()}
  room(o,sr,.9);finish(o,.62);return o}
// the ending: the game's own theme, slowed right down. One guitar on a beach, then strings and flutes as the stars come out
async function finale(sr){const beat=60/74,o=new Float32Array(Math.round(128*beat*sr)),two_=c=>Array.isArray(c[0])?c:[c,c],ch=[...cA,...cA,...cB,...cA],end=[77,0,0,0,0,0,0,0],mel=[...A,end,...A,[77,0,0,0,0,72,74,76],...B,...A,end];
  for(let q=0;q<32;q++){const at=steps(q,beat,.53),two=two_(ch[q]),same=two[0]===two[1],sec=q>>3,L=mel[q],lo=m=>m>52?m-12:m;
    pluck(o,sr,at(0),lo(two[0][0]),same?beat*3.4:beat*1.9,.60,.09,.998);if(!same)pluck(o,sr,at(4),lo(two[1][0]),beat*1.9,.52,.09,.998);
    [1,2,3,2,1,3,2,3].forEach((k,i)=>pluck(o,sr,at(i)+(i%2)*.007,two[i>>2][k],beat*2,i%4?.17:.22,.24,.998));
    for(let h=0;h<2;h++)if(!h||!same)for(const m of two[h].slice(1)){const len=beat*(same?4.7:2.5);pad(o,sr,at(h*4),m,len,[.008,.020,.028,.030][sec]);if(sec>1)pad(o,sr,at(h*4),m+12,len,.011)}
    if(sec>0){drum(o,sr,at(0),74,.16);drum(o,sr,at(4),74,.10);shake(o,sr,at(2),.020,.06);shake(o,sr,at(6),.020,.06)}if(q%8===7&&sec<3)for(let i=0;i<8;i++)shake(o,sr,at(i),.006+.005*i,.07);
    for(let i=0;i<8;i++){const m=L[i];if(!m)continue;let n=1;while(i+n<8&&!L[i+n])n++;const t=at(i),len=Math.min(n,6)*beat/2*.96;whistle(o,sr,t,m,len,[.085,.105,.115,.115][sec]);if(sec!==1)pluck(o,sr,t,m,beat*2,.15,.2,.998);else marimba(o,sr,t,m,.10);
      if(sec>1){const c=two[i>>2].map(x=>x%12);let h=m-3;while(!c.includes(h%12))h--;whistle(o,sr,t+.015,h,len,.055)}if(sec===3&&!(i%2))bell(o,sr,t,m+12,1.8,.022)}
    if(q%2)await pause()}
  room(o,sr,1.15);finish(o,.64);return o}
export const SONGS={ride,savanna,tundra,jungle,beach,night,mailroom,finale};
// The notes are worked out on a second thread where the browser allows it, so the ride never stutters.
const worker=typeof document==='undefined'&&typeof self!=='undefined'&&typeof self.postMessage==='function'&&typeof window==='undefined';
if(worker)self.onmessage=async e=>{self.postMessage(0);const d=await SONGS[e.data.name](e.data.rate);self.postMessage(d,[d.buffer])};
function compose(name,rate){return new Promise((yes,no)=>{let w,slow,done=false;const here=()=>{if(done)return;done=true;w?.terminate();SONGS[name](rate).then(yes,no)};
  try{w=new Worker(new URL(import.meta.url),{type:'module'});w.onmessage=e=>{if(!e.data){clearTimeout(slow);return}if(done)return;done=true;w.terminate();yes(e.data)};w.onerror=e=>{e.preventDefault?.();here()};w.postMessage({name,rate});slow=setTimeout(here,8000)}catch{here()}})}
// ---- the player: one song at a time, with soft changes between them ----
export function jukebox(ctx){const RATE=32000,bufs={};let cur=null,want=null;
  const load=(c,n)=>bufs[n]??=compose(n,RATE).then(d=>{const b=c.createBuffer(1,d.length,RATE);b.copyToChannel(d,0);return b}).catch(e=>{delete bufs[n];throw e});
  let busy=null;   // songs are written one after another, so a phone is never asked for all of them at once
  function stop(s,t){const c=ctx(),g=s.gain.gain;g.cancelScheduledValues(c.currentTime);g.setTargetAtTime(0,c.currentTime,t/3);try{s.src?.stop(c.currentTime+t*2)}catch{}}
  return{ready(first){const c=ctx();if(!c)return;if(first)load(c,first).catch(()=>{});busy??=(async()=>{for(const n in SONGS)await load(c,n).catch(()=>{})})()},get now(){return cur?.src?cur.name:null},
    set(name,vol=1){const c=ctx();if(!c||c.state!=='running'&&!cur)return;
      if(cur?.name!==name){if(cur){cur.dead=true;stop(cur,.5);cur=null}
        if(name){const s=cur={name,vol:0,gain:c.createGain()};s.gain.gain.value=0;s.gain.connect(c.destination);load(c,name).then(b=>{if(s.dead)return;s.src=c.createBufferSource();s.src.buffer=b;s.src.loop=true;s.src.connect(s.gain);s.src.start(c.currentTime+.05);s.vol=-1}).catch(e=>console.error(e))}}
      if(cur?.src&&cur.vol!==vol){cur.vol=vol;cur.gain.gain.setTargetAtTime(vol,c.currentTime,.18)}}}}
