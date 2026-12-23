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
// Timing from the evaluation report. Published timing stays in the hardware comparison.
const localTimings={
 'LingBot-VA':[
  '客户端 P50 / P95 / P99（秒）：标准 8.011 / 45.120 / 47.520，随机化 8.494 / 20.535 / 70.121。共 8,623 次请求，动作块最多 32 步。',
  'Client P50 / P95 / P99 (s): clean 8.011 / 45.120 / 47.520, randomized 8.494 / 20.535 / 70.121. 8,623 calls, up to 32 actions per chunk.'
 ],
 'LingBot-VLA 2.0':[
  '客户端 P50 / P95 / P99：804 / 1,744 / 2,223 ms。服务端 P50 约 801 ms，每块 50 步。',
  'Client P50 / P95 / P99: 804 / 1,744 / 2,223 ms. Server P50 ≈801 ms, 50 actions per chunk.'
 ],
 Motus:[
  'Thor 端侧约 12–15 s/次，16 步。报告不同段落分别写约 12 和 15 s，未统一计时边界。',
  'Thor notes give ≈12–15 s per call for 16 actions. The report lists about 12 and 15 s in different passages without a common timing boundary.'
 ],
 CogACT:[
  '报告记载 A100、BF16、16 步动作块，单次前向约 230 ms。',
  'The report records ≈230 ms per forward pass on an A100 with BF16 and 16 actions per chunk.'
 ],
 DreamZero:[
  'Thor 上 228 次动作块预测的 P50 为 27.4 s，其中扩散约 23.5 s。',
  'Thor P50 of 27.4 s over 228 chunk predictions, with ≈23.5 s attributed to diffusion.'
 ]
}
const dreamZeroPilot=[
 [['方块入碗','Cube into bowl'],8,10],
 [['罐子入杯','Can into mug'],4,10],
 [['香蕉入桶','Banana into bin'],10,10]
]
const inferredTask=(model,id)=>model==='LingBot-VLA 2.0'&&id==='put_bottles_dustbin'
const inferredNote=t=>t(
 'LingBot-VLA 2.0 的瓶子入桶分项 58/100、53/100 由最终场景总成功数减去其余 49 项成功数反推，待最终逐回合记录复核。',
 'LingBot-VLA 2.0 bottle-disposal counts of 58/100 and 53/100 were inferred by subtracting the other 49 tasks from the final split totals. Final episode logs are needed to confirm them.'
)
function evaluationScope(row,t){
 const model=models.find(([name])=>name===row.name)
 if(model){
  const [,clean,randomized]=model
  const taskCount=row.counts[0][1]/clean
  const conditions=randomized?t('标准和随机化','clean and randomized'):t('仅标准','clean only')
  return t(`${taskCount} 项 · ${clean} 回合/项/场景 · ${conditions}`,`${taskCount} tasks · ${clean} per task per condition · ${conditions}`)
 }
 return row.name==='DreamZero'
  ?t('3 项试测 · 每项 10 回合 · 未分场景','3 pilot tasks · 10 per task · no condition split')
  :t('仅论文 · 50 项，每项回合数未核实','Paper only · 50 tasks, episodes per task unverified')
}
function displayCount(value){
 return value?`${rate(value)}%（${value[0]}/${value[1]}）`:'—'
}
function measuredSummary(rows,t){
 const headers=t(['模型与范围','标准','随机化','实测整体','本次记录的推理耗时'],['Policy and scope','Clean','Randomized','Measured overall','Latency in this report'])
 return `<table class="overview"><thead><tr>${headers.map(header=>`<th scope="col">${header}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>{
  const scores=[...row.counts,row.total].map(displayCount)
  const timing=localTimings[row.name]?t(...localTimings[row.name]):'—'
  const published=row.name==='TurboWAM'?t('论文 90.4% / 90.5% / 90.5%，47.1 ms；本地未测。','Paper: 90.4% / 90.5% / 90.5%, 47.1 ms. No local run.'):''
  return `<tr><th scope="row">${row.name}<small>${evaluationScope(row,t)}</small>${published?`<small>${published}</small>`:''}</th>${[...scores,timing].map((value,i)=>`<td data-label="${headers[i+1]}">${value}</td>`).join('')}</tr>`
 }).join('')}</tbody></table>`
}
function pilotTable(t){
 const headers=t(['DreamZero 试测任务','成功率（成功 / 回合）'],['DreamZero pilot task','Rate (wins / episodes)'])
 return `<table><thead><tr>${headers.map(text=>`<th scope="col">${text}</th>`).join('')}</tr></thead><tbody>${dreamZeroPilot.map(([label,wins,total])=>`<tr><th scope="row">${t(...label)}</th><td>${displayCount([wins,total])}</td></tr>`).join('')}</tbody></table>`
}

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
 const lines=[['task_id','task_zh','model',...conditions.flatMap(key=>[key+'_successes',key+'_episodes',key+'_percent']),'observation_status']]
 for(const row of tasks)models.forEach(([model],i)=>{
  lines.push([row[0],row[1],model,...conditions.flatMap(key=>{
   const value=observation(row,i,key)
   return value?[...value,rate(value)]:['','','']
  }),inferredTask(model,row[0])?'inferred_from_final_split_totals':row[i+2]?'measured':'untested'])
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
  const cell=(value,inferred)=>value?`<td style="--tint:${Math.round(rate(value)*.25)}%">${rate(value)}%<small>${value[0]}/${value[1]}${inferred?'*':''}</small></td>`:`<td aria-label="${t('未测','Not tested')}">—</td>`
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
    return `<tr><th scope="row">${name}</th>${names.map((_,j)=>cell(score(row,j),!all&&inferredTask(models[model][0],row[0]))).join('')}</tr>`
   }).join('')||`<tr><td class="empty" colspan="${names.length+1}">${t('未找到任务，请更换或清空关键词。','No tasks match. Change or clear your search.')}</td></tr>`
   find('[role=status]').textContent=t(`${rows.length} / 50 项 · 成功 / 回合`,`${rows.length} / 50 tasks · wins / runs`)
   const note=all?t('可左右滑动比较模型，点击列名排序。选择单个模型可同时查看三列结果。','Scroll across to compare models. Sort by a column or select a single model to see all three scores.')
    :models[model][0]==='ACT'?t('ACT 只测了标准场景，合计按已测的 10 回合计算。','ACT ran only in clean scenes. Overall uses the ten recorded episodes.')
    :models[model][0]==='CogACT'?t('CogACT 只测了 4 项任务，其余 46 项保留空缺。','CogACT covered four tasks. The other 46 were not tested.')
    :models[model][0]==='LingBot-VLA 2.0'?t('LingBot-VLA 2.0 每项每种场景各测 100 回合，合计 200 回合。','LingBot-VLA 2.0 ran 100 episodes per condition and 200 per task.')
    :t('每项任务在两种场景各测 10 回合，合计 20 回合。','Each task has ten episodes per condition and twenty overall.')
   find('.note').textContent=note+t(' “—”表示未测。',' A dash means untested.')+(!all&&models[model][0]==='LingBot-VLA 2.0'?' * '+inferredNote(t):'')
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
  const measured=counts.filter(Boolean)
  const total=measured.length?measured.reduce(([w,n],[a,b])=>[w+a,n+b],[0,0])
   :ref.name==='DreamZero'?dreamZeroPilot.reduce(([w,n],[,a,b])=>[w+a,n+b],[0,0]):null
  return {...ref,ours,published,gaps,counts,total}
 })
}
function comparisonCSV(rows,t){
 const header=['model','evaluation_scope','clean_wins','clean_episodes','randomized_wins','randomized_episodes','total_wins','total_episodes','total_success_pct','latency_in_evaluation_report','reference','parameters','training','inference_reference',...['clean','randomized','mean'].flatMap(k=>[k+'_ours_pct',k+'_reference_pct',k+'_gap_pp']),'notes','sources']
 const field=v=>'"'+String(v??'').replaceAll('"','""')+'"'
 const lines=rows.map(r=>[r.name,evaluationScope(r,t),...(r.counts[0]??[null,null]),...(r.counts[1]??[null,null]),...(r.total??[null,null]),r.total?rate(r.total):null,localTimings[r.name]?t(...localTimings[r.name]):'',r.label,r.size,r.train,r.speed,...[0,1,2].flatMap(i=>[r.ours[i],r.published[i],r.gaps[i]].map(n=>n==null?'':n/100)),r.note,r.sources.map(s=>s[1]).join(' ')])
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
  const info=interactive||hardware?`<tr class="detail" ${interactive?`id="info-${i}" hidden`:''}><td colspan="4">${detail}${totals?`<div class="totals">${t('本次实测','Our runs')} · ${totals}</div>`:''}${r.note} <span class="sources">${sources}</span></td></tr>`:''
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
.overview th:last-child{width:28%}
.overview td:last-child{text-align:left}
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
 .tabs{flex-wrap:wrap}
 .overview,.overview tbody,.overview tr,.overview th,.overview td{display:block;width:auto!important}
 .overview thead{display:none}
 .overview tr{padding:9px 12px;border-bottom:1px solid var(--line)}
 .overview tr>*{padding:3px 0;border:0;text-align:left}
 .overview td{display:grid;grid-template-columns:34% 1fr;gap:8px}
 .overview td::before{content:attr(data-label);color:var(--quiet);font-size:12px}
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
  const tabs=t(['实测总览','公开结果对比','参数、训练与计时'],['Measured overview','Published comparison','Parameters, training & timing'])
  root.innerHTML=`<style>${modelCSS}</style>
    <div class="controls"><div class="tabs" role="group" aria-label="${t('对比指标','Comparison metrics')}">
    ${tabs.map((label,i)=>`<button type="button" data-tab="${i}">${label}</button>`).join('')}</div>
    <button class="download" type="button">${t('下载对比表','Download comparison')} ↓ CSV</button></div>
    <div class="legend" aria-live="polite"></div><div class="results" role="region" tabindex="0"></div>`
  const region=root.querySelector('.results')
  const legend=root.querySelector('.legend')
  function show(i){
   root.querySelectorAll('[data-tab]').forEach(btn=>btn.setAttribute('aria-pressed',Number(btn.dataset.tab)===i))
   legend.innerHTML=i===0?t('整体按成功总数除以已测回合数。试测和不同协议单列。推理栏为本次报告的记录，公开计时见第三个标签。','Overall divides total wins by completed episodes. Trials with different protocols are listed with their scope. Latency here comes from the evaluation report. The third tab also includes published timings.'):i===2?t('B 为十亿参数，M 为百万参数。点击模型查看计时条件和原文。','B means billion and M means million. Select a model for timing conditions and sources.'):t('<strong>实测</strong> / 论文或公开值，下方是差值（pp）。点击模型查看算力、实验条件和原文。','<strong>Ours</strong> / published, with the gap in pp below. Select a model for compute, setup and sources.')
   region.setAttribute('aria-label',tabs[i])
   region.innerHTML=i===0?measuredSummary(rows,t)+pilotTable(t):comparisonTable(rows,t,i===2)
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
   a.href=URL.createObjectURL(new Blob([comparisonCSV(rows,t)],{type:'text/csv;charset=utf-8'}))
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  }
  show(0)
 }
}
customElements.define('robotwin-models',RoboTwinModels)

// Scores are matched by canonical task ID, never by their order in a PDF.
// Each pair is [clean %, randomized %]. Null is an absent observation, not zero.
const referenceModels=["G0.5","FastWAM","LingBot-VA","Efficient-WAM","Motus","π0.5","Flash-WAM","X-VLA","Zero-WAM","ACT","CogACT","LingBot-VLA 2.0"]
const taskReferences={
 adjust_bottle:[[100,100],[100,100],[90,94],[98,98],[89,93],[79,83],[98,98],[97,56],null,[97,23],[99,null],[100,99]],
 beat_block_hammer:[[100,96],[99,97],[96,98],[94,92],[95,88],[63,50],[99,97],[78,18],null,[56,3],null,[96,89]],
 blocks_ranking_rgb:[[100,100],[100,100],[99,98],[83,89],[99,97],[43,35],[73,74],[79,26],null,[1,0],null,[91,88]],
 blocks_ranking_size:[[96,96],[94,98],[94,96],[50,53],[75,63],[8,14],[72,65],[42,9],null,[0,0],null,[84,78]],
 click_alarmclock:[[100,100],[100,100],[99,100],[99,99],[100,100],[97,93],[100,100],[96,69],null,[32,4],null,[84,69]],
 click_bell:[[100,100],[100,100],[100,100],[100,100],[100,100],[75,76],[100,100],[100,61],null,[58,3],null,[91,81]],
 dump_bin_bigbin:[[94,96],[97,96],[89,96],[90,90],[95,91],[30,42],[94,93],[94,59],null,[68,1],null,[97,94]],
 grab_roller:[[100,100],[100,100],[100,100],[100,100],[100,100],[90,89],[100,100],[99,66],null,[94,25],[89,null],[100,100]],
 handover_block:[[98,84],[95,81],[99,78],[85,78],[86,73],[18,19],[71,34],[27,30],null,[42,0],null,[99,92]],
 handover_mic:[[98,100],[99,100],[94,96],[86,99],[78,63],[28,18],[66,63],[100,38],null,[85,0],null,[99,98]],
 hanging_mug:[[40,56],[58,62],[40,28],[18,13],[38,38],[3,3],[32,28],[34,15],null,[7,0],null,[49,49]],
 lift_pot:[[100,100],[100,100],[100,99],[96,97],[96,99],[0,0],[98,95],[99,75],null,[88,0],null,[100,100]],
 move_can_pot:[[98,94],[90,88],[94,97],[92,94],[34,74],[29,27],[95,92],[50,44],null,[22,4],null,[98,96]],
 move_pillbottle_pad:[[96,96],[100,99],[99,99],[84,89],[93,96],[33,29],[93,89],[52,29],null,[0,0],null,[97,100]],
 move_playingcard_away:[[100,98],[100,100],[100,99],[96,94],[100,96],[59,67],[100,100],[94,57],null,[36,0],null,[100,100]],
 move_stapler_pad:[[80,70],[77,64],[91,79],[70,68],[83,85],[16,18],[39,36],[58,35],[69.14,null],[0,0],null,[84,84]],
 open_laptop:[[100,98],[98,100],[92,94],[90,88],[95,91],[19,35],[95,94],[85,73],null,[56,0],null,[98,100]],
 open_microwave:[[92,88],[62,45],[82,86],[98,98],[95,91],[35,37],[25,27],[85,57],[59.0,null],[86,0],null,[99,99]],
 pick_diverse_bottles:[[84,86],[80,85],[89,82],[75,67],[90,91],[5,3],[92,88],[27,25],null,[7,0],null,[86,86]],
 pick_dual_bottles:[[96,88],[100,96],[100,99],[88,88],[96,90],[10,6],[99,84],[30,27],null,[31,0],null,[96,98]],
 place_a2b_left:[[94,94],[95,93],[97,93],[89,85],[88,79],[62,60],[88,93],[62,21],null,[1,0],null,[93,93]],
 place_a2b_right:[[94,90],[93,99],[97,95],[91,87],[91,87],[62,57],[91,92],[54,17],null,[0,0],null,[96,93]],
 place_bread_basket:[[98,98],[91,93],[97,95],[91,87],[91,94],[48,56],[89,72],[75,39],[35.0,null],[6,0],null,[92,89]],
 place_bread_skillet:[[96,90],[90,93],[95,90],[95,92],[86,83],[38,46],[86,88],[82,17],null,[7,0],null,[87,88]],
 place_burger_fries:[[100,98],[96,99],[97,95],[98,100],[98,98],[66,70],[94,93],[98,47],null,[49,0],null,[99,98]],
 place_can_basket:[[68,72],[71,69],[81,84],[85,83],[81,76],[19,25],[79,76],[58,18],null,[1,0],null,[85,75]],
 place_cans_plasticbox:[[96,100],[99,96],[100,99],[100,99],[98,94],[40,47],[96,97],[100,85],null,[16,0],null,[95,98]],
 place_container_plate:[[100,98],[96,100],[99,97],[99,97],[98,99],[71,78],[97,97],[98,60],null,[72,1],null,[100,100]],
 place_dual_shoes:[[88,94],[94,88],[94,89],[84,82],[93,87],[12,7],[65,64],[98,28],null,[9,0],null,[96,99]],
 place_empty_cup:[[100,100],[100,100],[100,100],[99,99],[99,98],[75,86],[99,99],[98,34],[84.87,null],[61,0],[28,null],[100,100]],
 place_fan:[[100,94],[96,96],[99,93],[95,89],[91,87],[25,36],[65,78],[72,27],null,[1,0],null,[99,94]],
 place_mouse_pad:[[84,84],[83,89],[93,96],[84,79],[66,68],[21,26],[85,80],[19,3],null,[0,0],null,[94,94]],
 place_object_basket:[[90,92],[89,88],[91,88],[89,87],[81,87],[43,36],[78,84],[50,0],null,[15,0],null,[87,94]],
 place_object_scale:[[96,94],[90,97],[96,95],[95,91],[88,85],[40,49],[96,97],[39,13],[24.67,null],[0,0],null,[97,94]],
 place_object_stand:[[100,96],[90,94],[99,96],[93,96],[98,97],[74,65],[95,92],[78,33],null,[1,0],null,[99,99]],
 place_phone_stand:[[94,98],[97,99],[97,97],[82,69],[87,86],[49,53],[96,95],[80,9],null,[2,0],[18,null],[91,100]],
 place_shoe:[[98,94],[96,99],[98,98],[95,97],[99,97],[57,61],[56,79],[70,51],null,[5,0],null,[99,99]],
 press_stapler:[[92,92],[90,97],[85,82],[95,98],[93,98],[80,70],[89,93],[70,13],null,[31,6],null,[98,99]],
 put_bottles_dustbin:[[90,90],[95,90],[87,91],[78,79],[81,79],[12,9],[19,15],[0,1],null,[27,1],null,[89,94]],
 put_object_cabinet:[[90,90],[94,89],[85,87],[73,60],[88,71],[24,15],[62,39],[78,82],null,[15,0],null,[92,97]],
 rotate_qrcode:[[96,98],[93,89],[96,91],[67,55],[89,73],[47,56],[88,82],[78,52],null,[1,0],null,[92,92]],
 scan_object:[[100,92],[89,92],[96,91],[79,79],[67,66],[42,38],[78,68],[60,44],null,[2,0],null,[98,96]],
 shake_bottle:[[100,100],[100,100],[100,97],[100,99],[100,97],[91,100],[100,97],[99,99],null,[74,10],null,[100,99]],
 shake_bottle_horizontally:[[100,100],[100,100],[100,99],[100,100],[100,98],[96,100],[99,95],[99,100],null,[63,4],null,[100,99]],
 stack_blocks_three:[[98,100],[95,97],[99,98],[64,72],[91,95],[15,16],[90,89],[22,15],[9.0,null],[0,0],null,[100,93]],
 stack_blocks_two:[[100,100],[100,100],[100,98],[94,98],[100,98],[48,56],[100,99],[87,55],null,[25,0],null,[100,99]],
 stack_bowls_three:[[94,86],[80,81],[86,83],[67,78],[79,87],[33,35],[60,67],[80,42],null,[48,0],null,[86,87]],
 stack_bowls_two:[[96,90],[92,98],[94,98],[99,96],[98,98],[78,66],[97,90],[83,10],null,[82,0],null,[98,95]],
 stamp_seal:[[88,92],[90,94],[96,97],[95,93],[93,92],[36,23],[89,85],[52,13],[47.0,null],[2,0],null,[86,96]],
 turn_switch:[[74,80],[61,59],[44,45],[69,67],[84,78],[5,6],[61,61],[40,13],null,[5,2],null,[80,87]]
}
function taskSources(t){
 const paper=(id,page,table,note)=>({type:'paper',link:'https://arxiv.org/pdf/'+id+'#page='+page,title:t('论文表 '+table,'Paper, Table '+table),note})
 const missing=(link,note)=>({type:'none',link,title:t('原文','Paper'),note})
 return {
  'G0.5':paper('2608.11739v1',32,7,t('附录逐项均值为 93.72% 和 92.84%，主表按一位小数报告。','The appendix averages are 93.72% and 92.84%. The main table rounds to one decimal.')),
  'VLAct':missing('https://huggingface.co/StarVLA/VLAct_Qwen3OFT_Robotwin_all_Finetune',t('VLAct-OFT 的 Data Scaling 组只查到汇总分，未找到可核实的逐任务成绩。','Only aggregate scores were verified for VLAct-OFT in the Data Scaling setting.')),
  'FastWAM':paper('2603.16666v2',13,3,t('采用 Fast-WAM (Ours) 列，论文每项每种场景各测 100 回合。','The Fast-WAM (Ours) columns use 100 trials per task and condition.')),
  'LingBot-VA':paper('2601.21998v2',25,'S1',t('用 Easy、Hard 对照标准和随机化。逐行均值为 92.90% 和 91.50%，论文汇总为 92.93% 和 91.55%。','Easy and Hard approximate our two conditions. Rows average 92.90% and 91.50%. The paper reports 92.93% and 91.55% overall.')),
  'OpenWAM':missing('https://arxiv.org/abs/2609.07398',t('Dual Joint Self-Attention 只核实到两组汇总分，未找到可核实的 50 项明细。','Only the two aggregate scores could be verified for Dual Joint Self-Attention.')),
  'Efficient-WAM':paper('2606.10040v3',16,6,t('取标准模型列。逐行均值为 86.72% 和 85.74%，论文按一位小数汇总。','Standard model columns. Row means are 86.72% and 85.74%, rounded to one decimal in the paper.')),
  'Motus':paper('2512.13030v2',18,14,t('使用最后两列的完整 Motus 模型成绩。','The last two columns report the full Motus model.')),
  'π0.5':{type:'baseline',title:t('第三方 · Motus 表 14','Third party · Motus Table 14'),link:'https://arxiv.org/pdf/2512.13030v2#page=18',note:t('π0.5 原文没有 RoboTwin 成绩。这里单列 Motus 团队复现的 π0.5 基线，训练设置与本次不同。','The original π0.5 paper has no RoboTwin scores. This separately trained baseline comes from the Motus team.')},
  'Flash-WAM':paper('2606.05254v2',18,9,t('取公开学生模型对应的 1v/1a 两列。本地去噪配置尚未逐项核实。','We use the 1v/1a columns for the released student. Local denoising settings have not been fully verified.')),
  'SmolVLA':missing('https://arxiv.org/abs/2506.01844',t('原文的仿真基准是 LIBERO 和 Meta-World，未核实到作者的 RoboTwin 逐项成绩。','The paper evaluates LIBERO and Meta-World. No per-task RoboTwin scores from the authors were verified.')),
  'X-VLA':paper('2510.10274v1',32,16,t('逐项采用表 16 的 Easy 和 Hard。重算均值为 70.1% 和 38.2%，原表汇总为 70.0% 和 39.0%。两处各保留原值。','We use the Easy and Hard rows in Table 16. They average 70.1% and 38.2%. The summary row reads 70.0% and 39.0%. Both are preserved as printed.')),
  'Zero-WAM':paper('2608.26103v2',11,2,t('仅 7 个未见任务有标准场景成绩，取三个种子的均值。盖章、移动订书机两项更改了成功判定，只展示两边的成绩。','Only seven held-out tasks have clean results, averaged over three seeds. Stamp Seal and Move Stapler to Pad use modified success criteria, so their gaps are omitted.')),
  'ACT':{type:'baseline',title:t('第三方 · RoboTwin 榜单','Third party · RoboTwin'),link:'https://robotwin-platform.github.io/leaderboard.html',note:t('取 RoboTwin 团队的单任务微调 ACT 基线。原论文没有 RoboTwin 数据。本地 xPolicy 只测了标准场景。','The RoboTwin team reports a single-task fine-tuned ACT baseline. The ACT paper has no RoboTwin data. Our xPolicy run covers clean scenes only.')},
  'CogACT':{type:'baseline',title:t('第三方 · Dexbotic 模型卡','Third party · Dexbotic'),link:'https://huggingface.co/Dexmal/robotwin-db-cogact',note:t('Dexbotic 的 DB-CogACT 模型卡只给出 4 项标准成绩。其余 46 项本地也未测。','Dexbotic’s DB-CogACT card gives four clean scores. We tested the same four tasks in both conditions.')},
  'LingBot-VLA 2.0':{type:'official',title:t('作者模型卡 · v2','Official v2 model card'),link:'https://huggingface.co/robbyant/lingbot-vla-v2-6b-robotwin',note:t('取 6B RoboTwin 模型卡的逐项成绩。本地每项每种场景各测 100 回合，权重修订版尚未完全确认。','The 6B RoboTwin model card lists all 50 tasks. Our run used 100 episodes per condition. The exact local checkpoint revision is unconfirmed.')}
 }
}
function taskComparison(row,i){
 const id=row[0],name=models[i][0]
 const pair=taskReferences[id][referenceModels.indexOf(name)]??[null,null]
 const inferred=inferredTask(name,id)
 const changed=name==='Zero-WAM'&&['stamp_seal','move_stapler_pad'].includes(id)
 const data=['clean','randomized'].map((condition,j)=>{
  const observed=observation(row,i,condition)
  return {observed,ours:observed?rate(observed):null,ref:pair[j],changed:changed&&j===0}
 })
 const combined=data.every(x=>x.observed)?observation(row,i,'overall'):null
 data.push({observed:combined,ours:combined?rate(combined):null,ref:pair.every(x=>x!=null)?(pair[0]+pair[1])/2:null})
 return data.map(d=>({...d,inferred,gap:d.ours==null||d.ref==null||d.changed?null:Math.round((d.ours-d.ref)*100)/100}))
}
function taskComparisonCSV(){
 const refs=taskSources((zh,en)=>en)
 const fields=['task_id','task_zh','model','reference_type','reference_name','source_url',...['clean','randomized','mean'].flatMap(k=>['wins','runs','ours_pct','reference_pct','gap_pp'].map(f=>k+'_'+f)),'comparison_note','observation_status']
 const lines=[fields]
 for(const row of tasks)models.forEach(([name],i)=>{
  const source=refs[name],scores=taskComparison(row,i)
  lines.push([row[0],row[1],name,source.type,source.title,source.link,...scores.flatMap(x=>[...(x.observed??[null,null]),x.ours,x.ref,x.gap]),scores[0].inferred?inferredNote((zh,en)=>en):scores[0].changed?'Changed success criteria. No gap calculated.':source.note,scores[0].inferred?'inferred_from_final_split_totals':row[i+2]?'measured':'untested'])
 })
 const quote=x=>'"'+String(x??'').replaceAll('"','""')+'"'
 return '\uFEFF'+lines.map(r=>r.map(quote).join(',')).join('\r\n')+'\r\n'
}

// Pivot the same table between one model's 50 tasks and one task's 15 models.
const comparisonStyles=`
:host{margin-top:18px}
.top,.filters{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.top{justify-content:space-between}
.top>.csv{font-size:13px;font-weight:600;padding:5px 0;color:var(--brand)}
.filters{margin-top:12px}
select{flex:1 1 185px;width:100%;text-overflow:ellipsis}
input{flex:1 1 120px}
.legend,.source,.summary{font-size:13px;line-height:1.65;margin:10px 0}
.summary{display:block;font-size:12px;color:var(--quiet);margin:10px 0 6px}
a{color:var(--brand);text-underline-offset:3px}
.legend b,.local,tbody button{color:var(--brand)}
.legend b{font-weight:650}
.source{border-left:3px solid var(--line);padding-left:10px}
table{table-layout:fixed;width:100%}
th:first-child,tbody th{min-width:0;width:31%;max-width:none}
td{min-width:0;width:23%;white-space:normal;height:67px;line-height:1.5}
td strong{font-weight:650}
td span{font-weight:480;white-space:nowrap}
td .slash{font-weight:400;color:var(--quiet)}
td small{color:var(--text);font-size:12px;margin-top:2px;font-weight:480}
td .count{color:var(--quiet);font-size:11.5px}
tbody button{text-align:left;line-height:1.4;font-weight:620;overflow-wrap:anywhere;padding:4px 0;max-width:100%}
tbody button:hover{text-decoration:underline}
tbody th small{font:11.3px/1.45 ui-monospace,monospace}
tbody th a{display:inline-block;font-size:11px;font-weight:450;margin-top:4px}
thead button{white-space:normal;overflow-wrap:anywhere;padding:6px 2px}
td.empty{height:auto}
@container(max-width:650px){
 td .slash{display:none}
 td .paper{display:block}
 tbody th{font-size:12px;padding:7px}
 td{padding:7px 1px;font-size:12.5px}
 td .count,td small{font-size:11px}
 thead button{font-size:12px;gap:1px}
 .legend,.source,.summary{font-size:12px}
 .filters{gap:6px}
 select,input{flex:1 1 0;min-width:0}
 input{max-width:40%}
 .choices{flex-grow:1}
 .choices button{flex:1}
}
@container(max-width:420px){
 .top{gap:3px}
 .choices{flex-basis:100%}
 th:first-child,tbody th{width:34%}
 td{width:22%}
 tbody th small{font-size:10px}
 thead button{padding:6px 1px;font-size:11.5px}
 thead th:first-child button{padding-left:6px}
 td strong,td span{font-size:12px}
 td small{font-size:10.5px}
 .filters{margin-top:6px}
 th[aria-sort=none] button span{display:none}
}
@container(max-width:310px){
 td .count,td small{font-size:10px}
 td span,td strong{font-size:11px}
 .filters{display:grid;grid-template-columns:minmax(0,1fr)}
 input{max-width:100%}
}
`
const signedGap=n=>(n>0?'+':n<0?'−':'')+Math.abs(n)
class RoboTwinComparison extends HTMLElement{
 connectedCallback(){
  if(this.shadowRoot)return
  this.replaceChildren()
  const root=this.attachShadow({mode:'open'})
  const en=this.lang==='en',t=(zh,english)=>en?english:zh
  const refs=taskSources(t)
  const labels=t(['标准','随机化','两场景均值'],['Clean','Randomized','Mean'])
  const taskName=r=>en?r[0]:r[1]
  const link=s=>`<a href="${s.link}" target="_blank" rel="noopener noreferrer">${s.title}</a>`
  let byTask=false,model=models.findIndex(m=>m[0]==='FastWAM'),task=tasks.findIndex(r=>r[0]==='put_bottles_dustbin'),key=0,asc=true
  root.innerHTML=`<style>${styles}${comparisonStyles}</style>
   <div class="top">
    <div class="choices" role="group" aria-label="${t('逐项对比方式','Compare by')}">
     <button type="button" data-pivot="model">${t('按模型看 50 项任务','By model · 50 tasks')}</button>
     <button type="button" data-pivot="task">${t('按任务看 15 个模型','By task · 15 models')}</button>
    </div>
    <button class="csv" type="button">${t('下载逐项对比 CSV','Download task comparisons')} ↓</button>
   </div>
   <div class="filters"><select></select><input type="search"></div>
   <div class="source"></div>
   <p class="legend"></p><span class="summary" role="status"></span>
   <div class="scroll" role="region" tabindex="0" aria-label="${t('实测与公开逐项成绩','Measured and published task scores')}">
    <table><thead></thead><tbody></tbody></table>
   </div>`
  const $=s=>root.querySelector(s)
  const select=$('select'),input=$('input'),area=$('.scroll')
  const cell=d=>{
   const pct=n=>n==null?'—':n+'%'
   const extra=d.gap==null?(d.changed?t('判定不同','Criteria differ'):'—'):signedGap(d.gap)+' pp'
   const count=d.observed?d.observed.join('/')+(d.inferred?'*':''):''
   return `<td><strong class="local">${pct(d.ours)}</strong><span class="slash"> / </span><span class="paper">${pct(d.ref)}</span><small>${extra}</small>${count?`<small class="count">${count}</small>`:''}</td>`
  }
  function render(headers=true){
   const filter=input.value.trim().toLowerCase().replace(/[ -]+/g,'_')
   const records=(byTask?models:tasks).map((v,id)=>{
    const i=byTask?id:model,row=tasks[byTask?task:id]
    return {id,i,row,title:byTask?models[i][0]:taskName(row),values:taskComparison(row,i)}
   }).filter(r=>(byTask?r.title:r.row.slice(0,2).join(' ')).toLowerCase().replace(/[ -]+/g,'_').includes(filter))
   records.sort((a,b)=>{
    if(!key)return (asc?1:-1)*(a.id-b.id)
    const x=a.values[key-1].gap,y=b.values[key-1].gap
    if(x==null||y==null)return Number(x==null)-Number(y==null)
    return (asc?1:-1)*(x-y)||a.id-b.id
   })
   if(headers){
    const cols=[byTask?t('模型','Model'):t('任务','Task'),...labels]
    $('thead').innerHTML=`<tr>${cols.map((title,j)=>`<th scope="col" aria-sort="${key===j?(asc?'ascending':'descending'):'none'}"><button data-key="${j}" type="button">${title}<span aria-hidden="true">${key===j?(asc?'↑':'↓'):'↕'}</span></button></th>`).join('')}</tr>`
   }
   $('tbody').innerHTML=records.map(r=>{
    const meta=refs[models[r.i][0]]
    const title=r.title.replaceAll('_','_<wbr>')
    const sub=byTask?`<div>${link(meta)}</div>`:en?'':`<small>${r.row[0].replaceAll('_','_<wbr>')}</small>`
    return `<tr><th scope="row"><button type="button" data-item="${r.id}">${title}</button>${sub}</th>${r.values.map(cell).join('')}</tr>`
   }).join('')||`<tr><td class="empty" colspan="4">${t('没有匹配记录，请清空搜索。','No results. Clear the search to see all rows.')}</td></tr>`
   const total=byTask?models.length:tasks.length
   const both=records.filter(r=>r.values.some(v=>v.ours!=null&&v.ref!=null)).length
   $('.summary').textContent=t(`显示 ${records.length}/${total} 行 · ${both} 行有实测和对照数据 · 点击场景名按差值排序`,`${records.length}/${total} rows · ${both} with paired results · Select a condition to sort by gap`)
   area.scrollTop=0
  }
  function reset(){
   key=0;asc=true;input.value='';area.scrollLeft=0
   root.querySelectorAll('[data-pivot]').forEach(btn=>btn.setAttribute('aria-pressed',(btn.dataset.pivot==='task')===byTask))
   select.setAttribute('aria-label',byTask?t('选择对照任务','Task to compare'):t('选择对照模型','Model to compare'))
   select.innerHTML=(byTask?tasks:models).map((r,i)=>`<option value="${i}">${byTask&&!en?r[1]+' · ':''}${r[0]}</option>`).join('')
   select.value=String(byTask?task:model)
   input.placeholder=byTask?t('搜索模型','Find a model'):t('搜索任务或 ID','Find a task or ID')
   input.setAttribute('aria-label',input.placeholder)
   const ref=refs[models[model][0]]
   $('.source').innerHTML=byTask?`<b>${taskName(tasks[task])}</b>${en?'':' · '+tasks[task][0]}<br>${t('点击模型名查看该模型的全部任务。模型名下的链接标明数据来源。','Select a model to see all its tasks. The link below each model identifies the source.')}`:`<b>${models[model][0]}</b> · ${link(ref)}<br>${ref.note}`
   const name=byTask?t('公开值','Published'):ref.type==='baseline'?t('第三方复现','Third party'):t('作者成绩','Authors')
   $('.legend').innerHTML=`<b>${t('实测','Ours')}</b> / ${name} ${t('。下方依次为差值（百分点）和实测成功次数 / 回合数。横线表示未测、缺少公开值或不适用。','· Gap in percentage points, then wins / trials. A dash marks missing or inapplicable data.')}`
   render()
  }
  select.onchange=()=>{if(byTask)task=Number(select.value);else model=Number(select.value);reset()}
  input.oninput=()=>render(false)
  $('.choices').onclick=e=>{
   const btn=e.target.closest('[data-pivot]')
   if(!btn)return
   byTask=btn.dataset.pivot==='task';reset()
  }
  $('tbody').onclick=e=>{
   const btn=e.target.closest('[data-item]')
   if(!btn)return
   if(byTask)model=Number(btn.dataset.item);else task=Number(btn.dataset.item)
   byTask=!byTask;reset();select.focus({preventScroll:true})
   $('.top').scrollIntoView({block:'nearest'})
  }
  $('thead').onclick=e=>{
   const btn=e.target.closest('[data-key]')
   if(!btn)return
   const next=Number(btn.dataset.key)
   asc=key===next?!asc:true;key=next;render()
   $(`[data-key="${key}"]`).focus({preventScroll:true})
  }
  $('.csv').onclick=()=>{
   const a=document.createElement('a')
   a.download='RoboTwin-50-tasks-vs-published.csv'
   a.href=URL.createObjectURL(new Blob([taskComparisonCSV()],{type:'text/csv;charset=utf-8'}))
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  }
  reset()
 }
}
customElements.define('robotwin-comparison',RoboTwinComparison)

// Static pages share the same counts as the interactive view and CSVs.
export function robotwinStaticResults(english){
 const t=(zh,en)=>english?en:zh
 const rows=comparisonRows(t)
 const headers=t(['任务','合计','标准','随机化'],['Task','Overall','Clean','Randomized'])
 const header=`<thead><tr>${headers.map(value=>`<th scope="col">${value}</th>`).join('')}</tr></thead>`
 const perModel=models.map(([name],index)=>{
  const scope=evaluationScope(rows.find(row=>row.name===name),t)
  const values=tasks.map(row=>{
   const counts=conditions.map(condition=>displayCount(observation(row,index,condition)))
   const marker=inferredTask(name,row[0])?'*':''
   const label=english?row[0]:`${row[1]} · ${row[0]}`
   return `<tr><th scope="row">${label}${marker}</th>${counts.map(value=>`<td>${value}</td>`).join('')}</tr>`
  }).join('')
  const footnote=name==='LingBot-VLA 2.0'?`<p>* ${inferredNote(t)}</p>`:''
  return `<details><summary>${name} · ${scope}</summary><div class="referenceTableScroll"><table>${header}<tbody>${values}</tbody></table></div>${footnote}</details>`
 }).join('')
 return {
  models:`<div class="referenceTableScroll">${measuredSummary(rows,t)}</div>${pilotTable(t)}
   <details><summary>${t('查看公开结果及各模型的推理条件','View published results and model timing conditions')}</summary>
   <div class="referenceTableScroll">${comparisonTable(rows,t,false,false)}${comparisonTable(rows,t,true,false)}</div></details>`,
  tasks:perModel
 }
}
