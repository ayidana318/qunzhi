'use strict';
const fs=require('node:fs'),path=require('node:path');
const src=f=>fs.readFileSync(path.join(__dirname,'dist',f),'utf8');
const body=src('index.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+src('style.css')+'</style>').replace(/<script src="([a-z]+\.js)"><\/script>/g,(_,p)=>'<script>'+src(p)+'</script>');
if(body.includes('�')||body.match(/<\/script>/g)?.length!==2||body.includes('<script src='))throw Error('构建失败，请检查页面文件');
const out=path.resolve(process.argv[2]||'群智管家-直接体验.html');fs.writeFileSync(out,body);console.log(out);
