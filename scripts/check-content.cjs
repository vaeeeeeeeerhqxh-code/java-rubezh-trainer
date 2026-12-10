const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.join(__dirname,'..','dist');const sandbox={window:{}};vm.createContext(sandbox);
const scripts=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"]+)"/g)].map(x=>x[1].split('?')[0]).filter(x=>!['app.js','lesson-view.js','guide-view.js','i18n.js'].includes(x));
for(const script of scripts)vm.runInContext(fs.readFileSync(path.join(root,script),'utf8'),sandbox,{filename:script});
const {PRACTICE:p,THEORY:t,QUIZ:q}=sandbox.window;const topics=new Set(['strings','files','exceptions','collections','oop','weka','neural']);
for(const arr of [p,t,q]){assert(Array.isArray(arr)&&arr.length>0);assert.equal(new Set(arr.map(x=>x.id)).size,arr.length);for(const x of arr)assert(topics.has(x.topic),x.id)}
for(const x of p){for(const k of ['id','title','prompt','input','expected','solution','explanation'])assert(typeof x[k]==='string'&&x[k].trim(),`${x.id} ${k}`);assert([1,2,3].includes(x.level));assert(x.minutes>0);for(const k of ['hints','checks'])assert(x[k].length===3&&x[k].every(s=>typeof s==='string'&&s.trim()),`${x.id} ${k}`);assert(x.pitfalls.length);assert(x.solution.includes('public class Main'));}
for(const x of t)for(const k of ['title','question','answer','example','trap','oral','oralAnswer'])assert(typeof x[k]==='string'&&x[k].trim(),`${x.id} ${k}`);
for(const x of q){assert.equal(x.options.length,4);assert.equal(new Set(x.options).size,4,`${x.id}: duplicate options`);assert(Number.isInteger(x.correct)&&x.correct>=0&&x.correct<4);assert(x.question&&x.explanation)}
const lessons=sandbox.window.LESSONS||[];
assert.equal(lessons.length,7);assert.equal(new Set(lessons.map(x=>x.topic)).size,7);
for(const l of lessons){assert(topics.has(l.topic));assert(l.sections.length>=3);assert(l.trace.steps.length>=4);assert(l.facts.length>=3);assert(l.teachBack.length>=2);assert(l.analogy.story&&l.analogy.limits);for(const id of l.practice)assert(p.some(x=>x.id===id),l.topic+' practice '+id);for(const c of l.connections)assert(topics.has(c.topic));for(const id of l.prerequisites)assert(topics.has(id));}
const kk=sandbox.window.KK;
for(const [items,group,id,fields] of [[p,'practice','id',['title','prompt','hints','explanation','pitfalls','checks']],[t,'theory','id',['title','question','answer','trap','oral','oralAnswer']],[q,'quiz','id',['question','options','explanation']],[lessons,'lessons','topic',['title','subtitle','sections','analogy','facts','trace','teachBack','connections','takeaway']]]){
  assert.equal(Object.keys(kk[group]).length,items.length,'Kazakh '+group+' completeness');
  for(const item of items){const translation=kk[group][item[id]];assert(translation,'Missing Kazakh '+item[id]);for(const field of fields){assert(translation[field],item[id]+' Kazakh '+field);if(Array.isArray(item[field]))assert.equal(translation[field].length,item[field].length,item[id]+' '+field+' length');}
    for(const key of ['id','topic','correct','input','expected','solution','test','level','minutes'])assert(!(key in translation),'Do not replace protected field '+item[id]+' '+key);
    if(group==='quiz')assert.equal(new Set(translation.options).size,4,item.id+' unique Kazakh options');
    if(group==='lessons'){assert.equal(translation.trace.code,item.trace.code);assert.equal(translation.trace.steps.length,item.trace.steps.length);}
  }
}
console.log(JSON.stringify({practice:p.length,theory:t.length,quiz:q.length,lessons:lessons.length,languages:['ru','kk'],topics:Object.fromEntries([...topics].map(k=>[k,{practice:p.filter(x=>x.topic===k).length,theory:t.filter(x=>x.topic===k).length,quiz:q.filter(x=>x.topic===k).length}]))},null,2));
