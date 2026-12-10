const {test,expect}=require('@playwright/test');
test.beforeEach(async({page})=>{
  await page.route('https://fonts.googleapis.com/**',route=>route.abort());
  await page.route('https://fonts.gstatic.com/**',route=>route.abort());
});

test('one clear starting point leads through explanation, recall and practice',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('#nav > a')).toHaveCount(4);
  await expect(page.locator('.guide-row')).toHaveCount(14);
  await page.getByRole('link',{name:'Начать подготовку',exact:true}).click();
  await expect(page).toHaveURL(/#route\/strings$/);
  await expect(page.locator('.guide-terms')).toBeVisible();
  await expect(page.locator('.editor')).toHaveCount(0);
  await page.locator('.guide-next [data-guide-stage="1"]').click();
  await expect(page.locator('[aria-current="step"]')).toContainText('Разбор на примере');
  await expect(page.locator('#guide-stage-content .guide-card')).not.toHaveCount(0);
  await page.locator('.guide-next [data-guide-stage="2"]').click();
  await expect(page.locator('main details[open]')).toHaveCount(0);
  await page.locator('#guide-answer').fill('Строка неизменяема, ссылка может измениться');
  await page.locator('.guide-next [data-guide-stage="3"]').click();
  await expect(page.locator('.guide-solution')).not.toHaveAttribute('open','');
  await page.locator('.editor').fill('class Main { /* мой черновик */ }');
  await page.locator('.guide-solution summary').click();
  await page.getByRole('button',{name:'Қазақша',exact:true}).click();
  await expect(page.locator('.editor')).toHaveValue('class Main { /* мой черновик */ }');
  await expect(page.locator('.guide-solution')).toHaveAttribute('open','');
  await expect(page.locator('[aria-current="step"]')).toContainText('Есепті шығар');
  await page.locator('[data-guide-done]').click();
  await page.reload();
  await expect(page.locator('[data-guide-done]')).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('.editor')).toHaveValue('class Main { /* мой черновик */ }');
  await page.locator('.guide-stages [data-guide-stage="2"]').click();
  await expect(page.locator('#guide-answer')).toHaveValue('Строка неизменяема, ссылка может измениться');
  await page.goto('/#route');await expect(page.locator('.guide-row.is-done')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('route resumes the last unfinished topic and ticket references resolve',async({page})=>{
  await page.goto('/#route/exceptions');
  await page.locator('.guide-next [data-guide-stage="1"]').click();
  await page.goto('/');
  await page.getByRole('link',{name:'Продолжить подготовку',exact:true}).click();
  await expect(page).toHaveURL(/#route\/exceptions$/);
  await expect(page.locator('[aria-current="step"]')).toContainText('Разбор на примере');
  await page.goto('/#tickets');
  await expect(page.locator('.ticket-card')).toHaveCount(10);
  await expect(page.locator('#ticket-36')).toContainText('на фото закрыто');
  const invalid=await page.evaluate(()=>Array.from(document.querySelectorAll('.ticket-card a')).filter(a=>!window.EXAM_GUIDE.some(x=>a.hash==='#route/'+x.id)).map(a=>a.hash));
  expect(invalid).toEqual([]);
  await page.locator('#ticket-35 summary').click();
  await page.locator('[data-draft="ticket-35"]').fill('Мой ответ на билет');
  await page.reload();await page.locator('#ticket-35 summary').click();
  await expect(page.locator('[data-draft="ticket-35"]')).toHaveValue('Мой ответ на билет');
  await page.getByRole('button',{name:'Қазақша',exact:true}).click();
  await expect(page.locator('[data-draft="ticket-35"]')).toHaveValue('Мой ответ на билет');
  await expect(page.locator('h1')).toHaveText('Билеттердегі сұрақтар');
});

test('all guided topics work in both languages on a phone without leaking solutions',async({page})=>{
  test.setTimeout(90000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setViewportSize({width:390,height:844});await page.goto('/#route');
  const ids=await page.evaluate(()=>window.EXAM_GUIDE.map(x=>x.id));
  for(const language of ['ru','kk']){
    await page.getByRole('button',{name:language==='ru'?'Русский':'Қазақша',exact:true}).click();
    for(const id of ids){
      await page.goto('/#route/'+id);
      await expect(page.locator('h1')).toHaveText(await page.evaluate(({id,language})=>window.EXAM_GUIDE.find(x=>x.id===id)[language].title,{id,language}));
      for(let stage=0;stage<4;stage++){
        await page.locator('.guide-stages [data-guide-stage="'+stage+'"]').click();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth),language+' '+id+' stage '+stage).toBeLessThanOrEqual(390);
        if(stage===3) await expect(page.locator('.guide-solution')).not.toHaveAttribute('open','');
      }
    }
    await page.goto('/#tickets');expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  }
  expect(errors).toEqual([]);
});
