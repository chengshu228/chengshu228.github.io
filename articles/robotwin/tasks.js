// Each task stores [clean wins, randomized wins] in model order. null means untested.
const models=[["G0.5",10,10],["VLAct",10,10],["FastWAM",10,10],["LingBot-VA",10,10],["OpenWAM",10,10],["Efficient-WAM",10,10],["Motus",10,10],["π0.5",10,10],["Flash-WAM",10,10],["SmolVLA",10,10],["X-VLA",10,10],["Zero-WAM",10,10],["ACT",10,0],["CogACT",10,10],["LingBot-VLA 2.0",100,100]]
const tasks=[
 ["adjust_bottle","竖直拿起瓶子",[10,10],[10,10],[10,10],[10,9],[10,10],[9,8],[6,8],[10,8],[9,10],[10,10],[9,5],[10,2],[0,null],[10,4],[100,99]],
 ["beat_block_hammer","用锤子敲积木",[10,10],[10,9],[10,9],[9,10],[10,10],[9,8],[8,9],[9,2],[7,6],[4,5],[9,0],[6,0],[3,null],null,[94,91]],
 ["blocks_ranking_rgb","按颜色排列积木",[10,10],[10,0],[10,10],[10,10],[10,10],[9,10],[10,10],[9,4],[0,1],[2,2],[0,0],[4,0],[0,null],null,[94,85]],
 ["blocks_ranking_size","按大小排列积木",[10,10],[9,9],[9,10],[10,9],[9,9],[5,6],[3,6],[8,3],[0,0],[1,1],[0,0],[0,0],[0,null],null,[80,82]],
 ["click_alarmclock","按闹钟",[10,10],[6,9],[10,10],[10,10],[6,10],[10,10],[10,10],[7,3],[9,10],[8,8],[1,6],[7,2],[2,null],null,[85,71]],
 ["click_bell","按铃",[10,10],[9,9],[10,10],[10,10],[10,9],[10,10],[10,10],[5,6],[10,9],[10,8],[10,5],[10,3],[0,null],null,[86,88]],
 ["dump_bin_bigbin","小桶倒入大桶",[10,10],[10,10],[10,10],[10,10],[10,10],[9,0],[6,9],[10,7],[9,6],[7,8],[8,6],[5,1],[0,null],null,[96,95]],
 ["grab_roller","双臂抓滚筒",[10,10],[10,10],[10,10],[10,10],[10,10],[10,10],[10,10],[10,10],[8,6],[9,10],[10,4],[9,5],[0,null],[8,5],[100,100]],
 ["handover_block","传递积木",[10,10],[9,10],[10,8],[10,10],[10,8],[8,8],[8,7],[4,2],[5,1],[3,2],[9,0],[0,0],[0,null],null,[98,92]],
 ["handover_mic","传递麦克风",[10,10],[10,10],[10,10],[9,9],[10,9],[8,9],[10,7],[10,3],[0,7],[10,8],[9,1],[8,0],[0,null],null,[99,100]],
 ["hanging_mug","悬挂马克杯",[7,8],[4,5],[7,6],[0,3],[7,7],[0,1],[2,6],[1,2],[0,4],[1,1],[5,0],[1,0],[0,null],null,[44,49]],
 ["lift_pot","抬锅",[10,10],[10,10],[10,10],[10,10],[10,10],[10,10],[10,10],[8,5],[6,9],[8,6],[10,1],[2,0],[0,null],null,[100,100]],
 ["move_can_pot","罐子移至锅旁",[9,10],[9,9],[9,8],[10,10],[10,10],[10,9],[7,4],[6,1],[8,6],[0,3],[8,0],[1,0],[0,null],null,[98,95]],
 ["move_pillbottle_pad","药瓶放到垫上",[10,10],[10,10],[9,10],[10,10],[10,10],[9,8],[8,8],[7,5],[8,4],[2,4],[7,1],[2,1],[0,null],null,[99,99]],
 ["move_playingcard_away","移走扑克牌",[10,10],[10,10],[10,10],[10,10],[10,10],[9,10],[10,9],[7,6],[7,8],[3,6],[10,1],[7,1],[0,null],null,[100,100]],
 ["move_stapler_pad","订书机放到垫上",[7,7],[10,9],[8,5],[7,10],[10,10],[5,8],[9,8],[4,2],[0,1],[1,1],[5,0],[0,0],[0,null],null,[88,86]],
 ["open_laptop","打开笔记本电脑",[10,10],[10,10],[10,10],[10,9],[7,7],[7,10],[6,10],[10,7],[8,10],[9,9],[7,5],[7,1],[0,null],null,[99,100]],
 ["open_microwave","打开微波炉",[9,10],[10,10],[10,4],[5,8],[9,8],[10,10],[9,10],[10,6],[7,7],[0,2],[0,0],[8,5],[0,null],null,[100,99]],
 ["pick_diverse_bottles","抓取不同瓶子",[10,9],[9,7],[7,9],[9,10],[9,8],[7,5],[8,8],[5,4],[10,7],[2,0],[8,6],[1,0],[0,null],null,[88,85]],
 ["pick_dual_bottles","双臂抓瓶",[9,10],[9,8],[10,10],[10,9],[8,10],[8,7],[10,9],[9,5],[10,5],[3,3],[10,7],[4,2],[0,null],null,[93,97]],
 ["place_a2b_left","把 A 放在 B 左侧",[10,10],[10,10],[9,9],[10,10],[10,10],[9,8],[8,8],[6,4],[4,3],[2,3],[3,3],[5,0],[0,null],null,[93,95]],
 ["place_a2b_right","把 A 放在 B 右侧",[9,10],[9,10],[10,8],[9,8],[9,9],[9,9],[10,5],[6,5],[2,5],[5,2],[2,0],[5,0],[0,null],null,[94,96]],
 ["place_bread_basket","面包放入篮子",[10,10],[10,9],[8,10],[10,10],[9,9],[8,10],[10,10],[7,7],[4,3],[7,5],[7,9],[3,0],[0,null],null,[89,93]],
 ["place_bread_skillet","面包放入平底锅",[10,9],[9,8],[10,9],[10,9],[10,9],[10,10],[9,5],[8,5],[3,7],[6,7],[10,2],[5,1],[0,null],null,[87,85]],
 ["place_burger_fries","汉堡和薯条装盘",[10,10],[10,10],[10,10],[10,10],[10,9],[10,10],[10,10],[8,9],[9,9],[7,7],[10,2],[3,0],[0,null],null,[99,98]],
 ["place_can_basket","罐子放入篮子",[5,3],[9,8],[4,7],[10,10],[5,6],[8,9],[8,7],[6,1],[4,3],[2,6],[9,1],[1,0],[0,null],null,[74,74]],
 ["place_cans_plasticbox","罐子放入塑料盒",[10,10],[10,10],[10,10],[10,10],[10,10],[10,9],[10,10],[7,7],[7,7],[3,6],[10,8],[2,1],[0,null],null,[99,98]],
 ["place_container_plate","容器放到盘上",[10,10],[9,10],[9,10],[9,10],[10,10],[10,10],[10,10],[10,8],[10,8],[9,8],[10,5],[9,2],[0,null],null,[98,99]],
 ["place_dual_shoes","摆放两只鞋",[8,9],[10,9],[9,8],[9,8],[10,10],[8,7],[4,4],[7,8],[1,5],[4,4],[8,5],[2,0],[0,null],null,[92,98]],
 ["place_empty_cup","空杯放到杯垫上",[10,10],[10,10],[10,10],[10,10],[10,10],[10,10],[10,10],[9,8],[6,9],[5,7],[10,5],[6,1],[0,null],[2,0],[100,100]],
 ["place_fan","摆放风扇",[10,10],[10,10],[10,9],[10,8],[8,9],[10,10],[9,9],[7,7],[3,7],[4,3],[8,1],[0,0],[0,null],null,[97,99]],
 ["place_mouse_pad","鼠标放到垫上",[10,9],[10,10],[9,9],[10,9],[10,10],[7,8],[6,8],[1,4],[3,7],[1,2],[4,0],[1,0],[0,null],null,[96,95]],
 ["place_object_basket","物体放入篮子",[5,9],[8,10],[9,10],[9,10],[10,10],[10,9],[7,8],[9,5],[4,4],[9,6],[7,1],[2,1],[0,null],null,[83,89]],
 ["place_object_scale","物体放到秤上",[10,10],[10,10],[9,9],[10,7],[10,10],[9,9],[7,10],[6,4],[2,5],[1,1],[3,0],[0,0],[0,null],null,[98,96]],
 ["place_object_stand","物体放到展台上",[10,10],[9,9],[9,10],[10,9],[10,10],[9,9],[10,8],[9,8],[6,8],[8,9],[7,1],[5,0],[0,null],null,[99,100]],
 ["place_phone_stand","手机放到支架上",[9,10],[9,9],[9,10],[9,10],[9,9],[9,9],[8,9],[9,5],[7,7],[7,4],[10,0],[4,0],[0,null],[3,2],[94,97]],
 ["place_shoe","摆放鞋子",[10,10],[10,10],[10,10],[10,10],[10,10],[9,9],[9,9],[10,7],[5,5],[7,7],[7,5],[6,1],[0,null],null,[100,100]],
 ["press_stapler","按压订书机",[10,10],[10,9],[10,10],[9,9],[2,4],[9,10],[10,10],[10,8],[7,9],[10,5],[7,1],[9,0],[0,null],null,[98,99]],
 ["put_bottles_dustbin","瓶子放入垃圾桶",[9,9],[10,10],[7,7],[6,6],[9,10],[7,9],[3,4],[9,6],[0,2],[4,0],[0,0],[0,1],[0,null],null,[58,53]],
 ["put_object_cabinet","物体放入柜子",[9,9],[9,8],[9,10],[9,6],[8,8],[10,7],[4,4],[6,3],[3,1],[6,5],[6,3],[0,0],[0,null],null,[92,91]],
 ["rotate_qrcode","旋转二维码",[9,10],[10,10],[10,9],[10,9],[9,9],[7,4],[7,6],[9,2],[5,5],[6,4],[10,5],[5,0],[0,null],null,[89,95]],
 ["scan_object","扫描物体",[9,9],[9,10],[9,9],[10,8],[9,4],[7,8],[7,5],[4,3],[1,2],[4,4],[7,3],[1,0],[0,null],null,[99,97]],
 ["shake_bottle","摇晃瓶子",[10,10],[10,10],[10,10],[10,9],[10,10],[10,10],[10,10],[10,10],[9,7],[10,9],[10,9],[9,2],[0,null],null,[100,100]],
 ["shake_bottle_horizontally","水平摇晃瓶子",[10,10],[10,9],[10,10],[10,9],[10,9],[10,10],[10,9],[10,10],[10,9],[10,10],[10,9],[10,4],[0,null],null,[100,100]],
 ["stack_blocks_three","堆叠三块积木",[10,10],[8,0],[10,10],[10,8],[10,10],[6,9],[7,5],[9,4],[2,3],[1,0],[0,0],[1,0],[0,null],null,[99,97]],
 ["stack_blocks_two","堆叠两块积木",[10,10],[10,8],[10,10],[10,10],[10,10],[10,10],[10,8],[7,5],[4,6],[4,3],[9,3],[3,0],[0,null],null,[100,99]],
 ["stack_bowls_three","堆叠三个碗",[7,9],[10,9],[10,6],[8,8],[8,9],[8,7],[7,7],[9,6],[5,4],[6,4],[0,0],[6,0],[0,null],null,[91,84]],
 ["stack_bowls_two","堆叠两个碗",[10,9],[10,10],[10,9],[10,10],[8,9],[9,10],[10,8],[9,8],[8,6],[6,8],[4,3],[9,2],[0,null],null,[98,99]],
 ["stamp_seal","盖章",[9,9],[9,10],[9,9],[10,9],[10,9],[9,10],[6,9],[3,2],[3,5],[1,3],[7,1],[0,0],[0,null],null,[85,92]],
 ["turn_switch","拨动开关",[7,5],[8,7],[6,5],[5,5],[7,7],[3,9],[6,7],[7,3],[4,7],[3,4],[2,1],[2,1],[0,null],null,[84,87]]
]

