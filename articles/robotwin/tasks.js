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
