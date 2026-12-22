const {experience,projects,research,articles}=portfolio
const pages={experience,projects,papers:research,articles}
const records=[...projects,...experience,...research,...articles]
const byId=Object.fromEntries(records.map(x=>[x.id,x]))
const navKeys=['home','experience','projects','papers','articles','about']
const englishMonths='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
const labels={
  home:['首页','Home'],experience:['个人经历','Experience'],projects:['工程项目','Projects'],papers:['学术研究','Research'],articles:['技术文章','Articles'],about:['关于我','About'],
  ssh:['通过 SSH 远程登录 Ubuntu','Connecting to Ubuntu over SSH'],all:['全部','All'],education:['教育','Education'],job:['工作与合作','Work & research'],
  robot:['机器人','Robotics'],science:['科学智能','AI for science'],ml:['视觉与语言','Vision & NLP'],misc:['其他','Other'],
  featured:['代表项目','Selected projects'],history:['时间轴','Timeline'],source:['有公开资料','Public resources']
}
let en=false,dark=true
try{en=localStorage.getItem('shu-locale')==='en';dark=localStorage.getItem('shu-technical-theme')!=='light'}catch{}
const t=(a,b)=>en?b:a,txt=p=>Array.isArray(p)?p[+en]:p,label=k=>txt(labels[k]||[k,k])
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const ln='target="_blank" rel="noopener noreferrer"'
const direct=document.body.dataset.route
const github='https://github.com/chengshu228'
const go=key=>(direct?'index.html':'')+'#'+key
const href=e=>e.group+'/'+e.id+'/index.html'
const onSite=x=>x.startsWith('#')?go(x.slice(1)):x
const linkOut=(url,name)=>`<a ${ln} href="${esc(onSite(url))}">${esc(name)}${icon('arrow',15)}</a>`
const social=[['GitHub',github],['LinkedIn','https://www.linkedin.com/in/shu-cheng-06986b335/'],['ResearchGate','https://www.researchgate.net/profile/Shu-Cheng-18']]
function date(d){
 if(!d)return ''
 if(d==='present')return t('至今','Present')
 const [year,month]=d.split('-')
 return month?t(year+'.'+month,englishMonths[+month-1]+' '+year):year
}
function span(x){return date(x.from)+(x.to?' – '+date(x.to):'')}
function tagList(tags,max=20){return `<div class="tags">${tags.slice(0,max).map(a=>`<span>${esc(en?tr[a]||a:a)}</span>`).join('')}</div>`}
function cover(x,high=false){
 const ratio=`<img width="506" height="335" src="assets/scene-${x.image}.webp" loading="${high?'eager':'lazy'}" decoding="async" alt="">`
 if(high&&x.id==='arm')return armPreview()
 if(x.id==='wsi'||x.id==='arm'||x.id==='leak')return diagram(x.id)
 return ratio
}
function armPreview(){
 const joint=(x,y,r)=>`<g transform="translate(${x} ${y})">
  <circle r="${r}" fill="url(#axis)" stroke="#a6d7ff" stroke-width="1.6"/>
  <circle r="${r*.77}" fill="#102237" stroke="#426891" stroke-width="3"/>
  <circle r="${r*.58}" fill="none" stroke="#51bdff" stroke-width="2.6" stroke-dasharray="5 2"/>
  <circle r="${r*.37}" fill="url(#axis)"/></g>`
 return `<svg class="diagram" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs>
  <linearGradient id="alloy" x2="0" y2="1"><stop stop-color="#6c8fb1"/><stop offset=".18" stop-color="#ebf7ff"/><stop offset=".48" stop-color="#aec7e0"/><stop offset=".86" stop-color="#476789"/><stop offset="1" stop-color="#1b3859"/></linearGradient>
  <linearGradient id="axis" x2=".7" y2="1"><stop stop-color="#e8f5ff"/><stop offset=".4" stop-color="#6688ac"/><stop offset="1" stop-color="#192c44"/></linearGradient>
  <radialGradient id="lab"><stop stop-color="#15446e"/><stop offset="1" stop-color="#041120"/></radialGradient>
  <pattern id="bench" width="48" height="22" patternUnits="userSpaceOnUse" patternTransform="skewX(-35)"><path d="M0 22V0H48" fill="none" stroke="#518ec0" stroke-width="1.3"/></pattern>
 </defs>
 <rect width="600" height="300" fill="url(#lab)"/>
 <path fill="#15345b" d="M0 206H600V300H0z"/><path fill="url(#bench)" opacity=".54" d="M0 206H600V300H0z"/>
 <path stroke="#6cb5e5" opacity=".55" d="M0 206H600"/>
 <g fill="none" stroke="#5799d9" opacity=".5"><circle cx="163" cy="229" r="171" stroke-dasharray="3 6"/><path d="M163 19V249M28 109H545" stroke-dasharray="8 7"/></g>
 <ellipse cx="151" cy="251" rx="98" ry="12" fill="#030b1b" opacity=".7"/>
 <path d="M88 242v-11l20-11 5-32h76l5 32 20 11v11q-63 14-126 0" fill="url(#axis)" stroke="#6e9bb8"/>
 <rect x="105" y="207" width="91" height="14" rx="4" fill="#0c2237" stroke="#507891"/>
 <path d="M109 214h83" stroke="#52cafe" stroke-width="3"/>
 <g stroke="#8ab9e0" stroke-width="1.5">
  <rect x="-12" y="-28" width="128" height="56" rx="19" fill="url(#alloy)" transform="translate(151 183) rotate(-113)"/>
  <rect x="-8" y="-25" width="206" height="50" rx="20" fill="url(#alloy)" transform="translate(111 91) rotate(-10)"/>
  <rect x="-10" y="-19" width="140" height="38" rx="18" fill="url(#alloy)" transform="translate(295 59) rotate(31)"/>
  <rect x="389" y="118" width="36" height="32" rx="5" fill="url(#axis)"/>
 </g>
 <path d="M150 93l111-20M324 84l54 32" stroke="#233c56" stroke-width="8" stroke-linecap="round"/>
 <path d="M150 91l111-20M324 82l54 32" stroke="#48bbf9" stroke-width="2.5" stroke-linecap="round"/>
 ${joint(151,181,37)}${joint(111,91,35)}${joint(295,59,31)}${joint(407,125,24)}
 <rect x="378" y="150" width="58" height="13" rx="4" fill="#132739" stroke="#90bce3"/>
 <path d="M384 162v23l6 6m40-29v23l-6 6" fill="none" stroke="#bdd6ed" stroke-width="8"/>
 <path d="M390 180l18-8 19 8-19 8z" fill="#ffca82"/><path d="M390 180l18 8v25l-18-8z" fill="#ff8b28"/><path d="M408 188l19-8v25l-19 8z" fill="#d36419"/>
 <path d="M432 194Q491 123 522 239" stroke="#64e8fc" stroke-width="2.6" stroke-dasharray="7 6" fill="none"/>
 <ellipse cx="522" cy="241" rx="33" ry="10" stroke="#64e8fc" stroke-width="2" fill="#45cff745"/>
 <circle cx="522" cy="240" r="4" fill="#7defff"/></svg>`
}
function diagram(id){
 let grid='',items=''
 for(let x=0;x<600;x+=26)grid+=`M${x} 0v300`
 for(let y=0;y<300;y+=26)grid+=`M0 ${y}h600`
 if(id==='wsi'){
  const cells=Array.from({length:310},(_,i)=>`<circle cx="${25+(i*151.7)%550}" cy="${26+((i*119.3)%(205+(i%30)))}" r="${2+i%5}" opacity="${.16+(i%5)/7}" fill="${i%4?'#9a8ae6':'#eca0e6'}"/>`).join('')
  items=`${cells}<path d="M200 45h180v180H200z" stroke="#e9c5ff" stroke-width="2" fill="#997cf220"/><path d="M185 45h30m-15-15v30M365 225h30m-15-15v30" stroke="#fff" stroke-width="3"/>`
 }else if(id==='arm'){
  items=`<g stroke-width="2" stroke-linejoin="round" stroke="#76b8ff" fill="#204a72"><path d="M100 244h120l-16-24h-88zM140 212l-18-95 38-7 21 100zM145 94l172-49 8 32-176 53zM342 56l70 61-25 25-78-59zM390 134h28v28h-28z"/><circle cx="141" cy="111" r="26"/><circle cx="321" cy="64" r="22"/><circle cx="403" cy="127" r="18"/><path d="M372 194v-35h64v35" fill="none" stroke-width="7"/><path d="M382 210h41v35h-41z" fill="#edba78" stroke="#fdcc7c"/></g><path d="M405 211q43-84 122-2" fill="none" stroke="#7cdbef" stroke-dasharray="5 5" stroke-width="3"/>`
 }else{
  items=Array.from({length:5},(_,i)=>`<path d="${Array.from({length:560},(_,j)=>`${j?'L':'M'}${j+20} ${48+i*46+Math.sin(j/6+i)*Math.exp(-Math.pow((j-240-i*36)/67,2))*36+3*Math.cos(j/14)}`).join('')}" stroke="${i%2?'#96e5df':'#62b6ff'}" stroke-width="2" fill="none"/>`).join('')
 }
 return `<svg class="diagram" viewBox="0 0 600 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="${grid}" stroke="#8abfff" opacity=".09" fill="none"/>${items}</svg>`
}
const motto = '<div class="motto" lang="en">Make it work, make it right, make it fast.</div>'
function hero(){return `<section class="hero">
 <picture><source media="(max-width:730px)" srcset="assets/hero-1000.webp"><source media="(max-width:1550px)" srcset="assets/hero-1680.webp"><img fetchpriority="high" alt="${t('银色人形机器人概念图','Concept render of a silver humanoid robot')}" src="assets/hero-2117.webp"></picture>
 <div class="wrap intro">
 <div class="kicker">ROBOTICS &amp; EMBODIED AI</div>
 <h1>${t('程术 <small>Shu Cheng</small>','Shu Cheng <small>程术</small>')}</h1>
 <h2>${t('具身智能算法工程师 <i></i> 中国科学院大学博士','Embodied AI Engineer <i></i> PhD from UCAS')}</h2>
 <p>${t('我在上海研发服务机器人，曾在复旦大学和香港科技大学从事博士后研究。从博士阶段至今，我积累了 8 年以上的机器学习研究与工程实践经验。','I build service robots in Shanghai. I have over eight years of experience in machine learning, including postdoctoral research at Fudan University and HKUST.')}</p>
 <p>${t('我研究视觉语言动作模型（VLA）、世界模型和世界动作模型（WAM）。我独立搭建了包含 50 项操作任务的 RoboTwin 2.0 评测环境，部署并评测了 <strong>19 个 VLA/WAM 模型</strong>，比较任务成功率、场景泛化能力和 GPU 需求。','I study vision-language-action (VLA) models, world models and world action models (WAMs). I set up the 50-task RoboTwin 2.0 benchmark, then deployed and evaluated <strong>19 VLA/WAM models</strong>, comparing success rates, generalization and GPU requirements.')}</p>
 <p>${t('我的工作还包括机械臂操作、人形机器人运动控制，以及商用机器人的目标检测与实例分割。我在 MuJoCo 和 Isaac Lab 中验证运动策略，并通过 ROS 2 将视觉算法接入真机。','I test robot arm and humanoid control policies in MuJoCo and Isaac Lab. My vision work covers object detection, instance segmentation and ROS 2 integration on service robots.')}</p>
 ${motto}
 <div class="actions"><a class="btn primary" href="${go('projects')}">${t('查看项目','View projects')}${icon('next',18)}</a><button class="btn play" data-play>${icon('play',17)}${t('G1 仿真演示','G1 simulation')}<span>${t('23 秒','23s')}</span></button></div>
 <div class="social">${social.map(([n,u])=>linkOut(u,n)).join('')}</div></div>
 </section>`}
