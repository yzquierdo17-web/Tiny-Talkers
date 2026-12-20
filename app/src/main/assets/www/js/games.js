/* Tiny Talkers: games */
const choices=g=>lvl(g)+1;              // 2, 3 or 4 answers
const promptBar=id=>`<div class="prompt"><button class="big" id="rep" aria-label="Hear again">${I.speaker}</button><div class="word" id="${id}"></div></div>`;
function wrongTap(b,g,parts){S.F.first=false;gameResult(g,false);b.classList.remove('wig');void b.offsetWidth;b.classList.add('wig');Sound.play('oops');talk([[P()==='es'?'¡Inténtalo otra vez!':'Try again!',P()],...parts])}

/* ---------- Find it ---------- */
const LETTER_ITEMS=()=>LETTERS_EN.map(x=>({id:'f'+x.ch,ch:x.ch,en:x.ch,es:x.ch,esName:(LETTERS_ES.find(e=>e.ch===x.ch)||{}).name,art:`<div class="bigl">${x.ch}</div>`}));
function findCats(){const l=lvl('find'),c=[['shapes',SHAPES],['colors',COLORS],['fruits',FRUITS],['animals',ANIMALS]];
 if(l>=2)c.push(['numbers',NUMS.slice(0,l>=3?10:5)],['food',FOOD],['feelings',FEELINGS]);
 if(l>=3)c.push(['letters',LETTER_ITEMS()]);return c}
const enP=(it,c)=>c==='colors'?it.en.toLowerCase():c==='numbers'?'number '+EN[it.n]:c==='letters'?'the letter '+it.ch:c==='feelings'?`the ${it.en.toLowerCase()} face`:'the '+it.en.toLowerCase();
const esP=(it,c)=>c==='colors'?'el '+it.es:c==='numbers'?'el número '+it.es:c==='letters'?'la letra '+(it.esName||it.ch):c==='feelings'?'la cara '+it.es:it.es;
const findAsk=()=>L().map(l=>[l==='es'?`Busca ${esP(S.F.target,S.F.cat)}`:`Find ${enP(S.F.target,S.F.cat)}!`,l]);
function find(){
 main.innerHTML=promptBar('ask')+`<div class="opts" id="opts"></div>`;
 $('#rep').onclick=()=>talk(findAsk());
 $('#opts').onclick=e=>{const b=e.target.closest('.opt');if(!b||S.F.busy)return;const o=S.F.opts[+b.dataset.i];
  if(o===S.F.target){S.F.busy=true;b.classList.add('yes');bounce(b);gameResult('find',true);celebrate();const up=adapt('find',S.F.first);S.t=setTimeout(findRound,up?3200:2300)}
  else wrongTap(b,'find',findAsk())};
 findRound();
}
function findRound(){
 const [cat,list]=pick(findCats()),opts=shuffle(list).slice(0,choices('find'));
 S.F={cat,opts,target:pick(opts),busy:false,first:true};
 $('#opts').className='opts n'+opts.length;
 $('#opts').innerHTML=opts.map((o,i)=>`<button class="opt pop" style="--d:${i*60}ms" data-i="${i}" aria-label="${esc(o.en)}">${o.art}</button>`).join('');
 $('#ask').innerHTML=S.F.cat==='letters'?S.F.target.ch:label(S.F.target);talk(findAsk());
}

