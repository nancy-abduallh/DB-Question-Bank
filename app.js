const app=document.getElementById('app'),nav=document.getElementById('nav');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const toItems=(bank,prefix,startId=0)=>bank.flatMap((l,lec)=>l.map(q=>({lec,lv:q[0],q:q[1],a:q[2],shown:mix(q.slice(2,6)),why:q[6],code:q[7],think:q[8],src:prefix}))).map((q,i)=>({...q,id:startId+i}));
const all=toItems(BANK,'study',0);
const practiceAll=toItems(PRACTICE_BANK,'exam',all.length);
const byId=Object.fromEntries([...all,...practiceAll].map(q=>[q.id,q]));
const filter={text:'',lec:-1,lv:0,kind:0},cfg={lecs:new Set([0,1,2,3]),lv:0,kind:0,size:15,src:'exam'};
let view,bankAns={},exam=null,clock;
try{bankAns=JSON.parse(localStorage.getItem('qqBank2'))||{}}catch(e){}
const saveBank=()=>{try{localStorage.setItem('qqBank2',JSON.stringify(bankAns))}catch(e){}};
const store=v=>{try{if(v===undefined)return+localStorage.getItem('qqBest')||0;localStorage.setItem('qqBest',v)}catch(e){return 0}};
const sourcePool=()=>cfg.src==='exam'?practiceAll:cfg.src==='study'?all:[...practiceAll,...all];
const pool=()=>sourcePool().filter(q=>cfg.lecs.has(q.lec)&&(!cfg.lv||q.lv===cfg.lv)&&match(q,cfg.kind));

