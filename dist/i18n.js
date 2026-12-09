(() => {
  'use strict';
  const clone = value => JSON.parse(JSON.stringify(value));
  const groups = [['PRACTICE','practice','id'],['THEORY','theory','id'],['QUIZ','quiz','id'],['LESSONS','lessons','topic']];
  const russian = Object.fromEntries(groups.map(([name]) => [name,clone(window[name])]));
  const dictionary = window.KK.ui;
  const key = 'java-rubezh-language';
  let language = 'ru';
  try { if (localStorage.getItem(key) === 'kk') language = 'kk'; } catch { /* In-memory switching still works. */ }

  function translate(value) {
    const text = String(value);
    if (language === 'ru') return text;
    if (dictionary[text]) return dictionary[text];
    const rules = [
      [/^Твой учебный маршрут \/ (.+)$/,(_,x)=>'Оқу жолың / '+x.split(' / ').map(translate).join(' / ')],
      [/^(\d+) из (\d+) (заданий )?разобрано$/,(_,a,b)=>`${b} тапсырманың ${a}-і талданды`],
      [/^(\d+) задач · (\d+) тем$/,(_,a,b)=>`${a} есеп · ${b} тақырып`],
      [/^(\d+) тем$/,(_,n)=>`${n} тақырып`],
      [/^Найдено: (\d+)$/,(_,n)=>`Табылды: ${n}`],
      [/^(Вопрос|Шаг) (\d+) из (\d+)$/,(_,kind,a,b)=>`${kind==='Вопрос'?'Сұрақ':'Қадам'} ${a} / ${b}`],
      [/^День (\d+)$/,(_,n)=>`${n}-күн`],
      [/^(\d+) вопросов$/,(_,n)=>`${n} сұрақ`],
      [/^Мои ошибки \((\d+)\)$/,(_,n)=>`Менің қателерім (${n})`],
      [/^Теория (\d+)$/,(_,n)=>`Теория ${n}`],
      [/^Ответ на вопрос (\d+)$/,(_,n)=>`${n}-сұраққа жауап`],
      [/^Дальше: (.+)$/,(_,x)=>'Келесі: '+translate(x)],
      [/^Карточки: (.+)$/,(_,n)=>'Карточкалар: '+n],
      [/^Решено самостоятельно: (.+)$/,(_,n)=>'Өз бетіңше шешілгені: '+n],
      [/^Проверено вопросов: (.+)$/,(_,n)=>'Тексерілген сұрақтар: '+n],
      [/^Последний ответ верный: (.+)$/,(_,n)=>'Соңғы жауабы дұрыс: '+n],
      [/^Разбор темы: (.+)$/,(_,x)=>'Тақырыпты талдау: '+(x==='пройден'?'аяқталды':'әлі белгіленбеген')],
      [/^Твой ответ: ([\s\S]+)$/,(_,x)=>'Сенің жауабың: '+x],
      [/^Верный ответ: ([\s\S]+)$/,(_,x)=>'Дұрыс жауап: '+x],
      [/^Последний результат: (\d+) из (\d+)$/,(_,a,b)=>`Соңғы нәтиже: ${a} / ${b}`],
      [/^В банке (\d+) вопросов\. Сначала предлагаем ещё не пройденные\. Варианты ответов перемешиваются\.$/,(_,n)=>`Жинақта ${n} сұрақ бар. Алдымен әлі орындалмағандары ұсынылады. Жауап нұсқалары араластырылады.`],
      [/^(\d+) вопросов стоит повторить\. Верный ответ в повторной попытке уберёт вопрос из списка ошибок\.$/,(_,n)=>`${n} сұрақты қайталау керек. Келесі жолы дұрыс жауап берсең, сұрақ қателер тізімінен алынады.`],
      [/^Вывод\s+Astana$/,()=> 'Нәтиже · Astana'],
      [/^(примерно )?(\d+) мин$/,(_,approx,n)=>(approx?'шамамен ':'')+n+' мин']
    ];
    for (const [pattern,replacement] of rules) if (pattern.test(text)) return text.replace(pattern,replacement);
    if (text.includes(' · ')) return text.split(' · ').map(translate).join(' · ');
    return text;
  }

  function applyContent() {
    for (const [name,group,id] of groups) {
      for (const item of window[name]) {
        const original = russian[name].find(x => x[id] === item[id]);
        Object.assign(item,clone(original),language==='kk'?clone(window.KK[group][item[id]]):{});
      }
    }
    document.documentElement.lang = language;
    document.title = translate('Java — готов к рубежному');
    document.querySelector('meta[name="description"]').content = translate('Практика Java: строки, файлы, теория, скрытые подсказки и пробные билеты.');
  }

  // Only interface text is translated here. Course content uses explicit overlays;
  // code, sample output and anything the learner typed never pass through this map.
  const originals = new WeakMap(), attributes = new WeakMap();
  const skip = 'pre,code,textarea,script,style,[data-no-i18n]';
  const options = {childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder','title']};
  const observer = new MutationObserver(localize);
  function localize() {
    observer.disconnect();
    const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let node;
    while ((node=walker.nextNode())) {
      if (!node.parentElement || node.parentElement.closest(skip)) continue;
      const old = originals.get(node);
      const original = old && node.nodeValue===old.last ? old.original : node.nodeValue;
      const trimmed = original.trim();
      if (!trimmed) continue;
      const result = original.replace(trimmed,translate(trimmed));
      if (result!==node.nodeValue) node.nodeValue=result;
      originals.set(node,{original,last:result});
    }
    for (const element of document.querySelectorAll('[aria-label],[placeholder],[title]')) {
      if (element.closest('[data-no-i18n]')) continue;
      const saved = attributes.get(element)||{};
      for (const name of ['aria-label','placeholder','title']) {
        if (!element.hasAttribute(name)) continue;
        const value = element.getAttribute(name), old = saved[name];
        const original = old && value===old.last ? old.original : value;
        const result = translate(original);
        if (result!==value) element.setAttribute(name,result);
        saved[name]={original,last:result};
      }
      attributes.set(element,saved);
    }
    observer.observe(document.body,options);
  }

  function setLanguage(next) {
    if (!['ru','kk'].includes(next) || next===language) return;
    language=next;
    try { localStorage.setItem(key,language); } catch { /* Keep the current session usable. */ }
    applyContent();
    window.dispatchEvent(new Event('languagechange'));
    localize();
  }
  window.I18N={get language(){return language;},t:translate,setLanguage,localize};
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-language]');
    if (button) setLanguage(button.dataset.language);
  });
  applyContent();
  localize();
})();
