'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import {scenarios,demos,golden} from '../lib/data';

const chats={upi:['Buyer: I paid ₹15,000 ✅','Approve collect request','Enter PIN to RECEIVE','🚨 PIN = sending money!'],kyc:['Bank: KYC expired!','Account freeze in 2 hrs','Share OTP now','🚨 Bank never asks OTP'],amma:['Hi Amma, new number','Phone broke 😢','Send ₹25,000, dont call','🚨 Verify by voice first'],qr:['Support: Refund ready','Scan QR code','Enter PIN to get refund','🚨 QR+PIN sends money'],job:['Earn ₹5,000/day 💸','Pay ₹999 registration','Money doubles in 7 days','🚨 Guaranteed = scam'],screen:['Delivery failed 📦','Install AnyDesk','Share code with us','🚨 Remote access trap']};
const flagGame=[
 {t:'URGENT!!',why:'Urgency pressure'},{t:'Your account will be BLOCKED today.',why:'Fear threat'},
 {t:'Click',why:''},{t:'bank-verify-kyc.xyz',why:'Fake look-alike link'},{t:'and share your',why:''},
 {t:'OTP + PIN',why:'Bank never asks OTP/PIN'},{t:'in',why:''},{t:'10 minutes',why:'Artificial deadline'},
 {t:'Do not tell anyone.',why:'Secrecy instruction'}];
const BADGES=[
 {id:'first',icon:'🌱',name:'First Shield',test:(d,x)=>Object.keys(d).length>=1},
 {id:'half',icon:'🔥',name:'Halfway Hero',test:(d,x)=>Object.keys(d).length>=3},
 {id:'all',icon:'🏆',name:'Scam Slayer',test:(d,x)=>Object.keys(d).length>=6},
 {id:'perfect',icon:'💯',name:'Perfect 100',test:(d,x)=>Object.values(d).includes(100)},
 {id:'xp',icon:'⭐',name:'500 XP Club',test:(d,x)=>x>=500},
 {id:'spotter',icon:'👁️',name:'Flag Spotter',test:(d,x,s)=>s>=5}];

function Phone({lines}){return <div className="phone"><div className="notch"/><div className="chat">{lines.map((l,i)=><div key={i} className={'bubble '+(i===lines.length-1?'warn':i%2?'me':'them')}>{l}</div>)}</div></div>}
function Mini({id}){return <div className="miniPhone">{(chats[id]||[]).slice(0,3).map((l,i)=><div key={i} className={'miniBubble '+(i===2?'red':'')}>{l}</div>)}</div>}
function Confetti(){return <div className="confetti" aria-hidden="true">{Array.from({length:60}).map((_,i)=><i key={i} style={{left:(i*37%100)+'%',background:['#22d3ee','#e879f9','#facc15','#4ade80','#fb7185'][i%5],animationDelay:(i%12)*0.12+'s',transform:`rotate(${i*47}deg)`}}/>)}</div>}
function Gauge({score}){const r=80,c=2*Math.PI*r,off=c-(score/100)*c;
 return <div className="gaugeWrap"><svg viewBox="0 0 200 200" className="gaugeSvg">
  <circle cx="100" cy="100" r={r} className="gaugeTrack"/>
  <circle cx="100" cy="100" r={r} className="gaugeArc" strokeDasharray={c} strokeDashoffset={off}
   stroke={score>=60?'#ef4444':score>=30?'#f59e0b':'#22c55e'}/></svg>
  <div className="gaugeNum">{score}<small>/100</small></div></div>}
function TypingChat({id}){const lines=chats[id]||[];const [shown,setShown]=useState(0);const [typing,setTyping]=useState(true);
 useEffect(()=>{setShown(0);setTyping(true);let i=0;let t;
  const tick=()=>{setTyping(true);t=setTimeout(()=>{i++;setShown(i);setTyping(i<lines.length);if(i<lines.length)t=setTimeout(tick,500);},900);};
  tick();return ()=>clearTimeout(t);},[id]);
 return <div className="typingPhone"><div className="typingHead">💬 Scammer chat <span>TRAINING</span></div>
  <div className="chat">{lines.slice(0,shown).map((l,i)=><div key={i} className={'bubble '+(i===lines.length-1?'warn':i%2?'me':'them')}>{l}</div>)}
  {typing&&<div className="bubble them typing"><i/><i/><i/></div>}</div></div>}

