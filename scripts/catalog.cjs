// This function runs in the site so page titles, localized copy and taxonomy use the same data as the readers.
module.exports=async function catalog(){
 const {robotwinStaticResults}=await import(new URL('articles/robotwin/tasks.js',document.baseURI))
 const benchmark=robotwinStaticResults(en)
 const sections={home:t('首页','Home'),experience:label('experience'),projects:label('projects'),papers:label('papers'),articles:label('articles'),about:label('about')}
 const summaries={
  home:t('程术，中国科学院大学博士，具身智能算法工程师。在上海从事机器人学习、视觉感知和运动控制研发，研究 VLA、世界模型与机器人在真实场景中的应用。','Shu Cheng is an embodied AI engineer in Shanghai with a PhD from UCAS. Explore his work on robot learning, perception, motion control, VLA policies and world models.'),
  experience:t('程术的工作与研究合作、博士后经历和教育背景，涵盖机器人算法、科学智能、自然语言处理及机器学习。','Work, research collaborations and education in robotics, AI for science, natural language processing and machine learning.'),
  projects:t('迎宾机器人舞蹈与平衡控制、视觉感知和访客意图判断，以及查房机器人的物品检测、垃圾定位和单臂拾取。','Robotics projects with results and demonstrations, from humanoid dance and balance to visitor perception, object detection and single-arm litter pickup.'),
  papers:t('研究课题、学术论文、会议与专利，涵盖智能管网泄漏检测、地震与时间序列建模、病理影像和自然语言处理。','Research projects, publications, conference presentations and patents in leak detection, seismic modelling, time series, medical imaging and language processing.'),
  articles:t('机器人学习、VLA/WAM 评测、视觉感知、ROS 2、智能体、工程实践与前沿科学研究。','Technical writing on robot learning, VLA/WAM evaluation, perception, ROS 2, AI agents, engineering practice and frontier science research.'),
  about:t('了解程术的研究背景、技术方向、机器人研发经历和联系方式。','Shu Cheng’s research background, technical interests, work in robotics and contact information.')
 }
 const prefix=en?'en/':''
 const name=e=>e.group==='studies'?studyFullTitle(e):txt(e.title)
 const lead=e=>txt(e.desc)||txt(e.sub)
 const rows=[...experience,...projects,...studyDetails,...research,...articles]
 const lists={experience,projects,papers:[...studyDetails,...research],articles}
 const cardTitles={home:t('具身智能与机器人','Robotics & Embodied AI'),about:t('关于程术','About Shu Cheng')}
 const titleFor=k=>cardTitles[k]||sections[k]
 const list=items=>'<ul>'+items.map(e=>'<li><a href="'+prefix+pagePath(e)+'">'+esc(name(e))+'</a></li>').join('')+'</ul>'
 const nav=navKeys.map(v=>'<a href="'+prefix+pagePath(null,v)+'">'+esc(sections[v])+'</a>').join('')
 function clean(html,title){
  const box=document.createElement('div')
  box.innerHTML=html
  box.querySelectorAll('button,select,input,textarea,dialog,script,.chapterPicker,.articleEnd,.projectReturn,.detailNav,.meta .more,.actions,.showcase,.slidePages,robotwin-tasks,[hidden]').forEach(n=>n.remove())
  box.querySelectorAll('h1,#projectTitle,#studyTitle,#experienceTitle').forEach(n=>n.remove())
  box.querySelectorAll('details').forEach(n=>n.open=true)
  for(const [selector,html] of [['robotwin-models',benchmark.models],['robotwin-comparison',benchmark.tasks]]){
   const node=box.querySelector(selector)
   if(!node)continue
   node.insertAdjacentHTML('beforebegin',html)
   node.remove()
  }
  box.querySelectorAll('video').forEach(v=>{v.removeAttribute('autoplay');v.preload='none'})
  box.querySelectorAll('a[href]').forEach(a=>{
   const u=new URL(a.href)
   if(u.origin!==location.origin)return
   const parts=u.hash.slice(1).split('/')
   const related=byId[parts.at(-1)]
   if(related) a.href=prefix+pagePath(related)
   else if(sections[parts[0]])a.href=prefix+pagePath(null,parts[0])
  })
  box.querySelectorAll('[aria-controls],[aria-labelledby],[aria-describedby]').forEach(el=>{
   for(const key of ['aria-controls','aria-labelledby','aria-describedby']){
    if(el.hasAttribute(key)&&el.getAttribute(key).split(/\s+/).some(id=>!box.querySelector('#'+CSS.escape(id))))el.removeAttribute(key)
   }
  })
  return '<article class="wrap page"><h1>'+esc(title)+'</h1>'+box.innerHTML+'</article>'
 }
 const result=navKeys.map(key=>{
  const path=pagePath(null,key)
  const titles={home:t('程术 Shu Cheng · 具身智能与机器人','Shu Cheng · Robotics & Embodied AI'), about:t('关于程术','About Shu Cheng')}
  const title=titles[key]||sections[key]
  let body=key==='home'?profileIntroduction()+motto:key==='about'?about():'<p>'+esc(summaries[key])+'</p>'
  if(key==='home')body+='<h2>'+esc(label('featured'))+'</h2>'+list([...projects,byId.pipes])
  if(key==='home')body+='<h2>'+esc(label('articles'))+'</h2>'+list(articles.slice().sort((a,b)=>b.from.localeCompare(a.from)).slice(0,3))
  if(key==='papers')body+='<h2>'+esc(t('科研经历','Research experience'))+'</h2>'+list(studyDetails)+'<h2>'+esc(t('学术成果','Publications'))+'</h2>'+list(research)
  else if(key==='articles'){
   const frontier=articles.filter(entry=>entry.area==='frontier-science')
   body+=list(articles.filter(entry=>entry.area!=='frontier-science'))
   body+='<h2>'+esc(label('frontier-science'))+'</h2>'
   body+=frontier.length?list(frontier):'<p>'+t('该板块暂无文章。','No articles in this section yet.')+'</p>'
  }
  else if(lists[key])body+=list(lists[key])
  return {path,route:key==='home'?'':key,title,card:titleFor(key),section:sections[key],description:summaries[key],main:clean(body,title),items:lists[key]?.map(e=>pagePath(e)),kind:key,nav}
 })
 for(const e of rows){
  const path=pagePath(e), title=name(e)
  const cases={articles:articleDetail,experience:experiencePanel,studies:studyContent,papers:paperDetail,projects:x=>detail(x,true)}
  const section=e.group==='studies'?t('科研经历','Research experience'):e.kind[0]==='教育'?t('教育经历','Education'):sections[e.group]
  const role=e.group==='experience'?txt(e.sub):''
  result.push({path,route:e.group==='experience'?'experience/'+experienceCategory(e)+'/'+e.id:path.slice(0,-1),title,section,card:title,description:[role,lead(e)].filter(Boolean).join(' · '),kind:e.group,nav,
   main:clean(cases[e.group](e),title),image:e.image,id:e.id,doi:e.doi,role,keywords:e.keywords?.map(txt)})
 }
 return result
}