/* ---------- Who says? ---------- */
const sndAsk=()=>{const a=S.F.target;return L().map(l=>{const s=a.snd[l];return[l==='es'?`¡${cap(s)}! ¿Quién dice ${s}?`:`${cap(s)}! ${cap(s)}! Who says ${s}?`,l]})};
function soundsGame(){
 main.innerHTML=promptBar('ask')+`<div class="opts" id="opts"></div>`;
 $('#rep').onclick=()=>talk(sndAsk());
 $('#opts').onclick=e=>{const b=e.target.closest('.opt');if(!b||S.F.busy)return;const o=S.F.opts[+b.dataset.i];
  if(o===S.F.target){S.F.busy=true;b.classList.add('yes');bounce(b);gameResult('sounds',true);
   celebrate(L().map(l=>[l==='es'?`¡${cap(o.es)} dice ${o.snd.es}!`:`The ${o.en.toLowerCase()} says ${o.snd.en}!`,l]));const up=adapt('sounds',S.F.first);S.t=setTimeout(soundRound,up?3400:2600)}
  else wrongTap(b,'sounds',sndAsk())};
 soundRound();
}
function soundRound(){
 const opts=shuffle(ANIMALS.filter(a=>a.snd)).slice(0,choices('sounds'));
 S.F={opts,target:pick(opts),busy:false,first:true};
 $('#opts').className='opts n'+opts.length;
 $('#opts').innerHTML=opts.map((o,i)=>`<button class="opt pop" style="--d:${i*60}ms" data-i="${i}" aria-label="${esc(o.en)}">${o.art}</button>`).join('');
 $('#ask').textContent=`${cap(S.F.target.snd[P()])}?`;talk(sndAsk());
}

/* ---------- Bubbles ---------- */
function bubbles(){
 main.innerHTML=`<div class="pond" id="pond"></div><p class="total" id="pops">0</p>`;
 let pops=0;const pond=$('#pond');pond.style.setProperty('--h',pond.clientHeight+'px');
 const spawn=()=>{if(pond.childElementCount>9)return;const c=pick(COLORS),inside=Math.random()<.3?pick([...ANIMALS,...FRUITS]):null,s=Math.round(76+Math.random()*50),w=document.createElement('div');
  w.className='rise';w.style.left=Math.max(0,Math.random()*(pond.clientWidth-s))+'px';w.style.setProperty('--d',(6+Math.random()*4).toFixed(1)+'s');
  w.innerHTML=`<button class="bub" style="--c:${inside?'#ffffff66':c.hex};--s:${s}px" aria-label="${esc(inside?inside.en:c.en)} bubble">${inside?inside.art:''}</button>`;
  w.addEventListener('animationend',e=>{if(e.target===w)w.remove()});
  const b=w.firstChild;b.onpointerdown=()=>{if(b.classList.contains('pop'))return;b.classList.add('pop');w.style.animationPlayState='paused';Sound.play('pop');sayName(inside||c);pops++;$('#pops').textContent=pops;if(pops%10===0)celebrate([],{silent:false});setTimeout(()=>w.remove(),320)};
  pond.appendChild(w)};
 spawn();S.iv=setInterval(spawn,900);
}

/* ---------- Count ---------- */
const countAsk=()=>L().map(l=>[l==='es'?'¡Vamos a contar! Toca cada uno.':"Let's count! Tap each one.",l]);
function count(){
 main.innerHTML=`<div class="prompt"><button class="big" id="rep" aria-label="Hear again">${I.speaker}</button><div class="word">${tx('count1')}</div></div><div class="field" id="field"></div><p class="total" id="tot"></p><div class="turn"><button class="pill go" id="more" hidden>${I.right}${tx('next')}</button></div>`;
 $('#more').onclick=countRound;$('#rep').onclick=()=>talk(countAsk());
 countRound();
}
function countRound(){
 const max=[3,5,10][lvl('count')-1],n=2+Math.floor(Math.random()*(max-1)),f=pick(FRUITS);let k=0;
 $('#more').hidden=true;$('#tot').textContent='';
 $('#field').innerHTML=Array.from({length:n},(_,i)=>`<button class="fr pop" style="--d:${i*50}ms" data-i="${i}" aria-label="${esc(f.en)}">${f.art}</button>`).join('');
 talk(countAsk());
 $('#field').onclick=e=>{const b=e.target.closest('.fr');if(!b||b.classList.contains('done'))return;
  k++;b.classList.add('done');b.insertAdjacentHTML('beforeend',`<em>${k}</em>`);bounce(b);Sound.play('count');
  if(k<n)talk(L().map(l=>[l==='es'?ES[k]:EN[k],l]));
  else{$('#tot').textContent=P()==='es'?`¡${k} ${f.esPl}!`:`${k} ${f.enPl}!`;gameResult('count',true);
   celebrate(L().map(l=>[l==='es'?`¡${cap(ES[k])} ${f.esPl}!`:`${cap(EN[k])} ${f.enPl}!`,l]));adapt('count',true);$('#more').hidden=false}};
}