const featureCopy={
 g1:[['宇树 G1 全身动作迁移','Unitree G1 motion transfer'],['把单目视频中的舞步映射到 29 个关节，在 Isaac Lab 和 MuJoCo 中交叉验证。','I retargeted dance video to 29 joints and evaluated the motion in Isaac Lab and MuJoCo.'],['运动控制','Motion control']],
 robotwin:[['RoboTwin 双臂操作评测','RoboTwin policy evaluation'],['在包含 50 项操作任务的 RoboTwin 2.0 环境中，比较 19 个 VLA/WAM 模型的任务表现与 GPU 需求。','I compared the performance and GPU needs of 19 VLA/WAM models using RoboTwin 2.0’s 50-task suite.'],['具身智能','Embodied AI']],
 pipes:[['高层建筑供水管网泄漏检测','Leak detection in high-rises'],['用水力仿真数据预训练模型，再用少量现场样本微调，现场泄漏检测 F1 达到 0.94。','A model pretrained on hydraulic simulations and tuned on field samples reached an F1 of 0.94 on site.'],['迁移学习','Sim-to-real']],
 vision:[['迎宾机器人端侧视觉','On-device robot vision'],['结合相机标定、人体朝向和停留时间，区分路过大厅的行人和停步等候的访客。','I used camera calibration, body orientation and dwell time to distinguish passersby from waiting visitors.'],['机器人视觉','Robot vision']],
 arm:[['MuJoCo 机械臂操作仿真','Robot arms in MuJoCo'],['在开盖和拾取投放场景中接入 π0.5 策略，验证物理交互和双相机渲染。','I integrated π0.5 into lid-opening and pick-and-place simulations and tested both camera views.'],['操作仿真','Manipulation']],
 fault:[['断层反演与地震序列建模','Faults and seismicity'],['用卷积网络研究测站位移与断层参数的关系，用 LSTM 分析三个地区的地震序列。','I used CNNs to study fault parameters and LSTMs to model earthquake sequences in three regions.'],['科学计算','Scientific computing']]
}
function tile(x,featured=false){
 const [title,desc,kind]=featureCopy[x.id]&&featured?featureCopy[x.id]:[x.title,x.desc,x.kind]
 return `<article class="tile">
 <a class="tileLink" href="${href(x)}"><div class="art">${cover(x,featured)}${x.id==='g1'?`<span class="timecode">${icon('play',13)} 0:23</span>`:''}</div>
 <div class="tileText"><div class="meta"><span>${esc(txt(kind))}</span><time>${span(x)}</time></div>
 <h3>${esc(txt(title))}${icon('arrow',20)}</h3><p>${esc(txt(desc))}</p></div></a>
 ${featured?'':`<div class="tileBottom">${tagList(x.tags,3)}${x.links.length?linkOut(x.links[0][2],x.links[0][2].includes('github.com')?'GitHub':t('资料','Link')):''}</div>`}
 </article>`
}
function sectionHead(key,enTitle,target=''){
 return `<div class="sectionHead"><h2>${label(key)}${en?'':`<small>${enTitle}</small>`}</h2>${target?`<a class="more" href="${go(target)}">${t('全部项目','All projects')}${icon('next',17)}</a>`:''}</div>`
}
const featuredIds=['g1','robotwin','pipes','vision','arm','fault']
function selectedProjects(){
 const arrow=(n,name,svg)=>`<button type="button" class="slideArrow" data-step="${n}" aria-label="${name}" aria-controls="projectRail">${icon(svg,21)}</button>`
 return `<section class="wrap featured" aria-label="${label('featured')}" aria-roledescription="${t('轮播','carousel')}">
 ${sectionHead('featured','SELECTED WORK','projects')}
 <div class="showcase">
  <div id="projectRail" class="projectRail">${featuredIds.map(id=>tile(byId[id],true)).join('')}</div>
  <div class="slideNav">
   ${arrow(-1,t('上一组项目','Previous projects'),'back')}
   <div class="slidePages"></div>
   ${arrow(1,t('下一组项目','Next projects'),'next')}
   <span class="slideStatus" aria-live="polite" aria-atomic="true"></span>
  </div>
 </div></section>`
}
let firstProject=0,showcaseSize
function setupShowcase(){
 const rail=$('#projectRail'),box=rail.parentElement,pages=box.querySelector('.slidePages')
 const cards=[...rail.children],status=box.querySelector('.slideStatus')
 let perPage=0,current=-1,drag=null,settle
 const stride=()=>cards[perPage].getBoundingClientRect().left-cards[0].getBoundingClientRect().left||rail.clientWidth||1
 const range=i=>{
  const first=i*perPage+1,last=Math.min(first+perPage-1,cards.length)
  const span=first===last?first:first+'–'+last
  return t(`第 ${span} 个项目，共 ${cards.length} 个`,`Projects ${span} of ${cards.length}`)
 }
 function select(i){
  if(i===current)return
  current=i
  firstProject=i*perPage
  Array.from(pages.children).forEach((b,j)=>b.setAttribute('aria-current',String(i===j)))
  status.textContent=range(i)
 }
 function move(i,animate=true){
  clearTimeout(settle)
  const count=pages.children.length
  i=(i+count)%count
  const smooth=animate&&Math.abs(current-i)===1&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  rail.scrollTo({left:i*stride(),behavior:smooth?'smooth':'instant'})
  select(i)
 }
 function resize(){
  const size=Number(getComputedStyle(rail).getPropertyValue('--columns'))||1
  const restoreDot=pages.contains(document.activeElement)
  const focused=cards.findIndex(c=>c.contains(document.activeElement))
  if(size!==perPage){
   perPage=size
   current=-1
   cards.forEach((card,j)=>card.toggleAttribute('data-start',j%size===0))
   pages.innerHTML=Array.from({length:Math.ceil(cards.length/size)},(_,j)=>
    `<button type="button" data-page="${j}" aria-controls="projectRail" aria-label="${range(j)}"></button>`).join('')
  }
  move(Math.floor((focused<0?firstProject:focused)/size),false)
  if(restoreDot)pages.children[current].focus({preventScroll:true})
 }
 resize()
 showcaseSize=new ResizeObserver(resize)
 showcaseSize.observe(rail)
 box.querySelector('.slideNav').onclick=e=>{
  const b=e.target.closest('button')
  if(b)move(b.hasAttribute('data-step')?current+Number(b.dataset.step):Number(b.dataset.page))
 }
 // Announce only settled swipes, never the intermediate frames of a smooth scroll.
 function syncPosition(){
  if(!drag&&rail.isConnected)select(Math.max(0,Math.min(pages.children.length-1,Math.round(rail.scrollLeft/stride()))))
 }
 rail.addEventListener('scroll',()=>{
  clearTimeout(settle)
  settle=setTimeout(syncPosition,100)
 },{passive:true})
 box.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
  const step={ArrowLeft:-1,ArrowRight:1}[e.key]
  if(!step)return
  e.preventDefault()
  move(current+step)
  if(rail.contains(e.target))cards[firstProject].querySelector('a').focus({preventScroll:true})
  else if(pages.contains(e.target))pages.children[current].focus({preventScroll:true})
 }
 // Touch and trackpads use native scrolling. Only capture the mouse after a horizontal drag.
 rail.ondragstart=e=>e.preventDefault()
 rail.onpointerdown=e=>{
  if(e.pointerType==='mouse'&&e.button===0&&!e.ctrlKey&&!e.metaKey)drag={x:e.clientX,y:e.clientY,start:rail.scrollLeft,page:current}
 }
 rail.onpointermove=e=>{
  if(!drag||e.pointerType!=='mouse')return
  if(!(e.buttons&1)){release(e);return}
  const dx=e.clientX-drag.x
  if(!rail.hasPointerCapture(e.pointerId)){
   if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(e.clientY-drag.y))return
   rail.setPointerCapture(e.pointerId)
   rail.classList.add('sliding')
  }
  rail.scrollLeft=drag.start-dx
 }
 function release(e){
  if(!drag)return
  const {x,page}=drag
  drag=null
  if(!rail.classList.contains('sliding'))return
  rail.classList.remove('sliding')
  const dx=x-e.clientX
  const delta=e.type==='pointerup'&&Math.abs(dx)>Math.min(65,rail.clientWidth*.15)?Math.sign(dx):0
  move(Math.max(0,Math.min(page+delta,pages.children.length-1)))
 }
 rail.onpointerup=rail.onpointercancel=rail.onlostpointercapture=release
 rail.onpointerleave=e=>{if(!rail.hasPointerCapture(e.pointerId))release(e)}
}
function home(){return hero()+selectedProjects()+`
 <section class="wrap history" id="history">${sectionHead('history','TIMELINE')}${tools('home')}<div id="results"></div></section>`}
