'use client';
import {useEffect,useMemo,useState} from 'react';
import {scenarios,demos,golden} from '../lib/data';


const chats={upi:['Buyer: I paid ₹15,000 ✅','Approve collect request','Enter PIN to RECEIVE','🚨 PIN = sending money!'],kyc:['Bank: KYC expired!','Account freeze in 2 hrs','Share OTP now','🚨 Bank never asks OTP'],amma:['Hi Amma, new number','Phone broke 😢','Send ₹25,000, dont call','🚨 Verify by voice first'],qr:['Support: Refund ready','Scan QR code','Enter PIN to get refund','🚨 QR+PIN sends money'],job:['Earn ₹5,000/day 💸','Pay ₹999 registration','Money doubles in 7 days','🚨 Guaranteed = scam'],screen:['Delivery failed 📦','Install AnyDesk','Share code with us','🚨 Remote access trap']};
function Phone({lines}){return <div className="phone"><div className="notch"/><div className="chat">{lines.map((l,i)=><div key={i} className={'bubble '+(i===lines.length-1?'warn':i%2?'me':'them')}>{l}</div>)}</div></div>}
function Mini({id}){return <div className="miniPhone">{(chats[id]||[]).slice(0,3).map((l,i)=><div key={i} className={'miniBubble '+(i===2?'red':'')}>{l}</div>)}</div>}

