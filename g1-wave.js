// Standalone state diagnostics for the public tutorial. Never executed by the page.
const waveProbe = `import sys, time
from unitree_sdk2py.core.channel import (
    ChannelFactoryInitialize, ChannelSubscriber
)
from unitree_sdk2py.idl.unitree_hg.msg.dds_ import LowState_

domain, interface = sys.argv[1:3]
ChannelFactoryInitialize(int(domain), interface)
reader = ChannelSubscriber("rt/lowstate", LowState_)
reader.Init()
deadline = time.monotonic() + 15
ticks = set()
try:
    while len(ticks) < 5 and time.monotonic() < deadline:
        msg = reader.Read(1)
        if msg is not None and msg.tick not in ticks:
            ticks.add(msg.tick)
            print("tick", msg.tick, "rpy", msg.imu_state.rpy,
                  "q0", msg.motor_state[0].q)
finally:
    reader.Close()
if len(ticks) < 5:
    raise SystemExit("No fresh state: check interface, domain and QoS")`;

const waveRelay = `import sys, time
from cyclonedds.domain import DomainParticipant
from cyclonedds.topic import Topic
from cyclonedds.sub import DataReader
from cyclonedds.pub import DataWriter
from cyclonedds.qos import Qos, Policy
from unitree_sdk2py.idl.unitree_hg.msg.dds_ import LowState_

source, target = map(int, sys.argv[1:3])
if source == target:
    raise SystemExit("Use distinct domains")
src = DomainParticipant(source)
dst = DomainParticipant(target)
name = "rt/lowstate"
reader = DataReader(src, Topic(src, name, LowState_),
                    qos=Qos(Policy.History.KeepLast(1)))
writer = DataWriter(dst, Topic(dst, name, LowState_))
last = None
while True:
    for msg in reader.take(1):
        if isinstance(msg, LowState_) and msg.tick != last:
            writer.write(msg)
            last = msg.tick
            print(last, flush=True)
    time.sleep(0.05)`;

