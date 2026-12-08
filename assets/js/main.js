'use strict';
function loadProduction(csv){
  const parsed=M.parseProduction(csv),monthly=M.aggregate(parsed),weekly=M.aggregateWeekly(parsed);
  M.validateWeekly(weekly);
  daily=parsed;rows=monthly;weeks=weekly;refresh();
}
$('exportForecast').onclick=exportForecast;
$('exportWeekly').onclick=exportWeekly;
$('exportPlan').onclick=()=>{if(!planRows.length)return;download('plano_compras_POS.csv','mes;estoque_inicial_t;recebimento_t;consumo_t;compra_adicional_t;estoque_final_t;custo_adicional_rs;origem',planRows.map(r=>[r.mes,...[r.initial,r.incoming,r.consumption,r.purchase,r.final,r.cost].map(raw),sourceLabel()]));};
$('horizon').onchange=()=>{if(rows.length)refresh()};
$('weeklyHorizon').onchange=()=>{if(weeks.length)renderWeekly()};
$('recentWeeks').onchange=()=>{if(weeks.length)renderAnalytics()};
['stock','safety','incoming','price','variation'].forEach(id=>$(id).addEventListener('input',()=>{if(pred.length)planning()}));
const input=$('posData');
input.disabled=true;
$('dataStatus').textContent='Carregando base real incluída no projeto…';
(async()=>{try{
  const response=await fetch('data/POS_producao_real_diaria.csv?v=20261207-1');
  if(!response.ok)throw Error('HTTP '+response.status);
  loadProduction(await response.text());
}catch(err){$('dataStatus').textContent='Não foi possível carregar a base padrão. Abra o projeto por HTTP ou selecione o CSV manualmente. '+err.message;}
finally{input.disabled=false;}})();
input.addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{loadProduction(await file.text());}catch(err){$('dataStatus').textContent='Não foi possível carregar a base: '+err.message;}finally{e.target.value='';}});