/* ---------- Match ---------- */
function match(){
 const l=lvl('match'),pairs=[2,3,6][l-1],cols=[2,3,4][l-1],pool=shuffle([...FRUITS,...SHAPES,...ANIMALS,...FOOD]).slice(0,pairs),cards=shuffle([...pool,...pool]);
 main.innerHTML=`<div class="mem" style="--c:${cols}">${cards.map((c,i)=>`<button class="mc pop" style="--d:${i*40}ms" data-i="${i}" aria-label="Card ${i+1}"><div><span class="b"></span><span class="f">${c.art}</span></div></button>`).join('')}</div><div class="turn"><button class="pill go" id="more" hidden>${I.right}${tx('next')}</button></div>`;
 let open=[],done=0,lock=false,miss=0;
 $('#more').onclick=match;
 main.querySelector('.mem').onclick=e=>{const b=e.target.closest('.mc');if(!b||lock||b.classList.contains('up'))return;
  b.classList.add('up');Sound.play('flip');sayName(cards[+b.dataset.i]);open.push(b);
  if(open.length<2)return;const [a,c]=open;open=[];
  if(cards[+a.dataset.i]===cards[+c.dataset.i]){a.classList.add('ok');c.classList.add('ok');Sound.play('drop');
   if(++done===pairs){gameResult('match',true);S.t=setTimeout(()=>{celebrate();adapt('match',miss<=pairs);$('#more').hidden=false},700)}}
  else{lock=true;miss++;S.t=setTimeout(()=>{a.classList.remove('up');c.classList.remove('up');lock=false},1100)}};
}

