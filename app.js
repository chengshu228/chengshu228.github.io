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
const social=[['GitHub',github],['LinkedIn','https://www.linkedin.com/in/shu-cheng-b7a490224/'],['ResearchGate','https://www.researchgate.net/profile/Shu-Cheng-18']]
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
 if(x.id==='wsi'||x.id==='arm'||x.id==='leak')return diagram(x.id)
 return ratio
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
const motto = '<div class="motto" lang="en">make it work, make it right, make it fast.</div>'
function hero(){return `<section class="hero">
 <picture><source media="(max-width:730px)" srcset="assets/hero-1000.webp"><source media="(max-width:1550px)" srcset="assets/hero-1680.webp"><img fetchpriority="high" alt="${t('银色人形机器人概念图','Concept render of a silver humanoid robot')}" src="assets/hero-2117.webp"></picture>
 <div class="wrap intro">
 <div class="kicker">ROBOTICS &amp; EMBODIED AI</div>
 <h1>${t('程术 <small>Shu Cheng</small>','Shu Cheng <small>程术</small>')}</h1>
 <h2>${t('具身智能算法工程师 <i></i> 中国科学院大学博士','Robotics Engineer <i></i> PhD from UCAS')}</h2>
 <p>${t('我在上海研发服务机器人，也研究人形机器人的运动控制。过去八年多，我用机器学习研究地震序列、分析病理图像、检测供水管网泄漏。如今，我关注机器人怎样从人的朝向和停留时间判断谁在等候，以及怎样从视频中学会一段舞步，在受到扰动后依然站稳。','I develop service robots in Shanghai and study humanoid motion control. For more than eight years, I’ve used machine learning to analyze earthquake records, classify pathology images and detect leaks in water networks. Today I use body orientation and dwell time to identify waiting visitors. I also test whether humanoids can keep their balance as they perform dance steps learned from video.')}</p>
 ${motto}
 <div class="actions"><a class="btn primary" href="${go('projects')}">${t('查看项目','View projects')}${icon('next',18)}</a><button class="btn play" data-play>${icon('play',17)}${t('G1 仿真演示','G1 simulation')}<span>${t('23 秒','23s')}</span></button></div>
 <div class="social">${social.map(([n,u])=>linkOut(u,n)).join('')}</div></div>
 </section>`}
