const fs=require('fs'),path=require('path'),os=require('os'),vm=require('vm'),assert=require('assert'),{execFileSync}=require('child_process');
const sandbox={window:{}};vm.createContext(sandbox);const dist=path.join(__dirname,'..','dist');
for(const match of fs.readFileSync(path.join(dist,'index.html'),'utf8').matchAll(/<script src="([^"]+)"/g)){match[1]=match[1].split('?')[0];if(!['app.js','lesson-view.js','guide-view.js','i18n.js'].includes(match[1]))vm.runInContext(fs.readFileSync(path.join(dist,match[1]),'utf8'),sandbox)}
const tasks=sandbox.window.PRACTICE.filter(x=>x.test);assert(tasks.length>0,'No Java test cases');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'java-trainer-check-'));
const bin=name=>process.env.JAVA_HOME?path.join(process.env.JAVA_HOME,'bin',name+(process.platform==='win32'?'.exe':'')):name;
const normalize=s=>String(s).replace(/\r\n/g,'\n').trimEnd();
try {
  for(const t of tasks){
    const dir=path.join(temp,t.id);fs.mkdirSync(dir);
    fs.writeFileSync(path.join(dir,'Main.java'),t.solution,'utf8');
    for(const [name,body] of Object.entries(t.test.files||{})){const p=path.resolve(dir,name);assert(p.startsWith(dir+path.sep),'Test filename outside folder');fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,body,'utf8')}
    execFileSync(bin('javac'),['-encoding','UTF-8','--release','17','Main.java'],{cwd:dir,timeout:20000,stdio:['pipe','pipe','pipe']});
    const output=execFileSync(bin('java'),['-Dfile.encoding=UTF-8','-Dstdout.encoding=UTF-8','-Dstderr.encoding=UTF-8','Main'],{cwd:dir,input:t.test.stdin||'',encoding:'utf8',timeout:10000});
    assert.equal(normalize(output),normalize(t.test.stdout),t.id+' stdout');
    for(const [name,body] of Object.entries(t.test.outputFiles||{}))assert.equal(normalize(fs.readFileSync(path.join(dir,name),'utf8')),normalize(body),t.id+' '+name);
    console.log('PASS '+t.id+' '+t.title);
  }
  console.log('Verified '+tasks.length+' Java solutions with real compilation and execution.');
}finally{const resolved=path.resolve(temp);if(resolved.startsWith(path.resolve(os.tmpdir())+path.sep)&&path.basename(resolved).startsWith('java-trainer-check-'))fs.rmSync(resolved,{recursive:true,force:true});}
