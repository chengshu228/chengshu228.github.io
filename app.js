const {experience,research,articles}=portfolio
// Research owns these records. Also recognize older cached catalogs that filed them under projects.
const studies=portfolio.researchProjects||[]
function studyTopics(study){
 const detail=study.detail||{...portfolio.projects.find(p=>p.id===study.project),group:'studies'}
 return [...(study.dissertation?[study.dissertation]:[]),...(study.doctoralStudies||[]),detail,...(study.additionalStudies||[])]
}
const studyDetails=studies.flatMap(studyTopics)
const studyIds=new Set(studyDetails.map(x=>x.id))
const projects=portfolio.projects.filter(x=>!studyIds.has(x.id)&&!['leak','guide','spring','page'].includes(x.id))
const pages={experience,projects,papers:research,articles}
const byId=Object.fromEntries([...projects,...experience,...research,...articles,...studyDetails].map(x=>[x.id,x]))
// Show one entry per research project. The dissertation and related studies stay in the research section.
const timelineStudies=studies.map(study=>({...byId[study.project],study}))
const records=[...projects,...experience,...timelineStudies,...research,...articles]
const timelineGroup=e=>e.group==='studies'?'papers':e.group
const navKeys=['home','experience','projects','papers','articles','about']
const englishMonths='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
const articleAreas={
 cv:['计算机视觉','Computer Vision'],llm:['大语言模型','Large Language Models'],
 'vla-wam':['VLA/WAM','VLA/WAM'],agent:['Agent','Agent'],practice:['工程实践','Engineering Practice'],
 'frontier-science':['前沿科学研究','Frontier Science Research']
}
const labels={
  ...articleAreas,
  studies:['科研经历','Research Projects'],
  home:['首页','Home'],experience:['个人经历','Experience'],projects:['工程项目','Projects'],papers:['学术研究','Research'],articles:['技术文章','Articles'],about:['关于我','About'],
  all:['全部','All'],education:['教育','Education'],job:['工作与合作','Work & research'],
  robot:['机器人','Robotics'],science:['科学智能','AI for science'],ml:['视觉与语言','Vision & NLP'],misc:['其他','Other'],
  featured:['代表项目','Selected projects'],expertise:['核心技术','Core technologies'],history:['时间轴','Timeline']
}
let en=false,dark=true
try{en=localStorage.getItem('shu-locale')==='en';dark=localStorage.getItem('shu-technical-theme')!=='light'}catch{}
// A shared language takes precedence over the visitor's own saved preference.
function requestedLocale(){
 const lang=new URLSearchParams(location.search).get('lang')
 return lang==='en'||lang==='zh'?lang:null
}
const siteRoot=new URL('.',document.baseURI)
const baseTag=document.querySelector('base')
if(baseTag)baseTag.href=siteRoot.href
const initialLocale=requestedLocale()||(document.documentElement.lang==='en'?'en':document.body.dataset.route?'zh':null)
if(initialLocale)en=initialLocale==='en'
const t=(a,b)=>en?b:a,txt=p=>Array.isArray(p)?p[+en]:p,label=k=>txt(labels[k]||[k,k])
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const ln='target="_blank" rel="noopener noreferrer"'
const direct=document.body.dataset.route
const github='https://github.com/chengshu228'
// Clean paths can be read by link preview crawlers without running the app.
function pagePath(entry,section='home'){
 if(!entry)return section==='home'?'':section+'/'
 return (entry.group==='studies'?'projects':entry.group)+'/'+entry.id+'/'
}
function pageAddress(path,english=en){
 return new URL((english?'en/':'')+path,siteRoot).href
}
const localizedPath=path=>pageAddress(path.replace(/index\.html$/,''))
const go=key=>{
 const root=new URL(pageAddress(''))
 if(requestedLocale())root.searchParams.set('lang',en?'en':'zh')
 root.hash=key
 return root.href
}
const href=e=>e.group==='studies'?go('papers/study/'+e.id):e.group==='experience'&&e.kind[0]==='教育'?go('experience/education/'+e.id):localizedPath(e.group+'/'+e.id+'/index.html')
const onSite=x=>x.startsWith('#')?go(x.slice(1)):/^(?:articles|experience|projects|papers)\/[\w-]+\/(?:index\.html)?$/.test(x)?localizedPath(x):x
const linkOut=(url,name)=>`<a ${ln} href="${esc(onSite(url))}">${esc(name)}${icon('arrow',15)}</a>`
const social=[['GitHub',github],['LinkedIn','https://www.linkedin.com/in/shu-cheng-06986b335/']]
function date(d){
 if(!d)return ''
 if(d==='present')return t('至今','Present')
 const [year,month]=d.split('-')
 return month?t(year+'.'+month,englishMonths[+month-1]+' '+year):year
}
function span(x){
 if(x.applicationNumber&&x.from.includes('-'))return t(date(x.from)+' 申请','Filed '+date(x.from))
 return date(x.from)+(x.to?' – '+date(x.to):'')
}
function studyFullTitle(e){
 return txt((e.study||studies.find(s=>s.project===e.id))?.title||e.title)
}
// Project affiliations are explicit. A repository date alone does not identify a host.
const projectHost={
 g1:'zhonglu',vision:'zhonglu',arm:'zhonglu',inspect:'zhonglu',
 pipes:'hkust',esg:'sustech',finance:'polyu',wsi:'fudan',lattice:'phd',
 thesis:'phd',
 spectra:'fudan',fault:'phd',nlp:'phd'
}
const hostLabels={
 zhonglu:['中露科技','Zhonglu'],hkust:['香港科技大学','HKUST'],
 sustech:['南方科技大学','SUSTech'],polyu:['香港理工大学','PolyU'],
 fudan:['复旦大学','Fudan University'],phd:['中国科学院大学','UCAS'],
 personal:['个人项目','Personal project']
}
const studyRoles={
 pipes:['博士后 · 子课题负责人','Postdoc · Subproject lead'],
 esg:['研究参与人','Research Collaborator'],
 finance:['独立研究项目 · 核心参与人','Independent research project · Core contributor'],
 wsi:['博士后 · 国家级项目参与人','Postdoc · Contributor to a national research project'],
 lattice:['核心参与人','Core contributor'],thesis:['博士研究生 · 固体地球物理学','PhD student · Solid Earth Geophysics']
}
function projectOrg(e,full=false){
 const id=projectHost[e.id]
 if(!id||!['projects','studies'].includes(e.group))return ''
 const name=txt(byId[id]?.title||hostLabels[id])
 return `<span class="projectOrg" title="${esc(name)}">${esc(full?name:txt(hostLabels[id]))}</span>`
}
function projectRole(e,compact=false){
 const role=txt(e.role||studyRoles[e.id]||e.sub)
 return `<span class="projectRole">${esc(compact?role.split(' · ')[0]:role)}</span>`
}
function projectByline(e,study){
 const role=e.group==='projects'?projectRole(e):`<span class="subtitle">${esc(txt(studyRoles[e.id]||e.sub))}</span>`
 const category=study?.showCategory?`<span class="projectCategory">${esc(txt(study.category))}</span>`:''
 return `<div class="affil projectByline">${projectOrg(e,true)}${role}${category}</div>`
}
function projectSearchTerms(e){
 if(!['projects','studies'].includes(e.group))return []
 const id=projectHost[e.id],terms=[hostLabels[id],byId[id]?.title,e.role]
 if(e.study)terms.push(labels.studies,labels.papers,e.study.title,e.study.role,e.study.category||[],e.study.points)
 return terms
}
function projectPeriod(e){
 const label=e.periodLabel?txt(e.periodLabel):e.group==='studies'?t('研究时间','Research period'):t('研发时期','Development')
 return `<time class="projectPeriod">${esc(label)} · ${span(e)}</time>`
}
function entryKeywords(e){
 if(!e.keywords?.length)return ''
 const words=e.keywords.map(pair=>`<span>${esc(txt(pair))}</span>`).join('')
 return `<span class="entryKeywords" role="group" aria-label="${t('关键词','Keywords')}">${words}</span>`
}
function tagList(tags,max=20){return `<div class="tags">${tags.slice(0,max).map(a=>`<span>${esc(en?tr[a]||a:a)}</span>`).join('')}</div>`}
function cover(x,high=false){
 if(x.id==='g1')return `<img width="1400" height="700" src="assets/g1-six-cover.webp" loading="${high?'eager':'lazy'}" decoding="async" alt="">`
 const ratio=`<img width="506" height="335" src="assets/scene-${x.image}.webp" loading="${high?'eager':'lazy'}" decoding="async" alt="">`
 if(high&&x.id==='arm')return '<img width="600" height="300" src="assets/arm-preview.svg" loading="eager" decoding="async" alt="">'
 if(x.id==='wsi'||x.id==='arm')return diagram(x.id)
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
const motto = '<div class="motto" lang="en">Make it work, make it right, make it fast.</div>'
function profileIntroduction(){
 return `<p>${t("我在上海研发服务机器人的视觉感知与运动控制算法。博士毕业于中国科学院大学，先后在复旦大学、香港理工大学和香港科技大学从事博士后研究。","I develop visual perception and motion control algorithms for service robots in Shanghai. I earned my PhD at the University of Chinese Academy of Sciences and went on to conduct postdoctoral research at Fudan University, The Hong Kong Polytechnic University and the Hong Kong University of Science and Technology.")}</p>
 <p>${t("我正在为<strong>迎宾机器人</strong>编排舞蹈，用 Isaac Lab 训练运动控制策略，让机器人在起舞、转身换步和收尾时保持平衡。宇树 G1 的六段连跳已在 MuJoCo 中完成仿真试验。我还通过 ROS 2 将人物属性识别、表情识别等视觉算法部署到商用机器人上，并完成了相机标定和接口联调。","I choreograph dances for a <strong>reception robot</strong> and train motion control policies in Isaac Lab to keep it balanced as it starts, turns, changes steps and comes to a stop. I tested a six-part dance routine on a simulated Unitree G1 in MuJoCo. I also used ROS 2 to deploy vision algorithms for person attribute recognition and facial expression recognition on commercial robots, calibrated the cameras and tested the interfaces end to end.")}</p>
 <p>${t("在<strong>查房机器人</strong>项目中，我负责基于客房图像的垃圾识别、定位与单臂抓取。我在 MuJoCo 中接入 π0.5 和 GR00T，对比了两者在单臂抓取、移动和投放垃圾任务上的表现。","For a <strong>room inspection robot</strong>, I work on detecting and locating litter in guest-room images and guiding a single arm to pick it up. I integrated π0.5 and GR00T into MuJoCo and compared how the two policies guided a single arm to grasp, move and release litter.")}</p>
 <p>${t("我研究视觉语言动作模型（VLA）、世界动作模型（WAM）和世界模型。我独立搭建了覆盖 50 项操作任务的 RoboTwin 2.0 评测环境，部署并试测了 19 个 VLA/WAM 候选模型。其中 12 个在相同条件下完成了全部任务，我据此比较了成功率、跨场景表现和 GPU 需求。","I study vision-language-action models (VLAs), world action models (WAMs) and world models. I built a RoboTwin 2.0 benchmark covering 50 manipulation tasks and tested 19 candidate VLA/WAM models. Of these, 12 completed every task under the same conditions, allowing me to compare success rates, performance across scenes and GPU requirements.")}</p>
 <details class="backgroundNote">
 <summary>${t('更多研究经历','More research experience')}</summary>
 <p>${t("从博士阶段至今，我积累了 <strong>8 年以上</strong>的机器学习研究与工程实践经验。","Including my doctoral work, I have <strong>over eight years</strong> of experience in machine learning research and engineering.")}</p>
 <p>${t("在香港科技大学，我主导了香港创新及科技基金（ITF）资助的智能管网项目的算法研究，并对接政府部门和合作企业。我先用水力仿真数据预训练模型，再用少量现场数据微调。在高层住宅现场测试中，泄漏检测的 <strong>F1 分数达到 0.94</strong>。这套从仿真迁移到真实场景的方法，与机器人领域的 Sim-to-Real 相通。","At the Hong Kong University of Science and Technology, I led algorithm research for a smart water network project funded by Hong Kong’s Innovation and Technology Fund (ITF) and worked with government agencies and industry partners. I pretrained a leak detection model on hydraulic simulations and fine-tuned it with a small amount of field data. The model achieved an <strong>F1 score of 0.94</strong> in field tests in a high-rise residential building. This approach to transferring a model from simulation to the real world parallels Sim-to-Real in robotics.")}</p>
 <p>${t("此前，我在南方科技大学微调 FinBERT，识别招聘文本中的环境与社会信息。在香港理工大学，我研究房地产新闻主题与股价波动的关系。在复旦大学，我按中性粒细胞密度对病理图像块进行分级。博士期间，我用机器学习研究太阳黑子、泉流量和地震序列。","Earlier, at Southern University of Science and Technology, I fine-tuned FinBERT to identify environmental and social information in job postings. At The Hong Kong Polytechnic University, I studied the relationship between real estate news topics and stock price movements. At Fudan University, I graded pathology image patches by neutrophil density. During my PhD, I used machine learning to study sunspot activity, spring discharge and earthquake sequences.")}</p>
 </details>`
}
const mobilePortfolio=matchMedia('(max-width:700px)')
function mobileSummary(){
 return `<p class="lead">${t('我在上海研发服务机器人的视觉感知与运动控制算法，研究 VLA、WAM 和世界模型。','I build perception and motion control systems for service robots in Shanghai and study VLAs, WAMs and world models.')}</p>
 <dl class="mobileStats">
  <div><dt>${t('机器学习经验','Years in ML')}</dt><dd>8+${t('<small> 年</small>','')}</dd></div>
  <div><dt>${t('候选模型','Models tested')}</dt><dd>19</dd></div>
  <div><dt>${t('操作任务','Benchmark tasks')}</dt><dd>50</dd></div>
 </dl>`
}
function hero(){
 const mobile=mobilePortfolio.matches
 const links=`<div class="social">${social.map(([n,u])=>linkOut(u,n)).join('')}</div>`
 return `<section class="hero">
 <picture><source media="(max-width:730px)" srcset="assets/hero-1000.webp"><source media="(max-width:1550px)" srcset="assets/hero-1680.webp"><img fetchpriority="high" alt="${t('银色人形机器人概念图','Concept render of a silver humanoid robot')}" src="assets/hero-2117.webp"></picture>
 <div class="wrap intro">
 <div class="kicker">ROBOTICS &amp; EMBODIED AI</div>
 <h1>${t('程术 <small>Shu Cheng</small>','Shu Cheng <small>程术</small>')}</h1>
 <h2>${t('具身智能算法工程师 <i></i> 中国科学院大学博士','Embodied AI Engineer <i></i> PhD from UCAS')}</h2>
 ${mobile?mobileSummary():profileIntroduction()+motto}
 <div class="actions"><a class="btn primary" href="${go('projects')}">${t('查看项目','View projects')}${icon('next',18)}</a><button class="btn play" data-play>${icon('play',17)}${t('G1 舞蹈试验','G1 dance trial')}<span>${t('41 秒','41s')}</span></button></div>
 ${mobile?`<div class="profileLinks"><details class="mobileBio"><summary><span>${t('完整介绍','Full bio')}</span><span>${t('收起介绍','Close bio')}</span>${icon('down',16)}</summary>${profileIntroduction()}${motto}</details>${links}</div>`:links}
 </div>
 </section>`}
// Keep example repositories separate from the full project and its demos.
const exampleTitles={
 robotwin:['GitHub · 评测示例（需授权）','GitHub · Evaluation example (access required)'],
 g1:['GitHub · 运动分析示例（需授权）','GitHub · Motion analysis example (access required)']
}
function exampleLink(e,compact=false){
 const title=exampleTitles[e.id]
 if(!title||!e.links.length)return ''
 const [zh,eng,url]=e.links[0],description=t(zh,eng)
 const text=compact?txt(title):description
 return `<a ${ln} href="${esc(url)}" aria-label="${esc(text+' · '+url.split('/').pop())}" title="${esc(description)}">${icon('github',17)}<span>${esc(text)}</span>${icon('arrow',15)}</a>`
}
// On phones, keep the carousel stable as it advances. Each card leads to
// the complete record with responsibilities, skill tags and experiment data.
const shortOutcomes={
 g1:['在 MuJoCo 中用一套策略控制 G1 的 29 个关节。<strong>1,152 次</strong>主测试均完成了 41.2 秒的六段连跳。','One policy drove 29 G1 joints through a 41.2-second dance in <strong>all 1,152</strong> main MuJoCo trials.'],
 arm:['用 RoboTwin 2.0 试测 <strong>19 个候选模型</strong>，再在 MuJoCo 中对比 π0.5 与 GR00T 的单臂抓取和投放表现。','I screened <strong>19 models</strong> in RoboTwin 2.0 and compared π0.5 and GR00T on pick-and-place tasks in MuJoCo.'],
 pipes:['用水力仿真数据预训练模型，再用少量现场数据微调。高层住宅现场泄漏检测 <strong>F1 达到 0.94</strong>。','A model pretrained on simulations and tuned on field data achieved <strong>0.94 F1</strong> in a high-rise leak detection test.'],
 vision:['为迎宾机器人开发访客属性识别算法，结合<strong>距离、朝向和停留时间</strong>，判断访客是路过还是在等候服务。','The robot uses <strong>distance, orientation and dwell time</strong> to tell who is waiting for help and who is walking past.'],
 inspect:['将花洒归位判断接入 ROS 2。离线回放人工标注样本，验证集 <strong>16/16</strong>、测试集 <strong>15/15</strong> 均判定正确。','In offline replay, a ROS 2 placement check correctly classified <strong>16/16</strong> validation and <strong>15/15</strong> test cases.']
}
function tile(x,featured=false){
 const compact=featured&&mobilePortfolio.matches&&shortOutcomes[x.id]
 const {title,kind}=x
 const heading=featured&&featuredTitles[x.id]||title
 const skills=x.skills||x.keywords||[]
 const example=featured&&x.id==='g1'?'':exampleLink(x,true)
 const resource=example||(x.links.length&&!featured?linkOut(x.links[0][2],x.links[0][2].includes('github.com')?'GitHub':t('资料','Link')):'')
 return `<article class="tile">
 <a class="tileLink" href="${href(x)}"><div class="art">${cover(x,featured)}${x.id==='g1'?`<span class="timecode">${icon('play',13)} 0:41</span>`:''}</div>
 <div class="tileText"><div class="meta"><span>${esc(txt(kind))}</span>${projectOrg(x)}${projectPeriod(x)}</div>
 <h3${featured?` title="${esc(txt(title))}"`:''}>${esc(txt(heading))}${icon('arrow',20)}</h3>
 ${projectRole(x,x.group!=='studies')}<div class="careerSkills">${skills.map(pair=>`<span>${esc(txt(pair))}</span>`).join('')}</div>
 <p>${compact?txt(compact):featured?outcomeText(x):esc(txt(x.desc))}</p></div></a>
 ${!featured||resource?`<div class="tileBottom">${featured?'':tagList(x.tags,3)}${resource}</div>`:''}
 </article>`
}
function sectionHead(key,enTitle,target=''){
 return `<div class="sectionHead"><h2>${label(key)}${en?'':`<small>${enTitle}</small>`}</h2>${target?`<a class="more" href="${go(target)}">${t('全部项目','All projects')}${icon('next',17)}</a>`:''}</div>`
}
// Only the homepage carousel uses short labels. Keep the full titles on the records.
const featuredTitles={
 g1:["机器人舞蹈与平衡","Robot dance & balance"],
 arm:["单臂垃圾拾取与投放","Robotic litter pickup"],
 pipes:["供水管网泄漏检测","Pipe leak detection"],
 vision:["访客意图识别","Visitor intent detection"],
 inspect:["客房物品检测","Room item detection"]
}
const featuredIds=Object.keys(featuredTitles)
// Research cards link to their studies without adding them to the engineering directory.
const projectOrder=[...new Set([...featuredIds.filter(id=>!studyIds.has(id)),...projects.map(e=>e.id)])]
function selectedProjects(){
 const arrow=(n,name,svg)=>`<button type="button" class="slideArrow" data-step="${n}" aria-label="${name}" aria-controls="projectRail">${icon(svg,21)}</button>`
 return `<section class="wrap featured" aria-label="${label('featured')}" aria-roledescription="${t('轮播','carousel')}">
 ${sectionHead('featured','SELECTED WORK','projects')}
 <div class="showcase">
  <div id="projectRail" class="projectRail">${featuredIds.map(id=>tile(byId[id],true)).join('')}</div>
  <div class="slideNav">
   ${arrow(-1,t('上一个项目','Previous project'),'back')}
   <div class="slidePages"></div>
   <button type="button" class="slideToggle" aria-controls="projectRail"></button>
   ${arrow(1,t('下一个项目','Next project'),'next')}
   <span class="slideStatus" aria-live="polite" aria-atomic="true"></span>
  </div>
 </div></section>`
}
let firstProject=0,disposeShowcase,autoplayPaused=false
function setupShowcase(){
 const rail=$('#projectRail'),box=rail.parentElement,section=box.closest('.featured')
 const cards=[...rail.children],n=cards.length,wrap=i=>(i%n+n)%n
 const pages=box.querySelector('.slidePages'),status=box.querySelector('.slideStatus'),toggle=box.querySelector('.slideToggle')
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),events=new AbortController()
 const {signal}=events
 let columns=1,base=firstProject,moving=false,drag=null,timer,settle
 let visible=false,pressed=false,keyboard=false
 let hovered=matchMedia('(any-hover: hover)').matches&&section.matches(':hover')
 const stride=()=>rail.children[1].getBoundingClientRect().left-rail.children[0].getBoundingClientRect().left||rail.clientWidth
 const paused=()=>autoplayPaused||motion.matches
 function schedule(){
  clearTimeout(timer)
  if(!visible||document.hidden||hovered||keyboard||pressed||drag||paused())return
  timer=setTimeout(()=>move(firstProject+1,true),5000)
 }
 function paintToggle(){
  const name=paused()?t('播放自动轮播','Start slideshow'):t('暂停自动轮播','Pause slideshow')
  toggle.setAttribute('aria-label',name)
  toggle.title=name
  toggle.innerHTML=paused()?icon('play',18):'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.25"/><rect x="14" y="5" width="4" height="14" rx="1.25"/></svg>'
  toggle.hidden=motion.matches
 }
 pages.innerHTML=cards.map((card,i)=>{
  const name=t(`第 ${i+1} 个项目，共 ${n} 个`,`Project ${i+1} of ${n}`)
  return `<button type="button" data-page="${i}" aria-controls="projectRail" aria-label="${name} · ${esc(card.querySelector('h3').textContent)}"></button>`
 }).join('')
 cards.forEach(c=>c.setAttribute('data-start',''))
 function mark(i,announce=false){
  firstProject=i
  Array.from(pages.children).forEach((b,j)=>b.setAttribute('aria-current',String(i===j)))
  if(announce)status.textContent=pages.children[i].getAttribute('aria-label')
 }
 // Keep a real card to the left of the viewport, rotating offscreen nodes after each step.
 // When only one card is offscreen, mirror it at the far right for forward swipes.
 // Keep the real cards as the only links, focus targets and SVG definitions.
 let buffer=null
 function center(i){
  clearTimeout(settle)
  moving=false
  base=i
  buffer?.remove()
  buffer=null
  const head=cards[wrap(i-1)]
  if(rail.lastElementChild===head)rail.prepend(head)
  else while(rail.firstElementChild!==head)rail.append(rail.firstElementChild)
  if(n===columns+1){
   buffer=head.cloneNode(true)
   buffer.inert=true
   buffer.setAttribute('aria-hidden','true')
   buffer.setAttribute('data-buffer','')
   buffer.querySelectorAll('a').forEach(a=>a.removeAttribute('href'))
   buffer.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
   rail.append(buffer)
  }
  rail.scrollTo({left:stride(),behavior:'instant'})
  cards.forEach((c,j)=>{c.inert=wrap(j-i)>=columns})
 }
 function move(to,automatic=false){
  if(moving)center(firstProject)
  const i=wrap(to),step=i===wrap(base+1)?1:i===wrap(base-1)?-1:0
  mark(i,!automatic)
  if(step&&!motion.matches){
   moving=true
   // A quick reversal or a drag already at the snap point may emit no scroll event.
   clearTimeout(settle)
   settle=setTimeout(finish,550)
   cards[i].inert=false
   rail.scrollTo({left:(1+step)*stride(),behavior:'smooth'})
  }else center(i)
  schedule()
 }
 function finish(){
  if(drag||!rail.isConnected)return
  // Respect the requested slide even if the browser interrupted smooth scrolling.
  // Only native swipes need to infer their destination from the scroll offset.
  if(moving){center(firstProject);return}
  const i=wrap(base+Math.round(rail.scrollLeft/stride())-1)
  if(i===base)return
  const manual=i!==firstProject
  if(manual)mark(i,true)
  center(i)
  if(manual)schedule()
 }
 rail.addEventListener('scroll',()=>{
  clearTimeout(settle)
  if(!moving&&Math.abs(rail.scrollLeft-stride())>1)schedule()
  settle=setTimeout(finish,110)
 },{passive:true})
 function resize(){
  columns=Number(getComputedStyle(rail).getPropertyValue('--columns'))||1
  const focused=cards.findIndex(c=>c.contains(document.activeElement))
  if(focused>=0&&wrap(focused-firstProject)>=columns)mark(focused)
  center(firstProject)
 }
 mark(firstProject)
 resize()
 paintToggle()
 const size=new ResizeObserver(resize)
 size.observe(rail)
 const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()})
 view.observe(rail)
 section.onpointerenter=e=>{if(e.pointerType==='mouse'){hovered=true;schedule()}}
 section.onpointerleave=e=>{if(e.pointerType==='mouse'){hovered=false;schedule()}}
 section.addEventListener('pointerdown',()=>{pressed=true;keyboard=false;clearTimeout(timer)})
 function lift(){if(pressed){pressed=false;schedule()}}
 window.addEventListener('pointerup',lift,{signal})
 window.addEventListener('pointercancel',lift,{signal})
 section.onfocusin=e=>{keyboard=!pressed&&e.target.matches(':focus-visible');schedule()}
 section.onfocusout=()=>{keyboard=false;schedule()}
 document.addEventListener('visibilitychange',schedule,{signal})
 window.addEventListener('pagehide',()=>clearTimeout(timer),{signal})
 window.addEventListener('pageshow',schedule,{signal})
 motion.addEventListener('change',()=>{paintToggle();schedule()},{signal})
 toggle.onclick=()=>{autoplayPaused=!autoplayPaused;paintToggle();schedule()}
 box.querySelector('.slideNav').onclick=e=>{
  const b=e.target.closest('button')
  if(!b||b===toggle)return
  move(b.hasAttribute('data-step')?firstProject+Number(b.dataset.step):Number(b.dataset.page))
 }
 box.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
  const step={ArrowLeft:-1,ArrowRight:1}[e.key]
  if(!step)return
  e.preventDefault()
  keyboard=true
  move(firstProject+step)
  if(rail.contains(e.target))cards[firstProject].querySelector('a').focus({preventScroll:true})
  else if(pages.contains(e.target))pages.children[firstProject].focus({preventScroll:true})
 }
 // Native touch and trackpad scrolling, plus mouse dragging without opening the link.
 rail.ondragstart=e=>e.preventDefault()
 rail.onpointerdown=e=>{
  if(moving)center(firstProject)
  if(e.pointerType==='mouse'&&e.button===0&&!e.ctrlKey&&!e.metaKey)drag={x:e.clientX,y:e.clientY,start:rail.scrollLeft}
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
  const dx=drag.x-e.clientX
  drag=null
  if(!rail.classList.contains('sliding')){schedule();return}
  rail.classList.remove('sliding')
  const delta=e.type==='pointerup'&&Math.abs(dx)>Math.min(65,rail.clientWidth*.15)?Math.sign(dx):0
  move(firstProject+delta)
 }
 rail.onpointerup=rail.onpointercancel=rail.onlostpointercapture=release
 rail.onpointerleave=e=>{if(!rail.hasPointerCapture(e.pointerId))release(e)}
 disposeShowcase=()=>{
  events.abort();size.disconnect();view.disconnect()
  clearTimeout(timer);clearTimeout(settle)
  buffer?.remove()
 }
}
const technologyTopics=[
  ['chip','具身智能基础模型','Foundation models for embodied AI',['VLA','WAM','World Model','VLM','π0.5','GR00T'],'robotwin'],
  ['network','机器人学习','Robot learning',['Reinforcement Learning','Imitation Learning','Motion Tracking','PPO'],'g1'],
  ['chart','模型评测与选型','Model evaluation & selection',['RoboTwin 2.0','Policy Evaluation','Generalization','GPU Profiling'],'robotwin'],
  ['atom','运动控制','Motion control',['Motion Retargeting','Whole-Body Control','Sim-to-Sim'],'g1'],
  ['arm','机械臂操作与抓取','Robotic manipulation and grasping',['Robotic Manipulation','Single-arm Grasping','Contact Modeling'],'arm'],
  ['layers','多模态感知与理解','Multimodal perception & understanding',['Qwen3-VL','SAM 2.1','Sensor Fusion'],'vision'],
  ['focus','机器人视觉感知','Robot vision',['OpenCV','OpenCV DNN','Object Detection','YOLO','Instance Segmentation','Pose Estimation','Camera Calibration'],'vision'],
  ['project','物理仿真与迁移学习','Physics simulation & transfer learning',['Isaac Lab','Isaac Sim','MuJoCo','Sim-to-Real','Transfer Learning','Domain Randomization'],'pipes'],
  ['terminal','机器人系统与部署','Robotic systems & deployment',['ROS 2','ONNX','ONNX Runtime','CUDA','TensorRT','Jetson Orin','Linux','SSH','Git','CMake','colcon','Docker'],'g1-wave']
 ]
