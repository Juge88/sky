const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
/* Short plain-language descriptions shown under the target. Distances are rounded, commonly cited values. */
const BL={
 iss:'A football-field-sized laboratory about 260 miles up, circling Earth every 90 minutes at about 17,500 mph. People have lived aboard without a break since November 2000. You can only see it when sunlight catches it against a dark sky.',
 moon:'Our nearest neighbor, about 239,000 miles away. The same side always faces us. Even binoculars show craters, mountains, and the dark “seas” of ancient lava.',
 mercury:'The smallest planet and the closest to the Sun, so it never strays far from twilight. Look for it low near the horizon just after sunset or just before sunrise.',
 venus:'The brightest planet, wrapped in thick clouds that reflect sunlight. It’s nearly the same size as Earth, but its surface is hot enough to melt lead.',
 mars:'The Red Planet, about half the width of Earth. The color comes from rusty dust. It looks its brightest about every two years, when Earth passes close by it.',
 jupiter:'The largest planet, about 11 times wider than Earth. Binoculars show up to four of its moons as tiny stars lined up beside it.',
 saturn:'The ringed planet, about 9 times wider than Earth. A small telescope at about 25× shows the rings, and often its biggest moon, Titan.',
 Sirius:'The brightest star in the night sky, only 8.6 light-years away in Canis Major, the Big Dog. When it’s low, it often flashes colors as its light passes through the air.',
 Vega:'A bright blue-white star 25 light-years away in Lyra, the harp. It’s one corner of the Summer Triangle, and it will be the North Star in about 12,000 years.',
 Arcturus:'An orange giant star 37 light-years away, the brightest star in the northern half of the sky. Follow the curve of the Big Dipper’s handle to find it: “arc to Arcturus.”',
 Capella:'A bright yellow star about 43 light-years away in Auriga. It’s really two giant stars orbiting close together.',
 Rigel:'A blue supergiant at Orion’s foot, roughly 860 light-years away and many thousands of times brighter than the Sun.',
 Betelgeuse:'Orion’s red shoulder, a supergiant roughly 550 light-years away. It’s near the end of its life and will one day explode as a supernova.',
 Aldebaran:'The orange eye of Taurus the bull, about 65 light-years away. It looks like part of the V-shaped Hyades cluster, but it sits less than half as far away.',
 Altair:'A white star 17 light-years away in Aquila, the eagle, and one corner of the Summer Triangle. It spins so fast that it bulges at its middle.',
 Deneb:'The tail of Cygnus, the swan, and a corner of the Summer Triangle. It’s very far away, perhaps 2,600 light-years, which makes it one of the most powerful stars you can see by eye.',
 Polaris:'The North Star. It sits almost exactly above Earth’s north pole, so it barely moves while the whole sky turns around it. Its height above your horizon equals your latitude.',
 Antares:'The red heart of Scorpius, a supergiant about 550 light-years away. Its name means “rival of Mars” because of its color.',
 Spica:'A blue-white star about 250 light-years away in Virgo. It’s really two hot stars whirling around each other every four days.',
 Regulus:'The heart of Leo, the lion, about 79 light-years away. It sits almost exactly on the path the Sun, Moon, and planets travel across the sky.',
 Procyon:'The Little Dog’s star, just 11 light-years away. With Sirius and Betelgeuse it makes the Winter Triangle.',
 Pollux:'The brighter of the Gemini twins, an orange giant 34 light-years away with a planet known to orbit it.',
 Castor:'The other Gemini twin, about 51 light-years away. A telescope splits it in two, and all told it’s a family of six stars.',
 Fomalhaut:'A lonely bright star low in the south on autumn evenings, 25 light-years away and circled by a ring of dust.',
 Mizar:'The bend in the Big Dipper’s handle. Sharp eyes can see a fainter partner, Alcor, right beside it.',
 Alcor:'The faint partner beside Mizar in the Big Dipper’s handle. Seeing both was an old test of good eyesight.',
 Albireo:'The swan’s head in Cygnus. A small telescope shows two stars, one gold and one blue, one of the prettiest sights in the sky.',
 Dubhe:'One of the two “pointer” stars at the end of the Big Dipper’s bowl. Follow them upward to find Polaris.',
 Merak:'One of the two “pointer” stars at the end of the Big Dipper’s bowl. Follow them upward to find Polaris.',
 Alnitak:'One of the three stars of Orion’s Belt.',Alnilam:'The middle star of Orion’s Belt.',Mintaka:'One of the three stars of Orion’s Belt.',
 Algol:'The “Demon Star” in Perseus. Every 2.9 days it dims for a few hours when a dimmer partner star passes in front of it.',
 'Summer Triangle':'Three bright stars, Vega, Deneb, and Altair, that make a big triangle overhead on summer evenings. Not an official constellation, just a handy signpost.',
 'Orion’s Belt':'Three bright stars in a short straight line across Orion’s middle. They point down to Sirius and up to Aldebaran.',
 C_UMa:'Seven bright stars shaped like a ladle, part of Ursa Major, the Great Bear. The two stars at the end of the bowl point straight to Polaris.',
 C_UMi:'A smaller, fainter ladle. Polaris, the North Star, is the tip of its handle.',
 C_Ori:'Orion the hunter, easy to spot by the three stars of his belt. Below the belt hangs his sword, with the Orion Nebula in it.',
 C_Cas:'A bright W or M shape on the other side of Polaris from the Big Dipper, named for a boastful queen in Greek myth.',
 C_Cyg:'Cygnus the swan, also called the Northern Cross, flying along the Milky Way.',
 C_Lyr:'Lyra, the harp. Small, but home to Vega, one of the brightest stars in the sky.',
 C_Aql:'Aquila, the eagle, holding Altair, one corner of the Summer Triangle.',
 C_Sco:'Scorpius, one of the few constellations that looks like its name: a curving scorpion with red Antares at its heart. Low in the south on summer evenings.',
 C_Leo:'Leo, the lion. Look for a backward question mark that marks his head and mane, with Regulus at the bottom.',
 C_Tau:'Taurus, the bull, with orange Aldebaran for an eye and the Pleiades riding on its shoulder.',
 C_Gem:'Gemini, the twins, marked by two bright stars side by side, Castor and Pollux.',
 C_CMa:'Canis Major, the Big Dog, home to Sirius, the brightest star in the night sky.',
 C_Peg:'Pegasus, the winged horse. Look for the Great Square, four stars that make a big box.',
 C_And:'Andromeda, the princess. Home of the Andromeda Galaxy, the farthest thing most people can see by eye.',
 C_Per:'Perseus, the hero. The Perseid meteor shower each August seems to come from this part of the sky.',
 C_Sgr:'Sagittarius, whose brightest stars make the shape of a teapot. The center of our galaxy lies in this direction.',
 C_Boo:'Boötes, the herdsman, a kite shape with bright orange Arcturus at its tail.',
 C_Cru:'The Southern Cross, the smallest constellation. It never rises from most of the United States.',
 M31:'The Andromeda Galaxy, a spiral of hundreds of billions of stars about 2.5 million light-years away. The light reaching your eye left it before modern humans walked the Earth.',
 M42:'A glowing cloud of gas about 1,300 light-years away where new stars are being born. Even binoculars show its fuzzy glow in Orion’s sword.',
 M45:'The Seven Sisters, a young cluster of hot blue stars about 440 light-years away. Most people see six stars by eye; binoculars show dozens.',
 M44:'The Beehive, a swarm of stars about 600 light-years away in Cancer. Binoculars show it best.',
 M13:'The Great Hercules Cluster, a ball of several hundred thousand old stars about 22,000 light-years away.',
 M57:'The Ring Nebula, a shell of gas thrown off by a dying star. In a telescope it looks like a tiny smoke ring.',
 M27:'The Dumbbell Nebula, the glowing gas of a dying star, often compared to an apple core.',
 M1:'The Crab Nebula, the wreckage of an exploded star. Astronomers in China recorded the blast in the year 1054.',
 M81:'Bode’s Galaxy, a bright spiral galaxy about 12 million light-years away, near the Big Dipper.',
 M8:'The Lagoon Nebula, a large glowing cloud of gas in Sagittarius, toward the center of our galaxy.',
 M51:'The Whirlpool Galaxy, a spiral being tugged by a smaller companion galaxy, roughly 30 million light-years away.'
};
const BL_TYPE={galaxy:'A galaxy, a separate island of billions of stars far beyond our own Milky Way. In a telescope it shows as a faint smudge of light.',
 gc:'A globular cluster, a tight ball of hundreds of thousands of very old stars.',
 oc:'An open cluster, a loose family of young stars born together. Binoculars or a low-power telescope show it best.',
 pn:'A planetary nebula, the glowing shell of gas a dying star blows off. It has nothing to do with planets; early astronomers named it for its round look.',
 neb:'A glowing cloud of gas and dust inside our own galaxy.',
 snr:'The leftover cloud from a star that exploded.'};
function about(tg){
  if(!tg)return '';
  if(tg.kind==='iss')return BL.iss;
  if(tg.kind==='body')return BL[tg.id]||'';
  if(tg.kind==='sat')return satAbout(tg);
  if(tg.kind==='free')return tg.manual?'You’re steering the arm by hand. The light ring follows along, and the arm holds this spot while the stars slowly drift past.':'An open patch of sky. The arm points here and holds still while the stars slowly drift past.';
  if(tg.conId)return BL['C_'+tg.conId]||'One of the 88 official constellations that divide up the sky.';
  const ref=tg.ref;if(ref&&BL[ref])return BL[ref];
  if(ref&&DSO_BY[ref]){const t=DSO_BY[ref][2];return BL_TYPE[/^(s|e|i|s0|sd)$/.test(t)?'galaxy':t==='gc'?'gc':t==='oc'?'oc':t==='pn'?'pn':t==='snr'?'snr':'neb']}
  if(ref&&STAR_BY[ref]){const s=STAR_BY[ref],c=CON_BY[s[5]],m=s[2];
    const b=m<1?'one of the brightest stars in the sky':m<2?'bright enough to see even from town':m<3.5?'easy to see from a dark yard':'faint, best seen from a dark spot';
    return `A star in ${c?c.n:'the night sky'}, ${b}.`}
  return '';
}
/* ---------- satellites overhead (list loaded from the internet, saved on the phone, math done here) ---------- */
const SAT_URL='https://celestrak.org/NORAD/elements/gp.php?GROUP=visual&FORMAT=json';
let SAT={list:[],t:0,err:'',loading:false},SATV={k:0,rows:[]},satLastSend=0,satWait=null;
const SAT_BL=[
 [/HST/,'Hubble Space Telescope','The Hubble Space Telescope has been taking pictures of deep space since 1990.'],
 [/CSS|TIANGONG|TIANHE|WENTIAN|MENGTIAN/,'Chinese space station','China’s Tiangong space station. A crew lives aboard, and it’s often bright enough to see.'],
 [/ISS|ZARYA|NAUKA|POISK/,'Space station piece','Part of the International Space Station, or a spacecraft docked to it.'],
 [/^SL-16.*R\/B/,'Rocket stage','The empty upper stage of a Zenit rocket, about as long as a school bus. It’s one of the biggest pieces of junk in orbit.'],
 [/^SL-8.*R\/B/,'Rocket stage','The empty upper stage of a Kosmos rocket, a small Soviet and Russian launcher.'],
 [/^SL-3 .*R\/B/,'Rocket stage','The empty upper stage of a Soviet Vostok rocket, the family that carried the first person into space.'],
 [/^SL-4.*R\/B/,'Rocket stage','The empty upper stage of a Soyuz rocket.'],
 [/^SL-.*R\/B/,'Rocket stage','The empty upper stage of a Soviet or Russian rocket.'],
 [/^CZ-.*R\/B/,'Rocket stage','The empty upper stage of a Chinese Long March rocket.'],
 [/^H-2A.*R\/B/,'Rocket stage','The empty upper stage of a Japanese H-2A rocket.'],
 [/^ARIANE.*R\/B/,'Rocket stage','The empty upper stage of a European Ariane rocket.'],
 [/^(DELTA|ATLAS|TITAN|THOR|SCOUT|FALCON).*(R\/B|CENTAUR|AGENA)|^ATLAS CENTAUR/,'Rocket stage','The empty upper stage of an American rocket.'],
 [/R\/B/,'Rocket stage','An empty rocket stage left in orbit after its launch.'],
 [/DEB/,'Debris','A piece of space junk. Tiny, but tracked.'],
 [/ENVISAT/,'Earth-watching satellite','One of the largest Earth-watching satellites ever flown, about the size of a bus. Europe lost contact with it in 2012.'],
 [/AJISAI|EGS/,'Mirror ball','A Japanese satellite covered in mirrors, like a disco ball. It flashes as it spins.'],
 [/SEASAT/,'Ocean satellite','NASA’s first satellite built to study the oceans. It worked for about 100 days in 1978 and has been coasting ever since.'],
 [/TERRA|AQUA|AURA|LANDSAT|SENTINEL|NOAA|GOES|METOP|METEOR|RESURS|OKEAN|ALOS|ERS-|SAOCOM/,'Earth-watching satellite','A satellite that watches Earth’s weather, oceans or land from above.'],
 [/COSMOS|KOSMOS/,'Russian satellite','A Soviet or Russian satellite. The name Cosmos has been used for more than 2,500 of them, many military.'],
 [/STARLINK/,'Internet satellite','One of thousands of SpaceX satellites that beam internet to the ground.']];
function satTitle(n){return n.replace(/\s+/g,' ').trim().split(' ').map(w=>w.length<=3||/\d/.test(w)?w:w[0]+w.slice(1).toLowerCase()).join(' ')}
function satInfo(name){for(const [re,kind,txt] of SAT_BL)if(re.test(name))return {kind,txt};return {kind:'Satellite',txt:'A satellite circling Earth. You can see it only when the ground is dark but sunlight still hits it, so it looks like a slow star crossing the sky.'}}
function satAbout(tg){return satInfo(tg.raw||tg.name).txt}
/* live numbers for a satellite: worked out from its orbit, so they are right for this one, not a typical one */
const commas=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,',');
function satFacts(tg){
  const st=satState(tg.e,simNow(),S.lat,S.lon),mph=Math.sqrt(398600.4418/(6371+st.alt))*2236.936;
  return [commas(Math.round(st.alt*0.621371/10)*10)+' miles above Earth',commas(Math.round(mph/100)*100)+' mph','once around every '+Math.round(1440/tg.e.n)+' minutes',tg.yr?'launched in '+tg.yr:''].filter(Boolean);
}
function satTarget(id){
  const s=SAT.list.find(x=>x.id===id);if(!s)return null;
  const i=satInfo(s.name);return {kind:'sat',id:s.id,e:s.e,raw:s.name,name:satTitle(s.name),yr:s.y||0,sub:i.kind}
}
/* the station's orbit: the pointer sends it when connected; otherwise the app gets it itself and keeps a copy */
let PTRVER=0,PTROTA=0,PTROTAERR='',MEM=0,ISSERR=false,OTAPCT=0,FWL=null;
{const c=store.get('sp_iss');if(c&&c.n)ISSEL=c}      // use the saved orbit from the very first picture
async function loadIss(){
  const c=store.get('sp_iss');if(!ISSEL&&c&&c.n){ISSEL=c;cacheBust()}
  if(DEV)return;if(c&&Date.now()-(c.got||0)<6*3600e3)return;
  ISSERR=false;
  try{const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),9000),r=await fetch('https://celestrak.org/NORAD/elements/gp.php?CATNR=25544&FORMAT=json',{signal:ctl.signal});clearTimeout(tm);
    const o=(await r.json())[0];const ep=Date.parse(/Z$/.test(o.EPOCH)?o.EPOCH:o.EPOCH+'Z');if(!isFinite(ep))return;
    const e={ok:true,epoch:ep,n:+o.MEAN_MOTION,ecc:+o.ECCENTRICITY,inc:+o.INCLINATION,raan:+o.RA_OF_ASC_NODE,argp:+o.ARG_OF_PERICENTER,ma:+o.MEAN_ANOMALY,got:Date.now()};
    store.set('sp_iss',e);if(!DEV){ISSEL=e;cacheBust();refresh(true)}}catch(e){if(!ISSEL){ISSERR=true;refresh(true)}}
}
async function loadSats(force){
  const c=store.get('sp_sats');
  if(c&&Array.isArray(c.list)&&c.list.length){SAT.list=c.list;SAT.t=c.t}
  const age=Date.now()-SAT.t;if(!force&&SAT.list.length&&age<12*3600e3)return;
  if(SAT.loading)return;SAT.loading=true;SAT.err='';if(TAB==='night')renderSats(true);
  try{
    const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),9000),r=await fetch(SAT_URL,{signal:ctl.signal});clearTimeout(tm);
    if(!r.ok)throw 0;const j=await r.json();if(!Array.isArray(j)||!j.length)throw 0;
    const L=[];for(const o of j){
      const ep=Date.parse(/Z$/.test(o.EPOCH)?o.EPOCH:o.EPOCH+'Z');if(!isFinite(ep)||o.MEAN_MOTION<1||o.MEAN_MOTION>17)continue;
      if(/^ISS \(ZARYA\)/.test(o.OBJECT_NAME))continue;     // the station has its own, better-tracked page
      L.push({id:String(o.NORAD_CAT_ID),name:o.OBJECT_NAME,y:parseInt(String(o.OBJECT_ID||'').slice(0,4))||0,e:{epoch:ep,n:+o.MEAN_MOTION,ecc:+o.ECCENTRICITY,inc:+o.INCLINATION,raan:+o.RA_OF_ASC_NODE,argp:+o.ARG_OF_PERICENTER,ma:+o.MEAN_ANOMALY}})}
    if(L.length){SAT.list=L;SAT.t=Date.now();store.set('sp_sats',{list:L,t:SAT.t})}
  }catch(e){SAT.err=SAT.list.length?'Couldn’t refresh the list. Showing the one saved on your phone.':'Couldn’t reach the satellite list. It needs the internet. Tap Load when your phone is online; it’s saved for later.'}
  SAT.loading=false;SATV.k=0;if(TAB==='night')renderSats(true);
}
function satRows(){
  const t=simNow(),k=Math.floor(t/4000);if(SATV.k===k&&SATV.lat===S.lat)return SATV.rows;
  const dark=bodyHz('sun',t,S.lat,S.lon).alt<-6,rows=[];
  for(const s of SAT.list){const st=satState(s.e,t,S.lat,S.lon);if(st.el<8||st.alt<150||st.alt>2500)continue;
    const lit=issSunlit(t,st);rows.push({s,az:st.az,el:st.el,vis:dark&&lit,lit,alt:st.alt})}
  rows.sort((a,b)=>(b.vis-a.vis)||(b.el-a.el));SATV={k,lat:S.lat,rows};return rows;
}
function renderSats(){
  const el=$('#sats');if(!el)return;
  const ageD=SAT.t?(Date.now()-SAT.t)/864e5:0,old=SAT.list.length&&ageD>8;
  let h=`<div class="sathead"><div><h2>Satellites overhead</h2><div class="small">Tap one and the arm follows it across the sky.</div></div><button class="sm" id="satRefresh" ${SAT.loading?'disabled':''}>${SAT.loading?'Loading…':SAT.list.length?'Refresh':'Load'}</button></div>`;
  if(!SAT.list.length){h+=`<p class="small" style="margin:12px 0 0">${SAT.err||(SAT.loading?'Getting the list of bright satellites…':'Tap Load to get the list of bright satellites. It needs the internet once, then it’s saved.')}</p>`}
  else{
    const rows=satRows().slice(0,6);
    h+=rows.length?rows.map(r=>`<button class="satrow${TG.kind==='sat'&&TG.id===r.s.id?' on':''}" data-sat="${r.s.id}"><div class="grow"><b>${satTitle(r.s.name)}</b><span>${Math.round(r.el)}° up, ${dir8(r.az).toLowerCase()} · ${satInfo(r.s.name).kind}</span>${r.vis?`<span class="rate">${starsHTML(rate({cls:'sat',alt:r.el,t:simNow()}))}</span>`:''}</div><span class="tag ${r.vis?'ok':''}">${r.vis?'Visible now':r.lit?'In daylight':'In shadow'}</span></button>`).join(''):'<p class="small" style="margin:12px 0 0">No bright satellites are above the horizon right now. Check back in a few minutes.</p>';
    h+=`<div class="small" style="margin-top:10px">${SAT.err||(old?'This list is '+Math.round(ageD)+' days old, so positions may be a little off. Tap Refresh when online.':'Positions are calculated on your phone.')}</div>`;
  }
  put(el,h);
}
function initSats(){$('#sats').addEventListener('click',e=>{
  if(e.target.closest('#satRefresh')){loadSats(true);return}
  const b=e.target.closest('[data-sat]');if(!b)return;const g=satTarget(b.dataset.sat);if(g)showOnSky(g)
});}
/* Sky Pointer page. Device API (served by the ESP32):
   GET  /api/state     -> {pan,tilt,az,alt,target,mode}
   POST /api/point     -> {kind:'iss'} | {kind:'body',id} | {kind:'eq',ra,dec,name} | {kind:'free',az,alt}
   GET/POST /api/settings, POST /api/press, /api/compass/calibrate, /api/north
   With no pointer reachable the sky, passes, planets and satellites still work; only the arm needs the pointer. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* ---------- reaching the pointer ----------
   On the pointer's own page (http://192.168…) the app talks to it directly.
   On the online app (juge88.github.io/sky) it goes through a free public relay (MQTT over secure WebSocket).
   Everything sent through the relay is locked with AES-GCM using a key made from the pointer's link code,
   so the public relay only ever sees scrambled bytes. */
const SITE='https://juge88.github.io/sky/';
const HOSTED=location.protocol==='https:';
let RK=null;                                   // the link code (16 letters/digits), from the QR code or the shared link
(function(){const m=/[#&]k=([A-Z2-7]{16})\b/i.exec(location.hash);
  if(m){RK=m[1].toUpperCase();try{localStorage.setItem('sp_rk',RK)}catch(e){}}
  else{try{RK=localStorage.getItem('sp_rk')}catch(e){}}})();
const RL={urls:['wss://broker.hivemq.com:8884/mqtt','wss://broker.emqx.io:8084/mqtt'],c:[],key:null,base:'',wait:{},on:[null,null],started:false,
  enc:new TextEncoder(),dec:new TextDecoder(),
  async start(code){
    if(this.started||!crypto.subtle)return;this.started=true;
    const h=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',this.enc.encode(s)));
    this.key=await crypto.subtle.importKey('raw',await h('gptr-key:'+code),{name:'AES-GCM'},false,['encrypt','decrypt']);
    this.base='gptr/'+[...(await h('gptr-topic:'+code)).slice(0,10)].map(b=>b.toString(16).padStart(2,'0')).join('');
    this.urls.forEach((u,i)=>this.open(i));
  },
  online(){return this.on.some(v=>v===true)},
  open(i){
    let ws;try{ws=new WebSocket(this.urls[i],'mqtt')}catch(e){setTimeout(()=>this.open(i),15000);return}
    ws.binaryType='arraybuffer';const C={ws,i,buf:new Uint8Array(0),ok:false,ping:0};this.c[i]=C;
    ws.onopen=()=>{const id='sp'+Math.random().toString(36).slice(2,12);
      ws.send(this.pkt(0x10,[...this.str('MQTT'),4,2,0,30],this.str(id)))};
    ws.onmessage=e=>{const a=new Uint8Array(e.data),b=new Uint8Array(C.buf.length+a.length);b.set(C.buf);b.set(a,C.buf.length);C.buf=b;this.read(C)};
    ws.onclose=()=>{clearInterval(C.ping);C.ok=false;this.on[i]=null;this.c[i]=null;setTimeout(()=>this.open(i),document.hidden?30000:5000)};
    ws.onerror=()=>{try{ws.close()}catch(e){}};
  },
  str(s){const b=this.enc.encode(s);return [b.length>>8,b.length&255,...b]},
  pkt(type,head,body){const n=head.length+body.length,L=[];let x=n;do{let d=x%128;x=Math.floor(x/128);if(x)d|=128;L.push(d)}while(x);
    const o=new Uint8Array(1+L.length+n);o[0]=type;o.set(L,1);o.set(head,1+L.length);o.set(body,1+L.length+head.length);return o},
  read(C){
    for(;;){const b=C.buf;if(b.length<2)return;let n=0,m=1,i=1,d;
      do{if(i>=b.length)return;d=b[i++];n+=(d&127)*m;m*=128}while(d&128);
      if(b.length<i+n)return;const t=b[0]>>4,p=b.subarray(i,i+n);C.buf=b.slice(i+n);
      if(t===2){if(p[1]!==0){C.ws.close();return}C.ok=true;
        C.ws.send(this.pkt(0x82,[0,1],[...this.str(this.base+'/on'),0,...this.str(this.base+'/r'),0]));
        C.ping=setInterval(()=>{try{C.ws.send(new Uint8Array([0xC0,0]))}catch(e){}},25000)}
      else if(t===3){const q=(b[0]>>1)&3,tl=(p[0]<<8)|p[1],topic=this.dec.decode(p.subarray(2,2+tl)),body=p.subarray(2+tl+(q?2:0));this.got(C.i,topic,body)}
    }
  },
  got(i,topic,body){
    if(topic===this.base+'/on'){this.on[i]=this.dec.decode(body)==='1';rlStatus();return}
    if(topic!==this.base+'/r'||body.length<29)return;
    crypto.subtle.decrypt({name:'AES-GCM',iv:body.slice(0,12)},this.key,body.slice(12)).then(pt=>{
      const s=this.dec.decode(pt),a=s.indexOf('\n'),b=s.indexOf('\n',a+1),c=s.indexOf('\n',b+1);if(c<0)return;
      const w=this.wait[s.slice(0,a)];if(!w)return;delete this.wait[s.slice(0,a)];
      w.ok({s:+s.slice(a+1,b),ct:s.slice(b+1,c),b:s.slice(c+1)});
    }).catch(()=>{});
  },
  async req(method,path,ctype,body,signal){
    if(!this.key)throw new Error('not linked');
    const open=this.c.filter(C=>C&&C.ok);if(!open.length)throw new Error('relay down');
    const id=Math.random().toString(36).slice(2,12),txt=[id,Date.now(),method,path,ctype||'',body||''].join('\n');
    const iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},this.key,this.enc.encode(txt)));
    const msg=new Uint8Array(12+ct.length);msg.set(iv);msg.set(ct,12);
    const pk=this.pkt(0x30,this.str(this.base+'/q'),msg);
    return new Promise((ok,no)=>{
      const end=e=>{delete this.wait[id];clearTimeout(tm);no(e)},tm=setTimeout(()=>end(new Error('timeout')),/photo/.test(path)?12000:method==='GET'?6000:9000);
      this.wait[id]={ok:r=>{clearTimeout(tm);ok(r)}};
      if(signal)signal.addEventListener('abort',()=>end(new Error('aborted')));
      for(const C of open){if(this.on[C.i]===false)continue;try{C.ws.send(pk)}catch(e){}}
    });
  }
};
/* fetch() for the pointer's API: the same calls work on the pointer's own page and on the online app */
async function pfetch(path,o={}){
  if(!HOSTED)return fetch(path,o);
  const h=o.headers||{},r=await RL.req((o.method||'GET').toUpperCase(),path,h['Content-Type']||h['content-type']||'',typeof o.body==='string'?o.body:'',o.signal);
  return {ok:r.s>=200&&r.s<300,status:r.s,headers:{get:k=>/content-type/i.test(k)?r.ct:null},json:async()=>JSON.parse(r.b),text:async()=>r.b};
}
function rlStatus(){
  const sum=$('#rlSum'),tx=$('#rlTx');if(!sum)return;
  const share=$('#rlShare'),forget=$('#rlForget'),openB=$('#rlOpen');
  if(HOSTED){
    openB.hidden=true;share.hidden=!RK;forget.hidden=!RK;$('#rlPaste').hidden=!!RK;
    if(!RK){sum.textContent='Not linked';tx.textContent='To link this phone to a pointer, hold the pointer’s button for 2 seconds and scan the code on its screen with your phone’s camera. Or open a link someone shared with you.';return}
    const on=RL.online(),live=DEV&&missed<4;sum.textContent=live?'Linked · connected':on?'Linked · pointer online':'Linked · pointer offline';
    tx.textContent=live?'This phone can move the pointer from anywhere it has internet. The sky, planets and satellites work even with no internet.':'This phone is linked, but the pointer isn’t online right now. Check that it’s plugged in and on its Wi-Fi. Everything else in the app still works.';
  }else{
    openB.hidden=!DEV;share.hidden=true;forget.hidden=true;$('#rlPaste').hidden=true;
    sum.textContent=DEV?'Ready':'Needs the pointer';
    tx.textContent='The online app works anywhere: at home, away, with the pointer off. It can move the pointer and install updates from anywhere with internet. Open it once here to link this phone, then add it to your home screen.';
  }
}
const PL={moon:{n:'Moon',c:'#ece8dc'},mercury:{n:'Mercury',c:'#cfc8b8'},venus:{n:'Venus',c:'#fff1c4'},mars:{n:'Mars',c:'#ff7f5e'},jupiter:{n:'Jupiter',c:'#f2d6a6'},saturn:{n:'Saturn',c:'#eed592'}};
const PLIDS=['moon','mercury','venus','mars','jupiter','saturn'];
let S=Object.assign({lat:38.58,lon:-121.49,place:'Not set yet (showing Sacramento, CA)',lead:10,alert:true,bd:100,bn:25,cycle:{moon:true,mercury:true,venus:true,mars:true,jupiter:true,saturn:true},red:'off',panRev:true,tiltRev:false,panTrim:0,tiltTrim:0},store.get('sp')||{});
delete S.theme;delete S.autored;
let DEV=false,OFF=0,RED=false,TAB='sky',dirty=true,lockT=0;
const simNow=()=>Date.now()+OFF,ptrNow=()=>DEV?Date.now():simNow();
function save(){store.set('sp',S);api('/api/settings',S);cacheBust()}
/* Send something to the pointer. If it gets lost on the way (it happens online), try twice more, unless something newer was sent since. */
const apiN={};
function api(path,body){
  if(!DEV)return;const k=path.split('?')[0],n=apiN[k]=(apiN[k]||0)+1;
  const go=left=>pfetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body||{})}).then(r=>{if(!r.ok)throw 0}).catch(()=>{if(left&&apiN[k]===n)setTimeout(()=>go(left-1),800)});
  go(2);
}
const fmtT=t=>new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
const fmtH=t=>new Date(t).toLocaleTimeString([],{hour:'numeric'}).replace(/\s?([AP])M/i,(m,a)=>a.toLowerCase());
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const fmtD=t=>{const d=new Date(t),n=new Date(simNow()),dd=Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);return dd===0?'Today':dd===1?'Tomorrow':d.toLocaleDateString([],{weekday:'long',month:'short',day:'numeric'})};
const fmtDT=t=>{const d=fmtD(t);return (d==='Today'?'':d.toLowerCase()+' ')+fmtT(t)};
const rel=ms=>{const m=Math.round(ms/60000);if(m<1)return 'less than a minute';if(m<60)return m+' min';const h=Math.floor(m/60);return h<24?h+' hr '+(m%60)+' min':(d=>d+(d===1?' day':' days'))(Math.round(h/24))};
const DIR8=['North','Northeast','East','Southeast','South','Southwest','West','Northwest'];
const dir8=az=>DIR8[Math.round(norm(az)/45)%8];
let toastT;function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3600)}
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function hexA(h,a){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}
const FB='"Atkinson Hyperlegible",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
let PAL={};