function titleBlock(k,copy){return `<div class="pageHead"><span class="kicker">${({projects:'PROJECTS',experience:'EXPERIENCE',papers:'RESEARCH',articles:'WRITING',about:'ABOUT ME'})[k]}</span><h1>${label(k)}</h1><p>${txt(copy)}</p></div>`}
function listPage(k){
 const descriptions={
  projects:['从人形机器人动作迁移、端侧感知，到智能管网和科学计算。','Humanoid motion, on-device vision, infrastructure monitoring and scientific computing.'],
  experience:['从计算机与经济学到地球物理，再到机器人研发。','From computer science and economics to geophysics and robotics.'],
  papers:['期刊论文、会议报告、在审工作与专利申请。','Journal articles, conference presentations, manuscripts under review and a patent application.'],
  articles:['记录工程实践中可以复用的步骤与排查方法。','Practical notes on building systems and diagnosing problems.']
 }
 return `<section class="wrap page">${titleBlock(k,descriptions[k])}${k==='articles'?'':tools(k)}<div id="results"></div></section>`
}
function articleListing(){
 return articles.map(e=>{
  const isWave=e.id==='g1-wave'
  const artwork=isWave?waveCover():`<div class="terminal"><b>$</b> ssh user@host<br><b>~</b> hostname<br>ubuntu<span></span></div>`
  return `<a href="${href(e)}" class="articleLink">${artwork}<div><div class="meta">${date(e.from)} · ${isWave?'Unitree G1 / DDS Router':'Ubuntu / SSH'}</div><h2>${txt(e.title)}</h2><p>${txt(e.desc)}</p><span class="more">${t('阅读全文','Read article')}${icon('next',17)}</span></div></a>`
 }).join('')
}
let k='home',item=null,filter='all',year='all',q='',reverse=false,expanded=false
function allFor(page){return page==='home'?records:pages[page]||[]}
function categories(page){
 if(page==='home')return ['all','experience','projects','papers','articles']
 if(page==='experience')return ['all','job','education']
 if(page==='projects')return ['all','robot','ml','science','misc','source']
 return ['all','已发表','已录用','在审','会议','专利申请'].filter(c=>c==='all'||research.some(x=>x.kind[0]===c))
}
function groupName(name){
 if(labels[name])return label(name)
 return txt(research.find(x=>x.kind[0]===name)?.kind||[name,name])
}
function match(e,c){
 if(c==='all')return true
 if(k==='home')return c===e.group
 if(k==='experience')return c==='education'?e.kind[0]==='教育':e.kind[0]!=='教育'
 if(k==='projects')return c==='source'?e.links.length>0:e.area===c
 return c===e.kind[0]
}
function years(e){
 if(e.group!=='experience'&&!e.to)return [e.from.slice(0,4)]
 const start=+e.from.slice(0,4),end=e.to==='present'?2026:+(e.to||e.from).slice(0,4)
 return Array.from({length:end-start+1},(_,i)=>String(end-i))
}
function tools(page){
 const list=allFor(page)
 const ys=[...new Set(list.filter(e=>match(e,filter)).flatMap(years))].sort().reverse()
 if(!ys.includes(year))year='all'
 const categoriesHtml=categories(page).map(c=>`<button data-filter="${c}" aria-pressed="${c===filter}">${groupName(c)}</button>`).join('')
 return `<div class="controls"><div class="choices" role="group" aria-label="${t('分类','Category')}">${categoriesHtml}</div>
 <div class="options"><label class="year">${icon('year',16)}<select aria-label="${t('年份','Year')}" id="year"><option value="all">${t('全部年份','All years')}</option>${ys.map(y=>`<option ${year===y?'selected':''} value="${y}">${y}</option>`).join('')}</select>${icon('down',14)}</label>
 <button id="sort" class="sort" aria-label="${reverse?t('当前最早优先，切换至最新优先','Oldest first, switch to newest first'):t('当前最新优先，切换至最早优先','Newest first, switch to oldest first')}">${icon(reverse?'asc':'sort',18)}</button></div></div>
 <div class="lookup"><span id="count" role="status"></span><label class="search">${icon('search',16)}<input id="search" aria-label="${t('搜索记录','Search records')}" type="search" value="${esc(q)}" placeholder="${t('搜索项目、机构或技术','Search records')}"></label></div>`
}
function timelineRow(e){
 const kind=e.group==='experience'?txt(e.kind):e.group==='papers'?txt(e.kind):label(e.group)
 return `<article class="timelineRow" data-type="${e.group}">
 <time>${span(e)}</time>
 <div class="track"><i></i></div>
 <a href="${href(e)}" class="timelineInfo"><div class="infoTop"><span class="badge">${icon(e.group==='projects'?'project':e.group==='papers'?'paper':e.group==='articles'?'article':e.kind[0]==='教育'?'experience':'work',15)}${esc(kind)}</span><span class="subtitle">${esc(txt(e.sub))}</span></div>
 <h3>${esc(txt(e.title))}</h3><p>${esc(txt(e.desc))}</p>${icon('arrow',19)}</a>
 </article>`
}
function filtered(){
 const terms=q.toLowerCase().trim().split(/\s+/)
 const chosen=allFor(k).filter(e=>match(e,filter)&&(year==='all'||years(e).includes(year))&&terms.every(tok=>[e.title,e.sub,e.tags,e.kind,e.body,e.desc,e.from,e.metrics].flat(2).join(' ').toLowerCase().includes(tok)))
 chosen.sort((a,b)=>(reverse?1:-1)*a.from.localeCompare(b.from))
 return chosen
}
function result(){
 const out=$('#results')
 if(!out)return
 if(k==='articles'){out.innerHTML=articleListing();return}
 let list=filtered()
 const limit=k==='home'&&!expanded&&!q&&year==='all'&&filter==='all'?9:list.length
 $('#count').textContent=t(`共 ${list.length} ${k==='projects'?'个项目':'条记录'}`,`${list.length} ${k==='projects'?(list.length===1?'project':'projects'):(list.length===1?'record':'records')}`)
 if(!list.length){out.innerHTML=`<div class="empty"><p>${t('没有匹配的记录。','No matching records.')}</p><button class="more" data-reset>${t('清除筛选条件','Clear filters')}</button></div>`;return}
 out.innerHTML=k==='projects'?`<div class="tiles">${list.map(e=>tile(e)).join('')}</div>`:`<div class="timeline">${list.slice(0,limit).map(timelineRow).join('')}</div>`+(list.length>limit?`<button class="load" data-expand>${t('展开其余 '+(list.length-limit)+' 条记录','Show '+(list.length-limit)+' more')}${icon('down',16)}</button>`:'')
}
function setFilters(reset=false){
 if(reset){year=filter='all';q='';reverse=false;expanded=false}
 if(!$('#results'))return
 const old=$('.controls')
 if(old){$('.lookup').remove();old.outerHTML=tools(k)}
 result()
}
function movie(auto=false){
 return `<figure class="movie"><video ${auto?'autoplay muted':''} controls playsinline preload="none" poster="assets/whip.jpg" src="assets/whip.mp4" aria-label="${t('Whip 舞段，双仿真器对比','Whip motion in two simulators')}"></video>
 <figcaption>${t('Whip 舞段仿真回放，左侧为 Isaac Lab，右侧为 MuJoCo。','Whip simulation. Isaac Lab on the left and MuJoCo on the right.')}</figcaption></figure>`
}
function openDemo(){
 const d=$('#demo')
 d.innerHTML=`<div class="demoTitle"><h2 id="demoHeading">${t('宇树 G1 · 双仿真对比','Unitree G1 · Simulation comparison')}</h2><button data-close aria-label="${t('关闭','Close')}">${icon('close')}</button></div>${movie(true)}<a class="more" href="${href(byId.g1)}">${t('查看实验条件与结果','See the experiment and results')}${icon('next',17)}</a>`
 d.showModal()
}
function chart(){
 return `<section class="experiment"><h2>${t('扰动下的稳定收尾次数','Stable finishes under perturbation')}</h2><p>${t('每组独立进行 64 次仿真，可切换扰动条件比较两套策略。','Each group ran 64 simulations. Choose a disturbance to compare the policies.')}</p>
 <div class="conditions">${[['轻微起步扰动','Mild start'],['中途扰动','Mid-motion'],['三倍中途扰动','3× mid-motion']].map((pair,i)=>`<button data-trial="${i}">${txt(pair)}</button>`).join('')}</div>
 <div id="chart" aria-live="polite"></div>
 <details><summary>${t('如何判断稳定收尾？','How is a stable finish defined?')}</summary><p>${t('全程未倒，最后 0.5 秒内双脚同时承重的采样占比达到 90%，骨盆平均速率低于 0.15 米/秒，躯干最大倾角小于 15°。动作跟踪误差单独统计。','No fall throughout. During the final 0.5 seconds, both feet carry load for at least 90% of samples, mean pelvis speed is below 0.15 m/s and maximum torso tilt is below 15°. Motion tracking error is measured separately.')}</p></details></section>`
}
function plot(i){
 document.querySelectorAll('[data-trial]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.trial===i))
 $('#chart').innerHTML=trials[i].map((pair,j)=>`<section><strong>${j?'MuJoCo · ONNX':'Isaac Lab · PyTorch'}</strong>${pair.map((n,l)=>`<div class="barGraph"><span>${l?t('优化后','Updated'):t('原策略','Baseline')}</span><div><i style="width:${100*n/64}%"></i></div><b>${n} / 64</b></div>`).join('')}</section>`).join('')
}
const related={
 g1:['robotwin','arm'],robotwin:['arm','vision','zhonglu'],arm:['robotwin','inspect'],vision:['inspect','zhonglu'],inspect:['vision','arm'],pipes:['hkust','iahr-br','fusion','transfer','patent','review'],leak:['pipes','review'],wsi:['fudan'],lattice:['percolation'],spring:['karst'],fault:['sichuan','wenchuan','california'],thesis:['phd','sun','karst'],zhonglu:['vision','robotwin','arm','inspect'],hkust:['pipes','review','iahr-br'],sustech:['esg'],polyu:['finance'],fudan:['wsi'],phd:['thesis','lattice','sun','karst','sichuan']
}
function detail(e){
 if(e.id==='ssh')return sshPage()
 if(e.id==='g1-wave')return renderWaveGuide(e)
 const other=(related[e.id]||Object.keys(related).filter(id=>related[id].includes(e.id))).map(id=>byId[id]).filter(Boolean)
 const isG=e.id==='g1',isProject=e.group==='projects',visual=isProject&&!isG
 return `<article class="wrap page detail">
 <div class="detailNav"><a class="more" href="${go(e.group)}">${icon('back',17)}${label(e.group)}</a><button class="more" data-copy>${icon('link',17)}${t('复制链接','Copy link')}</button></div>
 <div class="detailIntro ${visual?'paired':''}">
 <div><div class="meta"><span>${esc(txt(e.kind))}</span><time>${span(e)}</time></div>
 <h1>${esc(txt(e.title))}</h1><div class="affil">${esc(txt(e.sub))}</div><p class="lead">${esc(txt(e.desc))}</p>${tagList(e.tags)}</div>
 ${visual?`<div class="art">${cover(e,true)}</div>`:''}</div>
 ${isG?movie():''}
 ${e.metrics.length?`<dl class="metrics">${e.metrics.map(([v,zh,eng])=>`<div><dt>${esc(t(zh,eng))}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`:''}
 ${methodGraphic(e.id)}
 <div class="prose">${e.body.map(v=>`<p>${esc(txt(v))}</p>`).join('')}</div>
 ${isG?chart():''}
 ${e.links.length?`<div class="resources">${e.links.map(([zh,eng,url])=>linkOut(url,t(zh,eng))).join('')}</div>`:''}
 ${other.length?`<section class="related"><h2>${t('延伸阅读','Related work')}</h2>${other.map(x=>`<a href="${href(x)}">${esc(txt(x.title))}${icon('next',17)}</a>`).join('')}</section>`:''}
 </article>`
}
function about(){
 const skills=[
  ['机器人学习','Robot learning','VLA / WAM · '+t('世界模型','World models')+' · RoboTwin 2.0 · π0.5','robotwin'],
  ['运动控制与仿真','Motion control','Isaac Lab · MuJoCo · ONNX · ROS 2 · '+t('强化学习 · 动作重定向','Reinforcement learning · Motion retargeting'),'g1'],
  ['视觉与多模态','Multimodal vision','OpenCV · Qwen3-VL · SAM 2.1 · '+t('目标检测 · 实例分割 · 相机标定','Object detection · Instance segmentation · Calibration'),'vision'],
  ['自然语言处理','Natural language processing','Transformer · FinBERT · LLM · '+t('提示词设计 · 主题建模','Prompt design · Topic modeling'),'esg'],
  ['科学机器学习','Scientific ML','CNN · LSTM · VAE · Sim-to-Real · '+t('迁移学习 · 物理约束建模','Transfer learning · Physics-informed learning'),'pipes'],
  ['工程工具','Engineering tools','Python · PyTorch · NumPy · pandas · SQL · Linux · Git','arm']
 ]
 return `<div class="wrap page about">${titleBlock('about',['我是程术，一名在上海研发商用机器人的具身智能算法工程师。我在中国科学院大学获得固体地球物理学博士学位，曾在复旦大学和香港科技大学从事博士后研究，也曾在香港理工大学参与跨学科研究。在 8 年多的机器学习研究与实践中，我一直关注模型如何适应真实环境，从分析传感器数据到让机器人看清物体、选择动作并稳定执行。','I’m Shu Cheng, an embodied AI engineer building commercial robots in Shanghai. I earned my PhD in solid Earth geophysics at the University of Chinese Academy of Sciences, held postdoctoral positions at Fudan University and the Hong Kong University of Science and Technology, and conducted interdisciplinary research at The Hong Kong Polytechnic University. For over eight years, I’ve studied how machine learning works in real settings, from interpreting sensor data to helping robots identify objects, choose actions and execute them reliably.'])}
 ${motto}
 <section><h2>${t('具身智能模型与机器人学习','Embodied AI and robot learning')}</h2>
 <p>${t('为了给客房巡检机器人选择操作策略，我独立搭建了包含 50 项双臂操作任务的 RoboTwin 2.0 评测环境，部署并评测了 19 个视觉语言动作模型（VLA）和世界动作模型（WAM），其中包括 π0.5、VLAct、OpenWAM、SmolVLA、FastWAM、Efficient-WAM 和 Zero-WAM。','To select a manipulation policy for a hotel room inspection robot, I set up the RoboTwin 2.0 benchmark with 50 bimanual tasks. I deployed and evaluated 19 vision-language-action (VLA) and world action models (WAM), including π0.5, VLAct, OpenWAM, SmolVLA, FastWAM, Efficient-WAM and Zero-WAM.')}</p>
 <p>${t('我比较了不同模型的任务成功率、跨场景泛化能力和 GPU 需求。部分模型只提供了少数任务的权重，因此我把完整评测、部分任务实测和论文报告的结果分开记录，注明每组实验的任务数与回合数。','I compared success rates, generalization across scenes and GPU requirements. Some models had weights for only a few tasks, so I distinguished full runs, partial tests and published results, recording the task and episode counts for each comparison.')}</p>
 <p>${t('在 MuJoCo 中，我搭建了机械臂开盖和物品拾放场景，验证了接触过程与双相机视角，并接入控制器和 π0.5 策略，观察机器人如何根据视觉输入调整动作。','In MuJoCo, I built scenes for opening a lid and picking up and placing objects. I verified contact dynamics and two camera views, then integrated a controller and the π0.5 policy to study how the arm responds to visual input.')}</p>
 <a class="more" href="${href(byId['robotwin'])}">${t('查看 RoboTwin 评测方法','Explore the RoboTwin benchmark')}${icon('next',17)}</a></section>
 <section><h2>${t('人形机器人运动控制与强化学习','Humanoid motion control and reinforcement learning')}</h2>
 <p>${t('我将单目视频中的舞步映射到宇树 G1 的 29 个关节。机器人在仿真中能跟上舞步，却容易在起步和收尾时失去平衡。我根据支撑脚的位置重新设计过渡动作，在 Isaac Lab 中用强化学习训练跟踪策略，再通过 ONNX 将策略迁移到 MuJoCo，比较两套仿真环境中的跟踪误差和抗扰动能力。','I retargeted dance steps from a single video to 29 joints on the Unitree G1. The simulated robot could follow the steps but often lost its balance at the start and finish. I redesigned the transitions around the supporting foot, trained a tracking policy with reinforcement learning in Isaac Lab and transferred it to MuJoCo via ONNX to compare tracking errors and responses to disturbances.')}</p>
 <p>${t('在真机上，我打通了 GPU 服务器与 G1 板载计算机之间的跨网段通信。服务器下发动作任务并接收状态反馈，板载程序负责执行和异常保护。G1 完成了连续 50 次挥手。优化执行流程后，三轮测试中，从服务器发令到收到右肘开始运动的反馈，平均用时约 0.56 秒。','On the physical G1, I connected a GPU server and the onboard computer across subnets. The server sends tasks and receives state updates, while the onboard program executes motions and handles safety checks. The robot completed 50 consecutive waves. After I optimized the execution sequence, the time from sending a command to receiving the first sign of elbow motion averaged 0.56 seconds over three trials.')}</p>
 <a class="more" href="${href(byId['g1-wave'])}">${t('阅读 G1 远程挥手实测记录','Read the G1 remote control case study')}${icon('next',17)}</a></section>
 <section><h2>${t('机器人视觉感知与多模态理解','Robot perception and multimodal understanding')}</h2>
 <p>${t('我为商用服务机器人开发视觉算法，覆盖酒店迎宾、客房巡检和人机交互。在大堂，机器人需要判断谁在等候。我结合相机标定、距离估计、人体姿态、朝向和停留时间做判断。当前后两位访客站在同一位置时，系统需要识别人员变化，重新计时。','I develop perception algorithms for commercial service robots that greet guests and inspect hotel rooms. To tell who is waiting in a lobby, I combine camera calibration and distance estimates with body pose, orientation and dwell time. When a new guest takes the same spot, the robot needs to detect the change and restart the timer.')}</p>
 <p>${t('在物品识别与实例分割中，我用 Qwen3-VL 定位和识别目标，再用 SAM 2.1 提取每个物体的轮廓，离线分析图像和视频中的逐帧结果。在真机部署中，我负责多类别目标检测、人物属性与表情识别，并通过 ROS 2 联调，逐项核对视觉输出与下游模块收到的数据。','For object recognition and instance segmentation, I use Qwen3-VL to identify and locate items and SAM 2.1 to trace individual objects in images and video frames offline. On physical robots, I work on multi-class object detection, human attributes and facial expressions. I verify the ROS 2 integration by comparing perception outputs with the data received by downstream modules.')}</p>
 <a class="more" href="${href(byId['vision'])}">${t('查看迎宾机器人视觉项目','Explore the reception robot’s vision system')}${icon('next',17)}</a></section>
 <section><h2>${t('多模态融合与科学机器学习','Multimodal learning and AI for science')}</h2>
 <p>${t('我的学科背景横跨计算机科学、劳动经济学与地球物理学。读博期间，我用机器学习分析太阳黑子、泉流量和地震序列。在复旦大学，我研究病理图像块分类与细胞分布。在香港理工大学，我分析新闻主题与股价波动的关系。我也有处理大规模非结构化文本和微调大语言模型的经验。','My academic background spans computer science, labor economics and geophysics. During my PhD, I modeled sunspot activity, spring discharge and earthquake sequences. At Fudan, I classified tissue patches in pathology slides and studied cell distributions. At PolyU, I examined how news topics related to stock price movements. I have also processed large collections of unstructured text and fine-tuned large language models.')}</p>
 <p>${t('在香港科技大学，我主导香港创新及科技基金（ITF）资助的智能管网项目算法研究，并负责对接政府和企业合作伙伴。真实漏水样本很少，我先用水力仿真数据预训练模型，再用少量现场传感器数据微调。在一栋高层住宅的现场测试中，泄漏检测的 F1 分数达到 0.94。','At HKUST, I led algorithm research for a smart water network project funded by Hong Kong’s Innovation and Technology Fund (ITF) and worked with government and industry partners. Because real leaks were rare, I pretrained the model on hydraulic simulations and fine-tuned it on a small set of field sensor readings. It achieved an F1 score of 0.94 in a high-rise residential building.')}</p>
 <a class="more" href="${href(byId['pipes'])}">${t('查看管网泄漏检测项目','Explore the leak detection project')}${icon('next',17)}</a></section>
 <section><h2>${t('我关注的研究问题','Research questions')}</h2>
 <p>${t('当物品位置、光照或接触条件改变时，机器人能否根据视觉、语言和物理反馈预测下一步动作的结果？我关注如何用世界模型学习这些变化，让操作策略在新场景中及时调整，并把仿真中学到的动作可靠地迁移到真机。','When an object moves, the lighting changes or a gripper makes unexpected contact, can a robot use vision, language and physical feedback to predict the outcome of its next action? I’m interested in how world models can help policies adapt to unfamiliar scenes and transfer skills from simulation to real robots.')}</p>
 <a class="more" href="${go('experience')}">${t('查看工作与教育时间轴','Explore my career and education')}${icon('next',17)}</a></section>
 <section><h2>${t('技术方向','Technical focus')}</h2>${skills.map(([a,b,s,id])=>`<a class="skill" href="${href(byId[id])}"><strong>${t(a,b)}</strong><span>${s}</span>${icon('arrow',17)}</a>`).join('')}</section>
 <section><h2>${t('语言与资格','Languages & qualifications')}</h2><p>${t('普通话为母语，英语可用于商务沟通，粤语可用于基础交流。','Native Mandarin, business English and conversational Cantonese at a basic level.')}</p><p>${t('大学英语六级 · 普通话二级甲等 · C2 驾驶证','CET-6 · Mandarin Level 2-A · C2 driving licence')}</p></section>
 <section><h2>${t('联系我','Get in touch')}</h2><div class="resources">${linkOut('mailto:cheng.shu228@mail.com','cheng.shu228@mail.com')}${social.map(([name,url])=>linkOut(url,name)).join('')}</div></section></div>`
}
function theme(){
 const b=$('#theme')
 document.documentElement.toggleAttribute('data-dark',dark)
 b.innerHTML=icon(dark?'sun':'moon',20);b.setAttribute('aria-label',dark?t('浅色模式','Light mode'):t('深色模式','Dark mode'))
 $('meta[name="theme-color"]').content=dark?'#070e1a':'#ffffff'
}
function render(reset=false){
 showcaseSize?.disconnect()
 if(reset)firstProject=0
 const route=location.hash.slice(1)||direct||'home'
 let [page,id]=route.split('/')
 if(articles.some(e=>e.id===page)){id=page;page='articles'}
 if(direct&&page==='articles'&&typeof waveCover!=='function'){
  location.replace(new URL(go(id||'articles'),document.baseURI))
  return
 }
 k=navKeys.includes(page)?page:'home'
 item=pages[k]?.find(x=>x.id===id)
 if(reset){filter=year='all';q='';reverse=false;expanded=false}
 const chosen=item?txt(item.title):k==='home'?t('具身智能与机器人','Robotics & Embodied AI'):label(k)
 document.title=t('程术 Shu Cheng','Shu Cheng')+' · '+chosen
 document.documentElement.lang=t('zh-CN','en')
 $('#nav').innerHTML=navKeys.map(v=>`<a ${v===k?'aria-current="page"':''} href="${go(v)}">${label(v)}</a>`).join('')
 $('#nav').ariaLabel=t('主导航','Main navigation')
 $('#language').innerHTML=icon('globe',17)+t('EN','中');$('#language').ariaLabel=t('English','简体中文')
 $('#menu').ariaLabel=t('导航菜单','Navigation menu')
 $('#octo').href=github;$('#octo').innerHTML=icon('github',21)
 $('#toplink').innerHTML=t('回到顶部','Back to top')+icon('up',15)
 theme();menu(false)
 $('main').innerHTML=item?detail(item):k==='home'?home():k==='about'?about():listPage(k)
 if(!item&&k==='home')setupShowcase()
 if(!item)result()
 if(item?.id==='g1')plot(0)
}
const menuButton=$('#menu'),nav=$('#nav')
function menu(open,focus=false){
 nav.classList.toggle('open',open)
 menuButton.setAttribute('aria-expanded',open)
 menuButton.innerHTML=icon(open?'close':'menu',21)
 if(focus)(open?nav.querySelector('a'):menuButton).focus()
}
menuButton.onclick=event=>{event.stopPropagation();menu(!nav.classList.contains('open'),true)}
document.addEventListener('keydown',ev=>{
 if(!nav.classList.contains('open'))return
 if(ev.key==='Escape'){ev.preventDefault();menu(false,true)}
 if(ev.key==='Tab'){
  const nodes=[...nav.querySelectorAll('a'),menuButton],i=nodes.indexOf(document.activeElement)
  ev.preventDefault();nodes[(i+(ev.shiftKey?-1:1)+nodes.length)%nodes.length].focus()
 }
})
matchMedia('(max-width: 970px)').addEventListener('change',()=>menu(false))
$('#language').onclick=()=>{en=!en;try{localStorage.setItem('shu-locale',en?'en':'zh')}catch{}render()}
$('#theme').onclick=()=>{dark=!dark;try{localStorage.setItem('shu-technical-theme',dark?'dark':'light')}catch{}theme()}
$('#toplink').onclick=()=>{scrollTo(0,0);$('.brand').focus()}
const demo=$('#demo')
demo.addEventListener('close',()=>{demo.innerHTML=''})
demo.onclick=ev=>{if(ev.target===demo||ev.target.closest('[data-close]'))demo.close()}
document.addEventListener('click',async ev=>{
 const el=ev.target.closest('button,a')
 if(nav.classList.contains('open')&&!ev.target.closest('#menu'))menu(false)
 if(!el)return
 if(el.hasAttribute('data-play'))openDemo()
 if(el.dataset.filter){
  filter=el.dataset.filter;year='all';expanded=false
  setFilters();[...document.querySelectorAll('[data-filter]')].find(m=>m.dataset.filter===filter)?.focus({preventScroll:true})
 }
 if(el.id==='sort'){reverse=!reverse;setFilters();$('#sort').focus({preventScroll:true})}
 if(el.hasAttribute('data-reset'))setFilters(true)
 if(el.hasAttribute('data-expand')){expanded=true;result();document.querySelectorAll('.timelineInfo')[9]?.focus({preventScroll:true})}
 if(el.dataset.trial!==undefined)plot(Number(el.dataset.trial))
 if(el.hasAttribute('data-copy')){
  try{await navigator.clipboard.writeText(location.href);el.innerHTML=icon('check',17)+t('已复制','Copied')}
  catch{let field=document.createElement('input');field.className='linkField';field.readOnly=true;field.value=location.href;field.ariaLabel=t('项目地址','Project link');el.replaceWith(field);field.select()}
 }
 if(el.tagName==='A'&&el.href===location.href&&el.closest('header,footer')){ev.preventDefault();scrollTo(0,0)}
})
document.addEventListener('change',e=>{if(e.target.id==='year'){year=e.target.value;result()}})
document.addEventListener('input',e=>{if(e.target.id==='search'){q=e.target.value;result()}})
window.addEventListener('hashchange',()=>{if(demo.open)demo.close();render(true);scrollTo(0,0);$('main').focus({preventScroll:true})})
window.addEventListener('pagehide',()=>{if(demo.open)demo.close()})
render(true)
function methodGraphic(id){
 const flows={
  vision:[['一次观测如何传到下游','Following a single observation'],[['视觉测试台','Vision bench'],['ROS 2 消息','ROS 2 message'],['下游接收端','Receiving service']],['逐项核对同一条观测，区分视觉识别误差与消息传递问题。','Comparing fields at each step separates recognition errors from transport issues.']],
  robotwin:[['一轮完整评测','One complete run'],[['50 项操作任务','50 tasks'],['2 种场景','2 conditions'],['各 10 回合','10 episodes each']],['标准场景与随机化场景共 1,000 回合。部分任务的实测结果单独统计。','Standard and randomized settings total 1,000 episodes. Partial runs are reported separately.']],
  pipes:[['关阀实验 · 传感器配置对比','Closed-valve test · sensor comparison'],[['仅压力 · 0.9851','Pressure · 0.9851'],['压力 + 流量 · 0.9924','Pressure + flow · 0.9924']],['增加流量信号后，F1 提高 0.0073。该对比用于评估额外传感器的部署价值。','Adding flow increased F1 by 0.0073. This comparison informed the decision on whether to install an extra sensor.']],
  inspect:[['人工标注线段的三项检查','Three checks on annotated lines'],[['轴线夹角','Angle'],['交点区间','Intersection range'],['手柄距离','Handle distance']],['分别检查手柄轴线与卡口的几何关系。没有有效标注时返回“未知”。','The test uses annotated handle and holder geometry. Without valid annotations the result is unknown.']],
  esg:[['从招聘文本到分类模型','From job descriptions to a classifier'],[['清洗原始文本','Clean text'],['模型标注与人工复核','Label and review'],['微调 FinBERT','Tune FinBERT']],['分类标签为环境、社会和非 ESG。','Labels cover environmental, social and non-ESG topics.']]
 }
 if(!flows[id])return ''
 const [heading,nodes,desc]=flows[id]
 const connector=id==='robotwin'?'<span aria-hidden="true">×</span>':icon('next',17)
 return `<section class="pathway"><h2>${txt(heading)}</h2><div>${nodes.map(n=>`<strong>${txt(n)}</strong>`).join(connector)}</div><p>${txt(desc)}</p></section>`
}
