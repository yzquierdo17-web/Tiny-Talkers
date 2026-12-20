/* Tiny Talkers: pictures (all drawn in SVG, original art) */
const SV=i=>`<svg viewBox="0 0 100 100" aria-hidden="true">${i}</svg>`;
const face=(x,y,s=1,c='#2b2b2b')=>`<circle cx="${x-8*s}" cy="${y}" r="${3.2*s}" fill="${c}"/><circle cx="${x+8*s}" cy="${y}" r="${3.2*s}" fill="${c}"/><path d="M${x-6*s} ${y+6*s}Q${x} ${y+12*s} ${x+6*s} ${y+6*s}" stroke="${c}" stroke-width="${2.6*s}" fill="none" stroke-linecap="round"/>`;
const starPts=(cx,cy,R,r)=>{const p=[];for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,d=i%2?r:R;p.push((cx+d*Math.cos(a)).toFixed(1)+','+(cy+d*Math.sin(a)).toFixed(1))}return p.join(' ')};
const STAR=`<polygon points="${starPts(50,54,44,19)}" fill="#FFD23F" stroke="#F5A800" stroke-width="3" stroke-linejoin="round"/>`;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const bare=s=>s.replace(/^(el|la|los|las) /,'');

const I={
 left:`<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 right:`<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 speaker:`<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
 star:SV(STAR),
 mic:`<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0012 0M12 17v4M9 21h6" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`
};

/* ---------- content ---------- */
const SHAPES=[
 ['circle','Circle','el círculo',`<circle cx="50" cy="50" r="40" fill="#FF6B6B"/>`+face(50,48)],
 ['square','Square','el cuadrado',`<rect x="12" y="12" width="76" height="76" rx="6" fill="#3D8BFD"/>`+face(50,48)],
 ['triangle','Triangle','el triángulo',`<path d="M50 8L92 88H8Z" fill="#4ECB71" stroke="#4ECB71" stroke-width="4" stroke-linejoin="round"/>`+face(50,62)],
 ['star','Star','la estrella',STAR+face(50,54,.8)],
 ['heart','Heart','el corazón',`<path d="M50 88C18 66 6 44 20 28C32 16 46 22 50 34C54 22 68 16 80 28C94 44 82 66 50 88Z" fill="#FF5C8A"/>`+face(50,46)],
 ['rectangle','Rectangle','el rectángulo',`<rect x="4" y="26" width="92" height="48" rx="5" fill="#FF9F43"/>`+face(50,47)],
 ['oval','Oval','el óvalo',`<ellipse cx="50" cy="50" rx="44" ry="29" fill="#A66CFF"/>`+face(50,47)],
 ['diamond','Diamond','el rombo',`<path d="M50 6L90 50L50 94L10 50Z" fill="#26C6DA"/>`+face(50,48)]
].map(([id,en,es,a])=>({id,en,es,art:SV(a)}));

const balloon=(c,fc)=>SV(`<path d="M50 76Q44 88 54 98" stroke="#888" stroke-width="2" fill="none"/><path d="M45 80L55 80L50 72Z" fill="${c}" stroke="#0003"/><ellipse cx="50" cy="40" rx="31" ry="35" fill="${c}" stroke="#0003" stroke-width="2"/><ellipse cx="37" cy="25" rx="6" ry="11" fill="#fff7" transform="rotate(-20 37 25)"/>`+face(50,42,1,fc));
const COLORS=[['red','Red','rojo','#E53935'],['blue','Blue','azul','#1E88E5'],['yellow','Yellow','amarillo','#FDD835'],['green','Green','verde','#43A047'],['orange','Orange','anaranjado','#FB8C00'],['purple','Purple','morado','#8E24AA'],['pink','Pink','rosado','#F06292'],['brown','Brown','marrón','#8D6E63'],['black','Black','negro','#212121'],['white','White','blanco','#FFFFFF']]
 .map(([id,en,es,hex])=>({id,en,es,hex,art:balloon(hex,id==='black'?'#fff':'#2b2b2b')}));

