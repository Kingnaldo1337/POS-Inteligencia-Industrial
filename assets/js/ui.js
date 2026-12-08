'use strict';
function go(p){
  if(!Object.prototype.hasOwnProperty.call(pageTitles,p))return;
  document.querySelectorAll('.page').forEach(el=>el.hidden=el.id!==p);
  document.querySelectorAll('nav button').forEach(el=>{
    const current=el.dataset.page===p;
    el.classList.toggle('active',current);
    if(current)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');
  });
  const operational=['dashboard','forecast','planning'].includes(p);
  $('dataActions').hidden=!operational;
  $('dataStatus').hidden=!operational;
  const title=$('pageTitle');
  title.textContent=pageTitles[p];
  title.focus({preventScroll:true});
  window.scrollTo(0,0);
}
document.querySelectorAll('[data-page],[data-go]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.page||el.dataset.go)));
function cards(id,items){$(id).innerHTML=items.map(([label,value,detail,accent])=>`<div class="kpi${accent?' accent':''}"><div class="kpi-label"><small>${label}</small><span class="kpi-symbol" aria-hidden="true">${accent?'↗':'◈'}</span></div><strong>${value}</strong><div class="detail">${detail}</div></div>`).join('');}
