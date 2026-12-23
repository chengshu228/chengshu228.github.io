// npm ci && npx playwright install chromium && npm run build && npm run check
// CHROME_PATH may point to an installed Chrome instead of the Playwright download.
const fs=require('node:fs')
const {origin,read,write,hash,launch,local}=require('./common.cjs')
const catalog=require('./catalog.cjs')
const createRenderer=require('./cards.cjs')
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const version=src=>src+'?v='+hash(src)
const refresh=html=>html.replace(/((?:[\w-]+\/)*[\w-]+\.(?:js|css))\?v=[a-f0-9]{10}/g,(_,src)=>version(src))
const type={articles:'TechArticle',studies:'ResearchProject',projects:'CreativeWork',papers:'ScholarlyArticle',experience:'WebPage',about:'ProfilePage',home:'ProfilePage'}
function schema(e,url,lang,title,description,image,base){
 const pageType=e.id==='patent'?'CreativeWork':e.items?'CollectionPage':type[e.kind]
 const author={'@type':'Person','@id':origin+'#shu-cheng',name:'Shu Cheng',alternateName:'程术',url:origin,
  sameAs:['https://github.com/chengshu228','https://www.linkedin.com/in/shu-cheng-06986b335/']}
 const node={'@context':'https://schema.org','@type':pageType,'@id':url+'#main',url,name:title,description,image}
 if(pageType!=='ResearchProject')node.inLanguage=lang
 if(pageType==='ProfilePage')node.mainEntity=author
 if(pageType==='CollectionPage')node.mainEntity={'@type':'ItemList',itemListElement:e.items.map((p,i)=>({'@type':'ListItem',position:i+1,url:base+p}))}
 if(pageType==='TechArticle')Object.assign(node,{headline:e.title,author})
 if(e.doi)node.identifier=e.doi
 return JSON.stringify(node).replace(/</g,'\\u003c')
}
function documentFor(e,english,baseHTML,source){
 const lang=english?'en':'zh-CN',prefix=english?'en/':''
 const base=origin+prefix,slug=prefix+e.path,url=base+e.path
 const preview='assets/previews/'+(english?'en':'zh')+'/'+(e.path.slice(0,-1).replace('/','-')||'home')+'.jpg'
 const image=origin+preview
 const title=e.title+(e.path&&e.kind!=='about'?(english?' · Shu Cheng':' · 程术 Shu Cheng'):'')
 const desc=e.description.replaceAll('**','').replace(/\s+/g,' ').trim()
 const limit=english?208:118
 const description=desc.length<=limit?desc:desc.slice(0,limit).replace(english?/\s+\S*$/:/[，。、；：\s]+$/,'')+'…'
 const head=`<!DOCTYPE html>
<html lang="${lang}" data-dark>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<base href="${'../'.repeat(slug.split('/').length-1)||'./'}">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="theme-color" content="#070e1a">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="zh-CN" href="${origin+e.path}">
<link rel="alternate" hreflang="en" href="${origin+'en/'+e.path}">
<link rel="alternate" hreflang="x-default" href="${origin+e.path}">
<meta property="og:site_name" content="Shu Cheng">
<meta property="og:type" content="${e.id?'article':'website'}">
<meta property="og:locale" content="${english?'en_US':'zh_CN'}">
<meta property="og:locale:alternate" content="${english?'zh_CN':'en_US'}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escape(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(description)}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="${escape(title)}">
<script type="application/ld+json">${schema(e,url,lang,title,description,image,base)}</script>`
 // Preserve the manually curated Chinese fallbacks and the original scholarly citation tags.
 const citation=(source.match(/<meta name="citation_[^>]+>/g)||[]).join('\n')
 const keep=!english&&(!e.path||e.id&&!['phd','masters','bachelors','robotwin','robot-paper-list'].includes(e.id))
 const main=keep&&source.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1]||e.main
 const intro=baseHTML.slice(baseHTML.indexOf('<link rel="icon"'),baseHTML.indexOf('<main '))
 const outro=baseHTML.slice(baseHTML.indexOf('<footer>')).trimEnd()
 const frame=markup=>markup.replace(/data-route="[^"]*"/,'data-route="'+e.route+'"')
  .replace(/<nav id="nav"[^>]*>[\s\S]*?<\/nav>/,'<nav id="nav" aria-label="'+(english?'Main navigation':'主导航')+'">'+e.nav+'</nav>')
  .replaceAll(/class="brand" href="[^"]*"/g,'class="brand" href="'+(prefix||'./')+'"')
  .replaceAll(/href="[^"]*" class="brand"/g,'href="'+(prefix||'./')+'" class="brand"')
  .replace(/id="language" aria-label="[^"]*"/,'id="language" aria-label="'+(english?'简体中文':'English')+'"')
  .replace(/id="theme" aria-label="[^"]*"/,'id="theme" aria-label="'+(english?'Light mode':'浅色模式')+'"')
 const body=frame(intro)+'<main id="main" tabindex="-1">'+main+'</main>\n'+frame(outro)
 const html=refresh([head,citation,body].filter(Boolean).join('\n')).replace(/[ \t]+\n/g,'\n')+'\n'
 return {file:slug+'index.html',preview,html,lang,url}
}
async function build(){
 // The lazy-loaded module is a dependency of app.js. Refresh it before hashing its parent.
 write('app.js',refresh(read('app.js')))
 const template=read('index.html')
 const browser=await launch()
 try{
  const page=await browser.newPage()
  await local(page)
  const render=await createRenderer(browser)
  const pages=[]
  for(const english of [false,true]){
   await page.goto(origin+'?lang='+(english?'en':'zh'),{waitUntil:'domcontentloaded'})
   const entries=await page.evaluate(catalog)
   for(const e of entries){
    const file=e.path+'index.html'
    const source=fs.existsSync(file)?read(file):''
    const result=documentFor(e,english,template,source)
    await render(e,result.lang,result.preview)
    pages.push(result)
   }
  }
  if(new Set(pages.map(p=>p.url)).size!==pages.length)throw Error('Duplicate canonical URL')
  for(const p of pages)write(p.file,p.html)
  const locs=pages.map(p=>'  <url><loc>'+p.url+'</loc></url>').join('\n')
  write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+locs+'\n</urlset>\n')
  write('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+origin+'sitemap.xml\n')
  console.log(pages.length+' localized pages and cards built')
 }finally{await browser.close()}
}
build().catch(err=>{console.error(err);process.exitCode=1})
