'use strict';
const $=id=>document.getElementById(id),M=Models,fmt=(x,d=1)=>Number(x).toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d}),ton=x=>fmt(x)+' t',money=x=>x.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0}),pct=x=>x==null?'—':fmt(x)+'%',months=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'],date=m=>months[M.monthNumber(m)]+'/'+m.slice(0,4),short=m=>months[M.monthNumber(m)]+'/'+m.slice(2,4),sum=M.sum;
let daily=M.demoDaily(),rows=M.aggregate(daily),dailyPred=[],dailyResults=[],simulated=true,results=[],pred=[],chosen='reg',planRows=[];
const storageKey='pos.production.local.v1';
try{const saved=localStorage.getItem(storageKey);if(saved){daily=M.parseProduction(saved);rows=M.aggregate(daily);simulated=false;}}catch(e){console.warn('Base local não carregada',e);}
const sourceLabel=()=>simulated?'simulada':'peso_bruto_produzido';
const pageTitles={dashboard:'Visão geral',forecast:'Previsão de consumo',planning:'Simulação de compras'};