function render(name,html,keep){
  view=name;document.body.dataset.view=name;clearInterval(clock);
  nav.innerHTML=Navbar(name==='exam'||name==='results'?'setup':name);
  app.innerHTML=`<div class="${keep?'':'view'}">${html}</div>`;
  if(!keep)scrollTo(0,0);
}
const pages={
  home:()=>render('home',`<section class="hero"><div><span class="hero-badge"><i></i>${all.length} Study · ${practiceAll.length} Separate Exam Questions</span><h1>Database Systems Question Bank</h1><p>Study each lecture with instant explanations, then test yourself on completely different exam-style questions.</p><div class="row"><button class="main" data-go="setup">Start an exam</button><button data-go="bank">Browse questions</button></div></div>${DbArt()}</section>
  <div class="stats">${Stat(all.length,'Study questions')}${Stat(practiceAll.length,'Exam questions')}${Stat(Object.keys(bankAns).length,'Studied')}${Stat(store()?store()+'%':'–','Best exam score')}</div>
  <h2>Lectures</h2><div class="grid">${LECTURES.map((n,i)=>LectureCard(n,i,all.filter(q=>q.lec===i&&q.id in bankAns).length)).join('')}</div>`),
  bank:()=>{
    const opt=(list,sel)=>list.map(([v,l])=>`<option value="${v}" ${v===sel?'selected':''}>${l}</option>`).join('');
    render('bank',`<h1>Study question bank</h1><div class="tools"><input id="text" type="search" placeholder="Search study questions" aria-label="Search questions" value="${filter.text.replace(/"/g,'&quot;')}">
    <select id="lec" aria-label="Lecture">${opt([[-1,'All lectures'],...LECTURES.map((l,i)=>[i,l])],filter.lec)}</select>
    <select id="lv" aria-label="Difficulty">${opt(LV.map((l,i)=>[i,l]),filter.lv)}</select><select id="kind" aria-label="Type and thinking level">${opt(KINDS.map((l,i)=>[i,l]),filter.kind)}</select><button data-reset>Reset answers</button></div><div id="list"></div>`);
    list();
  },
  setup:()=>{
    const y=scrollY,again=view==='setup',avail=pool().length,c=Math.min(cfg.size,avail);
    render('setup',`<h1>Build your exam</h1><div class="card"><h2>Question source</h2>${Chips([['exam','Practice exam pool (separate)'],['study','Study bank'],['both','Both combined']],'src',v=>cfg.src===v)}
    <h2>Lectures</h2>${Chips(LECTURES.map((l,i)=>[i,l]),'lec',i=>cfg.lecs.has(i))}
    <h2>Difficulty</h2>${Chips(LV.map((l,i)=>[i,l]),'lv',i=>cfg.lv===i)}
    <h2>Type and thinking level</h2>${Chips(KINDS.map((l,i)=>[i,l]),'kind',i=>cfg.kind===i)}
    <h2>Length</h2>${Chips([[10,'10'],[15,'15'],[30,'30'],[999,'Full pool']],'size',v=>cfg.size===v)}
    <div class="row"><button class="main" data-start ${c?'':'disabled'}>Start ${c} questions</button></div></div>`,again);
    if(again)scrollTo(0,y);
  }
};
function list(){
  const found=all.filter(q=>(filter.lec<0||q.lec===filter.lec)&&(!filter.lv||q.lv===filter.lv)&&match(q,filter.kind)&&(q.q+(q.code||'')).toLowerCase().includes(filter.text.toLowerCase()));
  document.getElementById('list').innerHTML=`<p>${found.length} questions</p><br>`+found.map(q=>QuestionCard(q,bankAns[q.id],q.id+1)).join('');
}
function start(qs){
  exam={set:mix(qs).sort((a,b)=>a.lv-b.lv),n:0,ans:[],t:Date.now()};
  exam.set.forEach(q=>q.shown=mix(q.shown));paper();
}
function paper(keep){
  const {set,n,ans}=exam,done=ans.filter(x=>x!==undefined).length;
  render('exam',`<div class="exam"><section><div class="top"><span id="time"></span><span>${done} of ${set.length} answered</span></div>${Bar(done,set.length)}<div class="${keep?'':'flip'}">${QuestionCard(set[n],ans[n],n+1)}</div><div class="actions"><button data-jump="${n-1}" ${n?'':'disabled'}>Previous</button><button class="only-m" data-sheet>${n+1}/${set.length}</button>${n<set.length-1?`<button class="main" data-jump="${n+1}">Next</button>`:'<button class="main" data-finish>Finish</button>'}</div></section>
  <aside class="card"><h3>All questions</h3><div class="map">${set.map((q,i)=>`<button class="${ans[i]===undefined?'':ans[i]===q.a?'ok':'no'} ${i===n?'cur':''}" data-jump="${i}" aria-label="Question ${i+1}">${i+1}</button>`).join('')}</div><div class="row"><button class="only-m start" data-sheet>Close</button><button class="main start" data-finish>Finish exam</button></div></aside></div>`,keep);
  const tick=()=>{const s=(Date.now()-exam.t)/1000|0;document.getElementById('time').textContent=`Time ${s/60|0}:${String(s%60).padStart(2,'0')}`};
  tick();clock=setInterval(tick,1000);
}
function results(){
  const {set,ans}=exam,right=q=>ans[set.indexOf(q)]===q.a,score=set.filter(right).length,p=Math.round(score/set.length*100);
  if(p>store())store(p);
  const rows=(names,key,base)=>names.map((name,i)=>{const g=set.filter(q=>q[key]===i+base);return g.length?`<p>${name}: ${g.filter(right).length}/${g.length}</p>${Bar(g.filter(right).length,g.length)}`:''}).join('');
  const miss=set.filter(q=>!right(q));
  render('results',`<div class="ring" style="--p:${p}">${p}%</div><h2 style="text-align:center">${score} of ${set.length} correct</h2>
  <div class="grid"><div class="card"><h3>By lecture</h3>${rows(LECTURES,'lec',0)}</div><div class="card"><h3>By difficulty</h3>${rows(LV.slice(1),'lv',1)}</div></div>
  <div class="row">${miss.length?'<button class="main" data-retry>Retry missed questions</button>':''}<button data-go="setup">New exam</button></div>
  ${miss.length?'<h2>Review</h2>':''}${miss.map(q=>QuestionCard(q,ans[set.indexOf(q)]||'',set.indexOf(q)+1)).join('')}`);
  exam.miss=miss;if(p>=60)burst();
}
document.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.themeToggle!==undefined){const r=document.documentElement,now=r.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');r.dataset.theme=now==='dark'?'light':'dark'}
  else if(d.sheet!==undefined)app.querySelector('aside').classList.toggle('open');
  else if(d.go)pages[d.go]();
  else if(d.o!==undefined){
    const card=b.closest('.q'),q=byId[+card.dataset.id],pick=q.shown[+d.o];
    if(pick===q.a)burst();
    if(view==='exam'){exam.ans[exam.n]=pick;paper(true)}
    else{bankAns[q.id]=pick;saveBank();card.outerHTML=QuestionCard(q,pick,q.id+1)}
  }
  else if(d.practice){cfg.src='exam';cfg.lecs=new Set([+d.practice]);cfg.lv=cfg.kind=0;start(pool())}
  else if(d.browse){filter.lec=+d.browse;filter.lv=filter.kind=0;filter.text='';pages.bank()}
  else if(d.src){cfg.src=d.src;pages.setup()}
  else if(d.lec){const i=+d.lec;cfg.lecs.has(i)?cfg.lecs.delete(i):cfg.lecs.add(i);pages.setup()}
  else if(d.lv){cfg.lv=+d.lv;pages.setup()}
  else if(d.kind){cfg.kind=+d.kind;pages.setup()}
  else if(d.size){cfg.size=+d.size;pages.setup()}
  else if(d.start!==undefined)start(mix(pool()).slice(0,cfg.size));
  else if(d.jump){exam.n=+d.jump;paper()}
  else if(d.finish!==undefined)results();
  else if(d.retry!==undefined)start(exam.miss);
  else if(d.reset!==undefined){bankAns={};saveBank();list()}
};
document.oninput=e=>{const {id,value}=e.target;if(id in filter){filter[id]=id==='text'?value:+value;list()}};
addEventListener('keydown',e=>{if(view==='exam'&&/^[1-4]$/.test(e.key))app.querySelector(`[data-o="${e.key-1}"]`).click()});
addEventListener('pointermove',e=>{if(still||e.pointerType!=='mouse')return;document.querySelectorAll('.tilt').forEach(c=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height,x=px-.5,y=py-.5,on=Math.abs(x)<.5&&Math.abs(y)<.5;c.style.setProperty('--rx',on?-y*8+'deg':'0deg');c.style.setProperty('--ry',on?x*8+'deg':'0deg');c.style.setProperty('--mx',px*100+'%');c.style.setProperty('--my',py*100+'%');c.style.setProperty('--spot',on?'1':'0')})});

