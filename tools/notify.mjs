/* Sends the phone alerts for the Fantasy Hall of Fame. Runs from .github/workflows/notify.yml.
   Needs the repo secret PUSH_KEY, which is made inside the app (My look > Notifications). No packages used. */
import crypto from 'node:crypto';
import fs from 'node:fs';
const DB=process.env.HOF_DB||'https://dynasty-draft-4934f-default-rtdb.firebaseio.com',ESPN=process.env.HOF_ESPN||'https://site.api.espn.com/apis/site/v2/sports/',APP='https://lgw2222.github.io/fantasy-hall-of-fame/';
const SP={NFL:'football/nfl',NBA:'basketball/nba',CFB:'football/college-football',CBB:'basketball/mens-college-basketball'};
const GN={jam:'Fantasy Jam',bowl:'Fantasy Bowl',dia:'Fantasy Baseball',hoops:'Hoops',threes:'the 3-Point Contest',derby:'the Home Run Derby',baseball:'batting practice',football:'Football',drag:'the Drag Race',range:'the Target Range',kart:'a Grand Prix cup'};
const u8=s=>Buffer.from(s,'base64url'),b64=b=>Buffer.from(b).toString('base64url'),J=JSON.stringify,wait=ms=>new Promise(r=>setTimeout(r,ms)),txt=(v,n=60)=>String(v??'').replace(/[\u0000-\u001f<>]/g,'').slice(0,n),obj=v=>v&&typeof v==='object'?v:{},num=n=>Math.floor(+n||0).toLocaleString('en-US'),idOk=s=>/^[\w-]{1,60}$/.test(s);
const db=async(p,o)=>{const r=await fetch(`${DB}/hof/${p}.json`,{signal:AbortSignal.timeout(20000),...o});if(!r.ok)throw Error('database '+r.status);return r.json()},put=(p,v,m='PUT')=>db(p,{method:m,body:J(v)});
/* only the real push services, never an address somebody typed into the database */
const HOST=/^(fcm\.googleapis\.com|([\w-]+\.)*push\.apple\.com|([\w-]+\.)*push\.services\.mozilla\.com|([\w-]+\.)*notify\.windows\.com)$/;
export const goodSub=s=>{try{const u=new URL(s.endpoint);return u.protocol==='https:'&&!u.port&&!u.username&&HOST.test(u.hostname)&&u8(s.keys.p256dh).length===65&&u8(s.keys.auth).length===16}catch{return false}};
export function readKey(t){const[p,d]=String(t||'').trim().split('.');if(!p||!d)return null;const P=u8(p),D=u8(d);if(P.length!==65||P[0]!==4||D.length!==32)return null;const e=crypto.createECDH('prime256v1');e.setPrivateKey(D);if(!e.getPublicKey().equals(P))return null;return{pub:b64(P),key:crypto.createPrivateKey({format:'jwk',key:{kty:'EC',crv:'P-256',x:b64(P.subarray(1,33)),y:b64(P.subarray(33)),d:b64(D)}})}}
/* RFC 8291: scramble the text so only that phone can read it */
export function seal(sub,text){const ua=u8(sub.keys.p256dh),au=u8(sub.keys.auth),e=crypto.createECDH('prime256v1'),pub=e.generateKeys(),sh=e.computeSecret(ua),salt=crypto.randomBytes(16),H=(ikm,s,i,n)=>Buffer.from(crypto.hkdfSync('sha256',ikm,s,i,n)),ikm=H(sh,au,Buffer.concat([Buffer.from('WebPush: info\0'),ua,pub]),32),c=crypto.createCipheriv('aes-128-gcm',H(ikm,salt,Buffer.from('Content-Encoding: aes128gcm\0'),16),H(ikm,salt,Buffer.from('Content-Encoding: nonce\0'),12)),hd=Buffer.alloc(5);hd.writeUInt32BE(4096);hd[4]=65;return Buffer.concat([salt,hd,pub,c.update(Buffer.concat([Buffer.from(text),Buffer.from([2])])),c.final(),c.getAuthTag()])}
async function push(K,sub,m){const a=new URL(sub.endpoint).origin,h=b64(J({typ:'JWT',alg:'ES256'}))+'.'+b64(J({aud:a,exp:Math.floor(Date.now()/1000)+36000,sub:APP})),sg=crypto.sign('sha256',Buffer.from(h),{key:K.key,dsaEncoding:'ieee-p1363'});const r=await fetch(sub.endpoint,{method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),headers:{authorization:`vapid t=${h}.${b64(sg)}, k=${K.pub}`,'content-encoding':'aes128gcm','content-type':'application/octet-stream',ttl:'21600',urgency:'high'},body:seal(sub,J(m))});return r.status}
/* the same rules the app uses to grade a bet */
export const grade=(q,a,h)=>{const v=q.k==='ou'?(q.s?q.n-(a+h):a+h-q.n):(q.s?h-a:a-h)+(q.k==='sp'?q.n:0);return v>0?'w':v<0?'l':'p'};
const legT=q=>q.k==='ou'?`${q.s?'Under':'Over'} ${+q.n}, ${txt(q.a,30)} at ${txt(q.h,30)}`:`${txt(q.s?q.h:q.a,30)} ${q.k==='ml'?'to win':(q.n>0?'+':'')+(+q.n||'even')}`,pay=q=>Math.floor(q.n*q.g.reduce((a,e)=>e.r==='p'?a:a*e.x,1)+1e-6);
const FIN={};async function final(e){if(FIN[e.e])return FIN[e.e];if(!SP[e.l]||!/^\d{5,12}$/.test(e.e))return null;try{const r=await fetch(ESPN+SP[e.l]+'/summary?event='+e.e,{signal:AbortSignal.timeout(20000)});if(!r.ok)return null;const k=(await r.json()).header?.competitions?.[0],s=k?.status?.type||{},t=z=>parseFloat(k?.competitors?.find(x=>x.homeAway===z)?.score);if(/CANCEL|POSTPON|ABANDON/.test(s.name||''))return FIN[e.e]=[0,0,1];if(s.state==='post'&&s.completed&&isFinite(t('away'))&&isFinite(t('home')))return FIN[e.e]=[t('away'),t('home'),0]}catch{}return null}
const slips=c=>Object.entries(obj(c?.sl)).filter(([k,q])=>idOk(k)&&q&&q.n>0&&Array.isArray(q.g)&&q.g.length&&q.g.every(e=>e&&/^(ml|sp|ou)$/.test(e.k)&&e.x>1&&e.d>0)).slice(0,40);
const names=JSON.parse(fs.readFileSync(new URL('./names.json',import.meta.url)));
const dayIn=(tz,now)=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:tz,year:'numeric',month:'numeric',day:'numeric',hour:'numeric',hourCycle:'h23'}).formatToParts(now).map(x=>[x.type,x.value]));return[`${p.year}-${p.month}-${p.day}`,+p.hour]};
export async function round(K,now=Date.now()){
 const pu=obj(await db('push')),done=obj(pu.done),mark={};if(pu.pub!==K.pub)await put('push/pub',K.pub);
 const devs=Object.entries(obj(pu.sub)).flatMap(([who,d])=>Object.entries(obj(d)).filter(([k,s])=>idOk(who)&&idOk(k)&&s&&s.pub===K.pub&&goodSub(s.s)).slice(0,6).map(([k,s])=>({who,k,s:s.s,o:obj(s.o),t:+s.t||0,tz:s.tz}))).slice(0,120);
 if(!devs.length)return{sent:0,hot:false};
 const[bank,ppl,live,scores]=(await Promise.all(['bank','people','live','scores'].map(p=>db(p)))).map(obj),nm=i=>names[i]||txt(ppl[i]?.n,24);let sent=0,hot=false;
 const say=async(d,key,t,b,g)=>{key=`${d.k}_${key}`.replace(/[^\w-]/g,'').slice(0,150);if(done[key]||mark[key])return;mark[key]=now;let c=0;try{c=await push(K,d.s,{t,b:txt(b,300),g,k:key})}catch{}if(c===404||c===410)await put(`push/sub/${d.who}/${d.k}`,null).catch(()=>{});else if(c>=200&&c<300)sent++;else{delete mark[key];console.log('one alert was not accepted, code',c)}};
 const was=obj(pu.top),top={};for(const g in GN){const[a]=Object.entries(obj(scores[g])).filter(([i,v])=>nm(i)&&Number.isInteger(v)&&v>0&&v<1000).sort((x,y)=>y[1]-x[1]);if(a)top[g]={i:a[0],s:a[1]}}
 const act=[];for(const[i,c]of Object.entries(bank))if(nm(i))for(const e of Object.values(obj(c.lg)))if(e?.a==='bet'&&e.t>now-72e5&&e.t<=now+6e4&&idOk(String(e.id)))act.push([i,e]);
 for(const d of devs){const on=k=>d.o[k]===1,c=bank[d.who];
  await say(d,'hi','Notifications are on','You will hear about the things you picked in the Hall of Fame.','');
  for(const[id,q]of slips(c)){for(const e of q.g){if(on('start')&&e.d>now-6e5&&e.d<now+9e5)await say(d,'st'+e.e,`${txt(e.a,30)} at ${txt(e.h,30)} is ${e.d>now?'about to start':'starting'}`,'Your bet: '+legT(e)+(q.g.length>1?', part of a parlay':''),'b:live');
    if(!e.r&&now>e.d+54e5&&on('bet')){const f=await final(e);if(f)e.r=f[2]?'p':grade(e,f[0],f[1])}
    if(!e.r&&(on('bet')&&now>e.d+48e5&&now<e.d+216e5||on('start')&&e.d>now&&e.d<now+18e5))hot=true}
   if(!on('bet'))continue;const nme=q.g.length>1?q.g.length+'-pick parlay':'bet',miss=q.g.find(e=>e.r==='l');
   if(miss)await say(d,'r'+id,`Your ${nme} lost`,legT(miss)+(q.g.length>1?' missed.':'.'),'b:mine');
   else if(q.g.every(e=>e.r)){if(q.g.every(e=>e.r==='p'))await say(d,'r'+id,`Your ${nme} was a push`,`${num(q.n)} coins are on the way back. Open the app to collect.`,'b:mine');else await say(d,'r'+id,`Your ${nme} won!`,`${q.g.length>1?'Every pick hit':legT(q.g[0])}. Open the app to collect ${num(pay(q))} coins.`,'b:mine')}}
  if(on('high'))for(const g in top){const a=was[g];if(a&&a.i===d.who&&top[g].i!==d.who&&top[g].s>a.s)await say(d,`hs${g}${top[g].i}${top[g].s}`,`${nm(top[g].i)} took your high score`,`${top[g].s} in ${GN[g]}. You had ${a.s}.`,'')}
  if(on('fbet'))for(const[i,e]of act)if(i!==d.who&&e.t>d.t)await say(d,'fb'+e.id,`${nm(i)} placed a bet`,txt(e.x,220),'b:live');
  if(on('here'))for(const v of Object.values(live))if(v&&v.i!==d.who&&nm(v.i)&&v.t>now-9e4)await say(d,`in${v.i}_${Math.floor(now/144e5)}`,`${nm(v.i)} is in the Hall of Fame`,'Tap to go walk around with them.','');
  if(on('coins')&&c)try{const[day,h]=dayIn(d.tz,now);if(h>=17&&h<21&&c.d!==day)await say(d,'dc'+day,'Your 100 coins are waiting','Open the app before midnight to get them.','')}catch{}
 }
 if(J(top)!==J(was)&&Object.keys(top).length)await put('push/top',top);
 for(const k in done)if(now-done[k]>2592e6)mark[k]=null;if(Object.keys(mark).length)await put('push/done',mark,'PATCH');
 return{sent,hot}}
if(process.argv[2]==='run'){const K=readKey(process.env.PUSH_KEY);if(!process.env.PUSH_KEY)console.log('No PUSH_KEY secret yet, so there is nothing to send.');else if(!K){console.log('The PUSH_KEY secret is not a key from the app. Copy it again.');process.exit(1)}
 else{const end=Date.now()+50*6e4;for(;;){let r={sent:0,hot:true};try{r=await round(K);console.log('sent',r.sent)}catch(e){console.log('skipped a round:',e.message)}if(!r.hot||Date.now()>end)break;await wait(12e4)}}}
