const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
for(const file of fs.readdirSync(path.join(__dirname,'..','dist')).filter(x=>x.endsWith('.js')))execFileSync(process.execPath,['--check',path.join(__dirname,'..','dist',file)],{stdio:'inherit'});
