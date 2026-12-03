'use strict';
function renderAnalytics(){
 const n=Number($('recentDays').value),hist=daily.slice(-n);
 lineChart('dailyHistoryChart',hist.map(r=>dayLabel(r.data)),[{name:'Consumo diário',vals:hist.map(r=>r.consumo??0),missing:hist.map(r=>r.consumo==null)}]);
 const weekdayAverages=dayNames.map((_,i)=>M.mean(daily.filter(r=>M.weekday(r.data)===i&&r.consumo!=null).map(r=>r.consumo)));
 bars('weekChart',dayNames,[{name:'Média por dia',vals:weekdayAverages}]);
 const annual=new Map();for(const r of rows){const y=r.mes.slice(0,4);const a=annual.get(y)||{total:0,n:0};a.total+=r.consumo;a.n++;annual.set(y,a);}
 const complete=[...annual].filter(([_,a])=>a.n===12).slice(-10);
 if(complete.length)bars('annualChart',complete.map(([y])=>y),[{name:'Consumo anual',vals:complete.map(([_,a])=>a.total),color:'#f4c477'}]);
 else $('annualChart').textContent='Nenhum ano civil completo disponível.';
 $('coverage').textContent=daily.filter(r=>r.consumo!=null).length.toLocaleString('pt-BR')+' registros • '+rows.length+' meses';

}
