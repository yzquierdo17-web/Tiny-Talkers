/* Tiny Talkers: grown-ups area (settings, progress, your own voice) */
const ALLWORDS=()=>[...TALK,...ANIMALS,...BODY,...FAMILY,...FOOD,...CLOTHES,...ACTIONS];
const seg=(k,opts)=>`<div class="seg" data-k="${k}">${opts.map(([v,t])=>`<button data-v="${v}" class="${String(set[k])===String(v)?'on':''}">${t}</button>`).join('')}</div>`;
const row=(title,body,note='',cls='')=>`<div class="row ${cls}"><p>${title}</p>${body}${note?`<p class="note">${note}</p>`:''}</div>`;
function openPanel(){S.ptab=S.ptab||'set';renderPanel();$('#gp').classList.add('open');Sound.play('whoosh')}
function closePanel(){if(S.recording)recStop();$('#gp').classList.remove('open');syncSound();Sound.applyMusic();render()}
function renderPanel(){
 const tabs=[['set','Settings'],['prog','Progress'],['voice','My voice']];
 $('#gpTabs').innerHTML=tabs.map(([k,t])=>`<button data-t="${k}" class="${S.ptab===k?'on':''}">${t}</button>`).join('');
 $('#gpBody').innerHTML=S.ptab==='prog'?progressHTML():S.ptab==='voice'?voiceHTML():settingsHTML();
 if(S.ptab==='set')wireSettings();if(S.ptab==='voice')wireVoice();
}
$('#gpTabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(S.recording)recStop();S.ptab=b.dataset.t;renderPanel()};
$('#gpClose').onclick=closePanel;

/* ---------- settings ---------- */
function settingsHTML(){
 return row("Child's name",`<input id="pName" maxlength="20" autocomplete="off" placeholder="Name" value="${esc(set.name)}">`,'Kiki says it out loud: "Great job, Mia!"')
 +row('Picture on the home screen',`<div class="avs">${AVATARS.map(a=>`<button data-av="${a}" class="${set.avatar===a?'on':''}" aria-label="${a}">${ART(a)}</button>`).join('')}</div>`)
 +row("Child's age",seg('age',[['little','1–2 years'],['big','3–5 years']]),'Games start easier or harder, then adjust by themselves as your child plays.')
 +row('Language',seg('lang',[['en','English'],['es','Español'],['both','Both']]))
 +row('Voice speed',seg('rate',[['0.65','Slow'],['0.85','Normal'],['1','Faster']]))
 +row('Talking voice',seg('sound',[['true','On'],['false','Off']]))
 +row('Sound effects',seg('sfx',[['true','On'],['false','Off']]))
 +row('Music',seg('music',[['0','Off'],['1','Soft'],['2','Louder']]))
 +row('Listen for words (microphone)',seg('mic',[['true','On'],['false','Off']]),'In Talk, the app listens after "Your turn!" and gives a star when your child says the word. Little ones get a star for trying.','app-only')
 +row('Screen time',seg('limit',[['0','No limit'],['10','10 min'],['15','15 min'],['20','20 min'],['30','30 min']]),'When time is up, Kiki falls asleep and the app takes a break. Hold the button on that screen to keep playing. It resets after 15 minutes away.')
 +row('Keep your child in the app',`<div class="seg"><button id="lockApp">Pin the app</button></div>`,'Pins Tiny Talkers to the screen. To unpin, press and hold Back and Overview together (or swipe up and hold, on gesture navigation).','app-only')
 +row(`Stars: ${stars} · Stickers: ${stats.stickers.length}/${STICKERS.length}`,`<div class="seg"><button id="resetAll" class="danger"><i></i>Hold to reset progress</button></div>`)
 +`<p class="note">The voice is your device's built-in speech. No ads, no outside links, no internet needed.</p>`;
}
function wireSettings(){
 const b=$('#gpBody');
 $('#pName').oninput=e=>{set.name=e.target.value.trim().slice(0,20);save()};
 b.querySelectorAll('.seg[data-k]').forEach(sg=>sg.onclick=e=>{const btn=e.target.closest('button');if(!btn)return;const k=sg.dataset.k,v=btn.dataset.v;
  const old=set[k];set[k]=['rate','music','limit'].includes(k)?+v:['sound','mic','sfx'].includes(k)?v==='true':v;
  if(k==='age'&&old!==set[k])stats.levels={};
  save();syncSound();if(k==='music'){Sound.unlock();Sound.applyMusic()}if(k==='sfx')Sound.play('tap');
  sg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===btn))});
 b.querySelector('.avs').onclick=e=>{const a=e.target.closest('[data-av]');if(!a)return;set.avatar=a.dataset.av;save();b.querySelectorAll('.avs button').forEach(x=>x.classList.toggle('on',x===a))};
 $('#lockApp').onclick=()=>{try{AND&&AND.lockApp()}catch(e){}closePanel()};
 holdable($('#resetAll'),2000,()=>{stars=0;Object.assign(stats,{days:{},said:{},seen:{},games:{},levels:{},stickers:[],placed:[]});save();renderPanel();toast('Progress reset')});
}

