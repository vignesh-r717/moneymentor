import {checkText} from '../../../lib/heuristics';
export const runtime='nodejs';
export async function POST(req){
 const {text='',image=null,expectedAmount='',expectedPayee=''}=await req.json().catch(()=>({}));
 const base=checkText(text,{expectedAmount,expectedPayee});
 const key=process.env.GEMINI_API_KEY;
 if(!key) return Response.json({...base,note:image?'Screenshot received. Add GEMINI_API_KEY in .env.local for AI image analysis; heuristic result shown.':undefined});
 try{
  const model=process.env.GEMINI_MODEL||'gemini-3.5-flash-lite';
  const parts=[{text:`You are a fraud-awareness checker for India (UPI/KYC/WhatsApp scams). Analyse this suspicious content. Reply ONLY JSON {"score":0-100,"verdict":"...","flags":["..."],"steps":["..."]}. Expected amount: ${expectedAmount||'not given'}. Expected payee: ${expectedPayee||'not given'}. Flag mismatches. Content: ${text||'(screenshot only)'}`}];
  if(image?.data) parts.push({inline_data:{mime_type:image.type||'image/jpeg',data:image.data}});
  const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{parts}],generationConfig:{responseMimeType:'application/json'}})});
  if(!r.ok) throw new Error('provider '+r.status);
  const j=await r.json(); const raw=j.candidates?.[0]?.content?.parts?.map(p=>p.text).join('')||'{}';
  const ai=JSON.parse(raw);
  return Response.json({score:Math.max(0,Math.min(100,ai.score??base.score)),verdict:ai.verdict||base.verdict,flags:ai.flags?.length?ai.flags:base.flags,steps:ai.steps?.length?ai.steps:base.steps,source:'Gemini AI + heuristics'});
 }catch(e){return Response.json({...base,note:'AI unavailable, heuristic result shown.'});}
}
