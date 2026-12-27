(function(){
'use strict';
const key='ee-codecamp-theme', html=document.documentElement;
let selected='dark';
try{if(localStorage.getItem(key)==='light')selected='light'}catch{}
function apply(){html.dataset.theme=selected;html.classList.toggle('night',selected==='dark');}
function label(){
 const dark=selected==='dark', tj=html.lang==='tg';
 document.querySelectorAll('[data-theme-toggle]').forEach(button=>{
 const bilingual=button.hasAttribute&&button.hasAttribute('data-bilingual');
 const russian=dark?'☀ Светлая тема':'☾ Тёмная тема';
 const tajik=dark?'☀ Мавзӯи равшан':'☾ Мавзӯи тира';
 button.textContent=bilingual?russian+' / '+tajik.slice(2):tj?tajik:russian;
 button.setAttribute('aria-pressed',String(dark));
 });
}
apply();
function init(){label();document.querySelectorAll('[data-theme-toggle]').forEach(button=>button.addEventListener('click',()=>{selected=selected==='dark'?'light':'dark';apply();try{localStorage.setItem(key,selected)}catch{}label()}));
 if(typeof MutationObserver==='function')new MutationObserver(label).observe(html,{attributes:true,attributeFilter:['lang']});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();