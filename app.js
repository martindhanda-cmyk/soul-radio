'use strict';
/* Soul Radio by Storytakeflow — MVP PWA. All music owned by Storytakeflow. */

/* ---------- Catalogue (only tracks actually in hand) ---------- */
const T = (id,title,artist,dur)=>({id,title,artist,dur});
const TRACKS = {
  'kariba-piano':            T('kariba-piano','Kariba Piano','Storytakeflow',263),
  'log-drum-confession':     T('log-drum-confession','Log Drum Confession','Storytakeflow',258),
  'kapenta-sunrise':         T('kapenta-sunrise','Kapenta Sunrise','Storytakeflow',186),
  'dam-wall-groove':         T('dam-wall-groove','Dam Wall Groove','Storytakeflow',273),
  'zambezi-keys':            T('zambezi-keys','Zambezi Keys','Storytakeflow',217),
  'hwange-nights':           T('hwange-nights','Hwange Nights','Storytakeflow',190),
  'hwange-dust':             T('hwange-dust','Hwange Dust','Storytakeflow',207),
  'great-zimbabwe-stones':   T('great-zimbabwe-stones','Great Zimbabwe Stones','Storytakeflow',207),
  'savannah-plains':         T('savannah-plains','Savannah Plains','Storytakeflow',185),
  'limpopo-crossing':        T('limpopo-crossing','Limpopo Crossing','Storytakeflow',244),
  'sunset-on-the-water':     T('sunset-on-the-water','Sunset on the Water','Storytakeflow',262),
  'mana-pools-moonlight':    T('mana-pools-moonlight','Mana Pools Moonlight','Storytakeflow',186),
  'nyami-nyami':             T('nyami-nyami','Nyami Nyami','Storytakeflow',218),
  'mercy-found-me-in-the-hollow': T('mercy-found-me-in-the-hollow','Mercy Found Me in the Hollow','Thorns to Throne',248),
  'a-light-for-home':        T('a-light-for-home','A Light For Home','Thorns to Throne',278),
  'one-came-back-to-say-thank-you': T('one-came-back-to-say-thank-you','One Came Back to Say Thank You','Kingdom Minded',162),
  'sax-born-in-a-manger':    T('sax-born-in-a-manger','Born in a Manger','Storytakeflow',217),
  'sax-star-over-bethlehem': T('sax-star-over-bethlehem','Star over Bethlehem','Storytakeflow',213),
  'sax-marys-lullaby':       T('sax-marys-lullaby',"Mary's Lullaby",'Storytakeflow',217),
  'sax-joy-has-come-tonight':T('sax-joy-has-come-tonight','Joy Has Come Tonight','Storytakeflow',237),
  'sax-joy-has-come-tonight-alt': T('sax-joy-has-come-tonight-alt','Joy Has Come Tonight (Alternate)','Storytakeflow',194),
  'sax-the-king-is-here':    T('sax-the-king-is-here','The King Is Here','Storytakeflow',220),
  'sax-born-in-a-manger-reprise': T('sax-born-in-a-manger-reprise','Born in a Manger (Reprise)','Storytakeflow',223),
};
const KARIBA_ALBUM = ['kariba-piano','log-drum-confession','kapenta-sunrise','dam-wall-groove','zambezi-keys','hwange-nights','hwange-dust','great-zimbabwe-stones','savannah-plains','limpopo-crossing','sunset-on-the-water','mana-pools-moonlight','nyami-nyami'];
const SMOOTH_ORDER = ['dam-wall-groove','kariba-piano','log-drum-confession','zambezi-keys','kapenta-sunrise','nyami-nyami','limpopo-crossing','hwange-nights','sunset-on-the-water','hwange-dust','mana-pools-moonlight','great-zimbabwe-stones','savannah-plains'];
const SAX_SET = ['sax-born-in-a-manger','sax-star-over-bethlehem','sax-marys-lullaby','sax-joy-has-come-tonight','sax-joy-has-come-tonight-alt','sax-the-king-is-here','sax-born-in-a-manger-reprise'];

