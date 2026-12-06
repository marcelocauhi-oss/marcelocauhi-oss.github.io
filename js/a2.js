function st(p){ return p.status || 'disponivel'; }
function money(v,cur){
  const n = v.toLocaleString('pt-BR',{minimumFractionDigits:0,maximumFractionDigits:0});
  return cur!==false ? 'R$ '+n : n;
}
function esc(s){ return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function toast(msg){
  const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show');
  clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove('show'),2800);
}
const STL={disponivel:'Disponível',reservado:'Reservado',vendido:'Vendido',alugado:'Alugado'};
let view='home', curFilt={neg:'venda',tipo:'todos',bairro:'todos',ord:'preco-desc',q:'',precoMax:0};
function go(v,opts){
  view=v;
  if(v==='painel' && state.auth){
    Promise.resolve().then(async()=>{
      try{ await Promise.all([carregarLeads(), carregarImoveis()]); }catch(e){}
      if(view==='painel' && state.auth) render();
    });
  }
  document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on', b.dataset.v===v));
  if(opts&&opts.neg) curFilt.neg=opts.neg;
  if(opts&&opts.res) curFilt=Object.assign({},curFilt,opts.res);
  render(); window.scrollTo({top:0,behavior:'smooth'});
}
function render(){
  const app=document.getElementById('app');
  if(view==='home') app.innerHTML = vHome();
  else if(view==='imoveis') app.innerHTML = vImoveis();
  else if(view==='sobre') app.innerHTML = vSobre();
  else if(view==='contato') app.innerHTML = vContato();
  else if(view==='painel') app.innerHTML = vPainel();
  if(view==='imoveis'){ ['neg','tipo','bairro','ord'].forEach(k=>{ const el=document.getElementById('f-'+k); if(el) el.value=curFilt[k]; }); }
  const an=document.getElementById('ano'); if(an) an.textContent = new Date().getFullYear();
}
function bairros(){ return [...new Set(B.map(p=>p.bairro.split(' — ')[0]))].sort(); }
function buscarHome(){
  curFilt.neg='venda';
  curFilt.tipo=document.getElementById('h-tipo').value;
  curFilt.bairro=document.getElementById('h-bairro').value;
  curFilt.precoMax=+document.getElementById('h-preco').value;
  go('imoveis');
}
function filtrados(){
  let list=B.filter(p=>{
    if(curFilt.neg!=='todos' && p.neg!==curFilt.neg) return false;
    if(curFilt.tipo!=='todos' && p.tipo!==curFilt.tipo) return false;
    if(curFilt.bairro!=='todos' && p.bairro.split(' — ')[0]!==curFilt.bairro) return false;
    if(curFilt.precoMax && p.preco>curFilt.precoMax) return false;
    return true;
  });
  const o=curFilt.ord;
  list.sort((a,b)=>{
    if(o==='preco-asc') return a.preco-b.preco;
    if(o==='preco-desc') return b.preco-a.preco;
    if(o==='area-desc') return (b.area||b.ter)-(a.area||a.ter);
    if(o==='novos') return (b.ano||0)-(a.ano||0);
    return 0;
  });
  return list;
}
function setF(k,v){ curFilt[k]=v; render(); }
