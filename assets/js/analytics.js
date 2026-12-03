'use strict';
function renderAnalytics(){
 const n=Number($('recentDays').value),hist=daily.slice(-n);
 lineChart('dailyHistoryChart',hist.map(r=>dayLabel(r.data)),[{name:'Consumo diário',vals:hist.map(r=>r.consumo??0),missing:hist.map(r=>r.consumo==null)}]);
 const weekdayAverages=dayNames.map((_,i)=>M.mean(daily.filter(r=>M.weekday(r.data)===i&&r.consumo!=null).map(r=>r.consumo)));
 bars('weekChart',dayNames,[{name:'Média por dia',vals:weekdayAverages}]);
 $('coverage').textContent=daily.filter(r=>r.consumo!=null).length.toLocaleString('pt-BR')+' registros • '+rows.length+' meses';

}
