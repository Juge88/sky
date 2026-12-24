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
      const end=e=>{delete this.wait[id];clearTimeout(tm);no(e)},tm=setTimeout(()=>end(new Error('timeout')),method==='GET'?6000:9000);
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
const cv=$('#dome'),cx=cv.getContext('2d'),base=$('#domeBase'),bx=base.getContext('2d');let W=0,H=0,R0=0,dpr=1;const V={z:1,px:0,py:0};
const L={names:true,lines:true};
$('#layers').innerHTML=[['names','Star names'],['lines','Constellations']].map(l=>`<button class="chip on" data-l="${l[0]}" aria-pressed="true">${l[1]}</button>`).join('');
$('#layers').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;const k=c.dataset.l;L[k]=!L[k];c.classList.toggle('on',L[k]);c.setAttribute('aria-pressed',L[k]);dirty=true};
function sizeAll(){
  // Setting a canvas's size wipes it, so only do it when the size really changed (the phone's address bar folding away also lands here),
  // and always ask for a fresh picture afterwards.
  dpr=window.devicePixelRatio||1;
  for(const el of [cv,$('#map'),$('#arm')]){const w=Math.round(el.clientWidth*dpr),h=Math.round(el.clientHeight*dpr);if(w&&(el.width!==w||el.height!==h)){el.width=w;el.height=h}}
  if(base.width!==cv.width||base.height!==cv.height){base.width=cv.width;base.height=cv.height}
  W=cv.clientWidth;H=cv.clientHeight;R0=W/2-32;dirty=true;armSig='';
}
addEventListener('resize',()=>{sizeAll();if(TAB==='night')drawMap()});
function proj(az,alt){const r=(90-alt)/90,a=az*D2R;return [W/2+V.px+V.z*R0*(-r*Math.sin(a)),H/2+V.py+V.z*R0*(-r*Math.cos(a))]}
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
  const f=GL.width/W,k=R0*V.z/90*1.5*f,n=GL.width,im=puff(RED?'150,30,20':'150,174,236');gx.globalAlpha=1;gx.clearRect(0,0,n,n);
  for(const [ra,dec,r,a] of MW){const h=hz(ra,dec);if(h.alt<-6)continue;const xy=proj(h.az,h.alt),x=xy[0]*f,y=xy[1]*f,q=r*k;
    if(x<-q||y<-q||x>n+q||y>n+q)continue;gx.globalAlpha=a*.42;gx.drawImage(im,x-q,y-q,2*q,2*q)}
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
  for(let a=0;a<360;a+=10){const k=a*D2R,r1=RR+3,r2=RR+(a%90===0?10:a%30===0?7:4);c.moveTo(ox-r1*Math.sin(k),oy-r1*Math.cos(k));c.lineTo(ox-r2*Math.sin(k),oy-r2*Math.cos(k))}c.stroke();
  c.textAlign='center';c.textBaseline='middle';c.font=`700 17px ${FB}`;
  for(const [lb,a] of [['N',0],['E',90],['S',180],['W',270]]){const k=a*D2R,rr=RR+19,x=ox-rr*Math.sin(k),y=oy-rr*Math.cos(k);if(y>4&&y<H-4&&x>4&&x<W-4){c.fillStyle=lb==='N'?PAL.north:PAL.ink;c.fillText(lb,x,y)}}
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
/* Touch. With the whole sky showing, one finger scrolls the page straight through the map, a tap picks, and two fingers zoom.
   Zoomed in, one finger looks around, and at the edge of the sky the page scrolls on. */
