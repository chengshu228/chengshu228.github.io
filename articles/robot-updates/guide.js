// The diagram compares two releases with the same baseline. It only changes the view.
let releaseView='full'
function releaseIcon(name,size=24){
 const shapes={
  demo_camera:'<rect x="2" y="5" width="14" height="14" rx="3"/><path d="m16 10 6-4v12l-6-4z"/>',
  demo_tracker:'<path d="M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3M8 16q4-3 8 0"/><circle cx="12" cy="9" r="3"/>',
  demo_mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/>',
  demo_speaker:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
  folder:'<path d="M2 7V5q0-2 2-2h5l3 3h8q2 0 2 2v10q0 2-2 2H4q-2 0-2-2zm0 2h20"/>',
  reset:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>'
 }
 return `<svg width="${size}" height="${size}" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">${shapes[name]}</svg>`
}
function releaseDiagram(){
 const full=releaseView==='full',single=releaseView==='single'
 const packages=['demo_camera','demo_tracker','demo_mic','demo_speaker']
 const captions={
  full:[['整套切换','Full release'],['入口指向 v0.2，四个模块一起升级。适合消息格式、公共库或多份配置需要同步变化的情况。','The entry points to v0.2. All four modules move together when message formats, shared libraries or configuration must change in step.']],
  single:[['单模块更新','One module'],['工作空间仍指向 v0.1。只有 demo_tracker 切到 v0.2，另外三个模块继续运行原版。','The workspace stays on v0.1. Only demo_tracker moves to v0.2. The three other modules keep running v0.1.']],
  base:[['回到原版','Restored baseline'],['工作空间和四个模块均为 v0.1。实际回退后，还要重启受影响的服务，用同一段输入复测。','The workspace and all four modules are back on v0.1. On the robot, restart the affected services and repeat the test with the same input.']]
 }
 const [name,desc]=captions[releaseView]
 return `<div class="versionDiagram">
  <div class="vRoot">
   <div>${icon('link',23)}<small>${t('固定入口','Stable path')}</small><b>current</b></div>
   <i aria-hidden="true"></i>
   <div class="${full?'updated':''}">${releaseIcon('folder')}<small>${t('版本目录','Release directory')}</small><b>release_${full?'v0.2':'v0.1'}</b></div>
  </div>
  <div class="vTree">${packages.map(pkg=>{
   const changed=full||(single&&pkg==='demo_tracker')
   return `<div class="vModule ${changed?'updated':''}">${releaseIcon(pkg)}<b>${pkg}</b><span>${changed?'v0.2':'v0.1'}</span></div>`
  }).join('')}</div>
 </div>
 <figcaption><strong>${txt(name)}</strong>${txt(desc)}</figcaption>`
}
document.addEventListener('click',event=>{
 const trigger=event.target.closest('button[data-release-view]')
 if(!trigger)return
 releaseView=trigger.dataset.releaseView
 const board=trigger.closest('.demoBoard')
 board.querySelectorAll('[data-release-view]').forEach(button=>button.setAttribute('aria-pressed',String(button===trigger)))
 board.querySelector('figure').innerHTML=releaseDiagram()
})

function releaseTree(){
 const rows=[
  ['','release_v0.2/',t('一套可交付的版本','One complete release')],
  ['├─ ','install/',t('运行时需要的模块','Runtime modules')],
  ['│  ├─ ','demo_tracker/',t('人脸跟踪模块','Face tracking')],
  ['│  │  ├─ ','bin/',t('可执行程序','Executables')],
  ['│  │  ├─ ','lib/',t('依赖库','Libraries')],
  ['│  │  ├─ ','conf/',t('模块配置','Module configuration')],
  ['│  │  └─ ','script/',t('模块管理脚本','Service scripts')],
  ['│  │     ├─ ','start.sh',t('启动','Start')],
  ['│  │     ├─ ','stop.sh',t('停止','Stop')],
  ['│  │     └─ ','check.sh',t('检查运行状态','Check service health')],
  ['│  ├─ ','demo_camera/',t('相机采集','Camera input')],
  ['│  ├─ ','demo_mic/',t('麦克风采集','Microphone input')],
  ['│  └─ ','demo_speaker/',t('扬声器播放','Speaker output')],
  ['├─ ','tools/',t('部署与诊断工具','Deployment and diagnostics')],
  ['└─ ','start_all.sh',t('按依赖关系统一启动','Start modules in dependency order')]
 ]
 return `<div class="deployTree">${rows.map(([indent,file,note])=>`<div class="${file.endsWith('/')?'folder':''}"><b><small>${indent}</small>${file}</b><span>${note}</span></div>`).join('')}</div>`
}

