const assert=require('node:assert/strict')
const fs=require('node:fs')
const {origin,read,hash,launch,local}=require('./common.cjs')
const urls=[...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
assert(urls.length>0&&urls.length===new Set(urls).size)
assert(read('robots.txt').includes('Sitemap: '+origin+'sitemap.xml'))
const fileOf=url=>url.slice(origin.length)+'index.html'
const cards=new Set()
function staticChecks(){
 for(const url of urls){
  assert(url.startsWith(origin)&&!/[?#]/.test(url),url)
  const html=read(fileOf(url)), tags=[...html.matchAll(/<[^!][^>]*>/g)].map(m=>m[0])
  assert(!html.includes('noindex'),url)
  const english=url.startsWith(origin+'en/')
  const zh=english?url.replace(origin+'en/',origin):url
  const lang=english?'en':'zh-CN'
  assert(html.includes('<html lang="'+lang+'"'),url)
  for(const [language,destination] of [['zh-CN',zh],['en',zh.replace(origin,origin+'en/')],['x-default',zh]]){
   assert(urls.includes(destination)&&html.includes('hreflang="'+language+'" href="'+destination+'"'),url)
  }
  const meta=key=>tags.find(t=>t.includes('="'+key+'"'))?.match(/content="([^"]+)"/)?.[1]
  assert(html.includes('rel="canonical" href="'+url+'"')&&meta('og:url')===url,url)
  for(const key of ['image','image:alt','title','description'])assert(meta('og:'+key)&&meta('og:'+key)===meta('twitter:'+key),url+' '+key)
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])
  assert.equal(schema.url,url)
  const card=meta('og:image')
  assert(card.startsWith(origin+'assets/previews/')&&!cards.has(card),card)
  cards.add(card)
  const bytes=fs.readFileSync(card.slice(origin.length)),sof=bytes.indexOf(Buffer.from([255,192]))
  assert(sof>0&&bytes.readUInt16BE(sof+5)===630&&bytes.readUInt16BE(sof+7)===1200,card)
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(new Set(ids).size,ids.length,'Duplicate static ID at '+url)
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,url)
  for(const m of html.matchAll(/(?:src|href)="([\w/.-]+\.(?:js|css))\?v=(\w+)"/g))assert.equal(hash(m[1]),m[2],url+' '+m[1])
 }
 assert(read('app.js').includes('articles/robotwin/tasks.js?v='+hash('articles/robotwin/tasks.js')))
 console.log('Static checks passed for',urls.length,'pages and',cards.size,'preview cards')
}
async function checkSearch(p,en){
 const prefix=origin+(en?'en/':'')
 await p.goto(prefix,{waitUntil:'domcontentloaded'})
 await p.keyboard.press('Control+k')
 const field=p.locator('#siteSearch input'),hits=p.locator('.searchHit')
 assert.equal(await field.getAttribute('aria-label'),en?'Search':'搜索')
 for(const scope of ['articles','projects','papers','experience']){
  await p.click('[data-scope="'+scope+'"]')
  const links=await hits.evaluateAll(rows=>rows.map(row=>row.href))
  assert(links.length&&links.every(url=>urls.includes(url)&&url.startsWith(origin+'en/')===en),scope)
 }
 await p.click('[data-scope="all"]')
 await field.fill('<no-such-result>')
 assert.equal(await hits.count(),0)
 await field.fill('X AnyLabeling')
 const article=prefix+'articles/room-annotation/'
 assert.equal(await hits.first().getAttribute('href'),article)
 await p.keyboard.press('ArrowDown')
 await p.keyboard.press('Enter')
 await p.waitForURL(article)
 await p.click('#openSearch')
 assert.equal(await p.locator('[data-scope="here"]').getAttribute('aria-pressed'),'true')
 await field.fill('YOLO11s')
 await hits.first().click()
 assert.match(await p.locator('.searchTarget').innerText(),/YOLO11s/i)
 assert.equal(await p.locator('#siteSearch').isVisible(),false)
 await p.click('#openSearch')
 await p.keyboard.press('Escape')
 assert.equal(await p.locator('#siteSearch').isVisible(),false)
}
async function inspect(browser,width,targets){
 const p=await browser.newPage({viewport:{width,height:910},isMobile:width<760,reducedMotion:'reduce'})
 await local(p)
 const faults=[]
 p.on('pageerror',e=>faults.push(e.message))
 await p.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>window.lastCopy=s}}))
 try{
  for(const url of targets){
   await p.goto(url,{waitUntil:'domcontentloaded'})
   await p.waitForFunction(()=>document.querySelector('#language svg')&&document.readyState!=='loading',null,{timeout:4500})
   const result=await p.evaluate(async()=>{
    await document.fonts.ready
    const q=sel=>document.querySelector(sel)
    const controls=[...document.querySelectorAll('main [data-copy]')].filter(x=>x.getClientRects().length)
    const ids=[...document.querySelectorAll('[id]')].map(el=>el.id)
    const links=[]
    for(const button of controls){
     window.lastCopy=null
     button.click()
     links.push(window.lastCopy)
    }
    return {lang:document.documentElement.lang,canonical:q('link[rel=canonical]').href,preview:q('meta[property="og:image"]').content,links,
     duplicate:ids.length!==new Set(ids).size,nav:document.querySelectorAll('#nav a').length,
     overflow:document.documentElement.scrollWidth-innerWidth,missing:document.body.innerText.includes('undefined')}
   })
   const en=url.startsWith(origin+'en/')
   assert.equal(result.lang,en?'en':'zh-CN',url)
   assert.equal(result.canonical,url,url)
   assert.equal(result.nav,6,url)
   assert(cards.has(result.preview)&&!result.duplicate&&!result.missing&&result.overflow<=1,JSON.stringify([width,url,result]))
   if(url.slice(origin.length).replace(/^en\//,'').split('/').length===3)assert(result.links.includes(url),'Unexpected share link '+url+' '+result.links)
   assert(result.links.every(u=>urls.includes(u)&&u.startsWith(origin+'en/')===en),url+' '+result.links)
   assert.deepEqual(faults,[],url)
  }
  for(const en of [false,true])await checkSearch(p,en)
  assert.deepEqual(faults,[])
  console.log('Browser checks passed at',width,'px for',targets.length,'pages')
 }finally{await p.close()}
}
async function run(){
 staticChecks()
 const b=await launch()
 try{
  await Promise.all([390,1440].map(w=>inspect(b,w,urls)))
 }finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