const PT=new Map();let G=null;
const two=()=>[...PT.values()].slice(0,2),pinchD=()=>{const a=two();return a.length<2?0:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)},pinchM=()=>{const a=two();return a.length<2?null:{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}};
cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(x){}PT.set(e.pointerId,{x:e.clientX,y:e.clientY});G={t:Date.now(),x:e.clientX,y:e.clientY,moved:PT.size>1,d0:pinchD(),z0:V.z,m:pinchM()}});
cv.addEventListener('pointermove',e=>{
  const p=PT.get(e.pointerId);if(!p||!G)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(PT.size>=2){const m=pinchM(),b=cv.getBoundingClientRect();G.moved=true;if(G.m){V.px+=m.x-G.m.x;V.py+=m.y-G.m.y}G.m=m;if(G.d0>0)setZoom(G.z0*pinchD()/G.d0,m.x-b.left-W/2,m.y-b.top-H/2);return}
  if(!G.moved&&Math.hypot(e.clientX-G.x,e.clientY-G.y)<=8)return;
  G.moved=true;if(V.z<=1.02)return;
  const y0=V.py;V.px+=dx;V.py+=dy;clampPan();dirty=true;
  const rest=dy-(V.py-y0);if(Math.abs(rest)>.5&&Math.abs(dy)>Math.abs(dx))window.scrollBy({top:-rest,behavior:'instant'});
});
function endPtr(e){const wasTap=G&&!G.moved&&PT.size===1&&Date.now()-G.t<700;PT.delete(e.pointerId);if(wasTap){const b=cv.getBoundingClientRect();onTap(e.clientX-b.left,e.clientY-b.top)}if(PT.size===0)G=null;else if(G){G.d0=pinchD();G.z0=V.z;G.m=pinchM()}}
cv.addEventListener('pointerup',endPtr);cv.addEventListener('pointercancel',e=>{PT.delete(e.pointerId);if(!PT.size)G=null});
for(const ev of ['touchstart','touchmove'])cv.addEventListener(ev,e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});   // two fingers belong to the map, never to the page
cv.addEventListener('gesturestart',e=>e.preventDefault());
function clampPan(){const m=(V.z-1)*R0;V.px=clamp(V.px,-m,m);V.py=clamp(V.py,-m,m);if(V.z<=1.02){V.px=0;V.py=0}}
function setZoom(z,mx=0,my=0){const old=V.z;V.z=clamp(z,1,6);const f=V.z/old;V.px=mx-(mx-V.px)*f;V.py=my-(my-V.py)*f;clampPan();dirty=true;
  const tt=TIERTXT[tier()],zoomed=V.z>1.02;cv.style.touchAction=zoomed?'none':'pan-y';put($('#dz'),`<b>${tt[0]}</b>${zoomed?'Drag to look around':tt[1]}`,true);$('#zout').disabled=!zoomed;$('#zin').disabled=V.z>5.99}
