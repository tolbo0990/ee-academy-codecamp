
/* EE opt-in stats: no GPS, no IP/device identifier sent, one choice per origin. */
function installConsent(site, endpoint, w=window, d=document){
 if(!d.body||d.getElementById('ee-statistics-settings'))return;
 const key='ee.analytics.choice.v1', sent='ee.analytics.sent.v1:'+site;let storage;
 try{storage=w.localStorage;const k='ee.analytics.storage-check';storage.setItem(k,'1');storage.removeItem(k)}catch{return}
 const read=()=>storage.getItem(key);
 const device=()=>{const ua=w.navigator.userAgent||'';if(/iPhone/i.test(ua))return 'iPhone';if(/iPad/i.test(ua)||(/Mac/i.test(ua)&&w.navigator.maxTouchPoints>1))return 'iPad';if(/Android/i.test(ua))return 'Android';if(/Windows|Macintosh|Linux|CrOS/i.test(ua))return 'Компьютер';return 'Другое'};
 let isSending=false;
 async function sendOnce(){if(read()!=='yes'||storage.getItem(sent)||isSending)return;isSending=true;storage.setItem(sent,'attempted');try{const r=await w.fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({site,device:device(),consent:true})});if(r.ok)storage.setItem(sent,'done');else storage.removeItem(sent)}catch{storage.removeItem(sent)}finally{isSending=false}}
 const css=d.createElement('style');css.textContent='#ee-statistics-banner{position:fixed;bottom:12px;left:12px;right:12px;max-width:530px;margin:0 auto;background:#18263b;color:#eaf1ff;border:1px solid #55708f;border-radius:12px;box-shadow:0 7px 30px #0008;padding:14px;z-index:99999;font:14px/1.45 system-ui,sans-serif;text-align:left;overflow-wrap:anywhere}#ee-statistics-banner h2{font-size:16px!important;margin:0 0 6px!important;color:#eef4ff!important}#ee-statistics-banner p{font-size:14px!important;line-height:1.5!important;color:#cbd9eb!important;margin:5px 0 10px!important}#ee-statistics-banner div{display:flex;gap:8px;flex-wrap:wrap}#ee-statistics-banner button,#ee-statistics-settings{font:inherit;min-height:42px;padding:8px 12px;background:#263f5b;color:#eef4ff;border:1px solid #7191af;border-radius:8px;cursor:pointer}#ee-statistics-banner button:focus-visible,#ee-statistics-settings:focus-visible{outline:3px solid #a9d5ff;outline-offset:2px}#ee-statistics-banner button{flex:1;min-width:120px}#ee-statistics-settings{display:block;margin:12px auto;font:13px/1.4 system-ui,sans-serif}#ee-statistics-banner[hidden]{display:none!important}';d.head.append(css);
 const settings=d.createElement('button');settings.id='ee-statistics-settings';settings.type='button';settings.textContent='Настройки статистики';d.body.append(settings);
 let banner=null;
 function hide(){banner?.remove();banner=null}
 function prompt(){if(banner)return;banner=d.createElement('section');banner.id='ee-statistics-banner';banner.setAttribute('role','region');banner.setAttribute('aria-label','Добровольная статистика');const h=d.createElement('h2');h.textContent='Помочь улучшить проекты EE?';const p=d.createElement('p');p.textContent='Если разрешишь, добавим один добровольный ответ в статистику этого сайта: приблизительная страна по сетевому региону и тип устройства. Нет GPS, имени, IP в таблице или уникального идентификатора. Отказ ничего не ограничивает. Выбор запомнится в этом браузере на этом домене. Агрегаты хранятся 90 дней.';const a=d.createElement('div');for(const [label,val] of [['Разрешить','yes'],['Отказаться','no']]){const b=d.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{storage.setItem(key,val);hide();if(val==='yes')sendOnce()};a.append(b)}banner.append(h,p,a);d.body.append(banner)}
 settings.onclick=prompt;
 if(read()==='yes')sendOnce();else if(read()!=='no')prompt();
}

installConsent("codecamp","https://ee-visitor-statistics.tolbonovehsandin.chatgpt.site/api/collect");
