const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.join(__dirname,'..','dist');const sandbox={window:{}};vm.createContext(sandbox);
const scripts=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"]+)"/g)].map(x=>x[1]).filter(x=>!['app.js','lesson-view.js'].includes(x));
for(const script of scripts)vm.runInContext(fs.readFileSync(path.join(root,script),'utf8'),sandbox,{filename:script});
const {PRACTICE:p,THEORY:t,QUIZ:q}=sandbox.window;const topics=new Set(['strings','files','exceptions','collections','oop','weka','neural']);
for(const arr of [p,t,q]){assert(Array.isArray(arr)&&arr.length>0);assert.equal(new Set(arr.map(x=>x.id)).size,arr.length);for(const x of arr)assert(topics.has(x.topic),x.id)}
for(const x of p){for(const k of ['id','title','prompt','input','expected','solution','explanation'])assert(typeof x[k]==='string'&&x[k].trim(),`${x.id} ${k}`);assert([1,2,3].includes(x.level));assert(x.minutes>0);for(const k of ['hints','checks'])assert(x[k].length===3&&x[k].every(s=>typeof s==='string'&&s.trim()),`${x.id} ${k}`);assert(x.pitfalls.length);assert(x.solution.includes('public class Main'));}
for(const x of t)for(const k of ['title','question','answer','example','trap','oral','oralAnswer'])assert(typeof x[k]==='string'&&x[k].trim(),`${x.id} ${k}`);
for(const x of q){assert.equal(x.options.length,4);assert.equal(new Set(x.options).size,4,`${x.id}: duplicate options`);assert(Number.isInteger(x.correct)&&x.correct>=0&&x.correct<4);assert(x.question&&x.explanation)}
console.log(JSON.stringify({practice:p.length,theory:t.length,quiz:q.length,topics:Object.fromEntries([...topics].map(k=>[k,{practice:p.filter(x=>x.topic===k).length,theory:t.filter(x=>x.topic===k).length,quiz:q.filter(x=>x.topic===k).length}]))},null,2));