/* ---------- Color in (tracing) ---------- */
const TRACE_SHAPES={circle:'M50 12A38 38 0 1 1 49.9 12Z',square:'M16 16H84V84H16Z',triangle:'M50 12L88 84H12Z',star:'M'+starPts(50,54,42,18).split(' ').join('L')+'Z',heart:'M50 86C20 66 8 46 20 30C32 18 46 24 50 34C54 24 68 18 80 30C92 46 80 66 50 86Z'};
function trace(){
 const l=lvl('trace');S.tmode=S.tmode||['shapes','numbers','letters'][l-1];
 main.innerHTML=`<div class="chips" id="tmodes">${[['shapes','◯ △'],['numbers','1 2 3'],['letters','A B C']].map(([k,t])=>`<button data-m="${k}" class="${S.tmode===k?'on':''}">${t}</button>`).join('')}</div>
 <div class="tracebox"><canvas id="tmask" hidden></canvas><canvas id="tcan"></canvas></div>
 <div class="turn"><button class="pill" id="tclear">${I.eraser}${tx('clear')}</button><button class="pill" id="rep">${I.speaker}</button><button class="pill go" id="tnext">${I.right}</button></div>`;
 $('#tmodes').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.tmode=b.dataset.m;trace()};
 const can=$('#tcan'),mask=$('#tmask'),box=can.parentElement;
 const W=Math.floor(Math.min(box.clientWidth,window.innerHeight*.58,560)),dpr=1;
 [can,mask].forEach(c=>{c.width=W*dpr;c.height=W*dpr;c.style.width=W+'px';c.style.height=W+'px'});
 const cx=can.getContext('2d'),mx=mask.getContext('2d');
 let target,ink=[],pass=false;
 const crayons=['#E53935','#FB8C00','#FDD835','#43A047','#1E88E5','#8E24AA','#FF5C8A'];let ci=0;
 function drawTarget(g,fill){g.save();g.scale(W/100,W/100);
  if(target.path){const p=new Path2D(target.path);g.fillStyle=fill;g.fill(p);if(fill!=='#000'){g.setLineDash([3,2.5]);g.lineWidth=1.4;g.strokeStyle='#9bb7c9';g.stroke(p)}}
  else{g.font='700 86px Fredoka, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=fill;g.fillText(target.ch,50,56);if(fill!=='#000'){g.setLineDash([3,2.5]);g.lineWidth=1.2;g.strokeStyle='#9bb7c9';g.strokeText(target.ch,50,56)}}
  g.restore()}
 function newTarget(){
  const m=S.tmode;pass=false;ink=[];
  if(m==='shapes'){const k=pick(Object.keys(TRACE_SHAPES));target={path:TRACE_SHAPES[k],it:SHAPES.find(s=>s.id===k)}}
  else if(m==='numbers'){const n=1+Math.floor(Math.random()*(l>=3?9:5));target={ch:String(n),it:NUMS[n-1]}}
  else{const x=pick(LETTERS_EN.slice(0,l>=3?26:10));target={ch:x.ch,it:{en:x.ch,es:x.ch,id:x.id},letter:true}}
  mx.clearRect(0,0,W,W);drawTarget(mx,'#000');paint();ask()}
 function paint(){cx.clearRect(0,0,W,W);cx.fillStyle='#fff';cx.fillRect(0,0,W,W);drawTarget(cx,'#E3F2FD');
  cx.lineCap='round';cx.lineJoin='round';cx.lineWidth=W*.085;
  ink.forEach(s=>{cx.strokeStyle=s.c;cx.beginPath();s.p.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));if(s.p.length===1)cx.lineTo(s.p[0][0]+.1,s.p[0][1]);cx.stroke()})}
 const tName=l2=>target.letter?(l2==='es'?`la letra ${(LETTERS_ES.find(e=>e.ch===target.ch)||{}).name||target.ch}`:`the letter ${target.ch}`):S.tmode==='numbers'?(l2==='es'?`el número ${target.it.es}`:`the number ${target.it.en.toLowerCase()}`):(l2==='es'?target.it.es:`the ${target.it.en.toLowerCase()}`);
 function ask(){talk(L().map(l2=>[l2==='es'?`¡Colorea ${tName('es')}!`:`Color in ${tName('en')}!`,l2]))}
 function check(){
  if(pass)return;
  const m=mx.getImageData(0,0,W,W).data,c=cx.getImageData(0,0,W,W).data;let inM=0,cov=0,inkN=0,inkIn=0;
  for(let y=0;y<W;y+=4)for(let x=0;x<W;x+=4){const i=(y*W+x)*4,isM=m[i+3]>128,r=c[i],g=c[i+1],b=c[i+2];
   const isInk=!(r>250&&g>250&&b>250)&&!(r===227&&g===242&&b===253)&&!(Math.abs(r-155)<30&&Math.abs(g-183)<30&&Math.abs(b-201)<30);
   if(isM){inM++;if(isInk)cov++}if(isInk){inkN++;if(isM)inkIn++}}
  const need=[.45,.55,.6][l-1];S.tcov=inM?cov/inM:0;S.tprec=inkN?inkIn/inkN:0;
  if(S.tcov>=need&&S.tprec>=.5){pass=true;gameResult('trace',true);celebrate();const up=adapt('trace',ink.length<=12);S.t=setTimeout(newTarget,up?3200:2400)}}
 let cur=null;
 const pos=e=>{const r=can.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*W/r.height]};
 can.onpointerdown=e=>{if(pass)return;can.setPointerCapture(e.pointerId);cur={c:crayons[ci++%crayons.length],p:[pos(e)]};ink.push(cur);paint()};
 can.onpointermove=e=>{if(!cur)return;cur.p.push(pos(e));paint()};
 can.onpointerup=can.onpointercancel=()=>{if(!cur)return;cur=null;check()};
 $('#tclear').onclick=()=>{ink=[];Sound.play('whoosh');paint()};
 $('#tnext').onclick=()=>{Sound.play('flip');newTarget()};
 $('#rep').onclick=ask;
 S.trace={check,get:()=>({target,W})};
 newTarget();
}