const featureCopy={
 g1:[['宇树 G1 全身动作迁移','Unitree G1 motion transfer'],['把单目视频中的舞步映射到 29 个关节，在 Isaac Lab 和 MuJoCo 中交叉验证。','I retargeted dance video to 29 joints and evaluated the motion in Isaac Lab and MuJoCo.'],['运动控制','Motion control']],
 robotwin:[['RoboTwin 双臂操作评测','RoboTwin policy evaluation'],['在包含 50 项操作任务的评测环境中测试 13 个模型，比较任务表现与 GPU 需求。','I tested 13 models against a 50-task suite and compared GPU requirements for deployment.'],['具身智能','Embodied AI']],
 pipes:[['高层建筑供水管网泄漏检测','Leak detection in high-rises'],['用水力仿真数据预训练模型，再用少量现场样本微调，现场泄漏检测 F1 达到 0.94。','A model pretrained on hydraulic simulations and tuned on field samples reached an F1 of 0.94 on site.'],['迁移学习','Sim-to-real']]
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
function home(){return hero()+`<section class="wrap featured">${sectionHead('featured','SELECTED WORK','projects')}
 <div class="tiles">${['g1','robotwin','pipes'].map(k=>tile(byId[k],true)).join('')}</div></section>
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
  ['机器人与仿真','Robotics & simulation','RoboTwin · MuJoCo · Isaac Lab · ROS 2 · VLA / WAM · π0.5','robotwin'],
  ['视觉与多模态','Computer vision','OpenCV · ONNX · VLM · '+t('相机标定 · 目标与表情识别 · 传感器融合','Calibration · Detection · Sensor fusion'),'vision'],
  ['自然语言处理','Natural language processing','Transformer · FinBERT · LLM · '+t('提示词设计 · 主题建模','Prompt design · Topic modeling'),'esg'],
  ['科学机器学习','Scientific ML','CNN · LSTM · VAE · Sim-to-Real · '+t('迁移学习 · 物理约束建模','Transfer learning · Physics-informed learning'),'pipes'],
  ['工程工具','Engineering tools','Python · PyTorch · NumPy · pandas · SQL · Linux · Git','arm']
 ]
 return `<div class="wrap page about">${titleBlock('about',['程术，具身智能算法工程师，中国科学院大学博士，专业为固体地球物理学。','Shu Cheng, robotics engineer with a PhD in solid Earth geophysics from the University of Chinese Academy of Sciences.'])}
 ${motto}
 <section><h2>${t('在酒店大堂判断谁在等候','Recognizing a waiting guest')}</h2><p>${t('我在上海研发服务机器人。在酒店大堂，一位访客刚走开，另一位恰好站到了同一个位置。镜头里一直有人，但机器人该把这段时间算作一个人在等候吗？我先标定相机来估算人与机器人的距离，再结合人的朝向和停留时间判断对方是否在等候。一旦无法确认前后是同一个人，系统就重新计时。','I develop service robots in Shanghai. In a hotel lobby, one guest steps away just as another takes the same spot. The camera has seen someone there the entire time, but how long has the second guest actually waited? I combine calibrated distance estimates, body orientation and dwell time to identify waiting visitors. If the robot loses track of who is who, it restarts the timer.')}</p></section>
 <section><h2>${t('从时间序列到现场数据','From time series to field data')}</h2><p>${t('本科时我学计算机科学，硕士阶段转向劳动经济学。后来在中国科学院大学读博时，我开始用机器学习分析太阳黑子、泉流量和地震序列。我想知道，面对变化节奏完全不同的三类现象，模型分别需要回看多久的观测记录，才能更好地预测下一步变化？','I studied computer science and then labor economics before earning a PhD in solid Earth geophysics at the University of Chinese Academy of Sciences. My dissertation explored how much history a model needs to forecast changes in sunspot counts, spring discharge and seismic activity, three phenomena that unfold on very different timescales.')}</p>
 <p>${t('在复旦大学，我分析病理切片中的细胞分布。在香港理工大学，我研究新闻主题与股价波动的关系。到了香港科技大学，我负责智能管网项目的算法研究。真实漏水样本很少，我先用水力仿真数据训练模型，再用少量现场数据微调。在一栋高层住宅的现场测试中，泄漏检测的 F1 分数达到 0.94。','At Fudan University, I analyzed cell distributions in pathology slides. At Hong Kong Polytechnic University, I studied how news topics related to stock price movements. At the Hong Kong University of Science and Technology, I led algorithm research for a smart water systems project. With few examples of real leaks, I trained a model on hydraulic simulations and fine-tuned it on field data. It achieved an F1 score of 0.94 in a high-rise residential building.')}</p></section>
 <section><h2>${t('让人形机器人稳稳收尾','Helping a humanoid finish on balance')}</h2><p>${t('我也把在管网项目中积累的仿真经验带到了机器人研发中。把视频里的舞步映射到宇树 G1 的 29 个关节后，我发现机器人在仿真中能跟上部分舞步，却容易在起步和收尾时失去平衡。我根据支撑脚的位置重新设计了过渡动作，再用 Isaac Lab 和 MuJoCo 分别测试同一套策略，观察不同强度的扰动对动作跟踪和平衡的影响。','I now bring that experience with simulation to robotics. After mapping a dancer’s movements from video to the 29 joints of a Unitree G1, I saw that the simulated robot could follow parts of the routine but often lost its balance at the start or finish. I redesigned the transitions around the supporting foot and tested how well the same policy tracked the motion and kept its balance under different disturbances in Isaac Lab and MuJoCo.')}</p>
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
