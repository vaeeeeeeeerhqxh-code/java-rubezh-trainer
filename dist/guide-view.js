(() => {
  'use strict';
  let context;
  const order = ['strings','file-flow','exceptions','oop','lambdas','collections','advanced-files','annotations','weka','charts','decision-tree','neuron','training','dl4j'];
  const pick = (ru, kk) => window.I18N.language === 'kk' ? kk : ru;
  const localized = unit => unit[window.I18N.language] || unit.ru;
  const units = () => order.map(id => (window.EXAM_GUIDE || []).find(x => x.id === id)).filter(Boolean);
  const phases = () => [pick('Сначала смысл','Алдымен мағынасы'), pick('Разбор на примере','Мысалды талдау'), pick('Объясни сам','Өзің түсіндір'), pick('Реши задачу','Есепті шығар')];
  Object.assign(window.KK.ui, {
    'Мой маршрут':'Менің оқу жолым', 'Билеты с фото':'Фотодағы билеттер',
    'Ещё разделы':'Қосымша бөлімдер', 'Начни с маршрута.':'Оқу жолынан баста.',
    'Объяснение, пример и задача — вместе.':'Түсіндіру, мысал және есеп бірге.',
    'Подготовка по шагам':'Қадаммен дайындалу', 'Архив обзора':'Бұрынғы шолу',
    'Вернуться к маршруту':'Оқу жолына оралу', 'Сначала понять эту тему':'Алдымен осы тақырыпты түсіну',
    'Нужен разбор с нуля?':'Нөлден түсіндіру керек пе?',
    'В маршруте новые слова объясняются до заданий.':'Оқу жолында жаңа сөздер тапсырмалардан бұрын түсіндіріледі.'
  });
  function progress(state) {
    state.guideDone ||= {};
    state.guidePosition ||= {};
    return units().filter(x => state.guideDone[x.id]).length;
  }
  function link(id, label, e, cls='btn') { return `<a class="${cls}" href="#route/${e(id)}">${e(label)}</a>`; }
  function home(ctx) {
    const {main,e,top,heading,state} = ctx;
    const list = units(), completed = progress(state);
    const last = list.find(x => x.id === state.guideLast && !state.guideDone[x.id]);
    const next = last || list.find(x => !state.guideDone[x.id]) || list[0];
    if (!next) return;
    const n = localized(next);
    main.innerHTML = top('Мой маршрут') + `<div class="guide" data-no-i18n>` + heading(
      pick('Теперь понятно, с чего начать.','Енді неден бастау керегі түсінікті.'),
      pick('Один маршрут по темам твоих билетов. Открой шаг и двигайся по кнопке «Дальше».','Билеттеріңнің тақырыптары бойынша бір оқу жолы. Қадамды ашып, «Келесі» батырмасымен жалғастыр.')) +
      `<section class="guide-start"><div><span class="eyebrow">${pick('ТВОЙ СЛЕДУЮЩИЙ ШАГ','КЕЛЕСІ ҚАДАМЫҢ')}</span><h2>${e(n.title)}</h2><p>${e(n.goal)}</p>${link(next.id,pick(state.guideLast?'Продолжить подготовку':'Начать подготовку',state.guideLast?'Дайындықты жалғастыру':'Дайындықты бастау'),e,'btn mint')}<p class="guide-local">${pick('Ничего искать не нужно: объяснение, пример и задача находятся внутри шага.','Іздеудің қажеті жоқ: түсіндіру, мысал және есеп әр қадамның ішінде.')}</p></div><ol class="guide-method"><li><strong>${pick('Пойми слова','Сөздерді түсін')}</strong><span>${pick('Что это и зачем нужно','Бұл не және не үшін керек')}</span></li><li><strong>${pick('Проследи пример','Мысалды бақыла')}</strong><span>${pick('Что выполняется и откуда берётся результат','Не орындалады, нәтиже қайдан шығады')}</span></li><li><strong>${pick('Вспомни и напиши','Еске түсіріп, жаз')}</strong><span>${pick('Ответы и подсказки открываешь сам','Жауап пен кеңесті өзің ашасың')}</span></li></ol></section>` +
      `<div class="guide-progress"><span>${pick(`Разобрано ${completed} из ${list.length} тем`,`Талданғаны: ${completed} / ${list.length}`)}</span><span>${pick('Отметки — твоя самооценка','Белгілер — өзіңді бағалау')}</span><progress value="${completed}" max="${list.length}" aria-label="${pick('Пройденные темы','Өтілген тақырыптар')}"></progress></div>` +
      `<div class="section-head"><h2>${pick('Проходи по порядку','Ретімен өт')}</h2><a class="btn small" href="#tickets">${pick('Что было в билетах','Билеттерде не болды')}</a></div>` +
      `<div class="guide-roadmap">${list.map((unit,i) => {const u=localized(unit);return `<a class="guide-row ${state.guideDone[unit.id]?'is-done':''}" href="#route/${unit.id}"><span class="guide-number">${state.guideDone[unit.id]?'✓':i+1}</span><div><h3>${e(u.title)}</h3><p>${e(u.goal)}</p><span>${pick('Билеты','Билеттер')}: ${unit.tickets.join(', ')} · ${pick('ориентир','шамамен')} ${unit.minutes} ${pick('мин','мин')}</span></div><span class="guide-row-action">${pick(state.guideDone[unit.id]?'Повторить':'Открыть',state.guideDone[unit.id]?'Қайталау':'Ашу')}</span></a>`}).join('')}</div>` +
      `<section class="guide-finish"><h2>${pick('После разбора — проверь себя','Талдаудан кейін өзіңді тексер')}</h2><p>${pick('Выбери билет с фото, закрой объяснения и ответь на два вопроса. Затем напиши решение задачи на бумаге.','Фотодағы билетті таңдап, түсіндірулерді жауып, екі сұраққа жауап бер. Содан кейін есептің шешімін қағазға жаз.')}</p><a class="btn primary" href="#tickets">${pick('Открыть билеты','Билеттерді ашу')}</a><a class="btn" href="#tasks">${pick('Больше задач','Қосымша есептер')}</a></section><p class="footnote">${pick('Маршрут составлен по читаемым частям твоих фото. Состав будущих билетов может измениться. Темп примерный: на самостоятельный код может понадобиться больше времени. Прогресс сохраняется в этом браузере.','Оқу жолы фотоларыңдағы оқылатын бөліктерге сүйенеді. Алдағы билеттер өзгеруі мүмкін. Уақыт шамамен берілген: кодты өзің жазуға көбірек уақыт кетуі мүмкін. Прогресс осы браузерде сақталады.')}</p></div>`;
  }
  function unitPage(ctx, unit) {
    const {main,e,top,state,persist} = ctx;
    progress(state);
    const list=units(), index=list.findIndex(x=>x.id===unit.id), u=localized(unit);
    const stage=Math.min(3,Math.max(0,Number(state.guidePosition[unit.id])||0));
    state.guideLast=unit.id;persist();
    const stageButton=(n,label,cls='btn primary')=>`<button class="${cls}" data-guide-stage="${n}" data-guide-unit="${unit.id}">${e(label)}</button>`;
    const draftId='guide-'+unit.id;
    const codeEditor=()=>`<div class="editor-wrap"><div class="editor-head"><span>Main.java</span><small>${pick('Твоё решение','Шешімің')}</small></div><textarea class="editor" data-draft="${draftId}" aria-label="${pick('Твоё решение на Java','Java тіліндегі шешімің')}" spellcheck="false" autocapitalize="off" autocomplete="off">${e(state.drafts[draftId]??'public class Main {\n    public static void main(String[] args) {\n        \n    }\n}')}</textarea><div class="editor-footer"><span>${pick('Черновик сохраняется в браузере','Нобай браузерде сақталады')}</span><button data-download="${draftId}">${pick('Скачать .java','.java жүктеу')}</button></div></div>`;
    let content='';
    if(stage===0) content=`<section class="guide-card"><span class="guide-kicker">${pick('ЗАЧЕМ ЭТО НУЖНО','БҰЛ НЕ ҮШІН КЕРЕК')}</span><h2>${e(u.goal)}</h2><p class="prose">${e(u.why)}</p></section><section class="guide-card"><h2>${pick('Слова, которые сейчас встретятся','Қазір кездесетін сөздер')}</h2><p class="guide-muted">${pick('Сначала прочитай значения. На следующем экране увидишь, как всё связано.','Алдымен мағынасын оқы. Келесі экранда олардың байланысын көресің.')}</p><dl class="guide-terms">${u.terms.map(t=>`<div><dt>${e(t.word)}</dt><dd>${e(t.meaning)}</dd></div>`).join('')}</dl></section>`;
    if(stage===1) content=u.steps.map((s,i)=>`<section class="guide-card"><span class="guide-kicker">${pick('РАЗБИРАЕМ','ТАЛДАЙМЫЗ')} ${i+1} / ${u.steps.length}</span><h2>${e(s.title)}</h2><p class="prose">${e(s.text)}</p>${s.code?`<pre><code>${e(s.code)}</code></pre>`:''}${s.trace?.length?`<ol class="guide-trace">${s.trace.map(t=>`<li>${e(t)}</li>`).join('')}</ol>`:''}${s.output?`<div class="guide-output"><strong>${pick('Результат','Нәтиже')}</strong><pre>${e(s.output)}</pre></div>`:''}</section>`).join('');
    if(stage===2) content=`<section class="guide-card"><span class="guide-kicker">${pick('БЕЗ ПОДГЛЯДЫВАНИЯ','ҚАРАМАЙ ЖАУАП БЕР')}</span><h2>${pick('Объясни своими словами','Өз сөзіңмен түсіндір')}</h2><p class="prose">${e(u.recall.question)}</p><label class="guide-answer-label" for="guide-answer">${pick('Твой ответ (можно ответить вслух)','Жауабың (ауызша айтуға да болады)')}</label><textarea id="guide-answer" class="answer-area" data-draft="guide-recall-${unit.id}" aria-label="${pick('Твой ответ','Жауабың')}">${e(state.drafts['guide-recall-'+unit.id]||'')}</textarea><details class="hint"><summary>${pick('Сравнить с объяснением','Түсіндірумен салыстыру')}</summary><div class="inside prose">${e(u.recall.answer)}</div></details><p class="guide-muted">${pick('Не получилось? Вернись к примеру. Читать ответ и уметь объяснить самому — разные этапы.','Жауап бере алмадың ба? Мысалға орал. Жауапты оқу мен өзің түсіндіре алу — екі бөлек кезең.')}</p></section>`;
    if(stage===3) content=`<section class="guide-card"><span class="guide-kicker">${pick('ТВОЯ ОЧЕРЕДЬ','СЕНІҢ КЕЗЕГІҢ')}</span><h2>${pick('Примени то, что разобрал','Түсінгеніңді қолдан')}</h2><p class="prose">${e(u.practice.prompt)}</p>${u.practice.expected?`<details class="hint"><summary>${pick('Посмотреть ожидаемый результат','Күтілетін нәтижені көру')}</summary><pre>${e(u.practice.expected)}</pre></details>`:''}<details class="hint"><summary>${pick('Нужна маленькая подсказка','Кішкене кеңес керек')}</summary><div class="inside prose">${e(u.practice.hint)}</div></details></section><section class="guide-card"><h2>${pick('Напиши решение','Шешімін жаз')}</h2><p class="guide-muted">${pick('Лучше сначала на бумаге, как на рубежном. Здесь можно оставить черновик. Автоматической проверки нет.','Алдымен рубеждік бақылаудағыдай қағазға жазған дұрыс. Мұнда нобайды сақтай аласың. Автоматты тексеру жоқ.')}</p>${u.practice.language==='text'?`<textarea class="answer-area" data-draft="guide-${unit.id}" aria-label="${pick('Твоё решение','Шешімің')}">${e(state.drafts['guide-'+unit.id]||'')}</textarea>`:codeEditor()}<details class="hint guide-solution"><summary>${pick('Открыть решение и разбор','Шешімі мен талдауын ашу')}</summary>${u.practice.language==='text'?`<div class="inside prose">${e(u.practice.solution)}</div>`:`<pre><code>${e(u.practice.solution)}</code></pre>`}<div class="inside prose">${e(u.practice.explanation)}</div></details><button class="btn ${state.guideDone[unit.id]?'selected':''}" data-guide-done="${unit.id}" aria-pressed="${!!state.guideDone[unit.id]}">${pick(state.guideDone[unit.id]?'Разобрал тему · отменить':'Я объяснил тему и проверил решение',state.guideDone[unit.id]?'Тақырып талданды · болдырмау':'Тақырыпты түсіндіріп, шешімді тексердім')}</button><p class="guide-muted">${pick('Отметка — для тебя. Она не означает автоматическую проверку или оценку.','Бұл белгі өзің үшін. Ол автоматты тексеруді немесе бағаны білдірмейді.')}</p></section>`;
    main.innerHTML=top('Мой маршрут')+`<div class="guide guide-reader" data-no-i18n><a class="back" href="#route">${pick('Все шаги подготовки','Дайындықтың барлық қадамы')}</a><div class="guide-unit-meta"><span>${pick('Тема','Тақырып')} ${index+1} / ${list.length}</span><a href="#tickets">${pick('В билетах','Билеттерде')}: ${unit.tickets.join(', ')}</a></div><h1>${e(u.title)}</h1><p class="guide-goal">${e(u.goal)}</p><nav class="guide-stages" aria-label="${pick('Этапы темы','Тақырып кезеңдері')}">${phases().map((p,i)=>`<button type="button" class="${i===stage?'active':''}" data-guide-stage="${i}" data-guide-unit="${unit.id}" ${i===stage?'aria-current="step"':''}><span>${i+1}</span>${p}</button>`).join('')}</nav><div id="guide-stage-content" tabindex="-1">${content}</div><div class="guide-next">${stage>0?stageButton(stage-1,pick('Назад','Артқа'),'btn'):`<a class="btn" href="#route">${pick('К маршруту','Оқу жолына')}</a>`}${stage<3?stageButton(stage+1,pick('Дальше: ','Келесі: ')+phases()[stage+1]):index<list.length-1?link(list[index+1].id,pick('Следующая тема: ','Келесі тақырып: ')+localized(list[index+1]).title,e,'btn primary'):`<a class="btn primary" href="#tickets">${pick('Проверить себя по билетам','Билеттермен өзіңді тексеру')}</a>`}</div><details class="guide-more"><summary>${pick('Нужны ещё материалы по этой теме?','Осы тақырып бойынша қосымша материал керек пе?')}</summary><div class="actions"><a class="btn" href="#learn/${unit.topic}">${pick('Подробный конспект','Толық конспект')}</a><a class="btn" href="#theory/topic/${unit.topic}">${pick('Карточки для повторения','Қайталау карточкалары')}</a>${['weka','neural'].includes(unit.topic)?'':`<a class="btn" href="#tasks/topic/${unit.topic}">${pick('Другие задачи','Басқа есептер')}</a>`}</div></details></div>`;
  }
  function ticketPage(ctx) {
    const {main,e,top,heading,state}=ctx;
    main.innerHTML=top('Билеты с фото')+`<div class="guide" data-no-i18n>`+heading(pick('Вот что спрашивают в билетах','Билеттердегі сұрақтар'),pick('Два теоретических вопроса и одна задача. У каждого пункта есть ссылка на объяснение.','Екі теориялық сұрақ және бір есеп. Әр тармақта түсіндіруге сілтеме бар.'))+`<p class="guide-notice">${pick('Это краткое содержание читаемых частей присланных фото. Ты говорил, что варианты могли убрать: используем их как ориентир по темам и сложности, а не обещание точного билета.','Бұл жіберілген фотолардың оқылатын бөліктерінің қысқаша мазмұны. Нұсқалар алынып тасталуы мүмкін деген едің: оларды нақты билет деп емес, тақырып пен қиындық бағдары ретінде қолданамыз.')}</p><a class="btn primary" href="#route">${pick('Не знаю тему — начать с объяснений','Тақырыпты білмеймін — түсіндіруден бастау')}</a><div class="ticket-grid">${(window.EXAM_TICKETS||[]).map(ticket=>{const t=localized(ticket);return `<article class="guide-card ticket-card" id="ticket-${ticket.id}"><span class="tag green">${pick('Билет','Билет')} ${ticket.id}</span>${t.items.map((item,i)=>`<section><h3>${pick(i<2?`Теория ${i+1}`:'Практика',i<2?`Теория ${i+1}`:'Практика')}</h3><p class="prose">${e(item.text)}</p><div class="actions">${item.units.map(id=>{const unit=units().find(x=>x.id===id);return unit?link(id,localized(unit).title,e,'btn small'):''}).join('')}</div></section>`).join('')}${t.note?`<p class="guide-notice">${e(t.note)}</p>`:''}<details class="guide-more"><summary>${pick('Записать ответы без подсказок','Жауаптарды кеңессіз жазу')}</summary><p class="guide-muted">${pick('Ответь на оба вопроса и напиши код. Для проверки вернись по ссылкам выше. Черновик сохраняется.','Екі сұраққа жауап беріп, кодты жаз. Тексеру үшін жоғарыдағы сілтемелерге орал. Нобай сақталады.')}</p><textarea class="answer-area" data-draft="ticket-${ticket.id}" aria-label="${pick('Ответ на билет','Билет жауабы')} ${ticket.id}">${e(state.drafts['ticket-'+ticket.id]||'')}</textarea></details></article>`}).join('')}</div><section class="guide-card"><h2>${pick('Ещё задача с фото: один нейрон','Фотодағы тағы бір есеп: бір нейрон')}</h2><p>${pick('Номер билета не виден. Даны x = [1, 2], w = [0.5, −0.25], b = 0.1, y = 1. Нужно найти z, sigmoid, ReLU и квадрат ошибки для sigmoid.','Билет нөмірі көрінбейді. x = [1, 2], w = [0.5, −0.25], b = 0.1, y = 1 берілген. z, sigmoid, ReLU және sigmoid үшін квадраттық қатені табу керек.')}</p>${link('neuron',pick('Разобраться с нейроном','Нейронды түсіну'),e)}</section></div>`;
  }
  window.renderExamGuide=ctx=>{
    context=ctx;
    if(ctx.view==='tickets') return ticketPage(ctx);
    const unit=units().find(x=>x.id===ctx.id);
    unit?unitPage(ctx,unit):home(ctx);
  };
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button||!context) return;
    if(button.dataset.guideStage!==undefined){
      const unit=units().find(x=>x.id===button.dataset.guideUnit);if(!unit)return;
      context.state.guidePosition[unit.id]=Number(button.dataset.guideStage);context.persist();unitPage(context,unit);
      document.getElementById('guide-stage-content')?.focus({preventScroll:true});window.scrollTo(0,0);
    }
    if(button.dataset.guideDone){
      const id=button.dataset.guideDone;context.state.guideDone[id]=!context.state.guideDone[id];context.persist();
      const yes=context.state.guideDone[id];button.classList.toggle('selected',yes);button.setAttribute('aria-pressed',String(yes));
      button.textContent=pick(yes?'Разобрал тему · отменить':'Я объяснил тему и проверил решение',yes?'Тақырып талданды · болдырмау':'Тақырыпты түсіндіріп, шешімді тексердім');
      context.updateNav();
    }
  });
})();
