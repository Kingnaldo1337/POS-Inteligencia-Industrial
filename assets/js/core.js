'use strict';
const $=id=>document.getElementById(id),M=Models,fmt=(x,d=1)=>Number(x).toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d}),ton=x=>fmt(x)+' t',money=x=>x.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0}),pct=x=>x==null?'—':fmt(x)+'%',months=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'],date=m=>months[M.monthNumber(m)]+'/'+m.slice(0,4),short=m=>months[M.monthNumber(m)]+'/'+m.slice(2,4),sum=M.sum;
let daily=[],rows=[],weeks=[],weeklyPred=[],weeklyResult=null,results=[],pred=[],chosen='reg',planRows=[];
const sourceLabel=()=>'peso_bruto_produzido';
const pageTitles={dashboard:'Visão geral',forecast:'Previsão de consumo',planning:'Simulação de compras',about:'Sobre a ferramenta',team:'Equipe e contato'};
const weekLabel=d=>d.slice(8,10)+'/'+d.slice(5,7)+'/'+d.slice(2,4);
const weekRange=d=>weekLabel(d)+' – '+weekLabel(M.dayKey(d,6));
