// Run from the repository root. All browser assets resolve locally, even with an offline build.
const fs=require('node:fs')
const path=require('node:path')
const {createHash}=require('node:crypto')
const {chromium}=require('playwright-core')
const origin='https://chengshu228.github.io/'
const read=file=>fs.readFileSync(file,'utf8')
const hash=file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0,10)
function write(file,content){
 fs.mkdirSync(path.dirname(file),{recursive:true})
 if(!fs.existsSync(file)||!fs.readFileSync(file).equals(Buffer.from(content)))fs.writeFileSync(file,content)
}
async function launch(){
 return chromium.launch({executablePath:process.env.CHROME_PATH,chromiumSandbox:true})
}
async function local(page){
 await page.route('**/*',route=>{
  const url=new URL(route.request().url())
  if(url.origin!==new URL(origin).origin)return route.abort()
  let file=decodeURIComponent(url.pathname.slice(1))
  if(!file||file.endsWith('/'))file+='index.html'
  if(!path.resolve(file).startsWith(process.cwd()+path.sep)||!fs.existsSync(file))return route.abort()
  return route.fulfill({path:file})
 })
}
module.exports={origin,read,hash,write,launch,local}