/* ---------- night vision ---------- */
function applyTheme(){
  const dark=bodyHz('sun',simNow(),S.lat,S.lon).alt<-6,was=RED;
  RED=S.red==='on'||(S.red==='auto'&&dark);
  const el=document.documentElement;if(RED)el.setAttribute('data-skin','red');else el.removeAttribute('data-skin');
  $('#nvBtn').setAttribute('aria-pressed',RED?'true':'false');
  if(was!==RED||!PAL.ink){PAL={ink:css('--ink'),ink2:css('--ink2'),ink3:css('--ink3'),line:css('--line'),line2:css('--line2'),red:css('--red'),north:css('--north'),good:css('--good'),sky:css('--sky'),s1:css('--s1'),s2:css('--s2')};dirty=true;wxDirty=true}
}
$('#nvBtn').onclick=()=>{S.red=RED?'off':'on';$('#redMode').value=['off','auto','on'].includes(S.red)?S.red:'off';save();applyTheme();refresh(true);toast(RED?'Night vision on':'Night vision off')};

/* ---------- tabs ---------- */
const ICON={
  sky:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5l1.2 3.3 3.3 1.2-3.3 1.2L12 16.5l-1.2-3.3L7.5 12l3.3-1.2z"/>',
  night:'<rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M2 8h5v8H2zM17 8h5v8h-5zM7 12h2.5M14.5 12H17M12 4v5.5M12 14.5V20"/>',
  ptr:'<path d="M4 21h16M12 21v-5"/><circle cx="12" cy="14" r="2"/><path d="M13.4 12.6 19 5"/>',
  set:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M5.5 18.5l1.8-1.8M16.7 7.3l1.8-1.8"/>'};
const TABS=[['sky','Sky'],['night','Tonight'],['ptr','Pointer'],['set','Setup']];
$('#tabs').innerHTML=TABS.map(t=>`<button data-t="${t[0]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">${ICON[t[0]]}</svg>${t[1]}</button>`).join('');
function showTab(id){if(id==='set'&&!showTab.seen){showTab.seen=1;$('#locAcc').open=/^(Demo|Not set)/.test(S.place||'')}TAB=id;$$('.tab').forEach(e=>e.classList.toggle('on',e.id==='t-'+id));$$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===id));window.scrollTo({top:0,behavior:'instant'});sizeAll();refresh(true)}
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b)showTab(b.dataset.t)};

/* ---------- targets ---------- */
let TG={kind:'iss',name:'Space Station',sub:'The International Space Station'};
/* ---------- my places: kept on the pointer so every phone sees the same list ----------
   Names, spots and pictures live only on the pointer and on the phones linked to it. This file is public, so none are written here.
   The first place on the list is the special one: it is always in the button cycle, right after the planets. */
let PLACES=[],PHOTO={};
const plCount=()=>PLACES.length?PLACES.length+' place'+(PLACES.length===1?'':'s'):'None yet';
const refOf=p=>p===PLACES[0]?'home':'place:'+p.id,placeOf=tg=>tg.kind==='home'?PLACES[0]:tg.kind==='place'?placeById(tg.id):null;
const cleanName=s=>String(s||'').replace(/[|"\\<>&]/g,'').replace(/\s+/g,' ').trim().slice(0,16);
const placeById=id=>PLACES.find(p=>p.id===id);
function photoUrl(tg){const p=placeOf(tg);return p&&PHOTO[p.id]||''}
function photoTag(tg){const u=photoUrl(tg);return u?`<img class="face" alt="${tg.name}" src="${u}">`:''}
function aimAt(lat,lon){
  const p1=S.lat*D2R,p2=lat*D2R,dl=(lon-S.lon)*D2R;
  const az=norm(Math.atan2(Math.sin(dl)*Math.cos(p2),Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl))*R2D);
  const a=Math.sin((p2-p1)/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2;
  return {az,alt:2,miles:2*3958.8*Math.asin(Math.sqrt(a))};
}
const homeAim=()=>PLACES[0]?aimAt(PLACES[0].lat,PLACES[0].lon):{az:0,alt:2,miles:0};
function placeNote(tg){const home=tg.kind==='home',p=placeOf(tg);if(!p)return '';const h=aimAt(p.lat,p.lon),mi=Math.round(h.miles),nm=home?p.name+'’s home':p.name;
  return h.miles<0.3?nm+' is right here.':nm+' is about '+mi+' mile'+(mi===1?'':'s')+' away, '+dir8(h.az)+' of here. The arm points at the horizon that way.'}
function resolve(tg,t){
  if(tg.kind==='home')return homeAim();
  if(tg.kind==='place'){const p=placeById(tg.id);return p?aimAt(p.lat,p.lon):{az:0,alt:2}}
  if(tg.kind==='iss'){const s=issState(t,S.lat,S.lon);return {az:s.az,alt:s.el}}
  if(tg.kind==='sat'){const s=satState(tg.e,t,S.lat,S.lon);return {az:s.az,alt:s.el}}
  if(tg.kind==='body'){const h=bodyHz(tg.id,t,S.lat,S.lon);return {az:h.az,alt:h.alt}}
  if(tg.kind==='eq'){const h=makeHz(t,S.lat,S.lon)(tg.ra,tg.dec);return {az:h.az,alt:h.alt}}
  return {az:tg.az,alt:tg.alt};
}
/* the pointer (version 25 and up) gets the satellite's orbit and follows it by itself, smoothly, even with the app closed */
function satOrbit(tg){const e=tg.e,t=simNow(),up=resolve(tg,t).alt>=0,set=up?riseSet(tg).set:null,f=(v,n)=>+v.toFixed(n);let w=null;
  for(let u=set?set+60000:t,k=u+864e5;u<k;u+=45000)if(resolve(tg,u).alt>0){w=resolve(tg,u).az;break}      // where it comes up next, so the arm can wait there
  return {kind:'sat',n:f(e.n,8),ecc:f(e.ecc,7),inc:f(e.inc,4),raan:f(e.raan,4),argp:f(e.argp,4),ma:f(e.ma,4),epoch:Math.round(e.epoch),riseAz:w===null?-1:f(w,1)}}
let satSent='';
function sendTarget(){
  const tg=TG,p={kind:tg.kind};
  if(tg.kind==='sat'){p.name=tg.name.slice(0,16);
    if(PTRVER>=25){satSent=tg.id;Object.assign(p,satOrbit(tg))}
    else{satSent='';const a=armAim(tg,simNow());p.kind='free';p.az=+a.az.toFixed(1);p.alt=+Math.max(0,a.alt).toFixed(1);satWait=a.wait?a.az:null}}
  if(tg.kind==='body'||tg.kind==='place')p.id=tg.id;
  if(tg.kind==='eq'){p.ra=tg.ra;p.dec=tg.dec;p.name=tg.name}
  if(tg.kind==='free'){p.az=tg.az;p.alt=tg.alt;if(tg.caseRel)p.case=true}
  api('/api/point',p);
}
function setTarget(tg){
  if(!tg)return;TG=tg;dirty=true;nrCache=null;lockT=pickAt=performance.now();pickTries=2;if(!DEV)offPick=pickAt;
  sendTarget();renderTarget();
}
/* The arm can be told what to do from here, from another phone, or with its own button. Keep this screen honest:
   if a pick from here didn't arrive, send it again; if someone else picked something, show that. */
let pickAt=-1e9,pickTries=0,offPick=0,mism=0;
function syncTarget(j){
  if(!j.target||j.mode==='takeover')return;                 // a visible pass borrows the arm and gives it back
  const nm=TG.kind==='sat'?TG.name.slice(0,16):TG.name,hand=TG.kind==='free'||(TG.kind==='sat'&&PTRVER<25);
  if(hand?j.mode==='manual':j.mode==='auto'&&j.target===nm){mism=pickTries=0;return}
  if(performance.now()-pickAt<(HOSTED?5000:2500))return;    // just asked: give it a moment
  if(pickTries>0){pickTries--;pickAt=performance.now();sendTarget();return}
  if(j.mode!=='auto'||++mism<2)return;
  const find=()=>{
    if(j.target==='Space Station')return mk('iss');
    for(const id of PLIDS)if(PL[id].n===j.target)return mk(id);
    const p=PLACES.find(p=>p.name===j.target);if(p)return mk(refOf(p));
    const q=SAT.list.find(x=>satTitle(x.name).slice(0,16)===j.target);if(q){satSent=q.id;return satTarget(q.id)}
    if(!SIDX)buildIdx();for(const e of SIDX){const g=mk(e.ref);if(g&&g.name===j.target)return g}
    return null};
  const g=find();mism=0;if(!g)return;
  TG=g;PREV=null;dirty=true;nrCache=null;lockT=performance.now();renderTarget(true);renderQuick();if(TAB==='ptr')renderPtrHero();
}
let nrCache=null;
function nextRise(tg){
  const key=Math.floor(simNow()/60000);if(nrCache&&nrCache.k===key)return nrCache.v;
  let v=null;
  if(tg.kind==='iss'){const p=nextPass(simNow());v=p?p.start:null}
  else if(tg.kind==='sat'){for(let u=simNow(),e=u+864e5;u<e;u+=45000)if(resolve(tg,u).alt>0){v=u;break}}
  else if(tg.kind!=='free'){v=riseSet(tg).rise}
  nrCache={k:key,v};return v;
}
/* when it rises, sets and stands highest (kept for a minute at a time) */
let rsCache=null;
function riseSet(tg){
  const key=tg.kind+(tg.id||'')+tg.name+S.lat+S.lon+Math.floor(simNow()/60000);if(rsCache&&rsCache.k===key)return rsCache.v;
  let v;
  if(tg.kind==='sat'||tg.kind==='iss'){v={rise:null,set:null,max:-99,maxT:0};const t0=simNow();
    for(let u=t0;u<t0+36e5;u+=10000){const a=resolve(tg,u).alt;if(a<0){v.set=u;break}if(a>v.max){v.max=a;v.maxT=u}}}
  else v=findCross(t=>resolve(tg,t).alt,simNow(),26,360000,0);
  rsCache={k:key,v};return v;
}
/* "12:30 AM" or "Thu 1:00 PM": the small hours belong to tonight, so they don't need a day */
const fmtSoon=t=>{const h=new Date(t).getHours(),d=fmtD(t);return d==='Today'||(d==='Tomorrow'&&h<6&&new Date(simNow()).getHours()>=12)?fmtT(t):new Date(t).toLocaleDateString([],{weekday:'short'})+' '+fmtT(t)};
const orbiting=tg=>tg.kind==='sat'||tg.kind==='iss';
function servoFor(az,alt){alt=Math.max(0,alt);if(az>=90&&az<270)return {pan:az-90,tilt:alt};return {pan:((az+180)%360)-90,tilt:180-alt}}
function anglesFor(pan,tilt){const a=pan+90;return tilt<=90?{az:norm(a),alt:tilt}:{az:norm(a+180),alt:180-tilt}}
/* the next pass of the station worth waiting for: one you can see, or any pass if there is none this week */
const nextPass=t=>{const ps=getPasses().filter(p=>p.start>t);return ps.find(p=>p.visible)||ps[0]||null};
/* Below the horizon the arm waits, low and still, aimed at the spot where the target will come up. The pointer does the same. */
function waitAz(tg,t){
  if(tg.kind==='iss'){const p=nextPass(t);return p?p.startAz:null}
  if(tg.kind==='sat'){const v=nextRise(tg);return v?resolve(tg,v).az:null}
  const dec=tg.kind==='body'?body(tg.id,t).dec:tg.kind==='eq'?tg.dec:null;if(dec===null)return null;
  const c=Math.sin(dec*D2R)/Math.cos(S.lat*D2R);return Math.abs(c)<1?Math.acos(c)*R2D:null;
}
function armAim(tg,t){const r=resolve(tg,t);if(r.alt>=0||tg.kind==='free')return r;const w=waitAz(tg,t);return {az:w===null?r.az:w,alt:0,wait:true}}
let MOV=false;                           // the pointer says its arm is moving
function slewing(){if(DEV)return MOV;const ef=effective(ptrNow()),r=armAim(ef.tg,ptrNow()),w=servoFor(r.az,r.alt);return Math.abs(w.pan-SV.pan)>1.5||Math.abs(w.tilt-SV.tilt)>1.5}
function compassSVG(az,up){
  let ticks='';for(let a=0;a<360;a+=45){const k=a*D2R,r1=a%90?33:31;ticks+=`<line x1="${(40+r1*Math.sin(k)).toFixed(1)}" y1="${(40-r1*Math.cos(k)).toFixed(1)}" x2="${(40+36*Math.sin(k)).toFixed(1)}" y2="${(40-36*Math.cos(k)).toFixed(1)}" stroke="var(--ink3)" stroke-width="${a%90?1:2}"/>`}
  return `<svg class="compass" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36" fill="var(--s2)" stroke="var(--line2)"/>${ticks}<text x="40" y="21" text-anchor="middle" font-size="11" font-weight="700" fill="var(--north)" font-family="Atkinson Hyperlegible,system-ui,sans-serif">N</text>
  <g transform="rotate(${az.toFixed(1)} 40 40)" opacity="${up?1:.45}"><path d="M40 13 L47 42 L40 37 L33 42Z" fill="var(--red)"/><circle cx="40" cy="40" r="3.5" fill="var(--ink)"/></g></svg>`;
}
function statusPill(){
  const r=resolve(TG,simNow());
  if(TG.kind==='iss'&&!ISSEL)return ISSERR?'<span class="pill"><i></i>Needs the internet once</span>':'<span class="pill"><i></i>One moment…</span>';
  if(TG.kind!=='free'&&r.alt<0){const nr=nextRise(TG);return `<span class="pill"><i></i><span>${nr?(TG.kind==='iss'?'<b class="wd">Next pass </b>':'Rises ')+fmtSoon(nr):'Not rising soon'}</span></span>`}
  if(DEV&&slewing())return '<span class="pill move"><i></i>Moving the arm…</span>';
  if(!DEV&&(TG.kind==='home'||TG.kind==='place')){const p=placeOf(TG),mi=p?aimAt(p.lat,p.lon).miles:0;return `<span class="pill"><i></i>${mi<.3?'Right here':commas(Math.max(1,mi))+' mile'+(Math.round(mi)===1?'':'s')+' away'}</span>`}
  const st=orbiting(TG)?riseSet(TG).set:0,m=st?Math.max(1,Math.round((st-simNow())/60000)):0;
  return `<span class="pill go"><i></i>${m?'Sets in '+m+' min':DEV?'Locked on':TG.kind==='free'?'Open sky':'Up now'}</span>`;
}
function tgtRateHTML(){
  const t=simNow();
  if(TG.kind==='iss'){const p=getPasses().find(x=>x.visible&&x.end>t);return p?`<div class="rate">${starsHTML(passRate(p),'Next pass '+fmtT(p.start))}</div>`:''}
  const now=rTarget(TG,t),b=bestTonight(TG);if(!now&&!b)return '';
  const later=b&&(!now||b.r.n>now.n)&&b.t-t>30*60000;
  return `<div class="rate">${now?starsHTML(now,'Now'):''}${later?`<div>${starsHTML(b.r,'Best at '+fmtT(b.t))}</div>`:''}</div>`;
}
const CHEV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg>';
/* Put new text in an element only when it changed, and never while a finger is on the screen (that would eat the tap). */
let fingers=0;for(const [ev,d] of [['pointerdown',1],['pointerup',0],['pointercancel',0]])addEventListener(ev,()=>{fingers=d},true);
function put(e,h,force){if(!e||e._h===h||(fingers&&!force))return false;e._h=h;e.innerHTML=h;return true}
function tgtWhen(){                      // "Highest 53° at 6:26 PM · sets 12:31 AM"
  if(TG.kind!=='body'&&TG.kind!=='eq')return '';
  const v=riseSet(TG),up=resolve(TG,simNow()).alt>=0;
  if(up&&!v.set)return 'Never sets here: it circles the North Star';
  return [v.max>0&&(!up||v.maxT<v.set)?'Highest '+Math.round(v.max)+'° at '+fmtT(v.maxT):'',up&&v.set?'sets '+fmtSoon(v.set):''].filter(Boolean).join(' · ');
}
/* the card at the top of the Sky tab: what the arm points at, where to look, and (opened) the story */
function renderTarget(force){
  const wait=TG.kind==='iss'&&!ISSEL,r=resolve(TG,simNow()),up=r.alt>=0,ca=up||wait?r.az:armAim(TG,simNow()).az,rises=!up&&!wait&&nextRise(TG),pl=TG.kind==='home'||TG.kind==='place',ph=pl?photoUrl(TG):'';
  const rt=wait?'':tgtRateHTML(),pn=pl?placeNote(TG):'',ab=about(TG),nm=TG.name.replace(' (Seven Sisters)',''),has=!!(rt||pn||ab);
  const h1=`${ph?`<img class="tph" src="${ph}" alt="">`:compassSVG(ca,up)}<div class="grow"><div class="tn${nm.length>18?' xl':nm.length>13?' lg':''}"><span class="vh">Pointing at </span>${nm}</div>
  <div class="tl">${wait?(ISSERR?'Couldn’t get its orbit':'Finding its orbit'):up?`Look <b>${dir8(r.az).toLowerCase()}</b>, ${Math.round(r.alt)}° up`:rises?`Comes up in the <b>${dir8(ca).toLowerCase()}</b>`:'Below the horizon'}</div><div class="trow"><div id="tstat"></div>${has?`<span class="tmore">About${CHEV}</span>`:''}</div></div>`;
  put($('#tgt'),h1,force);
  put($('#tstat'),statusPill(),true);
  const facts=TG.kind==='sat'?satFacts(TG).join(' · '):tgtWhen();
  put($('#tgtAbout'),`${ab||pn?`<p>${pn||ab}</p>`:''}${facts?`<p class="facts num">${facts[0].toUpperCase()+facts.slice(1)}</p>`:''}${rt}${rises&&TG.kind!=='free'?'<p class="facts">It’s below the horizon now, so the arm waits low, aimed at the spot where it will come up.</p>':''}`,force);
  const cd=$('#tgtCard');cd.classList.toggle('flat',!has);if(!has)cd.open=false;
}
$('#tgt').addEventListener('click',e=>{if($('#tgtCard').classList.contains('flat'))e.preventDefault()});
/* arriving on the Sky tab to look at something picked elsewhere: its story is already open, at the top of the screen */
function showOnSky(tg){setTarget(tg);$('#tgtCard').open=!!about(tg);renderQuick();showTab('sky')}


/* ---------- star ratings: how good a look you'll get, 1 to 5 ----------
   Weather (clouds, haze, rain), darkness, height above the horizon, brightness, and for faint galaxies and
   nebulas the Moon's glare. The weakest one is named as the reason. */
function skyAt(t){if(!WX||!WX.hours.length)return null;const h=WX.hours.reduce((a,x)=>Math.abs(x.t-t)<Math.abs(a.t-t)?x:a);return Math.abs(h.t-t)>3*3600000?null:score(h)/100}
function rate(o){                       // o: {cls:'iss'|'sat'|'body'|'star'|'dso', id, mag, alt, max, t}
  if(o.alt<3)return null;
  const sun=bodyHz('sun',o.t,S.lat,S.lon).alt,c=o.cls;let D,B,why=[];
  if(c==='iss'||c==='sat')D=sun<-6?1:0;
  else if(c==='body'){const br={moon:1,venus:1,jupiter:.9}[o.id]||.6;D=sun<-12?1:sun<-6?.85+.15*br:sun<0?(o.id==='moon'?.9:br>=.9?.6:.25):(o.id==='moon'?.7:o.id==='venus'?.2:0)}
  else D=sun<-15?1:sun<-12?.8:sun<-6?((o.mag??3)<1.5?.7:.3):0;
  if(c==='iss')B=clamp(((o.max??o.alt)-10)/50,.15,1);
  else if(c==='sat')B=.55;
  else if(c==='body')B={moon:1,venus:1,jupiter:1,mars:.85,saturn:.8,mercury:.6}[o.id]||.7;
  else{B=clamp((7-(o.mag??3))/7,.2,1);if(c==='dso'){const mo=bodyHz('moon',o.t,S.lat,S.lon);if(mo.alt>0){const il=moonPhase(o.t).illum;B*=1-.6*il;if(il>.4)why.push([.5-il/2,'Moonlight washes it out'])}B=Math.max(B,.12)}}
  const A=clamp(((c==='iss'?o.max:o.alt)-5)/40,0,1),k=skyAt(o.t),K=k==null?.8:k;
  if(D===0)return {n:1,why:sun>0?'Daytime':'Not dark enough yet'};
  if(k!=null)why.push([K,K<.3?'Cloudy':K<.6?'Some clouds':'Clear']);
  why.push([D,D<.5?'Twilight':'Dark'],[.45+.55*A,A<.35?'Low in the sky':'High in the sky'],[.35+.65*B,B<.4?'Faint':'Bright']);
  const s=Math.pow(K,.9)*D*(.45+.55*A)*(.35+.65*B),n=clamp(Math.round(s*5+.3),1,5);
  why.sort((a,b)=>a[0]-b[0]);
  return {n,why:n>=5?'Excellent':why[0][1],guess:k==null};
}
const RWORD=['','Poor','Fair','Good','Great','Excellent'];
function starsHTML(r,label){if(!r)return '';return `<span class="stars" role="img" aria-label="${r.n} out of 5 stars">${'★'.repeat(r.n)}<i>${'★'.repeat(5-r.n)}</i></span><span class="rwhy">${label?label+' · ':''}${RWORD[r.n]}${r.n<5&&r.why&&r.why!=='Excellent'?', '+r.why.toLowerCase():''}</span>`}
function rTarget(g,t){                  // rating for a pointer target at time t
  if(!g)return null;
  if(g.kind==='body'){const h=bodyHz(g.id,t,S.lat,S.lon);return rate({cls:'body',id:g.id,alt:h.alt,t})}
  if(g.kind==='eq'){const r=resolve(g,t);return rate({cls:g.cls||'star',mag:g.mag,alt:r.alt,t})}
  if(g.kind==='sat'){const r=resolve(g,t);return rate({cls:'sat',alt:r.alt,t})}
  return null;
}
function bestTonight(g){                // best rating between now and sunrise (or the next 14 h), with its time
  const t0=simNow();let best=null;
  for(let t=t0;t<t0+14*3600000;t+=20*60000){if(bodyHz('sun',t,S.lat,S.lon).alt>-6&&t>t0+3*3600000&&best)break;const r=rTarget(g,t);if(r&&(!best||r.n>best.r.n))best={r,t}}
  return best;
}
function passRate(p){return p.visible?rate({cls:'iss',alt:p.max,max:p.max,t:p.maxT||(p.start+p.end)/2}):null}

/* ---------- ISS passes (cached) ---------- */
let PC=null;
function cacheBust(){PC=null;nrCache=null;PLC=null;MC=null;dirty=true}
function getPasses(){
  const key=S.lat.toFixed(3)+','+S.lon.toFixed(3)+','+Math.floor(Date.now()/1800000);
  if(!ISSEL)return [];
  if(!PC||PC.k!==key)PC={k:key,v:findPasses(Date.now()-600000,6,S.lat,S.lon)};
  return PC.v;
}
function effective(t){
  if(TG.manual)return {tg:TG,takeover:false};
  const s=issState(t,S.lat,S.lon);
  if(s.el>0&&issSunlit(t,s)&&bodyHz('sun',t,S.lat,S.lon).alt<-6)return {tg:mk('iss'),takeover:true};
  return {tg:TG,takeover:false};
}

/* ---------- catalog lookups ---------- */
const D_CON=SKY.cons,CON_BY={};D_CON.forEach(c=>CON_BY[c.id]=c);
const AL={UMi:['Little Dipper'],UMa:['Big Dipper','Plough'],Cru:['Southern Cross']};
const conName=c=>AL[c.id]?AL[c.id][0]:c.n;
const STAR_BY={};SKY.stars.forEach(s=>{if(s[4])STAR_BY[s[4]]=s});
const DSO_BY={};SKY.dso.forEach(d=>DSO_BY[d[0]]=d);
const DSONAME={M31:'Andromeda Galaxy',M45:'Pleiades (Seven Sisters)',M42:'Orion Nebula',M44:'Beehive Cluster',M13:'Hercules Cluster',M57:'Ring Nebula',M27:'Dumbbell Nebula'};
function meanEq(pts){let vx=0,vy=0,vz=0;for(const [r,d] of pts){const a=r*D2R,b=d*D2R;vx+=Math.cos(b)*Math.cos(a);vy+=Math.cos(b)*Math.sin(a);vz+=Math.sin(b)}return {ra:norm(Math.atan2(vy,vx)*R2D),dec:Math.atan2(vz,Math.hypot(vx,vy))*R2D}}
function DSOTYPE(t){return ({s:'Galaxy',e:'Galaxy',i:'Galaxy',s0:'Galaxy',sd:'Galaxy',gc:'Star cluster (globular)',oc:'Star cluster',pn:'Nebula (dying star)',snr:'Supernova remnant',sfr:'Nebula',bn:'Nebula',en:'Nebula',rn:'Nebula',dn:'Nebula',ds:'Double star',ast:'Star pattern',mw:'Star cloud'})[t]||'Deep-sky object'}
function mk(ref){const g=mk0(ref);if(g)g.ref=ref;return g}
function mk0(ref){
  if(ref==='home')return PLACES[0]?{kind:'home',name:PLACES[0].name,sub:'Home sweet home'}:null;
  if(ref.startsWith('place:')){const p=placeById(ref.slice(6));return p?{kind:'place',id:p.id,name:p.name,sub:'A place you added'}:null}
  if(ref.startsWith('sat:'))return satTarget(ref.slice(4));
  if(ref==='iss')return {kind:'iss',name:'Space Station',sub:'The International Space Station'};
  if(PL[ref])return {kind:'body',id:ref,name:PL[ref].n,sub:ref==='moon'?'Earth’s Moon':'Planet'};
  if(STAR_BY[ref]){const s=STAR_BY[ref];return {kind:'eq',ra:s[0],dec:s[1],name:ref,sub:ref==='Polaris'?'The North Star':'Star',cls:'star',mag:s[2]}}
  if(DSO_BY[ref]){const d=DSO_BY[ref];return {kind:'eq',ra:d[4],dec:d[5],name:DSONAME[d[0]]||d[1]||d[0],sub:DSOTYPE(d[2])+' · '+d[0],cls:'dso',mag:d[3]}}
  if(CON_BY[ref]){const c=CON_BY[ref],m=meanEq(c.l.flat());return {kind:'eq',ra:m.ra,dec:m.dec,name:conName(c),sub:AL[c.id]?'Part of '+c.n:'Constellation',conId:c.id,cls:'star',mag:2.2}}
  const PAT={'Summer Triangle':['Vega','Deneb','Altair'],'Orion’s Belt':['Alnitak','Alnilam','Mintaka']};
  if(PAT[ref]){const m=meanEq(PAT[ref].map(n=>STAR_BY[n]));return {kind:'eq',ra:m.ra,dec:m.dec,name:ref,sub:'Star pattern',cls:'star',mag:1.5}}
  return null;
}

/* ---------- quick picks and search ---------- */
const quickList=()=>['iss',...PLACES.map(refOf),'moon','saturn','jupiter','Polaris','UMa','M31','M45','Ori'];
function renderQuick(){
  const t=simNow();
  const h=quickList().map(q=>{const g=mk(q);if(!g)return '';const up=resolve(g,t).alt>0;const on=TG.name===g.name;return `<button class="chip${on?' on':up?'':' dim'}" data-q="${q}">${g.name.replace(' (Seven Sisters)','')}</button>`}).join('');
  put($('#quick'),h);put($('#quick2'),h);
}
$('#quick').onclick=$('#quick2').onclick=e=>{const b=e.target.closest('[data-q]');if(b){setTarget(mk(b.dataset.q));renderQuick()}};
let SIDX=null;
function buildIdx(){
  SIDX=[{n:'Space Station (ISS)',k:'space station iss',s:'Space station',ref:'iss'}];
  for(const id of PLIDS)SIDX.push({n:PL[id].n,s:id==='moon'?'Moon':'Planet',ref:id});
  for(const n in STAR_BY)SIDX.push({n,s:'Star',ref:n});
  for(const d of SKY.dso){const nm=DSONAME[d[0]]||d[1];SIDX.push({n:nm?nm+' ('+d[0]+')':d[0],k:(d[0]+' '+d[1]+' '+(DSONAME[d[0]]||'')).toLowerCase(),s:DSOTYPE(d[2]),ref:d[0]})}
  for(const c of D_CON){const al=AL[c.id]||[];SIDX.push({n:al.length?al[0]:c.n,k:(c.n+' '+al.join(' ')).toLowerCase(),s:al.length?'Star pattern':'Constellation',ref:c.id})}
  SIDX.push({n:'Summer Triangle',s:'Star pattern',ref:'Summer Triangle'},{n:'Orion’s Belt',k:'orion’s belt orion\'s belt orions belt',s:'Star pattern',ref:'Orion’s Belt'},{n:'North Star (Polaris)',k:'north star polaris',s:'Star',ref:'Polaris'});
}
$('#q').addEventListener('input',()=>{
  const q=$('#q').value.trim().toLowerCase(),ul=$('#results');if(!q){ul.hidden=true;return}
  if(!SIDX)buildIdx();
  const t=simNow(),all=SIDX.concat(PLACES.map(p=>({n:p.name,s:'Place',ref:refOf(p)}))),m=all.map(e=>{const k=e.k||e.n.toLowerCase(),i=k.indexOf(q);return {e,i}}).filter(x=>x.i>=0).sort((a,b)=>(a.i>0)-(b.i>0)||a.e.n.length-b.e.n.length).slice(0,7);
  ul.innerHTML=m.length?m.map((x,i)=>{const g=mk(x.e.ref),a=g?resolve(g,t).alt:0;return `<li data-i="${i}"><span>${x.e.n}</span><small>${x.e.s==='Place'?'Place':x.e.s+' · '+(a>=0?'up now':'not up')}</small></li>`}).join(''):'<li>No match. Try a planet, a bright star, a constellation, or one of your places.</li>';ul.hidden=false;ul._m=m;
});
$('#results').addEventListener('click',e=>{const li=e.target.closest('li');if(!li||li.dataset.i===undefined)return;const m=$('#results')._m[+li.dataset.i];$('#results').hidden=true;$('#q').value='';$('#q').blur();setTarget(mk(m.e.ref));renderQuick()});
document.addEventListener('click',e=>{if(!e.target.closest('.search'))$('#results').hidden=true});

/* ---------- tonight's mission ---------- */
const MISSIONS=[
 {ref:'moon',tool:'Eyes or telescope',hint:'Look along the line between light and dark on the Moon. Craters there cast the longest shadows.',fact:'The Moon is drifting away from Earth by about 3.8 cm a year.'},
 {ref:'saturn',tool:'Telescope',hint:'A steady, pale-gold point that doesn’t twinkle. At about 25× the rings show.',fact:'Saturn’s rings are hundreds of thousands of kilometers wide but mostly less than a kilometer thick.'},
 {ref:'jupiter',tool:'Binoculars',hint:'The brightest “star” in its part of the sky. Look for up to four tiny moons in a line beside it.',fact:'Galileo discovered those four moons in 1610.'},
 {ref:'mars',tool:'Eyes',hint:'A point with a clear orange-red tint that doesn’t twinkle.',fact:'The red color comes from iron oxide, rust, in its dust.'},
 {ref:'venus',tool:'Eyes or telescope',hint:'Low in twilight and brighter than anything but the Moon.',fact:'Through a telescope Venus shows phases, just like the Moon.'},
 {ref:'M45',tool:'Eyes or binoculars',hint:'A tiny, misty dipper shape. Look slightly to one side of it and more stars pop out.',fact:'The Seven Sisters are about 440 light-years away. Most people see six stars by eye.'},
 {ref:'M31',tool:'Binoculars',hint:'A faint oval smudge. Find the W of Cassiopeia, then sweep toward the Great Square of Pegasus.',fact:'About 2.5 million light-years away. It’s the farthest thing most people can see without a telescope.'},
 {ref:'M42',tool:'Eyes or binoculars',hint:'The fuzzy middle “star” in Orion’s sword, below the three belt stars.',fact:'A star nursery about 1,300 light-years away where new stars are forming now.'},
 {ref:'M13',tool:'Telescope',hint:'A small fuzzy ball on one side of the Keystone, the four-star box in Hercules.',fact:'Several hundred thousand stars packed into one ball about 22,000 light-years away.'},
 {ref:'M44',tool:'Binoculars',hint:'A faint misty patch between Pollux and Regulus. Binoculars break it into dozens of stars.',fact:'Galileo was among the first to see that this “cloud” is really a crowd of stars.'},
 {ref:'M57',tool:'Telescope',hint:'Between the two bottom stars of Lyra’s little parallelogram, below Vega.',fact:'A dying star’s shell of gas, shaped like a tiny smoke ring.'},
 {ref:'M27',tool:'Telescope',hint:'In the small constellation Vulpecula, just above the arrow of Sagitta.',fact:'One of the brightest nebulas of its kind, often compared to an apple core.'},
 {ref:'Polaris',tool:'Eyes',hint:'Follow the two stars at the end of the Big Dipper’s bowl upward.',fact:'Polaris barely moves while the whole sky turns around it.'},
 {ref:'UMa',tool:'Eyes',hint:'Seven bright stars shaped like a ladle, in the northern sky.',fact:'Five of its stars travel through space together as a family.'},
 {ref:'Mizar',tool:'Eyes',hint:'The middle star in the Big Dipper’s handle. Look for a faint partner, Alcor, right beside it.',fact:'Splitting Mizar and Alcor was an old eyesight test.'},
 {ref:'Cas',tool:'Eyes',hint:'A big W or M shape across Polaris from the Big Dipper.',fact:'It’s named for a queen in Greek myth who boasted about her beauty.'},
 {ref:'Vega',tool:'Eyes',hint:'The brightest corner of the Summer Triangle, high overhead on summer evenings.',fact:'About 25 light-years away. It will be the North Star about 12,000 years from now.'},
 {ref:'Summer Triangle',tool:'Eyes',hint:'Three bright stars: Vega, Deneb, and Altair.',fact:'Deneb is far brighter than the other two but much farther away.'},
 {ref:'Ori',tool:'Eyes',hint:'Three stars in a short straight row, with bright stars above and below.',fact:'Orion’s belt stars are hundreds of light-years apart from each other.'},
 {ref:'Betelgeuse',tool:'Eyes',hint:'Orion’s orange-red shoulder.',fact:'A red supergiant so big that, in place of the Sun, it would reach past the orbit of Mars.'},
 {ref:'Sirius',tool:'Eyes',hint:'Follow Orion’s belt down and to the left to the brightest star in the night sky.',fact:'Sirius is only 8.6 light-years away.'},
 {ref:'Arcturus',tool:'Eyes',hint:'Follow the curve of the Big Dipper’s handle: “arc to Arcturus.”',fact:'An orange giant star about 37 light-years away.'},
 {ref:'Aldebaran',tool:'Eyes',hint:'The orange eye of Taurus the bull, near the Pleiades.',fact:'It looks like part of the V-shaped cluster around it, but it’s less than half as far away.'},
 {ref:'Albireo',tool:'Telescope',hint:'The head of the swan in Cygnus, at the foot of the Northern Cross.',fact:'A telescope splits it into a gold star and a blue one.'},
 {ref:'Antares',tool:'Eyes',hint:'The red heart of Scorpius, low in the south on summer evenings.',fact:'Its name means “rival of Mars” for its red color.'}
];
let MC=null;
function missionPick(){
  const now=simNow(),eve=new Date(now-12*3600000),key=dayKey(eve);
  if(MC&&MC.k===key+S.lat.toFixed(2))return MC;
  const tEval=new Date(eve.getFullYear(),eve.getMonth(),eve.getDate(),21,0,0).getTime();
  const ok=MISSIONS.map(m=>({m,g:mk(m.ref)})).filter(x=>x.g&&resolve(x.g,tEval).alt>25&&(x.m.ref!=='moon'||moonPhase(tEval).illum>0.08));
  let h=0;for(const ch of key)h=(h*31+ch.charCodeAt(0))>>>0;
  const pick=ok.length?ok[h%ok.length]:{m:MISSIONS[12],g:mk('Polaris')};
  MC={k:key+S.lat.toFixed(2),key,pick,tEval};return MC;
}
function renderMission(){
  const mc=missionPick(),done=store.get('spm')||{},isDone=!!done[mc.key];
  let streak=0;for(let d=new Date(mc.tEval);done[dayKey(d)];d=new Date(d.getTime()-864e5))streak++;
  const ip=getPasses().find(p=>p.visible&&p.start>simNow()&&p.start<mc.tEval+9*3600000);
  const nm=mc.pick.g.name;
  $('#mission').innerHTML=`<div class="mtop"><h2 class="grow">Tonight’s mission</h2><span class="tag ${isDone?'ok':''}">${isDone?'✓ Found':mc.pick.m.tool}</span></div><div class="big">Find ${/^(Moon|Big Dipper|Little Dipper|Summer Triangle|Andromeda|Orion Nebula|Pleiades|Beehive|Hercules|Ring|Dumbbell)/.test(nm)?'the ':''}${nm}</div>
  ${(()=>{const r=rTarget(mc.pick.g,mc.tEval);return r?`<div class="rate">${starsHTML(r,'At '+fmtT(mc.tEval))}</div>`:''})()}<p style="margin:10px 0 0">${mc.pick.m.hint}</p><p class="fact">${mc.pick.m.fact}</p>
  ${ip?`<p class="tag red" style="margin:12px 0 0;white-space:normal;font-size:15px">Bonus: the space station passes over at ${fmtT(ip.start)}</p>`:''}
  <div class="row" style="margin-top:14px"><button class="pri grow" id="mPoint">Point at it</button><button class="grow" id="mDone">${isDone?'Undo':'I found it'}</button></div>
  <div class="small" style="margin-top:10px">${streak?'★ '+streak+(streak===1?' night':' nights')+' in a row':'Mark it found to start a streak.'}</div>`;
}
$('#mission').addEventListener('click',e=>{
  const mc=missionPick();
  if(e.target.closest('#mPoint'))showOnSky(mc.pick.g);
  if(e.target.closest('#mDone')){const d=store.get('spm')||{};if(d[mc.key])delete d[mc.key];else{d[mc.key]=1;toast('Nice find! Mission complete.')}store.set('spm',d);renderMission()}
});

/* ---------- sky conditions ---------- */
let WX=null,wxDirty=true,wxLoading=false;
async function loadWx(){
  const key=S.lat.toFixed(2)+','+S.lon.toFixed(2);
  const c=store.get('spwx');if(c&&c.key===key&&Date.now()-c.at<45*60000){WX=c;wxDirty=true;return}
  if(wxLoading)return;wxLoading=true;
  try{
    const u=`https://api.open-meteo.com/v1/forecast?latitude=${S.lat}&longitude=${S.lon}&hourly=cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,visibility,relative_humidity_2m,precipitation_probability,wind_speed_10m&wind_speed_unit=mph&forecast_days=3&timeformat=unixtime`;
    const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),6000),r=await fetch(u,{signal:ctl.signal});clearTimeout(tm);
    const j=await r.json(),h=j.hourly;
    WX={key,at:Date.now(),live:true,hours:h.time.map((t,i)=>({t:t*1000,cc:h.cloud_cover[i],lo:h.cloud_cover_low[i],mid:h.cloud_cover_mid[i],hi:h.cloud_cover_high[i],vis:h.visibility[i],rh:h.relative_humidity_2m[i],pp:h.precipitation_probability[i],wind:h.wind_speed_10m[i]}))};
    store.set('spwx',WX);
  }catch(e){      // no made-up weather: keep the last real forecast while it still covers tonight, otherwise say so
    WX=c&&c.live&&c.key===key&&c.hours.some(h=>h.t>Date.now()+3*3600e3)?c:{key,at:Date.now(),live:false,hours:[]};
  }
  wxLoading=false;wxDirty=true;
}
function score(h){const eff=Math.max(h.cc*.85,h.lo,h.mid*.9,h.hi*.55);let s=100-eff;if(h.rh>90)s-=12;else if(h.rh>80)s-=5;if(h.pp>40)s-=25;if(h.vis<10000)s-=15;return clamp(Math.round(s),0,100)}
const HEAD=s=>s>=80?'Clear night ahead':s>=60?'Good night for stars':s>=40?'Partly cloudy tonight':'Mostly cloudy tonight';
function tonight(){
  if(!WX)return null;const now=simNow(),dark=t=>bodyHz('sun',t,S.lat,S.lon).alt<-6;
  const hrs=WX.hours.filter(h=>h.t>=now-3600000);let i=hrs.findIndex(h=>dark(h.t+1800000));if(i<0)return null;
  const out=[];for(;i<hrs.length&&out.length<12;i++){if(!dark(hrs[i].t+1800000))break;out.push(hrs[i])}
  return out.length?out:null;
}
function renderWx(){
  const el=$('#wx');if(!WX){put(el,'<h2>Tonight’s sky</h2><div class="small">Loading the forecast…</div>');return}
  if(!WX.hours.length){put(el,'<div class="sathead"><div><h2>Tonight’s sky</h2><div class="small">Couldn’t load the forecast. It needs the internet.</div></div><button class="sm" id="wxRetry">Try again</button></div>');return}
  const tn=tonight();if(!tn){put(el,'<h2>Tonight’s sky</h2><div class="small">No forecast for tonight yet.</div>');return}
  const sc=tn.map(score),avg=Math.round(sc.reduce((a,b)=>a+b,0)/sc.length),bi=sc.indexOf(Math.max(...sc)),now=simNow(),cur=WX.hours.reduce((a,h)=>Math.abs(h.t-now)<Math.abs(a.t-now)?h:a);
  const mid=tn[Math.floor(tn.length/2)].t,ph=moonPhase(mid),mUp=bodyHz('moon',mid,S.lat,S.lon).alt>0;
  const moonNote=ph.illum>0.6&&mUp?`The Moon is bright tonight (${Math.round(ph.illum*100)}% full). Planets and the space station look great; faint galaxies will be hard to see.`:ph.illum<0.25||!mUp?'Dark skies from the Moon tonight. A good night for faint galaxies and nebulas.':`The Moon is ${Math.round(ph.illum*100)}% full, so faint objects will be a little washed out.`;
  const dew=cur.rh>85?'Likely':cur.rh>70?'Possible':'Low';
  const nOv=clamp(Math.round(avg/20),1,5);
  el.innerHTML=`<h2>Tonight’s sky</h2><div class="big">${HEAD(avg)}</div><div class="rate">${starsHTML({n:nOv,why:avg>=90?'Excellent':ph.illum>0.6&&mUp?'bright Moon':'clouds'},'Tonight overall')}</div><div class="small">Best viewing around <b style="color:var(--ink)">${fmtT(tn[bi].t)}</b></div>
  <div class="bars" role="img" aria-label="Clear sky by hour tonight">${tn.map((h,i)=>`<div><i style="height:${Math.max(6,sc[i]*.7)}px;background:${i===bi?PAL.red:hexA(PAL.ink,.25+sc[i]/150)}"></i><span>${i%2?'':fmtH(h.t)}</span></div>`).join('')}</div>
  <div class="small">Taller bars mean clearer sky.</div>
  <div class="stats"><div><small>Clouds now</small><b>${cur.cc}%</b></div><div><small>Dew on the lens</small><b>${dew}</b></div><div><small>Wind</small><b>${Math.round(cur.wind)} mph</b></div><div><small>Moon</small><b>${Math.round(ph.illum*100)}% full</b></div></div>
  <p class="fact">${moonNote}</p>
  <div class="small" style="margin-top:10px;font-size:14px;color:var(--ink3)">Forecast from Open-Meteo, updated ${fmtT(WX.at)}</div>`;
}

