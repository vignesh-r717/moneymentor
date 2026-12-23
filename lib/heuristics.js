const rules=[
[/otp|pin|cvv|password/i,25,'Asks for OTP/PIN/CVV/password'],
[/collect request|approve.*receive|enter.*pin.*receive|scan.*qr.*refund/i,30,'PIN/QR/collect to receive money — classic trap'],
[/urgent|immediately|blocked|freeze|expires|10 minutes|today only|hurry/i,15,'Urgency / threat pressure'],
[/kyc|account.*block|verify.*account/i,15,'KYC / account-block scare'],
[/https?:\/\/[^\s]*(xyz|top|click|verify|kyc|refund|free|win)/i,20,'Suspicious link/domain'],
[/bit\.ly|tinyurl|t\.me|telegram|whatsapp.*send/i,10,'Short link / chat-app channel'],
[/won|winner|cashback|prize|lottery|double.*money|guaranteed.*return/i,20,'Too-good-to-be-true reward/return'],
[/anydesk|teamviewer|screen.?shar|remote/i,30,'Remote-access / screen-sharing request'],
[/new number|dont call|don.t call|hi amma|hi mom/i,20,'Impersonation / don\'t-call pattern'],
[/registration fee|pay.*fee.*job|investment.*double/i,20,'Advance fee / guaranteed investment'],
[/send.*money|transfer.*urgent|gift card/i,15,'Urgent money transfer request'],
[/do not share.*otp|never asks/i,-30,'Contains safety warning (likely genuine alert)']];
export function checkText(text='',expected={}){
 let score=0,flags=[];
 for(const [re,pts,flag] of rules){if(re.test(text)){score+=pts;if(pts>0)flags.push(flag);}}
 if(/https?:\/\//i.test(text)&&score>0)flags.push('Contains a link — verify domain in official app');
 if(expected.expectedAmount && text && !text.replace(/,/g,'').includes(String(expected.expectedAmount).replace(/,/g,''))){score+=20;flags.push('Expected amount ₹'+expected.expectedAmount+' NOT found in message/screenshot text — mismatch');}
 if(expected.expectedPayee && text && !text.toLowerCase().includes(String(expected.expectedPayee).toLowerCase())){score+=20;flags.push('Expected payee "'+expected.expectedPayee+'" NOT found — mismatch');}
 const links=text.match(/https?:\/\/[^\s]+/gi)||[]; links.forEach(l=>{try{const host=new URL(l).hostname; if(!/(gov\.in|bank|paytm|phonepe|google|amazon|flipkart)/i.test(host)) flags.push('Link domain to verify: '+host);}catch{flags.push('Malformed/suspicious link');}});
 score=Math.max(0,Math.min(100,score));
 const verdict=score>=60?'HIGH RISK — Likely Fraud':score>=30?'SUSPICIOUS — Verify First':'LOW RISK — Still Verify';
 return {score,verdict,flags:flags.length?flags:['No major red-flag patterns found'],
 steps:['Do not click link / do not share OTP, PIN or CVV.','Verify via official bank app or number on your card.','If money lost: call 1930 immediately and report at cybercrime.gov.in (first hour matters).'],
 source:'Rule-based heuristics (offline)'};
}
