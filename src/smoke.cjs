'use strict';
const assert=require('node:assert/strict');
const {makeApp}=require('./server.cjs');
const logic=require('./dist/core.js');
const {once}=require('node:events');
(async function(){
 const a=makeApp({dbFile:':memory:',env:{}});
 try{
 a.server.listen(0,'127.0.0.1');await once(a.server,'listening');
 const base='http://127.0.0.1:'+a.server.address().port;
 for(const f of ['/','/app.js','/core.js','/style.css']){const r=await fetch(base+f);assert.equal(r.status,200);assert.ok((await r.text()).length>300)}
 const request=async (key,body={},status=200)=>{
 const r=await fetch(base+'/api/camp',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(body)});
 assert.equal(r.status,status);return r.json()};
 const x=(await request(a.admin,{op:'invite',id:1})).key;
 const y=(await request(a.admin,{op:'invite',id:2})).key;
 await request(y,{op:'invite',id:1},403);
 await request(a.admin,{op:'send',id:1,text:'试着从小事写起。'});
 await request(x,{op:'ask',text:'作业交到哪里？'});
 const p=(await request(x)).state;
 assert.equal(p.members.length,1);assert.match(p.members[0].msgs.at(-1).answer,/确认提交/);
 assert.equal(JSON.stringify((await request(y)).state).includes('试着从小事写起'),false);
 await Promise.all([request(x,{op:'done',text:'示例甲'}),request(y,{op:'done',text:'示例乙'})]);
 const q=(await request(a.admin)).state;
 assert.equal(logic.stats(q).done,10);assert.equal(q.members[0].work,'示例甲');assert.equal(q.members[1].work,'示例乙');
 console.log('HTTP 校验通过。两个独立的学员入口、问答、消息、并发提交和运营台统计均符合预期。');
 } finally{a.server.close();a.db.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
