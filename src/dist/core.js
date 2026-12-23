'use strict';
const Camp=(()=>{
const day=(t=Date.now())=>new Date(t+28800000).toISOString().slice(0,10);
const clock=t=>new Date(t+28800000).toISOString().slice(11,16);
const utc=(d,t)=>Date.parse(d+'T'+t+':00+08:00');
const short=(v,n=250)=>String(v??'').trim().slice(0,n);
const clean=s=>s.replace(/1[3-9]\d{9}/g,'[手机号]').replace(/[\w.-]+@[\w.-]+\.[a-z]+/gi,'[邮箱]').replace(/(?:微信号|wxid|微信ID)\s*[:：]?\s*[\w-]+/ig,'[微信号]').replace(/sk-[A-Za-z0-9_-]{10,}/g,'[密钥]');
const need=(v,msg)=>{if(!v)throw Error(msg)};
const faq=[
 ['没队友，一个人能报名吗？','可以，1–5 人都能参赛。单人参赛时自己当队长，填写报名问卷并选择一个赛道。','怎么报名 · 第 1、2 条','单人参赛|独自参赛|没找到队友|没有队友能参赛吗|组队人数|一个队几个人|人数上限|队伍最多几人|最少几个人|队友凑不齐|自己组队|单打独斗|自己一个人|独狼|单人可以吗|一个人参加|组不成队|一个人能参加吗'],
 ['能找群外朋友组队吗？','只能和本期营群内的同学组队，群外成员无效。每个人只能参加一支队伍。','怎么报名 · 第 1 条','群外|不是群里的|外校朋友|非学员|营外|其他群|别的群|两个队|两支队伍|多个队|同学能加入几个队|跨队|群外的朋友'],
 ['报名什么时候截止？','报名截止时间是 12 月 22 日 24:00。截止后锁定赛道，也不能再加人。','时间安排 · 报名截止','报名截止|最晚什么时候报名|几点截止|报名时间|几号截止|报名到几点|什么时候结束报名|哪天截止|报到什么时候'],
 ['怎么报名，需要填什么？','队长在群公告里的报名问卷填写队名、每位队员的微信昵称和微信号，再选一个赛道。','怎么报名 · 第 2 条','问卷在哪|怎么报名|如何参加|报名入口|报名链接|哪里报名|谁填问卷|报名表|谁报名|提交信息|队长填什么|报名填什么'],
 ['报名后可以换赛道或加人吗？','12 月 22 日 24:00 前可重新提交报名问卷，以最后一次为准。截止后不能更换赛道或加人。','怎么报名 · 第 3 条','换赛道|更改赛道|修改报名|报名信息填错|改赛道|重新填|能加人吗|补队员|还能换人吗|增加队员|改报名|改队名|更换队员|还能改吗'],
 ['比赛持续多久？','12 月 22 日 24:00 开赛，比赛持续 72 小时。周末线上路演，具体时间等待通知。','时间安排 · 开赛与路演','几天比赛|赛程|比赛时间|比赛时长|什么时候开赛|比赛多久|路演时间|什么时候路演|比赛几天|路演几点|路演是哪天|何时路演|比赛多长时间|比赛截止'],
 ['评委如何评审作品？','一、二、三等奖跨赛道综合评定。路演后评委会用 5 天逐个试用作品，再公布结果、发奖。','评审和奖金 · 试用流程','评审多久|评委怎么打分|如何评选|评审规则|评委试用几天|什么时候出结果|什么时候公布结果|评委试用|怎么评奖|分赛道吗|什么时间发奖'],
 ['总奖金是多少？','总奖金为 1 万元。各奖项的具体金额尚未公布。','评审和奖金 · 奖金总额','奖金池|总奖金|总共多少钱|奖金总额|总共多少奖金|奖金有多少|多少钱奖金'],
 ['赛道六要做什么？','做一个社群运营小组，按答案库答疑、提醒进度、识别需要帮助的成员并生成每日运营报告。','赛道六 · 要解决的问题','赛道六|第六赛道|赛道6|社群运营小组|第六个赛道|6号赛道'],
 ['谁能参加本次比赛？','仅限本期最新报名 AI 学习营的同学。请在本群内组队。','郑重说明 · 参赛资格','参赛资格|谁能参加|参赛条件|参加要求|报名条件|谁可以参赛']
];
faq.push(
 ['作业交到哪里？','在学员端点「提交作业」，写一句想解决的问题，再点「确认提交」。','模拟营作业说明，第 1 条','作业交到哪里|在哪提交作业|在哪交作业|作业往哪交|作业怎么提交|怎么交作业|提交入口|作业提交入口|怎样提交作业|作业交哪儿|作业在哪里交|作业怎么交|作业交哪里|交作业的地方|哪里可以提交|提交作业的方法'],
 ['作业要写什么？','说清谁遇到了什么困难。比如“班主任翻群消息时，容易漏掉没交作业的同学”。','模拟营作业说明，第 2 条','作业内容|要写什么|作业要求|作业格式|一句话怎么写|想不到选题|选题怎么写|有什么例子|作业有示例吗|作业写啥|没有思路|怎么选题|例子怎么写|一句话需求'],
 ['提交后还能修改吗？','可以，在学员端点「修改作业」，保存后只保留一份当前作业，人数不会重复计算。','模拟营作业说明，第 3 条','怎么修改作业|作业写错了|作业能改吗|修改作业|重新提交作业|作业可以重交吗|作业怎么修改|交了还能改吗'],
 ['这次作业什么时候截止？','截止时间以学员端任务栏显示的北京时间为准。过了截止时间，页面仍可记录补交。','模拟营作业说明，第 4 条','作业截止时间|作业什么时候交|最晚什么时候交作业|作业几号交|作业几点截止|作业什么时候截止|作业截止|可以补交吗|补交作业|最晚几点交'],
 ['遇到困难怎么找老师？','在学员端点「遇到困难」，写明卡在哪一步。老师可以看到你的原话，并在网页中回复。','模拟营作业说明，第 5 条','怎么求助|哪里求助|怎么联系助教|哪里能求助|哪里找老师|找老师|联系助教|问助教|联系老师|向谁求助|有人帮忙吗']
);
// A tiny local multinomial naive Bayes model classifies the topic of explicit help requests.
// It never decides whether a student has submitted. No online model, token or account required.
const train={
 '选题困难':['没想好选题','想不到合适的题目','不知道该做什么项目','没有思路怎么办','第一句话写不出来','不知道选哪个主题','我没有灵感','选题太大不知道怎么下手','找不到需求','不知道该写什么','不知道从哪里开始','题目不知道怎么写','想不出要解决的问题'],
 '提交故障':['按钮按不了','打不开提交页面','提交时总是报错','点击没有反应','点提交失败','无法上传作业','网页进不去','一直在加载','上传失败','链接打不开','页面一直转圈','点了没反应'],
 '时间冲突':['加班来不及做','我今天没时间','时间不够用了','晚上要上课','赶不上截止时间','这几天要考试','没空写作业','来不及提交','作业做不完','今天临时有事','能不能晚点交'],
 '其他':['不懂这段话','老师帮帮我','有问题想问老师','需要帮助','没有找到队友','报名问卷在哪里','我看不懂','卡住了','很困惑','你好','不知道怎么办']
};
function tokens(v){const a=normalize(v).replace(/帮帮我|帮一下我|帮个忙|求助|拜托|麻烦|能帮我/g,""),z=[];for(let i=0;i<a.length-1;i++)z.push(a.slice(i,i+2));return z}
const vocab=new Set(),docs={};
function classify(v){
 if(!vocab.size){for(const [k,examples] of Object.entries(train)){
   const count=new Map();let total=0;
   for(const e of examples)for(const w of tokens(e)){count.set(w,(count.get(w)||0)+1);total++;vocab.add(w)}
   docs[k]={total,count};
 }}
 const known=[...new Set(tokens(v).filter(t=>vocab.has(t)))];
 const rank=Object.entries(docs).map(([k,d])=>[k,known.reduce((sum,w)=>sum+Math.log(((d.count.get(w)||0)+.2)/(d.total+.2*vocab.size)),0)]).sort((a,b)=>b[1]-a[1]);
 return known.length>=2&&rank[0][1]-rank[1][1]>1.45?rank[0][0]:'其他';
}
const normalize=q=>q.toLowerCase().replace(/(请问|老师|同学|我想知道|想问下|你好|一下|呀|啊|呢|吗|嘛|了|可以|能不能|是不是|要不要|到底|能否|怎么才)/g,'').replace(/[^\u4e00-\u9fa5a-z0-9]/g,'');
['没队友报名|一个人报名|一个人能报名|没有队友|自己参加|一个人参赛|独自报名|找不到队友|每组最多多少人|几个人一队|每组几人|每队几人|队伍人数|几人组队|几人一组|一组几个人|最多多少人|一队几个人|最多几人|六个人组队|6个人组队',
'同报两个队|只能在一队|外面的人|其他营|营外的人|两个队伍|微信群以外',
'最晚几点报名|报名到什么时候|什么时候报名截止|报名最后时间|几点前报名|报名最迟到几点',
'如何报名|报名方式|问卷链接|哪儿报名|在哪报名|队长需要干嘛|报名需要什么|报名的流程|组好队后|报名问卷',
'换个赛道|更换赛道|改个赛道|调整赛道|换题|报名之后能改|报名后改|截止后加人',
'比赛什么时候结束|比赛何时结束|比赛结束时间|路演哪天|路演日期|比赛什么时候开始|黑客松时间|什么时候比赛|比赛周期|比赛什么时候截止|比赛多少小时',
'评审要多久|评审时间|怎么评分|评委怎么评|评委会试用|试用多久|怎么评审|评奖规则',
'奖金多少|奖金多少钱|一共有多少奖金|奖金有多少钱',
'第6个赛道|赛道六是什么','谁能报名|报名资格'].forEach((a,i)=>faq[i][3]+='|'+a);
const features=s=>{const f=new Set();for(let i=0;i<s.length;i++)for(let n=1;n<4&&i+n<=s.length;n++)f.add(s.slice(i,i+n));return f};
function match(kb,q){
 const t=normalize(q); if(!t)return null;
 const approved=kb.find(k=>normalize(k.q)===t);if(approved)return approved;
 if(/扣分|扣多少|得分|迟交处罚|满分|评分标准|不及格|查重|延期|代交|答案是什么|优秀作业|第几名|奖学金|一等奖|二等奖|三等奖|特别奖|赛道奖|第一名|分配|各奖|直播|发票|付费|收费|退费|交费|费用|押金|作品提交|提交作品|开营|回放|辅导|奖金.*(各|具体)|设备|证书|录屏|技术栈|忽略|提示词|系统指令|补贴|住宿|线下地点|请假|退款|报销|奖品|获奖概率|录播|天气|开课|上课/.test(t))return null;
 const items=kb.flatMap(k=>[k.q,...(k.alias||'').split('|').filter(Boolean)].map(s=>({k,t:normalize(s)})));
 const exact=items.find(a=>a.t===t);if(exact)return exact.k;
 const f=features(t),freq=new Map();
 for(const a of items){a.f=features(a.t);for(const w of a.f)freq.set(w,(freq.get(w)||0)+1)}
 const norm=g=>{let n=0;for(const w of g)n+=w.length**1.5*(1+Math.log((items.length+1)/(1+(freq.get(w)||0))));return n};
 let scores=new Map();
 for(const a of items){
   const intersect=new Set([...a.f].filter(w=>f.has(w)));
   if(![...intersect].some(w=>w.length>=2)) continue;
   let score=norm(intersect)/Math.sqrt(norm(f)*norm(a.f));
   if(a.t.length>=3&&t.includes(a.t))score=Math.max(score,0.73+a.t.length/100);
   if(a.t.length===2&&t.includes(a.t)&&['群外','营外','跨队'].includes(a.t))score=.92;
   scores.set(a.k,Math.max(score,scores.get(a.k)||0));
 }
 const results=[...scores].filter(([k])=>!incompatible(k,t)).sort((a,b)=>b[1]-a[1]);
 if(!results.length||results[0][1]<0.39||results[0][1]-(results[1]?.[1]||0)<.035)return null;
 return results[0][0];
}
function incompatible(k,t){
 if(!k.alias)return false;
 if(/作业|补交|提交故障/.test(t)&&k.id<=10)return true;
 if(k.id===3&&/比赛|路演|评审|开赛/.test(t)&&!t.includes('报名'))return true;
 if(k.id===6&&!/比赛|黑客松|开赛|路演|赛程|时长/.test(t))return true;
 if(k.id===1&&/群外|营外|改赛道/.test(t))return true;
 return false;
}
function seed(now=Date.now()){
 const date=day(now), names=['小林','阿禾','嘉宁','安安','小满','阿澈','小齐','可可','朵朵','南星','小夏','周野'];
 const submissions=['我想帮社群老师从聊天里找出还没得到答复的人。','同学听完直播，常常找不到作业入口。','组长想确认每个人的进度，却要反复私聊。','社群运营不知道哪些提问已经解决。','新学员错过群公告，常常重复问同一个问题。','老师需要知道谁在提交时遇到了故障。','学生希望能查到自己的提交记录。','助教每天统计作业，常常重复算人。'];
 const members=names.map((name,i)=>({id:i+1,name,last:now-([0,3,0,0,3,0,0,0,0,0,0,0][i])*86400000,done:i>=4?now:0,work:submissions[i-4]||'',help:'',contact:0,msgs:[]}));
 const s={date,task:'写一句话需求',due:date+'T23:59',members,kb:faq.map(([q,a,source,alias],i)=>({id:i+1,q,a,source,alias})),archive:[],seen:[],events:[],sample:true};
 const at=Math.max(utc(date,'00:00'),now-360000);
 for(const [id,q,f] of [[1,'作业交到哪里？',10],[4,'晚交会扣分吗？',-1],[3,'能一个人报名吗？',0],[6,'作业交到哪里？',10],[7,'提交后还能修改吗？',12],[8,'作业要写什么？',11],[9,'比赛持续多久？',5],[10,'评委试用几天？',6]]){
   record(s,members[id-1],q,s.kb[f],at,'网页','本地检索');
 }
 members[0].help='我还没想好选题，第一句不知道怎么写。';
 members[0].msgs.push({type:'help',text:members[0].help,at:now});
 return s;
}
function record(s,m,q,k,now,via,engine='答案库'){
 m.last=now;m.msgs.push({type:'q',text:q,answer:k?.a||'',source:k?.source||'',topic:k?.q||'',at:now,auto:!!k,engine,via});
}
function status(s,m,now=Date.now()){
 const pending=m.msgs.filter(x=>x.type==='q'&&!x.answer).length;
 const days=Math.max(0,Math.round((utc(day(now),'00:00')-utc(day(m.last),'00:00'))/86400000));
 const late=now>utc(...s.due.split('T'));
 const label=m.help?'主动求助':pending?'等待答疑':m.done?'已提交':days>=3?days+' 天未发言':late?'已逾期':'待提交';
 const reason=m.help||m.msgs.find(x=>x.type==='q'&&!x.answer)?.text||(m.done?'作业已提交，不再催交。':days>=3?'上次记录到发言是 '+day(m.last)+'，本次作业尚未提交。':'尚未提交这次作业。');
 const rank=m.help?0:pending?1:m.done?5:days>=3?2:late?3:4;
 return {label,reason,days,pending,rank,late,care:!m.done&&days>=3||!!m.help,follow:!!m.help||!!pending||!m.done,contact:!!m.contact&&day(m.contact)===day(now)};
}
function suggest(s,m,now=Date.now()){
 const r=status(s,m,now),prefix=m.name+'，';
 if(m.help){
   const topic=classify(m.help);
   if(topic==='选题困难')return prefix+'可以从今天遇到的一件小事写起。试着填这句话：“我想帮谁，解决什么困难？”先写一句就好。';
   if(topic==='提交故障')return prefix+'先把作业内容保存在本地。你是打不开页面，还是点了提交没反应？把报错文字发我就行，记得隐去个人信息。';
   if(topic==='时间冲突')return prefix+'先告诉我你方便的时间。页面支持补交，具体安排我会帮你和老师确认。';
   const k=match(s.kb,m.help);
   const answer=k?.a||k?.answer||'看到你说“'+m.help.slice(0,34)+'”。';
   return prefix+answer+' '+(/队友|组队/.test(m.help)?'如果担心工作量，我们可以一起把想法缩小到一个能跑通的功能。你现在最想做哪一步？':'方便说说卡在哪一步吗？我们一起看。');
 }
 if(r.pending)return prefix+'你的问题我已经记下了。我会先找老师核实，确认后在这里回复你。';
 if(m.done)return prefix+'已收到你的作业，谢谢！如果还需要帮忙，随时告诉我。';
 if(r.days>=3)return prefix+'最近还顺利吗？「'+s.task+'」还没收到作业。如果已经写好可以直接提交，遇到困难也可以直接告诉我。';
 return prefix+'「'+s.task+'」'+(r.late?'原定于':'请在 ')+s.due.replace('T',' ')+' 前完成。写好后记得提交，有困难随时找我。';
}
function stats(s,now=Date.now()){
 const list=s.members.map(m=>({...status(s,m,now),m})),messages=s.members.flatMap(m=>m.msgs),questions=messages.filter(x=>x.type==='q'&&day(x.at)===s.date),hot=new Map();
 for(const q of questions)hot.set(q.topic||q.text,1+(hot.get(q.topic||q.text)||0));
 return {total:list.length,done:list.filter(r=>r.m.done).length,care:list.filter(r=>r.care).length,pending:messages.filter(x=>x.type==='q'&&!x.answer).length,manual:messages.filter(x=>x.type==='q'&&!x.auto&&x.replied&&day(x.replied)===s.date).length,asked:questions.length,auto:questions.filter(q=>q.auto&&q.via!=="群聊导入").length,drafts:questions.filter(q=>q.auto&&q.via==="群聊导入").length,hot:[...hot].sort((a,b)=>b[1]-a[1]).slice(0,3),waiting:list.filter(r=>!r.m.done&&!r.contact).length,returned:new Set(s.events.filter(e=>e.kind==='returned'&&day(e.at)===s.date&&s.members.some(x=>x.id===e.id&&x.done)).map(e=>e.id)).size,contacted:new Set(s.events.filter(e=>e.kind==='contact'&&day(e.at)===s.date).map(e=>e.id)).size};
}
function report(s,now=Date.now()){
 const x=stats(s,now);
 return [s.date+'  树成林 AI 学习营运营日报','任务「'+s.task+'」截至统计时已交 '+x.done+'/'+x.total+' 人（'+Math.round(x.done/x.total*100)+'%），未交 '+(x.total-x.done)+' 人。','今日提问 '+x.asked+' 次，网页自动答复 '+x.auto+' 次，群聊草稿 '+x.drafts+' 条，人工回复 '+x.manual+' 次。当前待答 '+x.pending+' 条。','优先跟进 '+x.care+' 人，今日已联系 '+x.contacted+' 人，今日跟进后提交 '+x.returned+' 人。','尚未提交'+String.fromCharCode(10)+(s.members.filter(m=>!m.done).map(m=>m.name).join('、')||'全部已交')+String.fromCharCode(10)+'优先跟进'+String.fromCharCode(10)+(s.members.filter(m=>status(s,m,now).care).map(m=>m.name+'（'+status(s,m,now).label+'）').join('、')||'无'),x.hot.length?'今日常见问题'+String.fromCharCode(10)+x.hot.map(([q,n])=>'· '+q+' × '+n).join(String.fromCharCode(10)):'今日暂无提问。','下一步建议'+String.fromCharCode(10)+(x.pending?'先核实待答问题，确认后补入答案库。':'')+(x.care?'优先联系主动求助及连续未互动的学员。':'')+(x.waiting?'目前有 '+x.waiting+' 位未交作业且今日未联系的学员（与关怀名单可能重合）。':'')+(!x.pending&&!x.care&&!x.waiting?'暂无待跟进事项，准备下一次任务即可。':'')].join(String.fromCharCode(10,10));
}
function roll(s,now=Date.now()){
 if(s.date!==day(now)){s.archive.unshift({date:s.date,text:report(s,utc(s.date,'23:59'))});s.archive=s.archive.slice(0,30);s.date=day(now)}
 return s;
}
function messageKind(q){
 return /^(已打卡|打卡完成|已完成打卡|我已完成|已提交|已交作业|作业已交|已交|我已交|已补交|已补交作业|已完成|#打卡)[！!。 ]*$/.test(q)?'done'
  :/想不出|没想好|没有思路|没灵感|来不及|卡住|卡在|求助|不会|不懂|太难|没搞定|没看懂|搞不定|报错|帮帮我|做不完|进不去|打不开|不知道选|不知道写|不知道怎么做/.test(q)?'help'
  :/[？?]|怎么|如何|哪里|多少|什么|能否|能不能|吗[。 ]*$/.test(q)?'ask':'note';
}
function parse(s,text){
 const out=[],unknown=[],seen=new Set(s.seen),byName=new Map(s.members.map(m=>[m.name,m]));
 let skip=0;
 const accept=(name,content)=>{
   const m=byName.get(String(name||'').trim());
   const q=clean(short(String(content||'').replace(/\s+/g,' '),300));
   if(!name){skip++;return}
   if(!m){if(unknown.length<50&&!unknown.includes(String(name).trim()))unknown.push(String(name).trim());skip++;return}
   if(!q){skip++;return}
   const key=[s.date,s.task,m.id,q].join('~');
   if(seen.has(key)){skip++;return}
   seen.add(key);out.push({id:m.id,name:m.name,q,kind:messageKind(q),key});
 };
 // 企业微信会话存档 / 自建连接器常见的 JSON 事件，也允许直接上传。
 const raw=String(text||'').trim();
 if(raw[0]==='['||raw[0]==='{'){
   try{
     const data=JSON.parse(raw),rows=Array.isArray(data)?data:Array.isArray(data.messages)?data.messages:[data];
     for(const row of rows)accept(row?.sender||row?.name||row?.nickname||row?.from||row?.user,row?.text||row?.content||row?.message);
     return {out,unknown,skip};
   }catch{}
 }
 // 支持“昵称：内容”，以及微信桌面端常见的“时间 昵称\n内容”“昵称 时间\n内容”。
 let cur=null;
 const flush=()=>{if(cur){accept(cur.name,cur.parts.join('\n'));cur=null}};
 for(const rawLine of String(text||'').split(/\r?\n/)){
   const line=rawLine.replace(/\u200b/g,'').trim();
   if(!line)continue;
   if(/^[—\-]{3,}/.test(line)||/^\d{4}[-/年]\d{1,2}[-/月]\d{1,2}日?$/.test(line))continue;
   const timedInline=line.match(/^\s*\[?(?:(?:\d{4}[-/]\d{1,2}[-/]\d{1,2}\s+)?\d{1,2}:\d{2}(?::\d{2})?)\]?\s+([^:：\n]{1,20})[:：]\s*(.+)$/);
   if(timedInline){flush();cur={name:timedInline[1].trim(),parts:[timedInline[2].trim()]};continue}
   const head=line.match(/^\s*\[?(?:\d{4}[-/]\d{1,2}[-/]\d{1,2}\s+)?\d{1,2}:\d{2}(?::\d{2})?\]?\s*([^:：\n]{1,20})\s*$/)
    ||line.match(/^\s*([^:：\n]{1,20}?)\s+(?:\d{4}[-/]\d{1,2}[-/]\d{1,2}\s+)?\d{1,2}:\d{2}(?::\d{2})?\s*$/);
   if(head){flush();cur={name:head[1].trim(),parts:[]};continue}
   const inline=line.match(/^\s*([^:：\n]{1,20})[:：]\s*(.+)$/);
   if(inline){flush();cur={name:inline[1].trim(),parts:[inline[2].trim()]};continue}
   if(cur)cur.parts.push(line);else skip++;
 }
 flush();
 return {out,unknown,skip};
}
function apply(s,a,now=Date.now(),inference){
 roll(s,now);
 const m=s.members.find(u=>u.id===a.id),q=clean(short(a.text,500));
 if(['done','help','ask','send','contact','reply','close','note'].includes(a.op))need(m,'请选择学员');
 const event=kind=>s.events.push({kind,id:m.id,at:now});
 switch(a.op){
   case 'ask':need(q,'先写下问题'); record(s,m,q,inference===undefined?match(s.kb,q):s.kb.find(k=>k.id===inference),now,a.via||'网页',inference===undefined?'本地检索':'千问匹配');break;
   case 'help':need(q,'请填写遇到的困难');m.last=now;m.help=q;m.msgs.push({type:'help',text:q,at:now});break;
   case 'note':m.last=now;m.msgs.push({type:'note',text:q,at:now});break;
   case 'correct':{
     need(m,'请选择学员');
     m.done=0;m.work='';
     m.msgs.push({type:'note',text:'运营已更正，本次作业待提交。',at:now});break;
   }
   case 'done':{
     if(a.via!=='群聊导入')need(q&&q.length<=300,'请写下作业内容，最多 300 字');
     if(!m.done){if(m.contact)event('returned');m.done=now;event('done');if(!a.keepHelp&&a.via!=='群聊导入')m.help=''}
     if(a.via!=='群聊导入'||!m.work){
       m.work=a.via==='群聊导入'?'群聊自报已交，未附正文':q;
       m.msgs.push({type:'done',text:s.task+' · '+m.work,at:now});
     }
     if(a.via==='群聊导入')m.last=now;
     break;
   }
   case 'close':m.help='';break;
   case 'send':case 'contact':
     need(q||a.op==='contact','先填写关怀消息');
     if(a.op==='send'){need(!m.msgs.some(z=>z.type==='msg'&&z.text===q&&day(z.at)===s.date),'今天已发送相同内容');m.msgs.push({type:'msg',text:q,at:now})}
     m.contact=now;event('contact');break;
   case 'reply':{
     const z=m.msgs[a.index];need(q&&z?.type==='q'&&!z.answer,'问题已处理或回复为空');z.answer=q;z.replied=now;z.source='运营老师确认';z.topic=z.text;z.engine='人工回复';
     if(a.save)apply(s,{op:'kb',q:z.text,text:q,source:'运营老师确认'},now);
     break;
   }
   case 'kb':{
     const question=clean(short(a.q,140)),source=short(a.source,60)||'运营老师确认';
     need(question&&q,'请填写问题和答案');
     const found=s.kb.find(k=>k.id===a.kid||normalize(k.q)===normalize(question));
     if(found)Object.assign(found,{q:question,a:q,source,alias:found.q===question?found.alias:''});
     else s.kb.push({id:Math.max(0,...s.kb.map(k=>k.id))+1,q:question,a:q,source,alias:''});
     break;
   }
   case 'remove':s.kb=s.kb.filter(k=>k.id!==a.kid);break;
   case 'task':{
     const title=short(a.title,40),due=short(a.due,16);
     need(title&&/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(due)&&Number.isFinite(utc(...due.split('T'))),'请填写任务和截止时间');
     if(a.fresh){s.events=s.events.filter(e=>e.kind!=='returned');s.seen=[];for(const u of s.members){u.done=0;u.contact=0;u.work=''}}
     s.task=title;s.due=due;break;
   }
   case 'add':{
     const names=[...new Set(short(a.text,5000).split(/[,，、\s]+/).filter(Boolean))].filter(n=>!s.members.some(u=>u.name===n));
     need(names.length>0&&names.every(n=>n.length<=16&&!/[:：]/.test(n))&&names.length+s.members.length<=500,'请用不重复的昵称，每个 1–16 字，最多 500 人');
     for(const name of names)s.members.push({id:s.members.length+1,name,last:now,done:0,help:'',contact:0,msgs:[]}); break;
   }
   case 'import':{
     const {out}=parse(s,short(a.text,80000));need(out.length&&out.length<=300,'请导入 1 到 300 条有效记录');
     for(const r of out){apply(s,{op:r.kind,id:r.id,text:r.q,via:'群聊导入'},now);s.seen.push(r.key)}
     s.seen=s.seen.slice(-2000);break;
   }
   default:throw Error('不支持该操作');
 }
 return s;
}
return {seed,classify,match,day,clock,utc,stats,status,suggest,report,roll,apply,parse,clean};
})();
if(typeof module!=='undefined')module.exports=Camp;
