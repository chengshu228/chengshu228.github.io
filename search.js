// Search the portfolio data locally. Only build the text index when a visitor searches.
function createSiteSearch(){
 const trigger=document.createElement('button')
 trigger.type='button'
 trigger.id='openSearch'
 trigger.setAttribute('aria-haspopup','dialog')
 trigger.setAttribute('aria-controls','siteSearch')
 trigger.setAttribute('aria-keyshortcuts','Control+k Meta+k')
 $('#octo').before(trigger)
 const dialog=document.createElement('dialog')
 dialog.id='siteSearch'
 document.body.append(dialog)
 const shortcut=/Mac|iPhone|iPad/.test(navigator.platform)?'⌘ K':'Ctrl K'
 const clean=s=>s.replace(/\s+/g,' ').trim()
 const fold=s=>s.normalize('NFKC').toLowerCase().replace(/π/g,'pi').replace(/\bgroot\b/g,'gr00t').replace(/[-‐‑–_\s]+/g,'')
 let index=null,language,scope,passages,items,field,results,notice
 let marked=null,timer
 const title=e=>e.group==='studies'?studyFullTitle(e):txt(e.title)
 function buildIndex(){
  // An inert template handles rich guides and custom pages without loading their media.
  const template=document.createElement('template')
  function text(html){
   template.innerHTML=html
   const fragment=template.content
   fragment.querySelectorAll('script,style,svg,button,select,.waveRefs,.articleEnd,.related,.projectResources').forEach(el=>el.remove())
   fragment.querySelectorAll('div,li,h2,h3,h4,p,td,th,pre,dt,dd,section').forEach(el=>el.append(' '))
   return clean(fragment.textContent)
  }
  const renderers={articles:articleDetail,projects:e=>detail(e,true),experience:experiencePanel,studies:studyContent,papers:paperDetail}
  const docs=[...articles,...projects,...studyDetails,...research,...experience].map(e=>{
   const group=e.group==='studies'?'papers':e.group
   const meta=[e.title,e.sub,e.tags,e.keywords,e.kind,e.location,e.skills,articleAreas[e.area],e.from,e.doi,projectSearchTerms(e)].flat(Infinity).join(' ')
   const body=text(renderers[e.group](e))
   return {id:e.id,group,name:title(e),url:pageAddress(pagePath(e)),description:txt(e.desc)||txt(e.sub)||'',
    category:e.group==='articles'?label(e.area):label(e.group),date:e.from&&date(e.from),body,meta}
  })
  for(const [section,html] of [['about',about()],['home',profileIntroduction()+mobileExpertise()]]){
   docs.push({group:section,name:section==='home'?label('expertise'):label('about'),category:label(section),
    url:section==='home'?go('expertise'):pageAddress('about/'),meta:'Shu Cheng 程术',body:text(html)})
  }
  for(const doc of docs){
   doc.key=fold(doc.name)
   doc.tags=fold(doc.meta+' '+doc.category)
   doc.full=fold(doc.description||'')+' '+fold(doc.body)
  }
  return docs
 }
 function readArticle(root){
  let chapter=''
  const rows=[]
  const selectors='h3,h4,h5,p,pre,li,tr,dt,dd,figcaption,summary,blockquote,aside,.guideQuestion>div,.waveRefs a'
  for(const el of root.querySelectorAll(selectors)){
   if(el.querySelector(selectors)||el.closest('[hidden]'))continue
   const body=clean(el.tagName==='TR'?[...el.cells].map(c=>c.textContent).join(' · '):el.textContent)
   if(!body)continue
   const heading=el.tagName==='H3'
   if(heading)chapter=body.replace(/^(\d{2})(?=\D)/,'$1 · ')
   rows.push({el,heading,name:chapter,body:heading?chapter:body,key:fold(body)})
  }
  return rows
 }
 function clearMark(){
  clearTimeout(timer)
  if(marked)marked.classList.remove('searchTarget')
  marked=null
  CSS.highlights?.delete('site-hit')
 }
 function jump(el){
  dialog.close()
  clearMark()
  for(let node=el.parentElement;node;node=node.parentElement){
   if(node.tagName==='DETAILS')node.open=true
  }
  if(!el.hasAttribute('tabindex')&&el.tabIndex<0)el.tabIndex=-1
  el.focus({preventScroll:true})
  marked=el
  el.classList.add('searchTarget')
  el.scrollIntoView({block:'center',behavior:'instant'})
  const pattern=matcher(field.value)
  if(pattern&&CSS.highlights&&window.Highlight){
   const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
   const hits=new Highlight()
   while(walk.nextNode()){
    const node=walk.currentNode
    for(const m of node.data.matchAll(pattern)){
     const r=new Range()
     r.setStart(node,m.index)
     r.setEnd(node,m.index+m[0].length)
     hits.add(r)
    }
   }
   CSS.highlights.set('site-hit',hits)
   const first=hits.values().next().value
   if(first){
    const box=first.getBoundingClientRect()
    if(box.top<150||box.bottom>innerHeight-30)window.scrollBy({top:box.top-innerHeight/2,behavior:'instant'})
   }
  }
  timer=setTimeout(clearMark,5000)
 }
 function matcher(query){
  const tokens=query.trim().split(/\s+/).filter(Boolean)
  if(!tokens.length)return null
  const literal=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
  return new RegExp(tokens.map(literal).join('|'),'gi')
 }
 function highlight(s,pattern){
  if(!pattern)return esc(s)
  let html='',offset=0
  for(const hit of s.matchAll(pattern)){
   html+=esc(s.slice(offset,hit.index))+'<mark>'+esc(hit[0])+'</mark>'
   offset=hit.index+hit[0].length
  }
  return html+esc(s.slice(offset))
 }
 function excerpt(doc,pattern){
  let s=doc.description||doc.body
  if(pattern&&s.search(pattern)<0&&doc.body.search(pattern)>=0)s=doc.body
  const pos=pattern?s.search(pattern):0
  const start=Math.max(0,pos-(en?48:24)),end=start+(en?158:85)
  return (start?'…':'')+s.slice(start,end)+(end<s.length?'…':'')
 }
 function update(){
  const query=field.value.trim(),pattern=matcher(query)
  const words=query.split(/\s+/).map(fold).filter(Boolean)
  const inPage=scope==='here'
  field.placeholder=inPage?t('搜索本文的章节、正文和代码','Find sections, text or code'):t('搜索文章、项目、研究和经历','Search articles, projects, research and experience')
  if(inPage){
   items=passages.filter(row=>query?words.length&&words.every(w=>row.key.includes(w)):row.heading)
  }else{
   index??=buildIndex()
   const docs=index.filter(doc=>scope==='all'||doc.group===scope)
   const rank=doc=>words.reduce((n,w)=>n+(doc.key===w?100:doc.key.includes(w)?30:doc.tags.includes(w)?6:1),0)
   items=query?docs.filter(doc=>words.length&&words.every(w=>doc.key.includes(w)||doc.tags.includes(w)||doc.full.includes(w)))
    .sort((a,b)=>rank(b)-rank(a)):scope==='all'?docs.filter(d=>d.group==='articles').slice(0,5):docs
  }
  notice.textContent=!query&&inPage?t('文章目录','Sections'):!query&&scope==='all'?t('最新文章','Latest articles'):
   t('找到 '+items.length+(inPage?' 处匹配':' 条结果'),items.length+(items.length===1?' result':' results'))
  const html=items.map((doc,i)=>{
   const meta=inPage?doc.name:[doc.category,doc.date].filter(Boolean).join(' · ')
   const description=excerpt(doc,pattern)
   const heading=inPage?description:doc.name
   const tag=inPage?'button':'a'
   const attr=inPage?'type="button"':'href="'+esc(doc.url)+'"'
   return `<${tag} ${attr} class="searchHit" data-hit="${i}">
    <span>${inPage&&doc.heading?'':`<small>${highlight(meta,pattern)}</small>`}
    <strong>${highlight(heading,pattern)}</strong>
    ${inPage?'':`<span class="searchExcerpt">${highlight(description,pattern)}</span>`}</span>${icon('next',17)}</${tag}>`
  }).join('')
  results.innerHTML=html||`<div class="noHits">${t('试试更短的关键词','Try a shorter search term')}${scope==='all'?'':`<button type="button" data-scope="all">${t('搜索全站','Search the whole site')}</button>`}</div>`
  results.scrollTop=0
 }
 function choose(next){
  scope=next
  dialog.querySelectorAll('.searchScopes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scope===next))
  update()
  field.focus()
 }
 function open(){
  if(dialog.open||document.querySelector('dialog[open]'))return
  clearMark()
  const article=[...document.querySelectorAll('.articleDetail .articleBody')].find(el=>el.getClientRects().length)
  passages=article?readArticle(article):[]
  const scopes=[['all',t('全站','All')],['articles',t('文章','Articles')],['projects',t('项目','Projects')],['papers',t('研究','Research')],['experience',t('经历','Experience')]]
  if(article)scopes.unshift(['here',t('本文','This article')])
  const name=t('搜索','Search')
  dialog.setAttribute('aria-label',name)
  dialog.innerHTML=`<div class="searchHead">${icon('search',21)}
   <input type="search" maxlength="120" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${name}" aria-controls="searchHits" enterkeyhint="search" autofocus>
   <button type="button" class="searchClose" aria-label="${t('关闭搜索','Close search')}">${icon('close',21)}</button></div>
   <div class="searchScopes" role="group" aria-label="${t('搜索范围','Search scope')}">
   ${scopes.map(([id,text])=>`<button type="button" data-scope="${id}">${text}</button>`).join('')}</div>
   <div role="status" class="searchCount"></div>
   <div id="searchHits"></div>
   <div class="searchHelp"><span>↑ ↓ ${t('选择','Select')}</span><span>Enter ${t('打开','Open')}</span><span>Esc ${t('关闭','Close')}</span></div>`
  field=dialog.querySelector('input')
  results=dialog.querySelector('#searchHits')
  notice=dialog.querySelector('[role=status]')
  field.oninput=update
  dialog.showModal()
  // A desktop list previews its first article even before the reader chooses one.
  const route=location.hash.slice(1)||direct
  const reading=article&&(route==='articles/'+selectedRecord||route===selectedRecord||compactExperience.matches)
  choose(reading?'here':'all')
 }
 dialog.addEventListener('click',e=>{
  if(e.target===dialog){
   const rect=dialog.getBoundingClientRect()
   if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()
   return
  }
  if(e.target.closest('.searchClose')){dialog.close();return}
  const tab=e.target.closest('[data-scope]')
  if(tab){choose(tab.dataset.scope);return}
  const hit=e.target.closest('[data-hit]')
  if(!hit)return
  if(scope==='here')jump(items[hit.dataset.hit].el)
  else dialog.close()
 })
 dialog.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(e.key==='Escape'){e.preventDefault();dialog.close();return}
  if(e.key==='Enter'&&e.target===field){e.preventDefault();results.querySelector('.searchHit')?.click();return}
  if(!['ArrowUp','ArrowDown'].includes(e.key)||!items.length)return
  e.preventDefault()
  const links=results.querySelectorAll('.searchHit')
  const n=Number(e.target.dataset.hit)
  const target=e.key==='ArrowDown'?links[Number.isNaN(n)?0:n+1]:links[Number.isNaN(n)?links.length-1:n-1]
  ;(target||field).focus()
 })
 trigger.onclick=open
 document.addEventListener('keydown',e=>{
  if(!e.isComposing&&!e.altKey&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
   e.preventDefault()
   if(dialog.open)field.select()
   else open()
  }
 })
 window.addEventListener('pagehide',()=>dialog.close())
 return function syncSearch(){
  if(dialog.open)dialog.close()
  clearMark()
  if(language!==en){
   index=null
   language=en
   const name=t('搜索','Search')
   trigger.setAttribute('aria-label',name)
   trigger.title=name+' ('+shortcut+')'
   trigger.innerHTML=icon('search',19)+'<span>'+name+'</span>'
  }
 }
}
