/* Tiny Talkers: navigation, home, menus, learning screens, talking + listening */
const PARENT={talkmenu:'home',pack:'talkmenu',letters:'home',shapes:'home',numbers:'home',colors:'home',fruits:'home',feelings:'home',games:'home',stickers:'home',
 find:'games',sounds:'games',bubbles:'games',count:'games',match:'games',trace:'games',sort:'games'};
const PACKS={first:TALK,animals:ANIMALS,body:BODY,family:FAMILY,food:FOOD,clothes:CLOTHES,actions:ACTIONS};
function go(s,param=null){S.screen=s;S.param=param;Sound.play('tap');render();window.scrollTo(0,0)}
function clear(){
 clearInterval(S.iv);clearTimeout(S.t);clearTimeout(S.t2);if(S.io)S.io.disconnect();S.io=null;S.keys=null;S.expect=null;S.listening=false;
 if(S.abcStop){S.abcStop();S.abcStop=null}
 try{synth&&synth.cancel()}catch(e){};try{AND&&AND.stop()}catch(e){};setTalking(false)}
function render(){
 clear();const sc=S.screen;
 $('#homeBtn').style.visibility=sc==='home'?'hidden':'visible';
 $('#title').textContent=sc==='pack'?tx('p_'+S.param):tx(sc);$('#starN').textContent=stars;
 (SCREENS[sc]||SCREENS.home)();
 if(sc!=='home')track(sc==='pack'?'pack_'+S.param:sc);
}

/* ---------- tiles ---------- */
const CLOUD=`<svg viewBox="0 0 120 50" aria-hidden="true"><path d="M20 44Q4 44 6 32Q8 22 22 24Q26 8 46 10Q60 2 72 14Q90 8 96 24Q116 24 114 36Q112 46 96 44Z" fill="#fff"/></svg>`;
const TILE_ART={
 talkmenu:SV(`<path d="M14 18h72a8 8 0 018 8v36a8 8 0 01-8 8H44L24 88V70H14a8 8 0 01-8-8V26a8 8 0 018-8z" fill="#fff"/>`+face(50,42)),
 letters:SV(`<text x="50" y="68" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="44" fill="#fff">ABC</text>`),
 shapes:SV(`<circle cx="32" cy="64" r="24" fill="#fff"/><path d="M66 10L96 64H36Z" fill="#FF5C8A"/><rect x="58" y="60" width="32" height="32" rx="4" fill="#3D8BFD"/>`),
 numbers:SV(`<text x="50" y="66" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="46" fill="#fff">123</text>`),
 colors:SV(`<circle cx="36" cy="38" r="24" fill="#FFD23F" stroke="#fff" stroke-width="4"/><circle cx="64" cy="38" r="24" fill="#FF5C8A" stroke="#fff" stroke-width="4"/><circle cx="50" cy="64" r="24" fill="#4ECB71" stroke="#fff" stroke-width="4"/>`),
 fruits:FRUITS[0].art,feelings:FEELINGS[0].art,
 games:SV(`<rect x="6" y="28" width="88" height="46" rx="23" fill="#fff"/><path d="M28 42v18M19 51h18" stroke="#3D8BFD" stroke-width="7" stroke-linecap="round"/><circle cx="66" cy="44" r="6" fill="#FF6B6B"/><circle cx="78" cy="57" r="6" fill="#FFD23F"/>`),
 stickers:SV(`<path d="M14 14H72L86 28V86H14Z" fill="#fff"/><path d="M72 14V28H86Z" fill="#ddd"/><polygon points="${starPts(50,54,28,12)}" fill="#FFD23F" stroke="#F5A800" stroke-width="3"/>`),
 find:SV(`<circle cx="42" cy="42" r="26" fill="#fff" stroke="#1B2A4A" stroke-width="8"/><path d="M61 61L88 88" stroke="#1B2A4A" stroke-width="12" stroke-linecap="round"/>`),
 sounds:ANIMALS.find(a=>a.id==='cow').art,
 bubbles:SV(`<circle cx="36" cy="60" r="26" fill="#fff8" stroke="#fff" stroke-width="4"/><circle cx="68" cy="34" r="18" fill="#fff8" stroke="#fff" stroke-width="4"/><circle cx="74" cy="76" r="11" fill="#fff8" stroke="#fff" stroke-width="4"/>`),
 count:SV(`<circle cx="22" cy="50" r="14" fill="#fff"/><circle cx="50" cy="50" r="14" fill="#fff"/><circle cx="78" cy="50" r="14" fill="#fff"/><text x="50" y="92" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="20" fill="#1B2A4A">1 2 3</text>`),
 match:SV(`<rect x="10" y="18" width="38" height="56" rx="8" fill="#fff" transform="rotate(-8 29 46)"/><rect x="52" y="26" width="38" height="56" rx="8" fill="#fff" transform="rotate(8 71 54)"/><circle cx="29" cy="46" r="10" fill="#FF6B6B"/><circle cx="71" cy="54" r="10" fill="#FF6B6B"/>`),
 trace:SV(`<path d="M20 80L70 20L84 32L34 92Z" fill="#FFD23F"/><path d="M70 20L78 10L92 22L84 32Z" fill="#FF6B6B"/><path d="M20 80L14 96L34 92Z" fill="#F5C29A"/><path d="M8 60Q30 40 46 56" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`),
 sort:SV(`<path d="M12 46H88L78 90H22Z" fill="#C68B59" stroke="#8D5A2B" stroke-width="3"/><path d="M12 46Q50 6 88 46" stroke="#8D5A2B" stroke-width="5" fill="none"/><circle cx="36" cy="40" r="11" fill="#E53935"/><circle cx="62" cy="38" r="11" fill="#1E88E5"/>`)
};
const LVLGAMES=['find','sounds','count','match','trace','sort'];
const tiles=list=>`<div class="grid">${list.map(([k,c,art,lab],i)=>`<button class="tile pop" data-go="${k}" style="background:${c};--d:${i*45}ms">${art||TILE_ART[k]}<span>${lab||tx(k)}</span>${LVLGAMES.includes(k)?`<em class="lv">${'★'.repeat(lvl(k))}${'☆'.repeat(3-lvl(k))}</em>`:''}</button>`).join('')}</div>`;

