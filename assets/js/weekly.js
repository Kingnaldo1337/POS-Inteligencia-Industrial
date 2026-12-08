'use strict';
function renderWeekly(){
  weeklyResult=M.validateWeekly(weeks);
  weeklyPred=M.forecastWeekly(weeks,Number($('weeklyHorizon').value));
  const hist=weeks.slice(-16),last=hist.at(-1),v=weeklyResult;
  cards('weeklyKPIs',[
    ['Próxima semana projetada',ton(weeklyPred[0].consumo),weekRange(weeklyPred[0].week)],
    ['Total previsto',ton(sum(weeklyPred.map(r=>r.consumo))),weeklyPred.length+' semanas',true],
    ['Média semanal',ton(M.mean(weeklyPred.map(r=>r.consumo))),'Peso bruto registrado'],
    ['Erro médio absoluto',ton(v.mae),v.count+' semanas observadas no teste']
  ]);
  lineChart('weeklyForecastChart',[...hist,...weeklyPred].map(r=>weekLabel(r.week)),[
    {name:'Histórico',vals:[...hist.map(r=>r.consumo),...weeklyPred.map(()=>null)]},
    {name:'Previsão',dash:true,vals:[...hist.slice(0,-1).map(()=>null),last.consumo,...weeklyPred.map(r=>r.consumo)]}
  ]);
  marginChart('weeklyErrorChart',weeklyPred,r=>weekLabel(r.week),v.mae);
  lineChart('weeklyValidationChart',v.actual.map(r=>weekLabel(r.week)),[{name:'Erro absoluto',color:'#f4c477',vals:v.error}]);
  $('weeklyNote').textContent='MAE: '+ton(v.mae)+'/semana · RMSE: '+ton(v.rmse)+'/semana. Semanas de segunda a domingo; bordas parciais excluídas do histórico semanal. A primeira projeção pode abranger a semana parcialmente observada no fim da base. Semanas sem registro não são zero. A faixa não é intervalo de confiança.';
}