/* the + button zooms in on what the arm points at, when it's on the map */
$('#zin').onclick=()=>{const r=resolve(TG,simNow());if(r.alt<0)return setZoom(V.z*1.6);const q=proj(r.az,r.alt),x=q[0]-W/2,y=q[1]-H/2,on=Math.abs(x)<W/2&&Math.abs(y)<H/2;setZoom(V.z*1.6,on?x:0,on?y:0)};
$('#zout').onclick=()=>setZoom(V.z/1.6);
function segDist(px,py,s){const dx=s.x2-s.x1,dy=s.y2-s.y1,l=dx*dx+dy*dy,u=l?clamp(((px-s.x1)*dx+(py-s.y1)*dy)/l,0,1):0;return Math.hypot(px-(s.x1+u*dx),py-(s.y1+u*dy))}
function onTap(x,y){
  let best=null,bs=1e9;for(const h of HIT){const d=Math.hypot(h.x-x,h.y-y);if(d<=h.r){const s=d-h.pri*8;if(s<bs){bs=s;best=h}}}
  if(best){if(best.sun){toast('The pointer never aims at the Sun. Never point a telescope at it.');return}setTarget(mk(best.ref));renderQuick();return}
  let bc=-1,bd=18;for(const s of CONSEG){const d=segDist(x,y,s);if(d<bd){bd=d;bc=s.i}}
  if(bc>=0){setTarget(mk(D_CON[bc].id));renderQuick();return}
  const px=(x-W/2-V.px)/(V.z*R0),py=(y-H/2-V.py)/(V.z*R0),r=Math.hypot(px,py);if(r>1)return;
  setTarget({kind:'free',name:'This spot',sub:'A patch of sky you tapped',az:norm(Math.atan2(-px,-py)*R2D),alt:90-r*90});renderQuick();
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
const SV={pan:90,tilt:90};let lastF=performance.now(),yaw=Math.PI+0.55,pitch=0.42,dragA=null;
const armC=$('#arm');
armC.addEventListener('pointerdown',e=>{armC.setPointerCapture(e.pointerId);dragA={x:e.clientX,y:e.clientY}});
armC.addEventListener('pointermove',e=>{if(!dragA)return;yaw-=(e.clientX-dragA.x)*0.01;pitch=clamp(pitch+(e.clientY-dragA.y)*0.008,0.05,1.3);dragA={x:e.clientX,y:e.clientY}});
armC.addEventListener('pointerup',()=>dragA=null);armC.addEventListener('pointercancel',()=>dragA=null);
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
const WOOD={};WOOD.S=new Image();WOOD.S.onload=()=>{armSig=''};WOOD.S.src='data:image/jpeg;base64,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';WOOD.N=new Image();WOOD.N.onload=()=>{armSig=''};WOOD.N.src='data:image/jpeg;base64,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';WOOD.E=new Image();WOOD.E.onload=()=>{armSig=''};WOOD.E.src='data:image/jpeg;base64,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';WOOD.W=new Image();WOOD.W.onload=()=>{armSig=''};WOOD.W.src='data:image/jpeg;base64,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';WOOD.T=new Image();WOOD.T.onload=()=>{armSig=''};WOOD.T.src='data:image/jpeg;base64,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';
function drawArm(){
  // A model of the real pointer: cherry box (screen and button on the south face, north light at the back),
  // white light ring, black turntable, tilt motor in its black holder, round hub and the brass rod.
  const w=armC.clientWidth,h=armC.clientHeight;if(!w)return null;const c=armC.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
  const s=Math.min(w,h*1.1)/11,cx0=w/2,cy0=h*0.80,cyw=Math.cos(yaw),syw=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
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
    const side=shade(col,[0,0.3,0]);for(let k=0;k<=12;k++){poly(ring(add(far,mul(nax,len*k/12))),side,null)}
    poly(ring(near),shade(capCol||col,nax),'rgba(0,0,0,.3)');return {near,nax}};
  const BW=2.4,BH=2.44,TOP=BH;   // box 120 mm square, 61 mm tall (units of 25 mm)
  c.lineWidth=1.2;c.setLineDash([3,5]);c.strokeStyle=hexA(PAL.ink,.18);c.beginPath();for(let i=0;i<=48;i++){const a=i/48*2*Math.PI,q=P(4.3*Math.sin(a),0,4.3*Math.cos(a));i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.stroke();c.setLineDash([]);
  c.font=`700 15px ${FB}`;c.textAlign='center';for(const [lb,az] of [['N',0],['E',90],['S',180],['W',270]]){const q=P(4.3*Math.sin(az*D2R),0,4.3*Math.cos(az*D2R));c.fillStyle=lb==='N'?PAL.north:PAL.ink2;c.fillText(lb,q[0],q[1]+5)}
  // power cable out the west side toward the back
  {c.strokeStyle=RED?C.black:'#e9e9ec';c.lineWidth=Math.max(2,s*.12);c.lineCap='round';c.beginPath();let q=P(0,0.3,BW);c.moveTo(q[0],q[1]);q=P(0.2,0.05,3.3);c.quadraticCurveTo(q[0],q[1]-s*.2,q[0],q[1]);q=P(1.4,0.05,4.6);c.lineTo(q[0],q[1]);c.stroke()}
  box([0,BH/2,0],[BW,0,0],[0,BH/2,0],[0,0,BW],C.wood,(n,f)=>{
    if(n[1]>0.9){poly([[-BW,TOP+.001,-BW],[BW,TOP+.001,-BW],[BW,TOP+.001,BW],[-BW,TOP+.001,BW]],shade(C.top,n),'rgba(0,0,0,.25)')}
    if(n[2]<-0.9){   // south face: the screen and the button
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
      const k2=0.55+0.45*Math.max(0,dot(n,L));c.fillStyle=`rgba(10,6,4,${((1-k2)*0.85).toFixed(3)})`;c.fill();c.restore();poly([tl,tr,br,bl],null,'rgba(0,0,0,.35)');
      if(k==='S'){   // the live screen sits in the photo's screen opening
        const at=(u,v)=>[-BW+u*2*BW,BH*(1-v),-BW-.01];poly([at(.252,.36),at(.44,.36),at(.44,.61),at(.252,.61)],C.screen,'rgba(255,255,255,.25)');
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
  const lc=ledColors(ptrNow()),sig=[SV.pan.toFixed(1),SV.tilt.toFixed(1),yaw.toFixed(3),pitch.toFixed(3),RED,armC.width,lc.leds.join()].join('|');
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
const NOTE='Drag the picture sideways to turn it.';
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
  $('#nvSum').textContent=({off:'Off',auto:'Automatic',on:'Always on'})[S.red]||'Off';$('#plSum').textContent=PLACES.length?PLACES.length+' place'+(PLACES.length===1?'':'s'):'None yet';swShow();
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
      await loadPlaces();rlStatus();
      if(offPick&&performance.now()-offPick<120000)setTarget(TG);offPick=0;      // picked while it was still connecting: send it now
      setInterval(pollState,HOSTED?1500:700)}}catch(e){}
  if(!DEV){tries++;linkText()}
  if(!DEV&&/^https?:/.test(location.protocol))setTimeout(probe,HOSTED?(document.hidden?20000:5000):4000);   // the pointer can be busy for a few seconds; keep trying
}

/* ---------- my places: storage ---------- */
const phKey=id=>'sp_ph_'+id,phGet=id=>{try{return localStorage.getItem(phKey(id))||''}catch(e){return ''}},phSet=(id,u)=>{try{u?localStorage.setItem(phKey(id),u):localStorage.removeItem(phKey(id))}catch(e){}};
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
async function loadPlaces(){
  await Promise.race([carried,new Promise(r=>setTimeout(r,3000))]);const mine=store.get('sp_places'),kept=Array.isArray(mine)?mine:[];
  if(DEV){
    try{const j=await (await pfetch('/api/places')).json();
      if(j&&Array.isArray(j.places)){
        if(!j.places.length&&j.fresh&&kept.length){                                   // a pointer nobody has set up yet (or a replaced one): give it what this phone kept
          PLACES=kept;PHOTO={};if(await savePlaces(true))for(const p of PLACES){const u=phGet(p.id);if(u)await savePhoto(p.id,u,true)}
        }else{
          PLACES=j.places;PHOTO={};const give=store.get('sp_give'),g=give&&placeById(give);
          for(const p of PLACES){const u=phGet(p.id);if(u&&(p.photo||p===g))PHOTO[p.id]=u}             // the copy on this phone first, so nothing waits
          if(g&&!g.photo&&phGet(give))await savePhoto(give,phGet(give),true);                          // the picture an older app had built in: hand it to the pointer
          if(give&&(!g||g.photo))store.set('sp_give',null);
          await Promise.all(PLACES.filter(p=>p.photo).map(async p=>{try{const r=await pfetch('/api/photo?id='+p.id);if(r.ok)PHOTO[p.id]=await r.text()}catch(e){}}));
          store.set('sp_places',PLACES);for(const p of PLACES)if(PHOTO[p.id])phSet(p.id,PHOTO[p.id]);else if(!p.photo&&p!==g)phSet(p.id,'');      // keep a copy for when the pointer is off
        }}}catch(e){}
  }else{PLACES=kept;for(const p of PLACES){const u=phGet(p.id);if(u)PHOTO[p.id]=u}}
  if(TG.kind==='home'||TG.kind==='place'){const p=placeOf(TG),g=p&&mk(refOf(p));TG=g||mk('iss')}
  dirty=true;renderQuick();renderPlaces();if(TAB==='sky')renderTarget(true);
}
async function savePlaces(quiet){
  store.set('sp_places',PLACES);
  if(DEV){
    const body=PLACES.map(p=>[p.id,p.name,(+p.lat).toFixed(5),(+p.lon).toFixed(5)].join('|')).join('\n');
    try{const r=await pfetch('/api/places',{method:'POST',headers:{'Content-Type':'text/plain'},body});if(!r.ok)throw 0}
    catch(e){if(!quiet)toast('Couldn’t save to the pointer. Check the connection and try again.');return false}
  }
  return true;
}
async function savePhoto(id,u,quiet){
  if(u)PHOTO[id]=u;else delete PHOTO[id];
  const p=placeById(id);if(p)p.photo=!!u;
  if(DEV){try{const r=await pfetch('/api/photo?id='+id,{method:'POST',headers:{'Content-Type':'text/plain'},body:u||''});if(!r.ok)throw 0}catch(e){if(p&&quiet)p.photo=false;if(!quiet)toast('Couldn’t save the photo to the pointer.')}}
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
  $('#plSave').disabled=true;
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
