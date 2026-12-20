/* Tiny Talkers: core (settings, voice, buddy, rewards, levels, stats, timer) */
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const main=$('#main');
const AND=window.Android||null;
if(AND)document.documentElement.classList.add('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

Object.assign(I,{
 rec:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="#E53935"/></svg>`,
 stopsq:`<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>`,
 play:`<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>`,
 trash:`<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 eraser:`<svg viewBox="0 0 24 24"><path d="M4 16l9-9 6 6-7 7H8z" fill="currentColor" opacity=".85"/><path d="M4 20h16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
 music:`<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13" stroke="currentColor" stroke-width="2.2" fill="none"/><circle cx="6.5" cy="18" r="3" fill="currentColor"/><circle cx="17.5" cy="16" r="3" fill="currentColor"/></svg>`
});

/* ---------- words for the interface ---------- */
const T={home:['Tiny Talkers','Tiny Talkers'],talkmenu:['Talk','Hablar'],letters:['ABC','ABC'],shapes:['Shapes','Figuras'],numbers:['Numbers','Números'],fruits:['Fruits','Frutas'],colors:['Colors','Colores'],feelings:['Feelings','Emociones'],games:['Games','Juegos'],stickers:['Stickers','Calcomanías'],
 find:['Find it','Búscalo'],sounds:['Who says?','¿Quién dice?'],bubbles:['Bubbles','Burbujas'],count:['Count','Contar'],match:['Match','Parejas'],trace:['Color in','Colorear'],sort:['Sort','Ordenar'],
 p_first:['First words','Primeras palabras'],p_animals:['Animals','Animales'],p_body:['My body','Mi cuerpo'],p_family:['Family','Familia'],p_food:['Food','Comida'],p_clothes:['Clothes','Ropa'],p_actions:['Action words','Acciones'],
 hi:['Hi, friend!','¡Hola, amigo!'],hiName:['Hi, {n}!','¡Hola, {n}!'],tapme:["Tap Kiki to say hello. Pick something to learn!","Toca a Kiki para saludar. ¡Elige algo para aprender!"],
 yourturn:['Your turn! Say:','¡Te toca! Di:'],said:['Said it!','¡Lo dijo!'],again:['Hear again','Otra vez'],next:['Play again','Otra vez'],grown:['Grown-ups: press and hold','Adultos: mantén presionado'],
 listen:['Listen','Escuchar'],listening:['I am listening…','Te escucho…'],yousaid:['You said','Dijiste'],goodtry:['Good talking!','¡Qué bien hablas!'],
 nomic:['Microphone is off. Grown-ups can allow it in Android settings.','El micrófono está apagado. Un adulto puede permitirlo en Ajustes.'],nomic2:['Speech listening is not available on this phone.','Este teléfono no puede escuchar voz.'],
 count1:["Let's count!",'¡Vamos a contar!'],sing:['Sing the ABC','Cantar el ABC'],newSticker:['New sticker!','¡Nueva calcomanía!'],levelUp:['Level up!','¡Subiste de nivel!'],
 brk:['Time for a break!','¡Hora de descansar!'],brk2:['Kiki is sleepy. Let\'s play again later.','Kiki tiene sueño. Jugamos más tarde.'],brkHold:['Grown-ups: hold to keep playing','Adultos: mantén para seguir'],
 clear:['Clear','Borrar'],stickHint:['Drag stickers into the picture!','¡Arrastra calcomanías al dibujo!'],
 sortColor:['Put each one in the basket with the same color!','¡Pon cada uno en la canasta del mismo color!'],sortShape:['Put each one in the basket with the same shape!','¡Pon cada uno en la canasta de la misma figura!']
};
const PR={en:['Great job','You did it','Yay','Super','Wow, so smart','Amazing'],es:['¡Muy bien','¡Lo lograste','¡Yupi','¡Súper','¡Qué inteligente','¡Increíble']};

/* ---------- settings + saved progress ---------- */
const set={age:'little',lang:'en',rate:.85,sound:true,mic:true,sfx:true,music:1,name:'',avatar:'bear',limit:0};let stars=0;
const stats={days:{},said:{},seen:{},games:{},levels:{},stickers:[],placed:[]};
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
Object.assign(set,LS.get('tt-set',{}));stars=+LS.get('tt-stars',0)||0;Object.assign(stats,LS.get('tt-stats',{}));
const save=()=>{LS.set('tt-set',set);LS.set('tt-stars',stars);LS.set('tt-stats',stats)};
const syncSound=()=>{Sound.st.sfx=!!set.sfx;Sound.st.music=+set.music||0};syncSound();
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const track=area=>{stats.seen[area]=(stats.seen[area]||0)+1};
const gameResult=(g,ok)=>{const r=stats.games[g]||(stats.games[g]={right:0,wrong:0});ok?r.right++:r.wrong++;save()};

/* ---------- language helpers ---------- */
const P=()=>set.lang==='es'?'es':'en';
const L=()=>set.lang==='both'?['en','es']:[set.lang];
const tx=k=>{const v=(T[k]||T.home)[P()==='es'?1:0];return v.replace('{n}',set.name||'')};
const nm=(it,l)=>l==='es'?it.es:it.en;
const label=it=>set.lang==='both'?`${esc(it.en)}<small>${esc(cap(it.es))}</small>`:esc(cap(nm(it,set.lang)));
const bareW=(it,l)=>l==='es'?bare(it.es):it.en.toLowerCase();

/* ---------- voice (phone voice, or your own recordings) ---------- */
const S={screen:'home',param:null,recs:new Set(),streak:{},miss:{}};
try{if(AND&&AND.recList)JSON.parse(AND.recList()).forEach(k=>S.recs.add(k))}catch(e){}
const recKey=(l,it)=>`${l}_${it.id}`;
const synth=window.speechSynthesis||null;let voices=[];
const loadV=()=>{try{voices=synth.getVoices()}catch(e){}};
if(synth){loadV();try{synth.onvoiceschanged=loadV}catch(e){}}
const voiceFor=l=>voices.find(v=>v.lang.toLowerCase().startsWith(l)&&/female|samantha|google|paulina|monica|zira|aria/i.test(v.name))||voices.find(v=>v.lang.toLowerCase().startsWith(l));
let talkTO=null;
function setTalking(on){const b=$$('.kiki');b.forEach(k=>k.classList.toggle('talk',on));Sound.duck(on);clearTimeout(talkTO);if(on)talkTO=setTimeout(()=>setTalking(false),12000)}
function talk(parts){
 S.expect=null;if(!set.sound||!parts.length)return;
 if(AND){try{AND.speak(JSON.stringify(parts.map(p=>Array.isArray(p)?{t:p[0],l:p[1],r:(p[2]||1)*set.rate}:p)));setTalking(true)}catch(e){}return}
 if(!synth)return;
 try{synth.cancel();const tp=parts.filter(Array.isArray);tp.forEach(([t,l,r],i)=>{const u=new SpeechSynthesisUtterance(t);u.lang=l==='es'?'es-US':'en-US';const v=voiceFor(l);if(v)u.voice=v;u.rate=(r||1)*set.rate;u.pitch=1.15;if(i===tp.length-1)u.onend=()=>window.ttSpeakDone&&ttSpeakDone();synth.speak(u)});setTalking(true)}catch(e){}
}
const nameParts=it=>L().map(l=>S.recs.has(recKey(l,it))?{rec:recKey(l,it)}:[nm(it,l),l]);
const sayName=it=>talk(nameParts(it));
const bounce=el=>{if(!el)return;el.classList.remove('bounce');void el.offsetWidth;el.classList.add('bounce')};

/* ---------- Kiki the buddy ---------- */
function kiki(mood,ms=1600){$$('.kiki').forEach(k=>{k.classList.remove('cheer','dance','sleep');if(mood){void k.offsetWidth;k.classList.add(mood)}});
 if(mood&&mood!=='sleep'){clearTimeout(S.kT);S.kT=setTimeout(()=>$$('.kiki').forEach(k=>k.classList.remove(mood)),ms)}}

/* ---------- rewards ---------- */
const praise=()=>{const p=P(),w=pick(PR[p]),n=set.name&&Math.random()<.6?`, ${set.name}`:'';return[(p==='es'?w+n+'!':w+n+'!'),p]};
function celebrate(pre=[],{silent=false}={}){
 stars++;save();$('#starN').textContent=stars;bounce($('#starBox'));
 Sound.play('yay');kiki('cheer');
 const p=P(),extra=[];
 const locked=STICKERS.filter(s=>!stats.stickers.includes(s.id));
 let newS=null;if(locked.length){newS=pick(locked);stats.stickers.push(newS.id);save();extra.push([tx('newSticker'),p])}
 if(!silent)talk([...pre,praise(),...extra]);
 const cols=['#FF6B6B','#FFD23F','#4ECB71','#3D8BFD','#A66CFF','#FF9F43'];let h='';
 for(let i=0;i<36;i++)h+=`<i class="cf" style="left:${Math.random()*100}%;background:${pick(cols)};animation-delay:${(Math.random()*.4).toFixed(2)}s;animation-duration:${(1.2+Math.random()).toFixed(2)}s"></i>`;
 h+=`<div class="bigstar">${SV(STAR+face(50,54,.9))}</div><div class="popkiki">${BUDDY}</div>`;
 if(newS)h+=`<div class="newst"><div>${newS.art}</div><b>${tx('newSticker')}</b></div>`;
 $('#fx').innerHTML=h;$$('#fx .kiki').forEach(k=>k.classList.add('cheer'));
 if(newS)setTimeout(()=>Sound.play('sticker'),700);
 clearTimeout(S.fxT);S.fxT=setTimeout(()=>{$('#fx').innerHTML=''},newS?3000:2400);
}

/* ---------- levels that grow with the child ---------- */
const lvl=g=>stats.levels[g]||(set.age==='little'?1:2);
function adapt(g,firstTry){
 S.streak[g]=firstTry?(S.streak[g]||0)+1:0;S.miss[g]=firstTry?0:(S.miss[g]||0)+1;
 if(S.streak[g]>=3&&lvl(g)<3){stats.levels[g]=lvl(g)+1;S.streak[g]=0;save();
  setTimeout(()=>{Sound.play('level');kiki('dance',2400);toast(`${tx('levelUp')} ${'★'.repeat(lvl(g))}`);talk([[tx('levelUp'),P()]])},1700);return true}
 if(S.miss[g]>=2&&lvl(g)>1){stats.levels[g]=lvl(g)-1;S.miss[g]=0;save()}
 return false}
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}