const FRUITS=[
 ['apple','Apple','la manzana','apples','manzanas',`<path d="M50 30C30 18 12 32 16 55C20 78 36 90 50 84C64 90 80 78 84 55C88 32 70 18 50 30Z" fill="#E53935"/><path d="M50 30Q52 18 58 10" stroke="#6D4C41" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="64" cy="19" rx="10" ry="5" fill="#43A047" transform="rotate(-30 64 19)"/>`+face(50,56)],
 ['banana','Banana','la banana','bananas','bananas',`<path d="M16 26C20 70 60 90 88 66C90 61 85 58 80 61C58 74 34 62 28 26Z" fill="#FDD835" stroke="#C9A400" stroke-width="2.5" stroke-linejoin="round"/><rect x="15" y="20" width="12" height="8" rx="2" fill="#6D4C41"/>`+face(50,64,.75)],
 ['orange','Orange','la naranja','oranges','naranjas',`<circle cx="50" cy="56" r="36" fill="#FB8C00"/><ellipse cx="60" cy="18" rx="10" ry="5" fill="#43A047" transform="rotate(-25 60 18)"/><circle cx="50" cy="21" r="3" fill="#6D4C41"/>`+face(50,56)],
 ['grapes','Grapes','las uvas','grapes','uvas',`<path d="M50 22Q52 12 60 8" stroke="#6D4C41" stroke-width="4" fill="none" stroke-linecap="round"/>`+[[32,34],[50,34],[68,34],[41,51],[59,51],[32,51],[68,51],[50,68],[41,84],[59,68]].slice(0,9).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="#8E24AA" stroke="#6A1B9A" stroke-width="1.5"/>`).join('')+face(50,51,.6)],
 ['strawberry','Strawberry','la fresa','strawberries','fresas',`<path d="M50 90C26 72 14 46 22 34C32 22 68 22 78 34C86 46 74 72 50 90Z" fill="#E53935"/>`+[[36,44],[50,40],[64,44],[42,60],[58,60],[50,74],[30,56],[70,56]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.6" ry="2.6" fill="#FFE082"/>`).join('')+`<path d="M28 30L39 21L44 29L50 15L56 29L61 21L72 30Q50 40 28 30Z" fill="#43A047"/>`+face(50,52,.85)],
 ['pear','Pear','la pera','pears','peras',`<path d="M50 20C40 20 37 34 40 42C22 52 22 86 50 88C78 86 78 52 60 42C63 34 60 20 50 20Z" fill="#C0CA33"/><path d="M50 21Q50 12 55 8" stroke="#6D4C41" stroke-width="4" fill="none" stroke-linecap="round"/>`+face(50,64)],
 ['watermelon','Watermelon','la sandía','watermelons','sandías',`<path d="M6 34A44 44 0 0 0 94 34Z" fill="#43A047"/><path d="M13 34A37 37 0 0 0 87 34Z" fill="#EF5350"/>`+[[30,50],[44,58],[58,58],[70,48],[50,66]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2" ry="3.4" fill="#212121"/>`).join('')+face(50,44,.8)],
 ['cherries','Cherries','las cerezas','cherries','cerezas',`<path d="M33 60Q38 30 58 12M67 62Q64 34 58 12" stroke="#6D4C41" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="66" cy="16" rx="10" ry="5" fill="#43A047" transform="rotate(-20 66 16)"/><circle cx="31" cy="70" r="16" fill="#C62828"/><circle cx="68" cy="72" r="16" fill="#C62828"/>`+face(31,70,.55)+face(68,72,.55)],
 ['lemon','Lemon','el limón','lemons','limones',`<path d="M8 54C18 26 82 26 92 54C82 82 18 82 8 54Z" fill="#FFEB3B" stroke="#F9C80E" stroke-width="2"/>`+face(50,52)]
].map(([id,en,es,enPl,esPl,a])=>({id,en,es,enPl,esPl,art:SV(a)}));

const EN=['','one','two','three','four','five','six','seven','eight','nine','ten'];
const ES=['','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez'];
const NUMC=['','#FF6B6B','#3D8BFD','#4ECB71','#FF9F43','#A66CFF','#FF5C8A','#26C6DA','#E53935','#8E24AA','#43A047'];
const SMALLSTAR=`<svg viewBox="0 0 100 100" aria-hidden="true">${STAR}</svg>`;
const NUMS=EN.slice(1).map((w,i)=>{const n=i+1;return{id:'n'+n,n,en:cap(w),es:ES[n],art:`<div class="nb"><div class="num" style="color:${NUMC[n]}">${n}</div><div class="count">${SMALLSTAR.repeat(n)}</div></div>`}});

const TALK=[
 ['ball','Ball','la pelota',null,`<circle cx="50" cy="52" r="36" fill="#E53935"/><path d="M14 52Q50 30 86 52" stroke="#fff" stroke-width="6" fill="none"/><path d="M50 16Q32 52 50 88" stroke="#FDD835" stroke-width="6" fill="none"/>`],
 ['dog','Dog','el perro',['woof woof','guau guau'],`<ellipse cx="22" cy="46" rx="11" ry="22" fill="#8D6E63"/><ellipse cx="78" cy="46" rx="11" ry="22" fill="#8D6E63"/><circle cx="50" cy="50" r="30" fill="#D7A86E"/><ellipse cx="50" cy="64" rx="15" ry="11" fill="#F1D3A7"/><ellipse cx="50" cy="58" rx="6" ry="4.5" fill="#2b2b2b"/><circle cx="40" cy="44" r="3.5" fill="#2b2b2b"/><circle cx="60" cy="44" r="3.5" fill="#2b2b2b"/><path d="M46 70Q50 80 54 70Z" fill="#FF5C8A"/>`],
 ['cat','Cat','el gato',['meow','miau'],`<path d="M22 42L26 12L46 30Z" fill="#9E9E9E"/><path d="M78 42L74 12L54 30Z" fill="#9E9E9E"/><circle cx="50" cy="54" r="31" fill="#9E9E9E"/><circle cx="39" cy="48" r="4" fill="#2b2b2b"/><circle cx="61" cy="48" r="4" fill="#2b2b2b"/><path d="M46 58L54 58L50 63Z" fill="#FF8FB1"/><path d="M50 63Q45 69 41 66M50 63Q55 69 59 66M14 58L34 60M14 66L34 64M86 58L66 60M86 66L66 64" stroke="#2b2b2b" stroke-width="2" fill="none" stroke-linecap="round"/>`],
 ['duck','Duck','el pato',['quack quack','cua cua'],`<ellipse cx="56" cy="64" rx="32" ry="22" fill="#FDD835"/><circle cx="34" cy="38" r="17" fill="#FDD835"/><path d="M18 38L4 43L18 48Z" fill="#FB8C00"/><circle cx="30" cy="34" r="3.2" fill="#2b2b2b"/><path d="M50 60Q64 52 76 62Q64 72 50 66Z" fill="#F9C80E"/>`],
 ['car','Car','el carro',['vroom vroom','brum brum'],`<path d="M26 48L36 30H64L76 48Z" fill="#3D8BFD"/><rect x="8" y="46" width="84" height="24" rx="9" fill="#3D8BFD"/><path d="M33 46L40 34H49V46ZM53 46V34H62L70 46Z" fill="#B3E5FC"/><circle cx="29" cy="72" r="10" fill="#333"/><circle cx="71" cy="72" r="10" fill="#333"/><circle cx="29" cy="72" r="4" fill="#bbb"/><circle cx="71" cy="72" r="4" fill="#bbb"/>`],
 ['fish','Fish','el pez',['blub blub','glu glu'],`<path d="M72 50L94 32V68Z" fill="#FB8C00"/><ellipse cx="46" cy="50" rx="32" ry="22" fill="#FF9F43"/><path d="M40 30Q50 18 60 30Z" fill="#FB8C00"/><circle cx="30" cy="46" r="4" fill="#2b2b2b"/><path d="M20 56Q24 60 28 57" stroke="#2b2b2b" stroke-width="2" fill="none" stroke-linecap="round"/>`],
 ['milk','Milk','la leche',null,`<path d="M28 22H72L66 90H34Z" fill="#BBDEFB"/><path d="M30 36H70L66 90H34Z" fill="#fff" stroke="#BBDEFB" stroke-width="2"/>`+face(50,60)],
 ['sun','Sun','el sol',null,[0,45,90,135,180,225,270,315].map(a=>`<rect x="47" y="4" width="6" height="16" rx="3" fill="#FFB300" transform="rotate(${a} 50 50)"/>`).join('')+`<circle cx="50" cy="50" r="26" fill="#FDD835"/>`+face(50,48)],
 ['moon','Moon','la luna',null,`<path d="M62 12A40 40 0 1 0 90 70A32 32 0 1 1 62 12Z" fill="#FFE082"/><circle cx="40" cy="44" r="3.4" fill="#2b2b2b"/><path d="M36 58Q42 63 48 58" stroke="#2b2b2b" stroke-width="2.6" fill="none" stroke-linecap="round"/>`],
 ['house','House','la casa',null,`<rect x="20" y="46" width="60" height="42" fill="#FF8A65"/><path d="M10 50L50 14L90 50Z" fill="#8D6E63" stroke="#8D6E63" stroke-width="4" stroke-linejoin="round"/><rect x="43" y="62" width="15" height="26" rx="2" fill="#5D4037"/><rect x="26" y="54" width="13" height="13" fill="#81D4FA"/><rect x="62" y="54" width="13" height="13" fill="#81D4FA"/>`],
 ['tree','Tree','el árbol',null,`<rect x="44" y="58" width="12" height="32" rx="3" fill="#795548"/><circle cx="50" cy="36" r="24" fill="#43A047"/><circle cx="32" cy="52" r="16" fill="#43A047"/><circle cx="68" cy="52" r="16" fill="#43A047"/>`+face(50,42,.8)],
 ['cookie','Cookie','la galleta',null,`<circle cx="50" cy="50" r="38" fill="#D7A86E"/>`+[[34,34],[62,30],[70,56],[44,68],[30,56],[56,48]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#5D4037"/>`).join('')]
].map(([id,en,es,s,a])=>({id,en,es,snd:s&&{en:s[0],es:s[1]},art:SV(a)}));


/* ---------- helpers for new art ---------- */
const eyes=(x1,x2,y,r=3.4,c='#2b2b2b')=>`<circle cx="${x1}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x1+1}" cy="${y-1.2}" r="${r*.35}" fill="#fff"/><circle cx="${x2+1}" cy="${y-1.2}" r="${r*.35}" fill="#fff"/>`;
const smile=(x,y,w=7,c='#2b2b2b',sw=2.6)=>`<path d="M${x-w} ${y}Q${x} ${y+w} ${x+w} ${y}" stroke="${c}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`;
const cheeks=(x1,x2,y)=>`<circle cx="${x1}" cy="${y}" r="4.5" fill="#FF8FB1" opacity=".55"/><circle cx="${x2}" cy="${y}" r="4.5" fill="#FF8FB1" opacity=".55"/>`;
const pack=list=>list.map(([id,en,es,s,a])=>({id,en,es,snd:s&&{en:s[0],es:s[1]},art:SV(a)}));

/* recolorable shapes for sorting and stickers */
const SHAPE_PATH={
 circle:c=>`<circle cx="50" cy="50" r="38" fill="${c}"/>`,
 square:c=>`<rect x="14" y="14" width="72" height="72" rx="8" fill="${c}"/>`,
 triangle:c=>`<path d="M50 10L90 86H10Z" fill="${c}" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>`,
 star:c=>`<polygon points="${starPts(50,54,44,19)}" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`,
 heart:c=>`<path d="M50 88C18 66 6 44 20 28C32 16 46 22 50 34C54 22 68 16 80 28C94 44 82 66 50 88Z" fill="${c}"/>`
};
const shapeArt=(k,c)=>SV(SHAPE_PATH[k](c)+face(50,k==='triangle'?62:k==='heart'?46:50,.8));

/* ---------- animals ---------- */
const ANIMALS=pack([
 ['cow','Cow','la vaca',['moo','muuu'],`<ellipse cx="22" cy="34" rx="12" ry="6" fill="#bbb" transform="rotate(-25 22 34)"/><ellipse cx="78" cy="34" rx="12" ry="6" fill="#bbb" transform="rotate(25 78 34)"/><path d="M34 22Q30 10 38 12M66 22Q70 10 62 12" stroke="#E0C097" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="46" rx="28" ry="28" fill="#fff" stroke="#333" stroke-width="2"/><path d="M28 34Q36 26 42 36Q36 44 28 40Z" fill="#333"/><ellipse cx="50" cy="70" rx="22" ry="14" fill="#FFB6C8"/><ellipse cx="43" cy="70" rx="3" ry="4" fill="#8a4b5d"/><ellipse cx="57" cy="70" rx="3" ry="4" fill="#8a4b5d"/>`+eyes(40,60,46)],
 ['pig','Pig','el cerdo',['oink oink','oinc oinc'],`<path d="M24 34L22 12L42 26Z" fill="#F48FB1"/><path d="M76 34L78 12L58 26Z" fill="#F48FB1"/><circle cx="50" cy="52" r="32" fill="#F8BBD0"/><ellipse cx="50" cy="62" rx="15" ry="11" fill="#F48FB1"/><ellipse cx="45" cy="62" rx="2.6" ry="4" fill="#AD1457"/><ellipse cx="55" cy="62" rx="2.6" ry="4" fill="#AD1457"/>`+eyes(38,62,44)+cheeks(28,72,58)],
 ['sheep','Sheep','la oveja',['baa','beee'],[[30,30],[50,22],[70,30],[78,50],[70,70],[50,78],[30,70],[22,50]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16" fill="#fff" stroke="#ccc" stroke-width="2"/>`).join('')+`<ellipse cx="50" cy="52" rx="20" ry="24" fill="#5D4037"/>`+eyes(42,58,48,3.4,'#fff').replace(/#fff"\/><circle/g,'#fff"/><circle')+`<ellipse cx="50" cy="64" rx="6" ry="3" fill="#3E2723"/>`],
 ['horse','Horse','el caballo',['neigh','hiiii'],`<path d="M34 18L38 4L46 18Z" fill="#8D6E63"/><path d="M66 18L62 4L54 18Z" fill="#8D6E63"/><path d="M50 14C32 14 28 34 32 56C34 76 40 92 50 92C60 92 66 76 68 56C72 34 68 14 50 14Z" fill="#A1887F"/><path d="M42 12Q50 4 58 12Q56 24 50 30Q44 24 42 12Z" fill="#4E342E"/><ellipse cx="50" cy="80" rx="16" ry="12" fill="#D7CCC8"/><ellipse cx="44" cy="80" rx="2.5" ry="3.5" fill="#4E342E"/><ellipse cx="56" cy="80" rx="2.5" ry="3.5" fill="#4E342E"/>`+eyes(40,60,44)],
 ['lion','Lion','el león',['roar','grrr'],Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<circle cx="${(50+34*Math.cos(a)).toFixed(1)}" cy="${(52+34*Math.sin(a)).toFixed(1)}" r="14" fill="#F57C00"/>`}).join('')+`<circle cx="50" cy="52" r="30" fill="#FFCA28"/><circle cx="28" cy="30" r="7" fill="#FFCA28"/><circle cx="72" cy="30" r="7" fill="#FFCA28"/><path d="M44 60L56 60L50 67Z" fill="#6D4C41"/>`+eyes(40,60,48)+smile(50,68,6)],
 ['chicken','Chicken','la gallina',['cluck cluck','co co co'],`<path d="M40 18Q42 8 48 14Q52 6 56 14Q62 8 62 20Z" fill="#E53935"/><ellipse cx="52" cy="58" rx="32" ry="30" fill="#fff" stroke="#ddd" stroke-width="2"/><path d="M20 50L8 56L20 60Z" fill="#FB8C00"/><path d="M24 62Q22 72 28 70Q26 66 26 62Z" fill="#E53935"/><path d="M58 60Q74 52 82 66Q70 76 58 68Z" fill="#eee"/><circle cx="32" cy="46" r="3.6" fill="#2b2b2b"/><path d="M40 90V98M60 90V98" stroke="#FB8C00" stroke-width="4" stroke-linecap="round"/>`],
 ['frog','Frog','la rana',['ribbit','croac'],`<circle cx="32" cy="30" r="14" fill="#66BB6A"/><circle cx="68" cy="30" r="14" fill="#66BB6A"/><ellipse cx="50" cy="58" rx="40" ry="30" fill="#66BB6A"/><circle cx="32" cy="30" r="8" fill="#fff"/><circle cx="68" cy="30" r="8" fill="#fff"/><circle cx="33" cy="31" r="4.5" fill="#2b2b2b"/><circle cx="69" cy="31" r="4.5" fill="#2b2b2b"/>`+smile(50,62,20,'#2E7D32',3.5)+cheeks(24,76,64)],
 ['monkey','Monkey','el mono',['ooh ooh ah ah','u u a a'],`<circle cx="18" cy="50" r="12" fill="#8D6E63"/><circle cx="82" cy="50" r="12" fill="#8D6E63"/><circle cx="18" cy="50" r="7" fill="#FFCCBC"/><circle cx="82" cy="50" r="7" fill="#FFCCBC"/><circle cx="50" cy="50" r="32" fill="#8D6E63"/><path d="M50 40C40 30 26 38 30 52C30 70 40 80 50 80C60 80 70 70 70 52C74 38 60 30 50 40Z" fill="#FFCCBC"/>`+eyes(42,58,48)+`<ellipse cx="46" cy="60" rx="1.6" ry="2.2" fill="#5D4037"/><ellipse cx="54" cy="60" rx="1.6" ry="2.2" fill="#5D4037"/>`+smile(50,68,8)],
 ['elephant','Elephant','el elefante',['pawoo','prrrr'],`<ellipse cx="20" cy="46" rx="18" ry="24" fill="#90A4AE"/><ellipse cx="80" cy="46" rx="18" ry="24" fill="#90A4AE"/><ellipse cx="20" cy="46" rx="11" ry="16" fill="#F8BBD0"/><ellipse cx="80" cy="46" rx="11" ry="16" fill="#F8BBD0"/><circle cx="50" cy="44" r="26" fill="#B0BEC5"/><path d="M44 56C44 76 46 86 56 90C62 92 64 86 58 84C52 80 56 70 56 56Z" fill="#B0BEC5"/>`+eyes(40,60,42)+cheeks(34,66,52)],
 ['bird','Bird','el pájaro',['tweet tweet','pío pío'],`<circle cx="50" cy="54" r="32" fill="#42A5F5"/><ellipse cx="50" cy="66" rx="20" ry="16" fill="#BBDEFB"/><path d="M42 50L50 62L58 50Z" fill="#FFB300"/><path d="M78 50Q94 46 92 62Q84 66 78 60Z" fill="#1E88E5"/><path d="M44 22Q50 10 56 22Q50 18 44 22Z" fill="#1E88E5"/>`+eyes(40,60,42)],
 ['bear','Bear','el oso',['grrr','grrr'],`<circle cx="24" cy="26" r="13" fill="#8D6E63"/><circle cx="76" cy="26" r="13" fill="#8D6E63"/><circle cx="24" cy="26" r="7" fill="#D7A86E"/><circle cx="76" cy="26" r="7" fill="#D7A86E"/><circle cx="50" cy="54" r="34" fill="#8D6E63"/><ellipse cx="50" cy="66" rx="16" ry="12" fill="#D7A86E"/><ellipse cx="50" cy="60" rx="6" ry="4.5" fill="#3E2723"/>`+eyes(38,62,46)+smile(50,70,5)],
 ['mouse','Mouse','el ratón',['squeak squeak','iiic iiic'],`<circle cx="24" cy="30" r="18" fill="#B0BEC5"/><circle cx="76" cy="30" r="18" fill="#B0BEC5"/><circle cx="24" cy="30" r="11" fill="#F8BBD0"/><circle cx="76" cy="30" r="11" fill="#F8BBD0"/><ellipse cx="50" cy="58" rx="28" ry="26" fill="#CFD8DC"/><circle cx="50" cy="68" r="4.5" fill="#F06292"/><path d="M46 70L22 66M46 72L22 76M54 70L78 66M54 72L78 76" stroke="#78909C" stroke-width="1.6"/>`+eyes(40,60,54)]
]);
ANIMALS.splice(0,0,...TALK.filter(t=>['dog','cat','duck'].includes(t.id)));
const ZEBRA=SV(`<path d="M34 18L38 4L46 18Z" fill="#fff" stroke="#333" stroke-width="2"/><path d="M66 18L62 4L54 18Z" fill="#fff" stroke="#333" stroke-width="2"/><path d="M50 14C32 14 28 34 32 56C34 76 40 92 50 92C60 92 66 76 68 56C72 34 68 14 50 14Z" fill="#fff" stroke="#333" stroke-width="2"/><path d="M32 36Q40 34 44 40M31 48Q40 46 44 52M68 36Q60 34 56 40M69 48Q60 46 56 52M36 62Q44 60 46 66M64 62Q56 60 54 66" stroke="#222" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M42 12Q50 4 58 12Q56 24 50 30Q44 24 42 12Z" fill="#222"/><ellipse cx="50" cy="80" rx="16" ry="12" fill="#444"/>`+eyes(40,60,44));

/* ---------- body ---------- */
const kid=(hl)=>{const ring=(x,y,r)=>`<circle class="hl" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#FF5C8A" stroke-width="4" stroke-dasharray="7 5"/>`;
 return `<circle cx="18" cy="56" r="9" fill="${hl==='ears'?'#FFAB76':'#F5C29A'}"/><circle cx="82" cy="56" r="9" fill="${hl==='ears'?'#FFAB76':'#F5C29A'}"/><circle cx="50" cy="56" r="32" fill="#F5C29A"/><path d="M18 50C16 24 40 14 56 18C72 20 86 32 82 50C76 36 62 30 48 32C36 34 26 40 18 50Z" fill="${hl==='hair'?'#8D4B1F':'#6D3B16'}"/>`
 +(hl==='eyes'?eyes(38,62,54,5.5):eyes(38,62,54))+`<ellipse cx="50" cy="64" rx="${hl==='nose'?6:3.5}" ry="${hl==='nose'?5:3}" fill="${hl==='nose'?'#E8956B':'#E6A57E'}"/>`
 +(hl==='mouth'?`<path d="M38 72Q50 86 62 72Z" fill="#C62828"/><path d="M42 77Q50 82 58 77" fill="#FF8A80"/>`:smile(50,72,7))
 +({eyes:ring(50,54,20),ears:ring(18,56,13)+ring(82,56,13),nose:ring(50,64,10),mouth:ring(50,76,15),hair:ring(50,26,22)}[hl]||'')};
const HAND=`<path d="M30 92V56C30 50 38 50 38 56V40C38 33 46 33 46 40V34C46 27 54 27 54 34V40C54 33 62 33 62 40V58C62 50 72 46 74 54L66 80C62 90 54 92 46 92Z" fill="#F5C29A" stroke="#D99A6C" stroke-width="2.5" stroke-linejoin="round"/>`;
const BODY=pack([
 ['nose','Nose','la nariz',null,kid('nose')],['eyes','Eyes','los ojos',null,kid('eyes')],['ears','Ears','las orejas',null,kid('ears')],
 ['mouth','Mouth','la boca',null,kid('mouth')],['hair','Hair','el pelo',null,kid('hair')],
 ['hands','Hands','las manos',null,`<g transform="translate(-16 0)">${HAND}</g><g transform="translate(116 0) scale(-1 1)">${HAND}</g>`],
 ['feet','Feet','los pies',null,`<path d="M18 30C18 18 34 16 36 30L38 70C40 84 30 90 20 86C12 82 14 72 18 62Z" fill="#F5C29A" stroke="#D99A6C" stroke-width="2.5"/><path d="M82 30C82 18 66 16 64 30L62 70C60 84 70 90 80 86C88 82 86 72 82 62Z" fill="#F5C29A" stroke="#D99A6C" stroke-width="2.5"/>`+[22,28,33].map((x,i)=>`<circle cx="${x}" cy="${88-i}" r="3.6" fill="#F5C29A" stroke="#D99A6C" stroke-width="1.5"/><circle cx="${100-x}" cy="${88-i}" r="3.6" fill="#F5C29A" stroke="#D99A6C" stroke-width="1.5"/>`).join('')],
 ['tummy','Tummy','la barriga',null,`<rect x="20" y="10" width="60" height="84" rx="26" fill="#4FC3F7"/><ellipse cx="50" cy="60" rx="24" ry="24" fill="#F5C29A"/><path d="M50 58Q47 62 50 66Q53 62 50 58Z" fill="#D99A6C"/><circle class="hl" cx="50" cy="60" r="28" fill="none" stroke="#FF5C8A" stroke-width="4" stroke-dasharray="7 5"/>`]
]);

/* ---------- family ---------- */
const person=({skin='#F5C29A',hair='#6D3B16',style='short',extra=''})=>{
 const hairs={short:`<path d="M20 50C16 22 44 12 60 18C76 22 86 36 80 50C74 38 60 32 46 34C34 36 26 42 20 50Z" fill="${hair}"/>`,
  long:`<path d="M16 86C10 50 14 18 50 16C86 18 90 50 84 86C78 70 80 50 76 44C64 38 40 36 24 44C20 52 22 70 16 86Z" fill="${hair}"/>`,
  bun:`<circle cx="50" cy="14" r="12" fill="${hair}"/><path d="M20 50C16 26 36 18 50 18C64 18 84 26 80 50C74 38 62 32 50 32C38 32 26 38 20 50Z" fill="${hair}"/>`,
  bald:`<path d="M18 52C16 44 20 40 24 42L24 56ZM82 52C84 44 80 40 76 42L76 56Z" fill="${hair}"/>`,
  baby:`<path d="M50 22Q44 14 52 10Q56 16 50 22Z" fill="${hair}"/>`,
  pony:`<path d="M80 40Q96 46 90 70Q84 56 78 50Z" fill="${hair}"/><path d="M20 50C16 26 36 18 50 18C64 18 84 26 80 50C74 38 62 32 50 32C38 32 26 38 20 50Z" fill="${hair}"/>`};
 return `<circle cx="50" cy="54" r="31" fill="${skin}"/>${hairs[style]}`+eyes(39,61,54)+smile(50,68,7)+cheeks(30,70,64)+extra};
const GLASSES=`<circle cx="39" cy="54" r="8" fill="none" stroke="#333" stroke-width="2.4"/><circle cx="61" cy="54" r="8" fill="none" stroke="#333" stroke-width="2.4"/><path d="M47 54H53" stroke="#333" stroke-width="2.4"/>`;
const FAMILY=pack([
 ['mama','Mama','mamá',null,person({style:'long',hair:'#5D2E0F',extra:`<circle cx="22" cy="70" r="3" fill="#FFD23F"/><circle cx="78" cy="70" r="3" fill="#FFD23F"/>`})],
 ['papa','Papa','papá',null,person({style:'short',hair:'#3E2723',extra:`<path d="M34 74Q50 90 66 74Q60 82 50 82Q40 82 34 74Z" fill="#3E2723"/>`})],
 ['baby','Baby','el bebé',null,person({style:'baby',skin:'#FCD5B5',hair:'#C68B59',extra:`<rect x="44" y="72" width="12" height="7" rx="3" fill="#80DEEA"/><circle cx="50" cy="80" r="5" fill="none" stroke="#80DEEA" stroke-width="2.5"/>`})],
 ['grandma','Grandma','la abuela',null,person({style:'bun',hair:'#CFD8DC',extra:GLASSES})],
 ['grandpa','Grandpa','el abuelo',null,person({style:'bald',hair:'#ECEFF1',extra:GLASSES+`<path d="M36 76Q50 70 64 76Q60 80 50 79Q40 80 36 76Z" fill="#ECEFF1"/>`})],
 ['brother','Brother','el hermano',null,person({style:'short',hair:'#212121',skin:'#C68B59',extra:`<path d="M18 40Q50 12 82 40L86 34Q50 4 14 34Z" fill="#E53935"/>`})],
 ['sister','Sister','la hermana',null,person({style:'pony',hair:'#212121',skin:'#C68B59',extra:`<path d="M70 24L82 16L82 32Z M70 24L58 16L58 32Z" fill="#FF5C8A"/>`})]
]);

/* ---------- food ---------- */
const FOOD=pack([
 ['bread','Bread','el pan',null,`<path d="M14 46C10 26 34 18 50 22C66 18 90 26 86 46C84 52 80 52 80 56V84H20V56C20 52 16 52 14 46Z" fill="#E0A458" stroke="#B9783A" stroke-width="3"/><path d="M26 52V78H74V52C76 44 70 36 50 36C30 36 24 44 26 52Z" fill="#FBE3B8"/>`+face(50,62,.8)],
 ['cheese','Cheese','el queso',null,`<path d="M10 70L80 30L92 70Z" fill="#FFC107" stroke="#FFA000" stroke-width="3" stroke-linejoin="round"/><path d="M10 70H92V84H10Z" fill="#FFCA28" stroke="#FFA000" stroke-width="3"/><circle cx="62" cy="60" r="5" fill="#FFA000"/><circle cx="34" cy="64" r="3" fill="#FFA000"/><circle cx="76" cy="78" r="3" fill="#FFA000"/>`+face(50,70,.6)],
 ['egg','Egg','el huevo',null,`<path d="M50 10C70 10 84 44 84 62C84 82 68 92 50 92C32 92 16 82 16 62C16 44 30 10 50 10Z" fill="#FFF8E7" stroke="#E8D9B5" stroke-width="3"/>`+face(50,60)+cheeks(34,66,66)],
 ['pizza','Pizza','la pizza',null,`<path d="M50 92L12 20Q50 4 88 20Z" fill="#FFD54F" stroke="#E0A458" stroke-width="3" stroke-linejoin="round"/><path d="M12 20Q50 4 88 20L84 28Q50 14 16 28Z" fill="#E0A458"/><circle cx="40" cy="38" r="7" fill="#E53935"/><circle cx="62" cy="40" r="7" fill="#E53935"/><circle cx="50" cy="62" r="6" fill="#E53935"/>`],
 ['carrot','Carrot','la zanahoria',null,`<path d="M40 10Q44 24 48 28M50 6V28M60 10Q56 24 52 28" stroke="#43A047" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M32 30Q50 22 68 30L52 94Q50 98 48 94Z" fill="#FB8C00"/><path d="M38 46H46M56 60H62M42 72H48" stroke="#E65100" stroke-width="3" stroke-linecap="round"/>`+face(50,40,.6)],
 ['icecream','Ice cream','el helado',null,`<path d="M30 50L50 96L70 50Z" fill="#E0A458" stroke="#B9783A" stroke-width="3" stroke-linejoin="round"/><path d="M36 58L62 58M40 68L58 68M44 78L56 78" stroke="#B9783A" stroke-width="2"/><circle cx="38" cy="40" r="16" fill="#F48FB1"/><circle cx="62" cy="40" r="16" fill="#FFF3E0"/><circle cx="50" cy="24" r="16" fill="#8D6E63"/><circle cx="50" cy="8" r="5" fill="#E53935"/>`+face(50,26,.6,'#fff')],
 ['juice','Juice','el jugo',null,`<rect x="26" y="26" width="48" height="66" rx="6" fill="#FB8C00"/><path d="M26 26L36 12H64L74 26Z" fill="#FFB74D"/><path d="M56 12V0" stroke="#E53935" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="58" r="14" fill="#FFE0B2"/>`+face(50,56,.7)],
 ['tomato','Tomato','el tomate',null,`<circle cx="50" cy="56" r="36" fill="#E53935"/><path d="M34 22L44 26L50 16L56 26L66 22L60 32Q50 38 40 32Z" fill="#43A047"/>`+face(50,58)],
 ['waffle','Waffle','el wafle',null,`<rect x="14" y="14" width="72" height="72" rx="12" fill="#E0A458" stroke="#B9783A" stroke-width="3"/>`+[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect x="${21+c*16}" y="${21+r*16}" width="11" height="11" rx="2" fill="#B9783A"/>`).join('')).join('')+`<path d="M30 14Q34 30 30 40" stroke="#FFD54F" stroke-width="7" stroke-linecap="round"/>`]
]);
const KIWI=SV(`<circle cx="50" cy="50" r="38" fill="#8D6E63"/><circle cx="50" cy="50" r="32" fill="#9CCC65"/><circle cx="50" cy="50" r="12" fill="#F1F8E9"/>`+Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return `<ellipse cx="${(50+18*Math.cos(a)).toFixed(1)}" cy="${(50+18*Math.sin(a)).toFixed(1)}" rx="1.8" ry="3" fill="#33691E" transform="rotate(${i*36+90} ${(50+18*Math.cos(a)).toFixed(1)} ${(50+18*Math.sin(a)).toFixed(1)})"/>`}).join(''));

/* ---------- clothes ---------- */
const CLOTHES=pack([
 ['shirt','Shirt','la camisa',null,`<path d="M34 14L10 28L20 46L30 40V90H70V40L80 46L90 28L66 14Q50 26 34 14Z" fill="#42A5F5" stroke="#1E88E5" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="58" r="9" fill="#FFD23F"/>`],
 ['pants','Pants','los pantalones',null,`<path d="M24 10H76L84 92H58L50 40L42 92H16Z" fill="#3D5AFE" stroke="#283593" stroke-width="3" stroke-linejoin="round"/><path d="M24 20H76" stroke="#283593" stroke-width="3"/>`],
 ['shoes','Shoes','los zapatos',null,`<path d="M6 70C6 56 14 48 24 48C32 48 34 56 44 60L48 62V80H6Z" fill="#E53935"/><path d="M52 70C52 56 60 48 70 48C78 48 80 56 90 60L94 62V80H52Z" fill="#E53935"/><path d="M6 80H48M52 80H94" stroke="#fff" stroke-width="5"/><path d="M20 56L28 54M66 56L74 54" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`],
 ['hat','Hat','el sombrero',null,`<ellipse cx="50" cy="70" rx="44" ry="12" fill="#8D6E63"/><path d="M24 70C24 34 32 24 50 24C68 24 76 34 76 70Z" fill="#A1887F"/><path d="M24 60H76V68H24Z" fill="#E53935"/>`],
 ['socks','Socks','los calcetines',null,`<path d="M16 10H38V58L44 70C48 82 38 92 28 88L10 78C4 74 8 64 16 62Z" fill="#AB47BC"/><path d="M62 10H84V58L90 70C94 82 84 92 74 88L56 78C50 74 54 64 62 62Z" fill="#26C6DA"/><path d="M16 22H38M62 22H84" stroke="#fff" stroke-width="5"/>`],
 ['coat','Coat','el abrigo',null,`<path d="M30 12L10 30V90H90V30L70 12L50 30Z" fill="#FF9F43" stroke="#E67E22" stroke-width="3" stroke-linejoin="round"/><path d="M50 30V90" stroke="#E67E22" stroke-width="3"/>`+[44,58,72].map(y=>`<circle cx="56" cy="${y}" r="3" fill="#5D4037"/>`).join('')+`<path d="M30 12L50 30L70 12Q50 2 30 12Z" fill="#FFE0B2"/>`],
 ['dress','Dress','el vestido',null,`<path d="M38 8L62 8L64 30L86 92H14L36 30Z" fill="#FF5C8A" stroke="#D81B60" stroke-width="3" stroke-linejoin="round"/><path d="M36 32H64" stroke="#fff" stroke-width="5"/>`+[[30,70],[50,60],[70,74],[44,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#fff"/>`).join('')]
]);

/* ---------- action words ---------- */
const ARROW=(up,c)=>`<path d="M50 ${up?10:90}L${up?'84 46H64V90H36V46H16':'84 54H64V10H36V54H16'}Z" fill="${c}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`;
const ACTIONS=pack([
 ['more','More','más',null,`<circle cx="50" cy="50" r="40" fill="#4ECB71"/><path d="M50 26V74M26 50H74" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`],
 ['alldone','All done','se acabó',null,`<circle cx="50" cy="50" r="40" fill="#3D8BFD"/><path d="M30 52L44 66L72 36" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
 ['eat','Eat','comer',null,`<path d="M10 50H90C90 74 72 88 50 88C28 88 10 74 10 50Z" fill="#FF7043"/><path d="M18 50C24 40 76 40 82 50Z" fill="#FFE082"/><path d="M70 50L88 10" stroke="#9E9E9E" stroke-width="6" stroke-linecap="round"/><ellipse cx="88" cy="10" rx="6" ry="9" fill="#BDBDBD" transform="rotate(25 88 10)"/>`],
 ['drink','Drink','beber',null,`<path d="M26 28H74L66 92H34Z" fill="#81D4FA" stroke="#29B6F6" stroke-width="3"/><path d="M30 46H70L66 92H34Z" fill="#4FC3F7"/><path d="M56 36L66 6L76 8" stroke="#E53935" stroke-width="5" fill="none" stroke-linecap="round"/>`+face(50,64,.7)],
 ['sleep','Sleep','dormir',null,`<path d="M58 16A34 34 0 1 0 86 72A28 28 0 1 1 58 16Z" fill="#7E57C2"/><text x="64" y="36" font-family="Fredoka,sans-serif" font-weight="700" font-size="20" fill="#7E57C2">z</text><text x="76" y="20" font-family="Fredoka,sans-serif" font-weight="700" font-size="14" fill="#7E57C2">z</text><path d="M30 56Q36 60 42 56" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`],
 ['up','Up','arriba',null,ARROW(true,'#FF9F43')],
 ['down','Down','abajo',null,ARROW(false,'#A66CFF')],
 ['jump','Jump','saltar',null,`<circle cx="50" cy="20" r="12" fill="#F5C29A"/><path d="M50 32V60M50 40L30 26M50 40L70 26M50 60L36 76M50 60L64 76" stroke="#FF5C8A" stroke-width="9" stroke-linecap="round"/><path d="M24 92H76" stroke="#8BC34A" stroke-width="6" stroke-linecap="round"/><path d="M30 84Q34 80 38 84M62 84Q66 80 70 84" stroke="#999" stroke-width="2" fill="none"/>`],
 ['play','Play','jugar',null,`<rect x="12" y="52" width="30" height="30" rx="4" fill="#E53935"/><rect x="42" y="52" width="30" height="30" rx="4" fill="#3D8BFD"/><rect x="27" y="22" width="30" height="30" rx="4" fill="#FFD23F"/><text x="42" y="44" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="18" fill="#fff">A</text><circle cx="82" cy="70" r="12" fill="#4ECB71"/>`],
 ['hi','Hi','hola',null,`<g transform="rotate(-15 50 60)">${HAND}</g><path d="M78 30Q86 36 84 46M84 22Q96 32 92 48" stroke="#FFD23F" stroke-width="4" fill="none" stroke-linecap="round"/>`],
 ['bye','Bye-bye','adiós',null,`<g transform="rotate(15 50 60)">${HAND}</g><path d="M22 30Q14 36 16 46M16 22Q4 32 8 48" stroke="#3D8BFD" stroke-width="4" fill="none" stroke-linecap="round"/>`],
 ['help','Help','ayuda',null,`<circle cx="50" cy="50" r="40" fill="#FF6B6B"/><path d="M50 72C30 58 24 46 32 38C38 32 46 34 50 42C54 34 62 32 68 38C76 46 70 58 50 72Z" fill="#fff"/>`]
]);

/* ---------- feelings ---------- */
const emo=(c,eye,mouth,extra='')=>SV(`<circle cx="50" cy="50" r="42" fill="${c}"/>${eye}${mouth}${extra}`);
const FEELINGS=[
 ['happy','Happy','feliz',emo('#FFD23F',eyes(36,64,42,4.5),`<path d="M28 58Q50 86 72 58Z" fill="#6D3B16"/><path d="M38 70Q50 78 62 70" fill="#FF8A80"/>`,cheeks(26,74,58))],
 ['sad','Sad','triste',emo('#64B5F6',eyes(36,64,44,4.5),`<path d="M32 74Q50 58 68 74" stroke="#1B2A4A" stroke-width="4" fill="none" stroke-linecap="round"/>`,`<path d="M30 34L42 30M70 34L58 30" stroke="#1B2A4A" stroke-width="3" stroke-linecap="round"/><path d="M66 52Q62 60 66 64Q70 60 66 52Z" fill="#E3F2FD"/>`)],
 ['angry','Angry','enojado',emo('#EF5350',eyes(36,64,46,4.5),`<path d="M34 72Q50 62 66 72" stroke="#1B2A4A" stroke-width="4" fill="none" stroke-linecap="round"/>`,`<path d="M26 32L44 40M74 32L56 40" stroke="#1B2A4A" stroke-width="5" stroke-linecap="round"/>`)],
 ['sleepy','Sleepy','con sueño',emo('#B39DDB',`<path d="M28 46Q36 52 44 46M56 46Q64 52 72 46" stroke="#1B2A4A" stroke-width="4" fill="none" stroke-linecap="round"/>`,`<ellipse cx="50" cy="68" rx="7" ry="9" fill="#5D4037"/>`,`<text x="72" y="26" font-family="Fredoka,sans-serif" font-weight="700" font-size="18" fill="#5E35B1">z</text><text x="82" y="14" font-family="Fredoka,sans-serif" font-weight="700" font-size="13" fill="#5E35B1">z</text>`)],
 ['surprised','Surprised','sorprendido',emo('#FFB74D',eyes(36,64,42,6),`<ellipse cx="50" cy="68" rx="9" ry="12" fill="#6D3B16"/>`,`<path d="M28 28Q36 22 44 28M56 28Q64 22 72 28" stroke="#1B2A4A" stroke-width="3" fill="none" stroke-linecap="round"/>`)],
 ['scared','Scared','asustado',emo('#AED581',eyes(36,64,44,5),`<path d="M32 70Q37 64 42 70Q47 64 52 70Q57 64 62 70Q66 66 68 70" stroke="#1B2A4A" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,`<path d="M28 34Q36 28 44 32M56 32Q64 28 72 34" stroke="#1B2A4A" stroke-width="3" fill="none" stroke-linecap="round"/>`)],
 ['silly','Silly','chistoso',emo('#F48FB1',`<circle cx="36" cy="42" r="4.5" fill="#1B2A4A"/><path d="M58 42Q64 36 70 42" stroke="#1B2A4A" stroke-width="4" fill="none" stroke-linecap="round"/>`,`<path d="M30 60Q50 76 70 60" stroke="#1B2A4A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M46 68Q48 86 56 84Q62 82 58 66Z" fill="#E53935"/>`)]
].map(([id,en,es,art])=>({id,en,es,art}));

/* ---------- letter pictures ---------- */
const XART={
 kite:SV(`<path d="M50 6L80 40L50 74L20 40Z" fill="#FF5C8A"/><path d="M50 6V74M20 40H80" stroke="#fff" stroke-width="3"/><path d="M50 74Q40 84 52 88Q62 92 50 98" stroke="#555" stroke-width="2" fill="none"/><path d="M44 84L50 80L50 88Z M54 92L60 88L60 96Z" fill="#FFD23F"/>`),
 queen:SV(`<path d="M12 74L18 26L36 50L50 16L64 50L82 26L88 74Z" fill="#FFD23F" stroke="#F5A800" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="74" width="76" height="12" rx="3" fill="#F5A800"/><circle cx="50" cy="58" r="6" fill="#E53935"/><circle cx="30" cy="62" r="4" fill="#3D8BFD"/><circle cx="70" cy="62" r="4" fill="#4ECB71"/>`),
 rainbow:SV(['#E53935','#FB8C00','#FDD835','#43A047','#1E88E5','#8E24AA'].map((c,i)=>`<path d="M${8+i*5} 76A${42-i*5} ${42-i*5} 0 0 1 ${92-i*5} 76" stroke="${c}" stroke-width="5.5" fill="none"/>`).join('')+`<circle cx="14" cy="78" r="10" fill="#fff"/><circle cx="24" cy="80" r="8" fill="#fff"/><circle cx="86" cy="78" r="10" fill="#fff"/><circle cx="76" cy="80" r="8" fill="#fff"/>`),
 umbrella:SV(`<path d="M8 52Q50 0 92 52Q82 44 71 52Q60 44 50 52Q40 44 29 52Q18 44 8 52Z" fill="#AB47BC"/><path d="M50 14V82Q50 92 40 90Q34 88 36 82" stroke="#5D4037" stroke-width="5" fill="none" stroke-linecap="round"/>`),
 van:SV(`<path d="M8 40Q8 26 22 26H66L88 46V74H8Z" fill="#26C6DA"/><path d="M66 30L84 48H66Z" fill="#B3E5FC"/><rect x="18" y="34" width="18" height="14" rx="2" fill="#B3E5FC"/><rect x="42" y="34" width="18" height="14" rx="2" fill="#B3E5FC"/><circle cx="28" cy="76" r="10" fill="#333"/><circle cx="72" cy="76" r="10" fill="#333"/><circle cx="28" cy="76" r="4" fill="#bbb"/><circle cx="72" cy="76" r="4" fill="#bbb"/>`),
 xylophone:SV(['#E53935','#FB8C00','#FDD835','#43A047','#1E88E5','#8E24AA'].map((c,i)=>`<rect x="${10+i*14}" y="${22+i*4}" width="11" height="${60-i*8}" rx="3" fill="${c}"/>`).join('')+`<path d="M8 40L92 56M8 70L92 66" stroke="#8D6E63" stroke-width="3"/><path d="M70 10L88 30" stroke="#8D6E63" stroke-width="4" stroke-linecap="round"/><circle cx="68" cy="8" r="6" fill="#E53935"/>`),
 yoyo:SV(`<path d="M50 4V32" stroke="#555" stroke-width="2"/><circle cx="50" cy="60" r="32" fill="#FF5C8A"/><circle cx="50" cy="60" r="18" fill="#FFD23F"/><circle cx="50" cy="60" r="5" fill="#fff"/>`),
 igloo:SV(`<path d="M10 82A40 40 0 0 1 90 82Z" fill="#E3F2FD" stroke="#90CAF9" stroke-width="3"/><path d="M38 82V68A12 12 0 0 1 62 68V82Z" fill="#1E3A5F"/><path d="M16 66H84M24 52H76M36 40H64M40 52V66M60 52V66M50 40V52M28 66V82M72 66V82" stroke="#90CAF9" stroke-width="2"/>`),
 zebra:ZEBRA, kiwi:KIWI
};
const byId=(list,id)=>list.find(x=>x.id===id);
const ART=id=>{const all=[...TALK,...ANIMALS,...FRUITS,...FOOD,...BODY,...CLOTHES];const f=byId(all,id);return f?f.art:XART[id]};
const NAMES_EN=['ay','bee','see','dee','ee','ef','gee','aitch','eye','jay','kay','el','em','en','oh','pee','cue','are','ess','tee','you','vee','double you','ex','why','zee'];
const LETTERS_EN='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((ch,i)=>{const [w,a]=[['apple','apple'],['ball','ball'],['cat','cat'],['dog','dog'],['egg','egg'],['fish','fish'],['grapes','grapes'],['house','house'],['ice cream','icecream'],['juice','juice'],['kite','kite'],['lemon','lemon'],['moon','moon'],['nose','nose'],['orange','orange'],['pear','pear'],['queen','queen'],['rainbow','rainbow'],['sun','sun'],['tree','tree'],['umbrella','umbrella'],['van','van'],['watermelon','watermelon'],['xylophone','xylophone'],['yo-yo','yoyo'],['zebra','zebra']][i];return{id:'L'+ch,ch,name:NAMES_EN[i],word:w,art:ART(a)}});
const LETTERS_ES=[['A','a','árbol','tree'],['B','be','banana','banana'],['C','ce','casa','house'],['D','de','dedo','hands'],['E','e','estrella','star'],['F','efe','fresa','strawberry'],['G','ge','gato','cat'],['H','hache','helado','icecream'],['I','i','iglú','igloo'],['J','jota','jugo','juice'],['K','ka','kiwi','kiwi'],['L','ele','limón','lemon'],['M','eme','manzana','apple'],['N','ene','naranja','orange'],['Ñ','eñe','ñandú','bird'],['O','o','oso','bear'],['P','pe','pato','duck'],['Q','cu','queso','cheese'],['R','erre','ratón','mouse'],['S','ese','sol','sun'],['T','te','tomate','tomato'],['U','u','uvas','grapes'],['V','uve','vaca','cow'],['W','uve doble','wafle','waffle'],['X','equis','xilófono','xylophone'],['Y','ye','yoyó','yoyo'],['Z','zeta','zapato','shoes']].map(([ch,name,word,a])=>({id:'E'+ch,ch,name,word,art:ART(a)||SHAPES[0].art}));

/* ---------- the buddy: Kiki the parrot (original character) ---------- */
const BUDDY=`<svg class="kiki" viewBox="0 0 120 130" aria-hidden="true">
 <g class="kb"><path class="tail" d="M52 104L44 128L60 116L66 128L68 104Z" fill="#1E88E5"/>
 <ellipse cx="60" cy="74" rx="34" ry="38" fill="#4ECB71"/>
 <ellipse cx="60" cy="86" rx="20" ry="22" fill="#FFE082"/>
 <path class="wl" d="M30 62Q12 78 20 104Q32 96 34 78Z" fill="#2E9E57"/>
 <path class="wr" d="M90 62Q108 78 100 104Q88 96 86 78Z" fill="#2E9E57"/>
 <path d="M50 18Q54 2 62 12Q66 0 72 14Q74 22 66 26Z" fill="#FF5C8A"/>
 <circle cx="60" cy="44" r="27" fill="#4ECB71"/>
 <g class="ey"><circle cx="49" cy="40" r="9" fill="#fff"/><circle cx="71" cy="40" r="9" fill="#fff"/><circle cx="50" cy="41" r="5" fill="#1B2A4A"/><circle cx="70" cy="41" r="5" fill="#1B2A4A"/><circle cx="52" cy="39" r="1.8" fill="#fff"/><circle cx="72" cy="39" r="1.8" fill="#fff"/></g>
 <path class="sl" d="M42 41Q49 46 56 41M64 41Q71 46 78 41" stroke="#1B2A4A" stroke-width="3" fill="none" stroke-linecap="round"/>
 <path d="M50 52Q60 46 70 52Q66 60 60 64Q54 60 50 52Z" fill="#FFB300"/>
 <path class="bk" d="M53 58Q60 60 67 58Q64 68 60 68Q56 68 53 58Z" fill="#F57C00"/>
 <circle cx="38" cy="52" r="5" fill="#FF8FB1" opacity=".6"/><circle cx="82" cy="52" r="5" fill="#FF8FB1" opacity=".6"/>
 <path d="M50 110V120M70 110V120M44 120H56M64 120H76" stroke="#F57C00" stroke-width="4" stroke-linecap="round"/></g>
 <g class="zz"><text x="88" y="22" font-family="Fredoka,sans-serif" font-weight="700" font-size="18" fill="#7E57C2">z</text><text x="100" y="10" font-family="Fredoka,sans-serif" font-weight="700" font-size="13" fill="#7E57C2">z</text></g>
</svg>`;

/* avatars the child can pick */
const AVATARS=['bear','cat','dog','pig','frog','lion','monkey','mouse'];

/* stickers: every picture in the app, unlocked one per star */
const STICKERS=[...ANIMALS,...FRUITS.slice(0,6),...FOOD.slice(3,8),...TALK.filter(t=>['ball','car','sun','moon','tree','house','fish'].includes(t.id)),{id:'rainbow',en:'Rainbow',es:'el arcoíris',art:XART.rainbow},{id:'kite',en:'Kite',es:'la cometa',art:XART.kite},{id:'crown',en:'Crown',es:'la corona',art:XART.queen},{id:'star',en:'Star',es:'la estrella',art:SHAPES[3].art},{id:'heart',en:'Heart',es:'el corazón',art:SHAPES[4].art}]
 .filter((s,i,a)=>a.findIndex(x=>x.id===s.id)===i);