function renderWaveGuide(){
 const code=sample=>`<pre><code>${sample.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}</code></pre>`;
 const fold=(name,content)=>`<details><summary>${name}</summary>${content}</details>`;
 const section=guideHeading;
 const path=(heading,detail)=>`<div><strong>${heading}</strong><span>${detail}</span></div>`;
 const docs=(url,name)=>`<a ${ln} href="${url}">${name}${icon('arrow',14)}</a>`;
 return `<div class="guideHead">
  <p>${t('服务器发出一次任务，宇树 G1 抬起右臂，连续挥手 50 次，最后放下。现场电脑退出后，谁来维持动作？如果网络中断，谁来决定停止？','A server sends one request. A Unitree G1 raises its arm, waves 50 times and lowers it once. What keeps the motion running when the setup laptop disconnects? Who stops it if the link fails?')}</p>
 </div>
 <h3>${t('实现原理 · 服务器发任务，板端控关节','How it works · remote tasks, local control')}</h3>
 <figure class="waveMap">
  ${path(t('GPU 服务器','GPU server'),t('下发任务 · 维持心跳','Tasks and heartbeats'))}
  <div class="wavePath"><span>${t('任务','Task')} <i aria-hidden="true">→</i></span><b>DDS Router × 2</b><span><i aria-hidden="true">←</i> ${t('状态与回执','State and replies')}</span></div>
  ${path(t('G1 板载机','G1 onboard computer'),t('检查姿态 · 本地执行','Checks and execution'))}
 </figure>
 <p>${t('我把任务调度放在服务器，把每一步关节控制留在机器人上。两端通过受限的 SSH 通道连接 DDS Router。服务器可以跨网段，现场电脑只负责首次配置和排障。本例用预设轨迹生成挥手动作，不需要 GPU 推理。','The server schedules the task. The onboard computer controls each step. Two DDS Routers communicate through a restricted SSH channel across subnets. The laptop is only needed for setup and diagnostics. A predefined trajectory drives this wave, so it needs no GPU inference.')}</p>
 <aside><strong>${t('开始之前','Before you begin')}</strong>${t('确认你的 G1 版本、固件和 SDK 支持上肢二次开发。本文提供状态读取与转发示例，并说明自研动作服务的设计。真机部分需要经过验证的本地执行器。现场须有人手持遥控器、熟悉急停并全程监护。','Check that your G1 variant, firmware and SDK support developing arm motions. The examples read and relay state. The motion sections describe a custom service and require a validated local controller. A trained operator must stay with the robot, ready to use the remote emergency stop.')}</aside>

 ${section(1,'操作步骤 · 确认连接方向','Steps · check which host can initiate a connection')}
 <p>${t('把 G1 的开发网口接到路由器的 LAN 口或授权交换机。保留服务器现有的机房网络。先在机器人所在网段用现场电脑登录板载机，和设备资料、主机指纹交叉核对。电脑的地址、路由器的网关、机器人控制器和板载开发机可能是四个不同的地址。','Connect the development Ethernet port to a LAN port or an authorized switch. Keep the server on its existing network. Use a local laptop to identify the onboard computer and verify its SSH host fingerprint. The laptop, gateway, robot controller and onboard computer can have four different addresses.')}</p>
 <p>${t('先把示例中的大写变量设为自己的值。在板载机执行以下检查，确认实际出站网卡、源地址和到服务器的路由。首次登录可参考','Set the uppercase variables to your own values. Run these checks on the onboard computer to identify the outgoing interface, source address and route. For first-time access, see')} <a href="${href(byId.ssh)}">${label('ssh')}</a>${t('。','.')}</p>
 ${guideChecks([
  [t('连接端点','Endpoints'),t('<code>SERVER_IP</code> 是服务器的可达地址。<code>SERVER_USER</code> 用于获准的登录检查，<code>TUNNEL_USER</code> 仅用于受限转发。','Use a reachable server address for <code>SERVER_IP</code>. Use <code>SERVER_USER</code> for an authorized login check and <code>TUNNEL_USER</code> only for restricted forwarding.')],
  [t('接口与域号','Interfaces and domains'),t('在各自机器上填写 <code>ROBOT_IFACE</code> 和 <code>SERVER_IFACE</code>。<code>ROBOT_DOMAIN</code> 对应原生状态源，<code>RELAY_DOMAIN</code> 对应板端中转，<code>APP_DOMAIN</code> 对应服务器订阅者。','Set <code>ROBOT_IFACE</code> and <code>SERVER_IFACE</code> on their respective hosts. Match <code>ROBOT_DOMAIN</code> to the native state source, <code>RELAY_DOMAIN</code> to the onboard relay and <code>APP_DOMAIN</code> to the server subscriber.')],
  [t('验收标准','Pass condition'),t('预先通过可信渠道核验并保存服务器主机指纹。下面最后一条命令应无输出且退出码为 0。它只检查普通账号的 SSH 会话，不能验证 DDS。','Verify and save the host key through a trusted channel first. The final command below should produce no output and exit with code 0. It verifies only a regular SSH session. Check DDS separately.')]
 ])}
 ${code(`ip -br addr
ip route
ip route get "$SERVER_IP"
ping -c 4 "$SERVER_IP"
ssh -o StrictHostKeyChecking=yes "$SERVER_USER@$SERVER_IP" true`)}
 <p>${t('这次调试中，靠近机器人的电脑能访问服务器，服务器却无法主动访问现场网段。我又在板载机上独立验证了到服务器的 SSH 连接，才决定由板载机发起连接。单向 ping 失败可能来自路由、地址转换或防火墙策略。不要据此直接关闭防火墙，或改动用于远程登录的默认路由。','The laptop could reach the server, but the server could not initiate connections to the local subnet. I separately verified SSH from the onboard computer and made that side initiate the link. A failed ping can reflect routing, NAT or filtering. Preserve the firewall and the default route used for remote access.')}</p>

 ${section(2,'只读验证机器人状态','Read state before enabling motion')}
 <p>${t('先在本地机器人网段验证。选取能看到机器人 DDS 流量的有线网卡，核对 SDK 使用的域号。安装前先确认 Python 和 Cyclone DDS 版本兼容。下面的虚拟环境只用于诊断，SDK 已安装时可复用原环境。','Start on the robot LAN. Identify the wired interface and confirm the robot DDS domain. Check Python and Cyclone DDS compatibility first. Use an existing SDK environment or create a separate one for diagnostics.')}</p>
 ${code(`python3 -m venv .venv
. .venv/bin/activate
git clone https://github.com/unitreerobotics/unitree_sdk2_python.git
python -m pip install -e ./unitree_sdk2_python
python -c "from unitree_sdk2py.core.channel import ChannelSubscriber"`)}
 ${fold(t('展开只读示例 · read_state.py','Read-only example · read_state.py'),code(waveProbe))}
 ${code(`python read_state.py "$ROBOT_DOMAIN" "$ROBOT_IFACE"`)}
 <p>${t('脚本订阅宇树的 <code>rt/lowstate</code>，最多等待约 15 秒，打印五个不同的 tick、IMU 姿态和一个关节角。确认 tick 在前进，姿态符合现场实际。静止时角度接近不变很正常。再核对网络中只有预期的状态源，五帧数据本身无法证明设备身份。','The script subscribes to Unitree’s <code>rt/lowstate</code> for about 15 seconds at most. It prints five distinct ticks, IMU orientation and one joint angle. Check that ticks advance and the pose matches the robot. Joint angles may barely change at rest. Verify the intended state source separately, since five samples do not establish identity.')}</p>

 ${section(3,'先打通单向状态回传','Bridge telemetry in one direction first')}
 <p>${t('即便 SSH 可用，跨网段的 DDS 发现仍可能失败。我把通信分成机器人原生域、板端中转域和服务器应用域。板端读取最新状态，每隔约 50 毫秒转发一帧。机器人控制程序继续读取本地原始反馈。','SSH connectivity does not guarantee DDS discovery across subnets. I separated the native robot domain, an onboard relay domain and a server application domain. The relay forwards the latest state about every 50 ms. The controller uses original local feedback.')}</p>
 ${fold(t('展开状态转发示例 · relay.py','Telemetry relay example · relay.py'),`<p>${t('先配置 Cyclone DDS 的接口选择。源域绑定机器人网卡，目标域限定在受控通信网络，两者不能相同。在隔离环境里先用模拟状态测试。','Configure the Cyclone DDS interfaces first. Bind the source domain to the robot interface and restrict the distinct destination domain to a controlled network. Start with simulated state in isolation.')}</p>${code(waveRelay)}${code(`python relay.py "$ROBOT_DOMAIN" "$RELAY_DOMAIN"`)}`)}
 <p>${t('分别为两台机器安装适配 CPU 架构的 DDS Router，核对 <code>ddsrouter -v</code>。本案例使用 3.5.4 和 v5.0 配置格式。按下表填写两端 YAML。板端 WAN 使用 connection-addresses，服务器 WAN 使用 listening-addresses。两端的 local 分别匹配本机中转程序或订阅者使用的域和网卡。','Install DDS Router for each CPU architecture and check <code>ddsrouter -v</code>. This deployment used 3.5.4 with the v5.0 configuration format. Use connection-addresses on the board and listening-addresses on the server. Each local participant must match its relay or subscriber domain and interface.')}</p>
 <table><thead><tr><th>${t('配置项','Setting')}</th><th>${t('板载端','Onboard')}</th><th>${t('服务器端','Server')}</th></tr></thead><tbody>
 <tr><th>local</th><td>${t('中转域','Relay domain')}</td><td>${t('应用域','App domain')}</td></tr>
 <tr><th>wan / TCP</th><td>${t('连接本机隧道入口','Connect to local tunnel')}</td><td>${t('监听本机回环地址','Listen on loopback')}</td></tr>
 <tr><th>${t('状态路由','State route')}</th><td>local → wan</td><td>wan → local</td></tr>
 </tbody></table>
 <p>${t('两端先用 <code>allowlist</code> 仅放行状态话题。若使用 <code>builtin-topics</code>，按本机 SDK 核对类型全名。以下是配置片段，完整文件还需要 participants 和 routes，显式阻断反向状态路由。','Start with a state-only <code>allowlist</code> on both sides. Verify the exact type against the installed SDK for <code>builtin-topics</code>. This fragment still needs participants and routes. Explicitly block state in the opposite direction.')}</p>
 ${code(`version: v5.0
allowlist:
  - name: "rt/lowstate"
builtin-topics:
  - name: "rt/lowstate"
    type: "unitree_hg::msg::dds_::LowState_"`)}
 ${fold(t('启动顺序与隧道示例','Startup order and example tunnel'),`<p>${t('先启动服务器 Router。在允许本地端口转发的环境中，可由板端用专用、仅准访问目标端口的 SSH 身份建立隧道。示例中的回环地址始终指本机。若管理员配置了固定转接服务，按该服务的方式连接。','Start the server router first. Where local forwarding is permitted, use a dedicated SSH identity restricted to the intended destination port. Loopback refers to each host itself. If your administrator provides a fixed relay service, use its connection method instead.')}</p>
 ${code(`# 1 · Server
ddsrouter -c server.yaml

# 2 · Onboard computer
ssh -NT -o ExitOnForwardFailure=yes -o StrictHostKeyChecking=yes \\
  -L "127.0.0.1:\${LOCAL_PORT}:127.0.0.1:\${SERVER_PORT}" \\
  "$TUNNEL_USER@$SERVER_IP"

# 3 · Onboard computer, separate terminal
ddsrouter -c board.yaml

# 4 · Server, separate terminal
python read_state.py "$APP_DOMAIN" "$SERVER_IFACE"`)}
 <p>${t('先通过可信渠道核验并保存主机指纹。把 LOCAL_PORT 对应到板端连接端口，SERVER_PORT 对应到服务器监听端口。生产环境由服务管理器维持链路，断线重连只能恢复待机。','Verify and pin the host key first. LOCAL_PORT matches the onboard connection port and SERVER_PORT the server listener. Supervise the link as a service in production. Reconnecting must only restore standby.')}</p>`)}
 <p>${t('验收时先比对两端一段时间内的 tick，再退出现场电脑的所有转发程序。服务器应继续收到新帧。若只看到 Router 正在运行，按板端原生域、中转域、隧道、服务器应用域的顺序逐段排查。','Compare ticks over the same time window on both sides, then stop all forwarding on the setup laptop. The server should continue receiving fresh samples. If both routers run but no data arrives, check the native domain, relay domain, tunnel and application domain in that order.')}</p>
 ${section(4,'让服务器下发任务，板端决定能否执行','Let the board decide whether a task can run')}
 <p>${t('状态回传稳定后，再用 <code>topic-routes</code> 增加两类自定义消息。请求只从服务器流向板端，回执只从板端返回服务器。两端共享相同的消息定义和兼容的 QoS。机器人原生关节命令话题始终留在本地。','Once telemetry is stable, add two custom message types with <code>topic-routes</code>. Requests flow only to the board and replies only to the server. Use matching schemas and compatible QoS. Native joint commands stay on the robot network.')}</p>
 <p>${t('以下是自研服务的逻辑示意，名称均为示例。它们不是安装宇树 SDK 后就能运行的命令。','The following pseudocode describes a custom service. These illustrative names are not commands installed by the Unitree SDK.')}</p>
 ${code(`server → board   PREVIEW | WAVE(2) | WAVE(50) | KEEP | STOP
board  → server  READY | RUNNING | DONE | ABORTED

request  = task_id + action + sequence + challenge + auth_tag
reply    = task_id + status + progress + challenge + auth_tag`)}
 <ul>
  <li>${t('两端校验消息认证码、角色和新鲜度。板端发短时挑战值，心跳使用递增序号。重复、过期和认证失败的消息不得触发动作。','Authenticate messages in both directions and check role and freshness. Use short-lived challenges from the board and increasing heartbeat counters. Reject duplicates, stale messages and invalid authentication.')}</li>
  <li>${t('只允许预设动作。板端获取独占控制权，检查运控模式、数据时效、起始姿态、关节状态和温度。忙碌或未就绪时拒绝，不排队。','Allow only predefined motions. The board checks exclusive control, locomotion mode, data freshness, starting pose, joint health and temperature. Reject requests while busy or unready without queuing them.')}</li>
  <li>${t('服务器收到本次任务的回执后才续发心跳。板端按本地单调时钟检查续期，超时或姿态异常立即中止任务并尝试交还控制权。重连后需要新任务和新的现场确认。','Renew the heartbeat only on replies for the current job. The board uses a local monotonic clock to detect expiry. On timeout or unsafe posture it aborts and attempts to yield control. A new request and fresh on-site confirmation are required after reconnection.')}</li>
 </ul>
 <p>${t('部署时把隧道、状态转发、两端路由和板端任务接收器分别交给服务管理器。配置启动依赖和日志，开机只进入待机。把专用密钥放在仓库之外，限制为服务账号可读。先核对服务器与板端的任务编号，再看状态是否从运行中变为已完成。','Run the tunnel, relay, routers and onboard receiver as separate supervised services. Set dependencies and logging. Boot into standby only. Keep dedicated keys outside source control and restrict access to the service account. Match job IDs on both sides before trusting a transition from running to done.')}</p>
 <aside><strong>${t('先在预演中断一次心跳','Interrupt a heartbeat during a dry run')}</strong>${t('预演只计算轨迹，不写入电机目标。确认中断续期后回执为中止，恢复链路后没有补做动作。再做一次完整预演，核对任务编号、预计次数和最终状态。','A dry run computes targets without writing to motors. Verify that heartbeat loss aborts the job and reconnection does not restart it. Run a complete preview next and check the job ID, expected count and final state.')}</aside>

 ${section(5,'把 50 次挥手做成一段连续动作','Build one continuous sequence')}
 <p>${t('重复调用整段打招呼动作，每次都会经过收手阶段。我把抬手和收手移到循环外，板端以约 50 Hz 更新上肢目标。右臂抬起后，肩部和手腕按平滑周期摆动。只有实测关节达到预期摆幅并完成往返，计数才加一。最后核对右臂是否回到起始姿态。','Repeating a complete greeting lowered the arm each time. I moved the lift and return outside the loop. The board updates upper-body targets at about 50 Hz. The shoulder and wrist move smoothly while the forearm stays raised. Count a wave only when measured joints reach the expected range and complete a round trip. Finally, check the arm against its starting pose.')}</p>
 <div class="waveSequence">${path(t('抬手一次','Lift once'),'3.5 s')}${path(t('保持抬臂并往返','Keep raised and sweep'),'N × 1.6 s')}${path(t('收手一次','Lower once'),'3.5 s')}</div>
 ${fold(t('展开轨迹设计与执行伪代码','Trajectory design and execution pseudocode'),`<p>${t('用归一化进度 u 表示一次抬臂或收臂。令 u 从 0 增至 1，用五次曲线把起点和终点平滑连接。挥动段的相位 p 每次往返从 0 走到 1。周期两端的偏移和速度都归零，下一次往返直接接上。','For the lift and return, let normalized progress u go from 0 to 1. A quintic curve joins the poses smoothly. During each sweep phase p goes from 0 to 1. The offset and speed both return to zero at each boundary so successive sweeps join smoothly.')}</p>
 ${code(`ease(u)  = 10u³ − 15u⁴ + 6u⁵
sweep(p) = (1 − cos(2πp)) / 2

on each local tick:
    if stop_requested or heartbeat_expired or unsafe:
        abort_and_yield()
        return
    target = sample_validated_trajectory(elapsed, N)
    if preview:
        check_target_only(target)
    else:
        apply_local_arm_target(target)
        check_measured_sweep_and_tracking()
    report_progress()`)}
 <p>${t('公式只给出插值比例。每个关节的目标范围、方向、速度和限幅都要结合具体硬件验证。预演检查计划轨迹，真机用传感器反馈独立计数。','These formulas give interpolation factors only. Validate joint ranges, direction, velocity and limits for the hardware. Preview checks the plan. Hardware counts sweeps independently from sensor feedback.')}</p>`)}
 <p>${t('在仿真中先检查关节限位、速度、身体与手臂的间距及过渡是否平滑。现场确认常规运控稳定站立、手臂自然下垂、活动范围无人、线缆有余量、无其他控制器，再由监护人许可两次短测。核对真实关节反馈和收手姿态后，重新评估温升与现场条件，才考虑长测。','Check joint limits, speed, clearance and transitions in simulation. For hardware, confirm stable standing in the supported normal mode, relaxed arms, clear space, slack cables and no competing controller. With an operator present, authorize a two-wave test. Check measured motion and the resting pose, then reassess temperature and surroundings before any longer run.')}</p>
 <p>${t('若出现温度保护，先停止并查明负载原因。这个案例保留原有保护线，让上臂更靠近身体，减轻肩部负担后重新短测。下一节中的温度只适用于当时的设备和轨迹。','After a thermal stop, investigate the load before proceeding. Here I kept the limit unchanged, brought the upper arm closer to the body and repeated the short test. The temperatures below describe this setup and trajectory only.')}</p>
 <aside class="caution"><strong>${t('远程停止不能替代现场急停','Keep a local emergency stop available')}</strong>${t('本例由服务器后台服务维持心跳。关电脑、退出 SSH 或关闭日志窗口都不会自动停止任务。危险时由现场人员立即按厂商规程接管。受保护中止时不能保证手臂平滑回落。','A server-side background service maintains the heartbeat. Closing a laptop, SSH session or log viewer will not stop it. In an emergency the on-site operator must take over immediately using the manufacturer’s procedure. An abort cannot guarantee a smooth return.')}</aside>

 ${section(6,'实验结果 · 连续挥手与起动延迟','Results · sustained motion and onset time')}
 ${guideChecks([
  [t('连续性长测','Endurance run'),t('只抬臂一次，完成 50 次往返后收手。按轨迹参数计算，计划时长为 3.5 + 50 × 1.6 + 3.5 = 87 秒。这是计划值，未计入待机和准备时间。','One lift, 50 completed sweeps and one return. The planned trajectory lasts 3.5 + 50 × 1.6 + 3.5 = 87 seconds. This calculated duration excludes standby and setup.')],
  [t('温度保护','Thermal protection'),t('首次长测触发 60 °C 保护。调整上臂姿态后，完成长测的那一轮峰值为 53 °C。两轮动作和持续时间不同，不能将差值当作固定降温幅度。','The first attempt stopped at 60 °C. The completed run with the revised arm pose peaked at 53 °C. The runs differed in motion and duration, so the difference is not a controlled cooling estimate.')],
  [t('响应短测','Latency trials'),t('另做三轮短测，每轮挥手两次。每轮只记录一个起动时刻，样本量为 3。','Three separate trials used two waves each. Each trial contributed one onset time, giving three measurements.')]
 ])}
 <h4>${t('如何从关节反馈判定起动','Detecting onset from joint feedback')}</h4>
 <p>${t('服务器收到“已接收”时，手臂可能还没动。我在同一台服务器上用单调时钟记录两个时刻，避免比较两台机器的系统时间。','An acknowledgement may arrive before the arm moves. I measured both events with the same monotonic clock on the server to avoid comparing clocks across hosts.')}</p>
 <ol>
  <li>${t('取发令前约半秒的右肘角度中位数作为基线。首次向 DDS 写入任务前，记录 t₀。','Use the median right elbow angle over roughly half a second before sending. Record t₀ immediately before the first DDS request write.')}</li>
  <li>${t('沿抬手方向，连续三帧的角度变化都超过 0.01 弧度。回看这三帧，把第一帧到达服务器的时刻记为 t₁。','Require three consecutive frames more than 0.01 rad from baseline in the lifting direction. Take t₁ as the server arrival time of the first qualifying frame.')}</li>
  <li>${t('响应时间为 t₁ − t₀。它包含任务传输、板端检查、机械起动、约 20 Hz 采样等待和状态回传，不含发令前的人工确认和预热。','The interval t₁ − t₀ includes delivery, onboard checks, physical onset, sampling at about 20 Hz and the return path. It excludes operator confirmation and warm-up before sending.')}</li>
 </ol>
 <p>${t('初测约 4.11 秒。我把 SDK 初始化和持续站姿检查提前到待机阶段，收到任务时再复核运控模式与最新状态，让控制权平滑接管和抬手同时开始。待机期间不写入动作目标。','The initial measurement was about 4.11 s. I moved SDK initialization and continuous posture checks into standby, rechecked the mode and latest state on each request, and began the smooth handover and lift together. Standby sends no motion targets.')}</p>
 <figure class="waveStats">
  <figcaption>${t('优化后真机复测 · 每轮挥手两次','Hardware retest · two waves per trial')}</figcaption>
  ${[547.4,546.8,575.8].map((ms,i)=>`<div><span>${t('第 '+(i+1)+' 轮','Trial '+(i+1))}</span><i aria-hidden="true"><b style="width:${ms/10}%"></b></i><strong>${ms} ms</strong></div>`).join('')}
  <small>${t('横条全长为 1 秒，三轮均完成并收手。','Full scale is 1 s. All three trials ended with a confirmed return.')}</small>
 </figure>
 <p>${t('三轮平均约 <strong>0.557 秒</strong>，最慢一轮约 0.576 秒。完整抬手轨迹仍为 3.5 秒。单帧采样间隔约 50 毫秒，这三次观测不足以保证所有网络条件下都能在一秒内起动。','Mean onset was <strong>0.557 s</strong> and the slowest observed trial was about 0.576 s. The full lift still took 3.5 s. Samples were roughly 50 ms apart. Three observations cannot guarantee subsecond onset under all network conditions.')}</p>

 ${section(7,'常见问题 · 按症状定位','FAQ · troubleshoot by symptom')}
 ${guideQuestions([
  [t('0.557 秒是抬手完成时间吗？','Does the arm finish lifting in 0.557 seconds?'),t('这是从服务器发令到检测到右肘开始运动的平均时间。三轮为 546.8 至 575.8 毫秒，差值 29 毫秒，小于约 50 毫秒的采样间隔。完整抬臂仍按 3.5 秒规划。','It is the mean time from dispatch to detected elbow onset. The three observations ranged from 546.8 to 575.8 ms. Their 29 ms spread is smaller than one roughly 50 ms sampling period. The planned lift still takes 3.5 s.')],
  [t('退出 SSH 能让机器人停下来吗？','Will disconnecting SSH stop the robot?'),t('操作终端退出后，后台服务可能仍在维持心跳。常规停止要核对停止回执和关节状态。紧急情况由现场人员按设备规程立即接管，不能等待网络响应。','A background service may continue its heartbeat after the operator disconnects. For normal stops, check the reply and joint state. In an emergency the on-site operator must follow the hardware procedure immediately without waiting for a network response.')]
 ])}
 ${fold(t('SSH 正常，但服务器收不到状态','SSH works but no state arrives'),`<p>${t('先用只读脚本在源域和中转域各测一次。若两端 Router 都在运行，检查它们是否真正发现了本地发布者和订阅者。核对接口、类型全名、域号、QoS 和话题方向。禁用组播时，需要按部署配置单播发现对端。','Probe the source and relay domains separately. Even if both routers are running, check discovery of local publishers and subscribers. Verify interfaces, type names, domain IDs, QoS and routing direction. If multicast is disabled, configure explicit unicast discovery peers for the deployment.')}</p>`)}
 ${fold(t('能看见状态，却收不到预演回执','State arrives but preview has no reply'),`<p>${t('确认请求和回执各自的方向、消息类型与认证设置，核对板端是否就绪、回执编号是否属于当前任务。不要用反复发送真机任务来测试连通性。','Verify request and reply direction, message definitions and authentication. Check board readiness and match the reply ID to the request. Use previews for connectivity testing.')}</p>`)}
 ${fold(t('中途停止或动作不完整','Motion stops or a sweep is incomplete'),`<p>${t('先由现场人员确认安全。查看最早出现的故障，区分温升、控制器冲突、反馈过期、倾斜和心跳中断。保留保护阈值，修复原因后从只读检查和预演重新开始。','Have the on-site operator secure the robot first. Find the first fault and distinguish heat, conflicting controllers, stale state, tilt and heartbeat loss. Preserve the limits and restart with read-only checks and preview after fixing the cause.')}</p>`)}
 <p class="waveNote">${t('真机数字来自此前的测试记录。这次离线复核为读取和转发逻辑分别输入 7 帧模拟数据，剔除相邻重复帧后各得到 5 个不同的 tick。同域转发被拒绝。该检查没有连接真机。此前双路由模拟未收到端到端状态帧。上述 YAML 为局部示例，跨机部署需在目标网络逐段验收。','Hardware measurements come from earlier trials. In an offline check, the reader and relay logic each received seven simulated frames and produced five distinct ticks after consecutive duplicates were removed. The relay rejected identical domains. No robot was connected. A previous two-router simulation did not deliver end-to-end samples. The YAML is a fragment. Verify each hop on your own network.')}</p>
 <h3>${t('官方文档','Official references')}</h3>
 <div class="waveRefs">
 ${docs('https://github.com/unitreerobotics/unitree_sdk2_python','Unitree SDK2 Python')}
 ${docs('https://github.com/unitreerobotics/unitree_sdk2','Unitree SDK2 C++')}
 ${docs('https://eprosima-dds-router.readthedocs.io/en/latest/rst/installation/linux.html',t('DDS Router 安装','DDS Router installation'))}
 ${docs('https://eprosima-dds-router.readthedocs.io/en/latest/rst/user_manual/configuration.html',t('DDS Router 配置','DDS Router configuration'))}
 </div>`;
}
