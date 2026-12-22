const $=s=>document.querySelector(s);
const symbols={
 chip:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 9h6v6H9z"/>',
 network:'<circle cx="5" cy="12" r="2.5"/><circle cx="13" cy="5" r="2.5"/><circle cx="19" cy="14" r="2.5"/><circle cx="10" cy="19" r="2.5"/><path d="m7 10 4-3m3.5 0 3 5m-1 3-4 3M8 17l-2-3m1.5-2 9 1.5"/>',
 arm:'<circle cx="7" cy="15" r="2.5"/><circle cx="10" cy="5" r="2.5"/><path d="M3 21h9l-2-4.5M5 17l-1 4m2-8 2-7m1 7 2-6m2-2 6 3-1.5 3L11 8m8 2 2 2m-5 2 1 3 3 1m-1-6 3 1v3"/>',
 focus:'<path d="M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><circle cx="12" cy="12" r="4"/>',
 terminal:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6.5 9 3 3-3 3M13 15h4.5"/>',
 atom:'<ellipse cx="12" cy="12" rx="11" ry="4.6" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4.6" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
 play:'<path d="m7 4 12 8-12 8z" fill="currentColor" stroke="none"/>',
 layers:'<path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"/>',
 chart:'<path d="M4 4v16h16m-12-4v-5m5 5V6m5 10V9"/>',

 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 moon:'<path d="M21 13.4A9 9 0 0 1 10.6 3 9.1 9.1 0 1 0 21 13.4Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
 github:'<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.63 22.4c.58.1.8-.25.8-.55v-2.12c-3.22.7-3.89-1.36-3.89-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.04 1.76 2.7 1.26 3.36.96.11-.75.41-1.26.74-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.18-3.1-.12-.3-.51-1.47.12-3.06 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.64 1.59.24 2.76.12 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.78 1.06.78 2.14v3.14c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .8Z"/>',
 next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 article:'<path d="M3 4h18v16H3zM3 9h18m-14 4 2 2-2 2m5 0h4"/>',
 arrow:'<path d="M5 19 19 5M6 5h13v13"/>',up:'<path d="M12 21V4m-7 7 7-7 7 7"/>',down:'<path d="m6 9 6 6 6-6"/>',
 year:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4"/>',
 sort:'<path d="M4 5h10M4 10h7m-7 5h4m10-10v15m-4-4 4 4 4-4"/>',
 asc:'<path d="M4 5h4M4 10h7m-7 5h10m4 5V5m-4 4 4-4 4 4"/>',
 project:'<path d="m12 2 9 5v10l-9 5-9-5V7L12 2Zm-9 5 9 5 9-5M12 12v10M7.5 4.5l9 5"/>',
 experience:'<path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v8"/>',
 paper:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h6"/>'
};
function icon(name,w=19){return '<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+symbols[name]+'</svg>'}
Object.assign(symbols,{
  external:symbols.arrow,
  back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  link:'<path d="m10 14 4-4m-6 1-2 2a4 4 0 0 0 6 6l2-2m2-4 2-2a4 4 0 0 0-6-6l-2 2"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/>',
  work:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6V3h8v3M3 11q9 5 18 0m-9 1v3"/>',
  email:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pin:'<path d="M19.5 10C19.5 16 12 22 12 22S4.5 16 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.4"/>'
});
function sshPage(){return `<article class="wrap page tutorial"><a href="${go('articles')}">← ${label('articles')}</a><div class="pageHeading"><h1>${label('ssh')}</h1></div>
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
  <li><strong>Permission denied</strong> — ${t('核对远端账号及认证方式。如果服务器要求密钥登录，请使用该账号已授权的密钥。','Check the remote account and authentication method. For key-based login, use a key authorized for that account.')}</li></ul></article>`}
const tr={'几何计算':'Geometry','回放测试':'Replay testing','遥操作':'Teleoperation','概念设计':'Concept design','具身智能':'Embodied AI','强化学习':'RL','计算机视觉':'Vision','人机交互':'HRI','机器人仿真':'Simulation','算法工程师':'Algorithms','机器人':'Robotics','机器学习':'ML','文献综述':'Review','地球物理':'Geophysics','时间序列':'Time series','太阳活动':'Solar activity','神经网络':'Neural networks','水文时间序列':'Hydrology','计算传播':'Communication','地球物理学报':'Geophysics','博士':'PhD','中国科学院大学':'UCAS','统计物理':'Statistical physics','硕士':'Master’s','云南大学':'Yunnan University','学士':'Bachelor’s','青岛理工大学':'QUT','论文全文':'Full paper','论文 DOI':'DOI','成果目录':'Publications','博士论文':'Dissertation','GitHub 简介':'GitHub profile'};