// The first 12 runs share the 50 × 2 × 10 protocol. The last three are selectable separately.
const primary=12
const conditions=['overall','clean','randomized']
function observation(row,i,condition){
 const wins=row[i+2]
 if(!wins)return null
 const [,cleanN,randomN]=models[i]
 if(condition==='clean')return [wins[0],cleanN]
 if(condition==='randomized')return randomN?[wins[1],randomN]:null
 return [wins[0]+(wins[1]??0),cleanN+randomN]
}
const rate=([wins,n])=>Number((100*wins/n).toFixed(2))
function taskCSV(){
 const lines=[['task_id','task_zh','model',...conditions.flatMap(key=>[key+'_successes',key+'_episodes',key+'_percent'])]]
 for(const row of tasks)models.forEach(([model],i)=>{
  lines.push([row[0],row[1],model,...conditions.flatMap(key=>{
   const value=observation(row,i,key)
   return value?[...value,rate(value)]:['','','']
  })])
 })
 return '\uFEFF'+lines.map(row=>row.join(',')).join('\r\n')+'\r\n'
}
const styles=`
:host{display:block;container-type:inline-size;margin:22px 0 24px;color:var(--text);font:14px/1.5 var(--display);font-variant-numeric:tabular-nums}
*{box-sizing:border-box}
.tools,.choices,.line{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.tools{justify-content:space-between}
select,input,button{font:inherit;color:inherit;min-width:0}
button,select{cursor:pointer}
input,select,.choices{border:1px solid var(--line);border-radius:8px;background:var(--card)}
select,input{padding:8px 10px;min-height:40px}
select{max-width:100%;font-weight:600;color:var(--ink)}
input{flex:1 1 140px;width:12em;max-width:240px}
input::placeholder{color:var(--quiet)}
button{border:0;background:none;padding:0}
button:hover,button:focus-visible{color:var(--brand)}
:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
.choices{gap:2px;padding:3px}
.choices[hidden]{display:none}
.choices button{padding:6px 10px;border-radius:5px;font-weight:550}
.choices button[aria-pressed=true]{background:var(--soft);color:var(--brand)}
.line{font-size:13px;color:var(--quiet);margin:13px 0 8px}
.line span{margin-right:auto}
.line button{color:var(--brand);font-weight:600;padding:5px 0}
.note{font-size:13px;line-height:1.65;margin:9px 0;color:var(--text)}
.scroll{max-height:min(68vh,680px);overflow:auto;border:1px solid var(--line);border-radius:10px;scrollbar-color:var(--grid) var(--card);position:relative;isolation:isolate}
table{border-spacing:0;border-collapse:separate;width:100%;font-size:13px;line-height:1.4;background:var(--card)}
th,td{padding:9px 8px;border-bottom:1px solid var(--line);text-align:center}
thead th{position:sticky;top:0;background:var(--chip);z-index:2;padding:0}
thead button{display:flex;align-items:center;justify-content:center;gap:5px;width:100%;min-height:44px;white-space:nowrap;padding:8px;font-weight:600;font-size:13px}
thead button:focus-visible{outline-offset:-3px}
thead th:first-child button{justify-content:flex-start;padding-left:12px}
thead button span{font-size:12px;color:var(--quiet)}
th[aria-sort]:not([aria-sort=none]) button,th[aria-sort]:not([aria-sort=none]) span{color:var(--brand)}
th:first-child{left:0;border-right:1px solid var(--line);text-align:left}
thead th:first-child{z-index:3}
tbody th{background:var(--card);position:sticky;z-index:1;font-weight:600;min-width:180px;width:200px;padding-left:12px;color:var(--ink);overflow-wrap:anywhere}
td{color:var(--ink);min-width:75px;white-space:nowrap;background:color-mix(in srgb,var(--brand) var(--tint,0%),var(--card));font-weight:620}
td+td{border-left:1px solid var(--line)}
small{font-size:11.5px;display:block;color:var(--text);font-weight:440;line-height:1.4;margin-top:2px}
tbody th small{color:var(--quiet);font:11px/1.4 ui-monospace,monospace}
tbody tr:hover th{color:var(--brand);background:var(--soft)}
tbody tr:hover td{box-shadow:inset 0 -1px var(--brand)}
tbody tr:last-child>*{border-bottom:0}
.empty{text-align:left;white-space:normal;font-weight:450;padding:16px}
@container(max-width:570px){
 .tools{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
 input,select{width:100%;max-width:none;padding:7px;font-size:13px}
 .choices{grid-area:2/1/3/-1;flex-wrap:nowrap}
 .choices button{flex:1;padding:6px 3px;font-size:13px}
 tbody th{min-width:116px;width:122px;max-width:132px;padding:8px}
 tbody th small{font-size:10px}
 th,td{padding:8px 4px}
 .single th:first-child{min-width:0;width:38%}
 .single td{min-width:0;width:20.66%}
 .single{table-layout:fixed}
 .single thead button{font-size:12px;padding:5px 1px;gap:1px;white-space:normal;overflow-wrap:anywhere}
 .single thead th:first-child button{padding-left:7px}
 .single td,.single tbody th{font-size:12px}
 .single td small{font-size:10px}
 .line{font-size:12px;margin:7px 0}
}
@container(max-width:335px){
 .tools{grid-template-columns:minmax(0,1fr);gap:6px}
 .choices{grid-area:auto}
 .single th[aria-sort=none] button span{display:none}
 .single th:first-child{width:35%}
 .single td{padding-inline:2px;width:21.66%}
 .line{gap:4px}
}
@media print{.scroll{max-height:none;overflow:visible}.tools,.line button{display:none}table{font-size:8pt}th,td{min-width:0}}
`
class RoboTwinTasks extends HTMLElement{
 connectedCallback(){
  if(this.shadowRoot)return
  this.replaceChildren()
  const root=this.attachShadow({mode:'open'})
  const en=this.lang==='en'
  const t=(zh,english)=>en?english:zh
  const modes=t(['合计','标准','随机化'],['Overall','Clean','Randomized'])
  const singleModes=t(modes,['Overall','Clean','Rand.'])
  const taskLabel=t('任务','Task')
  const options=models.map(([name],i)=>`<option value="${i}">${name}</option>`)
  root.innerHTML=`<style>${styles}</style>
   <div class="tools">
    <select aria-label="${t('选择评测模型','Select model')}">
     <option value="all">${t('对比 12 个模型','Compare 12 models')}</option>
     <optgroup label="${t('完整评测 · 每种场景 10 回合','Full runs · 10 per condition')}">${options.slice(0,primary).join('')}</optgroup>
     <optgroup label="${t('其他评测条件','Other protocols')}">${options.slice(primary).join('')}</optgroup>
    </select>
    <div class="choices" role="group" aria-label="${t('评测场景','Test condition')}">
    ${modes.map((s,i)=>`<button type="button" data-mode="${i}" aria-pressed="${i===0}">${s}</button>`).join('')}
    </div>
    <input type="search" aria-label="${t('搜索任务','Search tasks')}" placeholder="${t('搜索任务名或 ID','Find a task or ID')}">
   </div>
   <div class="line"><span role="status"></span><button type="button" class="download">${t('下载全部 CSV','Download CSV')} ↓</button></div>
   <div class="scroll" tabindex="0" role="region" aria-label="${t('逐任务成功率，可滚动查看','Scrollable task success rates')}">
    <table><thead></thead><tbody></tbody></table>
   </div>
   <p class="note"></p>`
  const find=s=>root.querySelector(s)
  const search=find('input'),select=find('select'),buttons=find('.choices'),area=find('.scroll')
  let mode=0,sortKey=0,ascending=true
  const cell=value=>value?`<td style="--tint:${Math.round(rate(value)*.25)}%">${rate(value)}%<small>${value[0]}/${value[1]}</small></td>`:`<td aria-label="${t('未测','Not tested')}">—</td>`
  function render(headers=true){
   const all=select.value==='all',model=Number(select.value)
   const names=all?models.slice(0,primary).map(m=>m[0]):singleModes
   const score=(row,j)=>all?observation(row,j,conditions[mode]):observation(row,model,conditions[j])
   const query=search.value.trim().toLowerCase().replace(/[ -]+/g,'_')
   const rows=tasks.filter(r=>r[0].includes(query)||r[1].includes(query))
   rows.sort((a,b)=>{
    if(!sortKey)return (ascending?1:-1)*a[0].localeCompare(b[0])
    const x=score(a,sortKey-1),y=score(b,sortKey-1)
    if(!x||!y)return Number(!x)-Number(!y)
    return (ascending?1:-1)*(rate(x)-rate(y))
   })
   buttons.hidden=!all
   find('table').classList.toggle('single',!all)
   find('table').setAttribute('aria-label',all?modes[mode]+' · '+t('各模型任务成功率','Success by task and model'):models[model][0]+' · '+t('各场景任务成功率','Success by task and condition'))
   if(headers)find('thead').innerHTML=`<tr>${[taskLabel,...names].map((name,j)=>{
    const order=j===sortKey?(ascending?'ascending':'descending'):'none'
    return `<th scope="col" aria-sort="${order}"><button type="button" data-sort="${j}">${name}<span aria-hidden="true">${j===sortKey?(ascending?'↑':'↓'):'↕'}</span></button></th>`
   }).join('')}</tr>`
   find('tbody').innerHTML=rows.map(row=>{
    const id=row[0].replaceAll('_','_<wbr>')
    const name=en?id:`${row[1]}<small>${id}</small>`
    return `<tr><th scope="row">${name}</th>${names.map((_,j)=>cell(score(row,j))).join('')}</tr>`
   }).join('')||`<tr><td class="empty" colspan="${names.length+1}">${t('未找到任务，请更换或清空关键词。','No tasks match. Change or clear your search.')}</td></tr>`
   find('[role=status]').textContent=t(`${rows.length} / 50 项 · 成功 / 回合`,`${rows.length} / 50 tasks · wins / runs`)
   const note=all?t('可左右滑动比较模型，点击列名排序。选择单个模型可同时查看三列结果。','Scroll across to compare models. Sort by a column or select a single model to see all three scores.')
    :models[model][0]==='ACT'?t('ACT 只测了标准场景，合计按已测的 10 回合计算。','ACT ran only in clean scenes. Overall uses the ten recorded episodes.')
    :models[model][0]==='CogACT'?t('CogACT 只测了 4 项任务，其余 46 项保留空缺。','CogACT covered four tasks. The other 46 were not tested.')
    :models[model][0]==='LingBot-VLA 2.0'?t('LingBot-VLA 2.0 每项每种场景各测 100 回合，合计 200 回合。','LingBot-VLA 2.0 ran 100 episodes per condition and 200 per task.')
    :t('每项任务在两种场景各测 10 回合，合计 20 回合。','Each task has ten episodes per condition and twenty overall.')
   find('.note').textContent=note+t(' “—”表示未测。',' A dash means untested.')
   area.scrollTop=0
  }
  search.oninput=()=>render(false)
  select.onchange=()=>{sortKey=0;ascending=true;area.scrollLeft=0;render()}
  buttons.onclick=e=>{
   const button=e.target.closest('[data-mode]')
   if(!button)return
   mode=Number(button.dataset.mode)
   for(const el of buttons.children)el.setAttribute('aria-pressed',el===button)
   render()
  }
  find('thead').onclick=e=>{
   const button=e.target.closest('[data-sort]')
   if(!button)return
   const key=Number(button.dataset.sort)
   ascending=sortKey===key?!ascending:key===0
   sortKey=key
   render()
   find(`[data-sort="${key}"]`).focus({preventScroll:true})
  }
  find('.download').onclick=()=>{
   const a=document.createElement('a')
   a.download='RoboTwin-50-tasks.csv'
   a.href=URL.createObjectURL(new Blob([taskCSV()],{type:'text/csv;charset=utf-8'}))
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  }
  render()
 }
}
customElements.define('robotwin-tasks',RoboTwinTasks)