const VERSES = [
  {text:'Enter into his gates with thanksgiving, and into his courts with praise.', ref:'PSALM 100:4'},
  {text:'Suffer the little children to come unto me.', ref:'MATTHEW 19:14'},
  {text:'Praise him with the sound of the trumpet: praise him with the psaltery and harp.', ref:'PSALM 150:3'},
  {text:'Praise him with the timbrel and dance.', ref:'PSALM 150:4'},
  {text:'Let them praise his name in the dance.', ref:'PSALM 149:3'},
];
const BLOCKS = {
  worship:      {name:'Worship', badge:'WORSHIP', art:'assets/art/worship.png', verse:0, playlist:['mercy-found-me-in-the-hollow','a-light-for-home']},
  kids:         {name:"Kids' Hour", badge:"KIDS' HOUR", art:'assets/art/kids.png', verse:1, playlist:['one-came-back-to-say-thank-you']},
  instrumentals:{name:'Instrumentals — Kariba Piano', badge:'INSTRUMENTALS', art:'assets/art/instrumentals.png', verse:2, playlist:KARIBA_ALBUM},
  smooth:       {name:'Smooth Dance', badge:'SMOOTH DANCE', art:'assets/art/smooth-dance.png', verse:4, playlist:SMOOTH_ORDER},
  sax:          {name:'Sax Christmas', badge:'SAX CHRISTMAS', art:'assets/art/instrumentals.png', verse:2, playlist:SAX_SET},
  family:       {name:'Saturday Family Hour', badge:'FAMILY', art:'assets/art/kids.png', verse:1, playlist:['one-came-back-to-say-thank-you','mercy-found-me-in-the-hollow','one-came-back-to-say-thank-you','a-light-for-home']},
};
const ADS = [
  {id:'advert-brand', name:'Tengaikoko — Brand Advert', dur:34},
  {id:'advert-everyone-deserves', name:'Tengaikoko — Everyone Deserves', dur:20},
  {id:'advert-shopping-in-the-usa', name:'Tengaikoko — Shopping in the USA', dur:20},
  {id:'advert-honest-conditions', name:'Tengaikoko — Honest Conditions', dur:20},
  {id:'advert-gadgets-and-more', name:'Tengaikoko — Gadgets and More', dur:20},
  {id:'advert-shop-by-chat', name:'Tengaikoko — Shop by Chat', dur:20},
];

/* ---------- Weekly schedule (Detroit wall-clock; dow 0=Sun..6=Sat) ---------- */
/* start/end in minutes from midnight. Priority = first match. */
const SCHEDULE = [
  {block:'sax',     label:'Sax Christmas',            days:[0,1,2,3,4,5,6], start:18*60, end:19*60, decemberOnly:true},
  {block:'kids',    label:"Kids' Hour",               days:[0,1,2,3,4,5,6], start:10*60, end:11*60},
  {block:'family',  label:'Saturday Family Hour',     days:[6],             start:11*60, end:12*60},
  {block:'worship', label:'Sunday Worship',           days:[0],             start:8*60,  end:10*60},
  {block:'worship', label:'Morning Worship',          days:[1,2,3,4,5],     start:6*60,  end:8*60},
  {block:'instrumentals', label:'Midday Instrumentals',days:[1,2,3,4,5],     start:12*60, end:13*60},
  {block:'worship', label:'Zim Prime Worship',        days:[1,3,5],         start:13*60, end:15*60},
  {block:'smooth',  label:'Grooves Evening',          days:[2,4],           start:19*60, end:20*60},
  {block:'smooth',  label:'Smooth Dance',             days:[5,6],           start:19*60, end:21*60},
];
const FALLBACK = {block:'instrumentals', label:'Kariba Piano — All Day', start:0, end:24*60};