$('#wx').addEventListener('click',e=>{if(e.target.closest('#wxRetry')){WX=null;renderWx();loadWx().then(()=>renderWx())}});

/* ---------- sky dome ---------- */
const cv=$('#dome'),cx=cv.getContext('2d'),base=$('#domeBase'),bx=base.getContext('2d');let W=0,H=0,R0=0,dpr=1;const V={z:1,px:0,py:0,rot:0};let BIG=null;
const L={names:true,lines:true};
$('#layers').innerHTML=[['names','Star names'],['lines','Constellations']].map(l=>`<button class="chip on" data-l="${l[0]}" aria-pressed="true">${l[1]}</button>`).join('');
$('#layers').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;const k=c.dataset.l;L[k]=!L[k];c.classList.toggle('on',L[k]);c.setAttribute('aria-pressed',L[k]);dirty=true};
function sizeAll(){
  // Setting a canvas's size wipes it, so only do it when the size really changed (the phone's address bar folding away also lands here),
  // and always ask for a fresh picture afterwards.
  dpr=window.devicePixelRatio||1;
  for(const el of [cv,$('#map'),$('#arm')]){const w=Math.round(el.clientWidth*dpr),h=Math.round(el.clientHeight*dpr);if(w&&(el.width!==w||el.height!==h)){el.width=w;el.height=h}}
  if(base.width!==cv.width||base.height!==cv.height){base.width=cv.width;base.height=cv.height}
  W=cv.clientWidth;H=cv.clientHeight;R0=Math.min(W,H)/2-32;dirty=true;armSig='';
}
addEventListener('resize',()=>{sizeAll();if(TAB==='night')drawMap()});
function proj(az,alt){const r=(90-alt)/90,a=az*D2R+V.rot;return [W/2+V.px+V.z*R0*(-r*Math.sin(a)),H/2+V.py+V.z*R0*(-r*Math.cos(a))]}
function starCol(bv){return RED?'#ff7a6a':bv<0?'#c6d8ff':bv<0.3?'#e2ebff':bv<0.6?'#fff8ee':bv<1?'#ffe8c2':'#ffcfa0'}
const FAMOUS_CON=new Set(['UMa','UMi','Ori','Cas','Cyg','Lyr','Aql','Sco','Leo','Tau','Gem','CMa','Cru','Peg']);
const FAMOUS_STAR=new Set(['Sirius','Vega','Arcturus','Capella','Rigel','Betelgeuse','Aldebaran','Altair','Deneb','Polaris','Antares','Spica','Regulus','Procyon','Pollux','Fomalhaut','Canopus']);
const FAMOUS_DSO=new Set(['M31','M42','M45']);
function tier(){return V.z<1.6?1:V.z<2.6?2:V.z<4?3:4}
const MAGLIM=[0,3.8,4.6,5.1,5.5];
const TIERTXT=[,['Highlights','The best-known sights'],['More stars','More stars and constellations'],['Fainter stars','Faint stars and star clusters'],['Everything','Down to the faintest stars']];
let HIT=[],CONSEG=[],LQ=[],DOTS=[];
/* Labels look for a free spot beside what they name: right, left, above, below. They never run off the edge of the sky,
   cover something bright, or sit on each other; the most important ones choose first. */
function ask(pri,text,x,y,r,size,bold,color,center){LQ.push({pri,text,x,y,r,size,bold,color,center})}
function dot(x,y,r){DOTS.push({x:x-r,y:y-r,w:2*r,h:2*r})}
function flushLabels(c,ox,oy,RR,taken){
  const inside=b=>[[b.x,b.y],[b.x+b.w,b.y],[b.x,b.y+b.h],[b.x+b.w,b.y+b.h]].every(([x,y])=>x>3&&y>3&&x<W-3&&y<H-3&&Math.hypot(x-ox,y-oy)<RR-2);
  const hits=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
  LQ.sort((a,b)=>b.pri-a.pri);c.lineJoin='round';c.strokeStyle=RED?'rgba(0,0,0,.8)':'rgba(4,8,18,.8)';c.lineWidth=3;
  for(const q of LQ){
    c.font=`${q.bold?'700 ':''}${q.size}px ${FB}`;const w=c.measureText(q.text).width,k=q.size,g=q.r+5;
    const at=q.center?[[-w/2,k+4],[-w/2,-k*.7],[-w/2,k*2.4]]:[[g,k*.35],[-g-w,k*.35],[-w/2,-g-k*.1],[-w/2,g+k*.85]];
    for(const [dx,dy] of at){const x=q.x+dx,y=q.y+dy,b={x:x-3,y:y-k*.85,w:w+6,h:k*1.15};
      if(!inside(b)||taken.some(t=>hits(b,t)))continue;
      taken.push(b);c.strokeText(q.text,x,y);c.fillStyle=q.color;c.fillText(q.text,x,y);break}
  }
  LQ=[];
}
/* The Milky Way: soft clouds along the plane of our galaxy. Where it lies is real; the texture is painted. */
const MW=(()=>{
  let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,gs=()=>(rnd()+rnd()+rnd()+rnd()-2)*1.1,out=[];
  const near=(l,c,w)=>Math.exp(-Math.pow(norm180(l-c)/w,2)),aG=192.85948,dG=27.12825*D2R,lC=122.93192;
  for(let i=0;i<620;i++){
    const l=rnd()*360,core=near(l,0,42),b=gs()*(6+7*core)+(i%3?0:gs()*5);
    if(norm180(l)>8&&norm180(l)<75&&Math.abs(b-2.5)<2.6&&rnd()<.8)continue;      // the dark rift that splits it in summer
    const br=.30+.75*core+.38*near(l,78,16)+.30*near(l,287,20)-.10*near(l,180,50),bb=b*D2R,dl=(lC-l)*D2R;
    const dec=Math.asin(Math.sin(bb)*Math.sin(dG)+Math.cos(bb)*Math.cos(dG)*Math.cos(dl));
    const ra=norm(Math.atan2(Math.cos(bb)*Math.sin(dl),Math.sin(bb)*Math.cos(dG)-Math.cos(bb)*Math.sin(dG)*Math.cos(dl))*R2D+aG);
    out.push([ra,dec*R2D,3.5+rnd()*6,br*(.35+rnd()*.65)]);
  }
  return out;
})();
const PUFF={};function puff(rgb){if(PUFF[rgb])return PUFF[rgb];const e=document.createElement('canvas');e.width=e.height=64;const c=e.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,`rgba(${rgb},1)`);g.addColorStop(.35,`rgba(${rgb},.55)`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(0,0,64,64);return PUFF[rgb]=e}
const GL=document.createElement('canvas'),gx=GL.getContext('2d');GL.width=GL.height=150;
function drawGlow(c,hz,sun){             // painted small and stretched: soft clouds don't need sharp pixels, and it's about 20 times less work
  const f=GL.width/W,k=R0*V.z/90*1.5*f,n=GL.width,m=Math.round(n*H/W);if(GL.height!==m)GL.height=m;const im=puff(RED?'150,30,20':'150,174,236');gx.globalAlpha=1;gx.clearRect(0,0,n,m);
  for(const [ra,dec,r,a] of MW){const h=hz(ra,dec);if(h.alt<-6)continue;const xy=proj(h.az,h.alt),x=xy[0]*f,y=xy[1]*f,q=r*k;
    if(x<-q||y<-q||x>n+q||y>m+q)continue;gx.globalAlpha=a*.42;gx.drawImage(im,x-q,y-q,2*q,2*q)}
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.globalAlpha=RED?.27:.34;c.drawImage(GL,0,0,W,H);
  if(sun.alt>-9){const xy=proj(sun.az,Math.max(sun.alt,-2)),q=R0*(.75+.25*V.z);c.globalAlpha=RED?.22:clamp((sun.alt+9)/16,0,1)*.42;c.drawImage(puff(RED?'190,50,30':'255,186,92'),xy[0]-q,xy[1]-q,2*q,2*q)}
  c.globalAlpha=1;
}
function moonDraw(c,x,y,r,k,waxing,lit,dark){
  c.save();c.translate(x,y);if(!waxing)c.scale(-1,1);
  c.fillStyle=dark;c.beginPath();c.arc(0,0,r,0,7);c.fill();
  c.fillStyle=lit;c.beginPath();c.arc(0,0,r,-Math.PI/2,Math.PI/2,false);
  const a=Math.abs(1-2*k)*r;
  if(k<0.5)c.ellipse(0,0,Math.max(a,0.01),r,0,Math.PI/2,-Math.PI/2,true);else c.ellipse(0,0,Math.max(a,0.01),r,0,Math.PI/2,Math.PI*1.5,false);
  c.fill();c.restore();
}
/* where the target's name goes: above the brackets, or below them near the top; always fully on the map */
function tgName(c,xy){const lab=TG.name.replace(' (Seven Sisters)','');c.font=`700 15px ${FB}`;const w=c.measureText(lab).width,x=clamp(xy[0]-w/2,14,W-w-14),y=xy[1]>62?xy[1]-31:xy[1]+43;
  return {lab,x,y,b:{x:x-9,y:y-18,w:w+18,h:26}}}