/* ---------- Sort into baskets ---------- */
const SORT_COLORS=['red','blue','yellow','green'].map(id=>COLORS.find(c=>c.id===id));
function sortGame(){
 const l=lvl('sort'),byShape=l>=3,nB=l>=2?3:2,nItems=[4,6,6][l-1];
 const kinds=byShape?shuffle(['circle','square','triangle']).slice(0,nB):shuffle(SORT_COLORS).slice(0,nB);
 const items=Array.from({length:nItems},(_,i)=>{const k=kinds[i%nB];return byShape?{key:k,shape:k,color:pick(SORT_COLORS).hex}:{key:k.id,shape:pick(['circle','square','triangle','star','heart']),color:k.hex,cname:k}});
 const basketIcon=k=>byShape?SV(SHAPE_PATH[k]('#fff')):`<i style="background:${k.hex}"></i>`;
 main.innerHTML=`<div class="prompt"><button class="big" id="rep" aria-label="Hear again">${I.speaker}</button><div class="word sm">${tx(byShape?'sortShape':'sortColor')}</div></div>
 <div class="sortzone" id="sz">${shuffle(items).map((it,i)=>`<button class="si" data-k="${it.key}" data-n="${i}" style="left:${8+(i%3)*30}%;top:${6+Math.floor(i/3)*30}%">${shapeArt(it.shape,it.color)}</button>`).join('')}
 <div class="baskets">${kinds.map(k=>`<div class="bask" data-k="${byShape?k:k.id}"><div class="bin"></div><svg viewBox="0 0 100 60" aria-hidden="true"><path d="M4 4H96L84 58H16Z" fill="#C68B59" stroke="#8D5A2B" stroke-width="3"/><path d="M10 20H90M14 38H86" stroke="#8D5A2B" stroke-width="2"/></svg><div class="tag">${basketIcon(k)}</div></div>`).join('')}</div></div>`;
 const ask=()=>talk([[tx(byShape?'sortShape':'sortColor'),P()]]);$('#rep').onclick=ask;ask();
 const sz=$('#sz');let first=true,left=nItems;
 sz.querySelectorAll('.si').forEach(el=>{
  let start=null,orig;
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);const r=sz.getBoundingClientRect();orig={l:el.style.left,t:el.style.top};start={x:e.clientX,y:e.clientY,ox:el.offsetLeft,oy:el.offsetTop,r};el.classList.add('drag');Sound.play('tap')};
  el.onpointermove=e=>{if(!start)return;el.style.left=(start.ox+e.clientX-start.x)+'px';el.style.top=(start.oy+e.clientY-start.y)+'px'};
  el.onpointerup=el.onpointercancel=e=>{if(!start)return;start=null;el.classList.remove('drag');
   const hit=[...sz.querySelectorAll('.bask')].find(b=>{const r=b.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top-20&&e.clientY<=r.bottom});
   if(hit&&hit.dataset.k===el.dataset.k){Sound.play('drop');hit.querySelector('.bin').insertAdjacentHTML('beforeend',el.innerHTML);bounce(hit);el.remove();left--;
    const it=byShape?SHAPES.find(s=>s.id===el.dataset.k):COLORS.find(c=>c.id===el.dataset.k);if(it)sayName(it);
    if(!left){gameResult('sort',true);celebrate();const up=adapt('sort',first);S.t=setTimeout(sortGame,up?3400:2600)}}
   else{if(hit){first=false;gameResult('sort',false);Sound.play('oops');talk([[P()==='es'?'¡Ups! Inténtalo otra vez.':'Oops! Try another basket.',P()]])}
    el.style.left=orig.l;el.style.top=orig.t;el.classList.add('wig');setTimeout(()=>el.classList.remove('wig'),400)}};
 });
}