function detroitNow(){
  const parts = new Intl.DateTimeFormat('en-US',{timeZone:'America/Detroit',weekday:'short',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false,month:'numeric'}).formatToParts(new Date());
  const o = {}; parts.forEach(p=>o[p.type]=p.value);
  const dow = {Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[o.weekday];
  return {dow, month:parseInt(o.month,10), mins:parseInt(o.hour,10)*60+parseInt(o.minute,10), secs:parseInt(o.second,10)};
}
function currentSlot(){
  const n = detroitNow();
  for(const s of SCHEDULE){
    if(s.decemberOnly && n.month!==12) continue;
    if(s.days.includes(n.dow) && n.mins>=s.start && n.mins<s.end) return {...s, now:n};
  }
  return {...FALLBACK, now:n};
}
function fmtTime(mins){ let h=Math.floor(mins/60)%24, m=mins%60; const ap=h>=12?'PM':'AM'; h=h%12||12; return h+':'+String(m).padStart(2,'0')+' '+ap; }
function tzDiffMinutes(){ /* Harare minus Detroit, in minutes, right now */
  const now = new Date();
  const off = tz => { const d = new Date(now.toLocaleString('en-US',{timeZone:tz})); return d.getTime()-now.getTime(); };
  return Math.round((off('Africa/Harare')-off('America/Detroit'))/60000);
}
function harareTime(detroitMins){ return fmtTime((detroitMins + tzDiffMinutes() + 1440)%1440); }
function todaysSlots(){
  const n = detroitNow();
  return SCHEDULE.filter(s=>s.days.includes(n.dow) && (!s.decemberOnly || n.month===12))
    .sort((a,b)=>a.start-b.start);
}

/* ---------- i18n: main UI strings ---------- */
const I18N = {
  en:{nav_live:'Live',nav_library:'Library',nav_guide:'Guide',nav_more:'More',now_playing:'Now Playing',up_next:'Up Next',quality:'Quality',data_used:'Data used this session',request_song:'Song Request',share:'Share',download:'Download',coming_up:'Coming Up Today',blocks:'Blocks & Albums',favourites:'Favourites',recently:'Recently Played',downloads:'Downloads (in-app only)',guide_title:'Programme Guide',premium:'Premium',settings:'Settings',advertise:'Advertise on Soul Radio',data_saver:'Data Saver (always use the low-data stream)',autoplay_next:'Autoplay the next block when the schedule changes',notifications:'Block-start reminders (while the app is open)',sleep_timer:'Sleep timer',language:'Language'},
  sn:{nav_live:'Mhenyu',nav_library:'Nziyo',nav_guide:'Purogiramu',nav_more:'Zvimwe',now_playing:'Zviri Kuridzwa',up_next:'Zvinotevera',quality:'Mhando',data_used:'Data yashandiswa muchikamu chino',request_song:'Kumbira Rwiyo',share:'Govana',download:'Chengeta',coming_up:'Zviri Kuuya Nhasi',blocks:'Mabhuroko nemaAlbum',favourites:'Zvaunofarira',recently:'Zvakaridzwa Munguva Pfupi',downloads:'Zvakachengetwa (mum app chete)',guide_title:'Purogiramu yeZvirongwa',premium:'Premium',settings:'Zvirongwa',advertise:'Shambadzira paSoul Radio',data_saver:'Data Saver (shandisa ruzha rwedata shoma nguva dzose)',autoplay_next:'Ridza bhuroko rinotevera kana nguva ichichinja',notifications:'Zviyeuchidzo zvebhuroko (app yakavhurwa)',sleep_timer:'Mudziyo wenguva yekumisa',language:'Mutauro'},
  nd:{nav_live:'Bukhoma',nav_library:'Izingoma',nav_guide:'Uhlelo',nav_more:'Okunye',now_playing:'Okudlalayo Khathesi',up_next:'Okulandelayo',quality:'Izinga',data_used:'Idatha esetshenziswe kulesi sikhathi',request_song:'Cela Ingoma',share:'Abelana',download:'Londoloza',coming_up:'Okuzayo Lamuhla',blocks:'Amabhulokhi lama-albhamu',favourites:'Ozithandayo',recently:'Okudlalwe Muva Nje',downloads:'Okulondoloziwe (ku-app kuphela)',guide_title:'Uhlelo Lwezinhlelo',premium:'Premium',settings:'Izilungiselelo',advertise:'Khangisa kuSoul Radio',data_saver:'Data Saver (sebenzisa umsindo wedatha encane njalo)',autoplay_next:'Dlala ibhulokhi elandelayo nxa uhlelo lutshintsha',notifications:'Izikhumbuzo zebhulokhi (i-app ivulekile)',sleep_timer:'Isikhathi sokumisa',language:'Ulimi'},
};
function applyLang(lang){
  const dict = I18N[lang]||I18N.en;
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const k=el.getAttribute('data-i18n'); if(dict[k]) el.textContent=dict[k]; });
  document.documentElement.lang = lang==='en'?'en':(lang==='sn'?'sn':'nd');
}

/* ---------- State ---------- */
const LS = {get(k,d){ try{ const v=localStorage.getItem('sr_'+k); return v?JSON.parse(v):d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem('sr_'+k, JSON.stringify(v)); }catch(e){} }};
const settings = Object.assign({quality:'standard', dataSaver:false, autoplay:true, notify:false, lang:'en', premiumPreview:false, favs:[], recent:[]}, LS.get('settings',{}));
const admin = Object.assign({
  pass:'2026', announcement:'', maintenance:false,
  adsOn:true, adFreq:25, adEnabled:Object.fromEntries(ADS.map(a=>[a.id,true])), adType:Object.fromEntries(ADS.map(a=>[a.id,'house'])),
  live:{tiktok:{on:false,url:'',key:'',title:''}, youtube:{on:false,url:'',key:'',title:''}, facebook:{on:false,url:'',key:'',title:''}},
  streamTitle:'',
  premiumFlags:{enabled:true, adFree:true, downloads:true, highQuality:true, earlyAccess:true},
}, LS.get('admin',{}));
const stats = Object.assign({sessions:0, seconds:0, dataMB:0}, LS.get('stats',{}));
stats.sessions++; LS.set('stats', stats);

const isPremium = ()=> settings.premiumPreview && admin.premiumFlags.enabled;
const saveSettings = ()=>LS.set('settings', settings);
const saveAdmin = ()=>LS.set('admin', admin);
const fmtDur = s=> Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
const audioUrl = (id,q)=> (q==='high' ? 'audio/high/' : 'audio/low/') + id + '.m4a';
const adUrl = id => 'audio/ads/' + id + '.m4a';
const bitrate = q => q==='high' ? 128000 : 48000;

/* ---------- Player ---------- */
const player = document.getElementById('player');
const state = {
  mode:'idle',            // 'live' | 'ondemand'
  blockId:null, slotLabel:'',
  queue:[], qi:0,
  playingAd:false, adReturn:null,
  musicSinceAd:0, sessionDataMB:0, lastTick:null,
  sleepTimer:null, verseIdx:0, currentId:null,
};
const $ = id=>document.getElementById(id);
const DL_CACHE = 'soul-radio-downloads-v1';