function skyPath(c,f,a,b,step,col,arrow){              // a dashed line where something will cross the sky
  c.strokeStyle=col;c.lineWidth=1.8;c.setLineDash([4,6]);c.beginPath();let p=null,q=null;
  for(let u=a;u<=b;u+=step){const h=f(u);if(h.alt<0)continue;const xy=proj(h.az,h.alt);if(p)c.lineTo(xy[0],xy[1]);else c.moveTo(xy[0],xy[1]);q=p;p=xy}
  c.stroke();c.setLineDash([]);
  if(arrow&&p&&q){const an=Math.atan2(p[1]-q[1],p[0]-q[0]);c.save();c.translate(p[0],p[1]);c.rotate(an);c.fillStyle=col;c.beginPath();c.moveTo(1,0);c.lineTo(-10,-5.5);c.lineTo(-10,5.5);c.closePath();c.fill();c.restore()}
}
function drawBase(){
  const t=simNow(),hz=makeHz(t,S.lat,S.lon),c=bx,T=tier(),z=V.z;
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);HIT=[];CONSEG=[];DOTS=[];LQ=[];
  const ox=W/2+V.px,oy=H/2+V.py,RR=R0*V.z,sun=bodyHz('sun',t,S.lat,S.lon);
  c.save();c.beginPath();c.arc(ox,oy,RR,0,7);
  const g=c.createRadialGradient(ox,oy,0,ox,oy,RR);g.addColorStop(0,RED?'rgba(40,0,0,.6)':'#0e1730');g.addColorStop(.7,RED?'rgba(18,0,0,.6)':'#080f22');g.addColorStop(1,RED?'rgba(10,0,0,.6)':'#0a1428');c.fillStyle=g;c.fill();c.clip();
  drawGlow(c,hz,sun);
  c.strokeStyle=hexA(PAL.ink,.08);c.lineWidth=1;for(const a of [30,60]){c.beginPath();c.arc(ox,oy,RR*(90-a)/90,0,7);c.stroke()}
  const sel=TG.conId;
  D_CON.forEach((cn,i)=>{
    const hi=cn.id===sel,fam=FAMOUS_CON.has(cn.id);if(!hi&&(!L.lines||(T===1&&!fam)))return;
    c.strokeStyle=hi?PAL.red:hexA(PAL.ink,fam?.32:.18);c.lineWidth=hi?2.4:1.1;c.beginPath();
    for(const seg of cn.l){let prev=null;
      for(const p of seg){const h=hz(p[0],p[1]);if(h.alt<-1){prev=null;continue}
        const xy=proj(h.az,h.alt);if(prev){c.moveTo(prev[0],prev[1]);c.lineTo(xy[0],xy[1]);CONSEG.push({i,x1:prev[0],y1:prev[1],x2:xy[0],y2:xy[1]})}prev=xy}}
    c.stroke();
    if(!hi&&((T===1&&fam)||T>=2)){const h=hz(cn.c[0],cn.c[1]);if(h.alt>4){const xy=proj(h.az,h.alt);ask(fam?6:3,conName(cn).toUpperCase(),xy[0],xy[1],0,12,true,hexA(PAL.ink,.5),true)}}
  });
  const lim=MAGLIM[T];
  for(const s of SKY.stars){
    if(s[2]>lim)break;
    const h=hz(s[0],s[1]);if(h.alt<-0.5)continue;const xy=proj(h.az,h.alt);
    const r=Math.max(0.6,3-0.5*s[2])*(0.9+0.12*z),al=Math.min(1,0.4+(lim+0.3-s[2])*0.22);
    if(s[2]<1.5){c.globalAlpha=.2;c.fillStyle=starCol(s[3]);c.beginPath();c.arc(xy[0],xy[1],r*2.6,0,7);c.fill()}
    c.globalAlpha=al;c.fillStyle=starCol(s[3]);c.beginPath();c.arc(xy[0],xy[1],r,0,7);c.fill();c.globalAlpha=1;
    if(s[4]){
      const show=T===1?FAMOUS_STAR.has(s[4])||s[2]<1.3:T===2?s[2]<2.6:T===3?s[2]<3.6:true;
      if(show||s[2]<3)HIT.push({x:xy[0],y:xy[1],r:22,pri:2,ref:s[4]});
      if(L.names&&show){dot(xy[0],xy[1],r+1);ask(10-s[2],s[4],xy[0],xy[1],r,14,false,hexA(PAL.ink,.86))}
    }
  }
  for(const d of SKY.dso){
    const fam=FAMOUS_DSO.has(d[0]);if(!(fam||(T===2&&d[3]<=6.5&&d[1])||T>=3))continue;
    const h=hz(d[4],d[5]);if(h.alt<0)continue;const xy=proj(h.az,h.alt),dc=RED?'#ff7a6a':'#9fd8ff';
    c.strokeStyle=dc;c.lineWidth=1.4;c.beginPath();
    if(/^(s|e|i|s0|sd)$/.test(d[2]))c.ellipse(xy[0],xy[1],7,3.2,-0.5,0,7);else c.arc(xy[0],xy[1],5,0,7);
    c.stroke();
    HIT.push({x:xy[0],y:xy[1],r:20,pri:2.5,ref:d[0]});
    if(L.names){dot(xy[0],xy[1],6);ask(fam?9:4,DSONAME[d[0]]?DSONAME[d[0]].replace(' (Seven Sisters)',''):(d[1]||d[0]),xy[0],xy[1],7,14,false,dc)}
  }
  if(sun.alt>-1){const xy=proj(sun.az,sun.alt);c.fillStyle=RED?'#ff5a4a':'#ffd34d';c.beginPath();c.arc(xy[0],xy[1],8,0,7);c.fill();HIT.push({x:xy[0],y:xy[1],r:22,pri:4,sun:true});dot(xy[0],xy[1],9);ask(25,'Sun',xy[0],xy[1],8,15,true,RED?'#ff5a4a':'#ffd34d')}
  for(const id of PLIDS){
    const h=bodyHz(id,t,S.lat,S.lon);if(h.alt<-0.5)continue;const xy=proj(h.az,h.alt),col=RED?'#ff8a7a':PL[id].c,pr=id==='moon'?9:id==='saturn'?9:5;
    if(id==='moon'){const ph=moonPhase(t);c.globalAlpha=.15;c.fillStyle=col;c.beginPath();c.arc(xy[0],xy[1],20,0,7);c.fill();c.globalAlpha=1;moonDraw(c,xy[0],xy[1],9,ph.illum,ph.waxing,col,RED?'#2a0805':'#252b3a')}
    else{c.fillStyle=col;c.beginPath();c.arc(xy[0],xy[1],4.6,0,7);c.fill();
      if(id==='saturn'){c.strokeStyle=col;c.lineWidth=1.3;c.beginPath();c.ellipse(xy[0],xy[1],9.5,2.8,-0.35,0,7);c.stroke()}}
    dot(xy[0],xy[1],pr+1);ask(id==='moon'?22:20,PL[id].n,xy[0],xy[1],pr,15,true,col);
    HIT.push({x:xy[0],y:xy[1],r:24,pri:3,ref:id});
  }
  const ps=getPasses(),cur=ps.find(p=>p.end>=t&&p.start-3*3600000<=t);
  if(cur)skyPath(c,u=>resolve({kind:'iss'},u),cur.start-30000,cur.end+60000,15000,PAL.red,true);
  const r=resolve(TG,t),taken=DOTS.slice();
  if(TG.kind==='sat'&&r.alt>=0){const set=riseSet(TG).set;if(set)skyPath(c,u=>resolve(TG,u),t,set,Math.max(10000,(set-t)/40),hexA(PAL.ink,.75),true)}
  if(r.alt>=0){const xy=proj(r.az,r.alt);taken.push({x:xy[0]-19,y:xy[1]-19,w:38,h:38},tgName(c,xy).b);LQ=LQ.filter(q=>q.center||Math.hypot(q.x-xy[0],q.y-xy[1])>14)}
  flushLabels(c,ox,oy,RR,taken);
  c.restore();
  c.strokeStyle=hexA(PAL.ink,.3);c.lineWidth=1.2;c.beginPath();c.arc(ox,oy,RR,0,7);c.stroke();
  c.strokeStyle=hexA(PAL.ink,.22);c.lineWidth=1;c.beginPath();
  for(let a=0;a<360;a+=10){const k=a*D2R+V.rot,r1=RR+3,r2=RR+(a%90===0?10:a%30===0?7:4);c.moveTo(ox-r1*Math.sin(k),oy-r1*Math.cos(k));c.lineTo(ox-r2*Math.sin(k),oy-r2*Math.cos(k))}c.stroke();
  c.textAlign='center';c.textBaseline='middle';c.font=`700 17px ${FB}`;
  for(const [lb,a] of [['N',0],['E',90],['S',180],['W',270]]){const k=a*D2R+V.rot,rr=RR+19,x=ox-rr*Math.sin(k),y=oy-rr*Math.cos(k);if(y>4&&y<H-4&&x>4&&x<W-4){c.fillStyle=lb==='N'?PAL.north:PAL.ink;c.fillText(lb,x,y)}}
  c.textAlign='left';c.textBaseline='alphabetic';
}
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function drawOverlay(now){
  const c=cx,t=simNow();c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
  const ox=W/2+V.px,oy=H/2+V.py,RR=R0*V.z;
  c.save();c.beginPath();c.arc(ox,oy,RR,0,7);c.clip();
  if(c.createConicGradient&&V.z<=1.02&&!CALM){const g=c.createConicGradient((now/1000*0.3)%(Math.PI*2)-Math.PI/2-.56,ox,oy);g.addColorStop(0,hexA(PAL.ink,0));g.addColorStop(.089,hexA(PAL.ink,.05));g.addColorStop(.0892,hexA(PAL.ink,0));g.addColorStop(1,hexA(PAL.ink,0));c.fillStyle=g;c.fillRect(ox-RR,oy-RR,2*RR,2*RR)}   // the slow radar sweep
  HIT=HIT.filter(h=>!h.tmp);
  let issAt=null;
  if(ISSEL){const is=issState(t,S.lat,S.lon);
  if(is.el>-0.5){const xy=proj(is.az,is.el),lit=issSunlit(t,is),bl=0.6+0.4*Math.sin(now/200);
    c.globalAlpha=(lit?bl:.45)*.25;c.fillStyle=PAL.red;c.beginPath();c.arc(xy[0],xy[1],11,0,7);c.fill();c.globalAlpha=lit?1:.5;
    c.strokeStyle=PAL.ink;c.lineWidth=2;c.beginPath();c.moveTo(xy[0]-9,xy[1]);c.lineTo(xy[0]+9,xy[1]);c.stroke();c.fillStyle=PAL.ink;c.fillRect(xy[0]-2.5,xy[1]-2.5,5,5);c.globalAlpha=1;
    if(TG.kind!=='iss')issAt=xy;
    HIT.push({x:xy[0],y:xy[1],r:26,pri:5,ref:'iss',tmp:true})}}
  if(SAT.list.length){for(const r of satRows().slice(0,12)){const me=TG.kind==='sat'&&TG.id===r.s.id;if(!r.vis&&!me)continue;if(me)continue;const xy=proj(r.az,r.el);
    c.fillStyle=hexA(PAL.ink,.9);c.beginPath();c.arc(xy[0],xy[1],2.6,0,7);c.fill();c.strokeStyle=hexA(PAL.ink,.4);c.lineWidth=1;c.beginPath();c.arc(xy[0],xy[1],6,0,7);c.stroke();HIT.push({x:xy[0],y:xy[1],r:22,pri:2,ref:'sat:'+r.s.id,tmp:true})}}
  const r=resolve(TG,t);let nm=null;
  if(r.alt>=0){
    const xy=proj(r.az,r.alt),k=clamp((now-lockT)/600,0,1),e=1-Math.pow(1-k,3),s=15+30*(1-e);
    if(TG.kind==='sat'){c.fillStyle=PAL.ink;c.beginPath();c.arc(xy[0],xy[1],3.4,0,7);c.fill()}
    c.save();c.translate(xy[0],xy[1]);c.rotate((1-e)*Math.PI/2);c.strokeStyle=PAL.red;c.lineWidth=2.5;c.globalAlpha=0.4+0.6*e;
    for(let q=0;q<4;q++){c.rotate(Math.PI/2);c.beginPath();c.moveTo(-s,-s+7);c.lineTo(-s,-s);c.lineTo(-s+7,-s);c.stroke()}
    c.restore();
    if(k>=1){const p=0.5+0.5*Math.sin(now/320);c.strokeStyle=hexA(PAL.red,.25+.4*p);c.lineWidth=1.5;c.beginPath();c.arc(xy[0],xy[1],22+3*p,0,7);c.stroke()}
    nm=tgName(c,xy);
  }
  c.restore();
  const tag=(b,line)=>{c.beginPath();if(c.roundRect)c.roundRect(b.x,b.y,b.w,b.h,9);else c.rect(b.x,b.y,b.w,b.h);c.fillStyle=RED?'rgba(20,0,0,.88)':'rgba(6,9,18,.86)';c.fill();c.strokeStyle=line;c.lineWidth=1.2;c.stroke()};
  if(issAt){c.font=`700 14px ${FB}`;const lab='Space Station',w=c.measureText(lab).width,x=issAt[0]+26+w<W?issAt[0]+20:issAt[0]-20-w,y=clamp(issAt[1]+5,20,H-10);tag({x:x-7,y:y-16,w:w+14,h:23},hexA(PAL.ink,.3));c.fillStyle=PAL.ink;c.fillText(lab,x,y)}
  if(nm){tag(nm.b,hexA(PAL.red,.75));c.font=`700 15px ${FB}`;c.fillStyle=PAL.ink;c.fillText(nm.lab,nm.x,nm.y)}
}
/* One finger on a picture (the star map, the pointer): whose is it, the picture's or the page's?
   A quick swipe up or down scrolls the page. Starting sideways, or resting or moving slowly first, takes hold of the picture,
   and from then on every direction belongs to it until the finger lifts. all() true: always the picture (zoomed in, full screen). */
function hold(el,all){
  const q={mine:true};let t=null,tm=0;
  el.addEventListener('touchstart',e=>{clearTimeout(tm);const f=e.touches[0];q.mine=all()||e.touches.length>1;t={x:f.clientX,y:f.clientY,done:q.mine};
    if(e.touches.length>1&&e.cancelable)e.preventDefault();if(!t.done)tm=setTimeout(()=>{if(t&&!t.done)t.done=q.mine=true},200)},{passive:false});
  el.addEventListener('touchmove',e=>{if(!t)return;if(e.touches.length>1)t.done=q.mine=true;
    if(!t.done){const dx=Math.abs(e.touches[0].clientX-t.x),dy=Math.abs(e.touches[0].clientY-t.y),d=Math.hypot(dx,dy);if(d<4)return;t.done=true;q.mine=dx>dy*.6;clearTimeout(tm)}
    if(q.mine&&e.cancelable)e.preventDefault()},{passive:false});
  for(const ev of ['touchend','touchcancel'])el.addEventListener(ev,e=>{if(!e.touches.length){clearTimeout(tm);t=null}});
  el.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')q.mine=true},true);
  el.addEventListener('gesturestart',e=>e.preventDefault());
  return q;
}
/* The star map: drag turns it while the whole sky shows and looks around when zoomed in, a tap picks, two fingers zoom. */
const PT=new Map(),own=hold(cv,()=>!!BIG||V.z>1.02);let G=null;
const two=()=>[...PT.values()].slice(0,2),pinchD=()=>{const a=two();return a.length<2?0:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)},pinchM=()=>{const a=two();return a.length<2?null:{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}};
cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(x){}PT.set(e.pointerId,{x:e.clientX,y:e.clientY});G={t:Date.now(),x:e.clientX,y:e.clientY,moved:PT.size>1,d0:pinchD(),z0:V.z,m:pinchM()}});
cv.addEventListener('pointermove',e=>{
  const p=PT.get(e.pointerId);if(!p||!G)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(PT.size>=2){const m=pinchM(),b=cv.getBoundingClientRect();G.moved=true;if(G.m){V.px+=m.x-G.m.x;V.py+=m.y-G.m.y}G.m=m;if(G.d0>0)setZoom(G.z0*pinchD()/G.d0,m.x-b.left-W/2,m.y-b.top-H/2);return}
  if(!G.moved&&Math.hypot(e.clientX-G.x,e.clientY-G.y)<=8)return;
  G.moved=true;if(!own.mine)return;
  if(V.z<=1.02){const b=cv.getBoundingClientRect(),x=e.clientX-b.left-W/2,y=e.clientY-b.top-H/2;if(Math.hypot(x,y)<24)return;
    let da=Math.atan2(y,x)-Math.atan2(y-dy,x-dx);da=Math.atan2(Math.sin(da),Math.cos(da));V.rot=Math.atan2(Math.sin(V.rot-da),Math.cos(V.rot-da));dirty=true;zoomBar();return}
  V.px+=dx;V.py+=dy;clampPan();dirty=true;
});
function endPtr(e){const wasTap=G&&!G.moved&&PT.size===1&&Date.now()-G.t<700;PT.delete(e.pointerId);if(wasTap){const b=cv.getBoundingClientRect();onTap(e.clientX-b.left,e.clientY-b.top)}if(PT.size===0)G=null;else if(G){G.d0=pinchD();G.z0=V.z;G.m=pinchM()}}
cv.addEventListener('pointerup',endPtr);cv.addEventListener('pointercancel',e=>{PT.delete(e.pointerId);if(!PT.size)G=null});
function clampPan(){const f=x=>Math.max(0,V.z*R0-(x/2-32)),mx=f(W),my=f(H);V.px=clamp(V.px,-mx,mx);V.py=clamp(V.py,-my,my);if(V.z<=1.02){V.px=0;V.py=0}}
function setZoom(z,mx=0,my=0){const old=V.z;V.z=clamp(z,1,6);const f=V.z/old;V.px=mx-(mx-V.px)*f;V.py=my-(my-V.py)*f;clampPan();dirty=true;
zoomBar()}
function zoomBar(){const tt=TIERTXT[tier()],zoomed=V.z>1.02,turned=Math.abs(V.rot)>.02;cv.style.touchAction=zoomed||BIG?'none':'pan-y';
  put($('#dz'),`<b>${tt[0]}</b>${zoomed?'Drag to look around':turned?'Tap − to put north on top':tt[1]}`,true);$('#zout').disabled=!zoomed&&!turned;$('#zin').disabled=V.z>5.99}
/* the + button zooms in on what the arm points at, when it's on the map */
$('#zin').onclick=()=>{const r=resolve(TG,simNow());if(r.alt<0)return setZoom(V.z*1.6);const q=proj(r.az,r.alt),x=q[0]-W/2,y=q[1]-H/2,on=Math.abs(x)<W/2&&Math.abs(y)<H/2;setZoom(V.z*1.6,on?x:0,on?y:0)};
$('#zout').onclick=()=>{if(V.z<=1.02){V.rot=0;dirty=true;zoomBar()}else setZoom(V.z/1.6)};
/* Full screen for either picture. The phone's Back button closes it too. */
let bigWas=null;
function openBig(el){if(BIG)return;bigWas={z:V.z,px:V.px,py:V.py};BIG=el;el.classList.add('full');document.body.classList.add('big',el.id);
  sizeAll();if(el.id==='domeW'){V.px=V.py=0;setZoom(Math.max(V.z,(H/2-32)/R0*1.25));const r=resolve(TG,simNow());if(r.alt>=0){const q=proj(r.az,r.alt);V.px=W/2-q[0];V.py=H/2-q[1];clampPan()}}
  else{armZ=1.2;armC.style.touchAction='none'}
  el.querySelector('.fs').setAttribute('aria-label','Close full screen');history.pushState({big:1},'')}
function closeBig(){if(!BIG)return;const el=BIG;BIG=null;el.classList.remove('full');document.body.classList.remove('big',el.id);el.querySelector('.fs').setAttribute('aria-label','Full screen');
  armZ=1;armC.style.touchAction='pan-y';sizeAll();V.z=bigWas.z;V.px=bigWas.px;V.py=bigWas.py;clampPan();zoomBar()}
addEventListener('popstate',closeBig);
for(const b of $$('.fs'))b.onclick=()=>BIG?history.back():openBig(b.parentElement);
addEventListener('keydown',e=>{if(e.key==='Escape'&&BIG)history.back()});
function segDist(px,py,s){const dx=s.x2-s.x1,dy=s.y2-s.y1,l=dx*dx+dy*dy,u=l?clamp(((px-s.x1)*dx+(py-s.y1)*dy)/l,0,1):0;return Math.hypot(px-(s.x1+u*dx),py-(s.y1+u*dy))}
function onTap(x,y){
  let best=null,bs=1e9;for(const h of HIT){const d=Math.hypot(h.x-x,h.y-y);if(d<=h.r){const s=d-h.pri*8;if(s<bs){bs=s;best=h}}}
  if(best){if(best.sun){toast('The pointer never aims at the Sun. Never point a telescope at it.');return}setTarget(mk(best.ref));renderQuick();return}
  let bc=-1,bd=18;for(const s of CONSEG){const d=segDist(x,y,s);if(d<bd){bd=d;bc=s.i}}
  if(bc>=0){setTarget(mk(D_CON[bc].id));renderQuick();return}
  const px=(x-W/2-V.px)/(V.z*R0),py=(y-H/2-V.py)/(V.z*R0),r=Math.hypot(px,py);if(r>1)return;
  setTarget({kind:'free',name:'This spot',sub:'A patch of sky you tapped',az:norm((Math.atan2(-px,-py)-V.rot)*R2D),alt:90-r*90});renderQuick();
}
/* time travel */
function setOff(min){OFF=min*60000;$('#sim').value=clamp(min,-720,720);nrCache=null;dirty=true;refresh(true)}
$('#sim').oninput=e=>setOff(+e.target.value);$('#simNow').onclick=()=>setOff(0);
function simLabel(){$('#simLabel').innerHTML=Math.abs(OFF)<30000?'Showing <b>right now</b>':'Showing <b>'+fmtD(simNow())+', '+fmtT(simNow())+'</b>'}

/* ---------- space station tab ---------- */
function renderIss(){
  const t=simNow(),ps=getPasses(),nv=ps.find(p=>p.visible&&p.end>t);
  if(!ISSEL){put($('#issHero'),`<div class="big"><span class="lead">Space Station</span>${ISSERR?'Couldn’t get its orbit':'Finding its orbit…'}</div><p class="small">${ISSERR?'It needs the internet once. After that it works offline.':'This takes a moment the first time.'}</p>${ISSERR?'<button class="sm" id="issRetry" style="margin-top:10px">Try again</button>':''}`);$('#passes').innerHTML='';return}
  if(nv){const now=nv.start<=t;
    put($('#issHero'),`<div class="big"><span class="lead">${now?'Passing over now':'Next pass'}</span>${fmtD(nv.start)}, ${fmtT(nv.start)}</div>
    <div class="count num">${now?'Look up!':'in '+rel(nv.start-t)}</div>
    <p style="margin:6px 0 0">Rises in the <b>${dir8(nv.startAz).toLowerCase()}</b>, climbs to <b>${Math.round(nv.max)}° up</b> in the ${dir8(nv.maxAz).toLowerCase()}, and sets in the ${dir8(nv.endAz).toLowerCase()}. It crosses in about ${Math.max(1,Math.round((nv.end-nv.start)/60000))} minutes.</p>
    <button class="pri" data-pv="${nv.start}" style="width:100%;margin-top:14px">Preview it on the sky map</button>`);
  }else put($('#issHero'),'<div class="big"><span class="lead">Next pass</span>None you can see this week</div><p class="small">It still flies over, just in daylight or in Earth’s shadow.</p>');
  drawMap();renderPasses();
}
function renderPasses(){
  const t=simNow(),all=$('#allPass').checked,ps=getPasses().filter(p=>p.end>t&&(all||p.visible)).slice(all?0:1,10);
  put($('#passes'),ps.map(p=>`<div class="card"><div class="row"><b class="grow" style="font-size:19px">${fmtD(p.start)}, ${fmtT(p.start)}</b>${p.visible?'<span class="tag ok">Visible</span>':'<span class="tag">'+p.why+'</span>'}</div>${p.visible?`<div class="rate">${starsHTML(passRate(p))}</div>`:''}
  <div class="small" style="margin-top:4px">${dir8(p.startAz)} to ${dir8(p.endAz)}, up to ${Math.round(p.max)}° high · ${Math.max(1,Math.round((p.end-p.start)/60000))} min</div>
  <div class="row" style="margin-top:10px"><button class="sm grow" data-pv="${p.start}">Preview</button><button class="sm grow" data-ics="${p.start}">Add to calendar</button></div></div>`).join('')||'<div class="card small">No more passes to show.</div>');
}
$('#allPass').onchange=renderPasses;
$('#issMore').addEventListener('toggle',()=>{if($('#issMore').open){sizeAll();drawMap()}});
$('#t-night').addEventListener('click',e=>{
  if(e.target.closest('#issRetry')){ISSERR=false;renderIss();loadIss();return}
  const pv=e.target.closest('[data-pv]'),ic=e.target.closest('[data-ics]');
  if(pv){setTarget(mk('iss'));showTab('sky');setOff(Math.round((+pv.dataset.pv-60000-Date.now())/60000));toast('Showing one minute before it rises')}
  if(ic){const p=getPasses().find(x=>x.start===+ic.dataset.ics);if(p)ics(p)}
});
function ics(p){
  const z=t=>new Date(t).toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  const txt=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SkyPointer//EN','BEGIN:VEVENT','UID:iss-'+p.start+'@skypointer','DTSTAMP:'+z(Date.now()),'DTSTART:'+z(p.start),'DTEND:'+z(p.end),
  'SUMMARY:Space station pass, up to '+Math.round(p.max)+'° '+dir8(p.maxAz),'DESCRIPTION:Rises '+dir8(p.startAz)+', sets '+dir8(p.endAz),'BEGIN:VALARM','TRIGGER:-PT10M','ACTION:DISPLAY','DESCRIPTION:Space station pass soon','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/calendar'}));a.download='iss-pass.ics';document.body.appendChild(a);a.click();a.remove();
}
function drawMap(){
  const m=$('#map'),c=m.getContext('2d'),w=m.clientWidth,h=m.clientHeight;if(!w||!ISSEL)return;
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
  const X=lon=>(lon+180)/360*w,Y=lat=>(90-lat)/180*h,t=simNow();
  c.fillStyle=hexA(PAL.ink,.20);c.strokeStyle=hexA(PAL.ink,.45);c.lineWidth=.8;
  for(const poly of LAND){c.beginPath();poly.forEach((p,i)=>i?c.lineTo(X(p[0]),Y(p[1])):c.moveTo(X(p[0]),Y(p[1])));c.closePath();c.fill();c.stroke()}
  const sn=body('sun',t),dec=Math.abs(sn.dec)<0.01?0.01:sn.dec,ls=norm180(sn.ra-gmst(t));
  c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.moveTo(0,dec>0?h:0);
  for(let lo=-180;lo<=180;lo+=3){const la=Math.atan(-Math.cos((lo-ls)*D2R)/Math.tan(dec*D2R))*R2D;c.lineTo(X(lo),Y(la))}
  c.lineTo(w,dec>0?h:0);c.closePath();c.fill();
  const st=issState(t,S.lat,S.lon),acc=PAL.red;
  const track=(a,b,dash)=>{c.setLineDash(dash?[4,5]:[]);c.strokeStyle=acc;c.lineWidth=2;c.beginPath();let pl=null;
    for(let u=a;u<=b;u+=60000){const s=issState(u,S.lat,S.lon);if(pl===null||Math.abs(s.lon-pl)>180)c.moveTo(X(s.lon),Y(s.lat));else c.lineTo(X(s.lon),Y(s.lat));pl=s.lon}c.stroke();c.setLineDash([])};
  track(t-45*60000,t,false);track(t,t+50*60000,true);
  c.fillStyle=hexA(acc,.25);c.beginPath();c.arc(X(st.lon),Y(st.lat),12,0,7);c.fill();
  c.fillStyle=acc;c.beginPath();c.arc(X(st.lon),Y(st.lat),6,0,7);c.fill();
  c.fillStyle=RED?'#ff8a7a':'#fff';c.beginPath();c.arc(X(S.lon),Y(S.lat),5,0,7);c.fill();
  $('#issKv').innerHTML=`<b>Right now over</b><span>${Math.abs(st.lat).toFixed(1)}° ${st.lat>=0?'N':'S'}, ${Math.abs(st.lon).toFixed(1)}° ${st.lon>=0?'E':'W'}</span><b>Height</b><span>About 260 miles up</span><b>Speed</b><span>About 17,500 mph</span><b>In sunlight?</b><span>${issSunlit(t,st)?'Yes':'No, in Earth’s shadow'}</span><b>From your yard</b><span>${st.el>0?Math.round(st.el)+'° up, '+dir8(st.az):'Below the horizon'}</span>`;
}

/* ---------- planets tab ---------- */
let PLC=null;
function renderPlanets(){
  const t=simNow(),key=Math.floor(t/120000);
  if(!PLC||PLC.k!==key){PLC={k:key,ev:{}};for(const id of PLIDS)PLC.ev[id]=findCross(tt=>bodyHz(id,tt,S.lat,S.lon).alt,t,26,360000,-0.6)}
  $('#planets').innerHTML=PLIDS.map(id=>{
    const h=bodyHz(id,t,S.lat,S.lon),e=PLC.ev[id],up=h.alt>0;
    const line=up?`Up now · ${Math.round(h.alt)}° high, ${dir8(h.az).toLowerCase()}`:e.rise?'Rises '+fmtDT(e.rise):'Not up in the next day';
    const ph=id==='moon'?moonPhase(t):null;
    const more=[ph?`${Math.round(ph.illum*100)}% full, ${ph.waxing?'growing':'shrinking'}`:'',`Highest ${Math.round(e.max)}° ${fmtDT(e.maxT)}`,up&&e.set?'Sets '+fmtDT(e.set):''].filter(Boolean).join(' · ');
    const b=bestTonight(mk(id));
    return `<div class="plr"><canvas id="pc-${id}" width="112" height="112"></canvas><div class="grow"><div class="nmr"><span class="nm">${PL[id].n}</span><button class="sm${up?' pri':''}" data-pt="${id}" aria-label="Point at ${id==='moon'?'the Moon':PL[id].n}">Point</button></div>
    <div class="ln${up?' up':''}">${line}</div>${b?`<div class="rate">${starsHTML(b.r,b.t-simNow()<30*60000?'Best right now':'Best at '+fmtT(b.t))}</div>`:''}<div class="ex">${more}</div></div></div>`;
  }).join('');
  for(const id of PLIDS){
    const c=$('#pc-'+id).getContext('2d');c.setTransform(2,0,0,2,0,0);const col=RED?'#ff8a7a':PL[id].c;
    if(id==='moon'){const ph=moonPhase(t);moonDraw(c,28,28,21,ph.illum,ph.waxing,col,RED?'#2a0805':'#252b3a')}
    else{c.fillStyle=col;c.beginPath();c.arc(28,28,id==='saturn'?11:id==='jupiter'?17:id==='venus'?13:8,0,7);c.fill();
      if(id==='jupiter'){c.strokeStyle='rgba(120,70,30,.45)';c.lineWidth=2.5;for(const dy of [-6,0,6]){c.beginPath();c.moveTo(13,28+dy);c.lineTo(43,28+dy);c.stroke()}}
      if(id==='saturn'){c.strokeStyle=col;c.lineWidth=2.5;c.beginPath();c.ellipse(28,28,24,7,-0.4,0,7);c.stroke()}}
  }
}
$('#planets').onclick=e=>{const b=e.target.closest('[data-pt]');if(b)showOnSky(mk(b.dataset.pt))};