/* ---------- hold-to-open (grown-up locks) ---------- */
function holdable(el,ms,fn){if(!el)return;let t;const end=()=>{clearTimeout(t);el.classList.remove('hold')};
 el.addEventListener('pointerdown',e=>{el.classList.add('hold');el.style.setProperty('--hold',ms+'ms');t=setTimeout(()=>{end();fn()},ms)});
 ['pointerup','pointercancel','pointerleave'].forEach(x=>el.addEventListener(x,end));
 el.addEventListener('contextmenu',e=>e.preventDefault())}

/* ---------- play time + screen-time limit ---------- */
const sess=LS.get('tt-sess',{secs:0,last:0});
if(Date.now()-sess.last>15*60*1000)sess.secs=0;
setInterval(()=>{
 if(document.hidden||S.onBreak)return;
 const d=today();stats.days[d]=(stats.days[d]||0)+1;sess.secs++;sess.last=Date.now();
 if(sess.secs%10===0){LS.set('tt-sess',sess);save()}
 if(set.limit&&sess.secs>=set.limit*60)showBreak();
},1000);
function showBreak(){
 if(S.onBreak)return;S.onBreak=true;clear();Sound.pauseMusic();
 const b=$('#brk');b.innerHTML=`<div class="brkin">${BUDDY}<h2>${tx('brk')}</h2><p>${tx('brk2')}</p><button class="grown" id="brkHold"><i></i><b>${tx('brkHold')}</b></button></div>`;
 b.classList.add('open');kiki('sleep');Sound.play('yawn');
 talk([[`${tx('brk')} ${tx('brk2')}`,P()]]);
 holdable($('#brkHold'),2000,()=>{sess.secs=0;LS.set('tt-sess',sess);S.onBreak=false;b.classList.remove('open');b.innerHTML='';Sound.applyMusic();render()})}