async function cachedUrl(id){
  try{ const c = await caches.open(DL_CACHE); const m = await c.match(audioUrl(id,'standard')); if(m){ const b = await m.blob(); return URL.createObjectURL(b); } }catch(e){}
  return null;
}
async function setSource(id, offset){
  const q = settings.dataSaver ? 'saver' : settings.quality;
  let src = await cachedUrl(id);
  if(!src) src = audioUrl(id, q);
  player.src = src;
  if(offset) { const seek=()=>{ try{ player.currentTime = offset; }catch(e){} player.removeEventListener('loadedmetadata', seek); }; player.addEventListener('loadedmetadata', seek); }
}
function effectiveBlock(){ return BLOCKS[state.blockId] || BLOCKS.worship; }

async function playTrack(id, offset=0){
  state.currentId = id;
  const tr = TRACKS[id];
  await setSource(id, offset);
  try{ await player.play(); }catch(e){}
  // UI
  $('npTitle').textContent = tr.title;
  $('npArtist').textContent = tr.artist + ' · ' + effectiveBlock().name;
  const next = state.queue[(state.qi+1)%state.queue.length];
  $('npNext').textContent = next ? TRACKS[next].title : '—';
  $('btnFav').textContent = settings.favs.includes(id) ? '♥' : '♡';
  $('btnFav').classList.toggle('faved', settings.favs.includes(id));
  rotateVerse();
  pushRecent(id);
  renderLibraryBits();
  if('mediaSession' in navigator){
    navigator.mediaSession.metadata = new MediaMetadata({title:tr.title, artist:tr.artist+' — Soul Radio by Storytakeflow', album:effectiveBlock().name, artwork:[{src:'icons/icon-512.png', sizes:'512x512', type:'image/png'}]});
  }
}
function rotateVerse(){
  const b = effectiveBlock(); const v = VERSES[(b.verse + state.verseIdx) % VERSES.length]; state.verseIdx++;
  $('verseText').textContent = '“'+v.text+'”'; $('verseRef').textContent = v.ref;
}
function pushRecent(id){
  settings.recent = [id, ...settings.recent.filter(x=>x!==id)].slice(0,10); saveSettings();
}
async function playAd(){
  const enabled = ADS.filter(a=>admin.adEnabled[a.id]);
  if(!enabled.length || !admin.adsOn) return false;
  const ad = enabled[Math.floor(Math.random()*enabled.length)];
  state.playingAd = true; state.musicSinceAd = 0;
  $('npTitle').textContent = 'Tengaikoko'; $('npArtist').textContent = 'Advert break · ' + (admin.adType[ad.id]==='paid'?'Paid advert':'House advert');
  $('blockArt').src = 'assets/art/advert.png';
  player.src = adUrl(ad.id);
  try{ await player.play(); }catch(e){}
  return true;
}
function restoreBlockArt(){ $('blockArt').src = effectiveBlock().art; }

async function startLive(){
  const slot = currentSlot();
  state.mode='live'; state.blockId = slot.block; state.slotLabel = slot.label;
  const block = BLOCKS[slot.block];
  state.queue = [...block.playlist];
  document.body.dataset.block = slot.block;
  $('blockArt').src = block.art; $('blockBadge').textContent = block.badge;
  $('blockName').textContent = slot.label;
  $('blockTimes').textContent = fmtTime(slot.start)+' – '+fmtTime(slot.end)+' Detroit · '+harareTime(slot.start)+' – '+harareTime(slot.end)+' Harare';
  $('liveDot').classList.remove('hidden');
  // Join part-way through, like real radio
  const total = state.queue.reduce((s,id)=>s+TRACKS[id].dur,0);
  let pos = ((slot.now.mins - slot.start)*60 + slot.now.secs) % total; if(pos<0) pos+=total;
  let qi=0; while(pos >= TRACKS[state.queue[qi]].dur){ pos -= TRACKS[state.queue[qi]].dur; qi=(qi+1)%state.queue.length; }
  state.qi = qi; state.musicSinceAd = 0;
  await playTrack(state.queue[qi], Math.floor(pos));
  renderGuide();
}
async function startOnDemand(blockId, trackId){
  state.mode='ondemand'; state.blockId=blockId;
  const block = BLOCKS[blockId];
  state.queue=[...block.playlist];
  state.qi = Math.max(0, state.queue.indexOf(trackId));
  document.body.dataset.block = blockId;
  $('blockArt').src=block.art; $('blockBadge').textContent=block.badge; $('blockName').textContent=block.name;
  $('blockTimes').textContent='On demand · Library';
  $('liveDot').classList.add('hidden');
  state.musicSinceAd=0;
  await playTrack(trackId,0);
  switchView('live');
}
async function advance(){
  if(state.playingAd){ state.playingAd=false; restoreBlockArt(); state.qi=(state.qi+1)%state.queue.length; await playTrack(state.queue[state.qi],0); return; }
  if(admin.adsOn && !(isPremium() && admin.premiumFlags.adFree) && state.musicSinceAd >= admin.adFreq*60){
    if(await playAd()) return;
  }
  state.qi=(state.qi+1)%state.queue.length;
  await playTrack(state.queue[state.qi],0);
}
player.addEventListener('ended', advance);
player.addEventListener('timeupdate', ()=>{
  const now = performance.now();
  if(state.lastTick && !player.paused){
    const dt=(now-state.lastTick)/1000;
    if(!state.playingAd){
      state.musicSinceAd+=dt; stats.seconds+=dt;
      const mb = bitrate(settings.dataSaver?'saver':settings.quality)/8*dt/1e6;
      state.sessionDataMB+=mb; stats.dataMB+=mb;
      $('dataUsed').textContent = state.sessionDataMB.toFixed(2)+' MB';
      if(Math.floor(stats.seconds)%15===0) LS.set('stats', stats);
    }
  }
  state.lastTick=now;
  if(player.duration) $('progFill').style.width = (player.currentTime/player.duration*100)+'%';
});
player.addEventListener('play', ()=>{ $('btnPlay').textContent='⏸'; });
player.addEventListener('pause', ()=>{ $('btnPlay').textContent='▶'; state.lastTick=null; });