// Percentages are Clean / Randomized. A missing split never contributes a zero.
function references(t){
 const paper=id=>[t('论文','Paper'),'https://arxiv.org/abs/'+id]
 const card=url=>[t('模型卡','Model card'),'https://huggingface.co/'+url]
 const repo=slug=>[t('官方仓库','Repository'),'https://github.com/'+slug]
 const hip=['vla-hip','https://arxiv.org/abs/2612.13120']
 return [
  {name:'G0.5',scores:[93.7,92.8],sources:[paper('2608.11739')],
   size:t('2B 骨干 · Qwen3.5','2B Qwen3.5 backbone'),
   train:t('RoboTwin 微调 4 轮，全局批量 1,024','4 RoboTwin epochs, global batch 1,024'),
   speed:t('论文图示 AR 约 190 ms，FlashRT 无推理文本约 130 ms','Paper figure AR ≈190 ms, FlashRT without reasoning text ≈130 ms'),
   note:t('论文表 2 每项任务、每种场景各测 100 回合。表中两场景均值为 93.25%，论文取一位小数为 93.3%。图中的两种推理方式使用不同的解码策略，计时设备未核实。','Table 2 uses 100 episodes per task and condition. The split mean of 93.25% rounds to 93.3% in the paper. The two latency estimates use different decoding strategies. Timing hardware is unverified.')},
  {name:'VLAct',scores:[92.5,90.8],label:'OFT',sources:[paper('2608.27550'),repo('starVLA/VLAct')],
   size:t('4B 骨干 · Qwen3-VL，另加 OFT 动作头','4B Qwen3-VL backbone plus OFT head'),
   train:t('论文继续预训练 16 张 GPU','Paper, continued pretraining on 16 GPUs'),
   speed:t('未核实单次延迟','Latency unverified'),
   note:t('取表 2 的 Data Scaling 组，使用 OFT 动作头。该组每项任务额外使用 500 条随机化示范。','Table 2, Data Scaling with the OFT head. This setting adds 500 randomized demonstrations per task.')},
  {name:'FastWAM',scores:[91.88,91.78],sources:[paper('2603.16666')],
   size:t('6B · 视频 5B，动作 1B','6B · 5B video, 1B action'),
   train:t('RoboTwin 训练 30,000 步','30,000 RoboTwin steps'),
   speed:t('论文 190 ms · RTX 5090D V2','Paper 190 ms · RTX 5090D V2'),
   note:t('取 Fast-WAM 主模型。每次预测 32 步动作，推理时跳过未来视频生成。','The main Fast-WAM variant predicts 32 actions per call and skips future video generation at inference.')},
  {name:'LingBot-VA',scores:[92.93,91.55],sources:[paper('2601.21998'),repo('Robbyant/lingbot-va')],
   size:t('约 5.09B · 本地 Transformer','≈5.09B · local Transformer'),
   train:t('RoboTwin 训练 50,000 步','50,000 RoboTwin steps'),
   speed:t('实测 A100 客户端 P50，标准 8.011 s，随机化 8.494 s','Our A100 client P50, 8.011 s clean and 8.494 s randomized'),
   note:t('论文表 1 给出两位小数，仓库四舍五入为 92.9% 和 91.6%。规模只计 Transformer。8,623 次请求包含网络往返，开启了 CPU 卸载，每次最多返回 32 步。','Table 1 provides two decimals. The repository rounds to 92.9% and 91.6%. Size covers the Transformer only. Our 8,623 requests included round trips with CPU offload, up to 32 actions each.')},
  {name:'OpenWAM',scores:[92.34,92.38],label:'Dual',sources:[paper('2609.07398'),repo('OpenWAM-Official/OpenWAM')],
   size:t('5B 视频骨干 · Wan2.2','5B Wan2.2 video backbone'),
   train:t('预训练 128 × H200，约 7 天','Pretraining on 128 H200s for ≈7 days'),
   speed:t('论文约 150–250 ms · RTX 5090','Paper ≈150–250 ms · RTX 5090'),
   note:t('选用 Dual Joint Self-Attention 作参照。Tri-System 的标准和随机化成功率为 92.84% 和 92.36%。延迟范围涵盖多种结构，使用提示缓存并跳过视频解码。','Reference is Dual Joint Self-Attention. Tri-System reports 92.84% clean and 92.36% randomized. Timings span architectures with prompt caching and video decoding disabled.')},
  {name:'Efficient-WAM',scores:[86.7,85.7],sources:[paper('2606.10040')],
   size:t('约 1B · 视频专家 0.8B','≈1B · 0.8B video expert'),
   train:t('三阶段训练，批量 128，卡时未核实','Three stages, batch 128, GPU-hours unverified'),
   speed:t('论文 430 ms · A800','Paper 430 ms · A800'),
   note:t('这里采用标准版，动作块为 16 步。论文另列的 98 ms 来自 RTX 4090 上的 RT 版，使用了不同的推理配置。','The standard variant predicts 16 actions per chunk. The 98 ms result uses the RT variant with a different inference configuration on an RTX 4090.')},
  {name:'Motus',scores:[88.66,87.02],sources:[paper('2512.13030')],
   size:t('约 8B · 含 5B 视频模型','≈8B including 5B video'),
   train:t('三阶段约 8,000、10,000、400 GPU·时','Three stages, ≈8,000, 10,000 and 400 GPU-hours'),
   speed:t('本地记录 Thor 约 12–15 s，16 步','Local Thor notes ≈12–15 s for 16 actions'),
   note:t('三个阶段合计约 18,400 GPU·时。两份端侧记录分别写作约 12 秒和 15 秒，未统一计时边界，不能据此估计延迟分布。','The stages total approximately 18,400 GPU-hours. Two local notes give 12 and 15 seconds with different timing details. These are rough observations only.')},
  {name:'π0.5',scores:[],label:t('原文未报','No original score'),sources:[paper('2504.16054'),['Motus','https://arxiv.org/abs/2512.13030'],['Efficient-WAM','https://arxiv.org/abs/2606.10040']],
   size:t('2B 语言模型 + 300M 动作专家','2B language model + 300M action expert'),
   train:t('预训练 280,000 步，后训练 80,000 步','280,000 pretraining and 80,000 post-training steps'),
   speed:t('第三方真机测试 113 ms · RTX 4090','Third party 113 ms · RTX 4090'),
   note:t('原论文没有 RoboTwin 结果。Motus 作者复现的基线为 42.98% 和 43.84%，训练条件不同。延迟来自 Efficient-WAM 论文表 2 的真机基线。','The original paper has no RoboTwin result. Motus reports 42.98% and 43.84% for a separately trained baseline. Latency comes from the physical robot baseline in Efficient-WAM Table 2.')},
  {name:'Flash-WAM',scores:[82.56,80.26],label:t('视频 1 步 + 动作 1 步','1 video + 1 action step'),sources:[paper('2606.05254'),[t('作者结果','Author results'),'https://flashwam.github.io/'],card('NU-World-Model-Embodied-AI/FlashWAM-RoboTwin')],
   size:t('LingBot-VA 5B 级骨干','5B-class LingBot-VA backbone'),
   train:t('H100 蒸馏，RoboTwin 总卡时未核实','H100 distillation, RoboTwin GPU-hours unverified'),
   speed:t('论文 347 ms · L40S','Paper 347 ms · L40S'),
   note:t('按公开学生模型的 1 步视频、1 步动作配置对照。切换为 1 步视频、2 步动作时，作者报告 88.42% 和 82.66%。本地去噪配置尚未逐项对齐。','The released student uses one video step and one action step. With two action steps the authors report 88.42% and 82.66%. The local denoising setup has not been fully matched.')},
  {name:'SmolVLA',scores:[],label:t('原文未报','No original score'),sources:[paper('2506.01844'),hip],
   size:'0.45B',
   train:t('预训练 4 张 GPU，整个项目约 30,000 GPU·时','4 GPUs for pretraining, ≈30,000 GPU-hours for the full project'),
   speed:t('第三方 46.9 ms · Radeon 8060S，BF16','Third party 46.9 ms · Radeon 8060S, BF16'),
   note:t('延迟取自 vla-hip 表 3，使用独立推理引擎。原论文真机实验的 30 Hz 是控制频率。异步和同步完成任务分别用时 9.7 秒与 13.75 秒。论文仿真使用 LIBERO 和 Meta-World，不能与 RoboTwin 直接相减。','30 Hz is a robot control rate. The real task took 9.7 s asynchronously and 13.75 s synchronously. The simulation benchmarks were LIBERO and Meta-World, so no RoboTwin gap is computed.')},
  {name:'X-VLA',scores:[70,39],label:'Easy / Hard',sources:[paper('2510.10274'),card('2toINF/X-VLA-RoboTwin2'),hip],
   size:t('0.9B · Florence-2-large 骨干','0.9B · Florence-2-large backbone'),
   train:t('预训练 64 × A100，约 4 天','Pretraining on 64 A100s for ≈4 days'),
   speed:t('第三方 115.7 ms · Radeon 8060S，BF16','Third party 115.7 ms · Radeon 8060S, BF16'),
   note:t('取原论文主表的 Easy 和 Hard，分别与标准和随机化作近似对照。每块预测 30 步，去噪 10 步。延迟取自 vla-hip 表 3 的双视角测试，本次仿真用三路图像。','The main table reports Easy and Hard, approximate counterparts to our clean and randomized runs. Each prediction covers 30 actions with 10 denoising steps. Timing in vla-hip Table 3 uses two views, while our run used three.')},
  {name:'Zero-WAM',scores:[],label:t('作者仅测 7 项 · 46.95%','7 held-out tasks · 46.95%'),sources:[paper('2608.26103'),repo('robbyant-research/Zero-WAM'),['Any2Act','https://arxiv.org/abs/2611.32353']],
   size:t('10.8B · 发布的 MoT 权重','10.8B · released MoT'),
   train:t('预训练 15,360 GPU·时，后训练 64 张 GPU 跑 4,000 步','15,360 GPU-hours pretraining, then 4,000 steps on 64 GPUs'),
   speed:t('第三方 6,952 ms · 单张 H200','Third party 6,952 ms · one H200'),
   note:t('作者在 7 个未见任务上报告标准场景均值 46.95%，其中两项放宽成功判定。本次用原版判定覆盖 50 项。延迟来自 Any2Act 附录的独立测试，批量为 1，和本次实测分开记录。','The authors report 46.95% clean on seven unseen tasks and relax two success criteria. Our run covers 50 tasks with the original criteria. Latency is from the separate batch-one benchmark in the Any2Act appendix.')},
  {name:'ACT',scores:[],label:t('仅标准 · 500 回合','Clean only · 500'),sources:[paper('2304.13705')],
   size:t('约 80M','≈80M'),
   train:t('ALOHA 单任务约 5 h · 1 × RTX 2080 Ti','≈5 h per ALOHA task · 1 × RTX 2080 Ti'),
   speed:t('论文约 10 ms · RTX 2080 Ti','Paper ≈10 ms · RTX 2080 Ti'),
   note:t('本地 xPolicy 只跑标准场景，成功 5/500。论文的训练时间与推理延迟来自 ALOHA 单任务实验，原文没有 RoboTwin 结果。','Our xPolicy run scored 5/500 in clean scenes only. The original timing and compute are for single-task ALOHA experiments. The paper has no RoboTwin score.')},
  {name:'CogACT',scores:[58.5],label:t('4 项 · 第三方','4 tasks · third party'),sources:[card('Dexmal/robotwin-db-cogact'),paper('2411.19650')],
   size:t('7B 语言骨干 + CLIP-L + DiT-B','7B language backbone + CLIP-L + DiT-B'),
   train:t('Dexbotic 每任务约 30,000 步，仅标准场景','Dexbotic ≈30,000 steps per task, clean only'),
   speed:t('实测约 230 ms · A100，16 步','Our run ≈230 ms · A100, 16 actions'),
   note:t('对照来自 Dexbotic 发布的 DB-CogACT 模型卡。四个标准任务公开成功率为 99%、89%、28%、18%，均值 58.5%。两种场景各测 40 回合。','DB-CogACT is a Dexbotic reproduction. Its four clean scores are 99%, 89%, 28% and 18%, averaging 58.5%. We ran 40 episodes per condition.')},
  {name:'LingBot-VLA 2.0',scores:[93.52,92.80],label:t('官方权重 · 1 万回合','Official · 10k runs'),sources:[card('robbyant/lingbot-vla-v2-6b-robotwin'),repo('Robbyant/lingbot-vla-v2'),paper('2607.06403')],
   size:t('6B 级 · 官方 v2 权重','6B class · official v2'),
   train:t('官方单节点 H20 后训练，Muon 每步 5.93 s','Single-node H20 post-training, 5.93 s per Muon step'),
   speed:t('实测客户端 P50 804 ms，官方 RTX 4090D 约 130 ms','Our client P50 804 ms, official RTX 4090D ≈130 ms'),
   note:t('采用 2.0 官方 RoboTwin 模型卡的 Muon 结果。本地每项每场景 100 回合，权重版本未完全核实。50 步动作块的客户端 P95 为 1,744 ms，含往返。官方计时为去噪 10 步的单次推理。','We use the official v2 Muon checkpoint scores. Our 100 episodes per task and condition use a checkpoint whose exact revision is unconfirmed. Client P95 is 1,744 ms with round trips for 50 actions. Official timing covers one call with 10 denoising steps.')},
  {name:'TurboWAM',scores:[90.4,90.5],label:t('仅论文','Paper only'),sources:[paper('2610.33941')],
   size:t('5B 视频骨干 · Wan2.2','5B Wan2.2 video backbone'),
   train:t('RoboTwin 训练 5 轮','5 RoboTwin epochs'),
   speed:t('论文 47.1 ms · 32 步','Paper 47.1 ms · 32 actions'),
   note:t('论文表 1 报告了两个场景的成功率。评测时没有可用的本地权重，未纳入实测排名。','Table 1 reports both conditions. We had no usable local checkpoint at evaluation time, so TurboWAM is excluded from our ranking.')},
  {name:'DreamZero',scores:[],label:t('试测 8/10、4/10、10/10','Pilots 8/10, 4/10, 10/10'),sources:[paper('2602.15922')],
   size:t('14B 视频骨干 · Wan2.1','14B Wan2.1 video backbone'),
   train:t('DROID、AgiBot 分别训练 100,000 步','100,000 steps each on DROID and AgiBot'),
   speed:t('实测 Thor P50 27.4 s · 228 次','Our Thor P50 27.4 s · 228 calls'),
   note:t('试测方块入碗 8/10、罐子入杯 4/10、香蕉入桶 10/10。三个任务未分标准和随机化。论文的 150 ms 来自 GB200 上的 DreamZero-Flash，不能当作本次端侧速度。','Pilot scores were 8/10 for cube into bowl, 4/10 for can into mug and 10/10 for banana into bin, without condition splits. The 150 ms paper result uses DreamZero-Flash on GB200.')}
 ]
}

