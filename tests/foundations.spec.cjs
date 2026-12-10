const {test,expect}=require('@playwright/test');
test.beforeEach(async({page})=>{await page.route('https://fonts.googleapis.com/**',route=>route.abort());await page.route('https://fonts.gstatic.com/**',route=>route.abort());});

test('theory starts with definitions and keeps advanced cards separate',async({page})=>{
  await page.goto('/#theory');
  await expect(page.locator('[data-theory-mode="basic"]')).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('.task-card')).toHaveCount(28);
  await expect(page.locator('.theory-intro')).toContainText('что это, зачем нужно и как работает');
  await page.locator('[data-theory-mode="advanced"]').click();await expect(page.locator('.task-card')).toHaveCount(64);
  await page.getByRole('button',{name:'Қазақша',exact:true}).click();
  await expect(page.locator('[data-theory-mode="advanced"]')).toHaveText('Тереңірек');await expect(page.locator('.task-card')).toHaveCount(64);
  await page.locator('[data-theory-mode="basic"]').click();await page.locator('[data-topic="weka"]').click();
  await expect(page.locator('.task-card')).toHaveCount(6);
  const evaluation=await page.evaluate(()=>window.THEORY.find(x=>x.foundation&&x.title.includes('Evaluation')));
  await page.locator(`.task-card h3 a[href="#theory/${evaluation.id}"]`).click();
  await expect(page.locator('.flash-question')).toHaveText(evaluation.question);
  await expect(page.locator('main details[open]')).toHaveCount(0);
  await page.locator('main details.solution summary').click();await expect(page.locator('main details.solution')).toContainText(evaluation.answer);
  // A prose example must wrap on a phone, rather than use a scrolling code block.
  await expect(page.locator('main details.solution pre')).toHaveCount(0);
  await page.setViewportSize({width:390,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.screenshot({path:'test-results/evaluation-kazakh-mobile.png',fullPage:true});
});

test('quiz defaults to concepts, can still practice advanced questions',async({page})=>{
  await page.goto('/#quiz');await expect(page.locator('#quiz-scope')).toHaveValue('basic');
  await page.locator('#quiz-topic').selectOption('weka');await page.locator('[data-action="start-quiz"]').click();
  await expect(page.getByText('Вопрос 1 из 6',{exact:true})).toBeVisible();
  for(let i=0;i<6;i++){
    const text=await page.locator('.quiz-wrap h2').innerText();expect(await page.evaluate(text=>window.QUIZ.find(x=>x.question===text).foundation,text)).toBe(true);
    await page.locator('[data-answer="0"]').click();await page.locator('[data-action="next-question"]').click();
  }
  await expect(page.locator('.review-item')).toHaveCount(6);
  await page.locator('[data-action="reset-quiz"]').click();await page.locator('#quiz-scope').selectOption('advanced');
  await page.locator('[data-action="start-quiz"]').click();const text=await page.locator('.quiz-wrap h2').innerText();
  expect(await page.evaluate(text=>!!window.QUIZ.find(x=>x.question===text).foundation,text)).toBe(false);
});

test('exam uses basic oral questions and preserves the two plus one format',async({page})=>{
  await page.goto('/#exam');await page.locator('[data-action="start-exam"]').click();
  await expect(page.locator('[data-exam-answer]')).toHaveCount(2);await expect(page.locator('.editor')).toHaveCount(1);
  const chosen=await page.evaluate(()=>{const e=JSON.parse(localStorage.getItem('java-rubezh-v1')).exam;return e.theory.map(id=>window.THEORY.find(x=>x.id===id));});
  expect(chosen.every(x=>x.foundation)).toBe(true);expect(chosen[0].topic).not.toBe(chosen[1].topic);
});

test('next theory card stays in the selected depth',async({page})=>{
  await page.goto('/#theory/t92');await page.getByRole('link',{name:'Следующая карточка',exact:true}).click();await expect(page).toHaveURL(/#theory\/t65$/);
  await page.goto('/#theory/t64');await page.getByRole('link',{name:'Следующая карточка',exact:true}).click();await expect(page).toHaveURL(/#theory\/t01$/);
  await page.getByRole('link',{name:'Вся теория',exact:true}).click();await expect(page.locator('[data-theory-mode="advanced"]')).toHaveAttribute('aria-pressed','true');
});
