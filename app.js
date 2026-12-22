const $=s=>document.querySelector(s);
const symbols={
 play:'<path d="m7 4 12 8-12 8z" fill="currentColor" stroke="none"/>',
 layers:'<path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"/>',
 chart:'<path d="M4 4v16h16m-12-4v-5m5 5V6m5 10V9"/>',

 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 moon:'<path d="M21 13.4A9 9 0 0 1 10.6 3 9.1 9.1 0 1 0 21 13.4Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
 github:'<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.63 22.4c.58.1.8-.25.8-.55v-2.12c-3.22.7-3.89-1.36-3.89-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.04 1.76 2.7 1.26 3.36.96.11-.75.41-1.26.74-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.18-3.1-.12-.3-.51-1.47.12-3.06 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.64 1.59.24 2.76.12 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.78 1.06.78 2.14v3.14c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .8Z"/>',
 linkedin:'<path fill="currentColor" stroke="none" d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2m1.1 7.7V19h3V9.7zm1.5-4.6a1.73 1.73 0 1 0 .01 3.46 1.73 1.73 0 1 0-.01-3.46M10 9.7V19h3v-4.6c0-2.8 3.1-2.97 3.1-.15V19h3v-5.44c0-4.47-4.36-4.98-6.1-2.69V9.7z" fill-rule="evenodd"/>',
 arrow:'<path d="M5 19 19 5M6 5h13v13"/>',up:'<path d="M12 21V4m-7 7 7-7 7 7"/>',down:'<path d="m6 9 6 6 6-6"/>',
 year:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4"/>',
 sort:'<path d="M4 5h10M4 10h7m-7 5h4m10-10v15m-4-4 4 4 4-4"/>',
 asc:'<path d="M4 5h4M4 10h7m-7 5h10m4 5V5m-4 4 4-4 4 4"/>',
 project:'<path d="m12 2 9 5v10l-9 5-9-5V7L12 2Zm-9 5 9 5 9-5M12 12v10M7.5 4.5l9 5"/>',
 experience:'<path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v8"/>',
 paper:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h6"/>'
};
function icon(name,w=19){return '<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+symbols[name]+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
let en=false,dark=true,filter='all',year='all',reverse=false;
try{en=localStorage.getItem('shu-locale')==='en';dark=localStorage.getItem('shu-technical-theme')!=='light'}catch{}
const t=(a,b)=>en?b:a;
const tr={'几何计算':'Geometry','回放测试':'Replay testing','遥操作':'Teleoperation','概念设计':'Concept design','具身智能':'Embodied AI','强化学习':'RL','计算机视觉':'Vision','人机交互':'HRI','机器人仿真':'Simulation','算法工程师':'Algorithms','机器人':'Robotics','机器学习':'ML','文献综述':'Review','地球物理':'Geophysics','时间序列':'Time series','太阳活动':'Solar activity','神经网络':'Neural networks','水文时间序列':'Hydrology','计算传播':'Communication','地球物理学报':'Geophysics','博士':'PhD','中国科学院大学':'UCAS','统计物理':'Statistical physics','硕士':'Master’s','云南大学':'Yunnan University','学士':'Bachelor’s','青岛理工大学':'QUT','论文全文':'Full paper','论文 DOI':'DOI','成果目录':'Publications','博士论文':'Dissertation','GitHub 简介':'GitHub profile'};
const translated=s=>en?(tr[s]||s):s;
function label(key){return {home:t('首页','Home'),projects:t('项目','Projects'),papers:t('论文','Papers'),articles:t('技术文章','Technical articles'),ssh:t('通过 SSH 远程登录 Ubuntu','Connecting to Ubuntu over SSH'),about:t('关于我','About'),all:t('全部','All'),project:t('项目','Projects'),paper:t('论文','Papers'),experience:t('经历','Milestones')}[key]}
const view=()=>['projects','papers','about','articles','ssh'].includes(location.hash.slice(1))?location.hash.slice(1):'home';
const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const month=m=>en?months[m-1]:m+' 月';
const when=e=>'<time>'+e[1]+' · '+month(e[2])+'</time>';
const links='target="_blank" rel="noopener noreferrer"';
function hero(){
 return `<section class="hero">
   <div class="landscape" role="img" aria-label="${t('银色人形机器人概念渲染图','Concept render of a silver humanoid robot')}"></div>
   <div class="wrap intro">
     <div class="eyebrow" lang="en">ROBOTICS &amp; EMBODIED AI</div>
     <h1>${en?'Shu Cheng <small>程术</small>':'程术 <small>Shu Cheng</small>'}</h1>
     <h2>${t('具身智能算法工程师 <i></i> 地球物理学博士','Robotics Engineer <i></i> PhD in Geophysics')}</h2>
     <p>${t('专注于人形机器人运动控制、视觉感知与强化学习。','I build and evaluate humanoid motion policies and robotic vision systems.')}</p>
     <div class="social">
       <a class="primary" href="#projects">${icon('layers',19)}${t('查看项目','View projects')}</a>
       <a class="github" ${links} href="https://github.com/chengshu228">${icon('github',19)}GitHub</a>
       <a class="network" ${links} aria-label="LinkedIn" title="LinkedIn" href="https://www.linkedin.com/in/shu-cheng-b7a490224/">${icon('linkedin',23)}</a>
       <a class="network rg" ${links} aria-label="ResearchGate" title="ResearchGate" href="https://www.researchgate.net/profile/Shu-Cheng-18">R<sup>G</sup></a>
     </div>
   </div>
 </section>`
}
function art(i){
 return `<div class="art ${i>=9?'research':''}" data-tile="${i}" aria-hidden="true"><div style="--x:${.75+49.25*(i%3)}%;--y:${.75+49.25*Math.floor(i%9/3)}%"></div></div>`
}
const tags=e=>'<div class="tags">'+e[9].map(s=>'<span>'+translated(s)+'</span>').join('')+'</div>';
const meta=(e,date)=>`<div class="meta"><span class="category">${icon(e[3],16)}${label(e[3])}</span>${date?when(e):''}</div>`;
function card(e,grid){
 const isG1=e[0]==='g1';
 return `<article class="card ${e[3]}">
  <div class="visual">${art(e[4])}${isG1?`<button class="play" data-detail="g1" data-play aria-label="${t('播放 G1 仿真对比','Play the G1 simulation')}" title="${t('播放仿真对比','Play the simulation')}">${icon('play',18)}<span>00:23</span></button>`:''}</div>
  <div class="copy">${meta(e,grid)}<h3><button data-detail="${e[0]}" aria-haspopup="dialog">${e[en?6:5]}</button></h3><p>${e[en?8:7]}</p>${tags(e)}</div>
 </article>`
}
function renderList(){
 const page=view(),grid=page==='projects';
 const sub=archive.filter(e=>filter==='all'||e[3]===filter);
 const years=Array.from(new Set(sub.map(e=>''+e[1])));
 if(!years.includes(year))year='all';
 const rows=sub.filter(e=>year==='all'||e[1]==year);
 if(reverse)rows.reverse();
 const sortLabel=reverse?t('切换到最新在前','Show newest first'):t('切换到最早在前','Show oldest first');
 $('.titlebar').innerHTML=(page==='home'?`<h2>${t('时间轴','Timeline')}${en?'':'<span>TIMELINE</span>'}</h2>`:`<strong>${rows.length} ${grid?t('个项目','projects'):t('条研究记录','research entries')}</strong>`)+`<div class="filters">${page==='home'?'<div class="tabs">'+['all','project','paper','experience'].map(k=>'<button data-filter="'+k+'" class="'+(filter===k?'on':'')+'" aria-pressed="'+(filter===k)+'">'+label(k)+'</button>').join('')+'</div>':''}<div class="options"><label class="year">${icon('year',16)}${year==='all'?t('全部年份','All years'):year}${icon('down',15)}<select id="year" aria-label="${t('年份','Year')}">${['all',...years].map(n=>'<option value="'+n+'" '+(n===year?'selected':'')+'>'+(n==='all'?t('全部年份','All years'):n)+'</option>').join('')}</select></label><button class="sort" title="${sortLabel}" aria-label="${sortLabel}">${icon(reverse?'asc':'sort',20)}</button></div></div>`;
 $('.items').innerHTML=rows.map((e,i)=>grid?card(e,true):`<div class="item"><div class="when ${rows[i-1]?.[1]===e[1]?'sameYear':''}"><b>${e[1]}</b><small>${month(e[2])}</small></div><div class="spine"></div>${card(e,false)}</div>`).join('');
}
function about(){
 const areas=[
  ['g1','人形机器人运动控制','Humanoid motion control','从视频重建姿态，做关节重定向和强化学习训练，在两个物理引擎里检查同一策略。','From pose reconstruction and retargeting to reinforcement learning and cross-simulator evaluation.'],
  ['vision','端侧感知与人机交互','On-device vision and interaction','用相机标定、地面投影与连续轨迹判断距离和停留，通过 ROS 2 发布结构化观测。','Calibrated projection and tracking for distance and dwell estimation, with structured ROS 2 output.'],
  ['robotwin','机器人策略评测','Robot policy evaluation','对齐任务集、运行次数与环境条件，分开报告完整评测、局部测试和已有文献结果。','I compare policies on matched tasks and conditions and report partial runs separately.']
 ];
 return hero()+`<section class="wrap about"><h2>${t('关于我','About me')}</h2><p>${t('我在中国科学院大学攻读地球物理学博士期间，用时间序列模型研究太阳黑子、泉流量和地震活动。现在我把对动态系统的研究带到了机器人身上，关注它如何理解周围的变化，并做出稳定、合适的动作。','During my PhD in Geophysics at the University of Chinese Academy of Sciences, I used time series models to study sunspots, spring discharge and earthquakes. My work in robotics now focuses on interpreting change and generating stable movement.')}</p>
 <p>${t('我曾在香港科技大学、香港理工大学和复旦大学工作。','I have worked at the Hong Kong University of Science and Technology, the Hong Kong Polytechnic University and Fudan University.')}</p>
 <h2>${t('技术方向','Engineering focus')}</h2><div class="focusList">${areas.map(([id,zh,eng,detail,desc])=>`<div class="focusRow"><h3>${t(zh,eng)}</h3><p>${t(detail,desc)}</p><button class="textlink" data-detail="${id}">${t('查看案例','Case study')}</button></div>`).join('')}</div>
 <h2>${t('教育经历','Education')}</h2><ul>${archive.filter(e=>['phd','masters','bachelors'].includes(e[0])).map(e=>`<li><time>${e[1]}.0${e[2]}</time>${en?e[6]+' · '+({phd:'University of Chinese Academy of Sciences',masters:'Yunnan University',bachelors:'Qingdao University of Technology'})[e[0]]:e[5]}</li>`).join('')}</ul></section>`
}
function theme(){
 const b=$('#theme');document.documentElement.toggleAttribute('data-dark',dark);b.innerHTML=icon(dark?'sun':'moon',20);b.ariaLabel=dark?t('浅色模式','Light mode'):t('深色模式','Dark mode');
}
function render(){
 const page=view();
 document.documentElement.lang=en?'en':'zh-CN';
 document.title='程术 Shu Cheng · '+label(page);
 document.querySelectorAll('#nav a').forEach(a=>{a.textContent=label(a.dataset.key);if(a.dataset.key===(page==='ssh'?'articles':page))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.querySelector('.brand').ariaLabel=t('程术 首页','Shu Cheng Home');$('#nav').ariaLabel=t('主导航','Main navigation');$('#langname').textContent=t('EN','中');$('#language').ariaLabel=t('English','简体中文');$('#menu').ariaLabel=t('导航菜单','Navigation menu');theme();
 $('#toplink').innerHTML=t('回到顶部','Back to top');
 if(page==='articles'){
  $('main').innerHTML = `<section class="wrap page"><div class="pageHeading"><h1>${label('articles')}</h1></div><h2><a href="#ssh">${label('ssh')} →</a></h2><p>${t('从 Windows、macOS 或 Linux 终端连接 Ubuntu，核对主机身份并排查常见连接问题。','Connect from Windows, macOS or Linux, verify the host identity and troubleshoot common errors.')}</p></section>`;
  return;
 }
 if(page==='ssh'){
  $('main').innerHTML = `<article class="wrap page" style="max-width:52rem;line-height:1.8"><a href="#articles">← ${label('articles')}</a><div class="pageHeading"><h1>${label('ssh')}</h1></div>
  <h2>${t('1. 在 Ubuntu 上确认连接信息','1. Check the Ubuntu host')}</h2>
  <p>${t('确保两台电脑接入可互通的局域网，或先连接可访问目标网段的 VPN。在目标 Ubuntu 电脑上运行以下命令，分别查看登录用户名、有线或无线网卡的 IP 地址，以及默认 SSH 端口的监听状态。','Use a reachable local network or a VPN that routes to the host. On Ubuntu, check the account name, the address of the active Ethernet or Wi-Fi interface, and whether the default SSH port is listening.')}</p>
  <pre><code>whoami
ip -br addr
ss -ltn 'sport = :22'</code></pre>
  <p>${t('检查输出中的 LISTEN 记录。仅绑定回环地址的服务只能接受本机连接。','Look for a LISTEN entry. A service bound only to a loopback address accepts local connections only.')}</p>
  <h2>${t('2. 从另一台电脑连接','2. Connect from the other computer')}</h2>
  <p>${t('打开 Windows PowerShell、macOS 或 Linux 终端。把 USER 和 HOST 分别替换成上一步得到的 Ubuntu 用户名和网卡地址。','Open Windows PowerShell or a macOS or Linux terminal. Replace USER and HOST with the Ubuntu account name and interface address from step 1.')}</p>
  <pre><code>ssh USER@HOST</code></pre>
  <p>${t('首次连接时，若提示确认 ED25519 指纹，在目标 Ubuntu 电脑上运行下面的命令。核对两边的 SHA256 指纹一致后输入 yes。若提示输入密码，使用远端账号密码并回车，输入时屏幕不会显示字符。','If the first connection asks you to verify an ED25519 fingerprint, run the command below on the Ubuntu host. Type yes only after the SHA256 fingerprints match. If prompted for a password, enter the remote account password and press Enter. The terminal hides the characters.')}</p>
  <pre style="white-space:pre-wrap"><code>ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub</code></pre>
  <h2>${t('3. 确认登录并结束会话','3. Verify and end the session')}</h2>
  <p>${t('运行 hostname 和 whoami 核对主机及账号。接下来输入的命令会在 Ubuntu 上执行，输入 exit 即可返回本机。','Run hostname and whoami to confirm the host and account. Subsequent commands run on Ubuntu. Type exit to return to your local terminal.')}</p>
  <h2>${t('常见连接问题','Troubleshooting')}</h2>
  <ul><li><strong>Connection timed out</strong> — ${t('确认目标电脑在线、地址仍有效，检查 VPN 路由与防火墙。','Check that the host is online and its address is current. Check the VPN route and firewall.')}</li>
  <li><strong>Connection refused</strong> — ${t('确认 SSH 服务正在监听；如果使用自定义端口，运行 ssh -p PORT USER@HOST，将 PORT 替换为实际端口。','Check that SSH is listening. For a custom port, use ssh -p PORT USER@HOST with the actual port number.')}</li>
  <li><strong>Permission denied</strong> — ${t('核对远端账号及认证方式。如果服务器要求密钥登录，请使用该账号已授权的密钥。','Check the remote account and authentication method. For key-based login, use a key authorized for that account.')}</li></ul></article>`;
  return;
 }
 if(page==='about'){$('main').innerHTML=about();return}
 const home=page==='home',grid=page==='projects';
 $('main').innerHTML=(home?hero():'')+`<section class="wrap ${home?'tline':'page'}">${home?'':'<div class="pageHeading"><h1>'+label(page)+'</h1><p>'+(grid?t('从机器人运动策略与端侧感知，到地球科学中的机器学习。','Motion control, on-device perception and machine learning for Earth science.'):t('时间序列、统计物理与地球科学方向的论文和预印本。','Papers and preprints on time series, statistical physics and Earth science.'))+'</p></div>'}<div class="titlebar"></div><div class="items ${grid?'grid':''}"></div></section>`;
 renderList()
}
function experiment(){
 return `<section class="experiment"><div class="expTitle"><h3>${icon('chart',19)}${t('稳定收尾次数','Stable finishes')}</h3><span>${t('每组 64 次仿真','64 simulations per group')}</span></div>
 <div class="conditions">${[t('起步扰动','At start'),t('中途扰动','Mid-motion'),t('三倍中途扰动','3× mid-motion')].map((name,i)=>`<button data-test="${i}">${name}</button>`).join('')}</div>
 <div id="chart" aria-live="polite"></div>
 <details><summary>${t('如何判断稳定收尾？','How is a stable finish defined?')}</summary>
 <p>${t('全程未倒，且在最后 0.5 秒内，双脚同时承重的采样占比达到 90%，骨盆平均速率低于 0.15 米/秒，躯干最大倾角小于 15°。动作跟踪误差另外统计。','No fall. During the last 0.5 s, both feet must bear weight for at least 90% of samples, mean pelvis speed must stay below 0.15 m/s and peak torso tilt below 15°. Tracking accuracy is measured separately.')}</p></details>
 </section>`
}
function drawChart(which){
 document.querySelectorAll('[data-test]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.test)===which));
 $('#chart').innerHTML=trials[which].map((row,p)=>`<div class="platform"><strong>${['Isaac Lab','MuJoCo'][p]}</strong>${row.map((v,k)=>`<div class="barRow"><span>${k?t('优化后','Updated'):t('原方案','Baseline')}</span><div class="track"><b style="width:${100*v/64}%"></b></div><output>${v} / 64</output></div>`).join('')}</div>`).join('')+`<p class="testNote">${[t('在不同起始姿态下加入轻微速度扰动。','Small initial velocity variations from each starting pose.'),t('在舞段开始 1 秒后施加一次水平速度和角速度扰动。','One horizontal and angular velocity change, one second into the dance.'),t('保持中途扰动的时刻与方向，将各速度分量的变化放大到三倍。','The same timing and direction as the mid-motion test, with three times the velocity change.')][which]}</p>`;
}
function openDetail(e,playNow=false){
 const dlg=$('#detail'),g1=e[0]==='g1';
 const paragraphs=e[en?11:10].split('|');
 const cover=g1?`<figure><video controls playsinline preload="none" muted poster="assets/whip.jpg" aria-label="${t('Whip 仿真对比录像','Whip simulation comparison')}" src="assets/whip.mp4"></video><figcaption>${t('Whip 舞段仿真回放 · 左侧为 Isaac Lab，右侧为 MuJoCo','Whip simulation replay · Isaac Lab on the left, MuJoCo on the right')}</figcaption></figure>`:`<div class="dialogArt">${art(e[4])}</div>`;
 dlg.className=e[3]+(g1?' report':'');
 dlg.innerHTML=`<div class="dialogTop">${meta(e,true)}<button class="close" aria-label="${t('关闭','Close')}">${icon('close',23)}</button></div>
 <div class="dialogBody"><h2 id="dialogTitle">${e[en?6:5]}</h2>${tags(e)}${cover}
 ${g1?experiment():''}
 ${g1?`<h3>${t('动作过渡与训练','Transition design and training')}</h3>`:''}
 ${paragraphs.map((p,i)=>`${g1&&i===1?'<h3>'+t('跨仿真验证','Cross-simulator tests')+'</h3>':''}<p>${p}</p>`).join('')}
 ${e[12].length?'<div class="dialogLinks">'+e[12].map(([s,url])=>'<a '+links+' href="'+url+'">'+(s.includes('GitHub')?icon('github',16):icon('paper',16))+translated(s)+'</a>').join('')+'</div>':''}
 </div>`;
 if(g1)drawChart(0);
 dlg.showModal();dlg.scrollTop=0;
 if(g1&&playNow)dlg.querySelector('video').play().catch(()=>{});
}
$('#detail').addEventListener('close',()=>{const video=$('#detail video');if(video)video.pause()});
function toggleMenu(yes){$('#nav').classList.toggle('open',yes);$('#menu').setAttribute('aria-expanded',yes);$('#menu').innerHTML=icon(yes?'close':'menu')}
function route(){if($('#detail').open)$('#detail').close();year='all';reverse=false;filter=({projects:'project',papers:'paper'})[view()]||'all';toggleMenu(false);render();window.scrollTo(0,0)}
window.addEventListener('hashchange',route);
$('#toplink').onclick=e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})};
$('#menu').onclick=event=>{event.stopPropagation();toggleMenu(!$('#nav').classList.contains('open'))};
$('#language').onclick=()=>{en=!en;try{localStorage.setItem('shu-locale',en?'en':'zh')}catch{}render()};
$('#theme').onclick=()=>{dark=!dark;try{localStorage.setItem('shu-technical-theme',dark?'dark':'light')}catch{}theme()};
document.addEventListener('click',e=>{
 const target=e.target.closest('button,a');
 if(target?.matches('nav a,.brand')){toggleMenu(false);if(target.hash===location.hash)route()}
 if(target?.dataset.detail)openDetail(archive.find(x=>x[0]===target.dataset.detail),target.hasAttribute('data-play'));
 if(target?.dataset.test!=null)drawChart(Number(target.dataset.test));
 if(!e.target.closest('nav,#menu') && $('#nav').classList.contains('open')) toggleMenu(false);
 if(target?.dataset.filter){filter=target.dataset.filter;year='all';renderList();document.querySelector('.tabs .on').focus({preventScroll:true})}
 if(target?.matches('.sort')){reverse=!reverse;renderList();$('.sort').focus({preventScroll:true})}
 if(target?.matches('.close')||e.target.id==='detail'&&e.target===document.elementFromPoint(e.clientX,e.clientY)&&!inside(e))$('#detail').close()
});
function inside(e){let a=$('#detail').getBoundingClientRect();return e.clientX>=a.left&&e.clientX<=a.right&&e.clientY>=a.top&&e.clientY<=a.bottom}
document.addEventListener('change',e=>{if(e.target.id==='year'){year=e.target.value;renderList();$('#year').focus({preventScroll:true})}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
route();
