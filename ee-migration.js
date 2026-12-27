(()=>{
 const cfg={"id": "code", "route": "web", "keys": ["ee-done", "ee-draft-0", "ee-draft-1", "ee-draft-2", "ee-draft-3", "ee-draft-4", "ee-draft-5", "ee-draft-6", "ee-draft-7", "ee-draft-8", "ee-draft-9"], "names": ["Программирование", "Барномасозӣ", "Programming"]}
 const B='https://ee-academy-five-demo.tolbonovehsandin.chatgpt.site/'
 const el=id=>document.getElementById(id)
 const strings=[
 ['Этот раздел теперь находится в единой EE Academy.','Если у вас есть старый прогресс, скачайте JSON. В новой академии откройте меню курсов → «Мои сохранения» и импортируйте файл.','Скачать сохранение (JSON)','Открыть EE Academy','Открыть прежнюю версию','Файл подготовлен. Перейдите в новую академию.','Не удалось прочитать файл сохранения. Откройте прежнюю версию, чтобы не потерять данные.','Конфиденциальность','Условия'],
 ['Ин бахш ҳоло дар EE Academy ҷойгир аст.','Агар пешрафти пешина дошта бошед, JSON-ро гиред. Дар академия менюи курсҳо → «Сабтҳои ман»-ро кушоед ва файлро ворид кунед.','Гирифтани сабт (JSON)','Кушодани EE Academy','Кушодани нусхаи пешина','Файл омода аст. Академияи навро кушоед.','Сабтро хонда натавонистем. Нусхаи пешинаро кушоед.','Махфият','Шартҳо'],
 ['This section has moved to the unified EE Academy.','If you have previous progress, download JSON. Open the course menu → My saved data in the new Academy and import the file.','Download saved data (JSON)','Open EE Academy','Open previous version','File ready. Open the new Academy.','Could not read saved data. Open the previous version so you do not lose data.','Privacy','Terms']
 ]
 let l=0,stored=false,data={},bad=false,route=cfg.route
 const choose=()=>{try{for(const k of cfg.keys){const raw=localStorage.getItem(k);if(raw!==null){stored=true;data[k]=JSON.parse(raw)}} if(cfg.id==='lang'&&data[cfg.keys[0]]?.lang==='zh')route='mandarin';const lang=localStorage.getItem('ee-languages-interface')||localStorage.getItem('ee-qa-lang')||localStorage.getItem('ee-studio.locale.v1');l=lang==='tg'?1:lang==='en'?2:0;}catch{bad=true;stored=true}}
 choose()
 el('go').href=B+'#'+route
 function render(){const s=strings[l];document.documentElement.lang=['ru','tg','en'][l];el('title').textContent=cfg.names[l];el('intro').textContent=s[0];el('notice').textContent=s[1];el('export').textContent=s[2];el('go').textContent=s[3];el('legacy').textContent=s[4];document.querySelectorAll('footer a').forEach((a,i)=>a.textContent=s[7+i]);el('notice').hidden=!stored;el('export').hidden=!stored||bad;if(bad)el('status').textContent=s[6]}
 document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{l=['ru','tg','en'].indexOf(b.dataset.lang);render()}))
 el('export').onclick=()=>{try{const a=document.createElement('a');const url=URL.createObjectURL(new Blob([JSON.stringify({format:'EE-move-1',id:cfg.id,items:data})],{type:'application/json'}));a.href=url;a.download='EE-'+cfg.id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);el('status').textContent=strings[l][5]}catch{el('status').textContent=strings[l][6]}}
 render()
 // Preserve direct lesson links and old saved data. New visitors are sent to the unified site.
 const query=new URLSearchParams(location.search);const oldHash=location.hash
 if(oldHash||query.get('legacy')==='1'){location.replace('./legacy.html'+location.search+oldHash);return}
 if(!stored&&!bad)location.replace(el('go').href)
})()