function renderReleaseGuide(){
 const heading=guideHeading
 const sample=source=>`<pre class="shellSample"><code>${esc(source)}</code></pre>`
 const point=(zh,eng,body)=>`<div><dt>${t(zh,eng)}</dt><dd>${body}</dd></div>`
 const choices=[['full','整套切换','Full release'],['single','单模块更新','One module'],['base','回退','Roll back']]
 return `<div class="guideHead">
  <p>${t('假设访客只停了一次，机器人却问候了两遍。如果跟踪器短暂丢失目标，修复跟踪模块就可能解决问题。如果要改变目标 ID 的含义，负责问候的程序也得一起改。','A visitor stops once, but the robot greets them twice. If the tracker briefly loses the visitor, a tracker fix may be enough. If the meaning of a target ID changes, the program that decides when to greet someone must change too.')}</p>
  <p>${t('在开发机上，先改源码、构建并联调。在机器人上发布时，再根据接口和依赖选择<strong>整套切换</strong>或<strong>单模块更新</strong>。','First edit, build and test the source in a development workspace. When deploying to the robot, use the interfaces and dependencies to choose between a <strong>full release</strong> and a <strong>single-module update</strong>.')}</p>
 </div>
 <p class="waveNote">${t('下文的模块名、脚本名和目录均为示例。想先练习版本切换，可直接跳到第 7 节，无需机器人或 ROS 2。','Module names, scripts and paths are illustrative. To try the release switch without a robot or ROS 2, jump to section 7.')}</p>
 <div class="demoBoard">
  <div class="demoHead"><strong>${icon('layers',19)}${t('版本切换示意','Release comparison')}</strong>
   <div class="demoChoices" role="group" aria-label="${t('切换更新方式','Compare update scopes')}">
    ${choices.map(([id,zh,eng])=>`<button type="button" data-release-view="${id}" aria-pressed="${id===releaseView}">${id==='base'?releaseIcon('reset',15):''}${t(zh,eng)}</button>`).join('')}
   </div>
  </div>
  <figure aria-live="polite" aria-atomic="true">${releaseDiagram()}</figure>
 </div>
 <p class="demoHint">${t('两种更新都从 v0.1 出发。选择上方的方式，比较入口指向和四个模块的版本。图中路径与版本号均为示例。','Both updates start from v0.1. Select a mode to compare the target directory and the four module versions. All paths and versions are illustrative.')}</p>

 ${heading(1,'实现原理 · 一次问候经过哪些模块？','How it works · from camera to greeting')}
 <p>${t('以主动迎宾为例。摄像头采集画面，感知模块估计人体位置、朝向和距离，跟踪器用 ID 关联连续画面里的同一位访客。决策程序订阅 ROS 2 话题，结合停留时间决定是否问候，再交给扬声器、头部或关节执行。','The camera captures frames. Perception estimates position, orientation and distance, and a tracker uses an ID to associate the same visitor across frames. A decision process subscribes to ROS 2 topics, considers dwell time and chooses whether to greet the visitor through speech, a head movement or a gesture.')}</p>
 <div class="layers">
  <div><strong>${t('系统架构','System')}</strong><span>${t('迎宾、互动、指引和表演共用相机、音频与动作模块。','Reception, conversation, guidance and performances share vision, audio and motion modules.')}</span></div>
  <div><strong>${t('逻辑架构','Data flow')}</strong><div class="signals">${[t('图像采集','Camera'),t('检测与跟踪','Tracking'),t('ROS 2 话题','ROS 2 topic'),t('行为决策','Decision'),t('语音或动作','Response')].map(v=>`<b>${v}</b>`).join(icon('next',16))}</div></div>
  <div><strong>${t('部署架构','Deployment')}</strong><div class="systems">
   <span>${t('应用层 · 视觉跟踪、语音处理与行为决策','Applications · Tracking, audio processing and decisions')}</span>
   <span>${t('ROS 2 通信与节点','ROS 2 nodes and communication')}</span>
   <span>${t('操作系统与设备驱动','Operating system and device drivers')}</span>
   <span>${t('相机、麦克风、扬声器、关节','Camera, microphone, speaker and joints')}</span>
  </div></div>
 </div>
 <p>${t('音频也有独立的输入和输出。<code>demo_mic</code> 采集麦克风信号，语音处理可以加入回声消除（AEC）和语音活动检测（VAD）。问候语由 <code>demo_speaker</code> 送到扬声器播放。','Audio has separate input and output paths. <code>demo_mic</code> captures the microphone signal. Processing may include acoustic echo cancellation (AEC) and voice activity detection (VAD). <code>demo_speaker</code> plays the greeting through the speaker.')}</p>
 <p>${t('排查重复问候时，可以回放同一段画面。如果人没走，ID 却变了，先查跟踪器。如果 ID 一直没变，决策程序却发出了两次问候，就该查它的触发条件。','Replay the same clip. If the ID changes while the visitor stays in place, inspect the tracker first. If the ID stays stable but two greetings are issued, inspect the decision logic.')}</p>
 ${heading(2,'操作步骤 · 构建并测试目标包','Steps · build and test the package')}
 <p>${t('开发目录 <code>dev_ws/</code> 和各个发布版本并列存放。源码和 Python 脚本放在开发区，构建后从 <code>install/</code> 加载运行环境。设备的固定入口继续指向已验证的版本，调试中的改动不会直接覆盖它。','Keep <code>dev_ws/</code> alongside the release directories. Edit source files and Python scripts there, then load the built environment from <code>install/</code>. The robot’s stable path still points to a tested release, keeping development changes separate.')}</p>
 ${sample(`/opt/robot-demo/
├── dev_ws/        ← src/ · install/
├── release_v0.1/
├── release_v0.2/
└── current → release_v0.2`)}
 <p>${t('假设跟踪器是名为 <code>demo_tracker</code> 的 ROS 2 包，源码已放在 <code>dev_ws/src/</code>。下面以 ROS 2 Jazzy 和 Bash 为例，先构建它及工作空间内的依赖，再单独运行这个包的测试。','Assume the tracker is a ROS 2 package named <code>demo_tracker</code> under <code>dev_ws/src/</code>. In this ROS 2 Jazzy example, use Bash to build the package and its workspace dependencies, then run the tracker’s own tests.')}</p>
 <p class="cmdLabel">${t('终端一 · 构建与测试','Terminal 1 · Build and test')}</p>
 ${sample(`source /opt/ros/jazzy/setup.bash
cd /opt/robot-demo/dev_ws
colcon build --packages-up-to demo_tracker
colcon test --packages-select demo_tracker
colcon test-result --verbose`)}
 <p class="cmdLabel">${t('终端二 · 加载刚构建的环境','Terminal 2 · Load the new build')}</p>
 ${sample(`source /opt/ros/jazzy/setup.bash
cd /opt/robot-demo/dev_ws
source install/setup.bash
ros2 pkg prefix demo_tracker`)}
 <p>${t('默认分包安装时，输出应为 <code>/opt/robot-demo/dev_ws/install/demo_tracker</code>。如果仍然指向旧版本，先检查终端加载了哪个环境。确认路径后再回放样本，逐帧对照跟踪 ID、时间戳和下游问候次数。','With the default isolated install, expect <code>/opt/robot-demo/dev_ws/install/demo_tracker</code>. If you see an older release, check which environment the shell loaded. Then replay the sample and compare tracking IDs, timestamps and greeting counts frame by frame.')}</p>

 ${heading(3,'从开发目录到设备上的发布包','From a development build to a release')}
 <p>${t('交付时，把程序、依赖库、配置和启停脚本整理到版本目录里。下面展开 <code>demo_tracker</code>，其余模块只列出目录名。这套目录由项目的打包步骤生成，后续发布 v1.0 时也可以沿用。','Package executables, libraries, configuration and scripts in a versioned directory. The example expands <code>demo_tracker</code> and shows only the names of its siblings. A separate packaging step creates this layout, which can be reused for future releases such as v1.0.')}</p>
 ${releaseTree()}
 <p>${t('整机启动时，<code>start_all.sh</code> 可以按依赖关系协调多个模块。单个模块也可以交给 systemd 管理，服务文件的启动项始终引用固定入口。','For a full startup, <code>start_all.sh</code> can coordinate several modules in dependency order. An individual module can also run under systemd, with its service unit pointing to the stable path.')}</p>
 ${sample(`[Service]
ExecStart=/opt/robot-demo/current/install/demo_tracker/script/start.sh`)}
 <p>${t('上面只列出服务文件的启动项。若由 systemd 管理进程，启动脚本可用 <code>exec</code> 在前台运行主程序。统一启动脚本应通过同一个服务管理入口操作，避免重复启动跟踪器。','This fragment shows only the start command. For a service managed by systemd, the script can use <code>exec</code> to run the main process in the foreground. Have the orchestration script use the same service manager so it cannot start a duplicate tracker.')}</p>

 ${heading(4,'方式一 · 切换整套工作空间','Method 1 · Switch the whole workspace')}
 <p>${t('假设新版话题把距离单位从厘米改为米。即使字段类型没变，沿用旧逻辑的接收端也会算错距离。把发布端、接收端和相关配置作为一套版本验证，再一起切换。','Suppose a topic changes its distance unit from centimetres to metres. Even if the field type is unchanged, an older consumer will misread the distance. Test and ship the publisher, consumers and matching configuration together.')}</p>
 <ol>
  <li>${t('<strong>准备新目录。</strong>把新包放入 <code>release_v0.2/</code>，保留原有的 <code>release_v0.1/</code>。记录当前指向、源码提交、配置版本和启动顺序。','<strong>Stage the release.</strong> Prepare <code>release_v0.2/</code> alongside <code>release_v0.1/</code>. Record the current target, source revision, configuration and startup order.')}</li>
  <li>${t('<strong>切换入口。</strong>让机器人安全停机或进入维护状态，先停依赖方，再停数据源。可以用软链接实现固定入口，把 <code>current</code> 从 v0.1 指向已准备好的 v0.2。','<strong>Switch the entry.</strong> Put the robot in a safe maintenance state. Stop consumers before their data sources. With a symbolic link as the stable entry, point <code>current</code> from v0.1 to the staged v0.2 directory.')}</li>
  <li>${t('<strong>重新启动。</strong>先启动数据源，再启动跟踪与决策服务。切换链接只会影响之后的路径解析，已经运行的进程需要重新启动才能加载新程序。','<strong>Restart.</strong> Bring up sources before tracking and decision services. Changing the link affects subsequent path lookups. Restart existing processes to load the new executables.')}</li>
 </ol>
 <p>${t('<strong>如何回退？</strong> 如果下游读到异常距离，停掉受影响的服务，将入口切回 v0.1，恢复配套配置，再按相同顺序启动和复测。','<strong>Rollback.</strong> If a consumer reports an implausible distance, stop affected services, restore the v0.1 target and configuration, then restart and retest in the same order.')}</p>

 ${heading(5,'方式二 · 只更新一个模块','Method 2 · Update one module')}
 <p>${t('如果只改了跟踪器内部的关联算法，话题名称、消息格式、ID 语义、配置和动态库都保持兼容，就可以考虑单独替换 <code>demo_tracker</code>。这要求该模块能够独立打包、停止和恢复。','A change to the tracker’s association algorithm may be suitable for an isolated release if topic names, schemas, ID semantics, configuration and libraries remain compatible. The tracker must support independent packaging, shutdown and recovery.')}</p>
 <p>${t('一种做法是让模块目录本身也成为软链接。同样从 v0.1 开始，保持工作空间入口不变，只调整跟踪器的指向。','One implementation gives the module its own symbolic link. Starting independently from v0.1, leave the workspace entry in place and change only the tracker target.')}</p>
 ${sample(`current → release_v0.1
current/install/demo_tracker
    → /opt/robot-demo/modules/demo_tracker/v0.2`)}
 <ol>
  <li>${t('先保存旧模块的指向和配置，把新模块放入独立目录，核对它依赖的库和模型文件。','Record the old module target and configuration. Stage the new module separately and check its libraries and model files.')}</li>
  <li>${t('确认下游能安全处理短暂缺帧，再停止跟踪服务、切换模块链接并重启。相机和音频服务可以继续运行。','Confirm that consumers can safely handle a short gap in observations. Stop the tracker, switch its link and restart it. Camera and audio services can keep running.')}</li>
  <li>${t('检查跟踪 ID 是否连续，并记录设备当前的模块版本组合。若问题仍在，停掉跟踪器，恢复旧模块链接与配置，重启后复测。','Check ID continuity and record the mix of versions on the device. If the problem persists, stop the tracker, restore its old link and configuration, restart and retest.')}</li>
 </ol>
 <aside><strong>${t('什么时候改用整套更新？','When should you use a full release?')}</strong>${t('如果发布目录只读、需要改动多个包共用的库，或者下游也要改代码才能读懂新消息，就重新打包整套版本。直接覆盖运行目录里的文件会让回退更困难。','Build a complete release if the release directory is immutable, several packages share a library that must change, or consumers need new code to interpret the messages. Overwriting live files makes rollback harder.')}</aside>

 ${heading(6,'发布后，怎样确认改动生效？','How do you verify a release?')}
 <dl class="steps">
  ${point('先查路径和进程','Check paths and processes',t('用下面两条只读命令检查工作空间和模块的实际指向。再用 <code>check.sh</code> 或服务状态核对进程，并对照启动日志中的版本号。','Use these read-only checks to resolve both targets. Then check the process with <code>check.sh</code> or the service manager and compare the version in the startup log.'))}
 </dl>
 ${sample(`readlink -f /opt/robot-demo/current
readlink -f /opt/robot-demo/current/install/demo_tracker`)}
 <dl class="steps">
  ${point('再看消息是否持续更新','Inspect live observations',t('对照同一帧的输入和输出，确认时间戳递增、目标 ID 连续、距离单位正确，下游能收到并解释这些数据。','Match input and output frames. Check advancing timestamps, continuous target IDs and correct distance units, then confirm the consumer interprets the data correctly.'))}
  ${point('最后回放业务场景','Replay the original scenario',t('用同一段“路过、停留、离开”的录像复测。若规则是一次停留只问候一次，就逐段核对是否误触发、是否重复问候，以及访客离开后状态是否复位。','Replay the same walk-by, stop and departure. If the requirement is one greeting per visit, check for false triggers, duplicate greetings and a state reset after departure.'))}
 </dl>
 ${heading(7,'实验结果 · 在临时目录复现回退','Results · rehearse rollback in a temporary directory')}
 <p>${t('我在 ROS 2 Jazzy 下用一个最小的 ament_cmake 示例包走完构建、测试和环境加载。1 项基础测试通过，0 项失败。新终端查询的包路径与工作空间的 <code>install/demo_tracker</code> 一致。这一步验证构建流程，跟踪效果需要用录像另测。','I built a minimal ament_cmake package on ROS 2 Jazzy, ran its test and loaded the workspace. One smoke test passed with no failures. A fresh shell resolved the package to <code>install/demo_tracker</code> in that workspace. Tracking quality requires a separate replay test.')}</p>
 <p>${t('下面的实验只需 Linux 和 Python 3，在空目录中模拟两套版本。每次先建立临时链接，再在同一目录内替换。脚本逐次核对工作空间和跟踪模块的真实路径，结束时自动清理。','The next experiment needs only Linux and Python 3. It models two releases using empty directories. Each switch stages a link and replaces it in the same directory. The script checks both resolved paths at every step and cleans up automatically.')}</p>
 <details><summary>${t('展开可直接运行的回退实验','Show the runnable rollback experiment')}</summary>${sample(`python3 - <<'PY'
from pathlib import Path
from tempfile import TemporaryDirectory

def switch(link, target):
    staged = link.with_name(link.name + ".next")
    staged.symlink_to(target, target_is_directory=True)
    staged.replace(link)

with TemporaryDirectory() as tmp:
    root = Path(tmp)
    current = root / "current"
    tracker = Path("install/demo_tracker")
    for v in ("v0.1", "v0.2"):
        module = root / "modules" / "demo_tracker" / v
        module.mkdir(parents=True)
        pkg = root / ("release_" + v) / tracker
        pkg.parent.mkdir(parents=True)
        switch(pkg, module)

    def check(step, release, version):
        actual = (current.resolve(strict=True).name,
                  (current / tracker).resolve(strict=True).name)
        assert actual == ("release_" + release, version)
        print(step, *actual)

    old = root / "release_v0.1"
    switch(current, old)
    check("baseline", "v0.1", "v0.1")
    switch(current, root / "release_v0.2")
    check("full", "v0.2", "v0.2")
    switch(current, old)
    check("restore", "v0.1", "v0.1")
    for step, v in [("single", "v0.2"), ("rollback", "v0.1")]:
        switch(old / tracker, root / "modules" / "demo_tracker" / v)
        check(step, "v0.1", v)
PY`)}</details>
 <p class="cmdLabel">${t('实测输出 · 操作、工作空间、跟踪模块','Observed output · operation, workspace, tracker')}</p>
 ${sample(`baseline release_v0.1 v0.1
full release_v0.2 v0.2
restore release_v0.1 v0.1
single release_v0.1 v0.2
rollback release_v0.1 v0.1`)}
 <p>${t('5 次检查都通过。最值得对照的是 <code>full</code> 和 <code>single</code> 两行。两次跟踪模块都到了 v0.2，只有整套切换改变了工作空间。最后一行确认两个入口都回到 v0.1。','All five checks passed. Compare <code>full</code> and <code>single</code>. Both moved the tracker to v0.2, but only the full update changed the workspace. The last row confirms both paths returned to v0.1.')}</p>
 <p class="waveNote">${t('实验没有启动机器人服务。链接替换只改变后续路径解析，不能证明进程切换成功或问候逻辑已经修复。','No robot services were started. Link replacement affects later path lookups. It cannot establish that a process restarted or a greeting bug was fixed.')}</p>
 ${heading(8,'常见问题 · 版本正确，行为仍然异常','FAQ · the version looks right, but behavior is wrong')}
 ${guideQuestions([
  [t('链接指向新版，为什么进程还是旧版？','Why does an old process survive a link change?'),t('对照服务实际启动命令、进程启动时间和配置路径。若服务绕过固定入口，先修正启动配置。确认维护条件后再按依赖顺序重启，并核对新进程的构建版本。','Check the effective service command, process start time and configuration path. Correct any path that bypasses the stable entry. During maintenance, restart in dependency order and verify the build reported by the new process.')],
  [t('单模块更新后，下游收到了数据却判断错误？','Why do valid messages produce bad decisions?'),t('对同一帧逐项核对距离单位、坐标系、时间戳和 ID 生命周期。发现语义不兼容时，恢复经过验证的组合，再将相关模块一起测试和发布。','Compare units, coordinate frames, timestamps and ID lifetimes for the same frame. If semantics differ, restore the known-good combination and test and release the affected modules together.')],
  [t('怎样确认重复问候确实修好了？','How do I verify the greeting fix?'),t('对新旧版本回放同一组样本，分别统计路过时误触发、一次停留内重复触发和再次到访时漏触发的次数。保留场景编号和计数，公开材料中移除人脸、原始画面和设备标识。','Replay the same clips on both versions. Count false greetings for passers-by, duplicates within one visit and missed greetings on a return visit. Share case numbers and counts without faces, raw footage or device identifiers.')]
 ])}

 <footer class="guideFooter">
  <a class="more" href="${href(byId.vision)}">${t('延伸阅读 · 迎宾机器人的端侧视觉与行为判断','Related project · On-device perception for a reception robot')}${icon('next',17)}</a>
  <h4>${t('命令与服务配置参考','Command and service references')}</h4>
  <div class="waveRefs">
   <a ${ln} href="https://colcon.readthedocs.io/en/released/reference/package-selection-arguments.html">${t('colcon 包选择参数','colcon package selection')}${icon('arrow',15)}</a>
   <a ${ln} href="https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html">systemd.service ${icon('arrow',15)}</a>
  </div>
 </footer>`
}