/* ---------- pointer tab ---------- */
const SV={pan:90,tilt:90};let lastF=performance.now(),yaw=Math.PI+0.55,pitch=0.42;
const armC=$('#arm');
let armZ=1;const AP=new Map(),armOwn=hold(armC,()=>!!BIG);let armD=0;
armC.addEventListener('pointerdown',e=>{try{armC.setPointerCapture(e.pointerId)}catch(x){}AP.set(e.pointerId,{x:e.clientX,y:e.clientY});armD=0});
armC.addEventListener('pointermove',e=>{const p=AP.get(e.pointerId);if(!p||!armOwn.mine)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(AP.size>1){const [a,b]=[...AP.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(armD)armZ=clamp(armZ*d/armD,.9,3);armD=d;return}
  yaw-=dx*0.01;pitch=clamp(pitch+dy*0.008,0.05,1.3)});
for(const ev of ['pointerup','pointercancel'])armC.addEventListener(ev,e=>{AP.delete(e.pointerId);armD=0});
function stepServos(dt){
  if(DEV)return;
  const ef=effective(ptrNow()),r=armAim(ef.tg,ptrNow()),want=servoFor(r.az,r.alt),mx=(S.armSpeed||90)*dt;
  SV.pan+=clamp(want.pan-SV.pan,-mx,mx);SV.tilt+=clamp(want.tilt-SV.tilt,-mx,mx);
}
function ledColors(t){
  const n=24,out=[],br=bodyHz('sun',t,S.lat,S.lon).alt<-6?S.bn/100:S.bd/100,ef=effective(t),r=armAim(ef.tg,t),ti=Math.round(norm(r.az)/15)%24;
  const ps=getPasses().filter(p=>p.visible&&p.start>t),next=ps[0],mins=next?(next.start-t)/60000:1e9;
  const alert=S.alert&&!ef.takeover&&mins<=S.lead,period=mins<=3?1000:3000,pulse=alert?0.25+0.75*(0.5-0.5*Math.cos(2*Math.PI*(t%period)/period)):0;
  for(let i=0;i<n;i++){
    let col=[110,120,140],a=Math.max(.14,.22*br);
    if(alert){col=[255,170,40];a=pulse*br}
    if(i===0&&i===ti&&r.alt>=0&&!r.wait){col=[255,120,30];a=br}
    else if(i===0){col=[255,40,30];a=br}
    else if(i===ti&&r.alt>=0){col=[255,170,40];a=r.wait?.35*br:br}
    out.push(`rgba(${col[0]},${col[1]},${col[2]},${clamp(a,0.05,1)})`);
  }
  return {leds:out,alert,mins,ef,r};
}
// Photos of the real cherry case, one per face (straightened), so the picture shows its actual grain.
const WOOD={};WOOD.S=new Image();WOOD.S.onload=()=>{armSig=''};WOOD.S.src='data:image/jpeg;base64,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';WOOD.N=new Image();WOOD.N.onload=()=>{armSig=''};WOOD.N.src='data:image/jpeg;base64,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';WOOD.E=new Image();WOOD.E.onload=()=>{armSig=''};WOOD.E.src='data:image/jpeg;base64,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';WOOD.W=new Image();WOOD.W.onload=()=>{armSig=''};WOOD.W.src='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBUODAsLDBkSEw8VHhsgHx4bHR0hJTApISMtJB0dKjkqLTEzNjY2ICg7Pzo0PjA1NjP/2wBDAQkJCQwLDBgODhgzIh0iMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzP/wAARCADEAYADASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAwQBAgUABgf/xABAEAACAgAEAggEBQMCBAcBAQABAgMRAAQSITFBBRMiUWFxgZEyobHwFELB0eEGI/EVUiQzYnIWNFOCkqLiJWP/xAAZAQEBAQEBAQAAAAAAAAAAAAAAAQIDBAX/xAAdEQEBAQEAAgMBAAAAAAAAAAAAEQECAxIhMUFR/9oADAMBAAIRAxEAPwAISeWTrmJviNO48cbWVy7Pk4E1UBsBuADZr54XigZEXubjeCocwOjh1LqiIWA4Ha7/AErHl3X0lJcgpRXAVSCRv/Pl88Izpl8vIHkkVnqwApJIvurxOGfw88zyO08xBuwNIr2A8cDOSWJSyRg2l2QLajzJ++ODIE0kroBl4WRG3BbYn0o/PCxTMN1cjSs4NlggAOx37+/GnLCyZcAFCSNirgHb67DC2pLYwLqj1kuV7QUMO/hd+eAFFlOrNsx1q9W2/vtiubW5NLTLp0hqVLNeG3ccH6mRmEh6wHSNKqd7A37vE4ZA7KxJHqTeyDR2Njz5+3DliauM2OCTMKjMzotjSgFkgbn5g4O2U0q1lzVnSRwrDE5SJHeUKp0hi16RsTe3iDhFpJJywy2Vf+58LMKr+b04yoksIiUajspOrb0+hxVZokGkvqaqpVBoje+Ppg8XRzzRFs0WUKOyq0FvvryJO+ImnSLMCOJGBJ4Ko32227uO/KvLEKVZZGf+2gUNuTXDbnX3xxZMhH1fWkamF6jsQN+Z9sdJJmHShHpOkGmIvYeG3An2wGKHN5r+1rAJ/LpVTz3s/oMFo8mYWMIBsxGygbk+GJSJgg692EYHAiwPu/ni2X6LaEOW2c3Y2LN/tJO9A0B44tm+kI8tDpRDLKRpCrXG/mOOKlDzBkGXJVtOhtx3jn9PrhaPNdajIpuPgzk8ByryOBM0rhXzY1M/wotEAi68zv7nAVk7AE50hRSxVtXK/HjtjSUTqoxGssgFWQifqfXcYl41AeVASzC9yPUee+I1iUlg5LMx7Vbqed7bn7GLtJFFEIlkFr8R46TR2++/fli4bpYZSOWZYMvs9EtZ+Dh/H3xsuWQozxkaVQknbc9478Z+TzYi6QjUFtFU/O+8eNj642lgkL9pnZaYqLB433eBGHWwzaskcLxj4SCQQSOXK/rXicVK1II3ssT2HNmzyB8qvnwweXLaIxPE3cXCrVWLsb/TvIrbAIiM3HI5ZaBKqx20mu15UABXHbGatXmy60FAUAdwvsj9/wBMKLlwrWq2zbLwob1sb77/APiMORZjqiUnKgltKyHYCu/2Fmvynhhh40iUlSDqFJ5nkfIaR74Zow9cYmMSsRo7Nna+4+HD3Ud+ASRRdl1UbbDYCj3efAY083HBJGjO41EE9nfysePPxBwjLmY1jCONYAvrBuCOW/cd/ccMbZBizAsRyh2rfVWxvn4D+cNSdGLLGiJbKxsk0LN/4wpNAJY1GjW9hrUDUx3rccd8aWS1ZWJmLo8JqyBYBPD0O/leM9Lmlxl1gY2v9pBsx9dyO7Yg/dSejtKhogQjnhxpa4+VAnGoUTQsisxsah2bO/dXEbC/EHAIoHWSoSFAatBFr/8AnYcd/i8MZCuhLSPNIE73UbDnf/TywEdHqHmkuQlRSyLQs8PrXvjQ62HMzTFNpQAFjK8+Q9/rgKZVsvEkkLBQp1MhvhxB33G1Gq5d+Az3y0mXdUkGpUrYbG+N/piVhTMOvxWVA3WiPDxIwwmYE04jzcYieYklTvd8RfkR3cMEl6NjkzB6vU2iyD3GuXpioH1UsUx0OGtqGvlXL3HzxKiBxEkiaGJ1Uw9iO8fD74q+VniQ9U++hUFsKcnb0/Li+XzaJL1TFgE7IVzXHgt+q4hUSdHFAzwuyE2QrEEV5eBCn1wIZORUWKSDrLqyp4b2eWHisIYRwyvGQbIvY8xXmoHqMXWV4w7PG7BFpGXfSW2UjEqs2SLJuCerU7FiCKNXtt4afnioyyq8aRTNpBttRsUNzd+vPGu65PNEgshjD6RdWoGx25cAfXCgyZ6+Qxs6yEhAobbUxs0Ce4H3wVVMxImhJoRuLBTgSdjt4jf0xoRtBmboLZPZJ208Rw8wMIq0qyszOsqJZo9ngOzXufbBZeqdGLgXQXUCOPCxXkuItHSEsKWwW/K4vcgfqxxV4ZWMmqJLAO2mgDuawpl5ysTtl8zJEXI0gtq0kmxx4HGgk06OwdInZQqhULIdjRPPfhgVmpHoMoW9nIJB5i6Pj3eOKuAEOoFWrYcP8c9/HElyySAsQ6ksRv32fvneBzspYf3SN+Nk14/v/kYuLr100pWJRa6iBsADgeXkzPUFIlVtzZI278KOcy8rIEEiiiApqvl541MnlJ4kKlomLNqJEg492w3xvrZ9sWqoc321cxgVzQnkL7u7CrCRowPxjpxB6tQBvsOP740xlMyzEqFYVtos/QHwwuchm9f/AJGR6/21v6GsZ9sIz2VVCOJpJgaPakJG434jb+MSMxFliEJ7QpCmvfa65VtY3+wyMt0o1KnRU2wG9qOHr5YtN0P0xNMZIskkfC+tlAPCuAP3WHthGe2alDM6yKkhXUNzQ2Io/Lu4bYVi6ScEjK3IWa3bbTY//IPDuGNaT+lOkMyzPmJVcarKdaAvLkDfL54Zh/p/NQhVMQYLtpV7AO3DfDesGZBk2kkM2ZZnontMQQBty5ct8FbNQZV3jBezyUamIO3AHcb40J+iuk30rHGkY21FpVDUBWwvxv0wKL+n8zAOsTLgu4ov1qliPPV9MZoRbLZvpF6kuCIHcWNfLYVw2vce+DZaFYtEMCWY1OuS7ojvw8vRnSjTda0aaCO1Ui3vxPHywrmOg+mnMawR5eIaaLLKNr47DidtrwoUfMZbJMyTFpH30hOANE8B4nj3H2Sm6SaWS8rlmRSOzYFGt7337z/jGnL/AEn0iix9SkfWMvbaScEk8Kv3wtL/AEp0sUFnKrRuhKAQOO10OJOL8BWXO52UmWWeGKyGKgauG233zwDKyNEHZDqdzTOU+EjvPiN/2xpQ/wBKdIpZMUMj0QP+IAHEVsPIYt/4Z6VNKscEahaVesBFDh58PLC4M7WwDCMBpLoSVW35SOQ2r5nGbLK2WMkygAs16zRC33A8TfPzx6M/010vp0COIoLupAS/8fvhXpT+lemMxlzHBl4Etge1IoI/xV+uLnWX5RhnOgqEidd1tiRRG/f78PHCME7TVlULEXZrn3nw5X/2+ONiX+iP6geFV/DZcOOA/EoRwwzk/wCh+loNYOXgLEcesB1cO/bY8sdPbnM+2Zu6zHyQgZcwUuR1G7balHcK4cuPdjZyhliyaM6h3eIMK2DbN9++Hj/S+dzEbzZsIsmgaAkl8OPh74cToTNR9EPAiqcyQQoLWqCtlBPH+Mcd6ut4TgzMeYjbQQ0l6GDgDtcTfje9Ecj44FPk1DkwROdPZ0KvxKK24c7+oxEX9O9JrKHKJHIFpGWWwxNkse/5/E2Gsn0V0osba4IrrdjIPH/PH82G7gVKRZuIhrMajtKVPL4gfPYb79o4SnMuWXS5Z1A1EsOd/Pn7jGxmugM7qEkaICd2GvUTXCzXG9/X25OjczJGI3RRVEAMNjWy3w2G3phmq8xJOcww0KAdrvhz53t+Y+NjfAGZZXCEANRdyBXzv9/hxs5v+kOleseaGOAgndXlUAjw325CvDCp/pDpwHWuXUSnfeRfmR4fU46e2f1mEMtl+p7akkCi17gCv0rjxsDvw5lkDxCOWyu5kLHgxIoHnzAPmDjTi/pzpWKDS0SJQUbuoJ27vP8AXvvBst/TnSURCNEjauI65aW+YvkNxXDcVwxnesIzpXXo1jZf8ONyTuUYjj6Dc134bVQ8PXpIhWthYHufYemDTf070n2dMCliCSOsUgHjW58gPDAj/TfTeWkRsqsei7dDIqhu+q4X++M3FJyZdXhVZdSk7sQaK3xIbvAv/wCOKZieaOVtau6ng35kF7+lXw329Tuf6V0jerMZdEI+GpFJvvPfwH/yOAj+nukNOjq1KBaJDAknnR7iL9+eFwjGi6jNSzSMyEAFbBJBIINEDuJHlgKxzxzyNl5WPALTahzJ+lbf50W/pPpNUZhGgY7v/cXtDnY9/YeeK5boPp2IHrcrG7cNSTKDZNnj5Dni3P6kKnPsAXzCKVrUWBsNtW/carfwxBEecy9Kx0yE76roA8/Ik8OQ540p+g891I/4ZWet1Eq1wJ+pq/LCn/hnpWOQ9XClhdK9oXXj4EbYvtn9IzermSYsJCFOwAYldzZHpQ98OxZ4oIlMUhJuXSGu62UHws/e+GIugemEYh4IQOF6xRv67V7DDrf09nJC7NlgEJVRcqklRzvvvfnjNz+jG62CUWgtSu2n83Oj/wC2vbF8nfZlildCS0jA0SANl+nzw1J/SfScoJ6qMk8FEgFE4k/0l0qiMYzp+Ff+YKqwT8x88Liq5dZQxKsqhQKJ/wBoGr9WwHNFgArQyMCCRKh2OwA2vv0n378OJ/T3T0ce8KOSLNvYXezvficWPQXSzOx/CBbAUHrFIPj7heWFxWfljl5BCpIYai7Ky8F4ggf+6sPQw1l6619TnUr/ABcNj58/l3YKv9OdIay34Pguw1Dmdx88FX+nOlYIgctCDtWiSRa/jEuDA0ocuGo0eZA3N8PLw78Csg0A1KOyQcasn9O9LRQXNl0B/N/cWvr8sCj6BzwOoIAhog9YCN+/FWtfLyDq5W8QAKrlyx9FeEgnTGzDnzx84VnEAO97kXsDudvsY+jTZnpB7VRlYwL4EtWL5vxz5QuWcklEF1Vte+LGDMFgCcsFuzvhHT0pLYOcGm+CRVflvgIh6QDBXz8pBNdkBa9vpjhW41fwulu2Y9R7iv74o2WttKyKrFdvhb62cZcvRGcKWc5mZhqoGzfptXLFF6E2KrNmuQNSMoPsRvhSNt4khBDS6mI2KkC/HhhKVI0Ac62vhzGFW6JhFhhMzcrlYk+pbAJehsmgOpGa+HbJ+nnhVzB5Z0UdZG4CqLpd9/nywn+LiWUUWUnc9v8AnFk6KyyqwWKDf851Xz5/fpgU3R+VVtYTLijZKJw89hgsTL0nk0I1TEnkAPlx+WIHS+RZQevoctXLf5ftjv8Ag2C9ZS1R0hOOBHqZ30xAKU2LDc/5+XfirBX6Wy9dlGEh3DKhaz4cdsUbpaExC1lbVXCNtxfhwxEjDSpcAi6BJA3xIy1yApGCTYsPX6YEDPTcR1aUmCjvQb/PEHpeJkDHLSCxzWvneGYoInrtzBOP9twT9+xxXqIGI6mRwpB3KA1Xr91gQtF0xrkYtk5NFCmtSO7b77sFbpntiNclOA3+5hR8OOLjKpqLdaGYmx2qsenL1wOUZXqtTh6ZdgdtsQiU6Ynjjr8FMCaAYOKvx7WBHpe21tlXFEEuJOI/fwwLrcuhJaB9AFlddggcTWJ63o/QC6pfEUNm+7GEWLHpkdYdMJBPEl6Ucee3044h87mZwqxwIB+UM9it/PA2zeTV1SFlOmxS0xrw2xWfpDKKnWCZwGO6q2527hwwItP0hOraXSI0auN9V/LFf9UzCFVKONuBTUpvzwrL0nlCxUJKWGwAJYN7D98AOdj305aQMRtSsBfcNt8aDcvSGbJb/h4wNNFdPzG3646PNTMxrLxGv9oYUcIfjJpgWEGZ6sbDT+U8Odj3wOafMR9qLLyhbA3NX6Dy+RwD5z0yOxXKCzQumNHvHdywUZjPSqoYrGSfhSNifezhGPNZvqtIgnJqjuG1CuW+CnN5uJ+rPReqNq7L0T+n0w0mGDLmo3YyyyCxfaBBuq78NxSScWebje8gUYzjPm37MXR9KTtpYUOP3x+mIj/1RjpWNFb/AGtJe3dtYJ48sZI2ApZCpWRr5mViPPBY8oQtGOhvZA4n1Bxkrk+mNIAVRZHa60kjjtVDbf5YN/p3SKDaaAGquQsb+eIRqCBFjoKEHEigDgTR0CjRHqyboqK8sKNkM5TrJmINluiz0o96wq/RmaWx1sa7WLXb07QxFjREUDKay6CuI22+uOrKcGWiB2layT6Yz5ei5qUdepYntalvbuFn9sUHRIjTU2alCg03VoK57d/tgHyuTFUj2BsyEA/TEdVlqKqsgP8A12PnhCLo+AlqzsnDdtK0fQisFPR0ZUhM5MALIJKkV4fvWKQcHLKSP+IXkShPyrywwsOWY645W1d4cj3xnnoott/qDURQtQb8b44uvR+cjBCZqJrPxPEQfrvgGTlYXjoysKO4ExHvgq5cIoVZXIB/9YkH1OE1XPK40TQOQu4Fr87xHV9IxuSqjiSdEn7jy54gfbLSknTJIwPcV/bEFMwna1so5HSprGc/SOcUi8o1fmdqHsMWXpFtJLQBLalAj1HzOnhgHzJNf/mCb3B6vbERZ6eIkCVHA4AGrGMubpTQLMTMCLoxuu3qLwAdLRSEds3yUN+58MIRv5rPh+j5QxCrp1HSdVc9tjjNmmuV0LNpAFbA2K4D3wt0hno06PzUkbJqWFyFIDX2T6HAHzIXLlgRribTTG+zy+/DG8+mNwCMr1bmqPIX9d8fUJOkslH8bx8a2cfoTj5lJlxJlj/dHaO4I3/nH0I9FkSkLBrRj8RQAHzGO3mcuVJ+msmupVlicj8psnzHDCD9LwrIG6h5iTwWMn50B88a34CQLoMMeqtg1i/rhBslmIJR/aIvetJo/IY87rkLt05bKqdHsLG9xG/Hifpiy9NTINS5PMMq79il99/HDYLx2GWNBV7wuwHzxU61mNZhdNWQIiBfngTCMvT/AEg7KseWzKqfyu4qvMbfLFX6WzTx9uEA3sqy3fjdYvmHkZwn4jUt8mG3LApo1eAiTMsa4AJXz8sVYWbpHPa+qXLDf/8A1O477rCpz3SWg9bl0QKe0TKbI8dsaMWWh6qQmbUeFKTdb8wRt98sLzQwEBwLfVWog6uXd+uNDPaSWV9SdUvHkTXcePli4XOSfBmolBWlPVmibq9z91huPLLNK7kggmzqGyny9/sYO8CRDSqxhWqzqG525ctvvfAIDL5vdZM1DGCNyI6rvqyfv5rSQ5jrDIc+X3YXSkHhfEGvvvxsErl1jCoNR7IKix4kbVi5eRlbrVBKnjp254DGXJZiWQH/AFCYE21KRd94/f8Axi0nR2caO26VkU1RsKPXhx8PljWeNRwh1nlqsc/Aef6Y4wSGFojEY3O5AaySPb7OAzEyGaKMWzOuMGmTSoB8Dp3/AFwvL0ZJHGWklzDXRIojfw4V98cbgy2ZIZF7BrUzrVjhxA2x00UyZddR1lRwJ2/f37uWCsAdHZdqEtal7SljY9BfhgkPRmXDBeqAJ1ajsOXMXfffnjQYqB/ceGWIgjUDZB43dVzwKJkUFjmVJ46bvcD9ueJRVeikKuFKMunx28ueDHKwxwktKGXZShFgc6rHRzZZHDGcMx4r+ar8xgzT5ZewHlJqiBX8fM4grBlUVQB2DyYXpr14Xi80YLqTGCRsTvR79r7vvuUPSGScErIt/CApsV6fe+KHpDJSRtqy0hG9MI73++eA0EkjiLLEFEjLZkrl5cxjiUWizHWRuhuj37YRTP5d2ABCKNiQoUk3w8cXfpDLWF6wrtxFaWHfdftgNJJY+qpdKgniQb8TttzwuzxxEg6qoksYScZsmbyxBA6+QFtVhWWj32BXzxcZylVVgkFqb1Wfr++INCOZNN2WG/BSB8h9cSOklEVdXrHeqEkDzrGV+PJjLKilr7OgCx32Sfnig6RzN27RRb1ZYjUfQWPbBWpJnKOpEJrluPpiHz7NWt2s1enlhAZyeUtAHcEA2Y4CVPnvR9MQuT1yEp+JYE/EAAoHtgHJszM0QUK7g8WUgb+3EYW6qWRCNcaCyd1/X17sFGTCMZGGYW1qi6tZ8TQwX8AAdbwSqaILdcbJrwHd67YDO6mUPqSaIc2JlaiPQYYiSJyoaUWdz1anf3wwcqmyixvZKyVe2+ATwZXrHleGJ3WjWtTqP68cA2i9HKWdplUXuWAJ96urwOROh5JDI2Yi1cOy5F+BA44y1zEC2n4OJDzcRAkeg8xis0mXRlSfLRSkDSajFe3HAb6QZdlDL1jX/wBR/UYq/R0IHZeULZoF/DzF8cYMi9GSqGjg0kHZbKkbeGwPDFRlsuqGNZihuwBM1X4fzijcIkHY0oykjSJFqvUYCxkR2GpUWwLVlYE+eMkwZ0s3V5yRTX5mU8fEnyxwl6ShYhZ7Qc5ABvwo70PbmcINF86sJCSTKCRYajQ9sWDs0KuFy7jfYbD2r64xgczqZp4kdeKnLkFR8/uva0WaRlRPxH4d23KlaOEGs8zWQkMTFtuwe0Pu8AZcyxesm4vkSASfn9cCh1ozAuWj4s0h47eP74uMyRKURF242eO23hiQZudWM5HMI0UyaoXFg7Hsnu44xpc7PG0seokXR2449HnJ4pclmBp0N1L2WB46Twx5YFHzGpqNtdqTvvxs8cdeMyOfet6VGWRnAACdn4t+7H1CZcvKQxVSdVHtk7Xw44+Z5wiSNY1bUigWK3X9dse4ly9sWEs0lXYLML/TG/N+Mc40HhybqGsmtwAG38OBGFJJsmmlXESJxuQ2Dd94o8sAGUjijYtlZpLBILNv7/zgDZNMwRUaQFQVXbc+F92+PO6YdPSPRsYEcjZUNVksLBN8qwN85knGqOWLSBsI9LAnys4UaDqU0K8ayEgEKlivIemBrCEenljQ0VICUK50CMXFEzU+TkVZLiLJtpBVqvv7h44j/UMn1QQrKGYE2ELKPYHFGyseZPVGWjpPw0CRwxwyqLGTLYA43KgPkPvniirZiZYtMOVaVxw17kDvFkd523wF83MU2jZXqiG00fHff2xyxZCZzGqlRXC1JG3fivURxkIiEgN2Szah38ACe/5elBNXSMFN1MKKOB6w2e7iKHDC0uazSSmRmiUm9IUEnw3rD34dYwevjBBArUtH3bjiyRGIdiGt6towD8htioRfOZ+RFK5jLMOOpQ133jfc4qczm5ECu0bkrWjqnaq34gn588a5lOXBIirVuGIXY8uIP1xGpp07G4XcHUASPIYgxXXOLTLI0aE2QqA8ff5Y6HL5uSFmeWZgxpQVAHeeXnjYDuq3qXSSd9RJIwpEjGRirKp1HVGXtiO/iK/nAKrl8wGkWGaYIfylhXHht9Oe2Btk8wq20si2Kt5GF+O3mfTGk5cOzRM7AnmWr23vA5I5AT1ix2OA7P19+OCsxejllUs5Vl1bLJIXUHv3+eDrlYEYBWhB8RsfUcP5xV8yHbSGRe4slg93Lhvjgg61kbNKZPiKqD2R7947sAZOiHZQVRdhQVUJHDvArFW6OZiNa78N468dvC8HihkWMm2AqyD3j0G3p/Ipo8ugLkgSrtYYb+n7e2Iq3+nxgf3Gl1XQtV3+vvhaRIIaBmIS96WyD392CDNQaCvWQg8l1AkV4cfv1wIdJRKSVViFrUyRMfAkgYQRFl4Uk1IgcahTiNkr1rBnMKJqjkdF4gayvE99bevdhcZ4TFJBBOrniwK7j1NH+MXizssuh2ykxG+kLoB2Gx3PH98IVMWUAcyIJWJ3bshifHajgrQRx61VJdR4g7jx48NsUjz2YMulcpK2rtDXIqgV30DfD5Yl5M5IShMCs3IyFiwrle2EKIMmJChjhjAriALrnyOCtlAopY9EQFlxVfLFQM/1gbRlWYC61G+O53uz54FLlOkXfVE+WBFHSQx39+HthCmliAIIOoEb3GSa5XVcsFMsgkIVmZx+QMNhWERlOkeq09Zl/MIWI8bvjjhks+oIOZyg3oqsRXfzskfzwxIGJJZWYkPHuLAJj4nlt974K0U6sqaqv8zGr8tsBePP38cIK8AEIr/7CxgByfSEjf8APyiMV+LqHqvEat8CmzCpY68wCw2GkLf0/TA5EjDqozK6uK04O3phd+js68J05zL213rgJ3rlZ+vj4UHMdHZyIavxwDAigsSg/Tv39cIUxPDaMethLgWCfqNx4Y5cp1ilmQqd7WM/Y+uEjls2oAOezD0T/s7gea4g5LMaTpzMhcGzZBBNbcBwrkO7FhTn4FHXSIioO2omxXlgYyIV1Xrpke+Go6dvr64j8HnGc6c9KHPErQvYbcPXkPDELlekIja9JMiUVIMYI7+AP8+eLEqTlCn93r1Kn4WYaV5XwwOQPYCiOUc7ofO6+eCKOkF1ao8rMBsXAaN6vesVkzhjRjPBmESqEyU6jhzF91b74FJPHpVh1JAugA92fS8VmypUFQ9gimEq6QPK9zjRTNLOmqGdl0i7NkD0B8OGLyKzwqXR5D/vNAn6VgrzrT/h2H9vqyCBTkMp8ydu72wY9I6QVzBDsRwRl3rwP1xrRQF0Z2iaPUfhat/8+eEcxk4lTq1y5QnYaBo44gDJn4W6NzKtlypaFlF0OR7tvUY80zAhiBv5b/fjjbm6Imy2VaVc1MFKkdUdVL5ADf1xkP2ewB+a2Pd9+uO3jxy716J8vLDlR2Vu9RB4gnw7vPH0YGZTdNqI4LV15V4Y8TmnHUt2qtbAvhyHlwx6uebPA6UysN8LaRz4c1xnybcxYZVMztIFZSRZcgL87xSZZZELsEfTW4a2vz3xln/UNIqXKxlybOhmB4+IvHJlulaYrnAoIsCPLj5ce/HFsSaQBdR6w89RFUOPLC2ZzKgiNUiITcmQ7L/9vA4DJkXllUZifMNtwMhX5KB+nHFZOisnFJ1P4dA7r2i5J+TfrjUDAzOT1MZMwAV23ZSt+HPEx9IZd5AC+WYjbUJVFHfkOeAP0dDEhaKKAB9yBEpryI2xSNnQhHZmBFadq4+fHAElz0ImcGfUymiqkX30CNyaPLCs2bSQDqkLoTZOl2YDzG33zwVc2ANDTujEdgdUQK57/fzwSPNNqULNNFqFoGpl+XD64oDFn6OkpmW1mqVRt5g0fT+cN/jF6suuUzjAmh/aCEb+JA54JC/9wmXLTvqHFQDftX2MQ+ZRc0QI3NnZkgAoeJ1bjBA1zuYRyIui8w8Z2DHQPmDipzmdkY9VkqDXpbrAQD8/0/XDJlIOpY50bb4EUA99do4l8zJNCwZHTz2bjVjesEIf/wBVwx6iNADZczcPQLVVjs0vSLIXkeNFvZkW9r4C/s4aWaLQFmysuqqJLLvXee6vHC86orHTDCQ+6gqdR8Lo/fDBSsX41L6zPogI4tFyvxPH7rF2ykszahncyQQf+WqFq7qC7fwcN5czkBKkjQgKQQqup7xQ28LHpgbQZjWWQsy8wy2R4XqHD1wCjdGwiIKZ8yaG4ZXBHdVA77+PLHS9HZeDKtJIkkincdYxY0Bwq+G2NOOKQmpGCheARa28xv6HAHJkdYpC58AHFi/Ajf78wzlyWXaAu8BQXtqN9+4vh/jBRkIFCHqh1hNdtAdrPO/v2w/DANZCJ2SbN2SRZ348+/EiDLxKRAixHamoG+e3v74DNXo+Qp2QAp5xry5e374FFlXiV+tj+AltT1R+e2NWWNz2ZNZscWUfd8OfPAXmggjKMcvEwPaDkArXMc/vhihMZaOm0It3ep+X74ZUSMSxpVHxAbX5+H8YGc9lu2mtiTwAiZ9XiCNv3wGTPyN2IY3eJuAlbSvjXH288BpRj8O5/tiyLVm2N+n1wQSQysXIhZlHIcd+F14H+cZEcmfKLpGXVQx3ZCf1+mDRjpBYjD+IQOBq0rBx7uI+d8sQbTOz2I461b6gOzty4em2FmLjX2gvOyou/T73xnLN0jwLKw2Gk5Y2Rz57emDs3SZq48rtuSIyPTj+mAZEp3SyHJ2LDbz4eeCCR0cj8QD4BgeB9MZ6zdIA0UiIPZW1og8jYbh4VeLCfPGj1MBINEvIaPLuNYgbDuSQkxJUb2LKk8zeKHrVGp5aWgPg44WebOqxfqsseWkSmyfLT3d+Kfjp7JkykRXmyyD9t/blhFNNJIopJw1GiCp39sDaRqbU2vbdLJFcOG+FHzWcEq6YMuW4r2yBuO67+/HFZZ5ygLQwuaO4kI7/AA8vHbFQ3GYzIoWg5A7I4Hz34/e+GEd03IVwNwVOkjwrfGRHPmo16pYkJAs9okA+3zvExZ/MrLqbLR2D2VWQj3sDf7rFGy2dDqxcds7aSbs+os4A2ZRWJ1DbgVN17nGc3SAlAV8nLG9i7YFWA8Ab/wActsV/1KDqzqjkBqt4/lf+MCtOOZVUSFUNG7uj69+ChonUEkNd7ijXj4V+uMM9IQENvpog20ZFcheCp0lE0IAkiZthp1b8sSFPZnIRzr1tQkgfGo7XuKwhJHPl2/sTkgcUlbiPD/PdgyTrIAwoA8AAG3Pv74O2ibUShm0jUWpTv5EDApWLNyImspmAoAGpTqRfY38u/FznYMwAUk0yVQAovx+WCSQxyC5A0RBPZKAfscBlyWWzaRoHWRE2ogmyOJ388Cg5zLpHDI6yOdKE0W1A7cPHHjpXMgGg9mxZ4A49VL0cmWLdTI8RN0uo1Xd2rPpjzCwBM2sRXbrQASaO52+V46+Nz7enknE0fa+InWa51sPvzx9BleWQkdSBzNg38z88fOTl448udTFSdyRj3ebzUyAuqwBABS0XJ57UQfvnjPlz6awWPrmJZIg/LUSePzxSaHNHWXnjj/2q+/Pc7ccZ7Zyaai06xxkb/wDDuCN/EVgEubmLBY80znbdY1o/qOf845NmZMnMxDrMhVTYYgi/vx78Cbo6MMpnEDsDszkGvWsQ7uVWT8SEKjftobN+V938c0Z0W3/FZiSRdXYVZH28q4bHuxoppMuiM7LqS+KqNQI86Ax2uGLtyKHNbO7VpG/tQs4yliiZzpkRiLNFHB8xZO/jxwwmTyylAwDGuUY1em25v54FNN0hlQrDrYKA2Dut8a4jxxC9J5eA7MgUDYdSX2vfbesDMSp2Ar9UT2lKBRvz419cUi0HMhTEFUi7NfP/ADgjSPTEKMuqOTti6SJ6vn7ee2CzdKxyKGKHtGwerkUn1YYVhjMJ7IS7s9XIAR388N9ZNbKplL12VEvPc8FwTQ/9SywjUPIRzBjgcaT38P8AODRZ+AnhndZUXWXIonxod2E+p6yRZHVXO/ZMxvx474aSKXSWmjiXawGzDA4CDn9nVoswTXaDQu1eo+/la751CzKwfrBX9v8ADsbO/Dz/AEw0XdowrqqXt/be6HjdYXmSUi0hOsmtLSaQa4898DCrdJRugqPMqu4aoiCOfAj7+eOPSsjzKY+uAJ0qzaQT6b1eDpHOiC4zGw4MSCWPthNhMktLDNrbcPHJttWx/wAcsFX/ABGclJY5J2riWk+Hw7N/fyq8+cnVlEagFeyaY366RX0w2sc0qAsr9aRfbBJ+RoceX84C+SdWWRnhRBwEqst8eYG58flgAhswGK9YF2v/AJF6fCyQe/fwwCTrNDa83nG3FrHpUrW3n98caPUuh0HMRaCSNIXY9/P9OWBjJqyANmFLVuxNX38MAi0CzbT9e8Y2GoE+J5+/z7sDMGXE6kQqNK8qUjlZ4d3fjTWBEsSPYQ6mGjbwu8VbK5Ca2pQ+9MTq+fpzwKzZJMvoaUoWJNWabhdDe+XLliDmNUiFWh7Q1ANKFDfPfnhmfQzLqiaWtl7RG3mK+uKQxpDIphyo1txDSGifPf54ovG4XQepQlhQVGNbeAXb/GDdXKWBDaASBTgAHl+2APmuqnVRlmBK79WRQ8P1x3XBIqkzLJfBdPxVy436eOIHIkYxdlxoJphHz9Bz/bBVjkRSTOFJ/KAO73xmHpOJAkaRM7DYkWxr14csSOlG03GkhdgLAVQQfI+fLAPuJnLdVNR4Hs7H5Ygx9ImPV1iOp5FyeGEmz+ckIYRSE1RUMF2O/DFDm84jHqsuxGmizzDfzvfh336YB45fOspZitgbW1EepHngTrnNLU4FWSetI53tWElznSwNvlkq6BLWb/8AaP1xV83ntK6sqxXgerc7WeIsjb1wFnGYEq025+Fi/GvPx9MVljzhJdjIymgSp4+AO3thcTuzFsxBKu3BjZN8/E/z3Yo+dgCAGV9RJ/Lp35csU08EnRgqnbvZKo8q2vvwYtmGUaoUlJ2BBux4WD9cJRZtGC1MoHME0b9d8NjOGtRZ1odo7EHfjZse5wSgGCSQMDGNzvYJrzwq0bwggRgDjsKr9LxonNGZ9FhyQKDgg14Hfn9MAmmn1Exo1/mjZdRH74ISETAGkK3z1cTw4jFGiZmAdiGrcH9MFzGYmWQurKBXI8D3YXJk205gKGY2Ca4ftfrigggBF9WpZeBJ+++sGUlp2GuRAANz2t/n44pA8mXUAdWa31Mdz+hwbU16ag1c9xY9ve8AV55o0B6xGTYaSStjw3+Ve2KnPJoClZiK4uwevQb/ACxQqysTIo3Xam1X7DFIxHKq6XaxVqOPHxGIoWflTqDHHOo1aqLbXfnvjDJZ87lMxp0XKAbG53HtvjbzcWiMSAqF1cWW+GMcqschAU2WDBzxu/HxGOnDHTXnkkQqiFaJ3BH2MfQjl4mIYiRieALncnwAx4KOAT/ECLWyWFUOQ8R/O+PZyLm5gUeXTbbMihT3cTeJ5fxeVpcnGwqViSDVNGabbxwJI4TKoWNVYE79YFH088Cmy2dlaTTmpnAG/wDdCknjV93r8sK/gpZpf+JTOSXXDMEha7/pjlmNVtrFEULl42PFF1g9/wAsZ2bls9grCANRABI8OR+zzxSHoiMTEiTqmIG00ln3v72wLMdFIoZiVext/c8efGx8sVDUdFR+JnWTbYFm28+GE2ljjTTHNFGvBgg3+d0f5wA9GxlVYxR0BxLcKJ23A7zgRy7khSsNgbFQbA8OXzwUZs1ARbywh4xpbSRZPDv+f6XgEfSEMUTFX7A+IiOxv3Vx9DiZcr1Z1Bkv82hd/p+uDwlkcSARoDdh1r25XgLLn8swCx5vMo3E6kNcuAKX9fPfFG6Tyn/KaZ3AIslSPmAL4eOGTAzr1sZQtseydQ+/LFU6PlkjvSiqPhUNVe58+7ADOfj1f32zMim6DhmFb7fTbwxK9NZdYdSShQNyC53+xyrFxlSrh5EYFTdhEP67fL54sYoiqN2mS7vYkfd4IiHpPLGINL0mAhBITVx4Dw7z93hg5mJmVEnio2Q1kmwOFX88LGOJdllQK1WDpU+RJI+nPC7ZKItTtwFbLfjysb4K0FjckosketgNVKdz6XgBSWOcg6dKtsdyK+x3fyo2SiBJWORCQbKMQSK32HL2xy5aYPSPOq2NI1G78jfdgrSYq0Y1ug7q1Am+6sKPFrcNHPIJKrSCu98xd+PvhWXKsZTrbM71u5agfbw49wxb8JDIKfLyOpFlgp4e364IYMkMRWnctwIam0+RA48cVOYhTZpz2vyOApHrttgQ6MymrQI5EJP+2q+fhxwzJ0XDEFp0J5su9j7++8BP0hk49Q69Ws1xauPLfChzEbsf7UjEbBhd361eDh2RyEI0Ghdg34VWxwLNOsisDIASxBI2I29uXzxQCTNTu1Llg5BJFkCvPv5YpNLNMml1iXULUtIxCjnsPv2xYNAb1SsVvcLRrx+uCyRZfQWQsX4jhR+/HAINHMXa80wHxDqhub+/nifwqNGZOrY7jU0m47saUR0gU6C/iRTe/j988DlkdTZlaOjZWMXY76/jA0IRRsFErsh/2rHud+WJmeOJFQrM23O9/esBLwSHWYppHIBsADe9u77GBsOuY6peqAO5O9ee+3r44B+HQ6kJEykcQdr7sUaRhuIi5riFFD788L1Cr9WM0Dtt26JPD9+eIjOW1KxzKle7WPDn98MA3S6RxTbbs1frfniP7Bm0tpZb233Hvjoo4tPWDMRxoVBIQ6gPMisGKBQtZgqwPAnf0vhgtQ0azLSFnQbN2dVc643gcuUjMZBRgwXYMav0IGCoJjqKSxyUNjpBJOBxyZiNqMI5kb1Q9bwTSpykbApJDE4u1N/tgU2SjKOYEcMdrUbH1G/djQWSKRWEuXfgfhNj5Y4nLdXGNciUK1S2Rx8axUYwywVyuqVSK3F7eOJMBCFxLIx/MbJI9O7Ggx0dvrOHEbi79DiZ3mENEqa2GxI9RgMLMI8j11knpsA2Jy+XEtmqYE9pjufD7/xpNGWZmdVF9xr0rEajl6OkkcQKrTz5DfAJnLWxGqSMDc9qvliGhI361pGUcGax87w3G0bBndYiCN99PDgKsC8Vmmy96NDFuVG68tv1wATPKkYZ01gmmCADb19cHhzEGYOpZNMpHwnY/fHhgPVFVpZQpJvdTw7sUeASEAgD/aVJP1/fBGhONcbAuDESFL81FjfbfGA4OhZBYo73xHfty+XDDUk2YgW3ZnCbhmPEd9cuGMzMSMqNB+UNRBFd49/IeuN8pr0sE0kOmAUSzUtjiCdvv9se/nKh2UzKWU2QAp+mPneXy7SwdeWBJsorkbfsMe3n6TyqM2vNbDejQPucTtcHZ44yGJUV8QWQn3oYz87NGxIaJTsNjqCnyOKzdMo1rHmJnrY0uxFcPPfzwmOmHQgRxMRVadIBPfx8vHGFM5HNXGFSIqCdgy3XfveD5gIYwDJGS4BVXW/c8cZ3+q5mV3MMIjYVwcLXcLHl3XiJJ+k3RQIIBxoPLqsfPw7sBoRaV1X1LLxGlha33mtueAzypGWKJGxJJPa248theM4NnnjYsMutsd47OwHcCPEccDXLZrrCGkQjne+3dviK0kzBc2sYRifh0VZ8+eGIpFl+OkPI3Y+fPh74x3y+YA7M8FIbGpKJ8jfn34HozLgEyRJa12FJ27tycCN3XLqAOWvuZIz773tw4Y6Q1ICUMfeWDA+9jGRG+cDkjMgqTS6l2B49+Gmkndey0S7UQFIb5WB7bYqHxmVSMdbIKqv7kpC+1n6YWHTCUyhHKqdmBvbv4Yz5HzxOpJETSd9RJs8Nthhb8NnixOpCLu1DkX3AffPAb34+JmAgLEk7hwoG/ff8Ylp1jVdo2I5d+/eMYf4LOAAddCSP96EC/DBD/qStThG7vi4AVXP6emINF5zR1RRhK7RNmx74E8kQtixQVsyD+MLjMZrrWRoDQ7peHfscQ2YdQWfKksao9k2D41x+9sFHE0AoLmJU5AEjh64vJmFjQGSQOCNmoW3LiThY5kAgNkszY43GKOJ/FSMhYdGyWDsdKqKvz+VYobhlVlRihkN3qDAe4vf2/bFp8zIi6TGwUVXLieYHHGeuazm6mERFhtqO58dh5fe2CJJ0kQzLJCE3to1JI9zggbyuH3VQe8sO16EDx3wBkMx0EAcSNRJPj/gePdjmXNSLvIWbV8QjG23HjwxZ0zSqS8zrVbBAB8hgoDRvCqu6Awk1QA4+3yGLRgiMBpVjIqgI7Hj98cLSCUBtJbS3DUQdXuO/lheRHkYFZZHj8Wvn34DWaeFIwHnUEjVWrSAK5d2M78XDLMxiR5NQq1PO+OBJl1sUrSEnhpLV97e2HEyaFACVVLPxWNj5e/dgBSnMzOFOhULUAoLUa3vz9e7B48tGV0yDrH20o5JPseGGYIYIkJNmuDKDv7m8F61Y0TSB8XaRt/cYKTOXCqxGXCx1ZoKL8qxXqYgzO0EbONrKWfM7Y1OuJjPWQxE1ZIYWu9C62wKPMQjVTuJBu3D64gxcxlcqj/241VtyGUUR48cUEelKXMtExrfVQPpeN/qcs+9ajsGJcCsBmTLgAhz8O1EUB7fthRmDMZuNigzcT7gf3I6+hxKZ3PKojKoyjYlHIv1OGJMvCygfDt3isKSZCSwysXvkPTfFSCN0lo09dE4scaDAevljl6Wy2ksxYrflW/fti2h4uGnQaolqPqNhiphSVqaGMq18VvCkHOdy8ql+rV1G1BgcVEkaFTGHNE7I5Hy/TCMvRmRYAxwFe4K5Feg3OAf6XGzWJGEnEW2x99/fAjQZhPZVtYXYL/t8Dz9MDSSZDpWT4rtW7QNfTywmOjdcZ63MSg8iHr7GJkymcRSYsw0i8w6j2BH64qHJZmUJURduK9n34ViryLNX4iH8tqerAPPb/OEfxmajXtZUlxx0/sMFTPxSL/ebqyNtDJWAO+WSNhJEZJOzZHvy7sdEhdSD2EG5LDTfofvwxRZcuzAa3joXqVhWClJCxdZdSje32vAJ5uIRht1YVYVfHly+WMjNnUHkLCwTsvG/PljV6SddLEl04EtRIHl748nOkuYJIYFLI7R3x04xjrX1LJ5NYuidyQQoAZhtffsOH3sMapWORmVTEy3elTuPv7rCD5herRWbUGIrfle9nyxuTOXXqxIKKbkoKxyt+XTcZv4N9Y1CqFqwUXWJlybUNJBYizVbe2GupzAl6zWtd6EV6b88Dt2JdjWxumJB+RxAsck6CltCSQb8e4kDER5Ulzrnj1Hs8ez/ABhuODVGFaM0eJRNQvxNYMuVy+XYRs6L2ezqQX6b+OKQkmUN6ZpgzWBuSP03/wA4q8arDbvGxI3C2CNu+vL+MGlbLwamjYtYoEtt5bA4hp8sYlkaKTU24Xme/fEq5hNMot2S+/LW29eVHA2iRX0imYtxYb/PDT5nLwo3Vs4F/AbG/d3YVbOBXtFU0aOo2QPqPbEqxaHKq0inRIrVWkA0TfLbfD/4OQDS2XmKNx2vy+/3wrlM5p3uKl/I2448rH3eDfiy9KVjcg8SaHobxam4h8rIoL/hZ1req5Yg9pQGVw24JY7X5Abffji65piGXqFXkNJNEc9rvF4M4IwoCOQK2WVhXpvfn/jCkJqUSR2cWb4mxW9XgwWAdsqVBFUWPvhmXMxaLk0Jvux4n5D778BTMwoR/dZPAxrfHgSDhSFzHlur7KPoFb1gqZaB2eiyrtx2r3+/LDAfLSyElx/20Bv4En64hHya0eqMS77nS2rfwB+7wIGyoTfX7D/qF7e3d44GypGNRnHHYpvXhjQSXKCIglVLcAR8Xz7vDESZhSQtKwP+yO/0wSM8CJrCtM17sWuj474mWMR2wVyTwbSKvnyww2YCSAKEFitVV61hZ828jysqSAg8VvVfLBYEZBQYoG4/lBDeeAksxYMkWnwWqO3HBm1OHYxOWrdtJ358zZ3Pywu5lCmo5GK7AslDv4154KG0QLAJGqVVEnTvgE2XaNyTVtx5k78cX/vODvMSxuzvX7++J6kybssoN2xLAH13wo5UdyR1rPseAo/TxxdShYRk2CPzeXh+uOGVc8Y2viNRJo+VYsMnNRIAQ6uzpvv8rP3viUgsapAiGLSoU0xrh+nLDDMi5ZgZjXPS+kd10N+7AvwE4QKZO0N9JjB9NzRHAYEMg8smoZmSyKABvh5bAeGFWJ/1MaOrVJBlwR+U7+G/HEQ5rLOAXjiWvhY7fLAJujnGomVrJN1ZNcxv+2FVV4JQqFDw4rRPLeuf7YEbXVIV19XsQDYOw5c8LZjS5Wy4A+FmYN8uWF0kn0anhZz+WzsPbC0pYilh4bi34nCkGIidDU8YIPZ7F7eeL6AsQKSoPED/ADjIcsbbqJkf/pJJ98MJNW3XURsFa79ThUh+F5yz/wBlSpH5AVP/ANdjgrLQAkiZb+EGz9P2wurs3aZ6AH5b1fP04Yajl0oGEzhdtqPzF4lWKSrHoZAQpHNW4e+AR5EhyBIPAg2D8t/bDRkD23ZcE8F+7wIRZZx2WZeekgj674UirZYqpWSFH0j40NHyxR8vpqhVcNv3wRgwIVZHANdktdYkDMyJQjDoeABo+t4tZhGTKUb03ewIOE5YAwIaKze2oWBjVZooiFkhYGtrXniD1T3p1D/te/cYtI8/+ECG4iYyOBUEj58cXWTMRmyiy0OKWG9icbMkOs9oC+O9g9/dhafLsQK+HlW+LWWVnM2JIigGmTYaXA1Mfv64wuq6sOrOEHuRj0ebyy9aiKU3Zaah+uMGaMCSQEN2W3s8PU47cfTHT6ZPGqJLIvZkSq7iRXPG5NnFVqYBW0r8J3898Y2aiKRswfeixZSB9/xjSmyRXZ5KCjvG/njz133AMxnAYyNB25mTh6/vhRektC9mONWB5qHIH3WHHyOXPaIdmA2vcennvgqQRRKTTRow5bH5jfEpGf18kimTq5LPNQdP0wu0OaabfSKGzMwNcd+W2NnShULErSOe8UfrvgTNulR8NzdGjhVjNbL5uQ2zRuBzMd1XiP4xC5LMP2etGkjgqke2+NZYZZWNjrPAkivXfC5yo+JNKvxYK917j6d+JSEz0eiWjqTtsSxAOOTo5VB7PZHFq8OWHwhFlyJABvo3/ccsSt6l1q1AcAaoYixnJk4FbQ0cbAcBpG3uL78Gk6OyxF6EBqgDuAO7jh4onZXqxZ4atzftvgyxRMo7FmiOyCKv3wGWcjAmmkcGqEiFgAffAh0eIyxZ2NbXqZb9jjYeFgL2utrXUPlgDGMqiOGDDgFBFj15bfLAjMbL97Sm+ILE+1+GLJkQXFGbUOGlixA7h+2HDLl4j8cd3dN2SD3d2GMvLE8YKOCvG03A9j9cVGP/AKerSsRI9/mLuxbv58cMQ9HOoQx9YoPAWQT7c8aDLlpZhqolTsQv1qsWKIoZUEYFUCoAP64VGd+Dnh2SWUf7iJSo9d98EjycjTntSqzjhufaj93hk9IyQuQGjobaS1G/vuxMvS7oKE4jDcAQvyuvv5WgUfRMUJDASFxZJ02R6ncb46WRYiFEdaaAa1Pl7YXl6URgE/FMy0SQTV1yrCrsGNKjNtsW2sbeA2+e2AdERaRtSEgf7BtipT+3tYvbka/bCamZX1HYVsura/L3xDyyv8KCz+Ysb9vvhiKM2pU/tqTe+7ihioL6TUKrtzN/MYEDL2QBrIqxVXi4mzGxF1+YLv8AXEKhZZtd7Ct6s4I7sVpmq/EnAGlkDWFO/HrAAR51fhgQzGZ1AOFFbEXY+g24fe+LCnorkYWUVRzZuWNEKpRVFCzttXteMBc9mYtS6kYVtyr3xX/Us7ocB2bUKZhHpoeY4YsStyTQzaUYkAblWFH98JjLlrQdo2CQFse+Mo5/Ma7YqdgAAm1YYXpaZyt5VJSDzYUK8NvDCFPtlZnvWo4eGw+zgZiBkvQDvVkg/phYdKRE9rLhGvgF7/Gq+eKSdJxdrVBJfIAn1qhiLTHUxM9LoPlw8sVOXDoNMK6eQu/84z16UWWQgwu3LslST5g4KnSUOrcMm/8A6YWvUVthNKu/R0UkR7Olu9dtPjgDdHyrWnMS78e2d+7Fpek8umntubPFVvb1xD9IQpXVurk8QDRHmP4w+T4AzGXzsa9mT9f2wFcxnEWnhL/9jEHjys/PD7dIwMu+hlrZg3pwxXUCKjIcf9DD6ccWhaLPGGyRPGN/jGxwymeWQga1O9GyDeLbGOr0juN1gEuShkpgsbCuKjh4VzxKkO9eCpKFtV1Wr9MBZ4pGplA5cNz51+2E26NRk0gtXddEb92+Btkyhs5hl/6tP34YJGlGrCPSrVY43Y9MLm+RQk7Ea9J2v98IyjMA0JFdQTwPD64F+KljYAmx4qCPfFQXMwlyrbo2q6Lgg/pjz0zATSgLR1WNvTGp+NlaZQ7R6i4AIbYXw88ZWZJM810OPMk37DHo8bn0+qylJY5iyliQeyOYBNbY2ZAnW1HpL72VGMbM6ospPqHbZTdcBhrMZmUqoRYtTCwWAHHnfMY83476dOUe7MVjuvbCrmOGQCTLgCyo7XAXz5DCZnzbKA08aFRRUAMfrhWd5H+J1IPAVw8h34DZj/CITRAJ306hv7csRmczlUIqRF32SQk0eX648/1pcnVIWXcHWxo164suXBXWdlv8tDbAah6SgktRONYNEI3zsA4HNmMrIhSRZFviHU0PXT5YUEehFOt9JAFKSKwRIQVJSQgg8rB8QcRXLmo+sKAEEDYxxMaNb8fv9OlzgKkCOQ221pR9bPDBEj4RhjpO9saPsfPA2gMekql+R/jEUuc3LIFP4c0TuC9EDv4788MDONGD/YlFDY7NXtgAiIbtAql1auAMHa9ZojjVH+eGKheXM6WDRrOLGy6x7134WbOO0fZy4IHAMxPrtv340mV2AbQZCOFU3uMLpFFr2pX3Olxx+WAV/GTkboioSKJvfkBxxT8RmaCpINB20qDtv7DDn4dNWl103zLlQfliwy2halA3O5L38iQTipSSmebeWZ2ocdV+/DEs8qlerkGgcV1Ve3jwxppHAKH9tyu4U9n6+eBygbWrUPzKQwUe2CUhGWYqzi63BaQmvoMcuWXLsH1R7ml/uUQPlh9SAxBkZVG5ckDl7YrI+R+Jp0oUSJpFPLwwKHHGABugvg2ofuMHQPQop2STqI07d/H5fYWjzMMA1RO7HjUaMduIG2DdbI1N1cri6DSVw9eHriwqWzrqGA0gCu1/AwBp7Gy3V76fbjw7vusWLZlZmZYAtg0xlXUPTv8AfFC2c0F6iCXdhtR4d21jCJQnlnLKumhXdZ+R+uBRlgCBwNarQgn5/wAYu6TSC3nkAbhojVa8brFkyyRyUJcyGPH+7dnyrbhiwpd0djrEZ1atQpRtw/xiwWVnG5Q89VbYeSGExtckzXuw618CGSjOytmNCj4RKa+ZxUL5eAKyXJq17ltWnb0ODlNKNaCRfysj0Bd3xG/ucQuQNFh1+gn885IPoBZ98FzORSMjUW42QJCBfvVYDPNGaoiGQ1e1k86+Q5YP+DGkUFQcSDtd/Xn3YKcpwK5iYX8IEhZR4b37YGySISPxDMvGiwv5YmqDNBMyvqEJHfvhOZDHFqWXRYsnWAB5XhoqYWLGSTddwh/jCwiUMCUo8QS36nEwpWWMsR/epzzLgj023xH4eSu07MRuGCk6hjQEaoupAdR3LAb/ACwJVkKMdZ1d7LWKhMwyHWZX6sjn1de9j6YuIyQCadhserIv2s4uJ3STQ71wsrtfhgDmRiuqSKQcCWG49cUFeNCy2zUOOscMCEDxAPFK0dbi2IH64HLm8zESULOOBDcQO/fesXTMfij2dSkjiFJUnuxCiw57NQUH7RX/ALT7YYTpGGYkdgSHmdr9v1xmtAxtkpyN99sDkl7IEsQXUeBGEK3fxoFRhZCw7W6hh8sUbMGWldXJ9VH6YxI81LlnIhnK1XZrY+/6YKnS+ZADSQE97od/a+OJ66vs1S79pesoFQKKA/ZwvIRIKpm24qoN+OAxdLKyHrDI68kY7H2F/wCcVmzCohWOMixYjC7G+d1hNLhTMZfTNCWdlKsGPaq6PvjImZTmZk52QAABRvGyjGVVZ2UOWpFs3xG+4u8Y869VNIz0vGr2v1x6PG49vq/TJaPJ5lEYiw6luewOCi3hErG2q7oDlfdjsdjh+O4aZePQeyPiIOw3xcZOJsuZO0DV7HY47HYypHX2x2VsgC63G2HYI+sYa3Y6hZ4Y7HYA34SKJOyXA03Ws+GKSp1RCKzaQF4m+OOx2JoEiiWSjYoE9nbvw08fVrqLdYT/AOoqt3eHjjsdiBSl6zSEVRZ4bYCZWWcAAdkkDwF47HYoZZmKSOXOyggDasISOwGokm1Bok/fPHY7GsTWYekZ+sVQEFgGwPXGkivMyF55PCqHPyx2OxWVJIW60KJ5VocQRfGu7FjGXXQ8sjDjud+/HY7A0GTLRJR0K5HDWAeZGDpI0cqhdI7N3pHhjsdiIOovwtbOk1fLlg7QLCF0lu0LN+fDyx2OxTVs3AI0Vg7sSSDqPiP3xnZnMFJtAjQrsdwfHHY7AwOZSNw7DUtnh4/thVpXRGZSLHZ4cRjsdiqMk0iirB3rdRgnWOpHbJ1KSbrkeGOx2IBjMSSQiUkajxocsFJJy66t/PHY7AEhAkk0kD4eIHheEs05EkijZUGw9R++Ox2ASWR5WILEURVHFGJEZI8T9MdjsXEQjsJFSzR8SPpggjJj1dY/Dht+2Ox2KhGewhayT4nCssrdco2NVRI8MdjsAQsREGs2pA9ximUiQ5vTRCsgageBx2OwGiouEamZvM3ik6Ku4HG+O/188djsZCuYysTQl9IBHdtjKMjKsgU1seHhjsdjeA2WP4lFd/iJ4jF4JGlmMT9pQC3Hjtw8tsdjsXUEWQuYWaiTIF9LrGPmRcxN7770LG5GOx2Onj+2O/p//9k=';WOOD.T=new Image();WOOD.T.onload=()=>{armSig=''};WOOD.T.src='data:image/jpeg;base64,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';
function drawArm(){
  // A model of the real pointer: cherry box (screen and button on the south face, north light at the back),
  // white light ring, black turntable, tilt motor in its black holder, round hub and the brass rod.
  const w=armC.clientWidth,h=armC.clientHeight;if(!w)return null;const c=armC.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
  const s=Math.min(w,h*1.1)/11*armZ,cx0=w/2,cy0=h*(BIG?0.62:0.80),cyw=Math.cos(yaw),syw=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const P=(x,y,z)=>{const x1=-x*cyw+z*syw,z1=x*syw+z*cyw,y1=y*cp-z1*sp;return [cx0+s*x1,cy0-s*y1]};
  const Pv=v=>P(v[0],v[1],v[2]),cam=[syw*cp,sp,cyw*cp],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const add=(...vs)=>vs.reduce((a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]]),mul=(v,k)=>[v[0]*k,v[1]*k,v[2]*k],depth=v=>dot(v,cam);
  const L=[-0.35,0.85,-0.4],shade=(hex,n)=>{const k=0.55+0.45*Math.max(0,dot(n,L));const m=parseInt(hex.slice(1),16);return `rgb(${(m>>16&255)*k|0},${(m>>8&255)*k|0},${(m&255)*k|0})`};
  const C=RED?{wood:'#8a2a1c',top:'#a33a28',black:'#2a0a08',ring:'#ff6050',brass:'#c0503a',screen:'#100404'}:{wood:'#c08a5e',top:'#d6a273',black:'#26282e',ring:'#f4f1ff',brass:'#d9b45a',screen:'#05070c'};
  const poly=(pts,fill,stroke)=>{c.beginPath();pts.forEach((p,i)=>{const q=Pv(p);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}};
  // a box from a center and three half-axis vectors; only faces turned toward the viewer are drawn
  const box=(o,a,b,d,col,extra)=>{const F=[[a,b,d],[mul(a,-1),d,b],[b,d,a],[mul(b,-1),a,d],[d,a,b],[mul(d,-1),b,a]];
    for(const [n,u,v] of F){const nl=Math.hypot(...n),nu=mul(n,1/nl);if(dot(nu,cam)<=0)continue;const f=add(o,n);
      poly([add(f,u,v),add(f,mul(u,-1),v),add(f,mul(u,-1),mul(v,-1)),add(f,u,mul(v,-1))],shade(col,nu),'rgba(0,0,0,.25)');if(extra)extra(nu,f)}};
  // a cylinder: o center, ax unit axis, r radius, len length
  const cyl=(o,ax,r,len,col,capCol)=>{const t=Math.abs(ax[1])>0.9?[1,0,0]:[0,1,0],u=[ax[1]*t[2]-ax[2]*t[1],ax[2]*t[0]-ax[0]*t[2],ax[0]*t[1]-ax[1]*t[0]],ul=Math.hypot(...u),U=mul(u,1/ul),V=[ax[1]*U[2]-ax[2]*U[1],ax[2]*U[0]-ax[0]*U[2],ax[0]*U[1]-ax[1]*U[0]];
    const ring=(cc)=>{const pts=[];for(let i=0;i<32;i++){const a=i/32*2*Math.PI;pts.push(add(cc,mul(U,r*Math.cos(a)),mul(V,r*Math.sin(a))))}return pts};
    const e1=add(o,mul(ax,-len/2)),e2=add(o,mul(ax,len/2)),near=depth(e2)>=depth(e1)?e2:e1,far=near===e2?e1:e2,nax=near===e2?ax:mul(ax,-1);
    const X=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),half=l=>{const h=[];for(const z of l){while(h.length>1&&X(h[h.length-2],h[h.length-1],z)<=0)h.pop();h.push(z)}h.pop();return h};
    const all=ring(far).concat(ring(near)).map(Pv).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);c.beginPath();half(all).concat(half(all.slice().reverse())).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=shade(col,[0,0.3,0]);c.fill();
    poly(ring(near),shade(capCol||col,nax),'rgba(0,0,0,.3)');return {near,nax}};
  const BW=2.4,BH=2.44,TOP=BH;   // box 120 mm square, 61 mm tall (units of 25 mm)
  c.lineWidth=1.2;c.setLineDash([3,5]);c.strokeStyle=hexA(PAL.ink,.18);c.beginPath();for(let i=0;i<=48;i++){const a=i/48*2*Math.PI,q=P(4.3*Math.sin(a),0,4.3*Math.cos(a));i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.stroke();c.setLineDash([]);
  c.font=`700 15px ${FB}`;c.textAlign='center';for(const [lb,az] of [['N',0],['E',90],['S',180],['W',270]]){const q=P(4.3*Math.sin(az*D2R),0,4.3*Math.cos(az*D2R));c.fillStyle=lb==='N'?PAL.north:PAL.ink2;c.fillText(lb,q[0],q[1]+5)}
  box([0,BH/2,0],[BW,0,0],[0,BH/2,0],[0,0,BW],C.wood,(n,f)=>{
    if(n[1]>0.9){poly([[-BW,TOP+.001,-BW],[BW,TOP+.001,-BW],[BW,TOP+.001,BW],[-BW,TOP+.001,BW]],shade(C.top,n),'rgba(0,0,0,.25)')}
    if(n[2]<-0.9&&dot(n,cam)>.03){   // south face: the screen and the button
      poly([[-1.35,0.62,-BW-.01],[-0.25,0.62,-BW-.01],[-0.25,1.28,-BW-.01],[-1.35,1.28,-BW-.01]],C.screen,'rgba(255,255,255,.25)');
      c.strokeStyle='rgba(220,235,255,.75)';c.lineWidth=1;for(const yy of [1.12,0.98,0.84]){const a=P(-1.27,yy,-BW-.02),b=P(-0.45,yy,-BW-.02);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
      const bc=P(0.85,0.95,-BW-.02);c.fillStyle=C.black;c.beginPath();c.ellipse(bc[0],bc[1],s*.26*Math.abs(cyw),s*.26,0,0,7);c.fill()}});
  if(!RED){   // the real grain on each face turned toward the viewer (face corners: top-left, top-right, bottom-left as seen from outside)
    const FACES=[['S',[0,0,-1],[-BW,BH,-BW],[BW,BH,-BW],[-BW,0,-BW]],['N',[0,0,1],[BW,BH,BW],[-BW,BH,BW],[BW,0,BW]],
      ['E',[1,0,0],[BW,BH,-BW],[BW,BH,BW],[BW,0,-BW]],['W',[-1,0,0],[-BW,BH,BW],[-BW,BH,-BW],[-BW,0,BW]],['T',[0,1,0],[-BW,TOP,BW],[BW,TOP,BW],[-BW,TOP,-BW]]];
    for(const [k,n,tl,tr,bl] of FACES){const im=WOOD[k];if(dot(n,cam)<=0||!im.complete||!im.naturalWidth)continue;
      const br=add(tr,bl,mul(tl,-1)),p0=Pv(tl),p1=Pv(tr),p2=Pv(bl),W=im.naturalWidth,H=im.naturalHeight;
      c.save();poly([tl,tr,br,bl]);c.clip();
      c.setTransform(dpr*(p1[0]-p0[0])/W,dpr*(p1[1]-p0[1])/W,dpr*(p2[0]-p0[0])/H,dpr*(p2[1]-p0[1])/H,dpr*p0[0],dpr*p0[1]);c.drawImage(im,0,0);c.setTransform(dpr,0,0,dpr,0,0);
      const k2=0.55+0.45*Math.max(0,dot(n,L));c.fillStyle=`rgba(10,6,4,${((1-k2)*0.62).toFixed(3)})`;c.fill();c.restore();poly([tl,tr,br,bl],null,'rgba(0,0,0,.35)');
      if(k==='S'&&dot(n,cam)>.03){   // the live screen sits in the photo's screen opening (not drawn edge-on)
        const at=(u,v)=>[-BW+u*2*BW,BH*(1-v),-BW-.01];poly([at(.249,.366),at(.443,.366),at(.443,.61),at(.249,.61)],C.screen,'rgba(255,255,255,.25)');
        c.strokeStyle='rgba(220,235,255,.75)';c.lineWidth=1;for(const v of [.42,.48,.54]){const a=Pv(at(.27,v)),b=Pv(at(.42,v));c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}}}
  }
  // light ring (77 mm) and its 24 lights
  const lc=ledColors(ptrNow());
  {const pts=[];for(let i=0;i<48;i++){const a=i/48*2*Math.PI;pts.push([1.54*Math.sin(a),TOP+.02,1.54*Math.cos(a)])}poly(pts,C.ring,null)}
  for(let i=0;i<24;i++){const a=i*15*D2R,q=P(1.27*Math.sin(a),TOP+.03,1.27*Math.cos(a));const g=c.createRadialGradient(q[0],q[1],0,q[0],q[1],s*.3);g.addColorStop(0,lc.leds[i]);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(q[0],q[1],s*.3,0,7);c.fill()}
  // black turntable (turns with the bottom motor)
  cyl([0,TOP+0.2,0],[0,1,0],1.0,0.4,C.black);
  const a=anglesFor(SV.pan,SV.tilt),F=(SV.pan+90)*D2R,fwd=[Math.sin(F),0,Math.cos(F)],rt=[Math.cos(F),0,-Math.sin(F)],up=[0,1,0];
  const tl=SV.tilt*D2R,rod=add(mul(fwd,Math.cos(tl)),mul(up,Math.sin(tl))),AX=TOP+0.4+0.95,hub=add([0,AX,0],mul(rt,-0.1));
  const servoC=add([0,TOP+0.4+0.62,0],mul(rt,0.55),mul(fwd,-0.05));
  const tip=add(hub,mul(rod,3.3)),far=add(hub,mul(rod,9));
  const parts=[
    {d:depth(servoC),f:()=>box(servoC,mul(rt,0.38),[0,0.62,0],mul(fwd,0.34),C.black)},
    {d:depth(hub)+0.05,f:()=>{const e=cyl(hub,rt,0.46,0.5,RED?'#3a0e0a':'#3a3d45');const q=Pv(e.near);c.fillStyle='#000';c.beginPath();c.arc(q[0],q[1],s*.08,0,7);c.fill();
      box(add(hub,mul(rod,0.5),mul(rt,-0.02)),mul(rt,0.13),mul(rod,0.22),mul([rod[1]*rt[2]-rod[2]*rt[1],rod[2]*rt[0]-rod[0]*rt[2],rod[0]*rt[1]-rod[1]*rt[0]],0.13),C.black)}},
    {d:depth(add(hub,mul(rod,1.6))),f:()=>{const p0=Pv(add(hub,mul(rod,0.3))),p1=Pv(tip);
      c.strokeStyle=hexA(PAL.red,.5);c.lineWidth=1.5;c.setLineDash([5,5]);c.beginPath();c.moveTo(p1[0],p1[1]);const pf=Pv(far);c.lineTo(pf[0],pf[1]);c.stroke();c.setLineDash([]);
      c.lineCap='round';c.strokeStyle=C.brass;c.lineWidth=Math.max(3,s*.2);c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke();
      c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;c.beginPath();c.moveTo(p0[0],p0[1]-1);c.lineTo(p1[0],p1[1]-1);c.stroke()}}];
  parts.sort((x,y)=>x.d-y.d).forEach(p=>p.f());
  return lc;
}
function drawRing(lc){
  const r=$('#ring'),c=r.getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,150,150);
  c.strokeStyle=hexA(PAL.ink,.15);c.beginPath();c.arc(75,75,58,0,7);c.stroke();
  for(let i=0;i<24;i++){const a=i*15*D2R,x=75+58*Math.sin(a),y=75-58*Math.cos(a);c.fillStyle=lc.leds[i];c.beginPath();c.arc(x,y,6,0,7);c.fill()}
  c.fillStyle=PAL.ink2;c.font=`700 12px ${FB}`;c.textAlign='center';c.fillText('N',75,12);
  c.fillStyle=lc.alert?'#ffaa28':PAL.ink3;c.font=`700 14px ${FB}`;c.fillText(lc.alert?'Get ready!':'Light ring',75,80);c.textAlign='left';
}
let lastPtrKv=0,BTN=null,armSig='';
function renderPointer(){
  // redraw only when something in the picture changed (the arm, the lights, the angle you turned it to)
  const lc=ledColors(ptrNow()),sig=[SV.pan.toFixed(1),SV.tilt.toFixed(1),yaw.toFixed(3),pitch.toFixed(3),armZ.toFixed(3),RED,armC.width,armC.height,lc.leds.join()].join('|');
  if(sig!==armSig){if(!drawArm())return;drawRing(lc);armSig=sig}
  if(performance.now()-lastPtrKv<300)return;lastPtrKv=performance.now();
  const a=anglesFor(SV.pan,SV.tilt),mv=slewing();
  put($('#ptrKv'),`<b>Aimed at</b><span>${lc.ef.tg.name}${lc.ef.takeover?' (pass in progress)':''}</span><b>Arm</b><span>${Math.round(a.alt)}° up, ${dir8(a.az)}</span><b>Status</b><span style="color:${mv?'var(--ink)':'var(--good)'}">${mv?'Moving…':'Locked on'}</span><b>Next alert</b><span>${lc.mins<1e8?'in '+rel(lc.mins*60000):'None soon'}</span>`);
  $('#ptrKv2').innerHTML=`${DEV&&CMP!==null?`<b>Compass</b><span>${S.useCompass===false?'Off (fixed mount)':['Not found','Needs calibrating','Needs north set',DRIFT==null?'Ready':Math.abs(DRIFT)<3?'Ready, not moved':Math.round(Math.abs(DRIFT))+'° '+(DRIFT>0?'right':'left')+' of saved north','Something magnetic is close'][CMP]}</span>`:''}${PWR?`<b>Power</b><span style="color:${PWR.rst==='brownout'?'var(--warn,#ffb020)':'var(--good)'}">${PWR.rst==='brownout'?'Dipped and restarted. Use a short, thick cord and a 2 A charger':'Steady'}${PWR.dips?' · '+PWR.dips+' dip'+(PWR.dips===1?'':'s')+' so far':''}</span><b>Wi-Fi</b><span style="color:${PWR.rssi>-72?'var(--good)':'var(--warn,#ffb020)'}">${PWR.rssi>-60?'Strong':PWR.rssi>-72?'Good':'Weak here. Move closer to the router'}</span><b>Running</b><span>${PWR.up<3600?Math.max(1,Math.round(PWR.up/60))+' min':(PWR.up/3600).toFixed(PWR.up<36000?1:0)+' h'} since power-up</span>`:''}${DEV&&PTRVER?`<b>Software</b><span>Version ${PTRVER}${MEM?' · '+MEM+' KB memory free':''}</span>`:''}${BTN?`<b>Button</b><span style="color:${BTN.down?'var(--good)':'inherit'}">${BTN.down?'Pressed now':'Up'} · ${BTN.n} press${BTN.n===1?'':'es'}</span>`:''}`||'<span class="small" style="grid-column:1/-1">Connect to the pointer to see its power, Wi-Fi and compass.</span>';
  $('#hlSum').textContent=healthSum();
  $('#ptrNote').textContent=DEV?'Connected to your pointer.':'The pointer isn’t connected, so this picture shows where it would aim.';
}
function renderPtrHero(){
  const r=resolve(TG,ptrNow()),up=r.alt>=0,ca=up?r.az:armAim(TG,ptrNow()).az;
  const html=`${TG.kind==='home'||TG.kind==='place'?photoTag(TG):''}<div class="big"><span class="lead">The arm is following</span>${TG.name}</div>
  <div class="look">${compassSVG(ca,up)}<div>${up?`<b>${dir8(r.az)}, ${Math.round(r.alt)}° up</b><span>${TG.sub||''}</span>`:`<b>Not up yet</b><span>Waiting low, aimed ${dir8(ca).toLowerCase()}, where it comes up</span>`}</div></div><div id="pstat">${statusPill()}</div>`;
  put($('#ptrHero'),html);
}
$('#press').onclick=()=>{
  const list=[mk('iss')];
  for(const id of PLIDS)if(S.cycle[id]&&bodyHz(id,ptrNow(),S.lat,S.lon).alt>0)list.push(mk(id));for(const p of PLACES)list.push(mk(refOf(p)));
  let i=list.findIndex(x=>x.name===TG.name);i=(i+1)%list.length;setTarget(list[i],true);toast('Now pointing at '+list[i].name);
};

