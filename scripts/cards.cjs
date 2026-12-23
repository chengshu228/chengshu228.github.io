const {origin,local,write,hash}=require('./common.cjs')
const {createHash}=require('node:crypto')
const fs=require('node:fs')
// Social services fetch a static JPEG, so render the site's own images and typography at build time.
const scenes={home:'hero-1680',about:'hero-1680',articles:'scene-10',experience:'scene-9',projects:'g1-six-cover',papers:'scene-6',
 g1:'g1-six-cover','g1-wave':'g1-six-cover',zhonglu:'scene-1',cas:'scene-11',phd:'scene-6',teaching:'scene-10',hkust:'scene-5',sustech:'scene-13',fudan:'scene-8',polyu:'scene-17',
 patent:'scene-5','iahr-sg':'scene-5','iahr-br':'scene-5',fusion:'scene-5',transfer:'scene-5',sichuan:'scene-6',wenchuan:'scene-6',robotwin:'scene-4','robotwin-coverage':'scene-4'}
module.exports=async function createRenderer(browser){
 const template=[hash('scripts/cards.cjs'),hash('assets/inter.woff2'),hash('assets/mark.svg')]
 const page=await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1,reducedMotion:'reduce'})
 await local(page)
 await page.setContent(`<!doctype html><meta charset="utf-8"><base href="${origin}">
 <style>
 @font-face{font-family:Inter;src:url(assets/inter.woff2);font-weight:100 900}
 *{box-sizing:border-box}body{margin:0;background:#071321;color:#f8fbff;font-family:Inter,"Noto Sans CJK SC",sans-serif}
 main{position:relative;height:630px;overflow:hidden;background:radial-gradient(ellipse at top left,#122e50,transparent 76%)}
 #art{position:absolute;right:0;top:0;width:565px;height:100%;object-fit:cover;mask-image:linear-gradient(90deg,transparent 4%,#000 44%)}
 header,footer,section{position:absolute;left:68px;display:flex;align-items:center}
 header{top:60px;gap:15px;font-weight:670;letter-spacing:-1.4px;font-size:33px}
 header img{width:57px;height:57px}section{top:146px;height:336px;width:665px;align-items:flex-start;justify-content:center;flex-direction:column}
 small{font-size:25px;line-height:1.3;color:#83beff;font-weight:620;display:flex;align-items:center;gap:14px}
 small:before{content:"";width:48px;height:3px;background:#459fff}
 h1{width:100%;max-height:none;font-weight:670;font-size:68px;line-height:1.17;letter-spacing:-.035em;margin:22px 0 0;text-wrap:balance;overflow-wrap:anywhere}
 html:lang(zh-CN) h1{letter-spacing:0;line-height:1.32}
 footer{bottom:54px;color:#acc5e0;font-size:24px;letter-spacing:.5px;gap:12px}
 footer i{display:block;width:9px;height:9px;border-radius:50%;background:#68dcd1}
 </style><main><img id="art" alt=""><header><img src="assets/mark.svg">Shu Cheng</header>
 <section><small></small><h1></h1></section><footer><i></i>chengshu228.github.io</footer></main>`)
 return async function render(entry,lang,file){
  const scene=scenes[entry.id]||(entry.id?'scene-'+(entry.image??9):scenes[entry.kind])
  // Avoid recompressing unchanged images when only a page's body or scripts have changed.
  const inputs=[template,entry.card,entry.section,lang,scene,hash('assets/'+scene+'.webp')]
  const key=createHash('sha256').update(JSON.stringify(inputs)).digest('hex').slice(0,16)
  const cache='.preview-cache/'+file+'.key'
  if(fs.existsSync(file)&&fs.existsSync(cache)&&fs.readFileSync(cache,'utf8')===key+hash(file))return
  await page.evaluate(async({title,lang,section,scene})=>{
   document.documentElement.lang=lang
   const art=document.querySelector('#art')
   art.src='assets/'+scene+'.webp'
   art.style.objectPosition=scene.startsWith('hero-')?'91% center':'center'
   document.querySelector('small').textContent=section
   const text=document.querySelector('h1')
   text.textContent=title
   text.style.fontSize='68px'
   await Promise.all([...document.images].map(img=>img.decode()))
   await document.fonts.ready
   let size=68
   while((text.scrollHeight>270||text.scrollWidth>text.clientWidth)&&size>26)text.style.fontSize=(--size)+'px'
   if(text.scrollHeight>270||text.scrollWidth>text.clientWidth)throw Error('Overflow in preview '+title)
  },{title:entry.card,section:entry.section,lang,scene})
  write(file,await page.screenshot({type:'jpeg',quality:89}))
  write(cache,key+hash(file))
 }
}
