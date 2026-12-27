
const lessons=[{"id": "5dc174fcf86c76b9248c6eb2", "step": 1, "ru": "HTML-элемент состоит из открывающего и закрывающего тегов. Текст находится между ними. Найди h1 и замени его содержимое на CatPhotoApp.", "tg": "Элементи HTML аз тегҳои кушодашаванда ва пӯшидашаванда иборат аст. Матн дар байни онҳо ҷойгир мешавад. Элементи h1-ро ёфта, матнашро ба CatPhotoApp иваз кун.", "hintRU": "Проверь точное написание CatPhotoApp и открывающий/закрывающий h1.", "hintTG": "Навишти CatPhotoApp ва тегҳои кушодаю пӯшидаи h1-ро санҷ.", "seed": "<html>\n  <body>\n    <h1>Hello World</h1>\n  </body>\n</html>\n", "source": "https://github.com/freeCodeCamp/freeCodeCamp/blob/d5535acf213c4a9fc9f7f45566ef84b5f681ad9c/curriculum/challenges/english/14-responsive-web-design-22/learn-html-by-building-a-cat-photo-app/5dc174fcf86c76b9248c6eb2.md", "tests": 6}, {"id": "5dc1798ff86c76b9248c6eb3", "step": 2, "ru": "Заголовки h1–h6 задают важность текста: h1 — главный, h2 — подзаголовок. После h1 добавь h2 с текстом Cat Photos.", "tg": "Сарлавҳаҳои h1–h6 аҳамияти матнро нишон медиҳанд: h1 сарлавҳаи асосӣ ва h2 зерсарлавҳа аст. Баъд аз h1 элементи h2 бо матни Cat Photos илова кун.", "hintRU": "Сохрани прежний h1; добавь один h2 с указанным текстом после него.", "hintTG": "h1-и пешинаро нигоҳ дор; баъд аз он як h2 бо матни додашуда илова кун.", "seed": "<html>\n  <body>\n    <h1>CatPhotoApp</h1>\n    \n  </body>\n</html>\n", "source": "https://github.com/freeCodeCamp/freeCodeCamp/blob/d5535acf213c4a9fc9f7f45566ef84b5f681ad9c/curriculum/challenges/english/14-responsive-web-design-22/learn-html-by-building-a-cat-photo-app/5dc1798ff86c76b9248c6eb3.md", "tests": 8}, {"id": "5dc17d3bf86c76b9248c6eb4", "step": 3, "ru": "Элемент p создаёт абзац. Добавь p ниже h2 с текстом See more cat photos in our gallery.", "tg": "Элементи p барои сохтани сархат истифода мешавад. Дар поёни h2 элементи p-ро бо матни See more cat photos in our gallery. илова кун.", "hintRU": "Используй открывающий <p>, текст из задания, затем </p> после h2.", "hintTG": "Пас аз h2 теги <p>, матни супориш ва </p>-ро истифода бар.", "seed": "<html>\n  <body>\n    <h1>CatPhotoApp</h1>\n    <h2>Cat Photos</h2>\n    \n  </body>\n</html>\n", "source": "https://github.com/freeCodeCamp/freeCodeCamp/blob/d5535acf213c4a9fc9f7f45566ef84b5f681ad9c/curriculum/challenges/english/14-responsive-web-design-22/learn-html-by-building-a-cat-photo-app/5dc17d3bf86c76b9248c6eb4.md", "tests": 4}, {"id": "5dc17dc8f86c76b9248c6eb5", "step": 4, "ru": "Комментарий HTML начинается с <!-- и заканчивается -->. Он не отображается на странице. Перед абзацем добавь комментарий TODO: Add link to cat photos.", "tg": "Шарҳи HTML бо <!-- сар шуда, бо --> анҷом меёбад ва дар саҳифа намоён намешавад. Пеш аз сархат шарҳи TODO: Add link to cat photos илова кун.", "hintRU": "Комментарий должен быть один, точно с указанным текстом и перед p.", "hintTG": "Танҳо як шарҳ бо матни додашуда пеш аз p ҷойгир кун.", "seed": "<html>\n  <body>\n    <h1>CatPhotoApp</h1>\n    <h2>Cat Photos</h2>\n    \n    <p>See more cat photos in our gallery.</p>\n    \n  </body>\n</html>\n", "source": "https://github.com/freeCodeCamp/freeCodeCamp/blob/d5535acf213c4a9fc9f7f45566ef84b5f681ad9c/curriculum/challenges/english/14-responsive-web-design-22/learn-html-by-building-a-cat-photo-app/5dc17dc8f86c76b9248c6eb5.md", "tests": 5}, {"id": "5dc2385ff86c76b9248c6eb7", "step": 5, "ru": "Тег main обозначает основное содержимое страницы. Добавь <main> перед h1 и </main> после p.", "tg": "Теги main муҳтавои асосии саҳифаро муайян мекунад. Пеш аз h1 теги кушодаи <main> ва баъд аз p теги пӯшидаи </main> гузор.", "hintRU": "Убедись, что main содержит h1, h2 и p. Не удаляй предыдущий код.", "hintTG": "Бовар ҳосил кун, ки main дорои h1, h2 ва p аст. Рамзи пешинаро нест накун.", "seed": "<html>\n  <body>\n  \n    <h1>CatPhotoApp</h1>\n    <h2>Cat Photos</h2>\n    <!-- TODO: Add link to cat photos -->\n    <p>See more cat photos in our gallery.</p>\n    \n  </body>\n</html>\n", "source": "https://github.com/freeCodeCamp/freeCodeCamp/blob/d5535acf213c4a9fc9f7f45566ef84b5f681ad9c/curriculum/challenges/english/14-responsive-web-design-22/learn-html-by-building-a-cat-photo-app/5dc2385ff86c76b9248c6eb7.md", "tests": 5}, {"id": "5dc23991f86c76b9248c6eb8", "step": 6, "ru": "Вложенные элементы обычно отступают на два пробела вправо. Поставь два дополнительных пробела перед строкой с p, как у h1, h2 и комментария.", "tg": "Элементҳои дохилӣ одатан ду фосила ба тарафи рост ҷой мегиранд. Пеш аз сатри p ду фосилаи иловагӣ гузор, то он бо h1, h2 ва шарҳ ҳамсатҳ шавад.", "hintRU": "Проверь отступ: перед p должно быть шесть пробелов; остальные строки не меняй.", "hintTG": "Фосиларо санҷ: пеш аз p шаш фосила лозим аст; дигар сатрҳоро тағйир надеҳ.", "seed": "<html>\n  <body>\n        <main>\n      <h1>CatPhotoApp</h1>\n      <h2>Cat Photos</h2>\n      <!-- TODO: Add link to cat photos -->\n    <p>See more cat photos in our gallery.</p>\n    </main>\n  </body>\n</html>\n", "source": "https://github.com/freeCodeCamp/freeCodeCamp/blob/d5535acf213c4a9fc9f7f45566ef84b5f681ad9c/curriculum/challenges/english/14-responsive-web-design-22/learn-html-by-building-a-cat-photo-app/5dc23991f86c76b9248c6eb8.md", "tests": 9}, {"id": "5dc23f9bf86c76b9248c6eba", "step": 7, "ru": "Элемент img добавляет изображение и не имеет закрывающего тега. Добавь один img после p. Изображение пока не появится.", "tg": "Элементи img тасвир илова мекунад ва теги пӯшида надорад. Пас аз p як img илова кун. Ҳоло тасвир намоён намешавад.", "hintRU": "Один элемент img после p, без закрывающего </img>.", "hintTG": "Як элементи img пас аз p, бе теги пӯшидаи </img>.", "seed": "<html>\n  <body>\n    <main>\n      <h1>CatPhotoApp</h1>\n      <h2>Cat Photos</h2>\n      <!-- TODO: Add link to cat photos -->\n      <p>See more cat photos in our gallery.</p>\n      \n    </main>\n  </body>\n</html>\n", "source": "https://github.com/freeCodeCamp/freeCodeCamp/blob/d5535acf213c4a9fc9f7f45566ef84b5f681ad9c/curriculum/challenges/english/14-responsive-web-design-22/learn-html-by-building-a-cat-photo-app/5dc23f9bf86c76b9248c6eba.md", "tests": 4}, {"id": "5dc24073f86c76b9248c6ebb", "step": 8, "ru": "Атрибуты меняют поведение элемента. В img атрибут src указывает адрес изображения. Добавь src с адресом https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg в кавычках.", "tg": "Атрибутҳо хусусияти элементро муайян мекунанд. Атрибути src дар img суроғаи тасвирро нишон медиҳад. src-ро бо суроғаи https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg дар нохунак илова кун.", "hintRU": "Укажи точный URL в атрибуте src и используй кавычки.", "hintTG": "Суроғаи дақиқро дар атрибути src бо нохунак навис.", "seed": "<html>\n  <body>\n    <main>\n      <h1>CatPhotoApp</h1>\n      <h2>Cat Photos</h2>\n      <!-- TODO: Add link to cat photos -->\n      <p>See more cat photos in our gallery.</p>\n      <img>\n    </main>\n  </body>\n</html>\n", "source": "https://github.com/freeCodeCamp/freeCodeCamp/blob/d5535acf213c4a9fc9f7f45566ef84b5f681ad9c/curriculum/challenges/english/14-responsive-web-design-22/learn-html-by-building-a-cat-photo-app/5dc24073f86c76b9248c6ebb.md", "tests": 4}, {"id": "5dc24165f86c76b9248c6ebc", "step": 9, "ru": "Атрибут alt описывает изображение для экранных дикторов и на случай ошибки загрузки. Добавь alt с текстом A cute orange cat lying on its back.", "tg": "Атрибути alt тасвирро барои барномаҳои хондани экран ва ҳангоми бор нашудани тасвир шарҳ медиҳад. Ба img атрибути alt бо матни A cute orange cat lying on its back илова кун.", "hintRU": "Добавь alt внутри img. Проверь точное написание английской фразы.", "hintTG": "alt-ро дар дохили img илова кун. Навишти дақиқи ибораи англисиро санҷ.", "seed": "<html>\n  <body>\n    <main>\n      <h1>CatPhotoApp</h1>\n      <h2>Cat Photos</h2>\n      <!-- TODO: Add link to cat photos -->\n      <p>See more cat photos in our gallery.</p>\n      <img src=\"https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg\">\n    </main>\n  </body>\n</html>\n", "source": "https://github.com/freeCodeCamp/freeCodeCamp/blob/d5535acf213c4a9fc9f7f45566ef84b5f681ad9c/curriculum/challenges/english/14-responsive-web-design-22/learn-html-by-building-a-cat-photo-app/5dc24165f86c76b9248c6ebc.md", "tests": 3}, {"id": "5dc24614f86c76b9248c6ebd", "step": 10, "ru": "Тег a создаёт ссылку. Добавь элемент a после абзаца, указав href со значением https://freecatphotoapp.com. Пока текст ссылки не отображается.", "tg": "Теги a пайванд месозад. Пас аз сархат элементи a-ро бо href ва қимати https://freecatphotoapp.com илова кун. Ҳоло матни пайванд намоён намешавад.", "hintRU": "Тег a должен находиться после p и иметь href с указанным URL.", "hintTG": "Теги a бояд баъд аз p бошад ва href бо суроғаи додашуда дошта бошад.", "seed": "<html>\n  <body>\n    <main>\n      <h1>CatPhotoApp</h1>\n      <h2>Cat Photos</h2>\n      <!-- TODO: Add link to cat photos -->\n      <p>See more cat photos in our gallery.</p>\n      \n      <img src=\"https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg\" alt=\"A cute orange cat lying on its back.\">\n    </main>\n  </body>\n</html>\n", "source": "https://github.com/freeCodeCamp/freeCodeCamp/blob/d5535acf213c4a9fc9f7f45566ef84b5f681ad9c/curriculum/challenges/english/14-responsive-web-design-22/learn-html-by-building-a-cat-photo-app/5dc24614f86c76b9248c6ebd.md", "tests": 6}];
const testSets=[[(code,document,assert)=>{assert(code.match(/catphotoapp/i));
},(code,document,assert)=>{assert(document.querySelector('h1'));
},(code,document,assert)=>{assert(code.match(/<\/h1\>/));
},(code,document,assert)=>{assert(document.querySelectorAll('h1').length === 1);
},(code,document,assert)=>{assert(document.querySelector('h1').innerText.toLowerCase() === 'catphotoapp');
},(code,document,assert)=>{assert.isAtMost(document.querySelectorAll('script').length, 2);
assert.equal(document.querySelectorAll('style').length, 0);
assert.equal(document.querySelectorAll('link').length, 0);
}],[(code,document,assert)=>{assert(document.querySelector('h1'));
},(code,document,assert)=>{assert(code.match(/<\/h1\>/));
},(code,document,assert)=>{assert(
  document.querySelector('h1') && document.querySelectorAll('h1').length === 1
);
},(code,document,assert)=>{assert(document.querySelector('h1').innerText.toLowerCase() === 'catphotoapp');
},(code,document,assert)=>{assert(document.querySelector('h2'));
},(code,document,assert)=>{assert(code.match(/<\/h2\>/));
},(code,document,assert)=>{assert(document.querySelector('h2').innerText.toLowerCase() === 'cat photos');
},(code,document,assert)=>{const collection = [...document.querySelectorAll('h1,h2')].map(
  (node) => node.nodeName
);
assert(collection.indexOf('H1') < collection.indexOf('H2'));
}],[(code,document,assert)=>{assert(document.querySelector('p'));
},(code,document,assert)=>{assert(code.match(/<\/p\>/));
},(code,document,assert)=>{const extraSpacesRemoved = document
  .querySelector('p')
  .innerText.replace(/\s+/g, ' ');
assert(extraSpacesRemoved.match(/see more cat photos in our gallery\.?$/i));
},(code,document,assert)=>{const collection = [...document.querySelectorAll('h2,p')].map(
  (node) => node.nodeName
);
assert(collection.indexOf('H2') < collection.indexOf('P'));
}],[(code,document,assert)=>{assert(code.match(/<!--/));
},(code,document,assert)=>{assert(code.match(/-->/));
},(code,document,assert)=>{const noSpaces = code.replace(/\s/g, '');
assert(noSpaces.match(/<!--/g).length < 2 && noSpaces.match(/-->/g).length < 2);
},(code,document,assert)=>{assert(code.match(/<!--\s*todo:\s+add\s+link\s+to\s+cat\s+photos\s*-->/i));
},(code,document,assert)=>{assert(
  code
    .replace(/\s/g, '')
    .match(
      /<!--todo:addlinktocatphotos--><p>seemorecatphotosinourgallery\.?<\/p>/i
    )
);
}],[(code,document,assert)=>{assert(document.querySelector('main'));
},(code,document,assert)=>{assert(code.match(/<\/main\>/));
},(code,document,assert)=>{const main = document.querySelector('main');
assert.equal(main?.previousElementSibling, null);
},(code,document,assert)=>{const collection = [...document.querySelectorAll('main,h1')].map(
  (node) => node.nodeName
);
assert(collection.indexOf('MAIN') < collection.indexOf('H1'));
},(code,document,assert)=>{const mainNode = document.querySelector('main');
const pNode = document.querySelector('p');
assert(
  mainNode.contains(pNode) &&
    pNode.textContent.toLowerCase().match(/see more cat photos in our gallery/)
);
}],[(code,document,assert)=>{assert(
  document.querySelector('h2') &&
    code.match(/<\/h2\>/) &&
    document.querySelector('h2').innerText.toLowerCase() === 'cat photos'
);
},(code,document,assert)=>{assert(
  !document.querySelector('ul') && !document.querySelector('li')
);
},(code,document,assert)=>{assert(code.toLowerCase().match(/<\/h1\>\s*\n\s{6}<h2>/));
},(code,document,assert)=>{assert(code.match(/<!--.*-->/));
},(code,document,assert)=>{assert(code.match(/<!--\s*todo:\s+add\s+link\s+to\s+cat\s+photos\.?\s*-->/i));
},(code,document,assert)=>{assert(
  code
    .toLowerCase()
    .match(/<\/h2>\s*\n\s{6}<!--\s*todo:\s+add\s+link\s+to\s+cat\s+photos\s*-->/)
);
},(code,document,assert)=>{assert(document.querySelector('p'));
},(code,document,assert)=>{assert(
  document
    .querySelector('p')
    .innerText.toLowerCase()
    .match(/see\s+more\s+cat\s+photos\s+in\s+our\s+gallery\.?$/)
);
},(code,document,assert)=>{assert(code.toLowerCase().match(/-->\s*\n\s{6}<p>/));
}],[(code,document,assert)=>{assert(document.querySelector('img'));
},(code,document,assert)=>{assert(!code.match(/<\/img\>/));
},(code,document,assert)=>{assert(document.querySelectorAll('img').length === 1);
},(code,document,assert)=>{const collection = [...document.querySelectorAll('p,img')].map(
  (node) => node.nodeName
);
assert(collection.indexOf('P') < collection.indexOf('IMG'));
}],[(code,document,assert)=>{assert(document.querySelector('img'));
},(code,document,assert)=>{assert(document.querySelector('img').src);
},(code,document,assert)=>{assert(document.querySelector('img').src === 'https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg');
},(code,document,assert)=>{assert(!/\<img\s+src\s*=\s*https:\/\/cdn\.freecodecamp\.org\/curriculum\/cat-photo-app\/relaxing-cat\.jpg/.test(code));
}],[(code,document,assert)=>{assert(document.querySelector('img'));
},(code,document,assert)=>{assert(document.querySelector('img').hasAttribute('alt'));
},(code,document,assert)=>{const altText = document
  .querySelector('img')
  .alt.toLowerCase()
  .replace(/\s+/g, ' ');
assert(altText.match(/A cute orange cat lying on its back\.?$/i));
}],[(code,document,assert)=>{assert(document.querySelector('a'));
},(code,document,assert)=>{assert(code.match(/<\/a\>/));
},(code,document,assert)=>{const collection = [...document.querySelectorAll('a, p')].map(
  (node) => node.nodeName
);
assert(collection.indexOf('P') < collection.indexOf('A'));
},(code,document,assert)=>{assert(document.querySelector('a').hasAttribute('href'));
},(code,document,assert)=>{assert(
  document.querySelector('a').getAttribute('href') ===
    'https://freecatphotoapp.com'
);
},(code,document,assert)=>{assert(
  !/\<a\s+href\s*=\s*https:\/\/www.freecodecamp.org\/cat-photos/.test(code)
);
}]];
const courseCounts={"02-javascript-algorithms-and-data-structures": 299, "00-certifications": 0, "01-responsive-web-design": 194, "13-relational-databases": 14, "11-machine-learning-with-python": 41, "10-coding-interview-prep": 236, "15-javascript-algorithms-and-data-structures-22": 679, "99-example-certification": 1, "14-responsive-web-design-22": 1042, "07-scientific-computing-with-python": 61, "03-front-end-development-libraries": 137, "09-information-security": 26, "08-data-analysis-with-python": 42, "16-the-odin-project": 42, "06-quality-assurance": 52, "17-college-algebra-with-python": 35, "04-data-visualization": 190, "18-project-euler": 480, "05-back-end-development-and-apis": 39};
const $=id=>document.getElementById(id),safeStorage={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let lang=safeStorage.get('ee-lang','ru'),done=safeStorage.get('ee-done',[]);if(!['ru','tg'].includes(lang))lang='ru';if(!Array.isArray(done))done=[];done=[...new Set(done.filter(x=>Number.isInteger(x)&&x>=0&&x<lessons.length))];let step=0,submitted=false;
const words={ru:{headline:'Учись программировать. Выполняй реальные задания.',subtitle:'Первые упражнения HTML полностью адаптированы для обучения на русском и таджикском. Остальные разделы внесены в план, но ещё не готовы.',count:'10 двуязычных шагов',testcount:'54 оригинальные проверки',start:'Начать обучение',coursesTitle:'Программа обучения',ready:'Доступен',wip:'В разработке',course:'Адаптивный веб-дизайн · HTML',desc:'Создай приложение с фотографиями кошек — практика HTML.',back:'Все курсы',source:'Оригинал ↗',step:'Шаг',description:'Задание',hint:'Подсказка',check:'Проверить код',reset:'Сбросить код',next:'Следующий шаг',preview:'Предпросмотр',previewNote:'Безопасный просмотр: внешние изображения, ссылки и скрипты не запускаются.',pass:'Отлично! Все проверки пройдены.',fail:'Не все условия выполнены. Используй подсказку и попробуй ещё раз.',finish:'Первые 10 шагов пройдены. Продолжение в разработке.',files:'файлов в исходной программе',progress:'Пройдено',locked:'Сначала пройди предыдущий шаг.'},tg:{headline:'Барномасозиро омӯз. Супоришҳои воқеиро иҷро кун.',subtitle:'Машқҳои аввалини HTML ба забонҳои тоҷикӣ ва русӣ мутобиқ шудаанд. Қисмҳои дигар дар нақша ҳастанд, вале ҳоло омода нестанд.',count:'10 қадами дузабона',testcount:'54 санҷиши аслӣ',start:'Омӯзишро оғоз кун',coursesTitle:'Барномаи омӯзиш',ready:'Дастрас',wip:'Дар таҳия',course:'Тарроҳии веб · HTML',desc:'Барномаи аксҳои гурбаҳо — таҷрибаи HTML.',back:'Ҳамаи курсҳо',source:'Манбаъ ↗',step:'Қадам',description:'Супориш',hint:'Маслиҳат',check:'Рамзро санҷ',reset:'Рамзро аз нав гузор',next:'Қадами навбатӣ',preview:'Намоиш',previewNote:'Намоиши бехатар: тасвирҳои беруна, пайвандҳо ва скриптҳо иҷро намешаванд.',pass:'Олиҷаноб! Ҳамаи санҷишҳо гузаштанд.',fail:'Ҳамаи шартҳо иҷро нашуданд. Аз маслиҳат истифода бурда, дубора кӯшиш кун.',finish:'10 қадами аввал анҷом ёфт. Давомаш дар таҳия аст.',files:'файл дар барномаи аслӣ',progress:'Иҷро шуд',locked:'Аввал қадами қаблиро анҷом деҳ.'}};
const names=[['14-responsive-web-design-22','Адаптивный веб-дизайн','Тарроҳии мутобиқшавандаи веб'],['15-javascript-algorithms-and-data-structures-22','JavaScript и алгоритмы','JavaScript ва алгоритмҳо'],['03-front-end-development-libraries','Библиотеки Front-end','Китобхонаҳои Front-end'],['04-data-visualization','Визуализация данных','Намоиши додаҳо'],['05-back-end-development-and-apis','Back-end и API','Back-end ва API'],['06-quality-assurance','Тестирование ПО (QA)','Санҷиши нармафзор (QA)'],['07-scientific-computing-with-python','Python','Python'],['08-data-analysis-with-python','Анализ данных на Python','Таҳлили додаҳо бо Python'],['09-information-security','Информационная безопасность','Амнияти иттилоотӣ'],['11-machine-learning-with-python','Машинное обучение','Омӯзиши мошинӣ'],['13-relational-databases','Реляционные базы данных','Пойгоҳҳои додаҳои релятсионӣ'],['10-coding-interview-prep','Подготовка к собеседованию','Омодагӣ ба мусоҳиба'],['17-college-algebra-with-python','Алгебра с Python','Алгебра бо Python'],['18-project-euler','Задачи Project Euler','Масъалаҳои Project Euler'],['16-the-odin-project','The Odin Project','The Odin Project']];
function txt(id,s){$(id).textContent=s}
function save(){safeStorage.set('ee-done',done);safeStorage.set('ee-lang',lang)}
function assert(value){if(!value)throw Error('assertion')}assert.equal=(a,b)=>assert(a===b);assert.isAtMost=(a,b)=>assert(a<=b);
function parsed(code){const t=document.createElement('template');t.innerHTML=code;return t.content}
function runTests(index,code){const doc=parsed(code);return testSets[index].map(fn=>{try{fn(code,doc,assert);return true}catch{return false}})}
function showPreview(){let frag=parsed($('editor').value),container=document.createElement('div');const allowed=new Set(['H1','H2','H3','H4','H5','H6','P','MAIN','SECTION','DIV','SPAN','UL','OL','LI','B','STRONG','I','EM','A','IMG','BR','HR']);function add(node,parent){if(node.nodeType===3){parent.append(document.createTextNode(node.textContent));return}if(node.nodeType!==1||!allowed.has(node.tagName))return;const clean=document.createElement(node.tagName.toLowerCase());if(node.tagName==='IMG'&&node.getAttribute('src')){const desc=node.getAttribute('alt')||'image';clean.setAttribute('alt',desc);clean.setAttribute('src','data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="120"><rect width="200" height="120" fill="#ddd"/><text x="18" y="65" fill="#333">Image preview</text></svg>'));}if(node.tagName==='A')clean.style.color='#215ba5';for(const c of node.childNodes)add(c,clean);parent.append(clean)}for(const n of frag.childNodes)add(n,container);$('preview').srcdoc='<!DOCTYPE html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; style-src \'unsafe-inline\'"><style>body{font-family:Arial;color:#151515;padding:12px}img{max-width:100%}a{color:#215ba5}</style>'+container.innerHTML}
function furthest(){let n=0;while(done.includes(n))n++;return Math.min(n,lessons.length-1)}
function renderHome(){let t=words[lang];txt('headline',t.headline);txt('subtitle',t.subtitle);txt('count',t.count);txt('testcount',t.testcount);txt('start',t.start);txt('coursesTitle',t.coursesTitle);$('courseList').replaceChildren();for(let [key,ru,tg] of names){let c=document.createElement('div');c.className='course';let left=document.createElement('div'),h=document.createElement('h3'),p=document.createElement('p');h.textContent=lang==='ru'?ru:tg;p.textContent=key===names[0][0]?t.desc:courseCounts[key]+' '+t.files;left.append(h,p);let tag=document.createElement(key===names[0][0]?'button':'span');tag.className='tag'+(key===names[0][0]?' open':'');tag.textContent=key===names[0][0]?t.ready+' · '+done.length+'/10':t.wip;if(key===names[0][0])tag.onclick=()=>openStep(furthest());c.append(left,tag);$('courseList').append(c)}}
function updateLabels(){const t=words[lang],l=lessons[step];for(let [id,k] of Object.entries({back:'back',source:'source',descriptionLabel:'description',hintBtn:'hint',check:'check',reset:'reset',next:'next',previewLabel:'preview',previewNote:'previewNote'}))txt(id,t[k]);txt('stepTitle',t.step+' '+(step+1));txt('description',l[lang]);txt('hintText',lang==='ru'?l.hintRU:l.hintTG);txt('progress',t.progress+' '+done.length+' / '+lessons.length);$('bar').style.width=100*done.length/lessons.length+'%';$('next').disabled=!submitted&&!done.includes(step);$('steps').replaceChildren();lessons.forEach((l,i)=>{const b=document.createElement('button');b.textContent=i+1+(done.includes(i)?' ✓':'');b.disabled=i>furthest();b.setAttribute('aria-current',String(i===step));b.onclick=()=>openStep(i);$('steps').append(b)})}
function openStep(i){if(i>furthest())return;step=i;submitted=false;$('home').hidden=true;$('learn').hidden=false;$('editor').value=safeStorage.get('ee-draft-'+i,lessons[i].seed);$('hintText').hidden=true;$('result').hidden=true;updateLabels();showPreview();window.scrollTo(0,0)}
$('language').value=lang;document.documentElement.lang=lang;$('language').onchange=()=>{lang=$('language').value;document.documentElement.lang=lang;save();renderHome();if(!$('learn').hidden){updateLabels();$('result').hidden=true}};$('start').onclick=()=>openStep(furthest());$('back').onclick=()=>{$('learn').hidden=true;$('home').hidden=false;renderHome()};$('source').onclick=()=>window.open(lessons[step].source,'_blank','noopener,noreferrer');$('hintBtn').onclick=()=>{$('hintText').hidden=!$('hintText').hidden};$('editor').oninput=()=>{safeStorage.set('ee-draft-'+step,$('editor').value);submitted=false;showPreview();$('result').hidden=true};$('reset').onclick=()=>{$('editor').value=lessons[step].seed;safeStorage.set('ee-draft-'+step,$('editor').value);submitted=false;$('result').hidden=true;showPreview()};$('check').onclick=()=>{const t=words[lang],flags=runTests(step,$('editor').value),n=flags.filter(Boolean).length;submitted=flags.every(Boolean);if(submitted&&!done.includes(step)){done.push(step);save()}$('result').hidden=false;$('result').className='notice '+(submitted?'pass':'fail');txt('result',(submitted?t.pass:t.fail)+' '+n+'/'+flags.length);if(!submitted)$('hintText').hidden=false;updateLabels()};$('next').onclick=()=>{if(!done.includes(step))return;if(step<lessons.length-1)openStep(step+1);else{$('result').hidden=false;txt('result',words[lang].finish)}};renderHome();