// Aggregate the same observations that feed the 50-task table. All score math uses 0.01 pp.
function comparisonRows(t){
 const average=([a,b])=>a==null||b==null?null:(a+b)/2
 return references(t).map(ref=>{
  const index=models.findIndex(([name])=>name===ref.name)
  const counts=['clean','randomized'].map(condition=>{
   if(index<0)return null
   const values=tasks.map(task=>observation(task,index,condition)).filter(Boolean)
   return values.length?values.reduce(([w,n],[a,b])=>[w+a,n+b],[0,0]):null
  })
  const ours=counts.map(v=>v?Math.round(10000*v[0]/v[1]):null)
  const published=[0,1].map(i=>ref.scores[i]==null?null:Math.round(ref.scores[i]*100))
  ours.push(average(ours))
  published.push(average(published))
  const gaps=ours.map((v,i)=>v==null||published[i]==null?null:v-published[i])
  return {...ref,ours,published,gaps,counts}
 })
}
function comparisonCSV(rows){
 const header=['model','reference','parameters','training','inference',...['clean','randomized','mean'].flatMap(k=>[k+'_ours_pct',k+'_reference_pct',k+'_gap_pp']),'notes','sources']
 const field=v=>'"'+String(v??'').replaceAll('"','""')+'"'
 const lines=rows.map(r=>[r.name,r.label,r.size,r.train,r.speed,...[0,1,2].flatMap(i=>[r.ours[i],r.published[i],r.gaps[i]].map(n=>n==null?'':n/100)),r.note,r.sources.map(s=>s[1]).join(' ')])
 return '\uFEFF'+[header,...lines].map(row=>row.map(field).join(',')).join('\r\n')+'\r\n'
}
function comparisonTable(rows,t,hardware,interactive=true){
 const labels=hardware?t(['模型','参数量','训练算力与规模','推理速度'],['Model','Parameters','Training compute','Inference latency']):t(['模型','标准','随机化','两场景均值'],['Model','Clean','Randomized','Mean'])
 const fmt=v=>v==null?'—':(v/100).toFixed(2).replace(/(\.\d)0$/,'$1')+'%'
 const delta=v=>v==null?'—':(v>0?'+':v<0?'−':'')+(Math.abs(v)/100).toFixed(2)
 const body=rows.map((r,i)=>{
  const sources=r.sources.map(([title,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a>`).join(' · ')
  const name=interactive?`<button type="button" data-model="${i}" aria-expanded="false" aria-controls="info-${i}">${r.name}</button>`:r.name
  const label=r.label?`<small>${r.label}</small>`:''
  const fields=[r.size,r.train,r.speed]
  const scores=r.ours.map((v,j)=>`<td><span class="pair"><strong>${fmt(v)}</strong><span class="slash"> / </span><span>${fmt(r.published[j])}</span></span><small>${delta(r.gaps[j])}${r.gaps[j]!=null?' pp':''}</small></td>`).join('')
  const resources=fields.map((x,j)=>`<td data-label="${labels[j+1]}">${x}</td>`).join('')
  const detail=hardware?'':`<div class="facts">${fields.map((x,j)=>`<div><b>${t(['参数量','训练','推理'],['Parameters','Training','Inference'])[j]}</b> ${x}</div>`).join('')}</div>`
  const totals=r.counts.map((v,j)=>v?t(['标准','随机化'],['Clean','Randomized'])[j]+' '+v.join('/'):'').filter(Boolean).join(' · ')
  const info=interactive||hardware?`<tr class="detail" id="info-${i}"${interactive?' hidden':''}><td colspan="4">${detail}${totals?`<div class="totals">${t('本次实测','Our runs')} · ${totals}</div>`:''}${r.note} <span class="sources">${sources}</span></td></tr>`:''
  const separator=i===primary?t('其他实测条件','Other evaluation protocols'):i===models.length?t('补充资料 · 不计入 50 项任务排名','Supplementary results · outside the 50-task ranking'):''
  const group=separator?`<tr class="group"><th colspan="4">${separator}</th></tr>`:''
  return `${group}<tr class="model"><th scope="row">${name}${label}</th>${hardware?resources:scores}</tr>${info}`
 }).join('\n')
 return `<table class="${hardware?'hardware':'scores'}"><thead><tr>${labels.map(l=>`<th scope="col">${l}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>`
}
const modelCSS=`
:host{display:block;container-type:inline-size;margin:20px 0 25px;font:14px/1.55 var(--display);font-variant-numeric:tabular-nums;color:var(--text)}
*{box-sizing:border-box}
button,a{font:inherit;color:var(--brand);cursor:pointer}
button{border:0;background:none;padding:0}
button:focus-visible,a:focus-visible,.results:focus-visible{outline:2px solid var(--brand);outline-offset:-2px}
.controls,.tabs{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.controls{justify-content:space-between;gap:9px}
.tabs{border:1px solid var(--line);border-radius:8px;padding:3px;background:var(--card);gap:2px}
.tabs button{color:inherit;padding:6px 10px;font-weight:560;border-radius:5px}
.tabs [aria-pressed=true]{color:var(--brand);background:var(--soft)}
.download{font-size:13px;font-weight:600;padding:6px 1px}
.legend{font-size:13px;margin:12px 0 9px}
.legend strong,td strong{color:var(--brand);font-weight:650}
.results{overflow:auto;max-height:min(70vh,690px);border:1px solid var(--line);border-radius:10px;scrollbar-color:var(--grid) var(--card)}
table{width:100%;border-spacing:0;table-layout:fixed;font-size:13.5px;line-height:1.55;background:var(--card)}
th,td{border-bottom:1px solid var(--line);text-align:center;padding:10px 6px;overflow-wrap:anywhere}
thead th{position:sticky;top:0;background:var(--chip);color:var(--ink);z-index:1;font-weight:600}
th:first-child{text-align:left;width:25%;padding-left:12px}
tbody th{font-weight:600;color:var(--ink)}
.model button{font-weight:650;text-align:left;color:var(--ink);padding:3px 0;max-width:100%;overflow-wrap:anywhere}
.model button:hover,.model button[aria-expanded=true]{color:var(--brand)}
.model button::after{content:'＋';font-size:12px;color:var(--brand);margin-left:4px}
.model button[aria-expanded=true]::after{content:'−'}
.model:has([aria-expanded=true]),.model:hover{background:var(--soft)}
small{display:block;color:var(--quiet);font-weight:450;font-size:12px;line-height:1.45;margin-top:3px}
.group th{font-size:12px;letter-spacing:.02em;background:var(--chip);color:var(--text);padding-block:8px}
.detail td{text-align:left;padding:13px 16px 15px;line-height:1.8;font-size:13px;background:color-mix(in srgb,var(--soft) 48%,var(--card))}
.totals{margin:3px 0;font-weight:580;color:var(--ink)}
.facts{display:grid;grid-template-columns:1fr 1.2fr 1.2fr;gap:14px;margin-bottom:8px}
.facts b{display:block;color:var(--brand);font-weight:580}
.sources{display:block;margin-top:6px}
.sources a{text-underline-offset:3px}
.hardware th,.hardware td{text-align:left;padding:11px 10px}
.hardware th:first-child{width:21%;padding-left:12px}
.hardware th:nth-child(2){width:22%}
.hardware th:last-child{width:29%}
@container(max-width:650px){
 .pair>span:last-child{display:block}
 .slash{display:none}
 .scores th:first-child{width:30%}
 .facts{display:block}
 .facts b{display:inline}
 .controls{gap:4px}
 .tabs{flex-wrap:nowrap}
 .tabs button{padding:7px 8px;font-size:13px}
 .hardware,.hardware tbody,.hardware tr:not([hidden]),.hardware th,.hardware td{display:block;width:auto!important}
 .hardware thead{display:none}
 .hardware .model{padding:9px 12px;border-bottom:1px solid var(--line)}
 .hardware .model>*{padding:3px 0;border:0}
 .hardware .model td{display:grid;grid-template-columns:28% 1fr;gap:10px}
 .hardware .model td::before{content:attr(data-label);font-size:12px;color:var(--quiet)}
 .hardware .model small{display:inline;margin-left:8px}
}
@container(max-width:430px){
 .scores th,.scores td{font-size:12px;padding:9px 2px}
 .scores th:first-child{padding-left:8px}
 small{font-size:11px}
 .model button::after{margin-left:1px}
 .tabs{width:100%}
 .tabs button{font-size:12px;flex:1;padding-inline:4px}
 .tabs button+button{flex:1.9}
 .legend{margin-top:5px}
}
@media print{.results{max-height:none;overflow:visible}.controls{display:none}.detail[hidden]{display:table-row}}
`
class RoboTwinModels extends HTMLElement{
 connectedCallback(){
  if(this.shadowRoot)return
  this.replaceChildren()
  const root=this.attachShadow({mode:'open'})
  const t=(zh,english)=>this.lang==='en'?english:zh
  const rows=comparisonRows(t)
  const tabs=t(['成功率对比','参数量、训练算力与推理速度'],['Success rates','Parameters, training & inference'])
  root.innerHTML=`<style>${modelCSS}</style>
    <div class="controls"><div class="tabs" role="group" aria-label="${t('对比指标','Comparison metrics')}">
    ${tabs.map((label,i)=>`<button type="button" data-tab="${i}">${label}</button>`).join('')}</div>
    <button class="download" type="button">${t('下载对比表','Download comparison')} ↓ CSV</button></div>
    <div class="legend" aria-live="polite"></div><div class="results" role="region" tabindex="0"></div>`
  const region=root.querySelector('.results')
  const legend=root.querySelector('.legend')
  function show(i){
   root.querySelectorAll('[data-tab]').forEach(btn=>btn.setAttribute('aria-pressed',Number(btn.dataset.tab)===i))
   legend.innerHTML=i?t('B 为十亿参数，M 为百万参数。点击模型查看计时条件和原文。','B means billion and M means million. Select a model for timing conditions and sources.'):t('<strong>实测</strong> / 论文或公开值，下方是差值（pp）。点击模型查看算力、实验条件和原文。','<strong>Ours</strong> / published, with the gap in pp below. Select a model for compute, setup and sources.')
   region.setAttribute('aria-label',tabs[i])
   region.innerHTML=comparisonTable(rows,t,i===1)
   region.scrollTop=0
  }
  root.querySelectorAll('[data-tab]').forEach(btn=>btn.onclick=()=>show(Number(btn.dataset.tab)))
  region.addEventListener('click',e=>{
   const btn=e.target.closest('[data-model]')
   if(!btn)return
   const info=root.getElementById(btn.getAttribute('aria-controls'))
   info.hidden=!info.hidden
   btn.setAttribute('aria-expanded',String(!info.hidden))
   if(!info.hidden){
    const extra=info.getBoundingClientRect().bottom-region.getBoundingClientRect().bottom
    const space=btn.closest('tr').getBoundingClientRect().top-region.getBoundingClientRect().top-region.querySelector('thead').offsetHeight
    if(extra>0)region.scrollTop+=Math.max(0,Math.min(extra,space))
   }
  })
  root.querySelector('.download').onclick=()=>{
   const a=document.createElement('a')
   a.download='RoboTwin-models-'+this.lang+'.csv'
   a.href=URL.createObjectURL(new Blob([comparisonCSV(rows)],{type:'text/csv;charset=utf-8'}))
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  }
  show(0)
 }
}
customElements.define('robotwin-models',RoboTwinModels)
