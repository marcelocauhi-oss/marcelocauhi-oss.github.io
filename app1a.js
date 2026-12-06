
/* fotos do banco agora ficam no Storage do Supabase (stock-*.jpg) */
window.__IMGS__={};
/* ===== MORAH Imobiliária Uberaba — app ===== */
const IMGS = window.__IMGS__;
/* ===== Supabase: banco online, login e fotos ===== */
const SB_URL='https://alylndyvgarjitsotacq.supabase.co';
const SB_KEY='sb_publishable_BuwDmT_KYfFqNRahVIHETQ_VLE4jQkq';
const sbh={apikey:SB_KEY};
function api(path,opt={}){
  const h=Object.assign({},sbh,opt.headers||{});
  if(SESS&&SESS.token) h.Authorization='Bearer '+SESS.token;
  return fetch(SB_URL+path,Object.assign({},opt,{headers:h,cache:'no-store'}));
}
let SESS=null;
try{ SESS=JSON.parse(localStorage.getItem('morah_sess')||'null'); }catch(e){}
function saveSess(){
  if(SESS) localStorage.setItem('morah_sess',JSON.stringify(SESS));
  else localStorage.removeItem('morah_sess');
}
async function refresh(){
  if(!SESS||!SESS.rt) return false;
  const r=await fetch(SB_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',
    headers:{'Content-Type':'application/json',apikey:SB_KEY},
    body:JSON.stringify({refresh_token:SESS.rt})});
  if(!r.ok){ SESS=null; saveSess(); return false; }
  const d=await r.json();
  SESS={token:d.access_token,rt:d.refresh_token,email:d.user&&d.user.email};
  saveSess(); return true;
}
function IMG(k){ return k; }
const QUART={'A':['Centro','Jardim Europa','Santa Marta','Abadia'],'B':['Olinda','Santa Maria','Boa Vista','Uberaba Sul']};
