'use strict';
function renderAnalytics(){
  const hist=weeks.slice(-Number($('recentWeeks').value));
  lineChart('weeklyHistoryChart',hist.map(r=>weekLabel(r.week)),[{name:'Produção semanal registrada',vals:hist.map(r=>r.consumo)}]);
  $('coverage').textContent=weeks.filter(r=>r.consumo!=null).length+' semanas com registro • '+rows.length+' meses';
}