const SCREENS={
 home(){
  main.innerHTML=`<section class="hero"><div class="clouds"><i>${CLOUD}</i><i>${CLOUD}</i><i>${CLOUD}</i></div>
   <button class="hk" id="kikiBtn" aria-label="Kiki">${BUDDY}</button>
   <div class="hello"><div class="av">${ART(set.avatar)||''}</div><h2>${esc(set.name?tx('hiName'):tx('hi'))}</h2><p>${tx('tapme')}</p></div></section>
   ${synth||AND?'':'<p class="warn">Voice is not available in this viewer. Open the page in Chrome or Safari to hear the words.</p>'}
   ${tiles([['talkmenu','#FF6B6B'],['letters','#3D8BFD'],['shapes','#FFD23F'],['numbers','#4ECB71'],['colors','#A66CFF'],['fruits','#FF9F43'],['feelings','#26C6DA'],['games','#FF5C8A'],['stickers','#8BC34A',null,`${tx('stickers')} ${stats.stickers.length}/${STICKERS.length}`]])}
   <button class="grown" id="grown"><i></i><b>${tx('grown')}</b></button>`;
  $('#kikiBtn').onclick=()=>{Sound.unlock();Sound.applyMusic();Sound.play('boing');kiki('dance',2000);
   const n=set.name;talk(L().map(l=>[l==='es'?`¡Hola${n?', '+n:''}! Soy Kiki. ¿Qué quieres aprender hoy?`:`Hi${n?', '+n:''}! I'm Kiki. What do you want to learn today?`,l]))};
  holdable($('#grown'),1500,openPanel);
 },
 talkmenu(){main.innerHTML=tiles(Object.keys(PACKS).map((k,i)=>['pack:'+k,['#FF6B6B','#FF9F43','#FFD23F','#4ECB71','#26C6DA','#3D8BFD','#A66CFF'][i],PACKS[k][0].art,tx('p_'+k)]))},
 pack(){learn(PACKS[S.param]||TALK,{talk:true})},
 shapes(){learn(SHAPES)},
 numbers(){learn(NUMS.slice(0,set.age==='little'&&lvl('find')<2?5:10))},
 fruits(){learn(FRUITS)},
 colors(){learn(COLORS)},
 feelings(){learn(FEELINGS,{say:it=>talk(L().map(l=>[l==='es'?`${cap(it.es)}. Me siento ${it.es}.`:`${it.en}. I feel ${it.en.toLowerCase()}!`,l]))})},
 letters(){letters()},
 games(){main.innerHTML=tiles([['find','#FFD23F'],['sounds','#FF9F43'],['bubbles','#26C6DA'],['count','#4ECB71'],['match','#FF5C8A'],['trace','#A66CFF'],['sort','#3D8BFD']])},
 find(){find()},sounds(){soundsGame()},bubbles(){bubbles()},count(){count()},match(){match()},trace(){trace()},sort(){sortGame()},stickers(){stickerBook()}
};
main.addEventListener('click',e=>{const t=e.target.closest('[data-go]');if(!t)return;const [s,p]=t.dataset.go.split(':');Sound.unlock();Sound.applyMusic();go(p?'pack':s,p||null)});

