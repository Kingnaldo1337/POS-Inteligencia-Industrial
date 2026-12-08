'use strict';
const Models=(()=>{
const names={reg:'Regressão sazonal'};
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const sum=a=>a.reduce((s,v)=>s+v,0);
const monthKey=(start,i)=>{const [y,m]=start.split('-').map(Number), n=y*12+m-1+i;return `${Math.floor(n/12)}-${String(n%12+1).padStart(2,'0')}`};
const monthNumber=m=>Number(m.slice(5))-1;
const design=(start,i)=>[1,i,...Array.from({length:11},(_,j)=>+(monthNumber(monthKey(start,i))===j+1))];
function solve(A,b){const n=b.length,M=A.map((r,i)=>[...r,b[i]]);for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(M[i][k])>Math.abs(M[p][k]))p=i;[M[k],M[p]]=[M[p],M[k]];const d=M[k][k];if(Math.abs(d)<1e-10)throw Error('Modelo sem identificação suficiente.');for(let j=k;j<=n;j++)M[k][j]/=d;for(let i=0;i<n;i++)if(i!==k){const f=M[i][k];for(let j=k;j<=n;j++)M[i][j]-=f*M[k][j]}}return M.map(r=>r[n]);}
function fit(rows){const X=rows.map((r,i)=>design(rows[0].mes,i)),p=X[0].length,A=Array.from({length:p},()=>Array(p).fill(0)),b=Array(p).fill(0);X.forEach((x,i)=>{for(let j=0;j<p;j++){b[j]+=x[j]*rows[i].consumo;for(let k=0;k<p;k++)A[j][k]+=x[j]*x[k]}});return solve(A,b);}
function forecast(rows,h,method='reg'){if(method!=='reg')throw Error('Modelo não disponível.');const n=rows.length,b=fit(rows);return Array.from({length:h},(_,j)=>{const v=design(rows[0].mes,n+j).reduce((s,x,k)=>s+x*b[k],0);return {mes:monthKey(rows[0].mes,n+j),consumo:Math.max(0,v)};});}
function validate(rows){const hold=Math.min(12,Math.max(3,rows.length-15)),train=rows.slice(0,-hold),actual=rows.slice(-hold);return Object.keys(names).map(id=>{const pred=forecast(train,hold,id),err=actual.map((r,i)=>r.consumo-pred[i].consumo),pct=actual.flatMap((r,i)=>r.consumo>0?[Math.abs(err[i])/r.consumo*100]:[]);return {id,pred,mae:mean(err.map(Math.abs)),rmse:Math.sqrt(mean(err.map(e=>e*e))),mape:pct.length?mean(pct):null}}).sort((a,b)=>a.mae-b.mae);}
const dayKey=(start,i)=>new Date(Date.parse(start+'T00:00:00Z')+86400000*i).toISOString().slice(0,10);
const weekday=d=>new Date(d+'T00:00:00Z').getUTCDay();
function aggregate(daily){const m=new Map();for(const r of daily){const key=r.data.slice(0,7);if(r.consumo!=null)m.set(key,(m.get(key)||0)+r.consumo)}return [...m].map(([mes,consumo])=>({mes,consumo:Math.round(consumo*1000)/1000}));}
function parseProduction(text){const lines=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/).filter(x=>x.trim());if(lines.shift()?.trim()!=='data;producao_t')throw Error('Cabeçalho esperado: data;producao_t.');const values=new Map();for(const line of lines){const [d,v,...extra]=line.split(';');const ms=Date.parse(d+'T00:00:00Z'),n=Number(v?.replace(',','.'));if(extra.length||!/^\d{4}-\d{2}-\d{2}$/.test(d)||!Number.isFinite(ms)||new Date(ms).toISOString().slice(0,10)!==d||!/^\d+(?:[.,]\d+)?$/.test(v)||!Number.isFinite(n)||n<0||values.has(d))throw Error('Data duplicada ou valor inválido.');values.set(d,n);}const ds=[...values.keys()].sort(),start=ds[0],end=ds.at(-1);if(!start||!start.endsWith('-01')||!dayKey(end,1).endsWith('-01'))throw Error('Informe o primeiro e o último dia dos meses do recorte.');const count=Math.round((Date.parse(end)-Date.parse(start))/86400000)+1;if(count>10000||count<500)throw Error('Histórico insuficiente ou muito extenso.');const out=Array.from({length:count},(_,i)=>{const data=dayKey(start,i);return {data,consumo:values.has(data)?values.get(data):null}});const monthly=aggregate(out);if(monthly.length<18||monthly.some((r,i)=>r.mes!==monthKey(monthly[0].mes,i)))throw Error('São necessários pelo menos 18 meses consecutivos com registros.');validate(monthly);forecast(monthly,1);return out;}
function plan(pred,stock,safety,incoming,price,variation){return pred.map(r=>{const initial=stock,consumption=r.consumo*(1+variation/100),purchase=Math.max(0,consumption+safety-initial-incoming);stock=initial+incoming+purchase-consumption;return {mes:r.mes,initial,incoming,consumption,purchase,final:stock,cost:purchase*price}});}

const monday=d=>dayKey(d,-((weekday(d)+6)%7));
function aggregateWeekly(daily){
  // Exclude weeks truncated by the date range; keep wholly unobserved weeks null.
  const start=monday(daily[0].data), first=start===daily[0].data?start:dayKey(start,7);
  const end=daily.at(-1).data, values=new Map(daily.map(r=>[r.data,r.consumo])), out=[];
  for(let week=first;dayKey(week,6)<=end;week=dayKey(week,7)){
    const obs=Array.from({length:7},(_,i)=>values.get(dayKey(week,i))).filter(v=>v!=null);
    out.push({week,consumo:obs.length?sum(obs):null});
  }
  return out;
}
const weeklyNames={reg:'Regressão sazonal semanal'};
const weekDesign=i=>[1,i/52,Math.sin(2*Math.PI*i/52.1775),Math.cos(2*Math.PI*i/52.1775)];
function forecastWeekly(rows,h){
  const p=4,A=Array.from({length:p},()=>Array(p).fill(0)),b=Array(p).fill(0);
  if(rows.filter(r=>r.consumo!=null).length<8)throw Error('Histórico semanal insuficiente.');
  rows.forEach((r,i)=>{if(r.consumo==null)return;const x=weekDesign(i);for(let j=0;j<p;j++){b[j]+=x[j]*r.consumo;for(let k=0;k<p;k++)A[j][k]+=x[j]*x[k]}});
  const coef=solve(A,b),n=rows.length;
  return Array.from({length:h},(_,j)=>({week:dayKey(rows[0].week,7*(n+j)),consumo:Math.max(0,weekDesign(n+j).reduce((s,x,k)=>s+x*coef[k],0))}));
}
function validateWeekly(rows){
  const hold=Math.min(12,Math.max(4,Math.floor(rows.length/5))),actual=rows.slice(-hold),pred=forecastWeekly(rows.slice(0,-hold),hold);
  const error=actual.map((r,i)=>r.consumo==null?null:Math.abs(r.consumo-pred[i].consumo)),valid=error.filter(e=>e!=null);
  if(!valid.length)throw Error('Não há semanas observadas no teste.');
  return {actual,pred,error,mae:mean(valid),rmse:Math.sqrt(mean(valid.map(e=>e*e))),count:valid.length};
}
return {names,mean,sum,monthKey,monthNumber,fit,forecast,validate,aggregate,parseProduction,plan,weekday,dayKey,aggregateWeekly,forecastWeekly,validateWeekly,weeklyNames};})();
if(typeof module!=='undefined')module.exports=Models;
