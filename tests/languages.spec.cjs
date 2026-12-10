const {test,expect}=require('@playwright/test');
// Keep browser verification independent of the external font service.
test.beforeEach(async({page})=>{await page.route('https://fonts.googleapis.com/**',route=>route.abort());await page.route('https://fonts.gstatic.com/**',route=>route.abort());});

test('Kazakh switch translates content and keeps code, drafts and progress',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/#tasks/p01');
  const original=await page.evaluate(()=>window.PRACTICE.map(x=>({id:x.id,solution:x.solution,input:x.input,expected:x.expected,test:x.test})));
  await page.locator('.editor').fill('class Main { /* мой код / менің кодым */ }');
  await page.locator('[data-check="p01:0"]').check();
  await page.locator('[data-done="p01"]').click();
  await page.locator('main details').first().locator('summary').click();
  await page.getByRole('button',{name:'Қазақша',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','kk');
  await expect(page.locator('h1')).toHaveText(await page.evaluate(()=>window.KK.practice.p01.title));
  await expect(page.locator('main details').first()).toHaveAttribute('open','');
  await expect(page.locator('main details .inside').first()).toHaveText(await page.evaluate(()=>window.KK.practice.p01.hints[0]));
  await expect(page.locator('.editor')).toHaveValue('class Main { /* мой код / менің кодым */ }');
  await expect(page.locator('[data-check="p01:0"]')).toBeChecked();
  await expect(page.locator('[data-done="p01"]')).toHaveAttribute('aria-pressed','true');
  expect(await page.evaluate(()=>window.PRACTICE.map(x=>({id:x.id,solution:x.solution,input:x.input,expected:x.expected,test:x.test})))).toEqual(original);
  await page.reload();await expect(page.locator('html')).toHaveAttribute('lang','kk');
  await expect(page.locator('.editor')).toHaveValue('class Main { /* мой код / менің кодым */ }');
  await page.getByRole('button',{name:'Русский',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','ru');
  await expect(page.locator('[data-done="p01"]')).toHaveText('Разобрано · отменить');
  expect(errors).toEqual([]);
});

test('active quiz keeps option order, answer and result across languages',async({page})=>{
  await page.goto('/#quiz');await page.locator('[data-action="start-quiz"]').click();
  const question=await page.locator('.quiz-wrap h2').innerText();
  const data=await page.evaluate(text=>window.QUIZ.find(x=>x.question===text),question);
  const options=await page.locator('.quiz-option>span:last-child').allTextContents();
  const order=options.map(s=>data.options.indexOf(s));
  const correct=order.indexOf(data.correct);
  await page.locator(`[data-answer="${correct}"]`).click();
  const before=await page.evaluate(()=>JSON.parse(localStorage.getItem('java-rubezh-v1')));
  await page.getByRole('button',{name:'Қазақша',exact:true}).click();
  const translation=await page.evaluate(id=>window.KK.quiz[id],data.id);
  await expect(page.locator('.quiz-wrap h2')).toHaveText(translation.question);
  expect(await page.locator('.quiz-option>span:last-child').allTextContents()).toEqual(order.map(i=>translation.options[i]));
  await expect(page.locator(`[data-answer="${correct}"]`)).toHaveClass(/correct/);
  await expect(page.locator('.feedback')).toContainText('Дұрыс.');
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('java-rubezh-v1')))).toEqual(before);
  await page.getByRole('button',{name:'Русский',exact:true}).click();
  await expect(page.locator('.quiz-wrap h2')).toHaveText(question);
  expect(await page.locator('.quiz-option>span:last-child').allTextContents()).toEqual(options);
  await page.locator('[data-action="next-question"]').click();
  await expect(page.getByText('Вопрос 2 из 10',{exact:true})).toBeVisible();
});

test('Kazakh lessons, theory and mobile routes render, including translated trace',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/#learn/strings');
  await page.locator('[data-trace="1"]').click();
  await page.getByRole('button',{name:'Қазақша',exact:true}).click();
  await expect(page.locator('#lesson-trace')).toContainText('Қадам 2 /');
  for(const topic of ['strings','files','exceptions','collections','oop','weka','neural']){
    await page.goto('/#learn/'+topic);
    await page.locator('[data-trace="0"]').click();
    await expect(page.locator('h1')).toHaveText(await page.evaluate(t=>window.KK.lessons[t].title,topic));
    await expect(page.locator('.lesson-section .prose').first()).toHaveText(await page.evaluate(t=>window.KK.lessons[t].sections[0].body,topic));
    await page.locator('[data-trace="1"]').click();
    await expect(page.locator('#lesson-trace .trace-state p')).toHaveText(await page.evaluate(t=>window.KK.lessons[t].trace.steps[1].state,topic));
  }
  await page.goto('/#theory/t01');await page.locator('main details.solution summary').click();
  await expect(page.locator('main details.solution .explain').first()).toHaveText(await page.evaluate(()=>window.KK.theory.t01.answer));
  await page.setViewportSize({width:390,height:844});
  for(const route of ['home','learn','learn/exceptions','tasks','tasks/p80','theory','theory/t64','plan','quiz','exam','readiness']){
    await page.goto('/#'+route);await expect(page.getByRole('button',{name:'Қазақша',exact:true})).toHaveAttribute('aria-pressed','true');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth),route).toBeLessThanOrEqual(390);
  }
  await page.screenshot({path:'test-results/kazakh-mobile.png',fullPage:true});expect(errors).toEqual([]);
});

test('active exam and quiz setup survive a language change',async({page})=>{
  await page.goto('/#quiz');await page.locator('#quiz-topic').selectOption('neural');await page.locator('#quiz-mode').selectOption('control');await page.locator('#quiz-count').selectOption('all');
  await page.getByRole('button',{name:'Қазақша',exact:true}).click();
  await expect(page.locator('#quiz-topic')).toHaveValue('neural');await expect(page.locator('#quiz-mode')).toHaveValue('control');await expect(page.locator('#quiz-count')).toHaveValue('all');
  await page.goto('/#exam');await page.locator('[data-action="start-exam"]').click();
  await page.locator('[data-exam-answer]').first().fill('Менің жауабым');await page.locator('.editor').fill('class Main {}');
  const before=await page.evaluate(()=>JSON.parse(localStorage.getItem('java-rubezh-v1')).exam);
  await page.getByRole('button',{name:'Русский',exact:true}).click();
  await expect(page.locator('[data-exam-answer]').first()).toHaveValue('Менің жауабым');await expect(page.locator('.editor')).toHaveValue('class Main {}');
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('java-rubezh-v1')).exam)).toEqual(before);
  await expect(page.locator('main details')).toHaveCount(0);
});
