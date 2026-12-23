// The clip is represented only by simplified contours and pooled task weights.
// Each frame contains [weights, shapes] in apple, basket, table, hand order.
// A missing measurement is null. Each shape is [SVG path, optional label x, y].
const source = new URL('./frames.json', import.meta.url)
const heat = new URL('./heat.png', import.meta.url)
const framesReady = fetch(source).then(response => {
  if (!response.ok) throw Error('Frame data unavailable')
  return response.json()
})
const colors = ['#ffc164', '#ff847d', '#99abc2', '#5de1d1']

const styles = `
  :host {display:block; container-type:inline-size; margin:22px 0 30px; text-align:left; letter-spacing:0}
  * {box-sizing:border-box}
  figure {margin:0}
  .viewer {color:#f4f8ff; background:#101f32; border:1px solid #314459; border-radius:16px; padding:16px; font-size:14px; line-height:1.4}
  button,input {font:inherit; color:inherit; cursor:pointer; margin:0; min-height:36px}
  button {background:transparent; border:0; border-radius:7px; padding:6px 11px; font-weight:550}
  button:hover {background:#263a53; color:white}
  button:focus-visible, input:focus-visible {outline:2px solid #b2faef; outline-offset:2px}
  .head,.controls,.presets,.mode {display:flex; align-items:center; gap:10px}
  .head,.controls {justify-content:space-between}
  .mode {gap:2px; padding:3px; background:#091424; border-radius:10px; color:#bbccdf}
  .mode [aria-pressed=true] {background:#253e55; color:white}
  .head small,output {font:500 13px/1.3 ui-monospace,monospace; color:#c1cfe1; white-space:nowrap}
  .main {display:grid; grid-template-columns:minmax(0,1fr) minmax(168px,31%); gap:16px; margin:15px 0 12px; align-items:center}
  .stage {position:relative; border-radius:9px; overflow:hidden; background:#1b2e43; box-shadow:0 0 0 1px #31445a}
  .stage svg {width:100%; height:auto; display:block}
  .stage canvas {position:absolute; inset:0; width:100%; height:100%; image-rendering:pixelated; background:black}
  .stage text {font:bold 16px ui-monospace,monospace; fill:#071529; text-anchor:middle}
  .rows {display:grid; width:100%; gap:4px; align-self:stretch; grid-template-rows:auto repeat(4,1fr)}
  .legend,.row {display:flex; align-items:center; gap:8px}
  .legend {justify-content:space-between; font-size:12px; color:#b9ccdf; padding-bottom:2px}
  .row {border-top:1px solid #2d4056; padding:4px 0}
  .row b {font:700 12px/22px ui-monospace,monospace; min-width:26px; color:#081527; background:var(--color); border-radius:5px; text-align:center}
  .row div {display:flex; flex-direction:column; min-width:0; font-size:14px; font-weight:600}
  .row span {font-size:12px; color:#bacce1; font-weight:400}
  .row strong {margin-left:auto; font:600 20px/1.2 ui-monospace,monospace; color:var(--color)}
  .row.absent {--color:#9aaec3!important}
  .play {display:grid; place-items:center; width:38px; height:38px; flex-shrink:0; padding:0; border-radius:50%; background:#79e4d6; color:#0b2630}
  .play:hover {background:#a5f3ea; color:#0b2630}
  .play svg {width:18px; fill:currentColor}
  input {flex:1; width:0; accent-color:#7ee5d7}
  .presets {gap:6px; margin-top:9px; flex-wrap:wrap}
  .presets button {background:#192e44; font-size:13px; color:#dbe8f5; border:1px solid #354d65}
  .presets button:hover,.presets button[aria-pressed=true] {border-color:#79e4d6; color:#87f0e4}
  figcaption {font-size:13px; line-height:1.65; margin-top:10px; color:var(--quiet,currentColor)}
  @container (max-width:565px) {
    .main {grid-template-columns:1fr; gap:12px; margin:12px 0}
    .rows {grid-template-rows:auto auto; grid-template-columns:1fr 1fr; column-gap:16px}
    .legend {display:none}
    .row {gap:6px; padding-top:7px}
    .row strong {font-size:16px}
    .viewer {padding:12px}
    .presets button {flex:1; padding:6px 3px}
  }
  @container (max-width:355px) {
    .rows {column-gap:11px}
    .viewer {padding:9px}
    .row b {min-width:20px; font-size:11px; line-height:19px}
    .row div,.presets button {font-size:12px}
    .row span {font-size:11px}
    .row strong {font-size:14px}
    .head {gap:5px}
    .head small {font-size:11px}
    button {padding:6px; font-size:13px}
    .controls {gap:7px}
    output {font-size:12px}
  }
  @container (max-width:265px) {
    .rows {grid-template-columns:1fr}
    .head small {display:none}
  }
`