/* ---------- hand control and tour ---------- */
let PREV=null,tourT=null,lastSend=0,sendT=null;
function sendManual(){clearTimeout(sendT);sendT=null;lastSend=pickAt=performance.now();pickTries=0;api('/api/point',{kind:'free',az:TG.az,alt:TG.alt})}
const HOW_DEFAULT='Two small motors do all the work. The bottom one turns the head left and right. The top one tilts the arm up and down. Each one only swings half a circle, so to reach the north half of the sky the arm tips back over the top instead of spinning all the way around.';
function manualSet(az,alt,fromTour){
  if(!fromTour){stopTour();if($('#armNote').className==='tourcap')capSet(NOTE)}
  if(!TG.manual)PREV=TG;
  TG={kind:'free',name:'Hand control',sub:'You’re steering the arm',az:norm(az),alt:clamp(alt,0,90),manual:true};
  dirty=true;manualLabels();
  // send at most 5 times a second while sliding, and always send the last spot (the old page dropped it)
  const wait=200-(performance.now()-lastSend);if(wait<=0)sendManual();else if(!sendT)sendT=setTimeout(sendManual,wait);
}
function manualLabels(){
  const az=+$('#mAz').value,alt=+$('#mAlt').value;
  $('#mAzV').textContent=dir8(az)+' · '+az+'°';$('#mAltV').textContent=alt===0?'Flat, at the horizon':alt+'° up';
  const w=servoFor(az,alt);
  $('#motors').innerHTML=`Bottom motor <b class="num">${Math.round(w.pan)}°</b> · Top motor <b class="num">${Math.round(w.tilt)}°</b>${w.tilt>90?' <span class="tag red">tipped over</span>':''}`;
}
function syncSliders(){if(TG.manual||tourT)return;const r=resolve(TG,ptrNow());$('#mAz').value=Math.round(r.az);$('#mAlt').value=Math.round(clamp(r.alt,0,90));manualLabels()}
$('#mAz').oninput=$('#mAlt').oninput=()=>manualSet(+$('#mAz').value,+$('#mAlt').value);
$('#mAz').onchange=$('#mAlt').onchange=()=>{manualSet(+$('#mAz').value,+$('#mAlt').value);sendManual()};
$('#mBack').onclick=()=>{stopTour();if(TG.manual){setTarget(PREV&&!PREV.manual?PREV:mk('iss'),true);PREV=null;toast('Back to tracking '+TG.name)}else toast('Already tracking '+TG.name);$('#howTxt').textContent=HOW_DEFAULT;syncSliders()};
const NEEDPTR='This needs the pointer. Check that it’s plugged in and on Wi-Fi.';
const TOUR=[
 [90,10,'Facing east, low to the ground. The bottom motor turns the head to aim.'],
 [90,60,'Now the top motor tilts the arm up to 60°.'],
 [180,35,'Turning to the south. The bottom motor sweeps half a circle, from east through south to west.'],
 [265,35,'Facing west, the end of the bottom motor’s swing.'],
 [0,35,'To face north, the arm tips back over the top instead of spinning around. Same two motors, the other half of the sky.'],
 [0,90,'Straight up. Between these moves it can reach any spot above the horizon.']];
