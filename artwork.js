// Original schematic artwork; not manufacturer CAD or exact product drawings.
const ART_SHAPES={};
const R=(x,y,w,h,fill='#303c48',rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="#15202b" stroke-width="1"/>`;
const C=(x,y,r,fill='#b9c4ce')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#15202b" stroke-width="1.1"/>`;
const P=(d,fill='#303c48')=>`<path d="${d}" fill="${fill}" stroke="#15202b" stroke-width="1.2" stroke-linejoin="round"/>`;
const L=(d,stroke='#26323d',w=1.5)=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"/>`;
const mesh=(x,y,w,h)=>Array.from({length:Math.floor(h/3)},(_,i)=>L(`M${x} ${y+i*3}h${w}`,'#83919d',.7)).join('');
const driver=(x,y,r)=>C(x,y,r,'#202932')+C(x,y,r*.72,'#536371')+C(x,y,r*.32,'#252e38');
const mic=(head='ball',body='#303c48',band='#b6c0c8')=>P('M25 25H39L36 60H28Z',body)+(head==='ball'?C(32,16,12,band)+mesh(22,9,20,15)+R(21,15,22,3,band,1):head==='flat'?R(23,5,18,21,body,3)+mesh(25,7,14,13)+R(23,23,18,3,band,1):R(26,3,12,24,band,3)+mesh(27,5,10,19));
const largeMic=(body='#c8c0aa',grille='#a4adb3',width=22)=>R(32-width/2,4,width,54,body,5)+R(34-width/2,6,width-4,23,grille,4)+mesh(35-width/2,9,width-6,17)+C(32,34,1.8,'#d9b866')+R(27,58,10,4,body,1);
const cab=(w=42,h=48,n=1,body='#35414a',grille='#59656f')=>R((64-w)/2,(64-h)/2,w,h,body,4)+R((68-w)/2,(68-h)/2,w-4,h-4,grille,2)+Array.from({length:n},(_,i)=>driver(n===2?18+i*28:32,32,Math.min((w-8)/(n*2),(h-8)/2))).join('');
const combo=(body='#333b43',grille='#9b9180',n=1)=>R(5,12,54,42,body)+R(9,24,46,26,grille)+Array.from({length:n},(_,i)=>driver(n===1?32:20+i*24,37,11)).join('')+Array.from({length:6},(_,i)=>C(12+i*7,18,1.5,'#c7c9c8')).join('')+R(24,8,16,4,body,2);
const head=(body='#373b40')=>R(4,20,56,25,body)+R(7,25,50,12,'#b7a16d')+Array.from({length:8},(_,i)=>C(10+i*6,31,1.5,'#30343b')).join('');
const piano=(body='#383d43',n=14)=>R(2,15,60,35,body)+R(5,25,54,21,'#eeeae1',1)+Array.from({length:n},(_,i)=>L(`M${5+i*54/n} 25v21`,'#454e57',.65)).join('')+Array.from({length:n-1},(_,i)=>[2,6].includes(i%7)?'':R(5+(i+1)*54/n-1.2,25,2.4,12,'#222b34',.3)).join('')+R(22,18,17,5,'#607c8e',1);
const guitar=(d,body='#d2a260',bass=false)=>`<g transform="rotate(24 32 32)">${R(29,3,6,36,'#bd956c',1)}${R(27,1,10,8,'#ccaa77',1)}${P(d,body)}${R(29,29,6,20,'#594e41',1)}${R(25,44,14,4,'#c7cbd0',1)}${L('M30 7v44m2-44v44m2-44v44','#d9dce1',.55)}${bass?R(27,36,10,4,'#202830',1):R(25,34,14,4,'#ece8dc',1)+R(25,40,14,3,'#ece8dc',1)}</g>`;
const drum=(r=22)=>C(32,32,r,'#5d7186')+C(32,32,r-3,'#e4e6e3')+C(32,32,r-7,'#c9d0d5');
const cymbal=(r=23)=>C(32,32,r,'#bca065')+C(32,32,r-5,'#d7bd81')+C(32,32,4,'#a78d52');
const mixer=(n=12,body='#394450',screen=40)=>R(3,8,58,48,body)+R(screen-10,11,19,12,'#6795a7',1)+Array.from({length:n},(_,i)=>{let x=7+i*49/n;return C(x,27,1.3,'#b9c2c8')+L(`M${x} 32v19`,'#8e9ba8',.8)+R(x-1.1,34+(i*7)%12,2.2,4,'#e1e4e8',.5)}).join('');
const ports=(n=16)=>R(3,15,58,34,'#343c46')+Array.from({length:n},(_,i)=>{let cols=Math.ceil(n/3),x=7+(i%cols)*50/cols,y=22+Math.floor(i/cols)*10;return C(x,y,Math.min(3,23/cols),'#101820')}).join('');
const box=(body='#42667a',n=2)=>R(13,10,38,44,body)+R(16,14,32,5,'#e2e5e6',1)+Array.from({length:n},(_,i)=>C(32+(i-(n-1)/2)*13,43,5,'#151c25')).join('')+L('M20 27h24m-24 5h24','#aeb8bf',1);
const pack=()=>R(19,12,26,43,'#333f4c')+R(24,20,16,10,'#7cbbbe',1)+C(32,39,4,'#a8b7c2')+L('M39 12V3','#303c48',3);
const stand=(boom=false)=>L('M32 13v39M32 52 13 61M32 52l19 9M32 52v9','#65717c',3)+(boom?L('M13 25 53 9','#394450',4):R(29,4,6,12,'#394450',2));
function shapeFor(name,base){let n=name.toLowerCase();
 if(base==='mic'||base==='condenser'){
  if(/sm57|pga57|i5|m 201|v7 x/.test(n))return mic('flat');
  if(/beta 57|beta 56|pga56/.test(n))return mic('flat','#3b4650','#7eafd0');
  if(/sm7|podmic|re20|re320/.test(n))return R(17,9,30,40,'#303c48',10)+R(20,10,24,26,'#222b34',8)+mesh(22,14,20,16)+L('M12 27v18q0 11 20 11t20-11V27','#65717c',3)+R(29,55,6,8,'#303c48');
  if(/e906|e609/.test(n))return R(17,3,30,35,n.includes('609')?'#c5cbd0':'#303c48',6)+mesh(20,8,24,25)+R(26,38,12,23,'#303c48');
  if(/beta 52|pga52|d112|e902|d6/.test(n))return R(22,36,20,25,'#36424e')+C(32,25,20,n.includes('d112')?'#4c6b65':'#3e4c59')+mesh(17,16,30,16)+R(26,40,12,4,'#89b9c9');
  if(/e604|e904|beta 98|atm350|pro 35|4099/.test(n))return R(24,9,16,28,'#38444d',5)+mesh(27,12,10,12)+L('M32 38v10q0 8 12 8h7','#394450',4)+R(44,49,12,10,'#697886');
  if(/lavalier|4060|headset|4066|4088|countryman/.test(n))return L('M9 34q0-24 23-24t23 24v8M55 42q-3 10-19 10','#647583',3)+C(34,52,3,'#27313a')+R(7,29,6,16,'#303c48');
  if(/boundary|91a/.test(n))return P('M8 16H56L61 49H3Z','#394550')+mesh(13,22,38,22);
  if(/gooseneck|pulpit/.test(n))return R(13,47,38,12,'#394550')+L('M32 47V24Q32 12 43 12','#303c48',3)+R(43,8,14,8,'#303c48');
  if(/nt1-a|nt2-a/.test(n))return largeMic('#c8b99a','#b0b4b5');
  if(/tlm|at20|at40|lct 440|x1 r|r84|c414|c214|pga181/.test(n))return largeMic(n.includes('xl ii')||n.includes('xlii')?'#c8ac72':'#aab4bb','#687781',28);
  if(/nt5|nt55|m5|sm81|ksm13|ksm14|e614|e914|c451|km 184|se8|se7|4011|2011|adx51|lct 040|shotgun/.test(n))return R(27,3,10,57,'#8e9aa4',2)+mesh(28,6,8,16)+R(27,25,10,3,'#d2d7da');
  if(/beta 58|beta 87/.test(n))return mic('ball','#657787','#8bb7d4');
  if(base==='condenser'&&!/87|ksm9|sm86|e965|kms 105|c535/.test(n))return largeMic();
  return mic('ball',n.includes('wireless')?'#202a33':'#3e4954',/v7|m80/.test(n)?'#343f48':'#b9c2c8');
 }
 if(base==='guitar'||base==='acoustic'){
  if(/banjo/.test(n))return R(29,2,6,37,'#a57f51')+C(32,44,17,'#e6e2d5')+R(29,27,6,20,'#9b7955');
  if(/violin|viola|cello|double bass/.test(n))return guitar('M32 27C18 23 16 33 23 39C12 54 22 61 32 57C42 61 52 54 41 39C48 33 46 23 32 27Z','#b87945');
  if(/harp/.test(n))return P('M10 60L17 5Q39 27 56 13L50 60Z','#c6a674')+Array.from({length:8},(_,i)=>L(`M${18+i*4} ${15+i*2}V56`,'#6f6356',.7)).join('');
  if(/steel/.test(n))return R(3,20,58,24,'#b8a289')+Array.from({length:6},(_,i)=>L(`M5 ${24+i*3}h54`,'#e3e4e2',.7)).join('')+R(45,22,8,20,'#394450');
  if(/tele/.test(n))return guitar('M32 28Q15 23 16 39L14 50Q18 61 32 58Q50 61 50 46L43 32Z','#e7c68c');
  if(/les paul/.test(n))return guitar('M32 29Q15 24 20 39Q8 55 27 60Q50 62 50 46Q50 34 39 36Z','#c68145');
  if(/sg-style/.test(n))return guitar('M32 36L15 25L20 42Q12 60 32 59Q52 60 44 42L49 25Z','#974b45');
  if(base==='acoustic'||/hollow/.test(n))return guitar('M32 27Q14 24 19 39Q8 59 32 60Q56 59 45 39Q50 24 32 27Z','#c69b61')+C(32,39,5,'#3f2d22');
  return guitar('M32 30Q19 22 17 30L23 38Q10 51 24 58Q40 64 48 52Q48 42 39 36L45 23Z',/bass/.test(n)?'#6d8294':'#c36a52',/bass/.test(n));
 }
 if(base==='drums'){
  if(/cymbal|hi-hat|gong/.test(n))return cymbal();
  if(/kick|snare|rack tom|floor tom|timpani/.test(n))return drum(/kick|floor|timpani/.test(n)?25:19);
  if(/cajón/.test(n))return R(13,8,38,49,'#b7936d')+R(16,11,32,43,'#d1b18a')+C(32,40,8,'#48382e');
  if(/conga|bongo|djembe/.test(n))return P('M14 12H50L43 59H21Z','#b28b60')+C(32,14,19,'#e6d9bb');
  if(/tambourine/.test(n))return C(32,32,24,'#bd9565')+C(32,32,18,'#e2d6c1')+Array.from({length:8},(_,i)=>C(32+21*Math.cos(i*Math.PI/4),32+21*Math.sin(i*Math.PI/4),3,'#c4cbd0')).join('');
  if(/triangle/.test(n))return L('M31 7 6 55H56L37 19','#9aa6ad',4);
  if(/shaker|cowbell/.test(n))return P('M15 15H49L55 52H9Z','#8a7355')+R(20,8,24,9,'#a0a9af');
  if(/xylophone|marimba|vibraphone/.test(n))return Array.from({length:12},(_,i)=>R(4+i*4.7,10+i,4,42-i*2,'#ac855e',1)).join('');
  if(/pad|spd/.test(n))return R(5,8,54,48,'#323c47')+Array.from({length:9},(_,i)=>R(9+i%3*16,12+Math.floor(i/3)*14,14,12,'#667481',1)).join('');
  return C(32,42,15,'#65798f')+C(18,23,10,'#a4b4c3')+C(45,23,10,'#a4b4c3')+C(8,40,7,'#abb8c5')+C(55,40,8,'#abb8c5')+C(10,9,9,'#c3a36a')+C(54,9,9,'#c3a36a');
 }
 if(base==='keys')return piano(n.includes('nord')?'#ba453f':n.includes('organ')?'#8a674d':'#3c4855',n.includes('synth')?10:17);
 if(base==='sub')return cab(/dual|ks28|b22|828|8006|cluster|array/.test(n)?60:44,42,/dual|ks28|b22|828|8006|cluster|array/.test(n)?2:1);
 if(base==='speaker')return /column|line array/.test(n)?R(22,2,20,60,'#37424d')+Array.from({length:5},(_,i)=>driver(32,9+i*11,7)).join(''):R(13,3,38,58,'#303b46')+driver(32,17,7)+driver(32,40,15);
 if(base==='amp')return /head|jcm800|svt|axe-fx/.test(n)?head(n.includes('orange')?'#c97939':'#343e47'):/pedal|helix|quad cortex|gt-1000/.test(n)?R(3,14,58,36,'#303b46')+R(10,19,22,10,'#6589a0')+Array.from({length:5},(_,i)=>C(12+i*10,40,3,'#b9c4ce')).join(''):combo(n.includes('orange')?'#d57f3d':'#343d45',n.includes('vox')?'#8e6e4b':'#9b9b91',/2×12|4×12|twin/.test(n)?2:1);
 if(base==='di')return box(n.includes('radial')?(n.includes('j48')?'#64874c':'#407c89'):n.includes('bss')?'#497ba1':'#596674',/stereo|proav2|prod2|dn200|di20/.test(n)?2:1);
 if(base==='mixer')return mixer(/tf1|dm3|sq-5|ui24/.test(n)?8:/tf5|cl5|dm7|wing/.test(n)?16:12,n.includes('yamaha')?'#33495b':'#394450');
 if(base==='stagebox')return ports(/32|4816/.test(n)?32:/24/.test(n)?24:16);
 if(base==='iem')return /iem|psm|p2/.test(n)?pack():null;
 if(base==='stand')return stand(/boom|short|desktop/.test(n));
 if(base==='wedge')return P('M8 17H56L62 49H2Z','#34404a')+P('M12 22H52L56 43H8Z','#606c78')+driver(32,32,10);
 return null;
}

const MODEL_PHOTOS={
  "shure sm57": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Shure_SM57.png",
    "source": "https://commons.wikimedia.org/wiki/File:Shure_SM57.png",
    "author": "Iain Fergusson; Binksternet; MIDI",
    "license": "https://creativecommons.org/licenses/by/3.0/"
  },
  "shure sm58": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Shure_SM58.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Shure_SM58.jpg",
    "author": "Iain Fergusson; Binksternet",
    "license": "https://creativecommons.org/licenses/by/2.5/"
  },
  "shure beta 58a": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/5/56/Shure_Beta58A.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Shure_Beta58A.jpg",
    "author": "Iain Fergusson; Binksternet",
    "license": "https://creativecommons.org/licenses/by/2.5/"
  },
  "rode nt1-a": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/3/37/RODE_NT1A.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:RODE_NT1A.jpg",
    "author": "LuukRost",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "sennheiser e609": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Sennheiser_e609_Silver.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sennheiser_e609_Silver.jpg",
    "author": "Roadside Guitars",
    "license": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "neumann tlm 103": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/9/94/Neumann_TLM_103.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Neumann_TLM_103.jpg",
    "author": "Tiago Cassol Schvarstzhaupt",
    "license": "https://creativecommons.org/licenses/by/2.0/"
  },
  "shure sm7b": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Marius_Bear_SM7B.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Marius_Bear_SM7B.jpg",
    "author": "Christoph Soltmannowski",
    "license": "https://creativecommons.org/licenses/by/3.0/"
  },
  "nord stage": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Nord_Stage_88_lowres.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Nord_Stage_88_lowres.jpg",
    "author": "Daniel Spils; Clusternote",
    "license": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "behringer x32": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/4/45/X32_mixer.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:X32_mixer.jpg",
    "author": "Natanarkia",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "electro-voice re20": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/3/38/EV_RE20_voiceover_booth.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:EV_RE20_voiceover_booth.jpg",
    "author": "Binksternet",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "strat-style guitar": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Fender_strat.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Fender_strat.jpg",
    "author": "Joachim Hensel-Losch",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "les paul-style guitar": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/8/86/Gibson_Les_Paul.svg",
    "source": "https://commons.wikimedia.org/wiki/File:Gibson_Les_Paul.svg",
    "author": "Piemaster (Open Clip Art Library)",
    "license": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "vox ac30": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/e/e8/EdgeAC30.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:EdgeAC30.jpg",
    "author": "Engayify",
    "license": "https://creativecommons.org/licenses/by/3.0/"
  }
};
let showModelPhotos=true;
try{showModelPhotos=localStorage.getItem('stagemaker-model-photos')!=='off'}catch{}
function gearArtwork(name,base){const art=shapeFor(name,base);const photo=MODEL_PHOTOS[name.toLowerCase()];const fallback=art?`<svg viewBox="0 0 64 64" aria-hidden="true">${art}</svg>`:svg(base);return `<span class="gear-art">${fallback}${photo&&showModelPhotos?`<img class="model-photo" src="${photo.url}" alt="" title="${esc(photo.author)} · ${esc(photo.license)}" decoding="async" loading="lazy" onerror="this.remove()">`:''}</span>`;}