$('btnPlay').addEventListener('click', async ()=>{
  if(player.paused){ if(!state.currentId) await startLive(); else { try{ await player.play(); }catch(e){} } }
  else player.pause();
});
$('btnNext').addEventListener('click', ()=>{ if(state.currentId) advance(); });
$('btnPrev').addEventListener('click', async ()=>{ if(!state.queue.length) return; state.qi=(state.qi-1+state.queue.length)%state.queue.length; state.playingAd=false; restoreBlockArt(); await playTrack(state.queue[state.qi],0); });
$('btnFav').addEventListener('click', ()=>{
  const id=state.currentId; if(!id) return;
  settings.favs = settings.favs.includes(id) ? settings.favs.filter(x=>x!==id) : [...settings.favs, id];
  saveSettings(); $('btnFav').textContent = settings.favs.includes(id)?'♥':'♡'; $('btnFav').classList.toggle('faved', settings.favs.includes(id)); renderLibraryBits();
});
$('btnDownloadNp').addEventListener('click', ()=>{ if(state.currentId) downloadTrack(state.currentId); });

/* Quality */
function applyQualityUI(){
  document.querySelectorAll('#qualitySeg button').forEach(b=>{
    const q=b.dataset.q; const locked = q==='high' && admin.premiumFlags.highQuality && !isPremium();
    b.classList.toggle('on', (settings.dataSaver?'saver':settings.quality)===q);
    b.classList.toggle('locked', locked); b.textContent = q[0].toUpperCase()+q.slice(1) + (locked?' 🔒':'');
  });
  $('rateHint').textContent = (settings.quality==='high' && !settings.dataSaver) ? 'High stream ≈ 128 kbps (Premium)' : 'Low-data stream ≈ 48 kbps — about 22 MB per hour';
  $('setQuality').value = settings.quality; $('setDataSaver').checked = settings.dataSaver;
}
document.querySelectorAll('#qualitySeg button').forEach(b=>b.addEventListener('click', ()=>{
  const q=b.dataset.q;
  if(q==='high' && admin.premiumFlags.highQuality && !isPremium()){ alert('High quality is a Premium feature. Switch on Preview Premium in the More tab to try it.'); return; }
  settings.quality=q; if(q!=='high') settings.dataSaver = (q==='saver') ? settings.dataSaver : settings.dataSaver;
  saveSettings(); applyQualityUI();
  if(state.currentId && !player.paused){ const t=player.currentTime; playTrack(state.currentId, Math.floor(t)); }
}));
$('setQuality').addEventListener('change', e=>{ settings.quality=e.target.value; saveSettings(); applyQualityUI(); });
$('setDataSaver').addEventListener('change', e=>{ settings.dataSaver=e.target.checked; saveSettings(); applyQualityUI(); if(state.currentId && !player.paused) playTrack(state.currentId, Math.floor(player.currentTime)); });

/* ---------- Offline downloads (in-app only, Cache Storage) ---------- */
async function downloadTrack(id){
  if(admin.premiumFlags.downloads && !isPremium()){ alert('Offline downloads are a Premium feature. Switch on Preview Premium in the More tab to try it.'); return; }
  const c = await caches.open(DL_CACHE);
  if(await c.match(audioUrl(id,'standard'))){ alert('Already downloaded in the app.'); return; }
  const res = await fetch(audioUrl(id,'standard'));
  if(res.ok){ await c.put(audioUrl(id,'standard'), res); alert('Downloaded inside the app: '+TRACKS[id].title); }
  renderDownloads();
}
async function downloadedIds(){
  try{ const c=await caches.open(DL_CACHE); const keys=await c.keys(); return keys.map(r=>{ const p=new URL(r.url).pathname; return p.split('/').pop().replace('.m4a',''); }); }catch(e){ return []; }
}
async function renderDownloads(){
  const ids = await downloadedIds();
  const el=$('dlList');
  el.innerHTML = ids.length ? '' : '<p class="muted">No downloads yet. Tap ⬇ on any song to keep it in the app for offline listening.</p>';
  ids.forEach(id=>{ if(TRACKS[id]) el.appendChild(trackRow(id, {dl:true})); });
  if(navigator.storage && navigator.storage.estimate){ const est=await navigator.storage.estimate(); $('storageLine').textContent='Downloads live inside the app and play offline here — they are not saved as files on your phone. App storage used: '+((est.usage||0)/1e6).toFixed(1)+' MB.'; }
}
$('btnClearDl').addEventListener('click', async ()=>{ await caches.delete(DL_CACHE); renderDownloads(); });