export default function Home(){
 const [tab,setTab]=useState('sim');const [large,setLarge]=useState(false);
 const [theme,setTheme]=useState('dark');
 const [active,setActive]=useState(null);const [step,setStep]=useState(0);
 const [picked,setPicked]=useState(null);const [score,setScore]=useState(0);
 const [done,setDone]=useState({});const [text,setText]=useState('');
 const [result,setResult]=useState(null);const [img,setImg]=useState(null);
 const [loading,setLoading]=useState(false);const [expAmt,setExpAmt]=useState('');const [expPayee,setExpPayee]=useState('');
 const [xp,setXp]=useState(0);const [streak,setStreak]=useState(0);
 const [spotted,setSpotted]=useState([]);const [spotMsg,setSpotMsg]=useState('');
 const [player,setPlayer]=useState('');const [board,setBoard]=useState([]);
 const [saved,setSaved]=useState(false);
 useEffect(()=>{try{
   setDone(JSON.parse(localStorage.getItem('mm-done')||'{}'));
   setXp(+localStorage.getItem('mm-xp')||0);
   const today=new Date().toDateString(),last=localStorage.getItem('mm-last');
   let s=+localStorage.getItem('mm-streak')||0;
   if(last!==today){const y=new Date(Date.now()-864e5).toDateString();s=(last===y?s+1:1);
     localStorage.setItem('mm-streak',s);localStorage.setItem('mm-last',today);}
   setStreak(s||1);
   setBoard(JSON.parse(localStorage.getItem('mm-board')||'[]'));
   setSpotted(JSON.parse(localStorage.getItem('mm-spotted')||'[]'));
   const th=localStorage.getItem('mm-theme')||'dark';setTheme(th);
 }catch{}},[]);
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('mm-theme',theme)}catch{}},[theme]);
 const shield=useMemo(()=>{const v=Object.values(done);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/6):0},[done]);
 const completed=Object.keys(done).length;
 const level=Math.floor(xp/200)+1, levelPct=(xp%200)/2;
 const levelName=['Rookie','Aware','Guardian','Shield Pro','Scam Slayer','MoneyMentor Legend'][Math.min(level-1,5)];
 function addXp(n){setXp(x=>{const v=x+n;localStorage.setItem('mm-xp',v);return v;});}
 function start(s){setActive(s);setStep(0);setPicked(null);setScore(0);setSaved(false);}
 function choose(c){if(picked)return;setPicked(c);if(c.ok){setScore(s=>s+50);addXp(50);}}
 function next(){if(step+1<active.steps.length){setStep(step+1);setPicked(null);}else{
   const nd={...done,[active.id]:score};setDone(nd);localStorage.setItem('mm-done',JSON.stringify(nd));
   if(score===100)addXp(50);
   setActive({...active,finished:true,final:score});}}
 function spot(i){const f=flagGame[i];
   if(!f.why){setSpotMsg('That part is normal text — look for pressure, secrecy, fake links, OTP/PIN asks.');return;}
   if(spotted.includes(i))return;
   const ns=[...spotted,i];setSpotted(ns);localStorage.setItem('mm-spotted',JSON.stringify(ns));
   addXp(20);setSpotMsg('🚩 Spotted: '+f.why+' (+20 XP)');}
 const totalFlags=flagGame.filter(f=>f.why).length;
 function saveBoard(){if(!player.trim())return;
   const entry={name:player.trim(),shield,xp,level,date:new Date().toLocaleDateString('en-IN')};
   const nb=[...board.filter(b=>b.name.toLowerCase()!==entry.name.toLowerCase()),entry]
     .sort((a,b)=>b.xp-a.xp).slice(0,10);
   setBoard(nb);localStorage.setItem('mm-board',JSON.stringify(nb));setSaved(true);}
 async function check(t=text){setLoading(true);setResult(null);let image=null;
   if(img){const buf=await img.arrayBuffer();let bin='';const bytes=new Uint8Array(buf);
     for(let i=0;i<bytes.length;i+=8192)bin+=String.fromCharCode(...bytes.subarray(i,i+8192));
     image={type:img.type,data:btoa(bin)};}
   try{const r=await fetch('/api/check',{method:'POST',headers:{'Content-Type':'application/json'},
     body:JSON.stringify({text:t,image,expectedAmount:expAmt,expectedPayee:expPayee})});
     setResult(await r.json());addXp(10);}catch{setResult({score:0,verdict:'Could not check — try again',source:'offline',flags:[],steps:['Verify on official bank app/number.']});}
   setLoading(false);}
 return <main className={large?'large':''}>
  <div className="orbs" aria-hidden="true"><i/><i/><i/></div>
  <header className="hero"><div className="heroGrid"><div>
   <div className="badge">🛡️ IDEA SPARK 2026 • TRAINING SIMULATOR • TABLE TOP 💥</div>
   <div className="shieldOrb">🛡️</div>
   <h1>Money<span>Mentor</span></h1>
   <p className="tag">Financial Fraud Awareness Simulator</p>
   <p className="line">“Practise the scam safely today, so a real scam fails tomorrow.”</p>
   <div className="statBar">
     <div><b>{shield}/100</b><span>Shield Score</span></div>
     <div><b>⭐ {xp} XP</b><span>Level {level} • {levelName}</span></div>
     <div><b>🔥 {streak}</b><span>Day streak</span></div>
     <div><b>{completed}/6</b><span>Scenarios</span></div>
   </div>
   <div className="levelBar"><i style={{width:levelPct+'%'}}/></div>
   <p className="muted">{200-(xp%200)} XP to Level {level+1}</p>
   <div className="badgeRow">{BADGES.map(b=>{const got=b.test(done,xp,spotted.length);
     return <div key={b.id} className={'achieve '+(got?'got':'locked')} title={b.name}>
     <span>{got?b.icon:'🔒'}</span><small>{b.name}</small></div>})}</div>
   <button className="ghost" onClick={()=>setLarge(!large)}>{large?'Normal text':'Large text (elderly-friendly)'}</button>
   <button className="ghost" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?'☀️ Light mode':'🌙 Dark mode'}</button>
  </div><Phone lines={chats.upi}/></div></header>

  <section aria-label="Animated demo video"><h2>🎬 MoneyMentor Animated Video (24 seconds)</h2>
  <video className="demoVideo" controls autoPlay muted loop playsInline poster="/moneymentor-poster.png" src="/moneymentor-demo.mp4"/>
  <p><small>TRAINING — fictional demo video. Press play / unmute controls for presentation.</small></p>
  <div className="reel">
   {[['📱','Fake UPI Collect','PIN to receive? Trap!'],['🏦','KYC Call','OTP asked? Hang up!'],['💬','Hi Amma','New number? Verify voice!'],['🔍','Check Before Trust','Paste → Risk Score → Safe steps']].map(([e,t,d])=>
   <article key={t} className="reelCard"><div className="play">▶</div><div className="bigEmoji">{e}</div><h3>{t}</h3><p>{d}</p><div className="progress"><i/></div><small>Animated training demo • fictional</small></article>)}
  </div>
  <div className="gallery">
   <div className="shot shot1"><div className="bigEmoji">🚨</div><h3>Urgency = Red Flag</h3><p>“Blocked today! Click now!”</p></div>
   <div className="shot shot2"><div className="bigEmoji">🏦</div><h3>Verify Officially</h3><p>Bank app / number on card only</p></div>
   <div className="shot shot3"><div className="bigEmoji">✅</div><h3>Check Bank Credit</h3><p>Screenshot is not proof</p></div>
   <div className="shot shot4"><div className="bigEmoji">📞</div><h3>1930 First Hour</h3><p>cybercrime.gov.in</p></div>
  </div></section>

  <nav className="tabs">
   <button className={tab==='sim'?'on':''} onClick={()=>setTab('sim')}>🎮 Simulator</button>
   <button className={tab==='spot'?'on':''} onClick={()=>setTab('spot')}>👁️ Spot Red Flags</button>
   <button className={tab==='check'?'on':''} onClick={()=>setTab('check')}>✅ VERIFY</button>
   <button className={tab==='board'?'on':''} onClick={()=>setTab('board')}>🏆 Leaderboard</button>
   <button className={tab==='rules'?'on':''} onClick={()=>setTab('rules')}>⭐ Golden Rules</button>
  </nav>

  {tab==='sim'&&<section>
   {!active&&<div className="grid">{scenarios.map((s,idx)=><article key={s.id} className="card hoverLift" style={{animationDelay:idx*0.08+'s'}} onClick={()=>start(s)}>
     <div className="wm">TRAINING</div><Mini id={s.id}/><div className="icon">{s.icon}</div><h3>{s.title}</h3><p>{s.tag}</p>
     <div className="cardProgress"><i style={{width:(done[s.id]||0)+'%'}}/></div>
     {done[s.id]!==undefined&&<p className="done">✅ Completed • {done[s.id]}/100</p>}<button>Play scenario →</button></article>)}</div>}
   {active&&!active.finished&&<article className="panel">
     <div className="wm">TRAINING — NOT REAL</div><h2>{active.icon} {active.title}</h2>
     <div className="simLayout"><TypingChat key={active.id+step} id={active.id}/>
     <div><p className="intro">{active.intro}</p>
     <p className="muted">Step {step+1}/{active.steps.length} • Score {score} • ⭐ {xp} XP</p>
     <div className="stepDots">{active.steps.map((_,i)=><i key={i} className={i<=step?'on':''}/>)}</div>
     <h3>{active.steps[step].q}</h3>
     {active.steps[step].choices.map((c,i)=><button key={i} className={'choice '+(picked?(c.ok?'ok':picked===c?'bad':''):'')} onClick={()=>choose(c)}>{c.t}</button>)}
     {picked&&<div className={picked.ok?'good popIn':'alert shake'}><b>{picked.ok?'✅ Scam stopped! +50 XP':'🚨 That is the trap!'}</b><p>{picked.why}</p>
       <h4>Red flags</h4><ul>{active.steps[step].flags.map(f=><li key={f}>🚩 {f}</li>)}</ul>
       <button onClick={next}>{step+1<active.steps.length?'Next step →':'Finish'}</button></div>}
     </div></div>
     <button className="ghost" onClick={()=>setActive(null)}>← All scenarios</button>
   </article>}
   {active?.finished&&<article className="panel center relative">
     {active.final===100&&<Confetti/>}
     <h2>{active.final}/100 {active.final===100?'— Scam stopped! 🏆':''}</h2>
     <Gauge score={active.final}/>
     <p>Shield Score now {shield}/100 • {completed}/6 completed • Level {level} {levelName}</p>
     {completed===6&&<div className="cert"><Confetti/><h3>🏅 MoneyMentor Certificate</h3>
       <p>Completed all 6 fraud-awareness simulations.</p><p>Shield Score: {shield}/100 • {xp} XP</p>
       <button onClick={()=>window.print()}>Print certificate</button></div>}
     <button onClick={()=>setActive(null)}>Play another</button></article>}
  </section>}

  {tab==='spot'&&<section className="panel">
   <h2>👁️ Spot the Red Flags Game</h2>
   <p>Tap every suspicious part of this fake message. Found <b>{spotted.length}/{totalFlags}</b> 🚩 • +20 XP each</p>
   <div className="spotProgress"><i style={{width:(spotted.length/totalFlags*100)+'%'}}/></div>
   <div className="spotMsg">{flagGame.map((f,i)=>
     <button key={i} className={'spotWord '+(spotted.includes(i)?'found':'')} onClick={()=>spot(i)}>
     {spotted.includes(i)?'🚩 ':''}{f.t}</button>)}</div>
   {spotMsg&&<p className="spotFeedback">{spotMsg}</p>}
   {spotted.length>=totalFlags&&<div className="good center relative"><Confetti/>
     <h3>🏆 All red flags spotted! Flag Spotter badge unlocked</h3>
     <p>Urgency + fear + fake link + OTP/PIN + secrecy = scam. Pause, verify officially.</p></div>}
   <button className="ghost" onClick={()=>{setSpotted([]);localStorage.setItem('mm-spotted','[]');setSpotMsg('');}}>Reset game</button>
  </section>}

  {tab==='check'&&<section className="panel">
   <h2>✅ VERIFY — Check Before You Trust</h2>
   <p>Paste suspicious message / link, or upload screenshot. Guidance only — not 100% proof. Verify with bank/official app.</p>
   <div className="demos">{demos.map(d=><button key={d.label} className="ghost" onClick={()=>{setText(d.text);check(d.text);}}>{d.label}</button>)}</div>
   <div className="expGrid">
     <input value={expAmt} onChange={e=>setExpAmt(e.target.value)} placeholder="Expected amount ₹ (optional)" inputMode="numeric"/>
     <input value={expPayee} onChange={e=>setExpPayee(e.target.value)} placeholder="Expected payee name (optional)"/>
    </div>
    <textarea rows="5" value={text} onChange={e=>setText(e.target.value)} placeholder="Paste suspicious SMS / WhatsApp / LINK here to verify..."/>
   <label className="upload">📷 Upload screenshot (optional, for AI check)
     <input type="file" accept="image/*" onChange={e=>setImg(e.target.files[0]||null)}/></label>
   {img&&<div><img className="preview" src={URL.createObjectURL(img)} alt="preview"/><p className="muted">{img.name} — analysed, not stored by this app.</p></div>}
   <button className="primary" disabled={loading||(!text&&!img)} onClick={()=>check()}>{loading?'🔍 Checking...':'Check risk →'}</button>
   {result&&<div className={'result popIn '+(result.score>=60?'high':result.score>=30?'mid':'low')}>
     <Gauge score={result.score}/><h3 className="center">{result.verdict}</h3>
     <p className="muted center">{result.source}{result.note?' • '+result.note:''}</p>
     <h4>Red flags</h4><ul>{(result.flags||[]).map(f=><li key={f}>🚩 {f}</li>)}</ul>
     <h4>Safe next steps</h4><ol>{(result.steps||[]).map(s=><li key={s}>{s}</li>)}</ol></div>}
  </section>}

  {tab==='board'&&<section className="panel">
   <h2>🏆 Local Leaderboard</h2>
   <p>Save your score on this device. Challenge friends & family!</p>
   <div className="expGrid"><input value={player} onChange={e=>setPlayer(e.target.value)} placeholder="Your name"/>
   <button onClick={saveBoard} disabled={!player.trim()}>Save my score ({xp} XP)</button></div>
   {saved&&<p className="done">✅ Saved!</p>}
   {board.length===0?<p className="muted">No scores yet — be the first Shield Pro!</p>:
   <ol className="board">{board.map((b,i)=><li key={b.name+i}>
     <span>{['🥇','🥈','🥉'][i]||(i+1)+'.'} <b>{b.name}</b></span>
     <span>⭐ {b.xp} XP • 🛡️ {b.shield}/100 • Lv {b.level}</span><small>{b.date}</small></li>)}</ol>}
   <h3>🎖️ Your Badges</h3>
   <div className="badgeRow">{BADGES.map(b=>{const got=b.test(done,xp,spotted.length);
     return <div key={b.id} className={'achieve '+(got?'got':'locked')}><span>{got?b.icon:'🔒'}</span><small>{b.name}</small></div>})}</div>
  </section>}

  {tab==='rules'&&<section className="panel"><h2>⭐ 4 Golden Rules</h2>
   {golden.map((g,i)=><div key={g} className="rule hoverLift"><b>{i+1}</b><p>{g}</p></div>)}
   <div className="alert"><h3>🚨 Money lost? First hour matters</h3>
   <p>Call <b>1930</b> (National Cyber Crime Helpline) immediately.</p>
   <p>Report at <b>cybercrime.gov.in</b>. Inform your bank and block UPI/cards.</p></div>
  </section>}
  <footer>MoneyMentor • Training simulations are fictional & watermarked • Never share OTP/PIN</footer>
 </main>;
}