export default function Home(){
 const [tab,setTab]=useState('sim');
 const [large,setLarge]=useState(false);
 const [active,setActive]=useState(null);
 const [step,setStep]=useState(0);
 const [picked,setPicked]=useState(null);
 const [score,setScore]=useState(0);
 const [done,setDone]=useState({});
 const [text,setText]=useState('');
 const [result,setResult]=useState(null);
 const [img,setImg]=useState(null);
 const [loading,setLoading]=useState(false);const [expAmt,setExpAmt]=useState('');const [expPayee,setExpPayee]=useState('');
 useEffect(()=>{try{setDone(JSON.parse(localStorage.getItem('mm-done')||'{}'))}catch{}},[]);
 const shield=useMemo(()=>{const v=Object.values(done);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/6):0},[done]);
 const completed=Object.keys(done).length;
 function start(s){setActive(s);setStep(0);setPicked(null);setScore(0);}
 function choose(c){if(picked)return;setPicked(c);if(c.ok)setScore(s=>s+50);}
 function next(){if(step+1<active.steps.length){setStep(step+1);setPicked(null);}else{
   const final=score; const nd={...done,[active.id]:final};setDone(nd);localStorage.setItem('mm-done',JSON.stringify(nd));setActive({...active,finished:true,final});}}
 async function check(t=text){
   setLoading(true);setResult(null);
   let image=null;
   if(img){const buf=await img.arrayBuffer();let bin='';const bytes=new Uint8Array(buf);for(let i=0;i<bytes.length;i+=8192)bin+=String.fromCharCode(...bytes.subarray(i,i+8192));image={type:img.type,data:btoa(bin)};}
   const r=await fetch('/api/check',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:t,image,expectedAmount:expAmt,expectedPayee:expPayee})});
   setResult(await r.json());setLoading(false);
 }
 return <main className={large?'large':''}>
  <header className="hero"><div className="heroGrid"><div>
   <div className="badge">🛡️ IDEA SPARK 2026 • TRAINING SIMULATOR</div>
   <div className="shieldOrb">🛡️</div>
   <h1>Money<span>Mentor</span></h1>
   <p className="tag">Financial Fraud Awareness Simulator</p>
   <p className="line">“Practise the scam safely today, so a real scam fails tomorrow.”</p>
   <div className="shield">Shield Score <b>{shield}/100</b> • {completed}/6 scenarios completed</div>
   <button className="ghost" onClick={()=>setLarge(!large)}>{large?'Normal text':'Large text (elderly-friendly)'}</button>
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
   <button className={tab==='sim'?'on':''} onClick={()=>setTab('sim')}>🎮 Scam Simulator</button>
   <button className={tab==='check'?'on':''} onClick={()=>setTab('check')}>✅ VERIFY — Check Before You Trust</button>
   <button className={tab==='rules'?'on':''} onClick={()=>setTab('rules')}>⭐ Golden Rules</button>
  </nav>

  {tab==='sim'&&<section>
   {!active&&<div className="grid">{scenarios.map(s=><article key={s.id} className="card" onClick={()=>start(s)}>
     <div className="wm">TRAINING</div><Mini id={s.id}/><div className="icon">{s.icon}</div><h3>{s.title}</h3><p>{s.tag}</p>
     {done[s.id]!==undefined&&<p className="done">✅ Completed • {done[s.id]}/100</p>}<button>Play scenario →</button></article>)}</div>}
   {active&&!active.finished&&<article className="panel">
     <div className="wm">TRAINING — NOT REAL</div><h2>{active.icon} {active.title}</h2><p className="intro">{active.intro}</p>
     <p className="muted">Step {step+1}/{active.steps.length} • Score {score}</p>
     <h3>{active.steps[step].q}</h3>
     {active.steps[step].choices.map((c,i)=><button key={i} className={'choice '+(picked?(c.ok?'ok':picked===c?'bad':''):'')} onClick={()=>choose(c)}>{c.t}</button>)}
     {picked&&<div className={picked.ok?'good':'alert'}><b>{picked.ok?'✅ Scam stopped!':'🚨 That is the trap!'}</b><p>{picked.why}</p>
       <h4>Red flags</h4><ul>{active.steps[step].flags.map(f=><li key={f}>{f}</li>)}</ul>
       <button onClick={next}>{step+1<active.steps.length?'Next step →':'Finish'}</button></div>}
     <button className="ghost" onClick={()=>setActive(null)}>← All scenarios</button>
   </article>}
   {active?.finished&&<article className="panel center"><h2>{active.final}/100 {active.final===100?'— Scam stopped! 🏆':''}</h2>
     <p>Shield Score now {shield}/100 • {completed}/6 completed</p>
     {completed===6&&<div className="cert"><h3>🏅 MoneyMentor Certificate</h3><p>Completed all 6 fraud-awareness simulations.</p><p>Shield Score: {shield}/100</p><button onClick={()=>window.print()}>Print certificate</button></div>}
     <button onClick={()=>setActive(null)}>Play another</button></article>}
  </section>}

  {tab==='check'&&<section className="panel">
   <h2>✅ VERIFY — Check Before You Trust</h2>
   <p>Paste suspicious message / link, or upload screenshot. Guidance only — not 100% proof. Verify with bank/official app.</p>
   <div className="demos">{demos.map(d=><button key={d.label} className="ghost" onClick={()=>{setText(d.text);check(d.text);}}>{d.label}</button>)}</div>
   <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,margin:'12px 0'}}>
     <input value={expAmt} onChange={e=>setExpAmt(e.target.value)} placeholder="Expected amount ₹ (optional)" inputMode="numeric" style={{padding:12,borderRadius:12}}/>
     <input value={expPayee} onChange={e=>setExpPayee(e.target.value)} placeholder="Expected payee name (optional)" style={{padding:12,borderRadius:12}}/>
    </div>
    <textarea rows="5" value={text} onChange={e=>setText(e.target.value)} placeholder="Paste suspicious SMS / WhatsApp / LINK here to verify..."/>
   <label className="upload">📷 Upload screenshot (optional, for AI check)
     <input type="file" accept="image/*" onChange={e=>setImg(e.target.files[0]||null)}/></label>
   {img&&<div><img className="preview" src={URL.createObjectURL(img)} alt="preview"/><p className="muted">{img.name} — analysed, not stored by this app.</p></div>}
   <button className="primary" disabled={loading||(!text&&!img)} onClick={()=>check()}>{loading?'Checking...':'Check risk →'}</button>
   {!result&&<div className="gallery"><div className="shot shot1"><div className="bigEmoji">📩</div><h3>Demo Screenshot</h3><p>“KYC blocked, click link, share OTP” → 97/100 HIGH RISK</p></div><div className="shot shot3"><div className="bigEmoji">🛡️</div><h3>Safe Result</h3><p>Red flags + safe steps shown instantly</p></div></div>}
   {result&&<div className={'result '+(result.score>=60?'high':result.score>=30?'mid':'low')}>
     <div className="gauge">{result.score}<small>/100</small></div><h3>{result.verdict}</h3>
     <p className="muted">{result.source}{result.note?' • '+result.note:''}</p>
     <h4>Red flags</h4><ul>{result.flags.map(f=><li key={f}>{f}</li>)}</ul>
     <h4>Safe next steps</h4><ol>{result.steps.map(s=><li key={s}>{s}</li>)}</ol></div>}
  </section>}

  {tab==='rules'&&<section className="panel"><h2>⭐ 4 Golden Rules</h2>
   {golden.map((g,i)=><div key={g} className="rule"><b>{i+1}</b><p>{g}</p></div>)}
   <div className="alert"><h3>🚨 Money lost? First hour matters</h3>
   <p>Call <b>1930</b> (National Cyber Crime Helpline) immediately.</p>
   <p>Report at <b>cybercrime.gov.in</b>. Inform your bank and block UPI/cards.</p></div>
  </section>}
  <footer>MoneyMentor • Training simulations are fictional & watermarked • Never share OTP/PIN</footer>
 </main>;
}