const NOTE='Drag to turn it, pinch to zoom.';
function capSet(html){const n=$('#armNote');n.innerHTML=html;n.className=html===NOTE?'small':'tourcap'}
function stopTour(){if(tourT){clearTimeout(tourT);tourT=null;$('#tourBtn').textContent='Show me how it works';capSet(NOTE)}}
function tourStep(i){
  if(i>=TOUR.length){tourT=null;$('#tourBtn').textContent='Show me how it works';capSet('<b>That’s the whole trick.</b> Two small motors and one flip cover the entire sky. Slide Turn and Tilt below to try it yourself.');return}
  const [az,alt,cap]=TOUR[i];$('#mAz').value=az;$('#mAlt').value=alt;manualSet(az,alt,true);capSet(`<b>Step ${i+1} of ${TOUR.length}.</b> ${cap}`);
  tourT=setTimeout(()=>tourStep(i+1),3400);
}
$('#tourBtn').onclick=()=>{if(tourT){stopTour();return}$('#tourBtn').textContent='Stop the tour';$('#arm').scrollIntoView({behavior:'smooth',block:'start'});tourStep(0)};

/* ---------- line it up: aim tests measured from the case's north mark, ignoring the compass ---------- */
const LU={n:[0,20,'North mark'],e:[90,20,'East'],s:[180,20,'South'],w:[270,20,'West'],up:[180,90,'Straight up'],hs:[180,0,'Horizon (south)'],hn:[0,0,'Horizon (north)']};
$('#luBtns').onclick=e=>{const b=e.target.closest('button[data-lu]');if(!b)return;stopTour();const [az,alt,nm]=LU[b.dataset.lu];
  if(!TG.manual)PREV=TG;
  setTarget({kind:'free',name:'Line-up test: '+nm,sub:'Measured from the north mark on the case',az,alt,manual:true,caseRel:true},true);
  $('#mAz').value=az;$('#mAlt').value=alt;manualLabels();
  toast(b.dataset.lu==='up'?'The arm should stand straight up.':b.dataset.lu[0]==='h'?'The arm should be flat, level with the table. If not, use Level.':'The arm should point at the amber light, '+alt+'° up.')};
function luVals(){$('#useComp').checked=S.useCompass!==false;$('#armSpd').value=S.armSpeed||90;$('#armSpdV').textContent=(S.armSpeed||90)+'°/s';$('#restSv').checked=S.restServos!==false;$('#panRev').checked=!!S.panRev;$('#tiltRev').checked=!!S.tiltRev;$('#panTrim').value=S.panTrim||0;$('#tiltTrim').value=S.tiltTrim||0;
  const f=v=>(v>0?'+':'')+v+'°';$('#panTrimV').textContent=f(+S.panTrim||0);$('#tiltTrimV').textContent=f(+S.tiltTrim||0);$('#tiltLevel').value=S.tiltLevel||0;$('#tiltLevelV').textContent=f(+S.tiltLevel||0)}
$('#panRev').onchange=e=>{S.panRev=e.target.checked;save();toast('Turn direction '+(S.panRev?'reversed':'normal'))};
$('#armSpd').oninput=e=>{$('#armSpdV').textContent=e.target.value+'°/s'};
$('#armSpd').onchange=e=>{S.armSpeed=+e.target.value;save();toast('Arm speed '+S.armSpeed+'° per second')};
let swingT=null;
$('#swingBtn').onclick=()=>{
  if(!DEV){toast(NEEDPTR);return}
  clearTimeout(swingT);const prev=TG;
  api('/api/point',{kind:'free',az:180,alt:85,name:'Test swing'});toast('Swinging up…');
  swingT=setTimeout(()=>{api('/api/point',{kind:'free',az:180,alt:30,name:'Test swing'});swingT=setTimeout(()=>{setTarget(prev,true);toast('Back to '+prev.name)},4000)},4000);
};
$('#restSv').onchange=e=>{S.restServos=e.target.checked;save();toast(S.restServos?'Motors rest when the arm is still':'Motors always holding')};
$('#useComp').onchange=e=>{S.useCompass=e.target.checked;save();toast(S.useCompass?'Compass on':'Compass off. The arm now stays where the case’s north mark points.')};
$('#tiltRev').onchange=e=>{S.tiltRev=e.target.checked;save();toast('Tilt direction '+(S.tiltRev?'reversed':'normal'))};
for(const k of ['panTrim','tiltTrim','tiltLevel'])$('#'+k).oninput=e=>{S[k]=+e.target.value;luVals();clearTimeout(luVals.t);luVals.t=setTimeout(save,250)};

/* ---------- settings ---------- */
function initSettings(){
  $('#lead').value=S.lead;$('#alertOn').checked=S.alert;$('#bd').value=S.bd;$('#bn').value=S.bn;$('#redMode').value=['off','auto','on'].includes(S.red)?S.red:'off';
  $('#cycle').innerHTML=PLIDS.map(id=>`<label class="cb"><span class="grow">${PL[id].n}</span><input type="checkbox" data-c="${id}" ${S.cycle[id]?'checked':''}></label>`).join('');
  syncLoc();vals();luVals();
}
function healthSum(){if(!DEV)return 'Needs the pointer';if(!PWR)return 'Checking…';if(PWR.rst==='brownout')return 'Power dipped';if(PWR.rssi<=-72)return 'Weak Wi-Fi';return 'All good'}
function swShow(){
  const s=$('#swSum'),v=$('#swVer');if(!s)return;
  s.textContent=DEV?(PTRVER?'Version '+PTRVER:'Connected'):'Needs the pointer';
  v.textContent=DEV?(PTRVER?'The pointer has version '+PTRVER+(MEM?' · '+MEM+' KB memory free':'')+'.':'Connected to the pointer.'):'Connect to the pointer to check its software.';
  const b=FWL&&FWL.prev,k=$('#fwBack');k.hidden=!(DEV&&b&&PTRVER===FWL.ver);if(b)k.textContent='Go back to version '+b.ver;
}
$('#swAcc').addEventListener('toggle',async()=>{swShow();if($('#swAcc').open&&!FWL){FWL=await fwList();swShow()}});
// Second Wi-Fi: the name shows back from the pointer; the password is never read back.
let W2='';
async function w2Load(){if(!DEV){$('#w2Sum').textContent='Needs the pointer';return}
  try{const r=await pfetch('/api/wifi2');if(!r.ok)throw 0;W2=(await r.json()).ssid||'';$('#w2Sum').textContent=W2?'Saved: '+W2:'Not set';if(W2&&!$('#w2Name').value)$('#w2Name').value=W2}
  catch(e){$('#w2Sum').textContent='Not set'}}
async function w2Send(ssid,pass){
  try{const r=await pfetch('/api/wifi2',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({ssid,pass}).toString()});if(!r.ok)throw 0;
    W2=(await r.json()).ssid||'';$('#w2Sum').textContent=W2?'Saved: '+W2:'Not set';$('#w2Pass').value='';return true}
  catch(e){toast('Couldn’t reach the pointer. Try again in a moment.');return false}}
$('#w2Acc').addEventListener('toggle',()=>{if($('#w2Acc').open)w2Load()});
$('#w2Show').onclick=()=>{const p=$('#w2Pass'),v=p.type==='password';p.type=v?'text':'password';$('#w2Show').textContent=v?'Hide':'Show'};
$('#w2Save').onclick=async()=>{const n=$('#w2Name').value.trim(),p=$('#w2Pass').value;
  if(!DEV){toast(NEEDPTR);return}
  if(!n){toast('Type the Wi-Fi name.');return}
  if(p&&p.length<8){toast('Wi-Fi passwords are at least 8 characters. Check it and try again.');return}
  if(await w2Send(n,p))toast('Saved. The pointer will join “'+n+'” when it can’t find its own Wi-Fi.')};