// Derive the compact labels from the same terms as the full technology list.
const topicPreview={
 chip:['VLA','WAM','GR00T'],network:['PPO','Motion Tracking'],chart:['RoboTwin 2.0'],atom:['Whole-Body Control'],
 arm:['Single-arm Grasping'],layers:['Qwen3-VL','SAM 2.1'],focus:['OpenCV','YOLO'],
 project:['Isaac Lab','MuJoCo'],terminal:['ROS 2','CUDA','TensorRT','Jetson Orin']
}
function mobileExpertise(){
 return `<section class="wrap expertise compactSkills" id="expertise">
 <div class="sectionHead"><h2>${label('expertise')}</h2>
 <button type="button" class="more" aria-expanded="false" aria-controls="topicList" data-topics>
 <span>${t('全部标签','Show all tools')}</span><span>${t('收起标签','Show fewer')}</span>${icon('down',16)}</button></div>
 <dl id="topicList">${technologyTopics.map(([symbol,cn,english,terms])=>`<div>
  <dt>${icon(symbol,18)}<span>${t(cn,english)}</span></dt>
  <dd lang="en"><span class="shortTools">${terms.filter(term=>topicPreview[symbol]?.includes(term)).join(' · ')}</span>${tagList(terms)}</dd>
 </div>`).join('')}</dl>
 </section>`
}
function recentArticles(){
 const latest=articles.slice().sort((a,b)=>b.from.localeCompare(a.from)).slice(0,3)
 return `<section class="wrap phoneWriting" aria-labelledby="latestHeading">
 <div class="sectionHead"><h2 id="latestHeading">${label('articles')}</h2><a class="more" href="${go('articles')}">${t('全部文章','All articles')}${icon('next',17)}</a></div>
 ${latest.map(a=>`<a class="recentPost" href="${href(a)}"><span>${esc(label(a.area))}</span><h3>${esc(txt(a.title))}</h3>${icon('arrow',18)}</a>`).join('')}
 </section>`
}
function coreTechnologies(){
 return `<section id="expertise" class="wrap expertise">
 ${sectionHead('expertise','CORE TECHNOLOGIES')}
 <dl>${technologyTopics.map(([symbol,cn,english,terms])=>`<div><dt>${icon(symbol,20)}${t(cn,english)}</dt><dd lang="en">${tagList(terms)}</dd></div>`).join('')}</dl>
 </section>`
}
function home(){
 const sections=mobilePortfolio.matches?selectedProjects()+mobileExpertise()+recentArticles():coreTechnologies()+selectedProjects()+recentArticles()
 return hero()+sections+`
 <section class="wrap history" id="history">${tools('home')}<div id="results"></div></section>`}