/* ---------- swipe cards ---------- */
function learn(items,{talk:isTalk=false,say=null}={}){
 S.idx=-1;
 main.innerHTML=`${S.top||''}<div class="deck" id="deck">${items.map((it,i)=>`<button class="card" data-i="${i}" aria-label="${esc(it.en||it.ch||'')}">${it.art}<div class="word">${it.lbl||label(it)}</div>${isTalk?'<div class="bubble" hidden></div>':''}</button>`).join('')}</div>
 ${isTalk?`<div class="turn"><button class="pill" id="again">${I.speaker}${tx('again')}</button>${AND?`<button class="pill mic" id="mic">${I.mic}${tx('listen')}</button>`:''}<button class="pill go" id="said">${I.star}${tx('said')}</button></div>`:''}
 <div class="nav"><button class="big" id="prev" aria-label="Previous">${I.left}</button><div class="dots">${items.map(()=>'<b></b>').join('')}</div><button class="big" id="next" aria-label="Next">${I.right}</button></div>`;
 S.top='';
 const deck=$('#deck'),cards=[...deck.children],dots=$$('.dots b');
 const show=i=>{if(S.idx>=0&&i!==S.idx)Sound.play('flip');S.idx=i;dots.forEach((b,j)=>b.classList.toggle('on',j===i));bounce(cards[i]);
  isTalk?talkWord(items[i],cards[i]):say?say(items[i]):sayName(items[i])};
 S.io=new IntersectionObserver(es=>es.forEach(e=>{const i=+e.target.dataset.i;if(e.isIntersecting&&i!==S.idx)show(i)}),{root:deck,threshold:.6});
 cards.forEach(c=>S.io.observe(c));
 deck.onclick=e=>{const c=e.target.closest('.card');if(c)show(+c.dataset.i)};
 const goTo=d=>{const i=Math.max(0,Math.min(items.length-1,S.idx+d));deck.scrollTo({left:i*(deck.clientWidth+16),behavior:'smooth'})};
 $('#prev').onclick=()=>goTo(-1);$('#next').onclick=()=>goTo(1);
 S.keys=e=>{if(e.key==='ArrowLeft')goTo(-1);if(e.key==='ArrowRight')goTo(1)};
 if(isTalk){$('#again').onclick=()=>talkWord(items[S.idx],cards[S.idx]);
  $('#said').onclick=()=>{stopListen();markSaid(items[S.idx]);celebrate()};
  if(AND)$('#mic').onclick=()=>{if(S.listening){stopListen();return}S.word={it:items[S.idx],card:cards[S.idx],tries:0};startListen()}}
}
const markSaid=it=>{if(it){stats.said[it.id]=(stats.said[it.id]||0)+1;save()}};
function talkWord(it,card){
 const p=P(),w=bareW(it,p),parts=nameParts(it);
 if(!S.recs.has(recKey(p,it)))parts.push([w,p,.55]);
 if(it.snd)parts.push([p==='es'?`${cap(it.es)} dice: ${it.snd.es}`:`The ${it.en.toLowerCase()} says: ${it.snd.en}`,p]);
 if(S.param==='body')parts.push([p==='es'?`¡Toca ${it.es.replace(/^(el|la|los|las) /,m=>({'el ':'tu ','la ':'tu ','los ':'tus ','las ':'tus '}[m]))}!`:`Touch your ${it.en.toLowerCase()}!`,p]);
 parts.push([p==='es'?`¡Te toca! Di: ${w}`:`Your turn! Say: ${w}`,p]);
 stopListen();talk(parts);
 S.word={it,card,tries:0};if(canMic())S.expect=S.word;
 const b=card.querySelector('.bubble');b.hidden=false;b.textContent=`${tx('yourturn')} ${cap(w)}`;
}