/* ---------- Sticker book ---------- */
const SCENE=`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="#7FD4F5"/><circle cx="340" cy="54" r="30" fill="#FFD23F"/><path d="M0 190Q100 140 200 180Q300 140 400 170V300H0Z" fill="#8BC34A"/><path d="M0 230Q120 200 240 228Q330 210 400 230V300H0Z" fill="#7CB342"/><ellipse cx="290" cy="250" rx="70" ry="22" fill="#4FC3F7"/><rect x="58" y="120" width="14" height="80" fill="#8D6E63"/><circle cx="65" cy="110" r="38" fill="#43A047"/><path d="M40 60Q60 40 90 56Q110 44 130 60Q110 72 40 60Z" fill="#fff"/></svg>`;
let pend=null;
function stickerBook(){
 pend=null;const have=STICKERS.filter(s=>stats.stickers.includes(s.id));
 main.innerHTML=`<p class="hint">${tx('stickHint')} <b>${have.length}/${STICKERS.length}</b></p>
 <div class="scene" id="scene">${SCENE}<div id="placed"></div><div class="trashz" id="trashz">${I.trash}</div></div>
 <div class="tray" id="tray">${[...have,...STICKERS.filter(s=>!have.includes(s))].map(s=>{const got=stats.stickers.includes(s.id);return `<button class="tst ${got?'':'lock'}" data-id="${s.id}" aria-label="${esc(s.en)}">${s.art}${got?'':'<b>?</b>'}</button>`}).join('')}</div>
 <div class="turn"><button class="pill" id="stClear"><i></i>${I.trash}${tx('clear')}</button></div>`;
 const scene=$('#scene'),placed=$('#placed'),trash=$('#trashz');
 const drawPlaced=()=>{placed.innerHTML=stats.placed.map((p,i)=>{const s=STICKERS.find(x=>x.id===p.id);return s?`<button class="pst" data-i="${i}" style="left:${p.x}%;top:${p.y}%">${s.art}</button>`:''}).join('')};
 drawPlaced();
 let drag=null;
 const startDrag=(e,html,from)=>{const g=document.createElement('div');g.className='ghost';g.innerHTML=html;document.body.appendChild(g);drag={g,from};moveDrag(e);trash.classList.toggle('show',from.type==='placed')};
 const moveDrag=e=>{if(!drag)return;drag.g.style.left=e.clientX+'px';drag.g.style.top=e.clientY+'px';const r=trash.getBoundingClientRect();trash.classList.toggle('over',e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)};
 const endDrag=e=>{if(!drag)return;const r=scene.getBoundingClientRect(),inS=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom,overT=trash.classList.contains('over');
  const x=Math.max(0,Math.min(84,(e.clientX-r.left)/r.width*100-8)),y=Math.max(0,Math.min(80,(e.clientY-r.top)/r.height*100-10));
  if(drag.from.type==='tray'&&inS&&!overT){if(stats.placed.length>=40)stats.placed.shift();stats.placed.push({id:drag.from.id,x:+x.toFixed(1),y:+y.toFixed(1)});Sound.play('sticker')}
  else if(drag.from.type==='placed'){if(overT||!inS){stats.placed.splice(drag.from.i,1);Sound.play('whoosh')}else{Object.assign(stats.placed[drag.from.i],{x:+x.toFixed(1),y:+y.toFixed(1)});Sound.play('drop')}}
  drag.g.remove();drag=null;trash.classList.remove('show','over');save();drawPlaced()};
 $('#tray').onpointerdown=e=>{const b=e.target.closest('.tst');if(!b)return;const s=STICKERS.find(x=>x.id===b.dataset.id);
  if(b.classList.contains('lock')){Sound.play('oops');bounce(b);return}
  pend={x:e.clientX,y:e.clientY,s}};
 placed.onpointerdown=e=>{const b=e.target.closest('.pst');if(!b)return;e.preventDefault();const i=+b.dataset.i,s=STICKERS.find(x=>x.id===stats.placed[i].id);
  b.style.visibility='hidden';bounce(b);if(s)sayName(s);startDrag(e,s.art,{type:'placed',i})};
 S.stickDrag={move:moveDrag,end:endDrag,start:(e,st)=>startDrag(e,st.art,{type:'tray',id:st.id})};
 holdable($('#stClear'),1200,()=>{stats.placed=[];save();Sound.play('whoosh');drawPlaced()});
}
window.addEventListener('pointermove',e=>{if(S.screen!=='stickers'||!S.stickDrag)return;
 if(pend){if(pend.y-e.clientY>12){const p=pend;pend=null;sayName(p.s);S.stickDrag.start(e,p.s)}else if(Math.abs(e.clientX-pend.x)>16)pend=null}
 S.stickDrag.move(e)});
window.addEventListener('pointerup',e=>{if(pend&&S.screen==='stickers')sayName(pend.s);pend=null;if(S.screen==='stickers'&&S.stickDrag)S.stickDrag.end(e)});
window.addEventListener('pointercancel',e=>{pend=null;if(S.screen==='stickers'&&S.stickDrag)S.stickDrag.end(e)});