/* ---------- progress ---------- */
function progressHTML(){
 const d=new Date(),days=[];for(let i=6;i>=0;i--){const x=new Date(d);x.setDate(d.getDate()-i);const k=`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;days.push([x.toLocaleDateString(undefined,{weekday:'short'}),Math.round((stats.days[k]||0)/60)])}
 const max=Math.max(5,...days.map(x=>x[1])),week=days.reduce((a,x)=>a+x[1],0);
 const words=Object.entries(stats.said).sort((a,b)=>b[1]-a[1]);const all=ALLWORDS();
 const wl=words.slice(0,20).map(([id,n])=>{const it=all.find(x=>x.id===id);return it?`<span class="wchip">${esc(it.en)} <b>${n}</b></span>`:''}).join('');
 const gn={find:'Find it',sounds:'Who says?',count:'Count',match:'Match',trace:'Color in',sort:'Sort'};
 const grows=Object.keys(gn).map(g=>{const r=stats.games[g]||{right:0,wrong:0},t=r.right+r.wrong;return `<tr><td>${gn[g]}</td><td>${'★'.repeat(lvl(g))}${'☆'.repeat(3-lvl(g))}</td><td>${r.right}</td><td>${t?Math.round(r.right/t*100)+'%':'–'}</td></tr>`}).join('');
 const areas={pack_first:'First words',pack_animals:'Animals',pack_body:'My body',pack_family:'Family',pack_food:'Food',pack_clothes:'Clothes',pack_actions:'Action words',letters:'ABC',shapes:'Shapes',numbers:'Numbers',colors:'Colors',fruits:'Fruits',feelings:'Feelings',bubbles:'Bubbles',stickers:'Stickers'};
 const ar=Object.entries(stats.seen).filter(([k])=>areas[k]).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k,n])=>`<span class="wchip">${areas[k]} <b>${n}</b></span>`).join('');
 return `<div class="kpis"><div><b>${days[6][1]}</b><span>min today</span></div><div><b>${week}</b><span>min this week</span></div><div><b>${stars}</b><span>stars</span></div><div><b>${stats.stickers.length}</b><span>stickers</span></div></div>
 <div class="row"><p>Play time, last 7 days</p><div class="bars">${days.map(([n,m])=>`<div><i style="height:${Math.round(m/max*100)}%"></i><b>${m}</b><span>${n}</span></div>`).join('')}</div></div>
 <div class="row"><p>Words your child said (${words.length})</p>${wl?`<div class="wchips">${wl}</div>`:'<p class="note">None yet. In Talk, each word your child says (or you tap "Said it!") shows up here.</p>'}</div>
 <div class="row"><p>Games</p><table class="gt"><tr><th>Game</th><th>Level</th><th>Wins</th><th>First try</th></tr>${grows}</table><p class="note">Levels go up after 3 wins in a row on the first try, and down if it gets too hard.</p></div>
 <div class="row"><p>Most visited</p>${ar?`<div class="wchips">${ar}</div>`:'<p class="note">Nothing yet.</p>'}</div>`;
}

/* ---------- your own voice ---------- */
function voiceHTML(){
 if(!AND||!AND.recStart)return `<p class="note">Recording your own voice works in the Android app. Your child then hears you say each word instead of the phone voice.</p>`;
 S.vpack=S.vpack||'first';S.vlang=set.lang==='both'?(S.vlang||'en'):P();
 const items=S.vpack==='letters'?[]:PACKS[S.vpack];
 return `<p class="note">Record yourself saying each word. Your child hears your voice instead of the phone's. Tap record, say the word, tap stop.</p>
 <div class="chips" id="vpacks">${Object.keys(PACKS).map(k=>`<button data-p="${k}" class="${S.vpack===k?'on':''}">${T['p_'+k][0]}</button>`).join('')}</div>
 ${set.lang==='both'?`<div class="chips" id="vlangs"><button data-l="en" class="${S.vlang==='en'?'on':''}">English</button><button data-l="es" class="${S.vlang==='es'?'on':''}">Español</button></div>`:''}
 <div class="vlist">${items.map(it=>{const k=recKey(S.vlang,it),has=S.recs.has(k);return `<div class="vrow" data-k="${k}"><span class="vart">${it.art}</span><b>${esc(cap(nm(it,S.vlang)))}</b>
  <button class="vb rec" data-a="rec" aria-label="Record">${I.rec}</button><button class="vb" data-a="play" aria-label="Play" ${has?'':'disabled'}>${I.play}</button><button class="vb" data-a="del" aria-label="Delete" ${has?'':'disabled'}>${I.trash}</button></div>`}).join('')}</div>`;
}
function wireVoice(){
 const b=$('#gpBody');if(!AND||!AND.recStart)return;
 const pk=$('#vpacks');if(pk)pk.onclick=e=>{const x=e.target.closest('button');if(!x)return;if(S.recording)recStop();S.vpack=x.dataset.p;renderPanel()};
 const lg=$('#vlangs');if(lg)lg.onclick=e=>{const x=e.target.closest('button');if(!x)return;if(S.recording)recStop();S.vlang=x.dataset.l;renderPanel()};
 b.querySelector('.vlist').onclick=e=>{const x=e.target.closest('.vb');if(!x)return;const r=x.closest('.vrow'),k=r.dataset.k;
  if(x.dataset.a==='rec'){if(S.recording===k){recStop();return}if(S.recording)recStop();try{AND.stop();AND.recStart(k)}catch(err){}S.recording=k;r.classList.add('recording');x.innerHTML=I.stopsq}
  else if(x.dataset.a==='play'){talk([{rec:k}])}
  else if(x.dataset.a==='del'){try{AND.recDelete(k)}catch(err){}S.recs.delete(k);renderPanel()}};
}
function recStop(){try{AND.recStop()}catch(e){}}
window.ttRec=(state,key)=>{
 const r=document.querySelector(`.vrow[data-k="${CSS.escape(key)}"]`);
 if(state==='stopped'){S.recs.add(key);if(S.recording===key)S.recording=null;if($('#gp').classList.contains('open')&&S.ptab==='voice'){renderPanel();talk([{rec:key}])}}
 else if(state==='denied'||state==='error'){if(S.recording===key)S.recording=null;if(r){r.classList.remove('recording');r.querySelector('.rec').innerHTML=I.rec}
  toast(state==='denied'?'Allow the microphone to record your voice.':'Could not record. Try again.')}
};