/* ---------- Library rendering ---------- */
function trackRow(id, opts={}){
  const tr=TRACKS[id]; const row=document.createElement('div'); row.className='track-row';
  const fav=settings.favs.includes(id);
  row.innerHTML = `<button class="icon-btn ${state.currentId===id?'playing':''}" data-act="play">▶</button>
    <div class="t-main"><div class="t-title">${tr.title}</div><div class="t-artist">${tr.artist}</div></div>
    <span class="t-dur">${fmtDur(tr.dur)}</span>
    <button class="icon-btn ${fav?'faved':''}" data-act="fav">${fav?'♥':'♡'}</button>
    ${opts.dl?'<button class="icon-btn" data-act="del">🗑</button>':'<button class="icon-btn" data-act="dl">⬇</button>'}`;
  row.querySelector('[data-act=play]').addEventListener('click', ()=>startOnDemand(blockOfTrack(id), id));
  row.querySelector('[data-act=fav]').addEventListener('click', ()=>{ settings.favs = fav? settings.favs.filter(x=>x!==id):[...settings.favs,id]; saveSettings(); renderLibraryBits(); });
  const dlBtn=row.querySelector('[data-act=dl]'); if(dlBtn) dlBtn.addEventListener('click', ()=>downloadTrack(id));
  const delBtn=row.querySelector('[data-act=del]'); if(delBtn) delBtn.addEventListener('click', async ()=>{ const c=await caches.open(DL_CACHE); await c.delete(audioUrl(id,'standard')); renderDownloads(); });
  return row;
}
function blockOfTrack(id){ for(const [bid,b] of Object.entries(BLOCKS)) if(b.playlist.includes(id)) return bid; return 'instrumentals'; }
function renderLibraryBits(){
  const bl=$('blockList'); bl.innerHTML='';
  Object.entries(BLOCKS).forEach(([bid,b])=>{
    const card=document.createElement('div'); card.className='block-card';
    card.innerHTML=`<img src="${b.art}" alt=""><div class="t-main"><div class="bc-name">${b.name}</div><div class="bc-sub">${b.playlist.length} track${b.playlist.length>1?'s':''} · tap a song below or play the block</div></div><button class="icon-btn">▶</button>`;
    card.querySelector('button').addEventListener('click', ()=>startOnDemand(bid, b.playlist[0]));
    bl.appendChild(card);
    const list=document.createElement('div'); list.className='track-list';
    [...new Set(b.playlist)].forEach(id=>list.appendChild(trackRow(id)));
    bl.appendChild(list);
  });
  const fl=$('favList'); fl.innerHTML = settings.favs.length?'':'<p class="muted">No favourites yet. Tap ♡ on any song.</p>';
  settings.favs.forEach(id=>{ if(TRACKS[id]) fl.appendChild(trackRow(id)); });
  const rl=$('recentList'); rl.innerHTML = settings.recent.length?'':'<p class="muted">Nothing played yet on this device.</p>';
  settings.recent.forEach(id=>{ if(TRACKS[id]) rl.appendChild(trackRow(id)); });
  renderDownloads();
}

