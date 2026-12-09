const {test,expect}=require('@playwright/test');
test('exceptions topic has practice, theory and eight quiz questions',async({page})=>{
  await page.goto('/#tasks/topic/exceptions');await expect(page.locator('.task-card')).toHaveCount(12);
  await page.locator('.task-card a.btn').first().click();await expect(page.locator('details[open]')).toHaveCount(0);
  await page.locator('summary').first().click();await expect(page.locator('details[open]')).toHaveCount(1);
  await page.goto('/#theory/topic/exceptions');await expect(page.locator('.task-card')).toHaveCount(8);
  await page.goto('/#quiz');await page.locator('#quiz-topic').selectOption('exceptions');await page.getByRole('button',{name:'Начать тест'}).click();
  await expect(page.getByText('Вопрос 1 из 8',{exact:true})).toBeVisible();
  for(let i=0;i<8;i++){await page.locator('[data-answer="0"]').click();await page.locator('[data-action="next-question"]').click()}
  await expect(page.locator('.review-item')).toHaveCount(8);
});
test('practice: hidden hints, saved draft, checklists, bookmarks, progress',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/');
  await expect(page.getByRole('heading',{name:'Понять. Написать. Запомнить.'})).toBeVisible();
  await page.getByRole('link',{name:'Начать со строк'}).click();
  await expect(page.locator('details[open]')).toHaveCount(0);
  await page.locator('[data-draft="p01"]').fill('class Main { /* my code */ }');
  await page.locator('summary').first().click();await expect(page.locator('details[open]')).toHaveCount(1);
  await page.getByRole('button',{name:'Добавить в повторение'}).click();
  await page.locator('[data-check="p01:0"]').check();await page.getByRole('button',{name:'Я разобрался'}).click();
  await page.reload();await expect(page.locator('[data-draft="p01"]')).toHaveValue('class Main { /* my code */ }');await expect(page.locator('[data-check="p01:0"]')).toBeChecked();await expect(page.getByRole('button',{name:'Разобрано · отменить'})).toBeVisible();
  await page.locator('nav a[href="#saved"]').click();await expect(page.locator('.task-card')).toHaveCount(1);
  await page.getByRole('button',{name:'Убрать из повторения'}).click();await expect(page.locator('.empty')).toBeVisible();expect(errors).toEqual([]);
});
test('filter tasks and theory, quiz feedback and complete result',async({page})=>{
  await page.goto('/#tasks');await expect(page.locator('.task-card')).toHaveCount(44);
  await page.getByRole('button',{name:'Файлы',exact:true}).click();await expect(page.locator('.task-card')).toHaveCount(12);
  await page.locator('#search').fill('не бывает такого задания');await expect(page.locator('.empty')).toBeVisible();
  await page.goto('/#theory');await expect(page.locator('.task-card')).toHaveCount(40);
  await page.getByRole('button',{name:'Нейросети',exact:true}).click();await expect(page.locator('.task-card')).toHaveCount(5);
  await page.locator('.task-card a.btn').first().click();await expect(page.locator('details[open]')).toHaveCount(0);
  await page.getByText('Показать объяснение',{exact:true}).click();await expect(page.locator('details[open]')).toHaveCount(1);
  await page.goto('/#quiz');await page.getByRole('button',{name:'Начать тест'}).click();
  for(let i=0;i<10;i++){await page.locator('[data-answer="0"]').click();await expect(page.locator('.feedback')).toBeVisible();await page.locator('[data-action="next-question"]').click()}
  await expect(page.getByText('Тест завершён',{exact:true})).toBeVisible();await expect(page.locator('.review-item')).toHaveCount(10);
});
test('exam saves answers, has 2 theories and 1 task, reveals on finish',async({page})=>{
  await page.goto('/#exam');await page.getByRole('button',{name:'Получить билет'}).click();
  await expect(page.locator('[data-exam-answer]')).toHaveCount(2);await expect(page.locator('.editor')).toHaveCount(1);await expect(page.locator('details')).toHaveCount(0);
  await page.locator('[data-exam-answer]').first().fill('Мой ответ');await page.locator('.editor').fill('class Main {}');
  await page.reload();await expect(page.locator('[data-exam-answer]').first()).toHaveValue('Мой ответ');await expect(page.locator('.editor')).toHaveValue('class Main {}');
  await page.getByRole('button',{name:'Завершить и открыть разбор'}).click();await expect(page.getByRole('heading',{name:'Разбор билета'})).toBeVisible();await expect(page.locator('.exam-review')).toHaveCount(2);await expect(page.locator('details.solution')).toHaveCount(1);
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
  for(const id of ids.p){await page.goto('/#tasks/'+id);await expect(page.locator('details.hint')).toHaveCount(4);await expect(page.locator('.editor')).toBeVisible()}
  for(const id of ids.t){await page.goto('/#theory/'+id);await expect(page.locator('.flash-question')).toBeVisible()}
  await page.setViewportSize({width:390,height:844});
  for(const hash of ['home','tasks','tasks/p01','theory/t01','plan','exam']){await page.goto('/#'+hash);const width=await page.evaluate(()=>document.documentElement.scrollWidth);expect(width).toBeLessThanOrEqual(390)}
  await page.goto('/#home');await page.screenshot({path:'test-results/home-mobile.png',fullPage:true});await page.goto('/#tasks/p01');await page.screenshot({path:'test-results/task-mobile.png',fullPage:true});expect(errors).toEqual([]);
});