// Celebration particles
const fx=document.getElementById('fx'),F=fx.getContext('2d');
let sparks=[];
function burst(){
  if(still)return;
  fx.width=innerWidth;fx.height=innerHeight;
  const idle=!sparks.length;
  for(let i=0;i<70;i++)sparks.push({x:fx.width/2,y:fx.height/2,dx:Math.random()*14-7,dy:Math.random()*14-10,t:60,c:['#F11010','#C10D0D','#ff7a7a'][i%3]});
  if(idle)draw();
}
function draw(){
  F.clearRect(0,0,fx.width,fx.height);
  sparks=sparks.filter(s=>s.t-->0);
  sparks.forEach(s=>{s.x+=s.dx;s.y+=s.dy;s.dy+=.25;F.globalAlpha=s.t/60;F.fillStyle=s.c;F.fillRect(s.x,s.y,6,6)});
  if(sparks.length)requestAnimationFrame(draw);
}
// Swipe between exam questions on touch screens
let from;
addEventListener('touchstart',e=>from=e.touches[0],{passive:true});
addEventListener('touchend',e=>{if(view!=='exam'||!from||e.target.closest('aside'))return;const t=e.changedTouches[0],dx=t.clientX-from.clientX,n=exam.n+(dx<0?1:-1);if(Math.abs(dx)>70&&Math.abs(dx)>2*Math.abs(t.clientY-from.clientY)&&exam.set[n]){exam.n=n;paper()}},{passive:true});
pages.home();