function titleBlock(k){return `<div class="pageHead"><span class="kicker">${({projects:'PROJECTS',experience:'EXPERIENCE',papers:'RESEARCH',articles:'WRITING',about:'ABOUT ME'})[k]}</span><h1>${label(k)}</h1></div>`}
// Keep research projects separate from the publication index and its filters.
function studyText(s){
 return esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
}
function studyPoints(points){
 return points.map(([name,copy])=>`<div><dt>${esc(txt(name))}</dt><dd>${studyText(txt(copy))}</dd></div>`).join('')
}
// One reader for both layouts. Move the same article below its button on small screens.
let activeStudy=null
const studyBookmarks=new Map()
function studyGroup(group){
 const school=byId[projectHost[group.project]]
 const period=group.dissertation||byId[group.project]
 const topics=studyTopics(group)
 return `<section class="studyGroup" aria-labelledby="school-${school.id}">
  <div class="studySchool"><time datetime="${period.from}">${span(period)}</time>
   <h3 id="school-${school.id}"><label for="study-${topics[0].id}">${esc(txt(school.title))}</label></h3></div>
  ${topics.map(e=>`<button type="button" class="studyChoice" data-study="${e.id}" id="study-${e.id}" aria-labelledby="school-${school.id} topic-${e.id}" aria-controls="studyPanel" aria-expanded="${activeStudy===e.id}">
   <span id="topic-${e.id}">${esc(txt(e.title))}</span>${icon('next',16)}</button>`).join('')}
 </section>`
}
function studyReader(){
 return `<div class="studyTimeline">
  <div class="studyRail" role="group" aria-label="${t('按学校和时间选择研究课题','Choose a topic by institution and date')}">${studies.map(studyGroup).join('')}</div>
  <article id="studyPanel" class="detail" aria-labelledby="studyTitle" hidden></article>
 </div>`
}
// Share the same ordered resource list between research and the home timeline.
function studyMaterials(e){
 const group=studies.find(s=>s.project===e.id)
 const codeUrls=new Set(e.links.filter(link=>link[3]==='code').map(link=>link[2]))
 const links=[...(group?.sources||[]),...e.links].filter((link,i,all)=>
  !codeUrls.has(link[2])&&all.findIndex(x=>x[2]===link[2])===i)
 const relatedLinks=relatedEntries(e).filter(x=>!links.some(link=>link[2].replace(/index.html$/,'')===href(x).replace(/index.html$/,'')))
 const sources=links.map(([zh,eng,url])=>linkOut(url,t(zh,eng))).join('')
 const {code,reference}=repositoryLinks(e)
 const html=sources||code||reference?`<div class="studyResources" role="group" aria-label="${t('科研资料','Research resources')}"><div class="resources">${sources}${code}${reference}</div></div>`:''
 return {group,relatedLinks,html}
}
function studyContent(e){
 const {group,relatedLinks,html:materials}=studyMaterials(e)
 const points=group?.points||e.points
 return `<div class="detailIntro">
  <div class="meta"><span>${esc(txt(e.kind))}</span>${projectPeriod(e)}
  <button class="more" data-copy data-share-study="${e.id}">${icon('link',16)}${t('复制链接','Copy link')}</button></div>
  <h2 id="studyTitle" tabindex="-1">${esc(studyFullTitle(e))}</h2>
  ${projectByline(e,group)}${entryKeywords(e)}${materials}
  <p class="lead">${esc(txt(e.desc))}</p>
 </div>
 ${metricsList(e)}
 ${points?.length?`<section class="studyHighlights" aria-labelledby="studyHighlightsTitle">
  <h3 id="studyHighlightsTitle">${t('研究要点','Research highlights')}</h3>
  <dl>${studyPoints(points)}</dl>
  ${e.id==='wsi'?'':`<div class="art">${cover(e)}</div>`}</section>`:''}
 ${e.id==='wsi'?`<div class="art" role="img" aria-label="${t('切片局部取样示意图','Sampling a region of a pathology slide')}">${cover(e,true)}</div>`:''}
 ${projectStory(e,true)}
 ${e.citation&&e.availability?`<p class="byline">${esc(txt(e.availability))}</p>`:''}
 ${paperCitation(e)}
 ${relatedLinks.length?`<section class="related"><h3>${t('延伸阅读','Related work')}</h3>${relatedLinks.map(x=>linkOut(href(x),txt(x.title))).join('')}</section>`:''}
 <button type="button" class="more studyCollapse" data-close-study>${icon('up',16)}${t('收起详情','Collapse details')}</button>`
}
function placeStudy(){
 const panel=$('#studyPanel'),rail=$('.studyRail')
 const choice=$('.studyChoice[aria-expanded=true]')
 if(!panel)return
 // On phones the expanded button serves as the visible project heading.
 for(const button of rail.querySelectorAll('.studyChoice')){
  const entry=byId[button.dataset.study]
  const name=compactExperience.matches&&button===choice?studyFullTitle(entry):txt(entry.title)
  const topic=button.querySelector('span')
  if(topic.textContent!==name)topic.textContent=name
 }
 if(compactExperience.matches&&choice)choice.after(panel)
 else rail.after(panel)
}
function showStudy(){
 const panel=$('#studyPanel')
 const entry=byId[activeStudy]
 for(const button of document.querySelectorAll('.studyChoice'))button.setAttribute('aria-expanded',String(button.dataset.study===activeStudy))
 panel.hidden=!entry
 panel.innerHTML=entry?studyContent(entry):''
 placeStudy()
}
function revealStudyChoice(){
 const rail=$('.studyRail'),button=$('.studyChoice[aria-expanded=true]')
 if(!button||compactExperience.matches)return
 const row=button.getBoundingClientRect(),box=rail.getBoundingClientRect()
 const lower=Math.min(box.bottom,innerHeight)
 if(row.top<box.top)rail.scrollTop+=row.top-box.top-8
 else if(row.bottom>lower)rail.scrollTop+=row.bottom-lower+8
}
function pageMetadata(entry,section,title,summary){
 const path=pagePath(entry,section)
 const url=pageAddress(path)
 const image=new URL('assets/previews/'+(en?'en/':'zh/')+(path.slice(0,-1).replace('/','-')||'home')+'.jpg',siteRoot).href
 document.title=title
 const meta=(key,value)=>{
  const tag=document.querySelector('meta['+(key.startsWith('og:')?'property':'name')+'="'+key+'"]')
  if(tag&&value)tag.content=value
 }
 meta('description',summary)
 meta('og:url',url)
 meta('og:type',entry?'article':'website')
 meta('og:locale',t('zh_CN','en_US'))
 meta('og:locale:alternate',t('en_US','zh_CN'))
 for(const prefix of ['og:','twitter:']){
  meta(prefix+'title',title)
  meta(prefix+'description',summary)
  meta(prefix+'image',image)
  meta(prefix+'image:alt',title)
 }
 $('link[rel="canonical"]').href=url
 for(const link of document.querySelectorAll('link[hreflang]'))link.href=pageAddress(path,link.hreflang==='en')
}
function studyMetadata(){
 const entry=byId[activeStudy]
 pageMetadata(entry,'papers',t('程术 Shu Cheng','Shu Cheng')+' · '+(entry?studyFullTitle(entry):label('papers')),entry?txt(entry.desc):readerSummary())
}
function researchPage(publications){
 const sections=[
  ['researchProjects','papers','researchOverview',t('科研经历','Research Experience'),t(`${studies.length} 所高校 · ${studyDetails.length} 项课题`,`${studies.length} universities · ${studyDetails.length} topics`)],
  ['publications','papers/publications','academicOutputs',t('学术成果','Publications'),research.length]
 ]
 const heading=current=>`<div class="researchHeading" role="navigation" aria-label="${t('学术研究分类','Research sections')}">
  ${sections.map(([id,route,target,name,count])=>{
   const link=`<a href="${go(route)}" data-research-jump="${target}"${id===current?' aria-current="location"':''}>${name} <span>${count}</span></a>`
   return id===current?`<h2 id="${id}" tabindex="-1">${link}</h2>`:link
  }).join('')}
 </div>`
 return `<section id="researchOverview" class="wrap page researchPage">${titleBlock('papers')}
 <section aria-labelledby="researchProjects">
  ${heading('researchProjects')}
  ${studyReader()}
 </section>
 <section id="academicOutputs" aria-labelledby="publications">
  ${heading('publications')}
  ${publications}
 </section></section>`
}
// Anchor the visible paragraph, rather than a pixel offset from the top of the page.
// A translated heading, a taller figure or a new column width can change that offset.
const researchBlocks={
 detail:'#studyPanel .meta,#studyTitle,#studyPanel .studyResources,#studyPanel .lead,#studyPanel>.metrics,#studyPanel .studyHighlights,#studyPanel .studyHighlights dl>div,#studyPanel>.art,#studyPanel .projectStep,#studyPanel .pathway,#studyPanel .paperCitation,#studyPanel .related',
 list:'.studySchool,.studyChoice',
 outputs:'#academicOutputs .researchHeading,#academicOutputs .controls,#academicOutputs .timelineRow,#academicOutputs .detailIntro,#academicOutputs .paperSection'
}
function researchPosition(){
 const rail=$('.studyRail'),panel=$('#studyPanel')
 if(!rail)return
 const edge=$('body>header').getBoundingClientRect().bottom+12
 const area=$('.studyTimeline').getBoundingClientRect().bottom<=edge?'outputs':
  !panel.hidden&&panel.getBoundingClientRect().top<=edge+2&&panel.getBoundingClientRect().bottom>edge?'detail':
  compactExperience.matches?'list':null
 const blocks=area?[...document.querySelectorAll(researchBlocks[area])]:[]
 const index=blocks.findLastIndex(b=>b.getBoundingClientRect().height&&b.getBoundingClientRect().top<=edge+3)
 const rect=blocks[index]?.getBoundingClientRect()
 return {active:activeStudy,area,index,offset:rect?(edge-rect.top)/rect.height:0,y:scrollY,rail:rail.scrollTop,
  open:[...panel.querySelectorAll('details')].map(d=>d.open)}
}
function restoreResearch(mark,restoreRail=true){
 const rail=$('.studyRail')
 if(!rail||!mark)return
 if(restoreRail)rail.scrollTop=mark.rail
 if(mark.active===activeStudy)document.querySelectorAll('#studyPanel details').forEach((d,i)=>d.open=!!mark.open[i])
 const block=mark.area&&document.querySelectorAll(researchBlocks[mark.area])[mark.index]
 const rect=block&&block.getBoundingClientRect()
 const edge=$('body>header').getBoundingClientRect().bottom+12
 const top=rect?scrollY+rect.top+rect.height*mark.offset-edge:mark.y
 scrollTo({top,behavior:'instant'})
}
function saveResearch(){
 if(k!=='papers'||!$('.studyRail'))return
 const reading=researchPosition()
 history.replaceState({...history.state,reading},'')
 if(activeStudy&&reading.area!=='outputs')studyBookmarks.set(activeStudy,reading)
}
function studyTarget(button){
 return button.previousElementSibling?.classList.contains('studySchool')?button.previousElementSibling:button
}
function selectStudy(id,close=false){
 const mobile=compactExperience.matches
 const button=$('#study-'+id)
 const previous=activeStudy
 const collapse=mobile&&(close||previous===id)
 const priorTop=button.getBoundingClientRect().top
 if(previous!==id||collapse){
  saveResearch()
  activeStudy=collapse?null:id
  showStudy()
  history.pushState(null,'',go(activeStudy?'papers/study/'+id:'papers'))
  studyMetadata()
 }
 button.focus({preventScroll:true})
 revealStudyChoice()
 const edge=$('body>header').getBoundingClientRect().bottom+12
 const mark=studyBookmarks.get(id)
 if(collapse){
  if(close||priorTop<edge)studyTarget(button).scrollIntoView({block:'start',behavior:'instant'})
  else scrollBy({top:button.getBoundingClientRect().top-priorTop,behavior:'instant'})
 }else if(previous!==id&&mark?.area==='detail'&&mark.index>1){
  restoreResearch(mark,false)
 }else if(mobile){
  studyTarget(button).scrollIntoView({block:'start',behavior:'instant'})
 }else if($('#studyPanel').getBoundingClientRect().top<edge){
  $('#studyPanel').scrollIntoView({block:'start',behavior:'instant'})
 }
 saveResearch()
}
function listPage(k){
 const body=tools(k)+'<div id="results"></div>'
 if(k==='papers'&&studies.length)return researchPage(body)
 return `<section class="wrap page">${titleBlock(k)}${body}</section>`
}
function guideHeading(n,zh,en){
 return `<h3><span>${String(n).padStart(2,'0')}</span>${t(zh,en)}</h3>`
}
function guideChecks(rows){
 return '<dl class="guideChecks">'+rows.map(([name,result])=>`<div><dt>${name}</dt><dd>${result}</dd></div>`).join('')+'</dl>'
}
function guideQuestions(rows){
 return rows.map(([question,answer])=>`<details class="guideQuestion"><summary>${question}</summary><p>${answer}</p></details>`).join('')
}
function renderAgentGuide(entry){
 const intro=i=>esc(txt(entry.body[i]))
 const map=(left,leftText,outbound,middle,inbound,right,rightText)=>`<figure class="waveMap">
  <div><strong>${left}</strong><span>${leftText}</span></div>
  <div class="wavePath"><span>${outbound} <i aria-hidden="true">→</i></span><b>${middle}</b><span><i aria-hidden="true">←</i> ${inbound}</span></div>
  <div><strong>${right}</strong><span>${rightText}</span></div>
 </figure>`
 const sample=`import asyncio
import os
from agent_framework import Agent
from agent_framework.foundry import FoundryChatClient
from azure.identity import AzureCliCredential

# (confidence threshold, TP, FP, FN)
runs = {
    "A": (0.30, 90, 10, 10),
    "B": (0.50, 82, 8, 18),
    "B30": (0.30, 89, 12, 11),
}

def read_run(run_id: str) -> str:
    """Read a recorded evaluation by ID: A, B or B30."""
    if run_id not in runs:
        return "Unknown run ID"
    threshold, tp, fp, fn = runs[run_id]
    return (f"{run_id}: threshold={threshold:.2f}, "
            f"precision={tp / (tp + fp):.1%}, "
            f"recall={tp / (tp + fn):.1%}")

async def main():
    client = FoundryChatClient(
        project_endpoint=os.environ["FOUNDRY_PROJECT_ENDPOINT"],
        model=os.environ["FOUNDRY_MODEL"],
        credential=AzureCliCredential(),
    )
    agent = Agent(
        client=client,
        instructions=(
            "Use read_run for all figures. Compare A and B. "
            "If thresholds differ, check B30 against A. "
            "Separate observations from hypotheses."
        ),
        tools=[read_run],
    )
    print(await agent.run("为什么 B 的召回率降低了？请用中文回答。"))

if __name__ == "__main__":
    asyncio.run(main())`
 const example=en?sample.replace('为什么 B 的召回率降低了？请用中文回答。','Why did recall drop in run B?'):sample
 const image='articles/agent-loop/architecture.svg'
 return `<div class="guideHead"><p>${intro(0)}</p><p>${intro(1)}</p>
 <p class="waveNote">${t('下文使用构造的检测数据和假想的抓取场景，演示如何验证一个判断。','The detection counts and robot scenario below are illustrative. They show how to test a claim.')}</p></div>
 ${guideHeading(1,'从架构图读懂一次决策','What goes into a decision?')}
 <figure>
  <a ${ln} href="${image}"><img src="${image}" width="869" height="341" style="width:100%;height:auto;border-radius:10px" alt="${t('智能体连接规划、记忆、工具和行动。记忆分为短期和长期，规划包括任务分解与反思。','An agent connects planning, memory, tools and action. Memory spans short and long time horizons. Planning includes decomposition and reflection.')}"></a>
  <figcaption class="waveNote">${t('图 1　Agent 的核心架构。点击可放大。架构出处见','Fig. 1　Agent architecture. Open the image to enlarge. See')} ${linkOut(entry.links[5][2],'Lilian Weng · Fig. 1')}</figcaption>
 </figure>
 <p>${t('图中的四个部分可以简记为「大语言模型 + 规划 + 记忆 + 工具」。从中心的 Agent 出发，沿着一次实际的排查过程来读这张图。','Read the diagram from the center. A language model, planning, memory and tools each play a distinct role in the investigation.')}</p>
 ${guideChecks([
  [t('模型与目标','Model and goal'),t('用户问“新模型变差了吗？”模型把问题转成可检查的条件。两次评测是否使用同一批标注、相同的匹配规则和相同的阈值？','The user asks whether the new model got worse. The model identifies what must match across runs, including labels, matching rules and thresholds.')],
  [t('规划与反思','Planning'),t('把任务拆成核对配置、比较指标和检查样本。发现阈值不一致时，先补一组可比结果，再评估原来的判断。','Check settings, compare metrics and inspect samples. When the thresholds differ, obtain a comparable run before revisiting the initial claim.')],
  [t('短期与长期记忆','Memory'),t('当前任务要记住已经读过哪些记录，避免重复调用。跨任务复用的基线则要显式保存数据版本、模型标识和评测配置，读取时还要核对它们是否仍然适用。','Track which runs have already been read in this session. To reuse a baseline later, persist its dataset version, model ID and configuration, then check that they still apply.')],
  [t('工具与行动','Tools and actions'),t('模型提出调用 <code>read_run("B")</code>。程序校验参数、读取记录并返回数据。工具调用失败时，系统应保留错误信息，不能把缺失值当作零。','The model requests <code>read_run("B")</code>. Code checks the ID and reads the record. A failed tool call must preserve the error. A missing measurement cannot be treated as zero.')]
 ])}
 ${guideHeading(2,'一次评测为什么要查三条记录','Why compare three runs?')}
 <p>${t('假设测试集内有 100 个标注目标，类别、交并比（IoU）匹配规则和去重方式保持一致。A 是旧模型，B 是新模型。B30 使用 B 的同一批原始预测，把置信度阈值从 0.50 调回 0.30 后重新计分。','Assume 100 labeled objects, with fixed class, intersection-over-union (IoU) matching and duplicate handling rules. A is the old detector. B is the new one. B30 rescores the same raw predictions as B at a confidence threshold of 0.30 instead of 0.50.')}</p>
 <table><thead><tr>${t(['记录','阈值','检出 / 误检 / 漏检','精确率','召回率'],['Run','Cutoff','TP / FP / FN','Precision','Recall']).map(s=>`<th scope="col">${s}</th>`).join('')}</tr></thead>
 <tbody>${[['A','0.30','90 / 10 / 10','90.0%','90%'],['B','0.50','82 / 8 / 18','91.1%','82%'],['B30','0.30','89 / 12 / 11','88.1%','89%']].map(([id,...values])=>`<tr><th scope="row">${id}</th>${values.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <p>${t('精确率回答“报出来的目标里有多少是真的”，召回率回答“标注的目标里找到了多少”。以 B 为例，精确率是 82 ÷ (82 + 8) ≈ 91.1%，召回率是 82 ÷ (82 + 18) = 82%。','Precision measures the share of reported detections that are correct. Recall measures the share of labeled objects found. For B, precision is 82 ÷ (82 + 8) ≈ 91.1% and recall is 82 ÷ (82 + 18) = 82%.')}</p>
 ${map(t('智能体','Agent'),t('比较 A 和 B','Compare A with B'),t('读取记录','Read runs'),t('发现阈值不同','Threshold mismatch'),t('补查 B30','Check B30'),t('评测工具','Evaluation tool'),t('返回配置与计数','Return settings and counts'))}
 <p>${t('这就是一次 Agent 循环（Agent Loop）。读取 A 和 B 后，系统发现比较条件不同，于是改为查询 B30。拿到同阈值结果后，这一轮比较才可以结束。','This is an agent loop. Reading A and B reveals that their settings differ. That observation triggers a lookup of B30. Only then can the comparison at a shared threshold finish.')}</p>
 <p><strong>${intro(2)}</strong></p>
 <p>${t('把 B 和 B30 放在一起看，降低阈值多检出了 7 个目标，也多报了 4 个误检。再比较 A 和 B30，新模型少检出 1 个目标，多报 2 个误检。仅凭总数，无法断定新模型只额外漏掉了某一个目标。两者漏掉的目标可能完全不同。','Lowering B’s threshold recovers seven true positives and adds four false positives. Against A, B30 finds one fewer object and reports two more false positives. The counts do not prove that just one extra object was missed. The two sets of misses could be disjoint.')}</p>
 <aside><strong>${t('下一步该调用什么工具？','Which tool should run next?')}</strong>${t('按图片 ID 和标注 ID 比较两版漏检集合，分别查看新增漏检和已恢复的目标，再按尺寸、遮挡情况分组。若只保留了 B 在 0.50 以上的预测，就无法还原 B30，需要重新推理。','Compare missed objects by image and annotation ID. Separate new misses from recovered objects and group them by size and occlusion. If only scores above 0.50 were saved for B, rerun inference to obtain B30.')}</aside>
 ${guideHeading(3,'用 Microsoft Agent Framework 接入 Python 工具','Add a Python tool with Microsoft Agent Framework')}
 <p>${t('微软的开源框架 Microsoft Agent Framework（MAF）提供模型客户端、工具调用、会话状态和工作流编排。这个例子只接入一个只读函数。模型选择要查询的记录，Python 负责计算指标。','Microsoft Agent Framework (MAF) is an open-source framework for model access, tools, sessions and workflows. Here the agent selects a record and a read-only Python function computes its metrics.')}</p>
 ${map(t('应用层','Application'),t('目标与权限','Goal and permissions'),t('任务','Request'),'MAF · Agent',t('结论与证据','Answer and evidence'),t('模型与工具','Model and tools'),'Foundry · read_run()')}
 <p>${t('以下示例使用支持工具调用的 Microsoft Foundry 模型部署。安装依赖后，通过 Azure CLI 执行 <code>az login</code>，将项目终结点和模型部署名分别写入环境变量 <code>FOUNDRY_PROJECT_ENDPOINT</code> 和 <code>FOUNDRY_MODEL</code>。模型调用可能产生费用。','Use a Microsoft Foundry deployment that supports tool calls. Install the packages, sign in with <code>az login</code> through the Azure CLI and set <code>FOUNDRY_PROJECT_ENDPOINT</code> and <code>FOUNDRY_MODEL</code> to your project endpoint and deployment name. Model calls may incur charges.')}</p>
 <pre><code>python -m pip install agent-framework-foundry azure-identity</code></pre>
 <pre><code>${esc(example)}</code></pre>
 <p>${t('将代码保存为 <code>vision_agent.py</code>，运行 <code>python vision_agent.py</code>。可先单独调用 <code>read_run("B30")</code> 核对下面的返回值。三组计数已写在示例中，函数不会启动模型训练或重新执行视觉推理。','Save this as <code>vision_agent.py</code> and run <code>python vision_agent.py</code>. To check the arithmetic separately, call <code>read_run("B30")</code> and compare it with the line below. The three records are embedded in the example. The tool does not train a model or run a detector.')}</p>
 <pre><code>B30: threshold=0.30, precision=88.1%, recall=89.0%</code></pre>
 <p class="waveNote">${t('本地验证使用 agent-framework-core 1.29.0 和 agent-framework-foundry 2.1.0。已检查 Agent 初始化、工具注册、三组记录和未知编号的返回值，未调用云端模型。','Local checks used agent-framework-core 1.29.0 and agent-framework-foundry 2.1.0. They covered agent initialization, tool registration, the three records and an unknown ID. No cloud inference was run.')}</p>
 <p>${t('验收时要看调用记录。Agent 是否读取了 A 和 B？是否在发现阈值不同后查询了 B30？如果把 B30 移除，它应说明缺少同阈值结果，暂停对模型优劣的判断。','Inspect the tool trace. Did the agent read A and B and request B30 after finding the mismatch? Remove B30 as a negative test. The agent should report the missing comparison and withhold its verdict.')}</p>
 ${guideHeading(4,'哪些步骤交给工作流，哪些交给 Agent？','Where should a workflow end and an agent take over?')}
 <p>${t('加载数据、匹配检测框、计算指标都有明确规则，适合写成固定函数或工作流（Workflow）。发现异常后，下一步可能是补算阈值、检查标注，也可能是回放失败样本。这里可以让 Agent 依据返回值选择调查方向。','Loading data, matching boxes and computing metrics follow explicit rules. Put these steps in functions or a workflow. When a result looks wrong, an agent can choose between rescoring, checking annotations and replaying failures based on the evidence.')}</p>
 ${map(t('协调智能体','Coordinator'),t('分配任务、汇总证据','Assign and review'),t('分派','Delegate'),t('并行或交接','Parallel work or handoff'),t('返回记录','Return records'),t('专业智能体','Specialists'),t('视觉、规划、测试','Vision, planning, testing'))}
 <p>${t('只有当职责、权限或上下文需要分开时，才值得引入多个 Agent。例如，视觉智能体可读取图片，测试智能体只访问匿名统计，协调者根据样本编号汇总证据。MAF 支持顺序、并发、任务交接和群组协作，也能在关键操作前加入人工审批。','Separate agents become useful when roles, permissions or context differ. A vision agent might inspect images while a testing agent sees only anonymized counts. A coordinator joins their findings by sample ID. MAF supports sequential and concurrent workflows, handoffs, group collaboration and human approval.')}</p>
 ${guideHeading(5,'从模型评测到机器人抓取','From model evaluation to robot grasping')}
 <p>${t('把目标换成“拿起桌上的红杯子”。相机看到了杯子，但反光导致深度数据缺失。检测框只说明杯子在图像中的位置，此时直接把像素坐标交给机械臂会缺少空间信息。','Now ask a robot to pick up a red cup. The camera detects it, but reflections leave gaps in the depth map. A bounding box gives a position in the image. The arm still needs a target in physical space.')}</p>
 ${map(t('任务层','Task layer'),'Agent · LLM',t('请求动作','Request action'),t('感知与策略','Perception and policy'),t('返回观测','Return observations'),'ROS 2 · '+t('控制器','Controller'),t('执行与验证','Execute and verify'))}
 ${guideChecks([
  [t('感知','Perception'),t('计算机视觉（CV）定位杯子，视觉语言模型（VLM）可帮助区分“红杯子”和旁边的其他物体。位姿工具需要同时报告估计是否可靠。','Computer vision (CV) localizes the cup. A vision-language model (VLM) can help distinguish the red cup from nearby objects. The pose tool must also report uncertainty.')],
  [t('决策','Decision'),t('若位姿不可靠，Agent 可请求另一个已批准视角的观测。若仍失败或达到重试上限，就停下并报告缺失的证据。','If pose quality is poor, the agent can request another observation from an approved viewpoint. Stop and report the missing evidence when the retry limit is reached.')],
  [t('动作与预测','Action and prediction'),t('视觉语言动作模型（VLA）可以根据图像和指令生成候选动作。部分世界动作模型（WAM）还会联合预测动作和未来观测，辅助比较方案。简单场景也可以直接使用几何规划器。','A vision-language-action model (VLA) can propose actions from images and instructions. Some world action models (WAMs) jointly predict actions and future observations. A geometric planner may suffice for a simple scene.')],
  [t('执行与验证','Execution'),t('通过 ROS 2 接口提交经过校验的任务。独立控制器负责限位、碰撞检查和急停。执行完成后，再用夹爪反馈与相机确认杯子是否真的离开桌面。','Submit a validated task over ROS 2. Independent control and safety systems enforce limits, collision checks and emergency stops. Confirm with the gripper and camera that the cup actually left the table.')]
 ])}
 <p>${t('“调用成功”只说明接口完成了一次请求。评测里要确认比较条件一致，抓取时要确认杯子真的被拿起。设计 Agent 时，先写清楚什么证据足以结束任务，再决定它需要哪些工具，以及证据不足时该在哪里停下。','A successful call only confirms that a request completed. An evaluation needs comparable settings. A grasp needs evidence that the cup was lifted. Define completion evidence first, then select tools and decide when to stop if the evidence is missing.')}</p>
 <h3>${t('参考资料与源码','References and source code')}</h3>
 <div class="waveRefs">${entry.links.map(([zh,eng,url])=>linkOut(url,t(zh,eng))).join('')}</div>`
}

function coverageResult(wins){
 const rank=wins<2?t('低于','below'):wins===2?t('追平','tied with'):t('超过','above')
 return t(`补跑成功 ${wins} 次，Jade 最终为 ${5+wins}/10（${50+wins*10}%），${rank} Amber 的 70%。`,
          `${wins} more ${wins===1?'win':'wins'} would put Jade at ${5+wins}/10 (${50+wins*10}%), ${rank} Amber’s 70%.`)
}
function coverageDemo(){
 return `<aside class="coverageDemo"><label for="extraWins">${t('试一试，4 个缺失回合能成功几次？','Try it. How many of the four missing episodes succeed?')}</label>
 <input type="range" id="extraWins" min="0" max="4" step="1" value="2">
 <output for="extraWins">${coverageResult(2)}</output></aside>`
}
function guideDiagram(caption,height,marks){
 return `<figure class="holderFigure"><svg viewBox="0 0 360 ${height}" role="img" aria-label="${esc(caption)}">
 <g fill="var(--ink)" text-anchor="middle" font-size="13" font-weight="600">${marks}</g>
 </svg><figcaption class="waveNote">${esc(caption)}</figcaption></figure>`
}
function actionClock(){
 const caption=t('每格是一条持续 20 毫秒的指令，圆点表示两路相机同时取图。60 毫秒处先记录 A2 的结果，再写入 B0。','Each command lasts 20 ms. Dots mark simultaneous captures by both cameras. At 60 ms, the cameras record the result of A2 just before B0 is applied.')
 const commands=['A0','A1','A2','B0','B1','B2'].map((name,i)=>`<g transform="translate(${25+52*i} 16)">
  <rect width="50" height="32" rx="5" fill="var(--${i<3?'brand':'mint'})" fill-opacity=".22"/>
  <text x="25" y="21">${name}</text></g>`).join('')
 const frames=[0,30,60,90,120].map(ms=>`<g transform="translate(${24+ms*2.6} 70)">
  <path d="M0 0V-22" stroke="var(--quiet)" stroke-dasharray="3 3"/>
  <circle r="4" fill="var(--ink)"/><text y="24">${ms}</text></g>`).join('')
 return guideDiagram(caption,124,commands+`<path d="M24 70H336" stroke="var(--quiet)"/>`+frames+
  `<text x="180" y="114" font-weight="400">${t('仿真时间 (ms)','Simulation time (ms)')}</text>`)
}
function modelResults(){
 return `${guideHeading(2,'评测总览、公开对照与推理耗时','Evaluation scope, published comparisons and inference latency')}
 <p>${t('VLAct 的两场景均值为 91.50%，只比论文低 0.15 个百分点。分开看，标准场景高 1.30 个百分点，随机化场景低 1.60 个百分点。Motus 在两种场景下都低于论文，差距分别为 8.26 和 7.02 个百分点。','VLAct averaged 91.50%, just 0.15 percentage points below the paper. The split scores tell a different story. Our clean score was 1.30 points higher and our randomized score was 1.60 points lower. Motus fell short by 8.26 and 7.02 points respectively.')}</p>
 <p>${t('差值为实测减公开值，单位为百分点（pp）。两场景均值按标准和随机化等权计算。每项任务我们通常测 10 回合，一些论文测 100 回合。样本量、种子或权重不同，差值只作参考。横线表示未测、未报告或没有可比结果。','Gaps are our success rates minus published rates in percentage points (pp). The mean gives equal weight to clean and randomized scenes. We usually ran 10 trials per task and condition, while some papers ran 100. Sample counts, seeds or checkpoints can differ. A dash means untested, unreported or not comparable.')}</p>
 <p>${t('12 个模型在 50 项任务上按标准、随机化各 10 回合评测，每模型 1,000 回合。ACT 只有 500 个标准场景回合，CogACT 只覆盖 4 项共 80 回合，LingBot-VLA 2.0 每项每场景 100 回合，共 10,000 回合。DreamZero 是 3 项共 30 回合的试测。TurboWAM 只有论文结果。','Twelve models completed 50 tasks with ten clean and ten randomized episodes per task, or 1,000 per policy. ACT has 500 clean-only episodes, CogACT has 80 across four tasks, and LingBot-VLA 2.0 has 10,000 with 100 per task per condition. DreamZero is a three-task pilot with 30 episodes. TurboWAM has paper results only.')}</p>
 <robotwin-models lang="${en?'en':'zh-CN'}">${t('正在汇总模型对比…','Loading model comparisons…')}</robotwin-models>
 <p>${t('LingBot-VA 的 8,623 次预测请求包含预热与慢请求。服务端 P50 在标准和随机化场景分别为 8.006 s、8.489 s。客户端还包含往返，KV 缓存更新另计。两次跑批的 GPU 分配和共享负载不同，不能把延迟差归因于场景难度。LingBot-VLA 2.0 的 50 步动作块也采用顺序请求与执行。','LingBot-VA’s 8,623 prediction calls include warm-up and slow requests. Server medians were 8.006 s clean and 8.489 s randomized. Client timing includes round trips, and KV-cache updates are timed separately. GPU allocation and shared load changed between runs, so the latency difference cannot be attributed to scene difficulty. LingBot-VLA 2.0 also requests and executes its 50-action chunks sequentially.')}</p>
 <p class="waveNote">${t('训练步数和批量用于说明训练规模，不能直接换算成 GPU·时。推理速度按一次预测或一个动作块的耗时记录。设备、动作块长度和计时范围不同，延迟无法直接换算为机械臂的闭环控制频率。','Steps and batch sizes describe training scale. GPU-hours require a runtime measurement. Inference latency covers one call or action chunk. Hardware, chunk length and timing boundaries vary, so these figures do not establish a closed-loop control rate.')}</p>`
}
function taskResults(){
 return `${guideHeading(3,'50 项任务逐项对比 · 实测与论文','All 50 tasks · our results vs. published scores')}
 <p>${t('FastWAM 的总成功率为 91.4%，比论文两场景均值低 0.43 个百分点。具体到把瓶子放入垃圾桶（put_bottles_dustbin），实测为 14/20，论文标准和随机化场景分别为 95% 和 90%，实测比两者均值低 22.5 个百分点。换成把物体放进篮子（place_object_basket），实测为 19/20，反而比论文均值高 6.5 个百分点。','FastWAM scored 91.4% overall, 0.43 percentage points below the published split mean. On put_bottles_dustbin we recorded 14/20, or 70%. The paper reports 95% clean and 90% randomized, a mean of 92.5%. That leaves a 22.5-point shortfall. On place_object_basket, our 19/20 was 6.5 points above the published mean.')} ${linkOut('https://arxiv.org/pdf/2603.16666v2#page=13',t('Fast-WAM 论文表 3','Fast-WAM, Table 3'))}</p>
 <p>${t('19 个候选模型中，15 个有逐任务记录。下表包含 12 个同条件完成全部任务的模型，以及测试范围或回合数不同的 ACT、CogACT 和 LingBot-VLA 2.0。未测试的项目用横线表示。选一个模型查看 50 项任务，或点击任务名对比模型。两场景均值只在标准和随机化成绩齐全时计算。差值为实测减对照，单位为百分点（pp）。','Task-level records are available for 15 of the 19 candidates. The table includes the 12 evaluated under identical conditions plus ACT, CogACT and LingBot-VLA 2.0, which differ in task coverage or episode counts. A dash marks missing results. Choose a model to see all 50 tasks, or select a task to compare models. A mean requires both conditions. Gaps are measured minus published success rates in percentage points (pp).')}</p>
 <p class="waveNote">${t('带 * 的 LingBot-VLA 2.0 瓶子入桶数据为推算值：标准 58/100、随机化 53/100，由各场景最终成功总数减去其余 49 项所得。最终逐回合记录仍需核对。','An asterisk marks the inferred LingBot-VLA 2.0 bottle-disposal counts: 58/100 clean and 53/100 randomized. They are the residual after subtracting the other 49 tasks from each final split total. Final episode logs are needed for confirmation.')}</p>
 <robotwin-comparison lang="${en?'en':'zh-CN'}">${t('正在加载逐任务对照…','Loading per-task comparisons…')}</robotwin-comparison>
 <p class="waveNote">${t('7 篇论文和 LingBot-VLA 2.0 官方模型卡给出了完整的 50 项成绩。Zero-WAM 另有 7 项未见任务。π0.5、ACT、CogACT 的对照来自第三方，已单独标明。VLAct、OpenWAM 和 SmolVLA 尚未核实到对应的逐项公开值。少量试测的 DreamZero 和仅有论文汇总的 TurboWAM 见上一节。','Seven papers and the official LingBot-VLA 2.0 model card provide all 50 task scores. Zero-WAM adds seven held-out tasks. References for π0.5, ACT and CogACT are labeled third-party results. No matching breakdown was verified for VLAct, OpenWAM or SmolVLA. The preceding section covers the DreamZero pilot and the TurboWAM paper totals.')}</p>
 <p class="waveNote">${t('逐项保留公开表格原值。X-VLA 的 50 项重算均值为 70.1% 和 38.2%，论文汇总行为 70.0% 和 39.0%。LingBot-VA 的逐项均值为 92.90% 和 91.50%，原文汇总为 92.93% 和 91.55%。上一节沿用原文汇总值。','We preserve the published rows. The 50 X-VLA tasks average 70.1% and 38.2%, while the summary reports 70.0% and 39.0%. The LingBot-VA rows average 92.90% and 91.50%, versus 92.93% and 91.55% in the paper. The preceding section keeps the published totals.')} ${linkOut('https://arxiv.org/pdf/2510.10274v1#page=32',t('X-VLA 表 16','X-VLA Table 16'))} · ${linkOut('https://arxiv.org/pdf/2601.21998v2#page=25',t('LingBot-VA 表 S1','LingBot-VA Table S1'))}</p>
 <details class="rawTaskScores"><summary style="cursor:pointer;font-weight:600;color:var(--brand)">${t('查看原始实测矩阵与回合数','View the measured matrix and episode counts')}</summary>
 <p>${t('先看与垃圾拾取动作相近的两项任务。把瓶子放入垃圾桶（put_bottles_dustbin）时，VLAct 在两种场景都成功了 10/10，合计 100%。FastWAM 两种场景都是 7/10，合计 70%。换成把物体放进篮子（place_object_basket），FastWAM 为 19/20，VLAct 为 18/20。换一个放置目标，领先的模型也随之改变。','Two tasks illustrate how the target matters for litter pickup. On put_bottles_dustbin, VLAct scored 10/10 in both conditions (100% overall), while FastWAM scored 7/10 in each (70%). On place_object_basket, FastWAM finished ahead with 19/20 against VLAct’s 18/20. A different placement target changed which model led.')}</p>
 <p>${t('表中每格上方是任务成功率，下方是成功次数与实测回合数。默认对比 12 个模型，切换场景可看标准和随机化成绩。单选模型还能查看 ACT、CogACT 和 LingBot-VLA 2.0 的不同评测条件。','Each cell shows a success rate above the number of successes and attempts. Compare 12 models across conditions, or select one model for all three scores. ACT, CogACT and LingBot-VLA 2.0 are available separately because their evaluation protocols differ.')}</p>
 <robotwin-tasks lang="${en?'en':'zh-CN'}">${t('正在加载 50 项任务的实测结果…','Loading the 50 task results…')}</robotwin-tasks>
 <p class="waveNote">${t('每个标准评测场景只有 10 回合。0/10 表示该组试验全部失败，横线表示未测。数据来自本次实测，任务定义与演示见','Each standard run has ten attempts per task and condition. A score of 0/10 means all ten attempts failed. A dash means untested. Scores are from our runs. For task definitions and videos, see')} ${linkOut('https://robotwin-platform.github.io/doc/tasks/index.html',t('RoboTwin 2.0 官方任务目录','the RoboTwin 2.0 task catalog'))}${t('。','.')}</p>
 </details>`
}
function benchmarkResults(entry){
 return `<div class="benchmarkEvidence">${methodGraphic(entry.id,4)}</div>${modelResults()}${taskResults()}`
}
function objectReplay(){
 const headings=[t('物体','Object'),...[0,60,120].map(i=>t(`第 ${i} 帧`,`Frame ${i}`))]
 const rows=[[t('苹果','Apple'),255,255,255],[t('篮子','Basket'),255,255,255],[t('桌面','Table'),0,0,0],[t('手','Hand'),0,255,0]]
 return `<object-replay lang="${en?'en':'zh-CN'}"><table>
  <caption>${t('苹果入篮 · 物体权重（0–255）','Apple into basket · Object weights (0–255)')}</caption>
  <thead><tr>${headings.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead>
  <tbody>${rows.map(([name,...weights])=>`<tr><th scope="row">${name}</th>${weights.map(w=>`<td>${w}</td>`).join('')}</tr>`).join('')}</tbody>
 </table></object-replay>`
}
function roomAnnotationFlow(){
 const stage=(zh,eng)=>`<li>${t(zh,eng)}</li>`
 return `<figure class="roomFlow">
  <figcaption>${t('从 X-AnyLabeling 标注到 YOLO 训练','From X-AnyLabeling to YOLO training')}</figcaption>
  <ol>
   ${stage('按场景和批次划分训练集与验证集','Split training and validation images by scene and session')}
   ${stage('Grounding DINO 按提示词找物体','Grounding DINO proposes boxes from text')}
   <li class="branches">
    <div><b>${t('识别与计数','Identify and count')}</b>${t('每件物品一个框','Keep one box per object')}</div>
    <div><b>${t('需要精确边界','Trace the boundary')}</b>${t('SAM 2 生成轮廓','Generate masks with SAM 2')}</div>
   </li>
   ${stage('人工审核，导出 YOLO 数据','Correct annotations and export by task')}
   <li class="branches"><div><b>YOLO11s</b>${t('用检测框训练','Train with boxes')}</div><div><b>YOLO11s-seg</b>${t('用分割多边形训练','Train with polygons')}</div></li>
   ${stage('在验证集上检查漏检、误报和轮廓偏差','Check for misses, false positives and mask errors on the validation set')}
  </ol>
  <p>${t('用自训练模型预标下一批，再交人工审核。','Use the trained model to pre-label the next batch, then review it again.')}</p>
 </figure>`
}

function articleTable(table){
 const cell=value=>{
  if(Array.isArray(value))return esc(txt(value))
  if(typeof value==='string')return esc(value)
  if(value.links)return value.links.map(source=>linkOut(source.url,txt(source.text))).join(' ')
  return linkOut(value.url,value.text)
 }
 const headers=table.headers.map(h=>esc(txt(h)))
 const rating=i=>{
  const n=table.ratings?.[i]
  return n?'<span class="toolRating" role="img" aria-label="'+t('推荐度 '+n+'/5','Preference '+n+'/5')+'">'+'★'.repeat(n)+'☆'.repeat(5-n)+'</span>':''
 }
 const row=([name,...values],i)=>`<tr><th scope="row">${cell(name)}${rating(i)}</th>${values.map((value,i)=>
  `<td data-label="${headers[i+1]}">${cell(value)}</td>`).join('')}</tr>`
 const markup=`<table class="articleTable ${table.compact?'compact':'compare'}">
  <caption>${esc(txt(table.title))}</caption>
  <thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead>
  <tbody>${table.rows.map(row).join('')}</tbody></table>`
 return table.wide?`<div class="articleTableScroll" tabindex="0" role="region" aria-label="${esc(txt(table.title))}">${markup}</div>`:markup
}
// One rigid link, with all centres of mass on the arm axis. Distances are in metres.
function armGravity(kg,degrees){
 const radians=degrees*Math.PI/180, c=Math.cos(radians)
 const torque=9.81*(.60*.20+.20*.40+kg*.45)*c
 const x=48+180*c, y=204-180*Math.sin(radians)
 const moment=torque.toFixed(2)+' N·m',reach=(45*c).toFixed(1)+' cm'
 const summary=t(`负载 ${kg.toFixed(2)} kg，抬臂 ${degrees}°，负载水平力臂 ${reach}，关节重力矩 ${moment}`,`Payload ${kg.toFixed(2)} kg, elevation ${degrees}°, horizontal lever arm ${reach}, gravitational torque ${moment}`)
 const reading=t(`力矩 ${moment} · 力臂 ${reach}`,`Torque ${moment} · Reach ${reach}`)
 const svg=`<svg viewBox="0 0 348 260" role="img" aria-label="${esc(summary)}">
  <path d="M48 24A180 180 0 0 1 228 204M48 24V204H314" stroke="var(--quiet)" stroke-dasharray="3 5" fill="none" opacity=".6"/>
  <g text-anchor="end" fill="var(--text)" font-size="12">
   <text x="330" y="29">${t('关节重力矩','Gravity torque')}</text>
   <text x="330" y="57" font-size="23" fill="var(--ink)" font-weight="650">${moment}</text>
   <text x="330" y="84">${t('负载水平力臂','Payload lever arm')}</text>
   <text x="330" y="104" font-size="16" font-weight="600" fill="var(--mint)">${reach}</text>
  </g>
  <g stroke="var(--quiet)" fill="var(--card)" stroke-width="2">
   <path d="M23 230L35 204H61L73 230Z"/><rect x="14" y="230" width="68" height="8" rx="3"/>
  </g>
  <path d="M48 248H${x} M48 243v10M${x} 243v10" stroke="var(--mint)" stroke-width="2"/>
  <path d="M${x} ${y}V243" stroke="var(--mint)" stroke-dasharray="3 4"/>
  <g transform="translate(48 204) rotate(${-degrees})">
   <rect x="0" y="-10" width="160" height="20" rx="10" fill="var(--brand)" fill-opacity=".25" stroke="var(--brand)" stroke-width="2"/>
   <path d="M16 0H150" stroke="var(--brand)" stroke-width="3"/>
   <circle cx="80" r="4" fill="var(--ink)"/>
   <path d="M160 -14V14M160 -12H185M160 12H185" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>
   <rect x="170" y="-10" width="20" height="20" rx="3" fill="var(--mint)" opacity="${kg?1:0}"/>
   <circle r="15" fill="var(--card)" stroke="var(--brand)" stroke-width="4"/><circle r="5" fill="var(--ink)"/>
  </g>
  ${kg?`<g transform="translate(${x} ${y})" fill="var(--ink)">
   <path d="M0 0V29" stroke="var(--ink)" stroke-width="2"/><path d="M-4 25H4L0 33Z"/>
   <text x="9" y="29" font-size="12" font-weight="600">mg</text></g>`:''}
 </svg>`
 return {svg,reading}
}
function armDemo(){
 const load=armGravity(.5,0)
 return `<figure class="holderFigure">
  <div data-arm-view>${load.svg}</div>
  <aside class="coverageDemo" data-arm-controls>
   <label>${t('物体质量','Payload mass')} <b data-kg>0.50 kg</b><input name="mass" type="range" min="0" max="1.5" step="0.05" value="0.5"></label>
   <label>${t('从水平向上抬起','Elevation above horizontal')} <b data-degrees>0°</b><input name="angle" type="range" min="0" max="90" step="5" value="0"></label>
   <output>${load.reading}</output>
  </aside>
  <figcaption class="waveNote">${t('绿线表示负载的水平力臂，箭头表示物体所受的重力。空爪水平伸直时仍需约 1.96 N·m。竖直时，三个重心恰好在关节轴正上方，重力矩为零。关节加速或抵抗扰动仍需要力矩。','The green line shows the payload’s horizontal lever arm. The arrow represents its weight. The empty arm still needs about 1.96 N·m when horizontal. At 90°, all three centres of mass sit above the joint axis, so gravitational torque vanishes. Acceleration and disturbances still require torque.')}</figcaption>
 </figure>`
}
function updateArmDemo(controls){
 const kg=controls.querySelector('[name=mass]').valueAsNumber
 const angle=controls.querySelector('[name=angle]').valueAsNumber
 controls.querySelector('[data-kg]').textContent=kg.toFixed(2)+' kg'
 controls.querySelector('[data-degrees]').textContent=angle+'°'
 const view=controls.closest('figure').querySelector('[data-arm-view]')
 const load=armGravity(kg,angle)
 view.innerHTML=load.svg
 controls.querySelector('output').value=load.reading
}

// One hour of operator time, with video recorded only during the 20-second task.
const collectionPlan={fps:30,reset:40,quality:80}
function collectionYield(){
 const {fps,reset,quality}=collectionPlan
 const attempts=Math.floor(3600/(20+reset))
 const format=n=>n.toLocaleString(en?'en-US':'zh-CN',{maximumFractionDigits:1})
 const stat=(name,n)=>`<span><strong>${format(n)}</strong>${name}</span>`
 return stat(t('录制帧数','Frames recorded'),attempts*20*fps)+
  stat(t('完整尝试','Full attempts'),attempts)+
  stat(t('预计可用轨迹','Expected usable episodes'),attempts*quality/100)
}
function collectionCalculator(){
 const slider=(key,name,unit,min,max,step)=>{
  const value=collectionPlan[key]
  return `<label><span>${name}</span><b><span data-current>${value}</span>${unit}</b>
   <input type="range" data-collection-input="${key}" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`
 }
 return `<figure class="collectionCalc">
  <figcaption>${t('一小时采集预算 · 每轮录制 20 秒','One hour of collection · 20 seconds of video per attempt')}</figcaption>
  ${slider('fps',t('相机帧率','Camera frame rate'),' fps',15,60,15)}
  ${slider('reset',t('每轮复位和质检','Reset and review per attempt'),t(' 秒',' s'),0,100,5)}
  ${slider('quality',t('记录合格率','Recording pass rate'),'%',0,100,5)}
  <output aria-live="polite" aria-atomic="true">${collectionYield()}</output>
  <small>${t('按整轮计算，复位期间不录像。可用轨迹是估算值，合格率只衡量数据质量。','Only full attempts count. Recording stops during resets. The pass rate measures data quality, so usable episodes are an estimate.')}</small>
 </figure>`
}
function xrArchitecture(){
 const box=(title,detail)=>`<div class="xrBox"><strong>${title}</strong><small>${detail}</small></div>`
 const flow=(label,detail,direction)=>`<div class="xrFlow">
  <span>${label}</span><span class="xrArrow ${direction}" aria-hidden="true"></span><small>${detail}</small></div>`
 return `<figure class="xrArchitecture" aria-label="${t('PICO 4 Ultra 与宇树 G1 遥操作系统架构','PICO 4 Ultra and Unitree G1 teleoperation system architecture')}">
  <figcaption>
   <strong>${t('遥操作与录制系统架构','Teleoperation and recording architecture')}</strong>
   <span>${t('头显经 Wi-Fi 路由器接入局域网，Host 经机器人网络连接 G1。','The headset joins the LAN through a Wi-Fi router. The host connects to G1 over the robot network.')}</span>
  </figcaption>
  <div class="xrSchematic">
   <div class="xrHostLabel">
    <strong>${t('Host · xr_teleoperate','Host · xr_teleoperate')}</strong>
    <small>${t('外部 Ubuntu 主机或 G1 PC2','External Ubuntu computer or G1 PC2')}</small>
   </div>
   <div class="xrLane xrTracking">
    ${box('PICO 4 Ultra',t('头、手／手柄与按键','Head, hands or controllers, and buttons'))}
    ${flow(t('XR 位姿上行','XR pose uplink'),t('WebXR · WSS','WebXR · WSS'),'toHost')}
    ${box(t('Vuer 接收 XR 输入','Vuer receives XR input'),t('坐标变换 → 动作重定向 → IK／限幅','Frame transforms → retargeting → IK and limits'))}
   </div>
   <div class="xrLane xrRobot">
    ${box(t('宇树 G1','Unitree G1'),t('执行指令并读取传感器','Executes commands and reads sensors'))}
    <div class="xrRobotFlows">
     ${flow(t('控制指令送往 G1','Commands to G1'),t('SDK／DDS · 关节与手部目标','SDK/DDS · joint and hand targets'),'toDevice')}
     ${flow(t('G1 状态回传','State from G1'),t('SDK／DDS · 位置、速度、手部状态','SDK/DDS · position, velocity, hand state'),'toHost')}
    </div>
    ${box(t('机器人通信','Robot interface'),t('发送动作目标 · 读取实测状态','Sends action targets and reads feedback'))}
   </div>
   <div class="xrLane xrCamera">
    ${box(t('相机与图像服务','Cameras and image service'),t('相机接入 Host 或 PC2','Camera attached to host or PC2'))}
    ${flow(t('相机帧送往 Host','Camera frames to host'),t('本地采集或 TeleImager／ZeroMQ','Local capture or TeleImager/ZeroMQ'),'toHost')}
    ${box(t('图像接收','Image input'),t('接收相机帧与采集时间戳','Receives frames and capture timestamps'))}
   </div>
   <div class="xrRecordingBus" aria-hidden="true"></div>
   <div class="xrRecorder">
    <span>${t('图像帧、G1 实测状态、已发送动作、可选 XR 原始数据','Camera frames, measured G1 state, sent actions and optional raw XR input')}</span>
    ${box(t('Data Recorder 保存 episode','Data Recorder saves episodes'),t('保留各流时间戳，按共同时间基准对齐','Keeps per-stream timestamps for alignment to a common time basis'))}
   </div>
  </div>
  <p class="xrPreview"><strong>${t('图像服务 → PICO 浏览器','Image server → PICO Browser')}</strong> ${t('启用 WebRTC 时，图像服务可将预览流直接送到 PICO 浏览器。录制用帧仍由 Host 接收。','With WebRTC configured, the image server can stream a preview directly to PICO Browser. The host receives frames for recording.')}</p>
 </figure>`
}


// shape_26.png, pixel coordinates from the two exported ONNX models at conf=0.25.
function annotationError(){
 const shapes='<circle cx="115" cy="124" r="76" fill="#518cf5"/><path d="M479 49L527 249H431Z" fill="#e39a48"/>'
 const boxes='<path d="M40 51H191V204H40Z M435 57H526V248H435Z" stroke="#64f1d0"/>'
 const masks='<polygon points="474,48 472,76 464,84 464,106 456,114 456,146 448,156 448,172 440,180 440,208 432,218 432,236 524,238 526,230 518,220 518,196 510,188 510,164 502,156 502,130 494,120 494,98 486,90 486,66 478,60 478,50" stroke="#65f9d8"/><polygon points="458,120 456,148 450,154 448,174 440,186 440,210 432,220 432,244 524,246 526,234 518,222 518,200 510,188 510,168 502,156 500,128 492,120" stroke="#f64a85" stroke-dasharray="11 6"/>'
 const overlay=(heading,paths,caption)=>`<div><strong>${heading}</strong>
 <svg viewBox="0 0 640 280" role="img" aria-label="${caption}" style="display:block;width:100%;margin:8px 0;border-radius:8px;background:#101f35">
 ${shapes}<g fill="none" stroke-width="5" stroke-linejoin="round">${paths}</g></svg>
 <span>${caption}</span></div>`
 return `<figure class="roomFlow"><figcaption>${t('同一张图，两种预测','Two predictions on the same image')} · shape_26.png</figcaption>
 <div style="display:grid;gap:18px;margin-top:16px">
 ${overlay('YOLO11s',boxes,t('两个框，分别对应圆和三角形。','Two boxes cover two distinct objects.'))}
 ${overlay('YOLO11s-seg',masks,t('实线与虚线都在右侧，左边的圆没有掩码。','Both the solid and dashed outlines are on the right. The circle has no mask.'))}
 </div><p>${t('按模型输出坐标重绘，裁去下方空白。','Redrawn from model coordinates with the empty lower margin cropped.')}</p></figure>`
}

const guideFigures={'annotation-error':annotationError,'pico-g1-teleoperation':xrArchitecture,'embodied-data':collectionCalculator,'robot-hardware':armDemo,'room-annotation':roomAnnotationFlow,'object-segmentation':objectReplay,robotwin:benchmarkResults,'robotwin-coverage':coverageDemo,'action-clock':actionClock}
function renderPaperIndex(groups){
 const sections=groups.map(group=>{
  const links=group.papers.map(id=>{
   const paper=byId[id]
   return `<li><a href="${href(paper)}">${esc(txt(paper.title))}</a></li>`
  }).join('')
  return `<div><h4>${esc(txt(group.title))}</h4><ul>${links}</ul></div>`
 }).join('')
 return `<section class="paperIndex"><h3>${t('论文索引','Paper index')}</h3><div class="paperIndexGroups">${sections}</div></section>`
}
function renderProjectGuide(entry){
 if(entry.richBody)return (entry.paperIndex?renderPaperIndex(entry.paperIndex):'')+txt(entry.richBody)+renderArticleReferences(entry)
 const sections=entry.body.map((pair,i)=>{
  const number=entry.id==='robotwin'&&i>entry.figureAt?i+2:i
  const heading=i?guideHeading(number,...entry.headings[i]):''
  const text=txt(pair).split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('')
  const table=entry.tables?.[i]
  const sample=entry.code?.[i]
  const copyLabel=entry.copyLabels?.[i]
  const code=sample?`<button type="button" class="more" data-reference="snippet-${i}" aria-live="polite">${icon('link',15)}${copyLabel?esc(txt(copyLabel)):entry.area==='llm'?t('复制提示词','Copy prompt'):t('复制代码','Copy code')}</button>
  <pre${entry.area==='llm'?' class="promptText"':''}><code data-value="snippet-${i}">${esc(txt(sample))}</code></pre>`:''
  const rows=entry.examples?.[i]?.map(row=>row.map(value=>esc(txt(value))))
  const examples=rows?(entry.area==='llm'?guideQuestions(rows):guideChecks(rows)):''
  const diagram=entry.sectionFigures?.[i]||(entry.figureAt===i?entry.id:null)
  const figure=diagram?guideFigures[diagram]?.(entry)||'':''
  const refs=entry.sectionLinks?.[i]
  const sources=refs?.length?`<div class="waveRefs">${refs.map(([zh,eng,url])=>linkOut(url,t(zh,eng))).join('')}</div>`:''
  return heading+text+(table?articleTable(table):'')+code+figure+examples+sources
 }).join('')
 return sections+renderArticleReferences(entry)
}
function renderArticleReferences(entry){
 const reference=byId[entry.relatedArticle||(entry.project==='leak'?'pipes':entry.project)]
 const project=entry.relatedArticle&&entry.project?byId[entry.project]:null
 const heading=project?t('相关项目与文章','Related project and article'):reference.group==='articles'?t('相关文章','Related article'):studyIds.has(reference.id)?t('相关研究','Related research'):t('相关项目','Related project')
 return `<h3>${heading}</h3>
 <div class="waveRefs">${project?`<a href="${href(project)}">${esc(txt(project.title))}${icon('next',16)}</a>`:''}<a href="${href(reference)}">${esc(txt(reference.title))}${icon('next',16)}</a>
 ${entry.links.map(([zh,eng,url])=>linkOut(url,t(zh,eng))).join('')}</div>`
}

function articleDetail(entry){
 const guides={
  'agent-loop':['waveGuide agentGuide',renderAgentGuide],
  'robot-updates':['waveGuide releaseGuide',renderReleaseGuide],
  'g1-wave':['waveGuide',renderWaveGuide]
 }
 const [kind,body]=guides[entry.id]||['waveGuide',renderProjectGuide]
 return `<article id="projectPanel" class="tutorial articleDetail ${kind}" aria-labelledby="projectTitle">
 <div class="meta"><time datetime="${entry.from}">${date(entry.from)}</time><span class="articleArea">${label(entry.area)}</span><span>${esc(txt(entry.sub))}</span>
 <button class="more" data-copy>${icon('link',16)}${t('复制链接','Copy link')}</button></div>
 <h2 id="projectTitle" tabindex="-1">${esc(txt(entry.title))}</h2>
 ${entryKeywords(entry)}
 <label class="chapterPicker">${icon('article',16)}<select data-chapter aria-label="${t('跳转到文章章节','Jump to a section')}"><option value="">${t('跳转到章节','Sections')}</option></select>${icon('down',15)}</label>
 <div class="articleBody"><h3 class="guideBackground">${t('技术背景','Background')}</h3>${body(entry)}</div>
 <div class="articleEnd"><button class="more" data-reader-top>${icon('up',16)}${t('回到文章开头','Back to article start')}</button>
 <button class="more projectReturn" data-collapse-project>${t('收起全文','Collapse article')}${icon('up',16)}</button></div>
 </article>`
}
function articleChapters(){
 // If the interactive module is unavailable the three-frame table remains readable.
 if($('object-replay'))import('./articles/object-segmentation/replay.js?v=b91a0bf1b9').catch(()=>{})
 const panel=$('robotwin-tasks')
 if(panel)import('./articles/robotwin/tasks.js?v=f6ee89664b').catch(()=>{
  const pairs=$('robotwin-comparison')
  if(pairs)pairs.textContent=t('逐项对照加载失败，请刷新页面重试。','Could not load per-task comparisons. Refresh to try again.')
  const comparison=$('robotwin-models')
  if(comparison)comparison.textContent=t('模型对比加载失败，请刷新页面重试。','Model comparisons could not load. Refresh to try again.')
  panel.textContent=t('任务明细加载失败，请刷新页面重试。','Task scores could not load. Refresh to try again.')
 })
 const picker=$('[data-chapter]')
 if(!picker)return
 document.querySelectorAll('.articleBody h3').forEach((heading,i)=>{
  heading.id='chapter-'+i
  heading.tabIndex=-1
  picker.add(new Option(heading.innerText.trim().replace(/^(\d+)(?=\D)/,'$1 ').replace(/\s+/g,' '),heading.id))
 })
}
let k='home',item=null,filter='all',year='all',q='',reverse=false
function allFor(page){return page==='home'?records:pages[page]||[]}
function categories(page){
 if(page==='home')return ['all','experience','projects','papers','articles']
 if(page==='experience')return ['all','job','education']
 if(page==='projects')return []
 if(page==='articles')return ['all',...Object.keys(articleAreas).filter(area=>area==='frontier-science'||articles.some(entry=>entry.area===area))]
 return ['all','已发表','已录用','在审','会议',...new Set(research.filter(x=>x.applicationNumber).map(x=>x.kind[0]))].filter(c=>c==='all'||research.some(x=>x.kind[0]===c))
}
function groupName(name){
 if(labels[name])return label(name)
 return txt(research.find(x=>x.kind[0]===name)?.kind||[name,name])
}
function readerCategory(e){
 return e.group==='papers'?e.kind[0]:e.area
}
function match(e,c){
 if(c==='all')return true
 if(k==='home')return c===timelineGroup(e)
 if(k==='experience')return experienceCategory(e)===c
 return readerCategory(e)===c
}
function years(e){
 if(e.group!=='experience'&&!e.to)return [e.from.slice(0,4)]
 const start=+e.from.slice(0,4),end=e.to==='present'?Math.max(start,new Date().getFullYear()):+(e.to||e.from).slice(0,4)
 return Array.from({length:end-start+1},(_,i)=>String(end-i))
}
// Mirror the desktop category totals in a native, keyboard-accessible mobile menu.
function articleFieldMenu(entries,description){
 const shortName=filter==='all'?t('全部领域','All fields'):
  en?({cv:'Computer vision',llm:'LLMs',practice:'Engineering','frontier-science':'Frontier science'}[filter]||groupName(filter)):groupName(filter)
 const options=categories('articles').map(key=>{
  const name=key==='all'?t('全部领域','All fields'):groupName(key)
  const count=entries.filter(entry=>match(entry,key)).length
  return `<option value="${esc(key)}"${key===filter?' selected':''}>${esc(name)}${t('（'+count+'）',' ('+count+')')}</option>`
 }).join('')
 return `<label class="articleField"><span aria-hidden="true">${esc(shortName)}</span>${icon('down',15)}<select aria-label="${esc(description)}" data-article-field>${options}</select></label>`
}
function tools(page){
 if(page==='projects')return ''
 const list=allFor(page)
 const writing=page==='articles'
 const searchLabel=writing?t('搜索技术文章','Search articles'):t('搜索记录','Search records')
 const placeholder=writing?t('文章、领域或关键词','Article, field or keyword'):page==='home'?t('搜索全部记录','Search all records'):page==='papers'?t('学术成果或关键词','Publication or keyword'):t('单位、岗位或算法','Employer, role or skill')
 const lookup=`<div class="lookup${writing&&filter!=='all'?' articleLookup':''}"><span id="count" role="status"></span><label class="search">${icon('search',16)}<input id="search" aria-label="${searchLabel}" type="search" value="${esc(q)}" placeholder="${placeholder}"></label></div>`
 // Category totals stay stable while the result count reflects search and year.
 const categoriesHtml=categories(page).map(c=>{
  const total=list.filter(e=>match(e,c)).length
  const count=`<small>${t('（'+total+'）',' ('+total+')')}</small>`
  return `<button data-filter="${c}" aria-pressed="${c===filter}">${groupName(c)}${count}</button>`
 }).join('')
 const categoryLabel=writing?t('文章领域','Article fields'):t('分类','Category')
 const ys=[...new Set(list.filter(e=>match(e,filter)).flatMap(years))].sort().reverse()
 if(!ys.includes(year))year='all'
 return `<div class="controls${writing?' articleFilters':''}">${page==='home'?sectionHead('history','TIMELINE'):''}
 <div class="choices" role="group" aria-label="${categoryLabel}">${categoriesHtml}</div>
 ${writing?articleFieldMenu(list,categoryLabel):''}
 <div class="options"><label class="year">${icon('year',16)}<select aria-label="${t('年份','Year')}" id="year"><option value="all">${t('全部年份','All years')}</option>${ys.map(y=>`<option ${year===y?'selected':''} value="${y}">${y}</option>`).join('')}</select>${icon('down',14)}</label>
 <button id="sort" class="sort" aria-label="${reverse?t('当前最早优先，切换至最新优先','Oldest first, switch to newest first'):t('当前最新优先，切换至最早优先','Newest first, switch to oldest first')}">${icon(reverse?'asc':'sort',18)}</button></div></div>
 ${lookup}`
}
const compactExperience=matchMedia('(max-width:760px)')
const selectedExperience={education:null,job:null}
const experienceCategory=e=>e.kind[0]==='教育'?'education':'job'
function experienceLocation(e){
 return e.location?`<span class="experienceLocation">${icon('pin',14)}${esc(txt(e.location))}</span>`:''
}
function careerRole(e){
 const [role,focus]=txt(e.sub).split(' · ')
 return `<span class="careerRole"><b>${esc(role)}</b>${focus?`<span>${esc(focus)}</span>`:''}</span>`
}
function outcomeText(e,full=false){
 // In the full view the metric strip already reports the numbers. Use the lead for responsibilities.
 const text=txt(full&&e.metrics.length?e.desc:e.outcome||e.desc)
 return Array.isArray(text)?text.map((part,i)=>i%2?`<strong>${esc(part)}</strong>`:esc(part)).join(''):esc(text)
}
function careerSummary(e,full=false,materials=''){
 const byline=e.group==='projects'?projectByline(e):careerRole(e)
 const skills=e.skills?.map(pair=>`<span>${esc(txt(pair))}</span>`).join('')
 return `${byline}
 <div class="careerSkills" role="group" aria-label="${t('关键词','Keywords')}">${skills||tagList(e.tags)}</div>${materials}
 ${outcomeText(e,full).split('\n\n').map(p=>`<p class="careerOutcome">${p}</p>`).join('')}`
}
function schoolBadges(e){
 return e.distinctions?.length?`<span class="schoolBadges">${e.distinctions.map(pair=>`<span>${txt(pair)}</span>`).join('')}</span>`:''
}
function schoolBody(e){
 return e.body.map((pair,i)=>`<section><h3>${txt(e.headings[i])}</h3><p>${studyText(txt(pair))}</p></section>`).join('')
}
function metricsList(e){
 return e.metrics.length?`<dl class="metrics">${e.metrics.map(([v,zh,eng])=>`<div><dt>${esc(t(zh,eng))}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`:''
}
function workSummary(e,standalone=false){
 let i=0
 const level=standalone?2:3
 return e.workSections.map(section=>`<section class="workSection">
 <h${level}>${esc(txt(section.title))}</h${level}>
 ${section.topics.map(topic=>`<div class="workTopic"><h${level+1}>${esc(txt(topic))}</h${level+1}>
 <p>${esc(txt(e.body[i++]))}</p></div>`).join('')}</section>`).join('')
}
function jobBody(e){
 const projects=relatedEntries(e)
 return `${metricsList(e)}
 ${e.workSections?workSummary(e):`<div class="jobBody">${e.body.map(pair=>`<p>${esc(txt(pair))}</p>`).join('')}</div>`}
 ${projects.length?`<section class="jobRelated"><h3>${projects.some(x=>x.group==='articles')?t('延伸阅读','Related reading'):t('相关项目与研究','Related projects and research')}</h3>
 ${projects.map(x=>`<a href="${href(x)}">${esc(txt(x.title))}${icon('next',16)}</a>`).join('')}</section>`:''}`
}
function experienceShare(entry){
 return `<button type="button" class="more experienceShare" data-copy data-share-experience="${entry.id}" aria-live="polite">${icon('link',16)}${t('复制链接','Copy link')}</button>`
}
function experiencePanel(entry){
 if(!entry)return '<article id="experiencePanel" hidden></article>'
 const school=experienceCategory(entry)==='education'
 return `<article id="experiencePanel" aria-labelledby="experienceTitle">
 <div class="experienceTop"><time>${span(entry)}</time>${experienceLocation(entry)}${school?schoolBadges(entry):`<span class="jobKind">${txt(entry.kind)}</span>`}</div>
 <div class="experienceHeading"><h2 id="experienceTitle">${esc(txt(entry.title))}</h2>${experienceShare(entry)}</div>${careerSummary(entry,true)}
 ${school?`<div class="schoolBody">${schoolBody(entry)}</div>`:jobBody(entry)}
 ${entry.links.length?`<div class="experienceLinks">${entry.links.map(([zh,eng,url])=>linkOut(url,t(zh,eng))).join('')}</div>`:''}
 ${school&&k!=='home'?'':`<button type="button" class="more jobReturn" data-close-job="${entry.id}">${icon('up',16)}${t('收起详情','Collapse details')}</button>`}</article>`
}
function experienceReader(list){
 const mobile=compactExperience.matches,selected=selectedExperience[filter]
 let active=list.find(e=>e.id===selected)
 if(!active&&(!mobile||list.length===1&&selected!==''))active=list[0]
 selectedExperience[filter]=active?.id??selected
 if(filter==='job')syncWorkLink(active)
 pageMetadata(active,'experience',(active?txt(active.title):label('experience'))+t(' · 程术',' · Shu Cheng'),active?txt(active.desc):t('工作、研究合作与教育经历。','Work, research collaborations and education.'))
 const panel=experiencePanel(active)
 const choices=list.map(e=>timelineChoice(e,active)+(mobile&&active===e?panel:'')).join('')
 const group=filter==='education'?t('选择学校','Select a university'):t('选择工作或合作单位','Select an organization')
 return `<div class="experienceReader" data-section="${filter}">
 <div class="experienceChoices dateRail" role="group" aria-label="${group}">${choices}</div>
 ${mobile&&active?'':panel}</div>`
}
function syncWorkLink(entry){
 const route=location.hash.slice(1)||direct
 const base='experience/job'
 const next=entry?base+'/'+entry.id:base
 if(route!==next&&!(route===base&&entry===experience.find(e=>experienceCategory(e)==='job')))
  history.replaceState(null,'',go(next))
}
function chooseExperience(id){
 const category=experienceCategory(byId[id]),fromTimeline=filter!==category
 const close=compactExperience.matches&&!fromTimeline&&selectedExperience[category]===id
 selectedExperience[category]=close?'':id
 if(category==='education')history.replaceState(null,'',go('experience/education'+(close?'':'/'+id)))
 if(fromTimeline){
  filter=category
  setFilters()
 }else result()
 const button=document.querySelector('button[data-record="'+id+'"]')
 if(!button)return
 button.focus({preventScroll:true})
 const target=compactExperience.matches?button:$('#experiencePanel')
 const header=$('header').getBoundingClientRect().bottom
 const rect=target.getBoundingClientRect()
 if(rect.top<header||rect.top>innerHeight*.55||compactExperience.matches&&!close)target.scrollIntoView({block:'start',behavior:'instant'})
}
// Only the homepage changes structure at this breakpoint. Keep the active
// project and the selected timeline filters when rotating a phone.
mobilePortfolio.addEventListener('change',()=>{
 if(k!=='home')return
 const mark=keepTimelinePosition()
 render()
 mark?.()
})
compactExperience.addEventListener('change',()=>{
 if($('.studyRail')){
  const pos=researchPosition()
  if(!activeStudy&&!compactExperience.matches){
   activeStudy=studyDetails[0]?.id
   showStudy()
  }else placeStudy()
  revealStudyChoice()
  restoreResearch(pos,false)
 }
 if(!$('.experienceReader,.projectReader'))return
 const inTimeline=k==='home'&&$('#history').getBoundingClientRect().top<=$('header').getBoundingClientRect().bottom+32
 result()
 if(inTimeline){
  const row=compactExperience.matches&&$('.history .dateRail [aria-expanded=true]')
  const target=row||$('.history .lookup')
  target.scrollIntoView({block:'start',behavior:'instant'})
 }
})
let selectedRecord=null
const hasReader=()=>k==='projects'||k==='papers'||k==='articles'
const allTimeline=()=>k==='projects'?!selectedRecord:filter==='all'&&(k==='experience'||hasReader())
function readerSummary(){
 if(k==='projects')return t('迎宾机器人舞蹈与平衡控制、查房机器人单臂垃圾拾取与投放、迎宾机器人视觉感知与意图判断、查房机器人物品检测。','Reception robot dance and balance, single-arm litter pickup and disposal, visitor intent recognition, and object detection for room inspections.')
 if(k==='articles')return t('计算机视觉、大语言模型、VLA/WAM、Agent、工程实践与前沿科学研究。','Computer vision, large language models, VLA/WAM, agents, engineering practice and frontier science research.')
 return t(`程术在 ${studies.length} 所高校的 ${studyDetails.length} 项研究课题，以及论文、会议报告和授权专利。`,`Shu Cheng’s ${studyDetails.length} research topics at ${studies.length} universities, publications, conference presentations and granted patents.`)
}
function timelineChoice(e,active){
 const experience=e.group==='experience',school=experience&&experienceCategory(e)==='education'
 const home=k==='home',group=timelineGroup(e)
 const panel=(home?active?.group:e.group)==='experience'?'experiencePanel':'projectPanel'
 const action=home?`data-history="${e.id}"`:experience?`class="experienceButton" data-record="${e.id}"`:`data-project="${e.id}"`
 const type=experience?(school?'experience':'work'):({papers:'paper',articles:'article',projects:'project'})[group]
 const role=e.group==='papers'?txt(e.sub).split(' · ')[0]:''
 const category=home&&!school?label(group):type==='article'?label(e.area):txt(e.kind)
 const note=e.applicationNumber?t('申请 · 共同发明人','Filed · Co-inventor'):e.study?label('studies'):type==='article'?(home?label(e.area):txt(e.sub)):e.periodLabel?txt(e.periodLabel):home?txt(e.kind):role
 return `<button type="button" ${action} data-type="${group}" aria-controls="${panel}" aria-expanded="${active===e}">
 <span class="railDate"><time datetime="${e.from}">${date(e.from)}</time>${e.to?`<time>${date(e.to)}</time>`:''}</span>
 <span class="railTrack" aria-hidden="true"></span>
 <span class="railContent">
 <span class="railMeta"><span class="badge">${icon(type,14)}${esc(category)}</span>${school?schoolBadges(e):note&&note!==category?`<span>${esc(note)}</span>`:''}${projectOrg(e)}</span>
 <strong>${esc(txt(e.study?.title||e.title))}</strong>
 ${experience?`${careerRole(e)}${experienceLocation(e)}`:type==='project'?projectRole(e,true):entryKeywords(e)}</span>
 ${icon('next',16)}</button>`
}
function citationText(text,name){
 // The copy buttons read textContent, so formatting never enters the citation.
 return esc(text).replace(name,'<strong>$&</strong>')
}
function paperCitation(e){
 if(!e.citation)return ''
 const copy=(key,name)=>`<button type="button" class="more" data-reference="${key}" aria-live="polite">${icon('link',15)}${t('复制 ','Copy ')}${name}</button>`
 return `<section class="paperSection paperCitation">
 <h3>${t('引用格式',e.id==='patent'?'Cite this patent':e.id==='thesis'?'Cite this dissertation':'Cite this paper')}</h3>
 <div class="referenceActions">${copy('apa','APA')}${copy('bib','BibTeX')}${e.doi?copy('doi','DOI'):e.applicationNumber?copy('application',t('申请号','application number')):''}</div>
 <p data-value="apa">${citationText(e.citation.apa,'Cheng, S.').replace(esc(e.citation.journal),j=>'<em>'+j+'</em>')}</p>
 <details><summary>${t('查看 BibTeX','View BibTeX')}</summary><pre data-value="bib">${citationText(e.citation.bib,'Cheng, Shu')}</pre></details>
 </section>`
}
function paperRepository(e){
 if(e.repositoryUrl===undefined)return ''
 const url=e.repositoryUrl||github+'?tab=repositories'
 const label=e.repositoryUrl?(txt(e.repositoryLabel)||t('GitHub · 相关代码','GitHub · Related code')):t('GitHub 仓库列表','GitHub repositories')
 const note=e.repositoryUrl?'':`<span class="affil">${t('研究代码链接待核实','Research code link pending verification')}</span>`
 return `<a class="paperRepository" ${ln} href="${esc(url)}">${icon('github',16)}${esc(label)}${icon('arrow',15)}</a>${note}`
}
function paperMaterials(e){
 const renderLinks=links=>links.map(([zh,eng,url])=>linkOut(url,t(zh,eng))).join('')
 const primary=renderLinks(e.links.filter(link=>link[3]==='title'))
 const extras=renderLinks(e.links.filter(link=>link[3]!=='title'))
 const repo=paperRepository(e)
 const doiLabel=e.doiStatus==='pending'?t('DOI 已分配，待上线','DOI assigned, activation pending'):
  e.id==='percolation'?t('预印本 DOI','Preprint DOI'):'DOI'
 const doiText=`${doiLabel} <span data-value="doi">${esc(e.doi)}</span>`
 const doi=!e.doi?'':e.doiStatus?`<span class="paperDOI">${doiText}</span>`:
  `<a ${ln} href="https://doi.org/${esc(e.doi)}"><span>${doiText}</span>${icon('arrow',15)}</a>`
 const resources=primary+(e.repositoryUrl?repo:'')+doi+extras
 const pending=e.repositoryUrl===null?repo:''
 if(!resources&&!pending)return ''
 return `<div class="studyResources paperSources paperAccess" role="group" aria-label="${t('原文、代码与相关资料','Original work, code and resources')}">
  ${resources?`<div class="resources">${resources}</div>`:''}
  ${pending?`<div class="resources paperPending">${pending}</div>`:''}
 </div>`
}
function paperDetail(e){
 const other=relatedEntries(e)
 const abstract=e.id==='iahr-br'?t('会议论文摘要','Conference paper abstract'):e.kind[0]==='会议'?t('海报摘要','Poster abstract'):e.applicationNumber?t('专利概要','Patent summary'):t('论文摘要','Abstract')
 return `<article id="projectPanel" class="detail paperDetail" aria-labelledby="projectTitle">
 <div class="detailIntro"><div class="meta"><span>${esc(txt(e.kind))}</span><time>${span(e)}</time>
 <button class="more" data-copy>${icon('link',17)}${t('复制链接','Copy link')}</button></div>
 <h2 id="projectTitle">${esc(txt(e.title))}</h2>
 ${entryKeywords(e)}
 ${paperMaterials(e)}
 ${e.availability?`<p class="paperAvailability">${esc(txt(e.availability))}</p>`:''}
 ${e.citation&&!en&&e.title[0]!==e.title[1]?`<p class="paperOriginal" lang="en">${esc(e.title[1])}</p>`:''}
 <div class="affil">${e.applicationNumber?esc(txt(e.sub)).replace(esc(e.applicationNumber),'<span data-value="application">'+esc(e.applicationNumber)+'</span>'):esc(txt(e.sub))}</div>${e.internalCaseReference?`
 <div class="affil">${t('内部案件编号','Internal case reference')} <bdi data-value="case-reference">${esc(e.internalCaseReference)}</bdi></div>`:''}
 ${e.authors?`<p class="byline">${esc(txt(e.authors)).replace(/程术|\bShu Cheng\b/g,'<strong>$&</strong>')}</p>`:''}
 <div class="paperBackground" data-research="background"><h3>${t('研究背景','Research background')}</h3><p>${esc(txt(e.background))} ${esc(txt(e.question))}</p></div></div>
 ${metricsList(e)}
 <section class="paperSection" data-research="contribution"><h3>${t('个人贡献','My contribution')}</h3><p>${esc(txt(e.contribution))}</p></section>
 <section class="paperSection" data-research="method"><h3>${t('技术方法','Methods')}</h3><p>${esc(txt(e.method))}</p></section>
 <section class="paperSection" data-research="innovation"><h3>${t('创新点','What was new')}</h3><p>${esc(txt(e.innovation))}</p></section>
 <section class="paperSection" data-research="findings"><h3>${e.id==='patent'?t('专利授权','Patent grant'):e.id==='review'?t('研究成果与现场部署难点','Findings and field challenges'):t('研究成果','Findings')}</h3><p>${esc(txt(e.findings))}</p></section>
 <section class="paperSection paperAbstract" data-research="abstract"><h3>${abstract}</h3><p>${esc(txt(e.abstract))}</p></section>
 ${(e.sections||[]).map(s=>`<section class="paperSection"><h3>${esc(txt(s.heading))}</h3><p>${esc(txt(s.text))}</p></section>`).join('')}
 ${paperCitation(e)}
 ${other.length?`<section class="related"><h3>${t('相关研究与项目','Related research and projects')}</h3>${other.map(x=>`<a href="${href(x)}">${esc(txt(x.title))}${icon('next',17)}</a>`).join('')}</section>`:''}
 <button class="more projectReturn" data-collapse-project>${icon('up',16)}${t('收起详情','Collapse details')}</button>
 </article>`
}
function recordPanel(entry){
 if(!entry)return '<article id="projectPanel" hidden></article>'
 switch(entry.group){
  case 'experience':return experiencePanel(entry)
  case 'papers':return paperDetail(entry)
  case 'articles':return articleDetail(entry)
  default:return detail(entry,true)
 }
}
function recordReader(list){
 const mobile=compactExperience.matches
 let active=list.find(e=>e.id===selectedRecord)
 if(!active&&(!mobile||list.length===1&&selectedRecord!==''))active=list[0]
 selectedRecord=active?.id??(selectedRecord===''?'':null)
 const panel=recordPanel(active)
 const choices=list.map(e=>timelineChoice(e,active)+(mobile&&active===e?panel:'')).join('')
 const group=k==='home'?t('选择时间轴记录','Select a timeline entry'):k==='articles'?t('选择技术文章','Select an article'):k==='papers'?t('选择研究成果','Select research'):t('选择工程项目','Select a project')
 const back=k==='projects'?`<button class="more" type="button" data-project-list>${icon('back',16)}${t('返回列表','Back to list')}</button>`:''
 return `${back}<div class="projectReader" data-section="${k}">
 <div class="projectChoices dateRail" role="group" aria-label="${group}">${choices}</div>
 ${mobile&&active?'':panel}</div>`
}
function showReader(out,list,experience=false){
 const top=$('.dateRail')?.scrollTop||0
 out.innerHTML=experience?experienceReader(list):recordReader(list)
 const rail=$('.dateRail'),current=rail.querySelector('[aria-expanded="true"]')
 if(!compactExperience.matches&&current){
  rail.scrollTop=top
  const row=current.getBoundingClientRect(),box=rail.getBoundingClientRect()
  if(row.top<box.top)rail.scrollTop+=row.top-box.top
  if(row.bottom>box.bottom)rail.scrollTop+=row.bottom-box.bottom
 }
 if(out.querySelector('.articleDetail'))articleChapters()
 if(out.querySelector('.danceReplay'))setupDance()
}
function returnToProjects(){
 const previous=selectedRecord
 selectedRecord=null
 result()
 syncRecordLink()
 const link=$(`.timelineInfo[data-record="${previous}"]`)
 link?.focus({preventScroll:true})
 link?.scrollIntoView({block:'nearest',behavior:'instant'})
}
function chooseRecord(id){
 const mobile=compactExperience.matches
 const home=k==='home'
 const same=selectedRecord===id
 if(k==='projects'&&mobile&&same)return returnToProjects()
 if(!mobile&&same){
  $('#results article').scrollIntoView({block:'start',behavior:'instant'})
  return
 }
 selectedRecord=mobile&&same?'':id
 if(k!=='projects'&&allTimeline()){
  filter=readerCategory(byId[id])
  setFilters()
 }else result()
 const button=$(`.dateRail button[${home?'data-history':'data-project'}="${id}"]`)
 if(!button)return
 button.focus({preventScroll:true})
 const target=mobile?button:$('#results article')
 const top=target.getBoundingClientRect().top
 const edge=$(home?'.history .controls':'header').getBoundingClientRect().bottom
 if(top<edge||mobile&&(home||selectedRecord)||home&&top>innerHeight*.55)
  target.scrollIntoView({block:'start',behavior:'instant'})
}
function syncRecordLink(){
 const chosen=byId[selectedRecord]
 const route=location.hash.slice(1)||direct
 const atOutputs=k==='papers'&&route==='papers/publications'&&filter==='all'&&!q&&year==='all'&&(!chosen||chosen===research[0])
 const articleField=k==='articles'&&filter==='frontier-science'?'articles/field/'+filter:k
 const next=atOutputs?route:chosen?k+'/'+chosen.id:articleField
 if(route!==next)history.replaceState(null,'',go(next))
 pageMetadata(chosen,k,t('程术 Shu Cheng','Shu Cheng')+' · '+(chosen?txt(chosen.title):label(k)),chosen?txt(chosen.desc):readerSummary())
}

function timelineRow(e){
 const project=e.group==='projects',experience=e.group==='experience'
 const kind=e.group==='articles'?label(e.area):txt(project&&e.periodLabel?e.periodLabel:e.kind)
 const job=experience&&experienceCategory(e)==='job'
 const symbol=experience?(job?'work':'experience'):({projects:'project',papers:'paper',articles:'article'})[e.group]
 const context=project&&kind!==label(e.area)?`<span class="experienceLocation">${icon('layers',14)}${esc(label(e.area))}</span>`:experienceLocation(e)
 const url=job?go('experience/job/'+e.id):href(e)
 const info=`<div class="infoTop"><span class="badge">${icon(symbol,15)}${esc(kind)}</span>${context}${experience||project?'':`<span class="subtitle">${esc(txt(e.sub))}</span>`}</div>`
 const heading=`<h3>${esc(txt(e.title))}</h3>`
 return `<article class="timelineRow" data-type="${e.group}">
 <time>${span(e)}</time>
 <div class="track"><i></i></div>
 <a href="${url}" data-record="${e.id}" class="timelineInfo">
 ${experience||project?`<div class="careerHeading">${heading}${info}</div>${careerSummary(e)}`:`${info}${heading}${entryKeywords(e)}<p>${esc(txt(e.desc))}</p>`}${icon('arrow',19)}</a>
 </article>`
}
function filtered(){
 if(k==='projects')return projects.slice().sort((a,b)=>projectOrder.indexOf(a.id)-projectOrder.indexOf(b.id))
 const query=q.toLowerCase().trim().replace(/\s+/g,' ').replace(/\bgroot\b/g,'gr00t')
 // Keep multiword place names like “Sha Tin” together in the search.
 const place=query.includes(' ')&&experience.some(e=>e.location?.some(name=>name.toLowerCase().includes(query)))
 // Match an exact affiliation against the host, not incidental words in the description.
 const host=Object.keys(hostLabels).find(id=>[...hostLabels[id],...(byId[id]?.title||[])].some(name=>name.toLowerCase()===query))
 const terms=place||host?[query]:query.split(' ')
 const chosen=allFor(k).filter(e=>(!host||!['projects','studies'].includes(e.group)||projectHost[e.id]===host)&&match(e,filter)&&(year==='all'||years(e).includes(year))&&terms.every(tok=>[e.title,e.sub,e.skills,e.outcome?.map(parts=>parts.join('')),projectSearchTerms(e),e.group==='articles'?[articleAreas[e.area],...Object.values(e.examples||{}).flat(2),...Object.values(e.code||{})]:null,e.location,e.keywords,e.tags,e.kind,e.body,e.desc,e.from,e.metrics,e.projectSections,e.headings,e.distinctions,e.question,e.background,e.contribution,e.method,e.innovation,e.abstract,e.findings,e.authors,e.doi,e.internalCaseReference,e.citation?.apa,e.sections?.flatMap(s=>[s.heading,s.text]),e.periodLabel,e.milestones?.flatMap(m=>[m.title,m.summary]),e.workSections?.flatMap(x=>[x.title,...x.topics])].flat(3).join(' ').toLowerCase().includes(tok)))
 // Reverse the editorial order as well when articles share a publication month.
 if(k==='articles'&&reverse)chosen.reverse()
 chosen.sort((a,b)=>(reverse?1:-1)*a.from.localeCompare(b.from))
 return chosen
}
function result(sync=true){
 const out=$('#results')
 if(!out)return
 const list=filtered()
 const count=$('#count')
 if(count)count.textContent=k==='articles'?t(`共 ${list.length} 篇文章`,`${list.length} ${list.length===1?'article':'articles'}`):t(`共 ${list.length} 条记录`,`${list.length} ${list.length===1?'record':'records'}`)
 if(!list.length){
  if(k==='home')selectedRecord=null
  if(hasReader()){selectedRecord=null;if(sync)syncRecordLink()}
  if(k==='experience'&&filter==='job')syncWorkLink(null)
  const emptyArea=k==='articles'&&filter!=='all'&&!articles.some(e=>match(e,filter))
  const message=emptyArea?t(`「${label(filter)}」领域暂无文章。`,`No articles in ${label(filter)} yet.`):k==='articles'?t('没有匹配的文章。','No matching articles.'):t('没有匹配的记录。','No matching records.')
  out.innerHTML=`<div class="empty"><p>${message}</p><button class="more" data-reset>${emptyArea?t('查看全部文章','View all articles'):t('清除筛选条件','Clear filters')}</button></div>`;return}
 if(allTimeline()){
  if(hasReader()&&selectedRecord!==null){selectedRecord=null;if(sync)syncRecordLink()}
  out.innerHTML=`<div class="timeline">${list.map(timelineRow).join('')}</div>`
  return
 }
 showReader(out,list,k==='experience')
 if(sync&&hasReader())syncRecordLink()
}
function setFilters(reset=false){
 if(k==='home')selectedRecord=null
 if(reset){
  year=filter='all';q='';reverse=false
  if(k==='experience')history.replaceState(null,'','#experience')
 }
 if(!$('#results'))return
 const old=$('.controls')
 if(old){$('.lookup').remove();old.outerHTML=tools(k)}
 result()
 revealTimelineStart()
}
// A change made halfway down the sticky timeline should show the first matching record.
function revealTimelineStart(){
 const panel=$('.history .controls'),lookup=$('.history .lookup')
 if(panel&&lookup.getBoundingClientRect().top<panel.getBoundingClientRect().bottom){
  lookup.scrollIntoView({block:'start',behavior:'instant'})
 }
}
function movie(auto=false){
 return `<figure class="movie"><video ${auto?'autoplay ':''}muted controls playsinline preload="none" width="1440" height="1080" poster="assets/g1-six-poster.webp" src="${esc(byId.g1.milestones?.[0]?.video||"assets/g1-six.mp4")}" aria-label="${t('宇树 G1 在 MuJoCo 中连续完成六段舞步','Unitree G1 performing six consecutive dance sequences in MuJoCo')}"></video>
 <figcaption>${t('MuJoCo 仿真原速回放 · 41.2 秒 · 50 帧/秒','MuJoCo simulation at normal speed · 41.2 s · 50 fps')}</figcaption></figure>`
}
function openDemo(){
 const d=$('#demo')
 d.innerHTML=`<div class="demoTitle"><h2 id="demoHeading">${t('迎宾机器人舞蹈试验 · G1 六段连跳','Reception robot dance trial · Six segments on G1')}</h2><button data-close aria-label="${t('关闭','Close')}">${icon('close')}</button></div>${movie(true)}<a class="more" href="${href(byId.g1)}">${t('查看迎宾机器人舞蹈项目','Explore the reception robot dance project')}${icon('next',17)}</a>`
 d.showModal()
}
function danceMilestone(m){
 if(!m)return ''
 return `<div class="danceMilestone"><div class="milestoneDate">${t('阶段性成果','Project milestone')} · <time datetime="${m.date}">${date(m.date)}</time></div>
 <h2>${esc(txt(m.title))}</h2><p>${esc(txt(m.summary))}</p></div>`
}
function danceReplay(){
 const chapters=g1Chapters.map(([time,zh,eng])=>{
  const stamp='0:'+String(Math.floor(time)).padStart(2,'0')
  return `<button type="button" data-seek="${time}"><span>${stamp}</span>${t(zh,eng)}</button>`
 }).join('')
 return `${danceMilestone(byId.g1.milestones?.[0])}<section class="danceReplay">${movie()}
 <div class="danceSteps"><h2>${t('跳转到舞步','Jump to a sequence')}</h2><div>${chapters}</div></div></section>`
}
function danceResults(){
 return `<section class="experiment">
 <h2>${t('九种工况下的策略对比','Policy comparison across nine conditions')}</h2>
 <p>${t('每种工况使用相同的 128 个随机种子，对两套策略逐一配对测试。选择工况可查看分组结果。','Both policies ran with the same 128 random seeds in each condition. Select a condition to see its results.')}</p>
 <label class="trialPicker">${t('测试工况','Test condition')}<select id="trialCondition">${g1Trials.map((x,i)=>`<option value="${i}">${txt(x.name)}</option>`).join('')}</select></label>
 <div id="chart" aria-live="polite"></div>
 <p class="trialNote">${t('误差和速度取全程跟踪回合的平均值。各类事件按触发过该事件的回合数统计，同一回合可计入多类。','Errors and speed are means over completed runs. Each event is counted once per affected run. A run can appear in multiple categories.')}</p>
 <details><summary>${t('怎样判断全程跟踪？','How is a completed run defined?')}</summary>
 <p>${t('整个舞序共 2,060 帧。躯干或任一手腕、脚踝的高度偏差超过 25 cm，或躯干姿态指标偏差超过 0.8，即判为失跟。骨盆高度低于 40 cm 时终止试验。收势速度取最后 0.5 秒内骨盆的平均水平速率。','Each run covers 2,060 frames. Tracking fails if the torso, a wrist or an ankle deviates from its reference height by more than 25 cm, or if the torso orientation metric deviates by more than 0.8. A run stops if the pelvis drops below 40 cm. Final speed is the mean horizontal speed of the pelvis over the last 0.5 seconds.')}</p></details>
 <details><summary>${t('怎样解读关节和碰撞数据？','How are joint limits and collisions measured?')}</summary>
 <p>${t('关节角越界按仿真关节的实际角度统计，踝关节是其中的子集。两套策略的每个主测试回合都曾发出超出关节限位的目标角度。腕部净距以 80 mm 为预警阈值，来自模型几何估算。自碰撞指机器人自身的碰撞体发生穿透。','Joint-limit violations use simulated joint angles. Ankle violations are a subset. Both policies issued at least one out-of-range target angle in every main run. Wrist clearance is estimated from model geometry with an 80 mm warning threshold. Self-collision means that two parts of the robot overlap in the collision model.')}</p></details>
 </section>`
}
function plotDance(index){
 const {name,total,before,after}=g1Trials[index]
 const count=n=>n.toLocaleString('en-US')
 const row=(key,zh,eng,unit)=>{
  const cells=[before,after].map(run=>{
   const n=run[key]
   const value=key==='n'?count(n)+' / '+count(total):unit?n.toFixed(2)+unit:count(n)
   const bar=unit||key==='n'?'':`<span class="eventTrack" aria-hidden="true"><i style="width:${100*n/total}%"></i></span>`
   return `<td>${value}${bar}</td>`
  }).join('')
  return `<tr><th scope="row">${t(zh,eng)}</th>${cells}</tr>`
 }
 $('#chart').innerHTML=`<table aria-label="${txt(name)}"><thead><tr>
 <th scope="col">${t('指标','Metric')}</th><th scope="col">${t('基线','Baseline')} <span>A5280</span></th><th scope="col">${t('新策略','Updated')} <span>C5520</span></th></tr></thead>
 <tbody>${row('n','全程跟踪','Completed runs')}
 ${row('xy','骨盆水平位置误差','Horizontal pelvis error',' cm')}
 ${row('mae','关节角平均绝对误差','Mean absolute joint error','°')}
 ${row('tail_speed','收势时骨盆水平速率','Final pelvis speed',' cm/s')}</tbody>
 <tbody><tr><th colspan="3" scope="rowgroup">${t('触发事件的回合数','Runs with each event')} · ${t('每套策略共 '+count(total)+' 次',count(total)+' runs per policy')}</th></tr>
 ${row('actual','关节角越界','Joint limits exceeded')}
 ${row('ankle','其中涉及踝关节','Including ankle violations')}
 ${row('wrist','腕部净距不足 80 mm','Wrist clearance below 80 mm')}
 ${row('contact','自碰撞','Self-collision')}
 ${row('speed','关节速度超限','Joint speed limit exceeded')}
 ${row('torque','力矩饱和','Torque saturation')}</tbody></table>`
}
let danceCondition=0
function setupDance(){
 const video=$('.danceReplay video'),buttons=[...document.querySelectorAll('[data-seek]')]
 buttons.forEach(button=>button.onclick=()=>{
  const bounds=video.getBoundingClientRect()
  if(bounds.top<$(k==='home'?'.history .controls':'header').getBoundingClientRect().bottom||bounds.bottom>innerHeight)video.scrollIntoView({block:'center',behavior:'instant'})
  video.currentTime=Number(button.dataset.seek)
  video.play().catch(()=>video.focus())
 })
 video.addEventListener('timeupdate',()=>{
  const time=video.currentTime
  buttons.forEach((button,i)=>{
   const end=g1Chapters[i+1]?.[0]??(video.duration-2)
   button.setAttribute('aria-current',time>=g1Chapters[i][0]&&time<end?'true':'false')
  })
 })
 const picker=$('#trialCondition')
 picker.value=String(danceCondition)
 picker.onchange=()=>{danceCondition=Number(picker.value);plotDance(danceCondition)}
 plotDance(danceCondition)
}
const related={
 g1:['g1-wave','vision','robotwin','arm'],arm:['robotwin','action-clock','robotwin-coverage','inspect'],
 vision:['greeting-agent','g1','inspect','zhonglu'],inspect:['room-annotation','robotwin','arm','vision'],
 pipes:['hkust','transfer','fusion','iahr-sg','iahr-br','review','patent'],wsi:['fudan'],lattice:['percolation'],fault:['sichuan','wenchuan','california'],thesis:['phd','sun','karst'],zhonglu:['vision','g1','inspect','robotwin','arm'],hkust:['pipes','transfer','fusion','iahr-sg','iahr-br','review','patent'],sustech:['esg'],polyu:['finance'],fudan:['wsi','spectra'],phd:['thesis','fault','nlp','lattice','sun','karst','sichuan']
}
function relatedEntries(e){
 return (related[e.id]||Object.keys(related).filter(id=>related[id].includes(e.id))).map(id=>byId[id]).filter(x=>x&&!x.publicationsOnly)
}
function projectEvidence(e){
 if(e.id==='g1')return `${danceResults()}
  ${(e.milestones||[]).slice(1).map(danceMilestone).join('')}
  <section class="waveEvidence">
   <h2>${t('独立真机测试 · 远程挥手','Separate hardware test · Remote waving')}</h2>
   <p>${t('服务器发出一次指令，G1 在板端连续完成 <b>50 次</b>挥手。三轮计时中，从服务器发令到检测到右肘起动平均约需 <b>0.56 秒</b>，完整抬臂耗时 <b>3.5 秒</b>。','With one server command, the G1 completed <b>50 consecutive waves</b> under onboard control. Across three timing trials, the right elbow began moving about <b>0.56 s</b> after the command on average. The full arm lift took <b>3.5 s</b>.')}</p>
  </section>`
 return ''
}
function projectStory(e,embedded){
 const level=embedded?3:2
 return `<div class="prose projectStory">${e.body.map((paragraph,i)=>{
  const graphic=i===1?methodGraphic(e.id,level):''
  const section=e.projectSections[i]
  return `<section class="projectStep"><h${level}>${esc(txt(section))}</h${level}><p>${esc(txt(paragraph))}</p></section>${graphic}`
 }).join('')}</div>`
}
function repositoryLinks(e,exampleSource=e){
 const anchors=(e.links||[]).filter(link=>link[3]==='code')
 const example=exampleLink(exampleSource,true)
 const code=(url,name)=>`<a ${ln} href="${esc(url)}">${icon('github',16)}${esc(name)}${icon('arrow',15)}</a>`
 const links=anchors.map(([zh,eng,url])=>code(url,t(zh,eng)))
 if(example)links.push(example)
 if(e.repositoryUrl)links.push(code(e.repositoryUrl,t('GitHub 代码库','GitHub repository')))
 let reference=''
 if(e.repositoryUrl===null){
  const note=example?t('完整项目代码待核实','Full project link pending verification'):t('项目代码链接待核实','Code link unverified')
  const repos=code(github+'?tab=repositories',t('GitHub 仓库列表','GitHub repositories'))
  reference=`<span class="repositoryReference">${repos}<span class="affil">${note}</span></span>`
 }
 return {code:links.join(''),reference}
}
const guideLabels={
 'room-annotation':['X-AnyLabeling 标注与 YOLO 训练','X-AnyLabeling annotation and YOLO training'],
 'g1-wave':['G1 远程挥手教程','Remote waving on G1'],
 'greeting-agent':['迎宾 Agent 防重复问候','Avoiding repeat greetings'],
 robotwin:['RoboTwin 策略评测','RoboTwin evaluation'],
 'action-clock':['VLA 动作执行时长','VLA action timing'],
 'robotwin-coverage':['评测覆盖率与成功率','Coverage and success rates']
}
function projectMaterials(e){
 const related=relatedEntries(e)
 const {code,reference}=repositoryLinks(e,e.id==='arm'?byId.robotwin:e)
 const videos=(e.milestones||[]).filter(m=>m.video).map(m=>
  `<a class="projectVideo" ${ln} href="${esc(m.video)}">${icon('play',15)}${t('视频 · ','Video · ')}${esc(txt(m.title))}${icon('arrow',15)}</a>`).join('')
 const sources=e.links.filter((link,i)=>link[3]!=='code'&&!(i===0&&exampleTitles[e.id]))
  .map(([zh,eng,url])=>linkOut(url,t(zh,eng))).join('')
 const guides=related.filter(x=>x.group==='articles').map(x=>
  `<a ${ln} href="${esc(href(x))}" title="${esc(txt(x.title))}">${esc(txt(guideLabels[x.id]||x.title))}${icon('arrow',15)}</a>`).join('')
 const links=code+videos+sources+guides+reference
 const html=links?`<div class="studyResources projectResources" role="group" aria-label="${t('代码、演示与相关资料','Code, demos and resources')}"><div class="resources">${links}</div></div>`:''
 return {html,relatedLinks:related.filter(x=>x.group!=='articles')}
}
function detail(e,embedded=false){

 const isStudy=e.group==='studies'
 const materials=isStudy?studyMaterials(e):e.group==='projects'?projectMaterials(e):null
 const other=materials?.relatedLinks||relatedEntries(e)
 const isProject=isStudy||e.group==='projects'
 const resources=isProject?[]:e.links
 const section=e.group==='experience'?experienceCategory(e):null
 const isSchool=!!e.headings,isG=e.id==='g1',visual=isProject&&!isG
 const copy=section?experienceShare(e):`<button class="more" data-copy>${icon('link',17)}${t('复制链接','Copy link')}</button>`
 const title=esc(isStudy?studyFullTitle(e):txt(e.title))
 return `<article ${embedded?'id="projectPanel" class="detail" aria-labelledby="projectTitle"':'class="wrap page detail"'}>
 ${embedded?'':`<div class="detailNav"><a class="more" href="${go(isStudy?'papers/at/'+e.id:section?'experience/'+section:e.group)}">${icon('back',17)}${isStudy?t('科研经历','Research projects'):label(section||e.group)}</a>${copy}</div>`}
 <div class="detailIntro ${visual?'paired':''}">
 <div><div class="meta"><span>${esc(txt(e.kind))}</span>${isProject?projectPeriod(e):`<time>${span(e)}</time>`}${experienceLocation(e)}
 ${embedded&&isStudy?`<a class="more" href="${href(e)}">${t('研究详情','Research details')}${icon('arrow',15)}</a>`:''}${embedded?copy:''}</div>
 ${embedded?`<h2 id="projectTitle">${title}</h2>`:`<h1>${title}</h1>`}
 ${section?careerSummary(e,true):`${isStudy?projectByline(e)+entryKeywords(e):isProject?careerSummary(e,false,materials.html):`<div class="affil">${esc(txt(e.sub))}</div>`}
 ${isStudy?materials.html:''}
 <p class="lead">${isProject?`<span class="projectContext">${isStudy?t('研究背景','Research background'):t('项目背景','Project background')}</span>`:''}${esc(txt(e.desc))}</p>${isProject?'':tagList(e.tags)}`}
 ${isSchool?schoolBadges(e):''}</div>
 ${visual?`<div class="art">${cover(e,true)}</div>`:''}</div>
 ${isG?danceReplay():''}
 ${metricsList(e)}
 ${isProject?projectStory(e,embedded):e.workSections?`<div class="prose">${workSummary(e,true)}</div>`:isSchool?`<div class="schoolBody">${schoolBody(e)}</div>`:`<div class="prose">${e.body.map(v=>`<p>${esc(txt(v))}</p>`).join('')}</div>`}
 ${projectEvidence(e)}
 ${e.citation&&e.availability?`<p class="byline">${esc(txt(e.availability))}</p>`:''}
 ${resources.length?`<div class="resources">${resources.map(([zh,eng,url])=>linkOut(url,t(zh,eng))).join('')}</div>`:''}
 ${paperCitation(e)}
 ${other.length?`<section class="related"><h2>${t('延伸阅读','Related work')}</h2>${other.map(x=>`<a href="${href(x)}">${esc(txt(x.title))}${icon('next',17)}</a>`).join('')}</section>`:''}
 ${embedded?`<button class="more projectReturn" data-collapse-project>${icon('up',16)}${t('收起项目','Collapse project')}</button>`:''}
 </article>`
}
function about(){
 const supportingSkills=[
  ['自然语言处理','Natural language processing','Transformer · FinBERT · LLM · '+t('提示词设计 · 主题建模','Prompt design · Topic modeling'),'esg'],
  ['科学机器学习','Scientific machine learning','CNN · LSTM · VAE · '+t('时间序列 · 物理约束建模','Time series · Physics-informed learning'),'fault'],
  ['工程工具','Engineering tools','Python · PyTorch · NumPy · pandas · SQL · Linux · Git','arm']
 ]
 const skillRow=(title,terms,id)=>`<a class="skill" href="${href(byId[id])}"><strong>${esc(title)}</strong><span>${esc(terms)}</span>${icon('arrow',17)}</a>`
 return `<div class="wrap page about">
 <div class="pageHead"><span class="kicker">ABOUT ME</span><h1>${label('about')}</h1>
 <h2>${t('个人简介','Profile')}</h2>
 ${profileIntroduction()}
 </div>
 ${motto}
 <section class="bioTopic"><h2><span class="bioNumber">01</span> ${t('具身智能基础模型与机器人学习','Foundation models for embodied AI and robot learning')}</h2>
 <p>${t('围绕视觉语言动作模型（VLA）、世界模型（World Model）及世界动作模型（WAM），开展机器人操作策略评测、模型选型与仿真验证。','I study vision-language-action (VLA) models, world models and world action models (WAMs), focusing on how to evaluate, select and validate robot manipulation policies in simulation.')}</p>
 <p>${t('为查房机器人筛选单臂垃圾拾取策略，我在 RoboTwin 2.0 中部署并试测了 19 个 VLA/WAM 候选模型，包括 π0.5、VLAct、OpenWAM、SmolVLA、FastWAM、Efficient-WAM 和 Zero-WAM。其中 12 个完成了相同的 50 项任务，每项任务在标准和随机化场景下各测 10 回合。我以这组结果比较成功率和跨场景表现，并结合 GPU 需求提出选型建议。','To select a policy for single-arm litter pickup, I deployed and tested 19 candidate VLA/WAM models in RoboTwin 2.0, including π0.5, VLAct, OpenWAM, SmolVLA, FastWAM, Efficient-WAM and Zero-WAM. Twelve completed all 50 tasks with 10 episodes per task in each of the clean and randomized conditions. I compared success rates across those two conditions and factored GPU requirements into my recommendations.')}</p>
 <p>${t('我研究如何从客房图像中识别并定位垃圾，结合清理指令生成单臂抓取动作。我在 MuJoCo 中搭建单臂垃圾拾取与投放场景，接入控制器和 π0.5、GR00T 两种策略。对照两路相机画面与物体运动，逐步核对抓取、移动和释放，交付可复用的仿真代码、场景配置和操作文档。','I study how to identify and locate litter in guest-room images and use cleanup instructions to guide single-arm grasping. I built a single-arm litter pickup and disposal scene in MuJoCo and integrated a controller, π0.5 and GR00T. I compared two camera views with object motion during grasping, transport and release, then delivered reusable code, scene settings and instructions.')}</p>
 <div class="resources"><a class="more" href="${href(byId['robotwin'])}">${t('查看单臂垃圾拾取策略的筛选方法','How I shortlisted policies for single-arm litter pickup')}${icon('next',17)}</a>${exampleLink(byId.robotwin)}</div></section>
 <section class="bioTopic"><h2><span class="bioNumber">02</span> ${t('人形机器人运动控制与强化学习','Humanoid motion control and reinforcement learning')}</h2>
 <p>${t('我正在为我们的迎宾机器人编排舞蹈，研究如何让它平稳起舞，在转身和换步时转移重心，并在收尾时重新站稳。','I’m preparing dance routines for our reception robot. I study how it can start dancing from a standing position, shift its weight as it turns and switches feet, and come to a stable stop.')}</p>
 <p>${t('宇树 G1 的六段连跳是其中一项仿真试验。我把单目视频中的人体动作映射到 G1 的 29 个关节，在 Isaac Lab 中用强化学习训练动作跟踪策略，优化舞步之间的过渡。随后将策略导出为 ONNX，在 MuJoCo 中进行 Sim-to-Sim 验证，评估动作跟踪精度和外部扰动下的稳定性。','One experiment was a simulated six-part dance on the Unitree G1. I mapped human motion from monocular video to the G1’s 29 joints and trained a motion-tracking policy with reinforcement learning in Isaac Lab. I refined the transitions between steps, exported the policy to ONNX and tested it in MuJoCo to evaluate tracking accuracy and stability under external disturbances.')}</p>
 <p>${t('我还在 G1 真机上单独测试了远程挥手。我实现了 GPU 服务器与板载计算平台之间的跨网段通信和任务调度，支持连续挥手、实时状态反馈和异常保护。优化执行流程后，三轮测试中，从发出指令到检测到右肘开始运动平均用时约 0.56 秒。','In a separate test on a physical G1, I sent waving commands from a GPU server to the onboard computer across subnets. I implemented task scheduling, repeated waving, real-time status feedback and safety checks. After I optimized the execution sequence, the delay from sending a command to detecting movement at the right elbow averaged about 0.56 seconds over three trials.')}</p>
 <div class="resources"><a class="more" href="${href(byId.g1)}">${t('查看 G1 舞蹈仿真试验','Explore the G1 dance simulation')}${icon('next',17)}</a><a class="more" href="${href(byId['g1-wave'])}">${t('阅读 G1 远程挥手实测记录','Read the G1 waving test results')}${icon('next',17)}</a>${exampleLink(byId.g1)}</div></section>
 <section class="bioTopic"><h2><span class="bioNumber">03</span> ${t('机器人视觉感知与多模态理解','Robot vision and multimodal understanding')}</h2>
 <p>${t('负责商用服务机器人视觉感知算法研发，面向酒店迎宾、客房巡检和人机交互等真实应用场景，开展多类别目标检测、物品识别、实例分割、人体姿态分析、人物属性识别及行为判断。','I develop perception algorithms for commercial service robots that greet hotel guests, inspect rooms and interact with people. My work covers multi-class object detection, object recognition, instance segmentation, human pose analysis, attribute recognition and behavior assessment.')}</p>
 <p>${t('结合传统计算机视觉、深度学习与视觉语言模型（VLM），构建融合目标类别、空间位置、物体轮廓及场景语义的视觉感知流程。基于 Qwen3-VL 与 SAM 2.1 开展图像和视频中的目标定位、物品实例分割及逐帧轮廓提取。','I combine classical computer vision, deep learning and vision-language models (VLMs) to interpret object categories, spatial locations, contours and scene semantics. In offline image and video analysis, I use Qwen3-VL and SAM 2.1 to locate objects, segment individual instances and extract contours frame by frame.')}</p>
 <p>${t('具备相机内外参标定、图像矫正、空间几何计算、目标测距、视觉模型部署及 ROS 2 系统联调经验，关注复杂场景下的识别精度、实时性能和系统可靠性。','I work with intrinsic and extrinsic camera calibration, image rectification, spatial geometry, distance estimation, vision model deployment and ROS 2 integration. On physical robots, I focus on accuracy, real-time performance and reliability in complex environments.')}</p>
 <a class="more" href="${href(byId['vision'])}">${t('查看迎宾机器人视觉项目','Explore the reception robot’s vision system')}${icon('next',17)}</a></section>
 <section class="bioTopic"><h2><span class="bioNumber">04</span> ${t('多模态融合与科学智能','Multimodal fusion and AI for science')}</h2>
 <h3><span class="meta">${span(byId.pipes)}</span><a class="more" href="${href(byId.pipes)}">${t('香港科技大学 · 高层住宅供水管网泄漏检测','HKUST · Leak detection in high-rise buildings')}${icon('next',17)}</a></h3>
 <p>${t('我主导香港创新及科技基金（ITF）智能管网项目的算法研究，对接政府部门和合作企业。我研究如何融合压力、振动和流量信号来检测异常，并探索用水力学约束改进泄漏定位。为解决真实泄漏样本不足的问题，我采用 Sim-to-Real 迁移学习，用水力仿真数据预训练模型，再用少量现场数据微调。高层住宅现场实验中，泄漏检测 F1 达到 0.94。','I led algorithm research for a smart water network project funded by Hong Kong’s Innovation and Technology Fund (ITF) and worked with government and industry partners. I studied how to combine pressure, vibration and flow signals to detect anomalies and how hydraulic constraints could improve leak localization. Because field examples of leaks were scarce, I used sim-to-real transfer learning. I pretrained a model on hydraulic simulations and fine-tuned it on a small set of field observations. It achieved a leak detection F1 score of 0.94 in a high-rise residential building.')}</p>
 <h3><span class="meta">${span(byId.esg)}</span><a class="more" href="${href(byId.esg)}">${t('南方科技大学 · 招聘文本中的环境与社会信息','Southern University of Science and Technology · ESG classification of job postings')}${icon('next',17)}</a></h3>
 <p>${t('我参与清洗约 3 TB 的原始招聘文本，用大语言模型为训练样本生成初始标签，再用人工复核后的样本微调 FinBERT，将文本分为环境、社会和非 ESG 三类。','I helped clean about 3 TB of raw job postings. I used a large language model to label training samples, then fine-tuned FinBERT on the human-reviewed labels to classify text as environmental, social or non-ESG.')}</p>
 <h3><span class="meta">${span(byId.finance)}</span><a class="more" href="${href(byId.finance)}">${t('香港理工大学 · 房地产新闻与股价波动','The Hong Kong Polytechnic University · Real estate news and stock prices')}${icon('next',17)}</a></h3>
 <p>${t('我用主题模型提取不同时期房地产新闻的关注点，将这些特征与同期金融时间序列对齐，再用 LSTM 构建多因子模型，研究新闻主题的变化与股价波动之间的关系。','I used topic modeling to track shifts in real estate news coverage. I aligned the topic features with financial time series and built a multifactor LSTM model to study how changes in coverage related to stock price movements.')}</p>
 <h3><span class="meta">${span(byId.wsi)}</span><a class="more" href="${href(byId.wsi)}">${t('复旦大学 · 病理切片图像分级','Fudan University · Grading pathology image patches')}${icon('next',17)}</a></h3>
 <p>${t('同一张病理切片中，不同区域的中性粒细胞密度可能相差很大。我用迁移学习训练模型，按细胞密度对 5 万余个病理图像块进行三级分类，图像块分类准确率达到 96%。','Neutrophil density can vary widely across a single pathology slide. I used transfer learning to classify more than 50,000 image patches into three grades by neutrophil density. The model achieved 96% accuracy at the patch level.')}</p>
 <p>${t('在复旦大学做博士后期间，我也研究了如何','At Fudan, I also studied how to ')}<a href="${href(byId.spectra)}"><u>${t('从质谱推断分子结构','infer molecular structures from mass spectra')}</u></a>${t('。我用 Seq2Seq 和 Transformer 读取谱峰序列，生成表示候选分子结构的 SMILES 字符串。','. I used Seq2Seq and Transformer models to generate candidate SMILES strings from sequences of spectral peaks.')}</p>
 <h3><span class="meta">${span(byId.phd)} · ${t('博士研究','Doctoral research')}</span><a class="more" href="${href(byId.thesis)}">${t('中国科学院大学 · 自然时间序列建模','University of Chinese Academy of Sciences · Modeling natural time series')}${icon('next',17)}</a></h3>
 <p>${t('读博期间，我研究不同预测任务需要多长的观测记录。我用卷积网络和 LSTM 重建太阳黑子的时空分布，分析降水与泉流量之间的滞后关系，并用历史地震目录做回溯检验。','During my PhD, I studied how much observation history different forecasting tasks require. I used convolutional networks and LSTMs to reconstruct sunspot patterns over time, analyzed the lag between rainfall and spring discharge, and ran retrospective tests on historical earthquake catalogs.')}</p>
 <p>${t('在','In a study of ')}<a href="${href(byId.lattice)}"><u>${t('二维渗流研究','two-dimensional percolation')}</u></a>${t('中，我参与构建蒙特卡洛模拟数据集，设计并比较了 4 种卷积网络，用格点图识别从局部连通到整体贯通的临界区间。',', I helped build a dataset using Monte Carlo simulations. I designed and compared four convolutional networks to identify when a connected cluster first spans the lattice.')}</p>
 <p>${t('读博期间，我还用','During my PhD, I also used ')}<a href="${href(byId.nlp)}"><u>${t('自然语言处理方法分析公众评论','natural language processing to analyze public comments')}</u></a>${t('。我用 LDA 提取讨论主题，再用 SnowNLP 比较不同类别评论的情感分布。','. I used LDA to identify topics and SnowNLP to compare sentiment distributions across categories.')}</p></section>
 <section class="bioTopic"><h2><span class="bioNumber">05</span> ${t('我的研究方向','Research interests')}</h2>
 <p>${t('我希望探索如何让机器人从视觉、语言和物理交互中学习，理解环境的动态变化，预测不同动作可能产生的结果，并将这些能力转化为可靠的决策与运动行为。','I study how robots can learn from vision, language and physical interaction to understand changing environments, predict the consequences of different actions and use those predictions to make reliable decisions and move effectively.')}</p>
 <p>${t('长期关注具身智能模型的泛化能力、世界模型驱动的机器人学习、视觉与运动控制的协同，以及从仿真环境向真实世界的迁移。','My long-term interests include generalization in embodied AI, robot learning with world models, coordination between vision and motion control, and transfer from simulation to the real world.')}</p>
 <a class="more" href="${go('experience')}">${t('查看工作与教育时间轴','Explore my career and education')}${icon('next',17)}</a></section>
 <section class="skillDirectory"><h2>${label('expertise')}</h2>
 ${technologyTopics.map(([,cn,eng,terms,id])=>skillRow(t(cn,eng),terms.join(' · '),id)).join('')}
 </section>
 <section class="additionalSkills"><h2>${t('跨领域研究与工程能力','Cross-disciplinary research and engineering skills')}</h2>
 ${supportingSkills.map(([cn,eng,s,id])=>skillRow(t(cn,eng),s,id)).join('')}</section>
 <section><h2>${t('语言与资格','Languages & qualifications')}</h2><p>${t('普通话为母语，英语可用于商务沟通，粤语可用于基础交流。','Native Mandarin, business English and conversational Cantonese at a basic level.')}</p><p>${t('大学英语六级 · 普通话二级甲等 · C2 驾驶证','CET-6 · Mandarin Level 2-A · C2 driving licence')}</p></section>
 <section><h2>${t('联系我','Get in touch')}</h2><div class="resources">${linkOut('mailto:cheng.shu228@mail.com','cheng.shu228@mail.com')}${social.map(([name,url])=>linkOut(url,name)).join('')}</div></section>
 <section id="siteMaintenance" aria-labelledby="siteHeading">
 <h2 id="siteHeading" tabindex="-1">${t('关于本站','About this site')}</h2>
 <p>${t('我从 2024 年 2 月起维护这个中英文网站。网站最初使用 Academic Pages 模板，后来我用 HTML、CSS 和 JavaScript 重新设计了时间轴、关键词搜索和手机端阅读界面，通过 GitHub Pages 发布。','I have maintained this site in Chinese and English since February 2024. I started with Academic Pages and used HTML, CSS and JavaScript to redesign the timeline, keyword search and mobile reading experience. I publish the site on GitHub Pages.')}</p>
 <div class="resources">${linkOut(github+'/chengshu228.github.io',t('网站源码','Website source'))}${linkOut(github+'/chengshu228',t('个人主页 README','Profile README'))}</div>
 </section></div>`
}
function theme(){
 const b=$('#theme')
 document.documentElement.toggleAttribute('data-dark',dark)
 b.innerHTML=icon(dark?'sun':'moon',20);b.setAttribute('aria-label',dark?t('浅色模式','Light mode'):t('深色模式','Dark mode'))
 $('meta[name="theme-color"]').content=dark?'#070e1a':'#ffffff'
}
function render(reset=false){
 disposeShowcase?.()
 disposeShowcase=null
 if(reset)firstProject=0
 let route=location.hash.slice(1)||direct||'home'
 if(route==='projects/page'){
  route='about/site'
  history.replaceState(history.state,'',go(route))
 }
 // Keep bookmarks to retired subsections on the corresponding research topic.
 for(const [id,section,alias] of [['pipes','review','leak'],['thesis','spring','spring']]){
  const parent='papers/study/'+id
  const local=direct==='projects/'+id
  if(route===parent+'/'+section||route==='projects/'+alias||(local&&route===section)){
   route=parent
   history.replaceState(history.state,'',local?location.pathname+location.search:go(parent))
   break
  }
 }
 let [page,id,recordId]=route.split('/')
 // Keep published /projects/... pages, bookmarks and old hash links working.
 if(page==='projects'&&studyIds.has(id)){recordId=id;id='study';page='papers'}
 const study=page==='papers'&&studyIds.has(recordId)?byId[recordId]:null
 if(page==='projects'&&id==='robotwin'&&byId[id]?.group==='articles')page='articles'
 if(page==='experience'&&byId[id]?.group==='experience'){recordId=id;id=experienceCategory(byId[id])}
 if(articles.some(e=>e.id===page)){id=page;page='articles'}

 k=navKeys.includes(page)?page:'home'
 item=hasReader()?null:pages[k]?.find(x=>x.id===id)
 const reading=reset&&k==='papers'?history.state?.reading:null
 if(k==='papers'&&reset){
  activeStudy=study?.id||(reading?reading.active:compactExperience.matches?null:studyDetails[0]?.id)
 }
 if(reset){
  filter=page==='experience'&&['education','job'].includes(id)?id:'all'
  if(page==='articles'&&id==='field'&&recordId==='frontier-science')filter=recordId
  if(k==='home')selectedRecord=null
  else if(hasReader())selectedRecord=byId[id]?.group===k?id:null
  if(k!=='projects'&&hasReader()&&selectedRecord)filter=readerCategory(byId[selectedRecord])
  if(k==='experience'&&filter!=='all'){
   const entry=byId[recordId]
   selectedExperience[filter]=entry?.group==='experience'&&experienceCategory(entry)===filter?recordId:null
  }
  year='all';q='';reverse=false
 }
 const chosen=item?[item.group==='studies'?studyFullTitle(item):txt(item.title),item.outcome&&txt(item.sub)].filter(Boolean).join(' · '):k==='home'?t('具身智能与机器人','Robotics & Embodied AI'):label(k)
 document.title=t('程术 Shu Cheng','Shu Cheng')+' · '+chosen
 document.documentElement.lang=t('zh-CN','en')
 const summary=item?.outcome?txt(item.outcome).join(''):item?txt(item.desc):hasReader()?readerSummary():({
  home:t("程术，具身智能算法工程师，中国科学院大学博士，先后在复旦大学、香港理工大学和香港科技大学从事博士后研究。现于上海研发服务机器人的视觉感知与运动控制算法，负责迎宾机器人舞蹈控制与查房机器人垃圾识别、定位和单臂抓取。","Shu Cheng develops visual perception and motion control algorithms for service robots in Shanghai. He earned his PhD at the University of Chinese Academy of Sciences and conducted postdoctoral research at Fudan University, The Hong Kong Polytechnic University and the Hong Kong University of Science and Technology."),
  about:t(`程术的研究与工程经历、${technologyTopics.length} 个核心技术方向及联系方式。`,`Research, engineering experience, ${technologyTopics.length} core technology areas and contact details for Shu Cheng.`),
  experience:t('程术的工作经历、博士后研究与教育背景。','Shu Cheng’s work experience, postdoctoral research and education.')
 })[k]
 pageMetadata(item,k,document.title,summary)
 $('#nav').innerHTML=navKeys.map(v=>`<a ${v===k?'aria-current="page"':''} href="${go(v)}">${label(v)}</a>`).join('')
 for(const link of document.querySelectorAll('a.brand'))link.href=go('home')
 $('#nav').ariaLabel=t('主导航','Main navigation')
 syncSearch()
 $('#language').innerHTML=icon('globe',17)+t('EN','中');$('#language').ariaLabel=t('English','简体中文')
 $('#octo').href=github;$('#octo').innerHTML=icon('github',21)
 $('#toplink').innerHTML=t('回到顶部','Back to top')+icon('up',15)
 theme()
 $('main').innerHTML=item?detail(item):k==='home'?home():k==='about'?about():listPage(k)
 if(!item&&k==='home')setupShowcase()
 if(k==='papers'&&studies.length){
  showStudy()
  if(study)studyMetadata()
 }
 if(!item)result(!study)
 if(reading){
  requestAnimationFrame(()=>restoreResearch(reading))
 }else if(reset&&study){
  requestAnimationFrame(()=>{
   revealStudyChoice()
   const target=compactExperience.matches?studyTarget($('#study-'+study.id)):$('.studyTimeline')
   target?.scrollIntoView({block:'start',behavior:'instant'})
   $('#study-'+study.id)?.focus({preventScroll:true})
  })
 }else if(reset&&route==='papers/publications'){
  requestAnimationFrame(()=>{
   const outputs=$('#academicOutputs')
   outputs?.scrollIntoView({block:'start',behavior:'instant'})
   $('#publications')?.focus({preventScroll:true})
  })
 }else if(reset&&!item&&((hasReader()&&id)||(k==='experience'&&filter!=='all'&&recordId))){
  requestAnimationFrame(()=>{
   const target=compactExperience.matches?$('.projectChoices [aria-expanded=true],.experienceChoices [aria-expanded=true]'):$('#projectPanel,#experiencePanel')
   target?.scrollIntoView({block:'start',behavior:'instant'})
  })
 }
 if(route==='about/site')requestAnimationFrame(()=>{
  $('#siteMaintenance')?.scrollIntoView({block:'center',behavior:'instant'})
  if(reset)$('#siteHeading')?.focus({preventScroll:true})
 })
 if(reset&&route==='history')requestAnimationFrame(()=>$('#history')?.scrollIntoView({block:'start',behavior:'instant'}))
 if(route==='expertise')$('#expertise').scrollIntoView({block:'start'})
}
// A translation can change the height of the introduction and every timeline entry.
function keepTimelinePosition(){
 const controls=$('.history .controls')
 if(!controls||controls.getBoundingClientRect().top>$('body>header').getBoundingClientRect().bottom+1)return
 const mobile=compactExperience.matches
 const selector=mobile?'.history .lookup,.history .dateRail>button,.history .dateRail>article,.history .empty':'.history .lookup,.history #results article,.history .empty'
 const edge=controls.getBoundingClientRect().bottom
 const rows=[...document.querySelectorAll(selector)]
 const index=rows.findIndex(row=>row.getBoundingClientRect().bottom>edge)
 if(index<0)return
 // Keep the same paragraph or chart in view when the translated body reflows.
 const blocks='.articleBody > *, .paperSection, .schoolBody section, .prose > *, .jobBody > *, .workTopic, .experiment, .danceReplay'
 const parts=[...rows[index].querySelectorAll(blocks)]
 let part=parts.findIndex(x=>Math.abs(x.getBoundingClientRect().top-edge)<20)
 if(part<0)part=parts.findIndex(x=>x.getBoundingClientRect().bottom>edge&&x.getBoundingClientRect().top<=edge)
 const rect=(parts[part]||rows[index]).getBoundingClientRect()
 const fraction=(edge-rect.top)/rect.height
 const rail=$('.history .dateRail')
 const first=rail&&!mobile?[...rail.children].findIndex(b=>b.offsetTop+b.offsetHeight>rail.scrollTop):-1
 const offset=first>=0?(rail.scrollTop-rail.children[first].offsetTop)/rail.children[first].offsetHeight:0
 return ()=>{
  const node=document.querySelectorAll(selector)[index]
  const row=(node?.querySelectorAll(blocks)[part]||node)?.getBoundingClientRect()
  if(row)scrollBy(0,row.top+row.height*fraction-edge)
  const next=$('.history .dateRail')
  if(first>=0&&next?.children[first]){
   const start=next.children[first]
   next.scrollTop=start.offsetTop+start.offsetHeight*offset
  }
 }
}
$('#language').onclick=()=>{
 const restore=k==='papers'?researchPosition():keepTimelinePosition()
 const openNotes=[...document.querySelectorAll('main details')].map(d=>d.open)
 const showTools=$('[data-topics]')?.getAttribute('aria-expanded')==='true'
 en=!en
 const currentURL=new URL(location.href)
 const relative=currentURL.pathname.slice(siteRoot.pathname.length).replace(/^en\//,'')
 currentURL.pathname=new URL(pageAddress(relative)).pathname
 if(currentURL.searchParams.has('lang'))currentURL.searchParams.set('lang',en?'en':'zh')
 history.replaceState(history.state,'',currentURL)
 try{localStorage.setItem('shu-locale',en?'en':'zh')}catch{}
 render()
 document.querySelectorAll('main details').forEach((d,i)=>{d.open=!!openNotes[i]})
 if(showTools)$('[data-topics]')?.setAttribute('aria-expanded','true')
 if(k==='papers')restoreResearch(restore)
 else restore?.()
}
$('#theme').onclick=()=>{dark=!dark;try{localStorage.setItem('shu-technical-theme',dark?'dark':'light')}catch{}theme()}
$('#toplink').onclick=()=>{scrollTo(0,0);$('.brand').focus()}
const demo=$('#demo')
demo.addEventListener('close',()=>{demo.innerHTML=''})
demo.onclick=ev=>{if(ev.target===demo||ev.target.closest('[data-close]'))demo.close()}
document.addEventListener('click',async ev=>{
 const el=ev.target.closest('button,a')
 if(!el)return
 if(el.hasAttribute('data-topics')){
  el.setAttribute('aria-expanded',String(el.getAttribute('aria-expanded')!=='true'))
  return
 }
 if(el.dataset.study){selectStudy(el.dataset.study);return}
 if(el.hasAttribute('data-close-study')){selectStudy(activeStudy,true);return}
 if(el.dataset.researchJump&&!ev.metaKey&&!ev.ctrlKey&&!ev.shiftKey&&!ev.altKey){
  ev.preventDefault()
  const returning=el.dataset.researchJump==='researchOverview'
  const target=returning&&activeStudy?new URL(href(byId[activeStudy]),document.baseURI).href:el.href
  if(location.href!==target)history.pushState(null,'',target)
  if(returning&&activeStudy){
   studyMetadata()
   revealStudyChoice()
   const mark=studyBookmarks.get(activeStudy)
   if(mark?.area==='detail')restoreResearch(mark)
   else if(compactExperience.matches)studyTarget($('#study-'+activeStudy)).scrollIntoView({block:'start',behavior:'instant'})
   else $('#researchOverview').scrollIntoView({block:'start',behavior:'instant'})
  }else document.getElementById(el.dataset.researchJump)?.scrollIntoView({block:'start',behavior:'instant'})
  saveResearch()
  return
 }
 if(el.hasAttribute('data-reader-top')){
  const mobile=compactExperience.matches
  const title=mobile?$('.dateRail [aria-expanded=true]'):$('#projectTitle')
  title.focus({preventScroll:true})
  const target=mobile?title:$('#projectPanel')
  target.scrollIntoView({block:'start',behavior:'instant'})
  return
 }
 if(el.dataset.history){chooseRecord(el.dataset.history);return}
 if(el.dataset.closeJob){
  if(k==='home')chooseRecord(el.dataset.closeJob)
  else chooseExperience(el.dataset.closeJob)
  return
 }
 if(el.hasAttribute('data-project-list')){returnToProjects();return}
 if(el.hasAttribute('data-collapse-project')){chooseRecord(selectedRecord);return}
 if(el.dataset.project){chooseRecord(el.dataset.project);return}
 if(el.dataset.record){
  if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return
  ev.preventDefault()
  if(hasReader())chooseRecord(el.dataset.record)
  else chooseExperience(el.dataset.record)
  return
 }
 if(el.hasAttribute('data-play'))openDemo()
 if(el.dataset.filter){
  filter=el.dataset.filter
  if(k!=='home')year='all'
  if(k==='experience')history.replaceState(null,'',go(filter==='all'?'experience':'experience/'+filter))
  setFilters();[...document.querySelectorAll('[data-filter]')].find(m=>m.dataset.filter===filter)?.focus({preventScroll:true})
 }
 if(el.id==='sort'){reverse=!reverse;setFilters();$('#sort').focus({preventScroll:true})}
 if(el.hasAttribute('data-reset'))setFilters(true)

 if(el.dataset.reference){
  const source=el.closest('article').querySelector(`[data-value="${el.dataset.reference}"]`)
  if(!source)return
  const original=el.innerHTML
  try{
   await navigator.clipboard.writeText(source.textContent)
   el.disabled=true
   el.textContent=t('已复制','Copied')
   setTimeout(()=>{el.innerHTML=original;el.disabled=false},1600)
  }catch{
   const details=source.closest('details')
   if(details)details.open=true
   const range=document.createRange()
   range.selectNodeContents(source)
   const selection=window.getSelection()
   selection.removeAllRanges();selection.addRange(range)
   source.scrollIntoView({block:'nearest'})
   el.textContent=t('已选中，请复制','Selected, copy manually')
   setTimeout(()=>{el.innerHTML=original},3000)
  }
  return
 }
 if(el.hasAttribute('data-copy')){
  const entry=byId[el.dataset.shareExperience||el.dataset.shareStudy]||
   ((k==='home'||hasReader())&&byId[selectedRecord])||item
  const shareURL=pageAddress(pagePath(entry,k))
  try{
   await navigator.clipboard.writeText(shareURL)
   el.innerHTML=icon('check',17)+t('已复制','Copied')
   clearTimeout(el.copyTimer)
   el.copyTimer=setTimeout(()=>{el.innerHTML=icon('link',16)+t('复制链接','Copy link')},1600)
  }
  catch{let field=document.createElement('input');field.className='linkField';field.readOnly=true;field.value=shareURL;field.ariaLabel=t('分享链接','Share link');el.replaceWith(field);field.select()}
 }
 if(el.tagName==='A'&&el.href===location.href&&el.closest('header,footer')){ev.preventDefault();scrollTo(0,0)}
})
document.addEventListener('change',e=>{
 const input=e.target
 if(input.hasAttribute('data-article-field')){
  filter=input.value
  year='all'
  setFilters()
  $('[data-article-field]')?.focus({preventScroll:true})
  return
 }
 if(input.id==='year'){
  year=input.value
  if(k==='home')selectedRecord=null
  result()
  revealTimelineStart()
 }
 if(input.hasAttribute('data-chapter')&&input.value){
  const section=document.getElementById(input.value)
  section.focus({preventScroll:true})
  section.scrollIntoView({block:'start',behavior:'instant'})
  input.value=''
 }
})
document.addEventListener('input',e=>{
 if(e.target.matches('[data-arm-controls] input'))updateArmDemo(e.target.closest('[data-arm-controls]'))
 const key=e.target.dataset.collectionInput
 if(key&&Object.hasOwn(collectionPlan,key)){
  collectionPlan[key]=e.target.valueAsNumber
  e.target.closest('label').querySelector('[data-current]').textContent=collectionPlan[key]
  e.target.closest('.collectionCalc').querySelector('output').innerHTML=collectionYield()
 }
 if(e.target.id==='extraWins')e.target.nextElementSibling.value=coverageResult(e.target.valueAsNumber)
 if(e.target.id==='search'){q=e.target.value;if(k==='home')selectedRecord=null;result()}
})
// Store positions on individual browser entries, never in the URL sent to another reader.
let studyScrollTimer
window.addEventListener('scroll',()=>{
 if(k!=='papers')return
 const current=location.href
 clearTimeout(studyScrollTimer)
 studyScrollTimer=setTimeout(()=>{if(location.href===current)saveResearch()},120)
},{passive:true})
document.addEventListener('click',event=>{
 if(k==='papers'&&event.target.closest('a[href]'))saveResearch()
},true)
window.addEventListener('pagehide',saveResearch)
window.addEventListener('popstate',()=>{
 const lang=requestedLocale()||(location.pathname.startsWith(siteRoot.pathname+'en/')?'en':'zh')
 if(en!==(lang==='en')){
  en=lang==='en'
  render(true)
 }
})
window.addEventListener('hashchange',()=>{clearTimeout(studyScrollTimer);if(demo.open)demo.close();render(true);if(location.hash!=='#expertise')scrollTo(0,0);$('main').focus({preventScroll:true})})
window.addEventListener('pagehide',()=>{if(demo.open)demo.close()})
const syncSearch=typeof createSiteSearch==='function'?createSiteSearch():()=>{}
render(true)
function methodGraphic(id,level=2){
 const flows={
  vision:[['一次观测如何传到下游','Following a single observation'],[['视觉测试台','Vision bench'],['ROS 2 消息','ROS 2 message'],['下游接收端','Receiving service']],['逐项核对同一条观测，区分视觉识别误差与消息传递问题。','Comparing fields at each step separates recognition errors from transport issues.']],
  arm:[['从通用评测到单臂拾取验证','From benchmark to pickup test'],[['RoboTwin 选型','RoboTwin screening'],['MuJoCo 仿真','MuJoCo simulation'],['π0.5 与 GR00T 验证','π0.5 and GR00T testing']],['以 π0.5 为例，标准场景成功 376/500 回合，随机化场景成功 263/500 回合。两者相差 22.6 个百分点。这些分数只反映基准表现，不能推算真机拾取成功率。','In RoboTwin, π0.5 succeeded in 376 of 500 standard episodes and 263 of 500 randomized episodes, a gap of 22.6 percentage points. These scores do not measure pickup success on the physical robot.']],
  robotwin:[['一轮完整评测','One complete run'],[['50 项操作任务','50 tasks'],['2 种场景','2 conditions'],['各 10 回合','10 episodes each']],['每项任务在标准场景和随机化场景中各运行 10 回合，共 1,000 回合。','Ten episodes per task in each of two settings total 1,000 episodes.']],
  pipes:[['关阀实验 · 传感器配置对比','Closed-valve test · sensor comparison'],[['仅压力 · 0.9851','Pressure · 0.9851'],['压力 + 流量 · 0.9924','Pressure + flow · 0.9924']],['图中两项数值均为关阀实验中的泄漏检测 F1，用于评估是否需要加装流量传感器。','The two F1 scores compare leak detection with the valve closed to help assess whether to add a flow sensor.']],
  inspect:[['人工标注线段的三项检查','Three checks on annotated lines'],[['轴线夹角','Angle'],['交点区间','Intersection range'],['手柄距离','Handle distance']],['分别检查手柄轴线与卡口的几何关系。没有有效标注时返回“未知”。','The test uses annotated handle and holder geometry. Without valid annotations the result is unknown.']],
  esg:[['从招聘文本到分类模型','From job descriptions to a classifier'],[['清洗原始文本','Clean text'],['模型标注与人工复核','Label and review'],['微调 FinBERT','Tune FinBERT']],['分类标签为环境、社会和非 ESG。','Labels cover environmental, social and non-ESG topics.']]
 }
 if(!flows[id])return ''
 const [heading,nodes,desc]=flows[id]
 const connector=id==='robotwin'?'<span aria-hidden="true">×</span>':icon('next',17)
 return `<section class="pathway"><h${level}>${txt(heading)}</h${level}><div>${nodes.map(n=>`<strong>${txt(n)}</strong>`).join(connector)}</div><p>${txt(desc)}</p></section>`
}