class ObjectReplay extends HTMLElement {
  async connectedCallback() {
    if (this.shadowRoot) return
    const en = this.lang === 'en'
    const t = (zh, english) => en ? english : zh
    // Keep the text table in the document until both resources are ready.
    const atlas = new Image()
    atlas.src = heat
    let frames
    try {
      [frames] = await Promise.all([framesReady, atlas.decode()])
    } catch { return }
    if (!this.isConnected || this.shadowRoot) return
    const root = this.attachShadow({mode:'open'})
    const names = t(['苹果','篮子','桌面','手'], ['Apple','Basket','Table','Hand'])
    const roles = t(['移动物体','目标物体','背景物体','移动物体'], ['Moving','Target','Background','Moving'])
    const marker = i => `<g data-shape="${i}">
      <path fill="${colors[i]}" fill-opacity=".82" stroke="${colors[i]}" stroke-width="2"/>
      <g><rect x="-17" y="-13" width="34" height="26" rx="6" fill="${colors[i]}" stroke="#172736" stroke-width="1.5"/>
      <text y="5.5">0${i}</text></g></g>`
    const last = frames.length - 1
    const frameName = i => t(`第 ${i} 帧`, `Frame ${i}`)
    root.innerHTML = `<style>${styles}</style>
    <figure><div class="viewer">
      <div class="head"><div class="mode" role="group" aria-label="${t('显示方式','View')}">
        <button type="button" aria-pressed="true">${t('分割轮廓','Masks')}</button>
        <button type="button" aria-pressed="false">${t('任务热图','Heat map')}</button>
      </div><small>24 FPS</small></div>
      <div class="main">
        <div class="stage" role="img">
          <svg viewBox="0 0 480 270" aria-hidden="true">
            <defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" stroke="#465c71" fill="none" opacity=".65"/></pattern></defs>
            <rect width="480" height="270" fill="url(#grid)"/>
            ${[2,1,0,3].map(marker).join('')}
          </svg>
          <canvas width="80" height="45" hidden></canvas>
        </div>
        <div class="rows">
          <div class="legend"><span>${t('物体与角色','Object / role')}</span><span>${t('权重','Weight')}</span></div>
          ${names.map((name,i) => `<div class="row" style="--color:${colors[i]}"><b>0${i}</b><div>${name}<span></span></div><strong></strong></div>`).join('')}
        </div>
      </div>
      <div class="controls">
        <button class="play" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg></button>
        <input type="range" min="0" max="${last}" value="40" step="1" aria-label="${t('选择视频帧','Select video frame')}">
        <output aria-live="off"></output>
      </div>
      <div class="presets">${[0,60,last].map(i => `<button type="button" value="${i}">${frameName(i)}</button>`).join('')}</div>
    </div>
    <figcaption>${t('回放由 121 帧分割结果重绘，数字为当前帧各物体的任务权重。热图中每格取原热图 2 × 2 格的平均值，越亮权重越高。','Replay of 121 frames redrawn from segmentation results, with per-object task weights. In the heat map each cell averages a 2 × 2 block of the exported map. Brighter cells have higher weights.')}</figcaption></figure>`

    const find = selector => root.querySelector(selector)
    const play = find('.play'), range = find('input'), output = find('output')
    const canvas = find('canvas'), context = canvas.getContext('2d')
    const modes = root.querySelectorAll('.mode button'), steps = root.querySelectorAll('.presets button')
    const rows = root.querySelectorAll('.row')
    const shapes = names.map((_,i) => find(`[data-shape="${i}"]`))
    const draw = index => {
      const [weights, contours] = frames[index]
      range.value = index
      range.setAttribute('aria-valuetext', frameName(index))
      output.textContent = `${String(index).padStart(3,'0')} / ${last}`
      steps.forEach(step => step.setAttribute('aria-pressed', +step.value === index))
      find('.stage').setAttribute('aria-label', frameName(index) + ' · ' + (canvas.hidden ? modes[0] : modes[1]).textContent)
      if (!canvas.hidden) {
        // An 11 × 11 atlas packs all 121 pooled maps without any video pixels.
        context.drawImage(atlas, (index % 11)*80, Math.floor(index/11)*45, 80,45, 0,0,80,45)
      }
      rows.forEach((row,i) => {
        const present = weights[i] !== null
        row.classList.toggle('absent', !present)
        row.querySelector('span').textContent = present ? roles[i] : t('无记录','Absent')
        row.querySelector('strong').textContent = weights[i] ?? 0
        const [path,x,y] = contours[i] || ['']
        const shape = shapes[i], tag = shape.lastElementChild
        shape.firstElementChild.setAttribute('d', path)
        tag.setAttribute('visibility', x == null ? 'hidden' : 'visible')
        if (x != null) tag.setAttribute('transform', `translate(${x} ${y})`)
      })
    }
    const pause = () => {
      cancelAnimationFrame(this.raf)
      this.raf = 0
      play.setAttribute('aria-label',t('播放','Play'))
      play.querySelector('path').setAttribute('d','M6 3L21 12 6 21Z')
    }
    play.onclick = () => {
      if (this.raf) return pause()
      const first = +range.value === last ? 0 : +range.value
      const start = performance.now()
      play.setAttribute('aria-label',t('暂停','Pause'))
      play.querySelector('path').setAttribute('d','M5 3H10V21H5ZM14 3H19V21H14Z')
      const tick = now => {
        const index = Math.min(last, first + Math.floor(Math.max(0,now-start)*24/1000))
        if (index !== +range.value) draw(index)
        if (index === last) pause()
        else this.raf = requestAnimationFrame(tick)
      }
      this.raf = requestAnimationFrame(tick)
    }
    range.oninput = () => { pause(); draw(+range.value) }
    steps.forEach(step => step.onclick = () => { pause(); draw(+step.value) })
    modes.forEach((button,i) => button.onclick = () => {
      modes.forEach(mode => mode.setAttribute('aria-pressed', mode === button))
      canvas.hidden = !i
      draw(+range.value)
    })
    this.pause = pause
    pause()
    draw(+range.value)
  }
  disconnectedCallback() { this.pause?.() }
}
customElements.define('object-replay', ObjectReplay)