/* ---------- Guide ---------- */
function guideRow(s, isNow){
  const row=document.createElement('div'); row.className='guide-row'+(isNow?' now':'');
  row.innerHTML=`<span class="g-name">${s.label}</span><span class="g-times">${fmtTime(s.start)}–${fmtTime(s.end)} Detroit<br>${harareTime(s.start)}–${harareTime(s.end)} Harare</span>`;
  return row;
}
function renderGuide(){
  const now=currentSlot();
  const tg=$('todayGuide'); tg.innerHTML='';
  todaysSlots().forEach(s=>tg.appendChild(guideRow(s, s.label===now.label)));
  const fg=$('fullGuide'); fg.innerHTML='';
  const all=[...SCHEDULE].sort((a,b)=>a.start-b.start);
  all.forEach(s=>{
    const days=s.days.length===7?'Daily':s.days.map(d=>['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d]).join('/');
    const row=guideRow(s, s.label===now.label);
    row.querySelector('.g-name').textContent = s.label+' ('+days+(s.decemberOnly?', December':'')+')';
    fg.appendChild(row);
  });
  const fb=document.createElement('p'); fb.className='muted'; fb.textContent='Outside these hours, Soul Radio plays Kariba Piano instrumentals around the clock.';
  fg.appendChild(fb);
}

/* ---------- Views / tabs ---------- */
function switchView(v){
  document.querySelectorAll('.view').forEach(s=>s.classList.toggle('active', s.id==='view-'+v));
  document.querySelectorAll('.tabbar button').forEach(b=>b.classList.toggle('on', b.dataset.view===v));
  window.scrollTo({top:0});
}
document.querySelectorAll('.tabbar button').forEach(b=>b.addEventListener('click', ()=>switchView(b.dataset.view)));

/* ---------- Settings & premium ---------- */
$('premiumToggle').checked = settings.premiumPreview;
$('premiumToggle').addEventListener('change', e=>{ settings.premiumPreview=e.target.checked; saveSettings(); $('premiumBadge').classList.toggle('hidden', !isPremium()); applyQualityUI(); });
$('setAutoplay').checked = settings.autoplay;
$('setAutoplay').addEventListener('change', e=>{ settings.autoplay=e.target.checked; saveSettings(); });
$('setNotify').checked = settings.notify;
$('setNotify').addEventListener('change', async e=>{
  settings.notify=e.target.checked;
  if(settings.notify && 'Notification' in window && Notification.permission==='default'){ await Notification.requestPermission(); }
  saveSettings();
});
$('setSleep').addEventListener('change', e=>{
  if(state.sleepTimer) clearTimeout(state.sleepTimer);
  const mins=parseInt(e.target.value,10);
  if(mins>0) state.sleepTimer=setTimeout(()=>player.pause(), mins*60000);
});
$('setLang').value = settings.lang;
$('setLang').addEventListener('change', e=>{ settings.lang=e.target.value; saveSettings(); applyLang(settings.lang); });

/* WhatsApp links */
const stationUrl='https://martindhanda-cmyk.github.io/soul-radio/';
$('waRequest').href='https://wa.me/17712222695?text='+encodeURIComponent('Hello Soul Radio! I would like to request a song / make a dedication: ');
$('waShare').href='https://wa.me/?text='+encodeURIComponent('Listen to Soul Radio by Storytakeflow — worship, kids songs and Kariba Piano, low data, free: '+stationUrl);

/* Advertise form */
$('adForm').addEventListener('submit', e=>{
  e.preventDefault();
  const fd=new FormData(e.target);
  const items=LS.get('adInquiries',[]); items.push({biz:fd.get('biz'),contact:fd.get('contact'),block:fd.get('block'),msg:fd.get('msg'),at:new Date().toISOString()});
  LS.set('adInquiries',items);
  const body=encodeURIComponent(`Business: ${fd.get('biz')}\nContact: ${fd.get('contact')}\nBlock: ${fd.get('block')}\nMessage: ${fd.get('msg')}`);
  $('adMailto').href='mailto:mushandi-cxo@muse.ai?subject='+encodeURIComponent('Soul Radio advertising enquiry — '+fd.get('biz'))+'&body='+body;
  $('adSaved').classList.remove('hidden');
});
$('adMailto').addEventListener('click', e=>{ if($('adMailto').getAttribute('href')==='#'){ e.preventDefault(); alert('Fill in the form first, then this button carries it into an email.'); } });

/* ---------- Admin ---------- */
let adminUnlocked=false;
$('btnAdminLogin').addEventListener('click', ()=>{
  if($('adminPass').value === admin.pass){ adminUnlocked=true; $('adminGate').classList.add('hidden'); $('adminPanel').classList.remove('hidden'); buildAdmin(); }
  else alert('Wrong passcode.');
});
$('btnAdminLock').addEventListener('click', ()=>{ adminUnlocked=false; $('adminPanel').classList.add('hidden'); $('adminGate').classList.remove('hidden'); $('adminPass').value=''; applyAdminToApp(); });
function buildAdmin(){
  const lc=$('liveControls'); lc.innerHTML='';
  [['tiktok','TikTok'],['youtube','YouTube'],['facebook','Facebook']].forEach(([k,label])=>{
    const L=admin.live[k];
    const wrap=document.createElement('div');
    wrap.innerHTML=`<label class="switch-row"><span>${label} — go live</span><span class="switch"><input type="checkbox" data-live-on="${k}" ${L.on?'checked':''}><span class="track"></span></span></label>
      <div class="field"><label>${label} stream URL (RTMP)</label><input data-live-url="${k}" value="${L.url||''}" placeholder="rtmp://..."></div>
      <div class="field"><label>${label} stream key (stored on this device only)</label><input type="password" data-live-key="${k}" value="${L.key||''}"></div>`;
    lc.appendChild(wrap);
  });
  $('admStreamTitle').value=admin.streamTitle||'';
  $('admAdsOn').checked=admin.adsOn; $('admAdFreq').value=String(admin.adFreq);
  const al=$('admAdList'); al.innerHTML='';
  ADS.forEach(a=>{
    const row=document.createElement('div'); row.className='adm-ad-row';
    row.innerHTML=`<span class="switch"><input type="checkbox" data-ad-on="${a.id}" ${admin.adEnabled[a.id]?'checked':''}><span class="track"></span></span><span class="a-name">${a.name}</span>
      <select data-ad-type="${a.id}"><option value="house" ${admin.adType[a.id]==='house'?'selected':''}>House ad</option><option value="paid" ${admin.adType[a.id]==='paid'?'selected':''}>Paid ad</option></select>`;
    al.appendChild(row);
  });
  $('admAnnounce').value=admin.announcement||''; $('admMaint').checked=admin.maintenance;
  const pf=$('admPremiumFlags'); pf.innerHTML='';
  [['enabled','Premium tier enabled'],['adFree','Premium = ad-free'],['downloads','Premium = offline downloads'],['highQuality','Premium = high quality'],['earlyAccess','Premium = early access to new albums']].forEach(([k,label])=>{
    const row=document.createElement('label'); row.className='switch-row';
    row.innerHTML=`<span>${label}</span><span class="switch"><input type="checkbox" data-pf="${k}" ${admin.premiumFlags[k]?'checked':''}><span class="track"></span></span>`;
    pf.appendChild(row);
  });
  const as=$('admSchedule'); as.innerHTML='';
  [...SCHEDULE].sort((a,b)=>a.start-b.start).forEach(s=>as.appendChild(guideRow(s,false)));
  $('admStats').textContent=`Sessions on this device: ${stats.sessions} · Listening time: ${(stats.seconds/60).toFixed(1)} min · Estimated data: ${stats.dataMB.toFixed(1)} MB · Ad enquiries saved: ${LS.get('adInquiries',[]).length}. (MVP stats are per-device; a real analytics backend comes with the streaming server step.)`;
}
$('btnAdminSave').addEventListener('click', ()=>{
  document.querySelectorAll('[data-live-on]').forEach(el=>admin.live[el.dataset.liveOn].on=el.checked);
  document.querySelectorAll('[data-live-url]').forEach(el=>admin.live[el.dataset.liveUrl].url=el.value);
  document.querySelectorAll('[data-live-key]').forEach(el=>admin.live[el.dataset.liveKey].key=el.value);
  admin.streamTitle=$('admStreamTitle').value;
  admin.adsOn=$('admAdsOn').checked; admin.adFreq=parseInt($('admAdFreq').value,10);
  document.querySelectorAll('[data-ad-on]').forEach(el=>admin.adEnabled[el.dataset.adOn]=el.checked);
  document.querySelectorAll('[data-ad-type]').forEach(el=>admin.adType[el.dataset.adType]=el.value);
  admin.announcement=$('admAnnounce').value.trim(); admin.maintenance=$('admMaint').checked;
  document.querySelectorAll('[data-pf]').forEach(el=>admin.premiumFlags[el.dataset.pf]=el.checked);
  const np=$('admNewPass').value.trim(); if(np) admin.pass=np;
  saveAdmin(); applyAdminToApp();
  $('admSaved').classList.remove('hidden'); setTimeout(()=>$('admSaved').classList.add('hidden'),2000);
});
function applyAdminToApp(){
  $('announce').classList.toggle('hidden', !admin.announcement);
  if(admin.announcement) $('announce').textContent='📣 '+admin.announcement;
  $('maintenance').classList.toggle('hidden', !(admin.maintenance && !adminUnlocked));
  $('premiumBadge').classList.toggle('hidden', !isPremium());
  applyQualityUI();
}

/* ---------- Schedule watcher: block changes + reminders ---------- */
let lastBlock = currentSlot().block+currentSlot().label;
setInterval(async ()=>{
  const slot=currentSlot(); const key=slot.block+slot.label;
  if(key!==lastBlock){
    const was=lastBlock; lastBlock=key;
    if(settings.notify && 'Notification' in window && Notification.permission==='granted'){ try{ new Notification('Soul Radio', {body:'Now on: '+slot.label, icon:'icons/icon-192.png'}); }catch(e){} }
    if(state.mode==='live' && settings.autoplay && !player.paused){ await startLive(); }
    renderGuide();
  }
}, 30000);

/* ---------- Init ---------- */
applyLang(settings.lang);
applyAdminToApp();
renderLibraryBits();
renderGuide();
(function primeLive(){ const slot=currentSlot(); const b=BLOCKS[slot.block];
  document.body.dataset.block=slot.block; $('blockArt').src=b.art; $('blockBadge').textContent=b.badge;
  $('blockName').textContent=slot.label; $('blockTimes').textContent=fmtTime(slot.start)+' – '+fmtTime(slot.end)+' Detroit · '+harareTime(slot.start)+' – '+harareTime(slot.end)+' Harare';
  const v=VERSES[b.verse]; $('verseText').textContent='“'+v.text+'”'; $('verseRef').textContent=v.ref;
})();
if('serviceWorker' in navigator){ navigator.serviceWorker.register('sw.js').catch(()=>{}); }
if('mediaSession' in navigator){
  navigator.mediaSession.setActionHandler('play', ()=>player.play());
  navigator.mediaSession.setActionHandler('pause', ()=>player.pause());
  navigator.mediaSession.setActionHandler('nexttrack', ()=>advance());
  navigator.mediaSession.setActionHandler('previoustrack', ()=>$('btnPrev').click());
}