$('#w2Clear').onclick=async()=>{if(!DEV){toast(NEEDPTR);return}if(await w2Send('','')){$('#w2Name').value='';toast('Second Wi-Fi removed.')}};
function vals(){$('#leadV').textContent=S.lead+' min before';$('#bdV').textContent=S.bd+'%';$('#bnV').textContent=S.bn+'%';sums()}
function sums(){
  $('#locSum').textContent=S.place||'';$('#alSum').textContent=(S.alert?'Alert '+S.lead+' min ahead':'Alert off')+' · Day '+S.bd+'% · Night '+S.bn+'%';
  $('#nvSum').textContent=({off:'Off',auto:'Automatic',on:'Always on'})[S.red]||'Off';$('#plSum').textContent=plCount();swShow();
}
const LEG=[['#ff4a44','Red: the case’s north mark'],['#ffb020','Amber: where the arm points'],['#7a5a1c','Dim amber: waiting there for it to come up'],['#ff7a2a','Orange: the arm points at north'],['#cfe3ff','Dim white: the ring’s background glow'],['#ffb020','Pulsing amber: a visible space station pass is coming']];
$('#legend').innerHTML=LEG.map(l=>`<div><i style="background:${l[0]};color:${l[0]}"></i>${l[1]}</div>`).join('');
$('#luBack').onclick=()=>{$('#mBack').click();toast('Back to tracking')};
function syncLoc(){sums();$('#locNow').textContent=S.place;$('#lat').value=S.lat;$('#lon').value=S.lon}
for(const k of ['lead','bd','bn'])$('#'+k).oninput=e=>{S[k]=+e.target.value;vals();save()};
$('#alertOn').onchange=e=>{S.alert=e.target.checked;save();sums()};
$('#redMode').onchange=e=>{S.red=e.target.value;save();applyTheme();refresh(true);sums()};
$('#cycle').onchange=e=>{const c=e.target.dataset.c;if(c){S.cycle[c]=e.target.checked;save()}};
function setLoc(lat,lon,name){S.lat=+lat;S.lon=+lon;S.place=name||'Custom location';save();syncLoc();applyTheme();WX=null;loadWx().then(()=>{wxDirty=true});refresh(true)}
$('#placeGo').onclick=async()=>{
  const q=$('#place').value.trim();if(!q){$('#locMsg').textContent='Type a ZIP code first.';return}$('#locMsg').textContent='Looking it up…';
  try{
    let res=null;
    if(/^\d{5}$/.test(q)){const r=await fetch('https://api.zippopotam.us/us/'+q);if(r.ok){const j=await r.json(),p=j.places[0];res={lat:+p.latitude,lon:+p.longitude,name:p['place name']+', '+p['state abbreviation']+' '+q}}}
    else{const r=await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&name='+encodeURIComponent(q)),j=await r.json();if(j.results&&j.results[0]){const p=j.results[0];res={lat:p.latitude,lon:p.longitude,name:[p.name,p.admin1].filter(Boolean).join(', ')}}}
    if(res){setLoc(res.lat,res.lon,res.name);$('#locMsg').textContent='All set: '+res.name+'.'}else $('#locMsg').textContent='Couldn’t find that. Check the ZIP code and try again.';
  }catch(e){$('#locMsg').textContent='Couldn’t reach the lookup service, which needs the internet. Use “Type exact coordinates” instead.'}
};
$('#llGo').onclick=()=>{const a=parseFloat($('#lat').value),o=parseFloat($('#lon').value);if(isFinite(a)&&isFinite(o)&&Math.abs(a)<=90&&Math.abs(o)<=180){setLoc(a,o,'Custom location');$('#locMsg').textContent='Location set.'}else $('#locMsg').textContent='Latitude goes from −90 to 90 and longitude from −180 to 180.'};
$('#gps').onclick=()=>{
  if(!navigator.geolocation){$('#locMsg').textContent='This browser can’t share location. Use the ZIP code box.';return}
  navigator.geolocation.getCurrentPosition(p=>{setLoc(p.coords.latitude,p.coords.longitude,'This phone’s location');$('#locMsg').textContent='Location set from your phone.'},()=>{$('#locMsg').textContent='Your phone didn’t allow it. Use the ZIP code box instead.'},{timeout:8000});
};
/* ---------- compass: how it's doing, "was it turned?", and calibrating with live progress ---------- */
let CMP=null,TURN=null,CALP=-1,CALRES=0,CQ=-1,CHK=false,chkWas=false,calWas=-1,calMsg='',calAsk=0,chkAsk=0;
const CALTX={1:'Compass saved. Now set the pointer down where it lives and set north, above.',2:'It didn’t see a full turn. Try again, slowly, all the way around.',3:'The readings were uneven. Move it away from speakers, metal and magnets, keep it flat on the table, and try again.',4:'That looked like the other way around. Turn it clockwise, as seen from above.',5:'No compass found inside the pointer.'};
function cmpText(){
  if(CHK)return 'Checking. The arm parks and the lights go dark for a few seconds…';
  if(calMsg)return calMsg;
  return ['No compass found.','Not calibrated yet. Tap Calibrate.','Calibrated. Set north above, so it has something to compare with.',
    DRIFT==null?'Ready.':Math.abs(DRIFT)<3?'Ready. At the last check it hadn’t moved.':'Ready. At the last check it read '+Math.round(Math.abs(DRIFT))+'° '+(DRIFT>0?'right':'left')+' of the saved north.',
    'Something magnetic is close by (a speaker, a laptop, a phone?), so it can’t tell if it was turned. If you moved it, set north again.'][CMP]||'';
}
function cmpShow(){
  const ask=DEV&&missed<4&&TURN!==null&&CALP<0,on=DEV&&CMP!==null,old=DEV&&PTRVER>0&&PTRVER<25;     // the compass was rebuilt in version 25
  if(ask)put($('#turnTx'),`<b>Was the pointer turned?</b> Its compass reads about ${Math.abs(TURN)}° to the ${TURN>0?'right':'left'} of where north was saved.`,true);
  $('#turned').hidden=!ask;
  if(calWas>=0&&CALP<0){calMsg=CALTX[CALRES]||'';if(calMsg)toast(CALRES===1?'Compass saved':calMsg)}calWas=CALP;
  if(chkWas&&!CHK&&CMP===3&&TURN===null)toast('Checked: it hasn’t been turned');chkWas=CHK;
  $('#calBox').hidden=CALP<0;$('#cmpBtns').hidden=CALP>=0;
  if(CALP>=0){$('#calBar').style.width=Math.max(2,CALP)+'%';$('#calPct').textContent=CALP+'%';$('#calTx').textContent=CALP?'Keep turning: slowly, clockwise, flat on the table.':'The arm parks and the lights go dark. Then turn the whole pointer slowly, clockwise as seen from above, one full circle.'}
  $('#cmpSt').textContent=old?'The pointer has version '+PTRVER+'. Install the newest version first (Software, below). Then calibrate once.':!on?'Connect to the pointer to see its compass.':cmpText();
  $('#cmpQ').textContent=on&&CQ>=0&&CMP>1?'Calibration: '+(CQ<=3?'very even':CQ<=6?'good':'a bit uneven, so keep it away from speakers and metal')+'.':'';
  $('#calBtn').textContent=CMP===1?'Calibrate':'Recalibrate';$('#calBtn').hidden=old;$('#chkBtn').hidden=!on||CMP<3;
  $('#northSum').textContent=!on?'Do this after moving it':ask?'Was it turned?':CMP===4?'Something magnetic is close':CMP<=2&&CMP>0?'Needs a minute of setup':'Do this after moving it';
}
$('#calBtn').onclick=async()=>{if(!DEV){toast(NEEDPTR);return}calMsg='';calWas=CALP=0;calAsk=performance.now();cmpShow();
  let ok=null;for(let i=0;i<3&&ok===null&&calAsk;i++)try{const c=new AbortController(),tm=setTimeout(()=>c.abort(),4500);ok=(await (await pfetch('/api/compass/calibrate',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}',signal:c.signal})).json()).ok;clearTimeout(tm)}catch(e){if(CALP>0||(CALP===0&&!calAsk))ok=true}
  if(ok&&calAsk)calAsk=performance.now();
  if(!ok&&CALP>=0&&calAsk){calAsk=0;CALP=calWas=-1;cmpShow();toast('The pointer didn’t start. It may be checking north; try again in a few seconds.')}};
$('#calStop').onclick=()=>{api('/api/compass/calibrate?stop=1');calAsk=0;CALP=calWas=-1;cmpShow()};
$('#chkBtn').onclick=()=>{if(!DEV){toast(NEEDPTR);return}calMsg='';CHK=chkWas=true;chkAsk=performance.now();cmpShow();api('/api/compass/check')};
$('#turnYes').onclick=()=>{api('/api/turned?yes=1');TURN=null;cmpShow();toast('Aim fixed')};
$('#turnNo').onclick=()=>{api('/api/turned?no=1');TURN=null;cmpShow();toast('OK, the aim stays as it is')};
/* ---------- set north with the arm and the lights (no mark on the case needed) ---------- */
let NL=null,nlTimer=null;
const NL_HELP={moon:'Look at the Moon, then look along the rod from behind. Nudge until the rod tip points straight at it. Works day or night when the Moon is up.',sun:'Never look at the Sun. Nudge until the rod throws the smallest shadow, with no shadow at all when it is lined up. Needs the Sun above the horizon.',north:'Nudge until the arm points due north. Use a compass, or at night, put the rod on the North Star.'};
function nlTarget(){if(!NL)return null;if(NL.mode==='north')return {az:0,alt:clamp(Math.round(S.lat),5,80),name:'North'};
  const h=bodyHz(NL.mode,simNow(),S.lat,S.lon);return {az:+h.az.toFixed(1),alt:+Math.max(5,h.alt).toFixed(1),name:NL.mode==='moon'?'Moon':'Sun',up:h.alt}}
function nlAim(){const g=nlTarget();if(g)api('/api/point',{kind:'free',az:g.az,alt:g.alt,name:g.name})}
document.getElementById('nlPick').addEventListener('click',e=>{const b=e.target.closest('[data-nls]');if(!b)return;
  if(!DEV){toast(NEEDPTR);return}
  const mode=b.dataset.nls;
  if(mode!=='north'){const h=bodyHz(mode,simNow(),S.lat,S.lon);if(h.alt<8){toast('The '+(mode==='moon'?'Moon':'Sun')+' is too low or below the horizon right now. Try the other choice.');return}}
  NL={prev:TG,off:S.northOff||0,mode};nlAim();clearInterval(nlTimer);nlTimer=setInterval(nlAim,15000);
  const hp=$('#nlHelp');hp.textContent=NL_HELP[mode];hp.hidden=false;
  $('#nlCtl').hidden=false;$('#nlPick').style.display='none';toast('Nudge the arm until it lines up')});
$('#nlCtl').addEventListener('click',e=>{const b=e.target.closest('[data-nl]');if(!b||!NL)return;
  // ▶ should turn the arm clockwise; the arm aims at (north - offset), so the offset goes the other way
  S.northOff=Math.round(((S.northOff||0)-(+b.dataset.nl)+540)%360-180);api('/api/settings',{northOff:S.northOff});nlAim()});
function nlEnd(){clearInterval(nlTimer);$('#nlCtl').hidden=true;$('#nlPick').style.display='';$('#nlHelp').hidden=true;if(NL&&NL.prev)setTarget(NL.prev,true);NL=null;luVals()}
$('#nlSave').onclick=async()=>{try{await pfetch('/api/north?keep=1',{method:'POST',body:'{}'})}catch(e){}calMsg='';toast('North saved. The arm parks and the lights go dark for a few seconds while the compass takes note.');nlEnd();setTimeout(async()=>{try{Object.assign(S,await (await pfetch('/api/settings')).json());store.set('sp',S);luVals()}catch(e){}},7000)};
$('#nlCancel').onclick=()=>{if(NL){S.northOff=NL.off;api('/api/settings',{northOff:S.northOff})}toast('No change');nlEnd()};
$('#northBtn').onclick=()=>{if(!DEV){toast(NEEDPTR);return}api('/api/north');S.northOff=0;calMsg='';toast('North saved: the case’s red light is facing north. The arm parks for a few seconds while the compass takes note.')};
async function fwList(){try{const L=await (await fetch(SITE+'fw/latest.json?'+Date.now(),{cache:'no-store'})).json();return L&&L.ver&&L.file?L:null}catch(e){return null}}
$('#fwBtn').onclick=async()=>{
  if(!DEV){toast(NEEDPTR);return}
  if(PTROTA===1){toast('Already updating. Keep it plugged in.');return}
  const L=FWL=await fwList();if(!L){toast('Couldn’t check for updates. Your phone needs the internet for this.');return}
  swShow();
  if(PTRVER>=L.ver){toast('The pointer is up to date (version '+PTRVER+').');return}
  if(confirm('Install version '+L.ver+' on the pointer?'+(L.notes?'\n\n'+L.notes:'')+'\n\nIt downloads by itself, then restarts. Takes about a minute. Keep it plugged in.'))fwInstall(L);
};
$('#fwBack').onclick=()=>{const b=FWL&&FWL.prev;if(!b||!DEV)return;if(confirm('Go back to version '+b.ver+'?\n\nYour settings stay. You can update again any time. Keep it plugged in.'))fwInstall(b)};
async function fwInstall(L){
  // The pointer briefly drops its online link while it downloads (e.g. the station's orbit), so keep asking for up to a minute.
  let sent=false;const from=PTRVER,say=t=>{$('#swVer').textContent=t};toast('Sending the update to the pointer…');
  for(let i=0;i<8&&!sent;i++){
    try{const r=await pfetch('/api/ota',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:SITE+'fw/'+L.file})});if(r.ok)sent=true}catch(e){}
    if(!sent)await new Promise(r=>setTimeout(r,6000));
  }
  if(!sent){toast('Couldn’t reach the pointer for a minute. Make sure it’s plugged in and on its Wi-Fi, then try again.');return}
  toast('Installing version '+L.ver+'. Keep it plugged in. About a minute.');say('Installing version '+L.ver+'… Keep it plugged in.');
  const t0=Date.now(),w=setInterval(()=>{
    const s=(Date.now()-t0)/1000;
    if(PTROTA===1&&OTAPCT&&missed<2)say('Installing version '+L.ver+': '+OTAPCT+'%. Keep it plugged in.');
    if(PTRVER===L.ver&&PTRVER!==from){clearInterval(w);toast('Now on version '+L.ver+'. Leave it plugged in for a minute.');swShow();return}
    if(PTROTA===2){clearInterval(w);toast('The update didn’t work'+(PTROTAERR?' ('+PTROTAERR+')':'')+'. Nothing changed. Try again later.');PTROTA=0;swShow();return}
    if(s>50&&missed===0&&PTROTA===0&&PTRVER===from&&PWR&&PWR.up<s-25){clearInterval(w);toast('Version '+L.ver+' didn’t start right, so the pointer went back to version '+from+' by itself.');swShow();return}
    if(s>240){clearInterval(w);toast('Still waiting on the pointer. Check it in a few minutes.');swShow()}},2000);
}
if($('#fwFile')){$('#fwFile').hidden=HOSTED;$('#fwFile').onclick=()=>{location.href='/update'}}
/* linking */
$('#rlOpen').onclick=async()=>{try{const j=await (await pfetch('/api/link')).json();location.href=j.url}catch(e){toast('Couldn’t get the link from the pointer.')}};
$('#rlShare').onclick=async()=>{const u=SITE+'#k='+RK;
  try{if(navigator.share){await navigator.share({title:'Sky Pointer',text:'Open this to use the Sky Pointer app, linked to the pointer:',url:u});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(u);toast('Link copied. Paste it in a text.')}catch(e){prompt('Copy this link:',u)}};
$('#rlGo').onclick=()=>{const m=/(?:k[=\/])?([A-Z2-7]{16})\s*$/i.exec($('#rlIn').value.trim());
  if(!m){toast('That doesn’t look like a pointer link. It ends in 16 letters and numbers.');return}
  try{localStorage.setItem('sp_rk',m[1].toUpperCase())}catch(e){}location.replace(SITE+'#k='+m[1].toUpperCase());location.reload()};
$('#rlForget').onclick=()=>{if(!confirm('Unlink this phone from the pointer? You can link it again by scanning the code on the pointer’s screen.'))return;try{localStorage.removeItem('sp_rk')}catch(e){}location.replace(SITE)};

/* ---------- device link ---------- */
let missed=0,DRIFT,PWR=null,pwrTold=false,tries=0;
function linkText(){                     // one plain line under the title
  const l=$('#link'),set=(t,c)=>{if(l.textContent!==t)l.textContent=t;l.className=c||''};
  if(DEV)return missed<4?set('Pointer connected','on'):set('Pointer not answering','bad');
  if(HOSTED&&!RK)return set('No pointer linked');
  if(!/^https?:/.test(location.protocol))return set('Sky only');
  set(tries<3?'Looking for the pointer…':'Pointer is off or offline');
}
async function pollState(){
  if(HOSTED&&document.hidden)return;
  try{const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),2500),r=await pfetch('/api/state',{signal:ctl.signal});clearTimeout(tm);const j=await r.json();
    if('mem' in j)MEM=j.mem;if(isFinite(j.pan)){SV.pan=j.pan;SV.tilt=j.tilt}if(j.ver&&j.ver!==PTRVER){PTRVER=j.ver;swShow()}if(j.clk===false&&Date.now()>1.7e12&&performance.now()-(window._clkSent||-1e9)>10000){window._clkSent=performance.now();api('/api/time',{ms:Date.now()})}if('ota' in j){PTROTA=j.ota;PTROTAERR=j.otaErr||''}if('btn' in j)BTN={down:j.btn,n:j.presses};DRIFT=('drift' in j)?j.drift:undefined;MOV=!!j.moving;if('cmp' in j){CMP=j.cmp;TURN=j.turn;CQ=j.cq;CALRES=j.calRes;
      const now=performance.now();if(j.cal>=0)calAsk=0;if(j.chk)chkAsk=0;                       // seen running: from here on, believe "finished"
      CALP=j.cal<0&&calAsk&&now-calAsk<15000?0:j.cal;CHK=j.chk||!!(chkAsk&&now-chkAsk<9000)}OTAPCT=j.otaPct||0;syncTarget(j);if('rst' in j){PWR={rst:j.rst,dips:j.dips,up:j.up,rssi:j.rssi};if(j.rst==='brownout'&&!pwrTold){pwrTold=true;toast('The pointer restarted because its power dipped. Try a shorter, thicker cord or a 2 A charger.')}}
    if(missed>=4){toast('Pointer is back');initSettings();rlStatus()}missed=0;$('#offline').hidden=true;linkText();cmpShow()}
  catch(e){missed++;if(missed>=4){$('#offline').hidden=false;$('#offTx').textContent=HOSTED?'The pointer isn’t answering. Check that it’s plugged in and on Wi-Fi. The sky, planets and satellites still work.':'The pointer isn’t answering. Check that it has power and that your phone is on its Wi-Fi.';if(missed===4){rlStatus();cmpShow()}linkText()}}
}
$('#offRetry').onclick=()=>{missed=0;toast('Trying…');pollState()};
let probing=false;
async function probe(){if(DEV||probing)return;probing=true;try{await probe1()}finally{probing=false}}
async function probe1(){
  if(HOSTED){if(!RK){linkText();rlStatus();return}
    if(!RL.started){await RL.start(RK);setTimeout(probe,1500);return}}
  try{const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),HOSTED?7000:5000),r=await pfetch('/api/state',{signal:ctl.signal});clearTimeout(tm);
    if(r.ok&&(r.headers.get('content-type')||'').includes('json')){DEV=true;linkText();swShow();
      try{const q=await (await pfetch('/api/iss')).json();if(q&&q.ok){ISSEL=q;cacheBust()}}catch(e){}
      try{const s=await (await pfetch('/api/settings')).json();Object.assign(S,s);initSettings()}catch(e){}
      loadPlaces();rlStatus();                                    // in the background: the rest does not wait for it
      if(offPick&&performance.now()-offPick<120000)setTarget(TG);offPick=0;      // picked while it was still connecting: send it now
      setInterval(pollState,HOSTED?1500:700)}}catch(e){}
  if(!DEV){tries++;linkText()}
  if(!DEV&&/^https?:/.test(location.protocol))setTimeout(probe,HOSTED?(document.hidden?20000:5000):4000);   // the pointer can be busy for a few seconds; keep trying
}

/* ---------- my places: storage ---------- */
const phKey=id=>'sp_ph_'+id,phGet=id=>{try{return localStorage.getItem(phKey(id))||''}catch(e){return ''}},phSet=(id,u)=>{try{u?localStorage.setItem(phKey(id),u):localStorage.removeItem(phKey(id))}catch(e){}};
/* Ask the pointer for something that must not get lost on a bad connection. Each try waits a little longer; pictures get more time. */
async function sure(path,o,n=12){
  const pic=/photo/.test(path);
  for(let i=0;;i++){
    const c=new AbortController(),tm=setTimeout(()=>c.abort(),(pic||o?5000:3000)+1000*Math.min(i,pic?6:3));
    try{const r=await pfetch(path,Object.assign({signal:c.signal},o));clearTimeout(tm);if(r.ok||(r.status>=400&&r.status<500))return r;throw 0}
    catch(e){clearTimeout(tm);if(i>=n-1)throw e;await new Promise(r=>setTimeout(r,i<3?400:1500))}}
}
/* Older copies of this app had one place and its picture built in. A phone that used one still has it saved for offline use:
   pick them up from there, once, so nothing has to be typed in again. They stay on this phone and go to its pointer, nowhere else. */
async function carryOver(){
  if(!('caches' in window))return;
  try{
    for(const n of await caches.keys()){const c=await caches.open(n);
      for(const r of await c.keys()){
        const last=new URL(r.url).pathname.split('/').pop();if(!['','index.html','before'].includes(last))continue;
        if(!store.get('sp_carried')){
          const t=await (await c.match(r)).text(),at=/const HOME=\{lat:(-?[\d.]+),lon:(-?[\d.]+)\}/.exec(t),nm=/PLACES=\[\{id:'(\w+)',name:'([^'|<>]+)',lat:HOME/.exec(t),ph=/_SRC='(data:image\/[^']+)'/.exec(t);
          if(at&&nm){
            const have=store.get('sp_places');if(!Array.isArray(have)||!have.length)store.set('sp_places',[{id:nm[1],name:nm[2],lat:+at[1],lon:+at[2]}]);
            if(ph&&!phGet(nm[1])){phSet(nm[1],ph[1]);store.set('sp_give',nm[1])}
            store.set('sp_carried',1)}}
        if(last==='before')await c.delete(r)}}
  }catch(e){}
}
const carried=carryOver();
let plRun=0;
async function loadPlaces(){
  const run=++plRun,show=()=>{                                                     // draw what is known so far
    if(TG.kind==='home'||TG.kind==='place'){const p=placeOf(TG),g=p&&mk(refOf(p));TG=g||mk('iss')}
    dirty=true;renderQuick();renderPlaces();const n=$('#plSum');if(n)n.textContent=plCount();if(TAB==='sky')renderTarget(true);else if(TAB==='ptr')renderPtrHero()};
  await Promise.race([carried,new Promise(r=>setTimeout(r,3000))]);
  const mine=store.get('sp_places'),kept=Array.isArray(mine)?mine:[],keep=p=>{const u=phGet(p.id);if(u)PHOTO[p.id]=u};
  if(!PLACES.length){PLACES=kept;PLACES.forEach(keep);show()}                        // the copy on this phone first, so nothing waits
  if(!DEV)return;
  try{const j=await (await sure('/api/places')).json();if(run!==plRun||!j||!Array.isArray(j.places))return;
    if(!j.places.length&&j.fresh){if(!kept.length)return show();                      // a pointer nobody has set up yet (or a replaced one): give it what this phone kept
      PLACES=kept;PLACES.forEach(keep);show();
      if(await savePlaces(true))for(const p of PLACES)if(phGet(p.id))await savePhoto(p.id,phGet(p.id),true);
      return}
    PLACES=j.places;PHOTO={};const give=store.get('sp_give'),g=give&&placeById(give);
    for(const p of PLACES)if(p.photo||p===g)keep(p);else phSet(p.id,'');
    store.set('sp_places',PLACES);show();
    if(g&&!g.photo&&phGet(give))await savePhoto(give,phGet(give),true);                // the picture an older app had built in: hand it to the pointer
    if(give&&(!g||g.photo))store.set('sp_give',null);
    await Promise.all(PLACES.filter(p=>p.photo).map(async p=>{try{const r=await sure('/api/photo?id='+p.id);if(r.ok){const u=await r.text();if(u&&u!==PHOTO[p.id]&&placeById(p.id)){PHOTO[p.id]=u;phSet(p.id,u);show()}}}catch(e){}}));
  }catch(e){}
}
async function savePlaces(quiet){
  plRun++;store.set('sp_places',PLACES);                                             // an answer to an older question must not undo this
  if(DEV){
    const body=PLACES.map(p=>[p.id,p.name,(+p.lat).toFixed(5),(+p.lon).toFixed(5)].join('|')).join('\n');
    try{const r=await sure('/api/places',{method:'POST',headers:{'Content-Type':'text/plain'},body},quiet?12:4);if(!r.ok)throw 0}
    catch(e){if(!quiet)toast('Couldn’t save to the pointer. Check the connection and try again.');return false}
  }
  return true;
}
async function savePhoto(id,u,quiet){
  if(u)PHOTO[id]=u;else delete PHOTO[id];
  const p=placeById(id);if(p)p.photo=!!u;
  if(DEV){try{const r=await sure('/api/photo?id='+id,{method:'POST',headers:{'Content-Type':'text/plain'},body:u||''},quiet?12:4);if(!r.ok)throw 0}catch(e){if(p&&quiet)p.photo=false;if(!quiet)toast('Couldn’t save the photo to the pointer.')}}
  phSet(id,u);                                                                                // a copy on this phone, for when the pointer is off
}

/* ---------- my places: list and editor ---------- */
const MAXPL=8;
let ED=null;
function plThumb(p){const u=PHOTO[p.id];return u?`<img src="${u}" alt="">`:`<span class="plDot">${(p.name[0]||'?').toUpperCase()}</span>`}
function renderPlaces(){
  const el=$('#placeList');if(!el)return;
  el.innerHTML=!PLACES.length?'<div class="plRow"><span class="small">None yet. Someone’s house is a good first one.</span></div>':PLACES.map(p=>{const h=aimAt(p.lat,p.lon),mi=h.miles<0.3?'right here':Math.round(h.miles)+' mi '+dir8(h.az).toLowerCase();
    return `<div class="plRow">${plThumb(p)}<div class="plTx"><b>${p.name}</b><span class="small">${mi}</span></div><button class="sm" data-pe="${p.id}">Edit</button></div>`}).join('');
  $('#plAdd').hidden=PLACES.length>=MAXPL||!!ED;
}
function plDraw(){
  const cv=$('#plCv'),c=cv.getContext('2d'),W=cv.width;c.clearRect(0,0,W,W);
  if(ED.img){const im=ED.img,sz=Math.min(im.naturalWidth,im.naturalHeight),sx=(im.naturalWidth-sz)*(ED.px/100),sy=(im.naturalHeight-sz)*(ED.px/100);
    c.drawImage(im,sx,sy,sz,sz,0,0,W,W)}
  else if(ED.url){const im=new Image();im.onload=()=>{if(ED&&!ED.img)c.drawImage(im,0,0,W,W)};im.src=ED.url}
  else{c.fillStyle=css('--s2');c.fillRect(0,0,W,W);c.fillStyle=css('--ink2');c.font='700 72px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText((($('#plName').value||'?')[0]).toUpperCase(),W/2,W/2+4)}
}
function plOpen(id){
  const p=id?placeById(id):null;
  ED={id:id||null,img:null,px:35,changed:false,del:false,url:p&&PHOTO[p.id]||''};
  $('#plName').value=p?p.name:'';$('#plLat').value=p?(+p.lat).toFixed(5):'';$('#plLon').value=p?(+p.lon).toFixed(5):'';
  $('#plAddr').value='';$('#plMsg').textContent=p?'':'Type a name, then find where it is.';
  $('#plPos').value=35;$('#plPos').hidden=true;
  $('#plDel').hidden=!p||p===PLACES[0];$('#plDel').textContent='Delete';
  $('#plEd').hidden=false;$('#plAdd').hidden=true;plDraw();$('#plEd').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function plClose(){ED=null;$('#plEd').hidden=true;renderPlaces()}
$('#plAdd').onclick=()=>plOpen(null);
$('#placeList').onclick=e=>{const b=e.target.closest('[data-pe]');if(b)plOpen(b.dataset.pe)};
$('#plCancel').onclick=plClose;
$('#plName').oninput=()=>{if(ED&&!ED.img&&!ED.url)plDraw()};
$('#plPick').onclick=()=>$('#plFile').click();
$('#plFile').onchange=e=>{
  const f=e.target.files&&e.target.files[0];if(!f||!ED)return;
  const u=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{ED.img=im;ED.changed=true;ED.px=35;$('#plPos').value=35;$('#plPos').hidden=im.naturalWidth===im.naturalHeight;plDraw()};
  im.onerror=()=>{$('#plMsg').textContent='Couldn’t open that picture. Try a different one.'};
  im.src=u;e.target.value='';
};
$('#plPos').oninput=e=>{if(ED&&ED.img){ED.px=+e.target.value;plDraw()}};
$('#plNoPhoto').onclick=()=>{if(!ED)return;ED.img=null;ED.url='';ED.changed=true;$('#plPos').hidden=true;plDraw()};
$('#plFind').onclick=async()=>{
  const q=$('#plAddr').value.trim(),msg=$('#plMsg');if(!q){msg.textContent='Type an address or a place name first.';return}
  const m=q.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*[, ]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);
  if(m){$('#plLat').value=m[1];$('#plLon').value=m[2];msg.textContent='Got the coordinates. Press Save.';return}
  msg.textContent='Looking it up…';
  try{
    const r=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+encodeURIComponent(q)),j=await r.json();
    if(j&&j[0]){$('#plLat').value=(+j[0].lat).toFixed(5);$('#plLon').value=(+j[0].lon).toFixed(5);msg.textContent='Found: '+j[0].display_name.split(',').slice(0,3).join(',')+'. Press Save.';
      if(!$('#plName').value.trim()){$('#plName').value=cleanName(j[0].display_name.split(',')[0]);if(ED&&!ED.img&&!ED.url)plDraw()}}
    else msg.textContent='Couldn’t find that. Try adding the city, or paste coordinates like 38.58, -121.49 (in Google Maps, press and hold on the spot to copy them).';
  }catch(e){msg.textContent='Couldn’t reach the lookup, which needs the internet. Paste coordinates instead, like 38.58, -121.49.'}
};
$('#plDel').onclick=async()=>{
  if(!ED||!ED.id||(PLACES[0]&&ED.id===PLACES[0].id))return;
  if(!ED.del){ED.del=true;$('#plDel').textContent='Tap again to delete';return}
  const id=ED.id;PLACES=PLACES.filter(p=>p.id!==id);delete PHOTO[id];
  phSet(id,'');
  await savePlaces();
  if(TG.kind==='place'&&TG.id===id)setTarget(mk('iss'),true);
  plClose();renderQuick();toast('Place deleted');
};
$('#plSave').onclick=async()=>{
  if(!ED)return;const msg=$('#plMsg');
  const name=cleanName($('#plName').value),lat=parseFloat($('#plLat').value),lon=parseFloat($('#plLon').value);
  if(!name){msg.textContent='Give it a name first.';return}
  if(!(isFinite(lat)&&isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180)){msg.textContent='Find where it is first, or type the coordinates.';return}
  let id=ED.id,p=id?placeById(id):null;
  if(!p){id='p'+Date.now().toString(36).slice(-6);p={id,name,lat,lon};PLACES.push(p)}else{p.name=name;p.lat=lat;p.lon=lon}
  $('#plSave').disabled=true;msg.textContent='Saving…';
  const ok=await savePlaces();
  if(ok&&ED.changed){
    if(ED.img){const cv=document.createElement('canvas');cv.width=cv.height=160;const c=cv.getContext('2d'),im=ED.img,sz=Math.min(im.naturalWidth,im.naturalHeight);
      c.drawImage(im,(im.naturalWidth-sz)*(ED.px/100),(im.naturalHeight-sz)*(ED.px/100),sz,sz,0,0,160,160);await savePhoto(id,cv.toDataURL('image/jpeg',0.72))}
    else await savePhoto(id,'');
  }
  $('#plSave').disabled=false;
  if(placeOf(TG)===p){const g=mk(refOf(p));if(g){TG=g;api('/api/point',g.kind==='home'?{kind:'home'}:{kind:'place',id})}}
  plClose();renderQuick();dirty=true;if(TAB==='sky')renderTarget();toast(ok?'Saved':'Saved here, but not on the pointer');
};
loadPlaces();

/* ---------- main loop ---------- */
let slow=0;
function refresh(force){
  applyTheme();simLabel();
  if(TAB==='sky'){renderTarget(force);if(force||OFF||slow%10===0||orbiting(TG))dirty=true;if(force||slow%10===0)renderQuick()}   // the stars creep; a full redraw every 10 s is plenty
  if(TAB==='night'){if(force||slow%5===0)renderIss();else drawMap();if(force||slow%10===0)renderMission();if(force||slow%4===0)renderSats();if(wxDirty||force){renderWx();wxDirty=false}if(force||slow%30===0)renderPlanets()}
  if(TAB==='ptr'){renderPtrHero();syncSliders();if(force&&!tourT&&!$('#howTxt').textContent)$('#howTxt').textContent=HOW_DEFAULT}
  if(TG.kind==='sat'&&DEV&&PTRVER>=25){if(satSent!==TG.id)setTarget(TG)}
  else if(TG.kind==='sat'&&DEV&&PTRVER&&performance.now()-satLastSend>2000){      // an older pointer has to be fed
    satLastSend=performance.now();const t0=simNow(),r=resolve(TG,t0),r2=resolve(TG,t0+1000);
    if(r.alt<0){       // it set: point once at where it comes back up, then leave the arm in peace
      const w=armAim(TG,t0).az;if(satWait===null||Math.abs(norm180(w-satWait))>3){satWait=w;api('/api/point',{kind:'free',az:+w.toFixed(1),alt:0,name:TG.name.slice(0,16)})}slow++;return}
    satWait=null;
    /* send where it is AND how fast it moves, so the pointer glides along between updates instead of hopping */
    const vaz=((r2.az-r.az+540)%360)-180,valt=r.alt<0?0:r2.alt-r.alt;
    api('/api/point',{kind:'free',az:+r.az.toFixed(2),alt:+Math.max(0,r.alt).toFixed(2),vaz:+vaz.toFixed(3),valt:+valt.toFixed(3),t:Date.now(),name:TG.name.slice(0,16)})}
  slow++;
}
let lastStat=0,lastDraw=0,domeOn=true;
if('IntersectionObserver' in window)new IntersectionObserver(es=>{domeOn=es[es.length-1].isIntersecting}).observe(cv);
function frame(now){
  requestAnimationFrame(frame);
  // the sky moves slowly: 15 pictures a second at rest, 30 while the arm or the brackets move, full speed under a finger
  if(now-lastDraw<(fingers?0:TAB==='sky'&&now-lockT>700?64:31))return;lastDraw=now;
  const dt=Math.min(0.1,(now-lastF)/1000);lastF=now;stepServos(dt);
  if(TAB==='sky'&&W){if(domeOn){if(dirty){dirty=false;drawBase()}drawOverlay(now)}if(now-lastStat>300){lastStat=now;put($('#tstat'),statusPill(),true)}}
  if(TAB==='ptr')renderPointer();
}
setInterval(()=>refresh(),1000);
initSettings();linkText();sizeAll();applyTheme();setZoom(1);showTab('sky');probe();rlStatus();initSats();loadSats();loadIss();
if(HOSTED&&'serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(HOSTED&&RK&&!DEV)probe();refresh(true);loadIss();loadSats();if(!WX||Date.now()-WX.at>45*60000)loadWx().then(()=>{if(TAB==='night')renderWx()})});loadWx().then(()=>{wxDirty=true;if(TAB==='night')renderWx()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{dirty=true});
requestAnimationFrame(frame);
