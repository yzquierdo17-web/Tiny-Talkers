/* Tiny Talkers: sound effects + music, made with Web Audio (no audio files) */
const Sound=(()=>{
 let ctx=null,master,sfxBus,musicBus,musicTimer=null,nextT=0,step=0,ducked=false;
 const st={sfx:true,music:0};            // music: 0 off, 1 low, 2 medium
 const MVOL=[0,.05,.1];
 function ensure(){
  if(!ctx){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ctx=new A();
   master=ctx.createGain();master.gain.value=.9;master.connect(ctx.destination);
   sfxBus=ctx.createGain();sfxBus.gain.value=.55;sfxBus.connect(master);
   musicBus=ctx.createGain();musicBus.gain.value=0;musicBus.connect(master)}catch(e){ctx=null;return null}}
  if(ctx.state==='suspended'){try{ctx.resume()}catch(e){}}
  return ctx}
 function tone(f,t,dur,{type='sine',vol=.3,to=null,bus=sfxBus,att=.01}={}){
  const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
  if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(bus);o.start(t);o.stop(t+dur+.05)}
 const N=n=>440*Math.pow(2,(n-69)/12);  // midi -> Hz
 const FX={
  tap:t=>tone(880,t,.07,{vol:.15}),
  pop:t=>{tone(500,t,.12,{type:'triangle',to:1400,vol:.35});tone(1800,t+.03,.05,{vol:.1})},
  boing:t=>tone(180,t,.35,{type:'triangle',to:520,vol:.3}),
  flip:t=>tone(600,t,.09,{type:'triangle',to:900,vol:.18}),
  drop:t=>{tone(660,t,.1,{type:'triangle',vol:.25});tone(990,t+.08,.12,{type:'triangle',vol:.22})},
  oops:t=>{tone(330,t,.18,{type:'sine',to:247,vol:.22})},
  yay:t=>[72,76,79,84].forEach((n,i)=>tone(N(n),t+i*.09,.28,{type:'triangle',vol:.28})),
  sticker:t=>[84,88,91,96,100].forEach((n,i)=>tone(N(n),t+i*.06,.18,{vol:.14})),
  level:t=>[67,72,76,79,84,79,84].forEach((n,i)=>tone(N(n),t+i*.11,i===6?.6:.2,{type:'square',vol:.09})),
  whoosh:t=>tone(1200,t,.25,{type:'sine',to:200,vol:.12}),
  count:t=>tone(N(72+Math.floor(Math.random()*5)),t,.15,{type:'triangle',vol:.22}),
  yawn:t=>tone(300,t,.9,{type:'sine',to:150,vol:.15,att:.2})
 };
 function play(name){if(!st.sfx||!ensure()||!FX[name])return;try{FX[name](ctx.currentTime+.01)}catch(e){}}

 /* gentle music-box loop (original tune, pentatonic) */
 const MEL=[72,76,79,76,74,72,69,72, 74,76,79,81,79,76,74,0, 72,76,79,84,81,79,76,74, 72,74,76,74,72,69,72,0];
 const BAS=[48,0,55,0,53,0,48,0, 50,0,55,0,57,0,55,0, 48,0,55,0,53,0,52,0, 50,0,55,0,48,0,48,0];
 const STEP=.32;
 function sched(){
  while(nextT<ctx.currentTime+.6){
   const m=MEL[step%32],b=BAS[step%32];
   if(m)tone(N(m),nextT,.55,{type:'triangle',vol:.5,bus:musicBus});
   if(b)tone(N(b),nextT,.7,{type:'sine',vol:.35,bus:musicBus});
   nextT+=STEP;step++}}
 function applyMusic(){
  if(!st.music){if(musicTimer){clearInterval(musicTimer);musicTimer=null}if(ctx)musicBus.gain.setTargetAtTime(0,ctx.currentTime,.2);return}
  if(!ensure())return;
  musicBus.gain.setTargetAtTime(MVOL[st.music]*(ducked?.35:1),ctx.currentTime,.3);
  if(!musicTimer){nextT=ctx.currentTime+.1;musicTimer=setInterval(sched,150);sched()}}
 function duck(on){ducked=on;if(ctx&&st.music)musicBus.gain.setTargetAtTime(MVOL[st.music]*(on?.35:1),ctx.currentTime,.15)}
 function pauseMusic(){if(musicTimer){clearInterval(musicTimer);musicTimer=null}if(ctx)musicBus.gain.setTargetAtTime(0,ctx.currentTime,.1)}

 /* ABC tune (traditional, public domain): one entry per letter = [notes, beats] */
 const ABC=[[[60],1],[[60],1],[[67],1],[[67],1],[[69],1],[[69],1],[[67],2],[[65],1],[[65],1],[[64],1],[[64],1],
  [[62],.5],[[62],.5],[[62],.5],[[62],.5],[[60],2],[[67],1],[[67],1],[[65],2],[[64],1],[[64],1],[[62],2],
  [[67,67,65],2],[[64],2],[[64],1],[[62],2]];
 function abcSong(onLetter,onEnd){
  if(!ensure()){onEnd&&onEnd();return()=>{}}
  const beat=.42,t0=ctx.currentTime+.15;let t=t0;const timers=[];
  ABC.forEach(([notes,beats],i)=>{
   const per=beats*beat/notes.length;
   notes.forEach((n,j)=>tone(N(n),t+j*per,per*.95,{type:'triangle',vol:.32}));
   tone(N(notes[0]-12),t,beats*beat*.9,{type:'sine',vol:.15});
   timers.push(setTimeout(()=>onLetter(i),(t-ctx.currentTime)*1000));
   t+=beats*beat});
  timers.push(setTimeout(()=>onEnd&&onEnd(),(t-ctx.currentTime)*1000+300));
  return()=>timers.forEach(clearTimeout)}

 return{st,play,applyMusic,duck,pauseMusic,abcSong,unlock:()=>ensure()};
})();