/* ---------- ABC ---------- */
function letters(){
 const es=P()==='es',src=es?LETTERS_ES:LETTERS_EN;
 const items=src.map(x=>({id:x.id,ch:x.ch,en:x.ch,es:x.ch,name:x.name,word:x.word,art:`<div class="lt"><b>${x.ch}${x.ch.toLowerCase()}</b>${x.art}</div>`,lbl:`${x.ch} · ${esc(cap(x.word))}`}));
 S.top=`<div class="turn"><button class="pill go" id="sing">${I.music}${tx('sing')}</button></div>`;
 learn(items,{say:x=>talk(es?[[`${x.name}. ${cap(x.name)} de ${x.word}.`,'es']]:[[`${x.ch}. ${x.ch} is for ${x.word}!`,'en']])});
 $('#sing').onclick=abcSong;
}
function abcSong(){
 clear();const ov=document.createElement('div');ov.className='abc';ov.id='abc';
 ov.innerHTML=`<div class="abcin"><div class="abck">${BUDDY}</div><div class="abcg">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(c=>`<b>${c}</b>`).join('')}</div><button class="big" id="abcX" aria-label="Close">${I.left}</button></div>`;
 main.appendChild(ov);const cells=[...ov.querySelectorAll('.abcg b')];
 kiki('dance',30000);Sound.pauseMusic();
 S.abcStop=Sound.abcSong(i=>{cells.forEach((c,j)=>c.classList.toggle('on',j===i));if(cells[i])bounce(cells[i])},()=>{S.abcStop=null;ov.remove();kiki(null);Sound.applyMusic();celebrate()});
 $('#abcX').onclick=()=>{if(S.abcStop){S.abcStop();S.abcStop=null}ov.remove();kiki(null);Sound.applyMusic()};
}

/* ---------- listening (Android app only) ---------- */
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zñ ]/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]}
function heardOK(alts,it){
 const targets=[it.en,bare(it.es)].map(norm);
 for(const alt of alts.map(norm)){if(!alt)continue;
  for(const w of [alt,...alt.split(' ')])for(const t of targets){
   if(w===t||(w.length>2&&alt.includes(t))||lev(w,t)<=Math.max(1,Math.floor(t.length/3))||(set.age==='little'&&w.length>1&&w.slice(0,2)===t.slice(0,2)))return true}}
 return false}
const micBtn=()=>document.getElementById('mic');
const bubbleSay=t=>{const c=S.word&&S.word.card,b=c&&c.querySelector('.bubble');if(b){b.hidden=false;b.textContent=t}};
function canMic(){try{return !!(AND&&set.mic&&AND.canListen())}catch(e){return false}}
function startListen(){
 if(!canMic()||!S.word||S.screen!=='pack')return;
 S.listening=true;const m=micBtn();if(m)m.classList.add('on');
 bubbleSay(tx('listening'));
 try{AND.listen(L()[0]==='es'?'es-US':'en-US')}catch(e){S.listening=false}
}
function stopListen(){if(S.listening){try{AND.stop()}catch(e){}}S.listening=false;const m=micBtn();if(m)m.classList.remove('on')}
window.ttSpeakDone=()=>{setTalking(false);if(S.expect&&S.screen==='pack'){S.word=S.expect;S.expect=null;startListen()}};
window.ttHeard=alts=>{
 if(!S.listening||!S.word)return;stopListen();
 const p=P(),{it}=S.word,w=bareW(it,p);
 const any=(alts||[]).some(a=>norm(a));
 if(heardOK(alts||[],it)){bubbleSay(`${tx('yousaid')} ${cap(w)}!`);markSaid(it);celebrate([[p==='es'?`¡Dijiste ${w}!`:`You said ${w}!`,p]]);S.word=null}
 else if(set.age==='little'&&any){bubbleSay(tx('goodtry'));markSaid(it);celebrate([[p==='es'?'¡Qué bien hablas!':'Good talking!',p]]);S.word=null}
 else retryListen();
};
window.ttListenEnd=reason=>{
 if(!S.listening)return;stopListen();
 if(reason==='denied'){bubbleSay(tx('nomic'));S.word=null;return}
 if(reason==='unavailable'){bubbleSay(tx('nomic2'));S.word=null;return}
 retryListen();
};
function retryListen(){
 const p=P(),wd=S.word;if(!wd)return;const w=bareW(wd.it,p);
 wd.tries=(wd.tries||0)+1;
 if(wd.tries<2){talk([[p==='es'?`¡Casi! Di: ${w}`:`Almost! Say: ${w}`,p]]);S.expect=wd;bubbleSay(`${tx('yourturn')} ${cap(w)}`)}
 else{talk([[p==='es'?'¡Buen intento! Toca el micrófono para intentarlo otra vez.':'Good try! Tap the microphone to try again.',p]]);bubbleSay(`${tx('yourturn')} ${cap(w)}`);S.word=null}
}
window.ttPause=()=>{S.expect=null;S.word=null;stopListen();Sound.pauseMusic();if(S.abcStop){S.abcStop();S.abcStop=null;const o=$('#abc');if(o)o.remove()}};
window.ttResume=()=>{if(!S.onBreak)Sound.applyMusic()};
window.ttBack=()=>{
 if($('#gp').classList.contains('open')){closePanel();return true}
 if(S.onBreak)return true;
 const o=$('#abc');if(o){$('#abcX').click();return true}
 if(S.screen!=='home'){go(PARENT[S.screen]||'home');return true}
 return false};
