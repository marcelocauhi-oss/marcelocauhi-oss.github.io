window.__IMGS__={};
const IMGS = window.__IMGS__;
const SB_URL='https://alylndyvgarjitsotacq.supabase.co';
const SB_KEY='sb_publishable_BuwDmT_KYfFqNRahVIHETQ_VLE4jQkq';
const SESS_KEY='morah_sess';
let SESS=null;
try{ SESS=JSON.parse(localStorage.getItem(SESS_KEY)||'null'); }catch(e){}
function sessSet(d){ SESS=d; try{ d?localStorage.setItem(SESS_KEY,JSON.stringify(d)):localStorage.removeItem(SESS_KEY); }catch(e){} }
function token(){ return (SESS&&SESS.access_token)||SB_KEY; }
function headers(extra){
  return Object.assign({'apikey':SB_KEY,'Authorization':'Bearer '+token(),'Content-Type':'application/json'},extra||{});
}
async function api(path,opts){
  opts=opts||{};
  const r=await fetch(SB_URL+(path[0]==='/'?path:'/rest/v1/'+path), Object.assign({},opts,{headers:headers(opts.headers)}));
  if(r.status===401 && SESS && SESS.refresh_token) { if(await refresh()) return api(path,opts); }
  const txt=await r.text();
  if(!r.ok) throw new Error(txt||('HTTP '+r.status));
  return txt? JSON.parse(txt) : null;
}
async function refresh(){
  if(!SESS||!SESS.refresh_token) return false;
  try{
    const r=await fetch(SB_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',
      headers:{'apikey':SB_KEY,'Content-Type':'application/json'},
      body:JSON.stringify({refresh_token:SESS.refresh_token})});
    if(!r.ok) throw 0;
    const d=await r.json(); sessSet(d); return true;
  }catch(e){ sessSet(null); return false; }
}
const IMG = (k)=> {
  if(!k) return '';
  k=String(k);
  return (SB_URL+'/storage/v1/object/public/imoveis/'+(k[0]==='u'?k.slice(1):'stock-'+k+'.jpg'));
};
