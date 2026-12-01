'use strict';
function go(p){document.querySelectorAll('.page').forEach(el=>el.hidden=el.id!==p);document.querySelectorAll('nav button').forEach(el=>el.classList.toggle('active',el.dataset.page===p));$('pageTitle').textContent=pageTitles[p];window.scrollTo(0,0);}
document.querySelectorAll('[data-page],[data-go]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.page||el.dataset.go)));
function cards(id,items){$(id).innerHTML=items.map(([label,value,detail,accent])=>`<div class="kpi${accent?' accent':''}"><div class="kpi-label"><small>${label}</small><span class="kpi-symbol" aria-hidden="true">${accent?'↗':'◈'}</span></div><strong>${value}</strong><div class="detail">${detail}</div></div>`).join('');}
