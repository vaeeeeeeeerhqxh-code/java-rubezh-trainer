const {test,expect}=require('@playwright/test');
// Keep browser verification independent of the external font service.
test.beforeEach(async({page})=>{await page.route('https://fonts.googleapis.com/**',route=>route.abort());await page.route('https://fonts.gstatic.com/**',route=>route.abort());});
test('connected lessons teach facts concepts and skills with traces',async({page})=>{
  await page.goto('/#learn');await expect(page.locator('.learning-method section')).toHaveCount(3);await expect(page.locator('.lesson-route')).toHaveCount(7);
  for(const topic of ['strings','files','exceptions','collections','oop','weka','neural']){
    await page.goto('/#learn/'+topic);await expect(page.locator('.lesson-section h2').first()).toBeVisible();await expect(page.locator('#lesson-trace')).toContainText('Шаг 1 из');
    await page.getByRole('button',{name:'Следующий шаг',exact:true}).click();await expect(page.locator('#lesson-trace')).toContainText('Шаг 2 из');
    await expect(page.locator('.lesson-body details[open]')).toHaveCount(0);
  }
  await page.getByRole('button',{name:'Разобрал тему и объяснил её'}).click();await page.reload();await expect(page.getByRole('button',{name:'Разобрал тему · отменить'})).toBeVisible();
  await page.getByRole('link',{name:'Проверить знания',exact:true}).click();await expect(page.locator('#quiz-topic')).toHaveValue('neural');
  await page.setViewportSize({width:390,height:844});await page.goto('/#learn/exceptions');expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);await page.screenshot({path:'test-results/lesson-mobile.png',fullPage:true});
});
test('control mode hides feedback and wrong answers can be retried',async({page})=>{
  await page.goto('/#quiz');await page.locator('#quiz-topic').selectOption('strings');await page.locator('#quiz-mode').selectOption('control');await page.getByRole('button',{name:'Начать тест'}).click();
  await page.locator('[data-answer="0"]').click();await expect(page.locator('.feedback')).toHaveCount(0);await expect(page.locator('.quiz-option.correct')).toHaveCount(0);
  const original=await page.evaluate(()=>window.QUIZ.find(x=>x.topic==='strings'&&x.foundation));
  await page.evaluate(id=>{const s=JSON.parse(localStorage.getItem('java-rubezh-v1'));s.wrong={[id]:true};localStorage.setItem('java-rubezh-v1',JSON.stringify(s))},original.id);
  await page.reload();await page.locator('#quiz-mode').selectOption('mistakes');await page.getByRole('button',{name:'Начать тест'}).click();
  await expect(page.getByText('Вопрос 1 из 1',{exact:true})).toBeVisible();
  await page.locator('.quiz-option').filter({has:page.getByText(original.options[original.correct],{exact:true})}).click();await expect(page.locator('.feedback')).toContainText('Верно.');await page.locator('[data-action="next-question"]').click();
  expect(await page.evaluate(id=>JSON.parse(localStorage.getItem('java-rubezh-v1')).wrong[id],original.id)).toBe(false);
});
test('readiness records independent practice and supports old backup',async({page})=>{
  await page.goto('/#tasks/p01');await page.getByRole('button',{name:'Решил без подсказок',exact:true}).click();await page.reload();await expect(page.getByRole('button',{name:'Решено самостоятельно · отменить'})).toBeVisible();
  await page.goto('/#readiness');await expect(page.getByText('Решено самостоятельно: 1 /',{exact:false})).toBeVisible();
  await page.goto('/#plan');const old={done:{p01:true},saved:{},drafts:{},checks:{},plan:{},quizHistory:[]};
  await page.locator('#import-file').setInputFiles({name:'java-progress.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'java-rubezh-v1',state:old}))});await page.goto('/#readiness');await expect(page.getByRole('heading',{name:'Проверяй навыки, а не число прочитанных страниц'})).toBeVisible();
});
test('exceptions topic has practice, theory and quiz questions',async({page})=>{
  await page.goto('/#tasks/topic/exceptions');await expect(page.locator('.task-card')).toHaveCount(await page.evaluate(()=>window.PRACTICE.filter(x=>x.topic==='exceptions').length));
  await page.locator('.task-card a.btn').first().click();await expect(page.locator('main details[open]')).toHaveCount(0);
  await page.locator('main summary').first().click();await expect(page.locator('main details[open]')).toHaveCount(1);
  await page.goto('/#theory/topic/exceptions');await expect(page.locator('.task-card')).toHaveCount(await page.evaluate(()=>window.THEORY.filter(x=>x.topic==='exceptions'&&x.foundation).length));
  await page.goto('/#quiz');await page.locator('#quiz-topic').selectOption('exceptions');await page.getByRole('button',{name:'Начать тест'}).click();
  const amount=await page.evaluate(()=>Math.min(10,window.QUIZ.filter(x=>x.topic==='exceptions'&&x.foundation).length));await expect(page.getByText('Вопрос 1 из '+amount,{exact:true})).toBeVisible();
  for(let i=0;i<amount;i++){await page.locator('[data-answer="0"]').click();await page.locator('[data-action="next-question"]').click()}
  await expect(page.locator('.review-item')).toHaveCount(amount);
});
test('practice: hidden hints, saved draft, checklists, bookmarks, progress',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/');
  await expect(page.getByRole('heading',{name:'Теперь понятно, с чего начать.'})).toBeVisible();
  await page.goto('/#tasks/p01');
  await expect(page.locator('main details[open]')).toHaveCount(0);
  await page.locator('[data-draft="p01"]').fill('class Main { /* my code */ }');
  await page.locator('main summary').first().click();await expect(page.locator('main details[open]')).toHaveCount(1);
  await page.getByRole('button',{name:'Добавить в повторение'}).click();
  await page.locator('[data-check="p01:0"]').check();await page.getByRole('button',{name:'Я разобрался'}).click();
  await page.reload();await expect(page.locator('[data-draft="p01"]')).toHaveValue('class Main { /* my code */ }');await expect(page.locator('[data-check="p01:0"]')).toBeChecked();await expect(page.getByRole('button',{name:'Разобрано · отменить'})).toBeVisible();
  await page.locator('nav a[href="#saved"]').click();await expect(page.locator('.task-card')).toHaveCount(1);
  await page.getByRole('button',{name:'Убрать из повторения'}).click();await expect(page.locator('.empty')).toBeVisible();expect(errors).toEqual([]);
});
test('filter tasks and theory, quiz feedback and complete result',async({page})=>{
  await page.goto('/#tasks');await expect(page.locator('.task-card')).toHaveCount(await page.evaluate(()=>window.PRACTICE.length));
  await page.getByRole('button',{name:'Файлы',exact:true}).click();await expect(page.locator('.task-card')).toHaveCount(await page.evaluate(()=>window.PRACTICE.filter(x=>x.topic==='files').length));
  await page.locator('#search').fill('не бывает такого задания');await expect(page.locator('.empty')).toBeVisible();
  await page.goto('/#theory');await expect(page.locator('.task-card')).toHaveCount(await page.evaluate(()=>window.THEORY.filter(x=>x.foundation).length));
  await page.getByRole('button',{name:'Нейросети',exact:true}).click();await expect(page.locator('.task-card')).toHaveCount(await page.evaluate(()=>window.THEORY.filter(x=>x.topic==='neural'&&x.foundation).length));
  await page.locator('.task-card a.btn').first().click();await expect(page.locator('main details[open]')).toHaveCount(0);
  await page.getByText('Показать объяснение',{exact:true}).click();await expect(page.locator('main details[open]')).toHaveCount(1);
  await page.goto('/#quiz');await page.getByRole('button',{name:'Начать тест'}).click();
  for(let i=0;i<10;i++){await page.locator('[data-answer="0"]').click();await expect(page.locator('.feedback')).toBeVisible();await page.locator('[data-action="next-question"]').click()}
  await expect(page.getByText('Тест завершён',{exact:true})).toBeVisible();await expect(page.locator('.review-item')).toHaveCount(10);
});
test('exam saves answers, has 2 theories and 1 task, reveals on finish',async({page})=>{
  await page.goto('/#exam');await page.getByRole('button',{name:'Получить билет'}).click();
  await expect(page.locator('[data-exam-answer]')).toHaveCount(2);await expect(page.locator('.editor')).toHaveCount(1);await expect(page.locator('main details')).toHaveCount(0);
  await page.locator('[data-exam-answer]').first().fill('Мой ответ');await page.locator('.editor').fill('class Main {}');
  await page.reload();await expect(page.locator('[data-exam-answer]').first()).toHaveValue('Мой ответ');await expect(page.locator('.editor')).toHaveValue('class Main {}');
  await page.getByRole('button',{name:'Завершить и открыть разбор'}).click();await expect(page.getByRole('heading',{name:'Разбор билета'})).toBeVisible();await expect(page.locator('.exam-review')).toHaveCount(2);await expect(page.locator('main details.solution')).toHaveCount(1);
  await page.goto('/#readiness');await page.locator('[data-exam-check]').first().check();await expect(page.locator('.stat').nth(3).locator('strong')).toHaveText('1');
});
test('exam timeout and progress round trip',async({page})=>{
  await page.goto('/#exam');await page.getByRole('button',{name:'Получить билет'}).click();
  await page.evaluate(()=>{const key='java-rubezh-v1';const s=JSON.parse(localStorage.getItem(key));s.exam.deadline=Date.now()-1000;localStorage.setItem(key,JSON.stringify(s))});await page.reload();
  await expect(page.getByRole('heading',{name:'Разбор билета'})).toBeVisible();
  await page.goto('/#plan');await page.locator('[data-plan="0:0"]').check();
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('java-rubezh-v1')));await page.locator('[data-plan="0:0"]').uncheck();
  await page.locator('#import-file').setInputFiles({name:'java-progress.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'java-rubezh-v1',state:saved}))});await expect(page.locator('[data-plan="0:0"]')).toBeChecked();
});
test('desktop and mobile layouts fit and all detail pages render',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:1440,height:1000});await page.goto('/');await page.screenshot({path:'test-results/home-desktop.png',fullPage:true});
  const ids=await page.evaluate(()=>({p:window.PRACTICE.map(x=>x.id),t:window.THEORY.map(x=>x.id)}));
  for(const id of ids.p){await page.goto('/#tasks/'+id);await expect(page.locator('main details.hint')).toHaveCount(4);await expect(page.locator('.editor')).toBeVisible()}
  for(const id of ids.t){await page.goto('/#theory/'+id);await expect(page.locator('.flash-question')).toBeVisible()}
  await page.setViewportSize({width:390,height:844});
  for(const hash of ['home','tasks','tasks/p01','theory/t01','plan','exam','readiness']){await page.goto('/#'+hash);const width=await page.evaluate(()=>document.documentElement.scrollWidth);expect(width).toBeLessThanOrEqual(390)}
  await page.goto('/#home');await page.screenshot({path:'test-results/home-mobile.png',fullPage:true});await page.goto('/#tasks/p01');await page.screenshot({path:'test-results/task-mobile.png',fullPage:true});expect(errors).toEqual([]);
});
