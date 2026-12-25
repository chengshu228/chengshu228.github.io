const portfolio = {
 "experience": [
  {
   "id": "zhonglu",
   "from": "2026-09",
   "to": "present",
   "kind": [
    "任职",
    "Employment"
   ],
   "title": [
    "上海中露科技集团有限公司",
    "Shanghai Zhonglu Technology Group"
   ],
   "sub": [
    "算法工程师 · 具身智能与机器人视觉",
    "Algorithm Engineer · Embodied AI and robot vision"
   ],
   "location": [
    "上海市杨浦区",
    "Yangpu District, Shanghai"
   ],
   "desc": [
    "我为酒店迎宾机器人开发并部署了 ROS 2 视觉模块，用于估计访客年龄、识别儿童、分析面部表情和着装。机器人结合距离、朝向和停留时间，判断访客是否在等候服务。我还在 Isaac Lab 中训练迎宾舞蹈的控制策略，在 MuJoCo 中测试宇树 G1 转身换步时的平衡。\n\n在查房机器人项目中，我负责物品检测与归位判断，以及垃圾识别与定位。例如，我根据花洒手柄与支架卡口的相对位置和角度判断花洒是否放好。为筛选单臂拾取策略，我独立搭建了覆盖 50 项操作任务的 RoboTwin 2.0 评测环境，在各自支持的任务上试测了 19 个 VLA/WAM 候选模型，记录成功率和 GPU 需求。随后，我在 MuJoCo 中对比了 π0.5 和 GR00T 控制机械臂抓取、移动和投放垃圾的表现。",
    "For our hotel reception robot, I developed and deployed ROS 2 vision modules to estimate visitors’ ages, detect children and recognize facial expressions and clothing. The robot uses distance, body orientation and dwell time to tell who is waiting for assistance. I also trained a dance policy in Isaac Lab and tested the Unitree G1’s balance during turns and step changes in MuJoCo.\n\nFor our room inspection robot, I work on detecting items, checking their placement and locating litter. One check uses the angle and position of a shower head’s handle to tell whether it sits correctly in its holder. To select a single-arm pickup policy, I built a RoboTwin 2.0 benchmark covering 50 manipulation tasks and tested 19 candidate VLA/WAM models on the tasks each supported, recording success rates and GPU requirements. In MuJoCo, I compared how π0.5 and GR00T controlled the arm as it grasped, moved and released litter."
   ],
   "body": [
    [
     "为筛选单臂垃圾拾取策略，我独立搭建了覆盖 50 项操作任务的 RoboTwin 2.0 评测环境，部署并试测了 19 个 VLA/WAM 候选模型。12 个模型在相同条件下完成了全部任务。我用这组数据比较成功率，单列其他模型的测试范围，并结合 GPU 需求提出选型和算力配置建议。",
     "To shortlist policies for single-arm litter pickup, I built a RoboTwin 2.0 benchmark with 50 manipulation tasks and tested 19 candidate VLA/WAM models. I compared success rates for the 12 that completed every task under identical conditions and reported the coverage of the others separately. I used the results and GPU requirements to recommend policies and hardware."
    ],
    [
     "在 MuJoCo 中搭建单臂垃圾拾取与投放场景，接入控制器和 π0.5、GR00T 两种策略。对照两路相机画面与物体运动，逐步核对抓取、移动和释放，交付可复用的仿真代码、场景配置和操作文档。",
     "I built a single-arm litter pickup and disposal scene in MuJoCo and integrated a controller, π0.5 and GR00T. I compared two camera views with object motion during grasping, transport and release, then delivered reusable code, scene settings and instructions."
    ],
    [
     "负责迎宾机器人的相机内外参标定，开发年龄估计、儿童识别、人物属性、面部表情、着装及动物识别模块。参与远距离多人观察功能开发，结合姿态、朝向、距离和停留时间区分路过与等候的访客，并设计轮椅、儿童车和行李的检测方案。",
     "I calibrated camera intrinsics and extrinsics for reception robots and developed modules for age estimation, child detection, and recognition of personal attributes, facial expressions, clothing and animals. I helped build a system that monitors groups at a distance and uses pose, orientation, distance and dwell time to distinguish passersby from waiting guests. I also designed detection methods for wheelchairs, strollers and luggage."
    ],
    [
     "维护虚拟大厅和真实摄像头测试环境，保存相机标定前后的画面对照，整理典型误判样本用于版本复测。建立三方数据一致性核验流程，逐项比对同一次观测在视觉测试台、ROS 2 消息和下游接收端的结果，区分视觉识别误差与接口传递问题。",
     "I maintain a virtual lobby and a physical camera test setup. I record calibration comparisons and representative errors for regression testing. I also established a field-by-field check of the same observation at the vision test bench, in the ROS 2 message and at the receiving service to distinguish perception errors from interface faults."
    ],
    [
     "制定客房巡检中计算机视觉（CV）与视觉语言模型（VLM）的协同及降级方案，明确任务分工与异常情况下的备用流程。编写数据集采集平台标准，完成高仿生机器人面部表情识别技术预研及实验方案设计。",
     "I designed how computer vision (CV) and vision-language models (VLMs) share inspection tasks, including fallback behavior when a method fails. I wrote standards for the data collection platform, assessed facial expression recognition methods for lifelike robots and designed the experiments."
    ],
    [
     "为酒店迎宾表演开发人形机器人舞蹈动作，重点优化起舞、转身换步和收势时的重心转移。在 MuJoCo 仿真中，已用同一套策略控制宇树 G1 的 29 个关节，从站立起步，连续完成六段舞步后回到站姿，全程 41.2 秒。",
     "I study how a humanoid shifts its weight as it starts dancing, turns, changes steps and returns to standing. In MuJoCo simulation, a single policy controlled all 29 joints of a Unitree G1 through six dance segments, starting and ending in a standing pose over 41.2 seconds."
    ],
    [
     "研究如何从客房图像中识别并定位垃圾，将视觉观测和清理指令用于机械臂动作生成。已搭建拾取与投放仿真场景，正在研究如何把视觉识别与拾取动作衔接起来。",
     "I study how to locate litter in guest-room images and turn visual observations and cleanup instructions into arm motions. I have built the pickup and disposal simulation and am working on connecting perception to the grasping action."
    ],
    [
     "开发客房物品识别与目标检测算法，结合物品位置与几何关系判断是否归位。例如，根据花洒手柄轴线与支架卡口的相对位置判断花洒是否放好。已将判定逻辑封装为 ROS 2 服务，使用 31 个支架样本的人工标注数据完成离线回放验证。",
     "I develop object detection and recognition algorithms that use spatial relationships to check whether room items are in place. For example, I used the geometry of a shower handle and its holder to check whether the handle was seated. I packaged the check as a ROS 2 service and tested it offline on 31 annotated holder samples."
    ]
   ],
   "tags": [
    "VLA / WAM",
    "RoboTwin",
    "MuJoCo",
    "π0.5",
    "GR00T",
    "OpenCV",
    "ROS 2",
    "VLM",
    "Unitree G1"
   ],
   "metrics": [
    [
     "19",
     "VLA/WAM 候选模型",
     "VLA/WAM candidates"
    ],
    [
     "50",
     "评测任务",
     "Tasks in the benchmark"
    ],
    [
     "2",
     "接入的拾取策略",
     "Pickup policies integrated"
    ]
   ],
   "links": [],
   "group": "experience",
   "image": 9,
   "area": "misc",
   "workSections": [
    {
     "title": [
      "核心工作与成果",
      "Key contributions"
     ],
     "topics": [
      [
       "具身智能模型评测与选型",
       "Evaluating and selecting manipulation models"
      ],
      [
       "单臂垃圾拾取仿真与策略验证",
       "Single-arm litter pickup simulation and policy testing"
      ],
      [
       "迎宾视觉与多人行为判断",
       "Perception and visitor behavior in hotel lobbies"
      ],
      [
       "视觉测试与 ROS 2 系统联调",
       "Vision testing and ROS 2 integration"
      ],
      [
       "多模态感知与方案设计",
       "Multimodal perception and system design"
      ]
     ]
    },
    {
     "title": [
      "在研任务",
      "Current projects"
     ],
     "topics": [
      [
       "迎宾机器人的舞蹈控制",
       "Dance motion control for reception robots"
      ],
      [
       "查房机器人的垃圾定位与单臂拾取",
       "Litter localization and single-arm pickup"
      ],
      [
       "客房物品识别与检测",
       "Recognizing and locating guest-room items"
      ]
     ]
    }
   ],
   "skills": [
    [
     "VLA/WAM",
     "VLA/WAM"
    ],
    [
     "π0.5",
     "π0.5"
    ],
    [
     "GR00T",
     "GR00T"
    ],
    [
     "机器人视觉感知",
     "Robot visual perception"
    ],
    [
     "运动控制",
     "Motion control"
    ],
    [
     "机械臂",
     "Robotic arms"
    ],
    [
     "物理仿真",
     "Physics simulation"
    ],
    [
     "系统与部署",
     "Systems & deployment"
    ]
   ],
   "outcome": [
    [
     "我为迎宾机器人开发访客属性识别和等候意图判断算法，并在仿真中测试舞步切换时的平衡。在查房机器人项目中，我负责物品检测、归位判断和垃圾定位。为筛选单臂拾取策略，我搭建了覆盖 50 项操作任务的 RoboTwin 2.0 评测环境，实测 19 个 VLA/WAM 候选模型，并在 MuJoCo 中对比 π0.5 和 GR00T 的垃圾拾取与投放表现。"
    ],
    [
     "I developed visitor attribute and intent recognition for a reception robot and tested its dance transitions in simulation. My room inspection work covers item detection, placement checks and litter localization. To select a single-arm pickup policy, I built a RoboTwin 2.0 benchmark covering 50 manipulation tasks, evaluated 19 candidate VLA/WAM models on the tasks each supported and compared π0.5 and GR00T in MuJoCo."
    ]
   ]
  },
  {
   "id": "hyele",
   "from": "2025-12",
   "to": "2026-08",
   "kind": [
    "外部顾问（兼职）",
    "Part-time external consultant"
   ],
   "title": [
    "HYELE Limited",
    "HYELE Limited"
   ],
   "sub": [
    "数据科学家 · 工业故障诊断与异常检测",
    "Data Scientist · Industrial fault diagnosis and anomaly detection"
   ],
   "location": [
    "香港沙田区",
    "Sha Tin District, Hong Kong"
   ],
   "desc": [
    "我在 HYELE 负责工业故障诊断与异常检测算法研究，分析供水管网运行数据，并参与工业智能监测技术方案评审。",
    "At HYELE, I developed methods for industrial fault diagnosis and anomaly detection using water network operating data. I also reviewed proposed monitoring systems."
   ],
   "body": [
    [
     "分析供水管网运行记录，提取反映异常状态的信号特征，比较不同故障类型在这些特征上的差异。",
     "I extracted features from water network records and compared how those features varied across fault types."
    ],
    [
     "比较不同机器学习方法识别异常和区分故障类型的表现，分别评估模型能否发现异常、能否判断异常属于哪类故障。",
     "I compared machine learning methods on two tasks, detecting abnormal operating conditions and identifying the type of fault behind each anomaly."
    ],
    [
     "根据对比结果优化工业异常数据分类算法，并在方案评审中就故障特征的选择和识别方法提出建议。",
     "I used the comparison to refine the anomaly classifier. During technical reviews, I recommended which signal features and classification methods to use for fault identification."
    ]
   ],
   "tags": [
    "Fault diagnosis",
    "Anomaly detection",
    "Feature extraction",
    "Machine learning"
   ],
   "metrics": [],
   "links": [],
   "group": "experience",
   "image": 9,
   "area": "misc",
   "workSections": [
    {
     "title": [
      "项目职责与技术方法",
      "Responsibilities and methods"
     ],
     "topics": [
      [
       "运行数据与故障特征",
       "Fault signatures in operating data"
      ],
      [
       "异常检测与故障分类",
       "Detecting and classifying anomalies"
      ]
     ]
    },
    {
     "title": [
      "算法改进与方案评审",
      "Algorithm improvements and design review"
     ],
     "topics": [
      [
       "分类算法优化",
       "Refining the classifier"
      ]
     ]
    }
   ],
   "skills": [
    [
     "信号特征提取",
     "Signal feature extraction"
    ],
    [
     "异常检测",
     "Anomaly detection"
    ],
    [
     "故障分类",
     "Fault classification"
    ]
   ],
   "outcome": [
    [
     "从供水管网数据中提取故障特征，比较不同模型识别异常和区分故障类型的表现，据此",
     "改进故障分类算法",
     "。"
    ],
    [
     "I extracted features from water network data and compared how well models detected anomalies and identified fault types. I used the results to ",
     "refine the fault classifier",
     "."
    ]
   ]
  },
  {
   "id": "hkust",
   "from": "2024-09",
   "to": "2025-12",
   "kind": [
    "任职",
    "Employment"
   ],
   "title": [
    "香港科技大学",
    "The Hong Kong University of Science and Technology"
   ],
   "sub": [
    "博士后 · 多模态感知与智能诊断",
    "Postdoc · Multimodal sensing and intelligent diagnostics"
   ],
   "location": [
    "香港西贡区",
    "Sai Kung District, Hong Kong"
   ],
   "desc": [
    "我在香港创新及科技基金（ITF）资助的智能管网项目中担任子课题负责人，主导高层住宅供水管网的泄漏检测与定位研究。我与政府部门、企业和高校共同设计实验，比较压力、振动和流量信号的不同组合，权衡检测效果与传感器部署成本。针对真实泄漏样本稀缺的问题，我用水力仿真数据预训练 1D-CNN，再用少量现场标注数据微调。",
    "I led the leak detection and localization subproject for Smart Pipes for Sustainable Buildings, funded by Hong Kong’s Innovation and Technology Fund (ITF). Working with government, industry and university partners, I compared pressure, vibration and flow sensor combinations to weigh detection performance against installation costs in high-rise housing. Because labeled examples of real leaks were scarce, I pretrained a 1D-CNN on hydraulic simulations and fine-tuned it on a small set of field measurements."
   ],
   "body": [
    [
     "把合作方对泄漏检测、定位和传感器部署成本的需求转化为对比实验，制定技术路线，组织不同传感器组合、网络架构与训练策略的验证。",
     "I translated partners’ requirements for detection, localization and sensor cost into experiments comparing sensor combinations, network architectures and training strategies."
    ],
    [
     "针对真实泄漏样本稀缺的问题，用水力仿真数据预训练一维卷积神经网络（1D-CNN），再用少量现场标注数据微调。模型在高层住宅现场实验中的泄漏检测 F1 达到 0.94。",
     "Because labelled leaks were scarce, I pretrained a one-dimensional convolutional network (1D-CNN) on hydraulic simulations and fine-tuned it on a small set of labelled field measurements. The detector achieved an F1 score of 0.94 in a high-rise residential building."
    ],
    [
     "构建多模态卷积神经网络，比较压力、振动和流量信号单独使用与融合后的表现，并探索用水力学约束指导泄漏定位与泄漏量估计。",
     "I built a multimodal convolutional network to compare pressure, vibration and flow signals separately and in combination. I also investigated how hydraulic constraints could guide leak localization and estimation of leak size."
    ],
    [
     "在关阀实验中，仅用压力信号的分类准确率为 97.53%，F1 为 0.9851。加入流量信号后，F1 升至 0.9924。我结合检测效果与部署成本，评估是否需要加装流量传感器。",
     "With the valve closed, pressure alone yielded 97.53% classification accuracy and an F1 score of 0.9851. Adding flow measurements raised F1 to 0.9924. I considered both detection performance and deployment costs when assessing whether to add a flow sensor."
    ],
    [
     "在覆盖 4 层、12 户的住宅管网仿真中，使用多任务模型同时预测泄漏楼层、住户和具体位置。无噪声条件下，三项全部正确的比例为 95.33%，并进一步测试了不同噪声水平下的稳定性。",
     "I trained a multitask model to predict the floor, household and leak point in a simulated four-storey building with 12 households. All three predictions were correct in 95.33% of noise-free cases. I also tested sensitivity to noise."
    ],
    [
     "撰写技术报告及多篇第一作者英文论文，在新加坡和巴西的 IAHR 国际会议上报告研究成果。我是住宅楼供水管网泄漏检测系统及方法的共同发明人，该成果已获中国发明专利授权。",
     "I wrote technical reports and several first-author manuscripts and presented the research at IAHR meetings in Singapore and Brazil. I am a co-inventor on a granted Chinese patent for a system and method for detecting leaks in residential water networks."
    ]
   ],
   "tags": [
    "Sim-to-Real",
    "1D-CNN",
    "LSTM",
    "Transformer",
    "Sensor fusion",
    "Multi-task learning",
    "Physics-informed learning"
   ],
   "metrics": [
    [
     "0.94",
     "高层住宅现场检测 F1",
     "Field detection F1"
    ],
    [
     "0.9851",
     "关阀实验仅用压力的 F1",
     "Pressure-only F1, valve closed"
    ],
    [
     "95.33%",
     "无噪声仿真联合定位准确率",
     "Joint localization accuracy, noise-free simulation"
    ]
   ],
   "links": [],
   "group": "experience",
   "image": 9,
   "area": "misc",
   "workSections": [
    {
     "title": [
      "项目职责与技术方法",
      "Responsibilities and methods"
     ],
     "topics": [
      [
       "跨机构实验设计",
       "Experimental design across partners"
      ],
      [
       "从水力仿真到现场检测",
       "Transferring a detector from simulation to the field"
      ],
      [
       "多传感器融合与物理约束",
       "Sensor fusion and physical constraints"
      ]
     ]
    },
    {
     "title": [
      "实验结果与研究产出",
      "Experimental results and research outputs"
     ],
     "topics": [
      [
       "增加流量传感器的收益",
       "Value of adding a flow sensor"
      ],
      [
       "楼层、住户与泄漏点联合定位",
       "Locating the floor, household and leak point"
      ],
      [
       "论文、授权专利与国际交流",
       "Papers, granted patent and conference presentations"
      ]
     ]
    }
   ],
   "skills": [
    [
     "1D-CNN",
     "1D-CNN"
    ],
    [
     "LSTM",
     "LSTM"
    ],
    [
     "Transformer",
     "Transformer"
    ],
    [
     "多传感器融合",
     "Sensor fusion"
    ],
    [
     "迁移学习",
     "Transfer learning"
    ],
    [
     "多任务学习",
     "Multitask learning"
    ]
   ],
   "outcome": [
    [
     "作为香港 ITF 智能管网项目的",
     "子课题负责人",
     "，我主导高层住宅供水管网的泄漏检测与定位研究。为解决真实泄漏样本不足的问题，我用水力仿真数据预训练 1D-CNN，再用少量现场标注数据微调。模型在高层住宅现场测试中的泄漏检测 ",
     "F1 达到 0.94",
     "。"
    ],
    [
     "I ",
     "led a subproject",
     " on detecting and locating leaks in high-rise residential buildings as part of Hong Kong’s ITF-funded Smart Pipes project. Because labeled examples were scarce, I pretrained a 1D-CNN on hydraulic simulations and fine-tuned it on a small set of labeled field measurements. In field testing, the model achieved ",
     "an F1 score of 0.94",
     " for leak detection."
    ]
   ]
  },
  {
   "id": "sustech",
   "from": "2024-04",
   "to": "2024-08",
   "kind": [
    "研究合作（兼职）",
    "Part-time research collaboration"
   ],
   "title": [
    "南方科技大学",
    "Southern University of Science and Technology"
   ],
   "sub": [
    "研究参与人 · 自然语言处理与大语言模型",
    "Research Collaborator · Natural language processing and large language models"
   ],
   "location": [
    "深圳市南山区",
    "Nanshan District, Shenzhen"
   ],
   "desc": [
    "这项研究关注企业如何在招聘信息中描述岗位涉及的环境与社会责任。我参与清洗原始招聘文本，并根据研究团队的分类标准设计提示词，引导大语言模型为抽取的职位描述生成初始标签。标签经人工复核后，我用这些样本微调 FinBERT，将招聘文本批量分为环境、社会和非 ESG 三类。",
    "The study examined how employers describe environmental and social responsibilities in job postings. I helped clean the source text and designed prompts that guided a large language model in applying the study’s criteria to a sample of job descriptions. After human review of the proposed labels, I fine-tuned FinBERT on those examples to classify passages in batches as environmental, social or non-ESG."
   ],
   "body": [
    [
     "参与清洗约 3 TB 的原始招聘文本，将非结构化职位描述整理为后续标注与分类使用的语料。",
     "I helped clean approximately 3 TB of raw recruitment text and prepared job descriptions for annotation and classification."
    ],
    [
     "设计提示词，引导大语言模型按研究所需的类别标注文本，再结合人工复核构建训练样本。",
     "I designed prompts for a large language model to assign the study labels and used human review to turn those annotations into training examples."
    ],
    [
     "使用复核后的样本微调金融领域预训练模型 FinBERT，实现环境、社会和非 ESG 三类文本的自动识别，形成从语料清洗、辅助标注到模型分类的完整流程。",
     "I fine-tuned the financial language model FinBERT on the reviewed examples to classify postings as environmental, social or non-ESG. The resulting workflow connected corpus preparation and assisted labelling to automated classification."
    ]
   ],
   "tags": [
    "NLP",
    "LLM annotation",
    "FinBERT",
    "Text classification"
   ],
   "metrics": [
    [
     "≈3 TB",
     "原始招聘文本规模",
     "Raw job posting corpus"
    ],
    [
     "3",
     "文本类别",
     "Text classes"
    ]
   ],
   "links": [],
   "group": "experience",
   "image": 9,
   "area": "misc",
   "workSections": [
    {
     "title": [
      "项目职责与技术方法",
      "Responsibilities and methods"
     ],
     "topics": [
      [
       "大规模语料清洗",
       "Preparing the corpus"
      ],
      [
       "大语言模型标注与人工复核",
       "LLM-assisted annotation and human review"
      ]
     ]
    },
    {
     "title": [
      "模型与数据成果",
      "Model and dataset"
     ],
     "topics": [
      [
       "FinBERT 三分类",
       "Three-way classification with FinBERT"
      ]
     ]
    }
   ],
   "skills": [
    [
     "大规模语料清洗",
     "Large-scale corpus cleaning"
    ],
    [
     "提示词设计（Prompt Engineering）",
     "Prompt Engineering"
    ],
    [
     "大模型辅助标注",
     "LLM-assisted labeling"
    ],
    [
     "人工复核",
     "Human review"
    ],
    [
     "FinBERT 微调",
     "FinBERT fine-tuning"
    ],
    [
     "文本分类",
     "Text classification"
    ]
   ],
   "outcome": [
    [
     "为识别职位描述中的环境与社会议题，我参与清洗了",
     "约 3 TB 的原始招聘文本",
     "。我将研究团队的分类标准写入提示词，让大语言模型为抽取的样本生成初始标签。标签经人工复核后，我用这些样本微调 FinBERT，将招聘文本批量分为环境、社会和非 ESG 三类。"
    ],
    [
     "To identify environmental and social themes in job descriptions, I helped clean ",
     "about 3 TB of raw job postings",
     ". I turned the study’s classification criteria into prompts so a large language model could suggest labels for a sample of the text. I then fine-tuned FinBERT on the human-reviewed examples to classify passages in batches as environmental, social or non-ESG."
    ]
   ]
  },
  {
   "id": "polyu",
   "from": "2023-05",
   "to": "2024-03",
   "kind": [
    "任职",
    "Employment"
   ],
   "title": [
    "香港理工大学",
    "The Hong Kong Polytechnic University"
   ],
   "sub": [
    "助理研究员 · 自然语言处理与金融时间序列",
    "Research Associate · NLP and financial time series"
   ],
   "location": [
    "香港油尖旺区",
    "Yau Tsim Mong District, Hong Kong"
   ],
   "desc": [
    "作为项目核心参与人，我用主题模型提取不同时期房地产新闻的报道重点。我将各主题的关注度与同期市场数据按时间对齐，训练并评估 LSTM 多因子预测模型。我逐段对照新闻主题和股价走势，分析报道重点发生转移时股价如何波动。",
    "As a core member of the research team, I used topic modeling to track shifts in real estate news coverage. I aligned the prominence of each topic with market data from the same period, then trained and evaluated a multifactor LSTM forecasting model. I compared the two time series to identify periods when shifts in coverage coincided with stock price fluctuations."
   ],
   "body": [
    [
     "对房地产市场新闻进行主题建模，从非结构化报道中提取语义特征，用这些特征描述新闻关注点如何随时间变化。",
     "I used topic modelling to extract semantic features from real estate reporting and track shifts in the subjects covered over time."
    ],
    [
     "将新闻主题特征与结构化金融数据按时间对应，构建长短期记忆网络（LSTM）多因子预测模型，让模型同时利用文本信息和市场数据。",
     "I aligned topic features with structured market data over time and built a multifactor long short-term memory (LSTM) model using both sources."
    ],
    [
     "完成多因子模型的训练与预测性能评估。将新闻主题的变化表示为时间序列后，可以对照同期股价走势，分析特定议题的关注度与市场波动之间的关系。",
     "I trained the forecasting model and evaluated its predictions. The time-indexed topic features let us examine how changes in news coverage coincided with stock price movements."
    ]
   ],
   "tags": [
    "NLP",
    "Topic modeling",
    "Time series",
    "LSTM"
   ],
   "metrics": [],
   "links": [],
   "group": "experience",
   "image": 9,
   "area": "misc",
   "workSections": [
    {
     "title": [
      "项目职责与技术方法",
      "Responsibilities and methods"
     ],
     "topics": [
      [
       "提取随时间变化的新闻主题",
       "Tracking themes in news coverage"
      ],
      [
       "文本与金融时序联合建模",
       "Combining text with financial time series"
      ]
     ]
    },
    {
     "title": [
      "研究成果",
      "Research outputs"
     ],
     "topics": [
      [
       "预测模型与性能评估",
       "Model training and evaluation"
      ]
     ]
    }
   ],
   "skills": [
    [
     "房地产新闻",
     "Real estate news"
    ],
    [
     "主题建模",
     "Topic modeling"
    ],
    [
     "语义特征提取",
     "Semantic features"
    ],
    [
     "时序对齐",
     "Temporal alignment"
    ],
    [
     "时间序列分析",
     "Time series analysis"
    ],
    [
     "LSTM",
     "LSTM"
    ],
    [
     "多因子建模",
     "Multifactor modeling"
    ],
    [
     "股价波动分析",
     "Stock price analysis"
    ]
   ],
   "outcome": [
    [
     "作为项目核心参与人，我用主题模型提取不同时期房地产新闻的报道重点。我将各主题的关注度与同期市场数据按时间对齐，",
     "训练并评估 LSTM 多因子预测模型",
     "。我逐段对照新闻主题和股价走势，分析报道重点发生转移时股价如何波动。"
    ],
    [
     "As a core member of the research team, I used topic modeling to track shifts in real estate news coverage. I aligned the prominence of each topic with market data from the same period, then ",
     "trained and evaluated a multifactor LSTM forecasting model",
     ". I compared the two time series to identify periods when shifts in coverage coincided with stock price fluctuations."
    ]
   ]
  },
  {
   "id": "fudan",
   "from": "2022-03",
   "to": "2023-04",
   "kind": [
    "任职",
    "Employment"
   ],
   "title": [
    "复旦大学",
    "Fudan University"
   ],
   "sub": [
    "博士后 · 计算机视觉、医学影像分析与质谱建模",
    "Postdoc · Computer vision, medical imaging and mass spectral modeling"
   ],
   "location": [
    "上海市杨浦区",
    "Yangpu District, Shanghai"
   ],
   "desc": [
    "在国家级医学影像研究项目中，我开发了全视野病理切片分析系统，按图像块分析同一张切片不同区域的中性粒细胞密度。我用迁移学习训练模型，按密度将 5 万余个图像块分为三级，图像块分类准确率达到 96%。我还将质谱峰序列与分子的 SMILES 字符串配对，用 Seq2Seq 和 Transformer 从质谱生成候选分子结构。",
    "For a national medical imaging project, I built a whole-slide image analysis system that analyzed individual patches to capture local differences in neutrophil density. Using transfer learning, I trained a model to assign over 50,000 image patches to three density grades, achieving 96% patch-level accuracy. In a separate study, I paired mass spectra with SMILES strings and used Seq2Seq and Transformer models to generate candidate molecular structures from spectra."
   ],
   "body": [
    [
     "负责全视野病理切片的预处理与视觉特征提取。以图像块为分析单元，保留同一张切片不同区域的中性粒细胞密度差异。",
     "I preprocessed whole-slide images and extracted visual features from individual patches. Working at patch level preserved local variation in neutrophil density across a slide."
    ],
    [
     "采用迁移学习训练图像分类模型，根据中性粒细胞密度将每个图像块划分为三个等级之一，并负责模型性能评估。",
     "I used transfer learning to train an image classifier that assigned each patch to one of three neutrophil density grades. I was also responsible for evaluating its predictions."
    ],
    [
     "完成 5 万余个病理图像块的自动分级，三级分类准确率达到 96%。评估以图像块为单位，未评估整张切片或患者层面的诊断准确率。",
     "The system graded more than 50,000 pathology image patches and achieved 96% accuracy on the three-class task. This metric applies to individual patches and does not establish diagnostic accuracy for whole slides or patients."
    ],
    [
     "我将谱峰序列与对应分子的 SMILES 字符串配对，用 Seq2Seq 和 Transformer 生成候选分子结构，并公开了两套模型的数据预处理、训练和推理代码。",
     "I paired peak sequences with SMILES strings and used Seq2Seq and Transformer models to generate candidate molecular structures. I released preprocessing, training and inference code for both models."
    ]
   ],
   "tags": [
    "WSI",
    "Computer vision",
    "Transfer learning",
    "Image classification"
   ],
   "metrics": [
    [
     "50,000+",
     "病理图像块",
     "Pathology image patches"
    ],
    [
     "3",
     "中性粒细胞密度等级",
     "Neutrophil density grades"
    ],
    [
     "96%",
     "图像块分类准确率",
     "Patch classification accuracy"
    ]
   ],
   "links": [],
   "group": "experience",
   "image": 9,
   "area": "misc",
   "workSections": [
    {
     "title": [
      "项目职责与技术方法",
      "Responsibilities and methods"
     ],
     "topics": [
      [
       "切片预处理与特征提取",
       "Slide preparation and feature extraction"
      ],
      [
       "迁移学习与自动分级",
       "Transfer learning for automated grading"
      ]
     ]
    },
    {
     "title": [
      "实验结果",
      "Experimental results"
     ],
     "topics": [
      [
       "图像块三级分类",
       "Three-class patch grading"
      ]
     ]
    },
    {
     "title": [
      "从质谱推断分子结构",
      "From mass spectra to molecular structures"
     ],
     "topics": [
      [
       "质谱序列建模 · 2022.07",
       "Mass spectral sequence modeling · Jul 2022"
      ]
     ]
    }
   ],
   "skills": [
    [
     "全视野切片",
     "Whole-slide imaging"
    ],
    [
     "视觉特征提取",
     "Visual feature extraction"
    ],
    [
     "迁移学习",
     "Transfer learning"
    ],
    [
     "图像分类",
     "Image classification"
    ],
    [
     "质谱建模",
     "Mass spectral modeling"
    ],
    [
     "Seq2Seq",
     "Seq2Seq"
    ],
    [
     "Transformer",
     "Transformer"
    ],
    [
     "SMILES",
     "SMILES"
    ]
   ],
   "outcome": [
    [
     "在国家级医学影像研究项目中，我开发了全视野病理切片分析系统，按图像块分析同一张切片不同区域的中性粒细胞密度。我用迁移学习训练模型，按密度将 ",
     "5 万余个图像块",
     "分为三级，",
     "图像块分类准确率达到 96%",
     "。我还将质谱峰序列与分子的 SMILES 字符串配对，用 Seq2Seq 和 Transformer 从质谱生成候选分子结构。"
    ],
    [
     "For a national medical imaging project, I built a whole-slide image analysis system that analyzed individual patches to capture local differences in neutrophil density. Using transfer learning, I trained a model to assign ",
     "over 50,000 image patches",
     " to three density grades, achieving ",
     "96% patch-level accuracy",
     ". In a separate study, I paired mass spectra with SMILES strings and used Seq2Seq and Transformer models to generate candidate molecular structures from spectra."
    ]
   ]
  },
  {
   "id": "teaching",
   "from": "2022-04",
   "to": "2022-08",
   "kind": [
    "兼职",
    "Part-time"
   ],
   "title": [
    "中国科学院大学、复旦大学",
    "University of Chinese Academy of Sciences & Fudan University"
   ],
   "sub": [
    "兼职讲师 · Python 与机器学习",
    "Part-time Lecturer · Python and machine learning"
   ],
   "location": [
    "上海市杨浦区",
    "Yangpu District, Shanghai"
   ],
   "desc": [
    "在复旦大学做博士后期间，我为中国科学院大学和复旦大学的 80 余名硕博研究生在线讲授 Python、数据分析与机器学习。我设计了课程和配套编程案例，把算法原理拆解为具体的编程步骤。学生从整理和分析原始数据入手，逐步用 Python 编写并运行机器学习算法。",
    "During my postdoctoral fellowship at Fudan University, I taught Python, data analysis and machine learning online to more than 80 master’s and doctoral students across Fudan and the University of Chinese Academy of Sciences. I designed the curriculum and wrote exercises that broke each algorithm down into programming steps. Students started with raw data, prepared and analyzed it, then implemented and ran the algorithms in Python."
   ],
   "body": [
    [
     "设计课程体系，把 Python 编程、数据分析和机器学习串联起来。讲解算法时，将原理与处理数据所需的编程步骤逐一对应。",
     "I designed a curriculum that connected Python programming with data analysis and machine learning. I paired explanations of each algorithm with the programming steps used to process the data."
    ],
    [
     "为课程开发 Python 实践案例，让学生通过编写和运行代码，把课堂上的算法原理应用到数据分析中。",
     "I developed Python exercises in which students wrote and ran code to apply the algorithms to data analysis tasks."
    ],
    [
     "在两所高校累计为 80 余名硕博研究生授课，完成课程体系设计与配套编程案例开发，覆盖从数据处理到机器学习方法实现的实践环节。",
     "I taught more than 80 graduate students across the two universities. The course materials included practical examples spanning data preparation and the implementation of machine learning methods."
    ]
   ],
   "tags": [
    "Python",
    "Data analysis",
    "Machine learning",
    "Curriculum design"
   ],
   "metrics": [
    [
     "80+",
     "硕博研究生",
     "Graduate students taught"
    ],
    [
     "2",
     "授课高校",
     "Universities"
    ]
   ],
   "links": [],
   "group": "experience",
   "image": 9,
   "area": "misc",
   "workSections": [
    {
     "title": [
      "教学职责与方法",
      "Teaching responsibilities and methods"
     ],
     "topics": [
      [
       "从编程基础到算法原理",
       "From programming to algorithms"
      ],
      [
       "编程实践案例",
       "Hands-on programming examples"
      ]
     ]
    },
    {
     "title": [
      "教学成果",
      "Teaching outcomes"
     ],
     "topics": [
      [
       "课程覆盖与教学材料",
       "Reach and materials"
      ]
     ]
    }
   ],
   "skills": [
    [
     "Python",
     "Python"
    ],
    [
     "数据处理",
     "Data preparation"
    ],
    [
     "数据分析",
     "Data analysis"
    ],
    [
     "机器学习",
     "Machine learning"
    ],
    [
     "算法实现",
     "Algorithm implementation"
    ],
    [
     "课程设计",
     "Curriculum design"
    ],
    [
     "编程案例开发",
     "Coding exercises"
    ],
    [
     "研究生教学",
     "Graduate teaching"
    ]
   ],
   "outcome": [
    [
     "在复旦大学做博士后期间，我为中国科学院大学和复旦大学的 ",
     "80 余名硕博研究生",
     "在线讲授 Python、数据分析与机器学习。我设计了课程和配套编程案例，把算法原理拆解为具体的编程步骤。学生从整理和分析原始数据入手，逐步用 Python 编写并运行机器学习算法。"
    ],
    [
     "During my postdoctoral fellowship at Fudan University, I taught Python, data analysis and machine learning online to ",
     "more than 80 master’s and doctoral students",
     " across Fudan and the University of Chinese Academy of Sciences. I designed the curriculum and wrote exercises that broke each algorithm down into programming steps. Students started with raw data, prepared and analyzed it, then implemented and ran the algorithms in Python."
    ]
   ]
  },
  {
   "id": "phd",
   "from": "2018-09",
   "to": "2022-01",
   "kind": [
    "教育",
    "Education"
   ],
   "title": [
    "中国科学院大学",
    "University of Chinese Academy of Sciences"
   ],
   "sub": [
    "博士 · 自然科学（固体地球物理学）",
    "PhD · Natural Sciences (Solid Earth Geophysics)"
   ],
   "location": [
    "北京市石景山区",
    "Shijingshan District, Beijing"
   ],
   "desc": [
    "在石耀霖院士指导下，我比较了不同长度的观测记录对太阳黑子活动、泉流量和地震预测结果的影响。以龙子祠泉为例，我分析了 32 年的降水和流量记录，发现仅用前一个月的流量就能较好地预测次月流量。我以第一作者发表了多篇论文，并于 2023 年公开了博士论文的 LaTeX 源码。",
    "With my doctoral advisor Yaolin Shi, I studied how the length of the observation record affected forecasts of sunspot activity, spring discharge and earthquakes. Using 32 years of rainfall and discharge records from Longzici Spring, I found that the previous month’s discharge alone was a good predictor of the next month’s flow. I published several first-author papers and released the LaTeX source for my dissertation in 2023."
   ],
   "body": [
    [
     "在计算地球动力学重点实验室，我师从中国科学院院士石耀霖，研究机器学习与深度学习、复杂系统建模、时空数据分析和多尺度时间序列预测。",
     "At the Key Laboratory of Computational Geodynamics, I worked with Prof. **Yaolin Shi**, a member of the Chinese Academy of Sciences. My research covered machine learning and deep learning, complex systems modeling, spatiotemporal data analysis and multiscale time-series forecasting."
    ],
    [
     "《基于机器学习的时间序列分析：以太阳黑子、泉流量和地震预报为例》研究了不同预测任务需要多长的观测历史。我比较了卷积神经网络（CNN）、长短期记忆网络（LSTM）和支持向量回归在不同时间窗口下的表现，研究长期时间序列预测、多源数据融合与非线性建模。",
     "My dissertation, “Time series analysis based on machine learning: The cases of sunspot, spring discharge and earthquake prediction”, examined how much observation history each task required. I compared convolutional neural networks (CNNs), long short-term memory networks (LSTMs) and support vector regression across time windows, focusing on long-range forecasting, multi-source data fusion and nonlinear modeling."
    ],
    [
     "我参与了国家自然科学基金联合项目《基于数值模拟的确定性—概率性地震危险性分析》（U2039207）和《地震大数据与数值预测探索》（U1839207），开展数据集构建、震级分类和智能风险识别研究。",
     "I contributed to two joint projects funded by the National Natural Science Foundation of China. One combined deterministic and probabilistic seismic hazard analysis through numerical simulation (U2039207). The other explored seismic big data and numerical prediction (U1839207). I built datasets and studied earthquake magnitude classification and machine learning for risk identification."
    ],
    [
     "我用自然语言处理方法研究中文公众评论，用 LDA 提取讨论主题，用 SnowNLP 比较不同类别评论的情感分布。2022 年 7 月，我公开了研究代码。",
     "I used LDA to identify topics in Chinese public comments and SnowNLP to compare sentiment across categories. I released the analysis code in July 2022."
    ],
    [
     "我以第一作者在 Acta Geophysica、《中国科学院大学学报》等期刊发表论文，并参与多项人工智能与地球科学交叉研究。2023 年，我公开了博士论文的 LaTeX 源码。",
     "I published first-author papers in Acta Geophysica and the Journal of University of Chinese Academy of Sciences, among other journals. I also contributed to interdisciplinary research in AI and Earth science. I made my dissertation’s LaTeX source public in 2023."
    ]
   ],
   "tags": [
    "CNN",
    "LSTM",
    "SVR",
    "Time series"
   ],
   "metrics": [],
   "links": [
    [
     "博士论文源码",
     "Dissertation source",
     "https://github.com/chengshu228/phd-thesis"
    ],
    [
     "公众评论分析研究",
     "Public comment analysis",
     "#papers/study/nlp"
    ]
   ],
   "group": "experience",
   "image": 9,
   "area": "misc",
   "distinctions": [
    [
     "双一流",
     "Double First-Class"
    ]
   ],
   "headings": [
    [
     "研究方向与课题组",
     "Research and supervision"
    ],
    [
     "博士论文",
     "Dissertation"
    ],
    [
     "科研项目",
     "Research projects"
    ],
    [
     "公众评论分析",
     "Public comment analysis"
    ],
    [
     "学术成果",
     "Publications"
    ]
   ],
   "skills": [
    [
     "时空建模",
     "Spatiotemporal modeling"
    ],
    [
     "多尺度预测",
     "Multiscale forecasting"
    ],
    [
     "CNN",
     "CNN"
    ],
    [
     "LSTM",
     "LSTM"
    ],
    [
     "支持向量回归",
     "Support vector regression"
    ],
    [
     "非线性建模",
     "Nonlinear modeling"
    ],
    [
     "多源数据融合",
     "Multi-source data fusion"
    ],
    [
     "震级分类",
     "Earthquake magnitude classification"
    ]
   ],
   "outcome": [
    [
     "在",
     "石耀霖院士",
     "指导下，我比较了不同长度的观测记录对太阳黑子活动、泉流量和地震预测结果的影响。以龙子祠泉为例，我分析了 ",
     "32 年的降水和流量记录",
     "，发现仅用前一个月的流量就能较好地预测次月流量。我以第一作者发表了多篇论文，并于 2023 年公开了博士论文的 LaTeX 源码。"
    ],
    [
     "With my doctoral advisor ",
     "Yaolin Shi",
     ", I studied how the length of the observation record affected forecasts of sunspot activity, spring discharge and earthquakes. Using ",
     "32 years of rainfall and discharge records",
     " from Longzici Spring, I found that the previous month’s discharge alone was a good predictor of the next month’s flow. I published several first-author papers and released the LaTeX source for my dissertation in 2023."
    ]
   ]
  },
  {
   "id": "cas",
   "from": "2017-11",
   "to": "2018-01",
   "kind": [
    "实习",
    "Internship"
   ],
   "title": [
    "中国科学院",
    "Chinese Academy of Sciences"
   ],
   "sub": [
    "数据分析实习生 · 气象时间序列预测",
    "Data Analyst Intern · Weather forecasting with time series"
   ],
   "location": [
    "北京市朝阳区",
    "Chaoyang District, Beijing"
   ],
   "desc": [
    "我按城市和观测时间整理了国内多个城市 10 年的降雨和气温记录，统一了数据格式。这套数据集既能用于追踪单个城市的长期变化，也便于比较不同城市同期的降雨和气温。我用 Holt-Winters 指数平滑法刻画趋势和季节性，并结合机器学习方法预测降雨和气温走势。",
    "I combined 10 years of rainfall and temperature records from several Chinese cities into a single dataset organized by city and observation time. This allowed me to track long-term changes within each city and compare cities over the same period. I used Holt-Winters exponential smoothing to model trends and seasonal patterns, alongside machine learning methods to forecast rainfall and temperature."
   ],
   "body": [
    [
     "按城市和观测时间整理十年的气象记录，将不同地区的降雨与气温数据统一为标准化时空数据集。",
     "I organized ten years of weather observations by city and observation time, bringing rainfall and temperature records into a standardized spatiotemporal dataset."
    ],
    [
     "使用 Holt-Winters 指数平滑方法刻画时间序列的趋势和季节性变化，并结合机器学习方法开展降雨与气温趋势预测。",
     "I used Holt-Winters exponential smoothing to model trends and seasonal variation, alongside machine learning methods for forecasting rainfall and temperature."
    ],
    [
     "完成降雨和气温两项气象变量的趋势预测。整理后的数据可按城市提取连续观测序列，也可在相同时间范围内比较不同城市的变化。",
     "I produced trend forecasts for both weather variables. The dataset supports retrieving a time series for one city or comparing several cities over the same period."
    ]
   ],
   "tags": [
    "Time series",
    "Holt-Winters",
    "Machine learning",
    "Spatiotemporal data"
   ],
   "metrics": [
    [
     "10",
     "气象观测数据年数",
     "Years of observations"
    ],
    [
     "2",
     "预测变量",
     "Weather variables"
    ]
   ],
   "links": [],
   "group": "experience",
   "image": 9,
   "area": "misc",
   "workSections": [
    {
     "title": [
      "项目职责与技术方法",
      "Responsibilities and methods"
     ],
     "topics": [
      [
       "多城市观测数据整合",
       "Combining observations across cities"
      ],
      [
       "趋势与季节性建模",
       "Modelling trend and seasonality"
      ]
     ]
    },
    {
     "title": [
      "数据与分析成果",
      "Data and analysis outputs"
     ],
     "topics": [
      [
       "降雨与气温趋势预测",
       "Rainfall and temperature forecasts"
      ]
     ]
    }
   ],
   "skills": [
    [
     "气象数据整合",
     "Weather data integration"
    ],
    [
     "时空数据分析",
     "Spatiotemporal analysis"
    ],
    [
     "跨城市比较",
     "Cross-city comparisons"
    ],
    [
     "Holt-Winters",
     "Holt-Winters"
    ],
    [
     "季节性建模",
     "Seasonal modeling"
    ],
    [
     "机器学习",
     "Machine learning"
    ],
    [
     "降雨预测",
     "Rainfall forecasting"
    ],
    [
     "气温预测",
     "Temperature forecasting"
    ]
   ],
   "outcome": [
    [
     "我按城市和观测时间整理了国内多个城市 ",
     "10 年的降雨和气温记录",
     "，统一了数据格式。这套数据集既能用于追踪单个城市的长期变化，也便于比较不同城市同期的降雨和气温。我用 Holt-Winters 指数平滑法刻画趋势和季节性，并结合机器学习方法预测降雨和气温走势。"
    ],
    [
     "I combined ",
     "10 years of rainfall and temperature records",
     " from several Chinese cities into a single dataset organized by city and observation time. This allowed me to track long-term changes within each city and compare cities over the same period. I used Holt-Winters exponential smoothing to model trends and seasonal patterns, alongside machine learning methods to forecast rainfall and temperature."
    ]
   ]
  },
  {
   "id": "masters",
   "from": "2015-09",
   "to": "2018-07",
   "kind": [
    "教育",
    "Education"
   ],
   "title": [
    "云南大学",
    "Yunnan University"
   ],
   "sub": [
    "硕士 · 劳动经济学",
    "Master’s degree · Labor Economics"
   ],
   "location": [
    "昆明市五华区",
    "Wuhua District, Kunming"
   ],
   "desc": [
    "从计算机科学转入劳动经济学后，我系统学习了计量经济学、概率统计、运筹学以及微观和宏观经济学。在实证研究中，我把劳动经济学问题转化为可以用数据检验的假设。我用多因素统计模型考察各变量与经济指标的关系，再结合观测数据解释模型结果。",
    "After moving from computer science to labor economics, I studied econometrics, probability and statistics, operations research, microeconomics and macroeconomics. In empirical work, I translated labor economics questions into hypotheses I could test with data. I used multivariable statistical models to examine how several factors jointly related to economic outcomes and interpreted the results in light of the observations."
   ],
   "body": [
    [
     "我系统学习了计量经济学、概率统计、运筹学、微观经济学和宏观经济学。",
     "I studied econometrics, probability and statistics, operations research, microeconomics and macroeconomics."
    ],
    [
     "在经济数据的实证研究中，我接受了统计建模和多因素分析训练，学习如何把经济问题转化为可检验的数量关系，并结合数据解释分析结果。",
     "Through empirical work with economic data, I trained in statistical modeling and multivariable analysis. I learned to turn economic questions into testable quantitative relationships and interpret the results in light of the data."
    ]
   ],
   "tags": [
    "Econometrics",
    "Statistics",
    "Operations research"
   ],
   "metrics": [],
   "links": [],
   "group": "experience",
   "image": 9,
   "area": "misc",
   "distinctions": [
    [
     "211 工程",
     "Project 211"
    ],
    [
     "双一流",
     "Double First-Class"
    ]
   ],
   "headings": [
    [
     "核心课程",
     "Core coursework"
    ],
    [
     "定量分析与实证研究",
     "Quantitative and empirical research"
    ]
   ],
   "skills": [
    [
     "计量经济学",
     "Econometrics"
    ],
    [
     "概率统计",
     "Probability and statistics"
    ],
    [
     "运筹学",
     "Operations research"
    ],
    [
     "微观经济学",
     "Microeconomics"
    ],
    [
     "宏观经济学",
     "Macroeconomics"
    ],
    [
     "统计建模",
     "Statistical modeling"
    ],
    [
     "多因素分析",
     "Multivariable analysis"
    ],
    [
     "实证研究",
     "Empirical research"
    ]
   ],
   "outcome": [
    [
     "从计算机科学转入劳动经济学后，我系统学习了计量经济学、概率统计、运筹学以及微观和宏观经济学。在实证研究中，我把劳动经济学问题转化为可以用数据检验的假设。我用",
     "多因素统计模型",
     "考察各变量与经济指标的关系，再结合观测数据解释模型结果。"
    ],
    [
     "After moving from computer science to labor economics, I studied econometrics, probability and statistics, operations research, microeconomics and macroeconomics. In empirical work, I translated labor economics questions into hypotheses I could test with data. I used ",
     "multivariable statistical models",
     " to examine how several factors jointly related to economic outcomes and interpreted the results in light of the observations."
    ]
   ]
  },
  {
   "id": "bachelors",
   "from": "2011-09",
   "to": "2015-07",
   "kind": [
    "教育",
    "Education"
   ],
   "title": [
    "青岛理工大学",
    "Qingdao University of Technology"
   ],
   "sub": [
    "本科 · 计算机科学（网络工程）",
    "Bachelor’s degree · Computer Science (Network Engineering)"
   ],
   "location": [
    "青岛市黄岛区",
    "Huangdao District, Qingdao"
   ],
   "desc": [
    "在网络工程专业，我学习了计算机网络、数据库原理和数字信号处理。在编程实践中，我用 C、C++ 和 Java 练习程序设计和数据结构，并用 SQL 管理和查询 Oracle 数据库。这些训练为我后来从事软件开发、数据建模和机器人系统联调打下了基础。",
    "My network engineering coursework covered computer networks, database systems and digital signal processing. I practiced programming and working with data structures in C, C++ and Java, and used SQL to manage and query Oracle databases. I later drew on this training in software development, data modeling and robot systems integration."
   ],
   "body": [
    [
     "我在网络工程方向系统学习了计算机程序设计、数据结构、计算机网络、数据库原理和数字信号处理。",
     "My network engineering coursework covered computer programming, data structures, computer networks, database principles and digital signal processing."
    ],
    [
     "课程中，我用 C、C++ 和 Java 练习程序设计，学习使用 SQL 和 Oracle 管理与查询数据。这些训练为后来的软件开发、数据建模和机器人系统联调打下了基础。",
     "I practiced programming in C, C++ and Java and used SQL and Oracle to manage and query data. This training laid the groundwork for my later work in software development, data modeling and robot systems integration."
    ]
   ],
   "tags": [
    "C",
    "C++",
    "Java",
    "SQL",
    "Oracle"
   ],
   "metrics": [],
   "links": [],
   "group": "experience",
   "image": 9,
   "area": "misc",
   "distinctions": [
    [
     "省重点",
     "Provincial Key University"
    ]
   ],
   "headings": [
    [
     "核心课程",
     "Core coursework"
    ],
    [
     "编程与软件开发",
     "Programming and software development"
    ]
   ],
   "skills": [
    [
     "C / C++",
     "C / C++"
    ],
    [
     "Java",
     "Java"
    ],
    [
     "程序设计",
     "Programming"
    ],
    [
     "数据结构",
     "Data structures"
    ],
    [
     "计算机网络",
     "Computer networks"
    ],
    [
     "数据库原理",
     "Database systems"
    ],
    [
     "SQL / Oracle",
     "SQL / Oracle"
    ],
    [
     "数字信号处理",
     "Digital signal processing"
    ]
   ],
   "outcome": [
    [
     "在网络工程专业，我学习了计算机网络、数据库原理和数字信号处理。在编程实践中，我用 C、C++ 和 Java 练习程序设计和数据结构，并",
     "用 SQL 管理和查询 Oracle 数据库",
     "。这些训练为我后来从事软件开发、数据建模和机器人系统联调打下了基础。"
    ],
    [
     "My network engineering coursework covered computer networks, database systems and digital signal processing. I practiced programming and working with data structures in C, C++ and Java, and ",
     "used SQL to manage and query Oracle databases",
     ". I later drew on this training in software development, data modeling and robot systems integration."
    ]
   ]
  }
 ],
 "projects": [
  {
   "id": "g1",
   "from": "2026-12",
   "to": "present",
   "kind": [
    "运动控制",
    "Motion control"
   ],
   "title": [
    "迎宾机器人｜舞蹈与平衡控制",
    "Reception robot · Dance and balance"
   ],
   "sub": [
    "人形机器人 · 动作重定向与全身控制 · 优化中",
    "Humanoid robotics · Motion retargeting and whole-body control · In progress"
   ],
   "desc": [
    "我正在为迎宾机器人编排舞蹈。转身换步时，机器人要把重心从一只脚移到另一只脚，才能平稳衔接动作。我用宇树 G1 测试这些过渡，六段连跳是其中一项 MuJoCo 仿真试验。",
    "I’m choreographing dances for our reception robot. To link steps smoothly, it needs to shift its weight from one foot to the other as it turns. I test these transitions on a simulated Unitree G1. The six-part routine is one such experiment in MuJoCo."
   ],
   "body": [
    [
     "我将单目视频中的人体动作重定向到 G1 的 29 个关节，训练一套全身跟踪策略，在独立的 MuJoCo 环境中复测。我保留 37.2 秒的原始舞序，在首尾各加入 2 秒的站立与平滑过渡，全程 41.2 秒。",
     "I retargeted human motion from monocular video to the G1’s 29 joints, trained one whole-body policy and evaluated it independently in MuJoCo. I preserved the original 37.2 seconds of choreography and added two seconds of standing and blending at each end for a 41.2-second routine."
    ],
    [
     "我在 Isaac Lab 中用近端策略优化（PPO）继续训练基线策略，提高起步、转身和收势片段的采样频率。训练时改变电机响应、通信延迟、摩擦和质量参数，惩罚踝关节接近限位和手腕过于靠近身体的动作。导出 ONNX 后，在 200 Hz 物理仿真、50 Hz 控制频率下复测。",
     "I fine-tuned the baseline with proximal policy optimization (PPO) in Isaac Lab, sampling starts, turns and finishes more often. I varied actuator response, communication delay, friction and mass, and penalized ankle motion near joint limits and insufficient wrist clearance. I exported the policy to ONNX and retested it at 200 Hz physics and 50 Hz control."
    ],
    [
     "延迟、抖动与动力学变化叠加时，基线策略失跟 5 次，改进策略完成 128/128 次。用于选型的 9 组主测试共完成 1,152/1,152 次跟踪，骨盆水平位置误差为 8.53 cm，关节角平均绝对误差为 7.20°。选定策略后，使用新随机种子补测 108 次，全部完成。",
     "Under combined delay, jitter and dynamics changes, the baseline lost tracking five times. The revised policy completed all 128 trials. Across nine conditions used for policy selection, it completed 1,152 of 1,152 runs, with 8.53 cm horizontal pelvis error and 7.20° mean absolute joint-angle error. After selection, it completed all 108 additional trials with new random seeds."
    ],
    [
     "在主测试中，出现关节越界、腕部空间不足或自碰撞的回合从 482 个降至 207 个。其中发生自碰撞的回合从 25 个增至 30 个，改进策略还在 835 个回合中出现过力矩饱和。全程跟踪只说明动作没有中断。六段舞蹈尚未在真机上验证，文末的真机结果来自独立挥手测试。",
     "In the main evaluation, episodes with joint-limit violations, inadequate wrist clearance or self-collision fell from 482 to 207. Episodes with self-collision rose from 25 to 30, and torque saturation occurred in 835 runs with the revised policy. Completion measures uninterrupted tracking. The six-part dance has yet to be tested on hardware. The hardware results below cover a separate waving task."
    ]
   ],
   "tags": [
    "Isaac Lab",
    "PPO",
    "MuJoCo",
    "ONNX Runtime",
    "PyTorch"
   ],
   "metrics": [
    [
     "1,152 / 1,152",
     "主测试全程跟踪",
     "Main runs completed"
    ],
    [
     "108 / 108",
     "独立补测全程跟踪",
     "Holdout runs completed"
    ],
    [
     "8.53 cm",
     "骨盆水平位置误差",
     "Horizontal pelvis error"
    ],
    [
     "7.20°",
     "关节角平均绝对误差",
     "Mean absolute joint error"
    ]
   ],
   "repositoryUrl": null,
   "links": [
    [
     "GitHub · 用合成轨迹分析跟踪误差与收尾波动",
     "GitHub · Analyze tracking and settling with synthetic traces",
     "https://github.com/chengshu228/g1-motion-lab"
    ]
   ],
   "group": "projects",
   "image": 0,
   "area": "robot",
   "milestones": [
    {
     "title": [
      "六段连跳 · MuJoCo 仿真",
      "Six-part dance in MuJoCo"
     ],
     "date": "2026-12",
     "summary": [
      "一套策略控制全部 29 个关节，让 G1 从站立起步，连续完成六段舞步并回到站姿，全程 41.2 秒。这段舞蹈目前只在仿真中验证。",
      "A single policy controlled all 29 joints as G1 started from standing, danced through six sequences and returned to a standing pose in 41.2 seconds. This routine has only been tested in simulation."
     ],
     "video": "assets/g1-six.mp4"
    },
    {
     "title": [
      "Whip 舞段 · 跨仿真验证",
      "Whip routine in two simulators"
     ],
     "date": "2026-12",
     "summary": [
      "我根据支撑脚设计起步与收尾的过渡动作。在三倍中途扰动下，优化后的策略在 Isaac Lab 中有 62 次稳定收尾，在 MuJoCo 中有 56 次。两组各测试 64 次，单独统计 Whip 舞段的表现。",
      "I designed transitions around the supporting foot. With a threefold perturbation midway through the Whip routine, the updated policy finished stably in 62 of 64 trials in Isaac Lab and 56 of 64 in MuJoCo. These trials cover Whip alone."
     ],
     "video": "assets/whip.mp4"
    }
   ],
   "projectSections": [
    [
     "个人职责 · 从视频到 29 个关节",
     "My role · From video to 29 joints"
    ],
    [
     "技术方法 · 起步、转身与收势",
     "Method · Starts, turns and finishes"
    ],
    [
     "实验结果 · 9 种仿真工况",
     "Results · Nine simulation conditions"
    ],
    [
     "结果边界 · 仍需优化的动作",
     "Limitations · Remaining motion issues"
    ]
   ],
   "role": [
    "算法工程师 · 动作重定向与全身控制",
    "Algorithm Engineer · Motion retargeting and whole-body control"
   ],
   "skills": [
    [
     "宇树 G1",
     "Unitree G1"
    ],
    [
     "动作重定向",
     "Motion retargeting"
    ],
    [
     "PPO 强化学习",
     "PPO training"
    ],
    [
     "全身动作跟踪",
     "Whole-body tracking"
    ],
    [
     "重心转移",
     "Weight transfer"
    ]
   ],
   "outcome": [
    [
     "用一套策略控制 G1 的 29 个关节，在 MuJoCo 中完成 ",
     "41.2 秒六段连跳",
     "，在 ",
     "1,152 次主测试",
     "中均保持全程跟踪。"
    ],
    [
     "In MuJoCo, one policy controlled all 29 G1 joints through a ",
     "41.2-second, six-part dance",
     " and maintained tracking throughout ",
     "all 1,152 main trials",
     "."
    ]
   ]
  },
  {
   "id": "vision",
   "from": "2026-11",
   "to": "present",
   "kind": [
    "机器人视觉",
    "Robot vision"
   ],
   "title": [
    "迎宾机器人｜视觉感知与意图判断",
    "Reception robot · Vision and visitor intent"
   ],
   "sub": [
    "酒店迎宾 · 算法工程师",
    "Hotel reception · Algorithm Engineer"
   ],
   "desc": [
    "酒店大堂里，多名访客可能同时走近、短暂停步或从机器人身旁经过。机器人需要识别每位访客的基本信息，判断谁在等候服务，并将同一位访客的位置、姿态和停留时间准确传给交互模块。",
    "In a hotel lobby, several people may approach, pause or walk past at once. The robot needs to recognize each visitor’s basic attributes, determine who is waiting for service and pass the correct position, posture and dwell time for each person to the interaction software."
   ],
   "body": [
    [
     "我负责相机内外参标定，开发年龄估计、儿童识别、人物属性、表情、着装和动物识别模块。参与多人观察、姿态和距离判断，并设计轮椅、儿童车和行李的检测方案。",
     "I calibrated the cameras’ intrinsic and extrinsic parameters and developed modules for age estimation, child detection, personal attributes, facial expression, clothing and animal recognition. I contributed to multi-person observation, pose and distance estimation, and designed approaches to detect wheelchairs, strollers and luggage."
    ],
    [
     "我在 ROS 2 节点中用 OpenCV DNN 运行 ONNX 模型，将人体框底边中点投影到标定地面，结合距离、朝向与停留时间判断意图。广角和近场相机分别计时。远场规则要求同一人在 1.5 至 2.5 米区域连续停留超过 3 秒。漏检、身份关联不清或时间戳异常时重新计时，避免把两个人的停留时间相加。",
     "I ran ONNX models with OpenCV DNN in a ROS 2 node and projected the bottom centre of each person’s bounding box onto the calibrated floor plane. I combined distance, orientation and dwell time, with separate timers for wide-angle and near-field views. In the far field, one visitor must stay 1.5–2.5 m away for over three seconds. A missed detection, ambiguous track or invalid timestamp resets the timer so two visits cannot be added together."
    ],
    [
     "我维护虚拟大厅和真实摄像头两套测试环境，保留标定前后的画面对照和典型误判样本，供版本复测。对同一次观测，逐项比对视觉测试台、ROS 2 消息和下游接收端的数据，可以定位误差发生在识别、消息封装还是接收环节。原始画面留在采集设备上，节点只发布结构化结果。",
     "I maintained a virtual lobby and a live camera test setup, saving before-and-after calibration views and representative errors for regression tests. I traced each observation through the vision bench, ROS 2 message and receiving service to locate discrepancies in recognition, serialization or reception. The node publishes structured observations and keeps raw images on the capture device."
    ],
    [
     "迎宾表演由宇树 G1 人形机器人承担。我负责动作重定向和全身跟踪策略优化，重点处理起舞、转身换步和收势的平衡。六段连跳已在 MuJoCo 中完成 41.2 秒的连续演示，真机舞蹈仍待验证。",
     "For the reception performance, I retargeted human motion to a separate Unitree G1 humanoid and refined whole-body tracking through the start, turns and finish. The six-part sequence runs continuously for 41.2 seconds in MuJoCo. Hardware validation of the dance is still pending."
    ]
   ],
   "tags": [
    "ROS 2",
    "OpenCV DNN",
    "ONNX",
    "Camera calibration"
   ],
   "metrics": [
    [
     "1.5–2.5 m",
     "远场观察区",
     "Observation zone"
    ],
    [
     ">3 s",
     "连续停留阈值",
     "Dwell threshold"
    ],
    [
     "3",
     "观测数据核验环节",
     "Data checkpoints"
    ]
   ],
   "repositoryUrl": null,
   "links": [],
   "group": "projects",
   "image": 1,
   "area": "robot",
   "projectSections": [
    [
     "个人职责",
     "My role"
    ],
    [
     "技术方法 · 区分路过与等候",
     "Method · Distinguishing passersby from waiting guests"
    ],
    [
     "联调结果 · 三方数据核验",
     "Integration results · Checking each observation at three points"
    ],
    [
     "迎宾舞蹈 · 持续优化中",
     "Reception dance · In progress"
    ]
   ],
   "role": [
    "算法工程师 · 视觉感知与意图判断",
    "Algorithm Engineer · Vision and visitor intent"
   ],
   "skills": [
    [
     "访客属性识别",
     "Visitor attributes"
    ],
    [
     "相机标定",
     "Camera calibration"
    ],
    [
     "地面投影测距",
     "Ground-plane ranging"
    ],
    [
     "朝向与停留时间",
     "Orientation and dwell time"
    ],
    [
     "等候意图判断",
     "Waiting vs. passing"
    ]
   ],
   "outcome": [
    [
     "我为迎宾机器人开发了",
     "访客属性识别",
     "模块，用于估计访客年龄、识别儿童，并分析面部表情和着装。机器人结合距离、身体朝向和停留时间，判断访客是路过还是在等候服务。"
    ],
    [
     "I built vision modules to ",
     "estimate visitors’ ages, detect children and recognize facial expressions and clothing",
     ". The robot uses distance, body orientation and dwell time to distinguish passersby from visitors waiting for assistance."
    ]
   ]
  },
  {
   "id": "arm",
   "from": "2026-10",
   "to": "present",
   "kind": [
    "感知与操作",
    "Perception and manipulation"
   ],
   "title": [
    "查房机器人｜垃圾识别与定位、单臂拾取与投放",
    "Room inspection robot · Litter detection and localization, single-arm pickup and disposal"
   ],
   "sub": [
    "算法工程师 · 垃圾识别与定位、模型选型及单臂抓取",
    "Algorithm Engineer · Litter detection, localization, policy selection and single-arm grasping"
   ],
   "desc": [
    "查房机器人需要从客房图像中识别并定位垃圾，再用一只机械臂把它送到指定位置。RoboTwin 评测帮助我筛选候选策略。夹爪能否夹稳垃圾、移动时是否掉落、松开后落在何处，则需要在 MuJoCo 的拾取场景中逐步检查。",
    "The room inspection robot needs to identify and locate litter in a guest-room image, then use one arm to move it to a designated spot. I used RoboTwin to screen policies and a MuJoCo pickup scene to check whether the gripper held the object securely, whether it slipped in transit and where it landed after release."
   ],
   "body": [
    [
     "我把视觉任务分成两步。先根据清理指令判断客房图像中哪些物品需要拾取，再确定目标在画面中的位置。我正在研究如何让视觉语言动作模型（VLA）结合这些视觉信息和指令生成单臂抓取动作。",
     "I split the visual task into identifying which items the cleanup instruction refers to and locating each one in the guest-room image. I am studying how a vision-language-action (VLA) model can combine these observations with the instruction to generate a grasp for a single arm."
    ],
    [
     "我独立搭建了覆盖 50 项操作任务的 RoboTwin 2.0 评测环境，部署并试测了 19 个 VLA/WAM 候选模型。其中 12 个模型在相同条件下各完成 1,000 回合，每项任务在标准和随机化场景下各跑 10 回合。我用这组数据比较成功率和跨场景表现，单列其余模型的实际测试范围，结合 GPU 需求给出选型和配置建议。",
     "I built a RoboTwin 2.0 benchmark covering 50 manipulation tasks and tested 19 candidate VLA/WAM models. Twelve completed 1,000 episodes each, with 10 trials per task in each of the clean and randomized conditions. I compared their success rates across scenes, reported coverage for the other candidates separately and used GPU requirements to inform policy and hardware selection."
    ],
    [
     "为了把候选策略放到具体的清理任务中检验，我在 MuJoCo 中搭建了单臂拾取与投放场景，配置夹爪与物体的接触关系、控制器和两路相机，让不同策略可以在相同的初始条件下复测。",
     "To test policies on the cleanup task itself, I built a single-arm pickup and disposal scene in MuJoCo and configured gripper contact, the controller and two cameras so I could repeat tests from the same starting conditions."
    ],
    [
     "我把 π0.5 和 GR00T 接入同一个仿真场景，将两路相机的回放与物体的仿真位置逐步对照。抓取时检查夹爪何时接触垃圾，移动时观察物体是否滑落，投放时确认夹爪松开后物体的落点。",
     "I integrated π0.5 and GR00T into the same simulation and compared both camera feeds with the simulated object position. I checked when the gripper made contact, whether the object slipped during transfer and where it landed after release."
    ],
    [
     "我验证了夹爪与物体的接触以及双相机渲染，交付了仿真代码、场景配置和操作文档。在真实客房中，我仍在联调垃圾识别、定位与单臂抓取，尚未统计真机拾取成功率。",
     "I verified gripper contact and rendering from both cameras, then delivered the simulation code, scene configuration and operating instructions. I am still testing how litter detection, localization and single-arm grasping work together in real rooms. Hardware pickup success rates have yet to be measured."
    ]
   ],
   "tags": [
    "RoboTwin 2.0",
    "VLA",
    "WAM",
    "模型评测与选型",
    "模型选型",
    "GPU",
    "Policy evaluation",
    "Policy selection",
    "接触建模",
    "Contact modeling",
    "双相机渲染",
    "Dual-camera rendering",
    "MuJoCo",
    "π0.5",
    "GR00T",
    "单臂捡垃圾",
    "单臂垃圾拾取",
    "Single-arm litter pickup",
    "waste collection",
    "垃圾识别",
    "垃圾定位",
    "Litter detection",
    "Litter localization"
   ],
   "metrics": [
    [
     "19",
     "VLA/WAM 候选模型",
     "VLA/WAM candidates"
    ],
    [
     "12",
     "同条件完整评测的模型",
     "Models with comparable full runs"
    ],
    [
     "2",
     "MuJoCo 接入策略",
     "Policies integrated in MuJoCo"
    ]
   ],
   "repositoryUrl": null,
   "links": [],
   "group": "projects",
   "image": 4,
   "area": "robot",
   "projectSections": [
    [
     "视觉感知 · 垃圾识别与定位",
     "Perception · Litter detection and localization"
    ],
    [
     "RoboTwin 2.0 · 模型评测与选型",
     "RoboTwin 2.0 · Model evaluation and selection"
    ],
    [
     "MuJoCo · 搭建单臂拾取与投放场景",
     "MuJoCo · Simulating single-arm litter pickup and disposal"
    ],
    [
     "π0.5 与 GR00T · 逐步验证抓取、移动和投放",
     "π0.5 and GR00T · Checking the grasp, transfer and release"
    ],
    [
     "交付成果与真机联调",
     "Deliverables and hardware testing"
    ]
   ],
   "role": [
    "算法工程师 · 垃圾识别与定位、模型选型及单臂抓取",
    "Algorithm Engineer · Litter detection, localization, policy selection and single-arm grasping"
   ],
   "skills": [
    [
     "垃圾识别与定位",
     "Litter detection and localization"
    ],
    [
     "VLA/WAM 评测",
     "VLA/WAM evaluation"
    ],
    [
     "单臂抓取",
     "Single-arm grasping"
    ],
    [
     "夹爪接触建模",
     "Gripper contact modeling"
    ],
    [
     "双相机验证",
     "Dual-camera validation"
    ]
   ],
   "outcome": [
    [
     "我用 RoboTwin 2.0 试测了 19 个 VLA/WAM 候选模型，结合成功率和 GPU 需求提出选型建议。随后在 MuJoCo 中接入 ",
     "π0.5 和 GR00T",
     "，用两路相机核对单臂抓取、移动和投放垃圾的过程。"
    ],
    [
     "I tested 19 candidate VLA/WAM models in RoboTwin 2.0 and used success rates and GPU requirements to guide selection. I then integrated ",
     "π0.5 and GR00T",
     " in MuJoCo and checked each grasp, transfer and release from two camera views."
    ]
   ]
  },
  {
   "id": "inspect",
   "from": "2026-10",
   "to": "present",
   "kind": [
    "客房巡检",
    "Room inspection"
   ],
   "title": [
    "查房机器人｜物品检测",
    "Room inspection robot · Object detection"
   ],
   "sub": [
    "算法工程师 · 视觉感知与物品检测",
    "Algorithm Engineer · Visual perception and object detection"
   ],
   "desc": [
    "酒店客房交付前，工作人员需要确认花洒是否放回支架、洗护用品是否配齐并摆放到位。我为查房机器人开发物品检测算法，识别客房里的物品，并按房型核对数量和位置。",
    "Before a hotel room is ready for the next guest, staff check that the shower head is back in its holder and that all toiletries are in place. I develop object detection algorithms for the room inspection robot to identify items and check their counts and locations against the requirements for each room type."
   ],
   "body": [
    [
     "我负责客房物品识别与目标检测，设计计算机视觉（CV）和视觉语言模型（VLM）的任务分工、协同与降级方案。几何规则处理位置关系，语义识别辅助判断物品类别，缺少有效证据时保留待复核状态。我交付了方案评审稿，参与编写《数据集收集平台标准》。",
     "I developed room item recognition and detection methods and designed how computer vision (CV) and vision-language models (VLMs) share tasks and handle uncertain inputs. Geometry checks placement, semantic recognition helps identify items, and inconclusive cases remain open for review. I delivered the design for review and co-authored the dataset collection platform standard."
    ],
    [
     "我将判定逻辑封装为 ROS 2 服务。根据人工标注的手柄轴线与卡口边缘，依次检查夹角、交点所在区间和交点到手柄的距离。人工确认卡口为空时判为未归位，点位缺失或无效时返回未知。",
     "I implemented a ROS 2 service that checks the angle between an annotated handle axis and socket edge, the intersection’s position along the edge and its distance from the handle. A confirmed empty socket counts as unseated. Missing or invalid points return an unknown result."
    ],
    [
     "按原始场景划分数据后，我逐个回放支架样本。验证集的 7 个已归位和 9 个未归位样本、测试集的 10 个已归位和 5 个未归位样本均判定正确。该结果只评估人工标注输入下的几何规则，尚未验证从原始图像自动检测到归位判断的端到端准确率。",
     "I split the data by original scene and replayed each holder. All 7 seated and 9 unseated validation examples and all 10 seated and 5 unseated test examples were classified correctly. This evaluates the geometric rule on manual annotations. End-to-end accuracy from raw images remains untested."
    ],
    [
     "我核查了 252 张图片及对应标注，共 630 个框，其中洗发水 174 个、沐浴露 159 个、润发乳 95 个，另有 202 个品类待确认。根据核查结果，整理了逐瓶补标、点位可见性和配置复核清单。判断缺件或错位时，还需对照房型和点位的应配数量。",
     "I audited 252 images containing 630 annotated boxes. Of these, 174 were labelled shampoo, 159 body wash and 95 conditioner. Another 202 needed category review. I prepared checklists for bottle-level relabelling, location visibility and configuration review. Detecting missing or misplaced items also requires the expected stock for that room type and location."
    ]
   ],
   "tags": [
    "ROS 2",
    "Object detection",
    "CV",
    "VLM"
   ],
   "metrics": [
    [
     "16/16",
     "花洒验证集判对数",
     "Correct on validation"
    ],
    [
     "15/15",
     "花洒测试集判对数",
     "Correct on test"
    ],
    [
     "630",
     "洗护用品标注框",
     "Toiletry boxes audited"
    ]
   ],
   "repositoryUrl": null,
   "links": [],
   "group": "projects",
   "image": 2,
   "area": "robot",
   "projectSections": [
    [
     "个人职责 · 巡检方案与数据标准",
     "My role · Inspection design and data standards"
    ],
    [
     "技术方法 · 花洒是否归位",
     "Method · Is the shower head seated?"
    ],
    [
     "回放结果 · 31 个花洒支架",
     "Replay results · 31 shower holders"
    ],
    [
     "数据核查 · 洗护用品在位与缺件",
     "Data audit · Toiletry placement and missing items"
    ]
   ],
   "role": [
    "算法工程师 · 客房物品检测与归位判断",
    "Algorithm Engineer · Object detection and placement checks"
   ],
   "skills": [
    [
     "花洒归位",
     "Shower head placement"
    ],
    [
     "洗护用品清点",
     "Toiletry counts"
    ],
    [
     "几何判定",
     "Geometric checks"
    ],
    [
     "ROS 2 服务",
     "ROS 2 service"
    ],
    [
     "离线回放",
     "Offline replay"
    ]
   ],
   "outcome": [
    [
     "将花洒归位规则封装为 ROS 2 服务，离线回放",
     "人工标注的支架样本",
     "，验证集 ",
     "16/16、测试集 15/15",
     " 均判定正确。"
    ],
    [
     "I built a ROS 2 service to check shower head placement and correctly classified ",
     "16/16 validation and 15/15 test cases",
     " in offline replay using ",
     "manual annotations",
     "."
    ]
   ]
  }
 ],
 "researchProjects": [
  {
   "project": "pipes",
   "title": [
    "AI for Science 与多模态融合的智能泄漏检测",
    "AI for Science and multimodal learning for leak detection"
   ],
   "category": [
    "RTH项目",
    "RTH project"
   ],
   "showCategory": true,
   "role": [
    "博士后 · 子课题负责人",
    "Postdoc · Subproject lead"
   ],
   "points": [
    [
     [
      "仿真到现场",
      "Sim-to-real transfer"
     ],
     [
      "在香港创新及科技基金（ITF）资助的智能管网项目中，我主导算法研究，对接政府、高校和企业。我用水力仿真数据预训练一维卷积神经网络（1D-CNN），再用少量现场标注数据微调。高层住宅现场测试中，泄漏检测 **F1 达到 0.94**。",
      "I led algorithm research for a smart water network project funded by Hong Kong’s Innovation and Technology Fund (ITF) and worked with government, university and industry partners. I pretrained a 1D convolutional neural network (1D-CNN) on hydraulic simulations and fine-tuned it with a small labeled field dataset. Leak detection reached **an F1 score of 0.94** in a high-rise residential field trial."
     ]
    ],
    [
     [
      "多模态融合",
      "Sensor fusion"
     ],
     [
      "我用多模态卷积神经网络（MCNN）比较压力、振动和流量信号的不同组合。在另一组关阀实验中，仅用压力信号时，分类准确率为 **97.53%**，F1 为 **0.9851**。加入流量信号后，F1 升至 **0.9924**。我结合检测效果与部署成本，评估是否需要加装流量传感器。",
      "I compared combinations of pressure, vibration and flow signals using a multimodal convolutional neural network (MCNN). In a separate closed-valve experiment, pressure alone achieved **97.53%** classification accuracy and an F1 score of **0.9851**. Adding flow raised F1 to **0.9924**. I considered both detection performance and deployment costs when assessing whether to add a flow sensor."
     ]
    ],
    [
     [
      "泄漏定位与物理约束",
      "Leak localization and physics-informed learning"
     ],
     [
      "在覆盖 **4 层、12 户**的住宅管网仿真中，多任务模型同时预测楼层、住户和泄漏点。无噪声测试中，三项全部判对的样本占 **95.33%**。我还评估了噪声对定位的影响，探索将水力学约束引入神经网络，用于异常检测、故障定位和泄漏量估计。",
      "In a simulated network serving **12 households on 4 floors**, a multitask model identified the floor, household and leak point together in **95.33%** of noise-free test cases. I also assessed how noise affected localization and explored adding hydraulic constraints to neural networks to detect anomalies, locate faults and estimate leak rates."
     ]
    ]
   ],
   "sources": [
    [
     "迁移学习研究",
     "Transfer learning",
     "papers/transfer/"
    ],
    [
     "多模态研究",
     "Multimodal sensing",
     "papers/fusion/"
    ],
    [
     "新加坡 IAHR 会议海报",
     "IAHR poster (Singapore)",
     "papers/iahr-sg/"
    ],
    [
     "物理约束研究",
     "Physics-informed modeling",
     "papers/iahr-br/"
    ],
    [
     "中国发明专利（已授权）",
     "Granted Chinese patent",
     "papers/patent/"
    ]
   ],
   "detail": {
    "id": "pipes",
    "from": "2024-09",
    "to": "2025-12",
    "kind": [
     "智能诊断",
     "Fault diagnostics"
    ],
    "title": [
     "香港 ITF 智能管道项目｜多模态感知与泄漏诊断",
     "Hong Kong ITF Smart Pipes · Multimodal sensing and leak diagnosis"
    ],
    "outcome": [
     [
      "我用水力仿真数据预训练 1D-CNN，再用少量现场数据微调。模型在高层住宅现场测试中的泄漏检测 ",
      "F1 达到 0.94",
      "。"
     ],
     [
      "I pretrained a 1D CNN on hydraulic simulations and fine-tuned it with a small field dataset. It detected leaks in a high-rise residential building with an ",
      "F1 score of 0.94",
      "."
     ]
    ],
    "sub": [
     "香港科技大学 · 博士后 · 主导算法研究与合作对接",
     "HKUST · Postdoc · Algorithm lead and partner liaison"
    ],
    "desc": [
     "香港创新及科技基金（ITF）资助的 Smart Pipes for Sustainable Buildings 项目研究高层住宅供水监测。现场泄漏样本稀少，建筑运行条件多变，每增加一种传感器都会带来部署成本。项目需要回答怎样检测泄漏、定位到户，以及额外传感器能带来多少收益。",
     "Smart Pipes for Sustainable Buildings, funded by Hong Kong’s Innovation and Technology Fund (ITF), addressed high-rise water monitoring. Real leaks were scarce, operating conditions varied and additional sensors cost money. We studied how to detect a leak, locate the affected household and quantify the value of extra sensors."
    ],
    "body": [
     [
      "作为子课题负责人，我对接政府、企业与高校的监测需求，制定技术路线和实验方案，组织传感器组合、模型架构与训练策略的对比实验，并负责技术报告和学术论文撰写。",
      "I led the algorithm workstream and coordinated requirements with government, industry and university partners. I designed experiments comparing sensor combinations, network architectures and training strategies, and wrote technical reports and manuscripts."
     ],
     [
      "我用水力仿真数据预训练一维卷积神经网络（1D-CNN），再用少量带标签的现场数据微调。模型在高层住宅现场实验中的泄漏检测 F1 达到 0.94。",
      "I pretrained a one-dimensional convolutional network (1D-CNN) on hydraulic simulations and fine-tuned it with a small labelled field dataset. Leak detection reached an F1 score of 0.94 in a high-rise residential field trial."
     ],
     [
      "我构建多模态卷积网络，比较压力、振动和流量的不同组合。关阀实验中，仅使用压力信号时，分类准确率为 97.53%，F1 为 0.9851。加入流量信号后，F1 为 0.9924。",
      "I compared combinations of pressure, vibration and flow with a multimodal convolutional network. In the closed-valve experiment, pressure alone achieved 97.53% classification accuracy and 0.9851 F1. With both pressure and flow signals, the F1 score was 0.9924."
     ],
     [
      "在覆盖 4 层、12 户的住宅供水管网仿真中，我用多任务模型同时预测楼层、住户和具体泄漏点。无噪声测试中，三项全部判对的样本占 95.33%。我还评估了噪声对定位的影响，并探索引入水力学约束。",
      "I trained a multitask model to identify the floor, household and leak point in a simulated four-storey network serving 12 households. All three predictions were correct in 95.33% of noise-free test cases. I also evaluated sensitivity to noise and explored hydraulic constraints."
     ],
     [
      "我与团队共同研发的住宅楼供水管网泄漏检测系统及方法已获中国发明专利授权。我还撰写了第一作者论文和技术报告，并在新加坡和巴西的 IAHR 国际会议上报告研究进展。",
      "The system and method my team and I developed for detecting leaks in residential water networks received a Chinese invention patent. I also wrote first-author manuscripts and technical reports and presented the findings at IAHR meetings in Singapore and Brazil."
     ]
    ],
    "tags": [
     "Sim-to-Real",
     "1D-CNN",
     "Sensor fusion",
     "Multi-task learning"
    ],
    "metrics": [
     [
      "0.94",
      "住宅现场泄漏检测 F1",
      "Field detection F1"
     ],
     [
      "95.33%",
      "无噪声仿真联合定位准确率",
      "Joint localization, noise-free simulation"
     ]
    ],
    "repositoryUrl": null,
    "links": [
     [
      "综述附表 S1–S8",
      "Review tables S1–S8",
      "https://github.com/chengshu228/Challenges-in-Leak-Detection"
     ]
    ],
    "group": "studies",
    "image": 5,
    "area": "science",
    "projectSections": [
     [
      "个人职责 · 算法研究与政企合作",
      "My role · Algorithm research and partnerships"
     ],
     [
      "技术方法与现场结果 · 仿真迁移",
      "Method and field results · Transfer from simulation"
     ],
     [
      "对比实验 · 多装一个传感器的收益",
      "Sensor comparison · The benefit of an extra sensor"
     ],
     [
      "仿真结果 · 楼层、住户与泄漏点联合定位",
      "Simulation results · Floor, household and leak point"
     ],
     [
      "研究产出",
      "Research outputs"
     ]
    ],
    "keywords": [
     [
      "水力仿真",
      "Hydraulic simulation"
     ],
     [
      "多传感器融合",
      "Sensor fusion"
     ],
     [
      "Sim-to-Real 迁移",
      "Sim-to-real transfer"
     ],
     [
      "1D-CNN 检漏",
      "1D-CNN leak detection"
     ],
     [
      "多任务漏点定位",
      "Multitask leak localization"
     ]
    ]
   }
  },
  {
   "project": "esg",
   "title": [
    "基于大语言模型与 FinBERT 的招聘文本 ESG 信息识别与分类",
    "Identifying and classifying ESG information in job postings with LLMs and FinBERT"
   ],
   "role": [
    "研究参与人",
    "Research Collaborator"
   ],
   "points": [
    [
     [
      "语料与标注",
      "Corpus and annotation"
     ],
     [
      "我参与清洗了约 **3 TB** 的非结构化招聘文本，设计提示词，让大语言模型按研究定义初步标注文本，再对选作训练样本的标注进行人工复核。",
      "I helped clean **about 3 TB** of raw, unstructured job postings. I designed prompts for large language models (LLMs) to assign initial labels using the study definitions. We manually reviewed the labels of the training examples."
     ]
    ],
    [
     [
      "文本分类",
      "Text classification"
     ],
     [
      "我用复核后的样本微调金融领域预训练语言模型 FinBERT，批量识别环境、社会和非 ESG 三类文本。",
      "I used the reviewed examples to fine-tune FinBERT, a language model pretrained on financial text. It classifies passages in batches as environmental, social or non-ESG."
     ]
    ]
   ],
   "detail": {
    "id": "esg",
    "from": "2024-04",
    "to": "2024-08",
    "kind": [
     "自然语言处理",
     "Natural language processing"
    ],
    "title": [
     "从招聘文本中识别环境与社会信息",
     "Identifying environmental and social themes in job postings"
    ],
    "sub": [
     "南方科技大学 · 研究参与人",
     "SUSTech · Research Collaborator"
    ],
    "desc": [
     "职位描述把岗位职责、技能要求和企业表述写在一起。为研究企业招聘中的环境与社会议题，需要从大规模非结构化文本中识别相关内容。",
     "Job descriptions mix responsibilities, skill requirements and corporate statements. To study environmental and social themes in recruitment, we needed to identify relevant passages in a large unstructured corpus."
    ],
    "body": [
     [
      "我参与南方科技大学的招聘文本研究，负责语料清洗、标注流程设计及金融领域预训练语言模型 FinBERT 的微调。",
      "I worked on the SUSTech recruitment text study, contributing to corpus cleaning, designing the annotation workflow and fine-tuning the financial language model FinBERT."
     ],
     [
      "我设计提示词，让大语言模型按研究定义给文本分配初始标签，再结合人工复核构建训练样本。用复核后的样本训练 FinBERT，把逐条阅读转化为可批量执行的分类任务。",
      "I designed prompts for an LLM to propose labels using the study definitions. Human review produced the training examples used to fine-tune FinBERT for batch classification."
     ],
     [
      "参与清洗约 3 TB 原始招聘文本，完成环境、社会和非 ESG 三分类流程。3 TB 指原始语料规模，人工复核针对其中的训练样本。",
      "I helped clean approximately 3 TB of raw job postings and implemented a three-way classifier for environmental, social and non-ESG text. The volume refers to the source corpus. Human review covered the training examples."
     ]
    ],
    "tags": [
     "FinBERT",
     "LLM",
     "Text classification"
    ],
    "metrics": [
     [
      "≈3 TB",
      "原始招聘文本",
      "Raw recruitment text"
     ],
     [
      "3",
      "文本类别",
      "Text classes"
     ]
    ],
    "repositoryUrl": null,
    "links": [],
    "group": "studies",
    "image": 13,
    "area": "ml",
    "projectSections": [
     [
      "个人职责",
      "My role"
     ],
     [
      "技术方法 · 大模型标注与人工复核",
      "Method · Assisted annotation and review"
     ],
     [
      "数据规模与模型成果",
      "Dataset and model outputs"
     ]
    ],
    "keywords": [
     [
      "招聘文本",
      "Job postings"
     ],
     [
      "ESG 分类",
      "ESG classification"
     ],
     [
      "大模型辅助标注",
      "LLM-assisted labeling"
     ],
     [
      "FinBERT 微调",
      "FinBERT fine-tuning"
     ]
    ]
   },
   "sources": [
    [
     "标注流程示例",
     "Annotation example",
     "articles/esg-labeling/"
    ]
   ]
  },
  {
   "project": "finance",
   "title": [
    "基于自然语言处理与深度学习的金融文本分析及多因子预测",
    "Financial text analysis and multifactor forecasting with NLP and deep learning"
   ],
   "category": [
    "独立研究项目",
    "Independent research project"
   ],
   "role": [
    "核心参与人",
    "Core contributor"
   ],
   "points": [
    [
     [
      "多源数据融合",
      "Combining text and time series"
     ],
     [
      "我用主题建模提取房地产新闻的语义特征，将新闻主题与结构化金融时间序列按日期对齐，再将两类数据共同输入模型。",
      "I used topic modeling to extract semantic features from real estate news. I aligned news topics with structured financial time series by date and fed both data sources into the same model."
     ]
    ],
    [
     [
      "多因子预测",
      "Multifactor forecasting"
     ],
     [
      "我构建、训练并评估基于长短期记忆网络（LSTM）的多因子预测模型。通过逐段对照新闻主题与同期股价走势，我分析了哪些时期报道重点的变化与股价波动同时出现。",
      "I built, trained and evaluated a multifactor forecasting model using a long short-term memory network (LSTM). I compared news topics and stock prices period by period to identify when shifts in coverage coincided with changes in prices."
     ]
    ]
   ],
   "detail": {
    "id": "finance",
    "from": "2023-05",
    "to": "2024-03",
    "kind": [
     "金融时序",
     "Financial modeling"
    ],
    "title": [
     "房地产新闻主题与股价波动",
     "Real estate news and stock price movements"
    ],
    "sub": [
     "香港理工大学 · 金融文本分析",
     "PolyU · Financial text analysis"
    ],
    "desc": [
     "房地产报道的关注点会随时间变化。研究希望把新闻主题与同期市场数据放在同一时间轴上，考察新闻语义与股价波动的动态关联。",
     "The focus of real estate reporting changes over time. We aligned news topics with market observations to study how shifts in coverage coincided with stock price movements."
    ],
    "body": [
     [
      "作为香港理工大学项目的核心参与人，我负责新闻文本的特征提取、多因子预测模型开发、训练和性能评估。",
      "As a core contributor at The Hong Kong Polytechnic University, I extracted features from news articles and developed, trained and evaluated a multifactor forecasting model."
     ],
     [
      "我对房地产报道进行主题建模，提取反映各时期报道重点的语义特征，再与结构化金融时间序列按时间对齐，输入长短期记忆网络（LSTM）。",
      "I used topic modelling to capture changes in real estate coverage over time. I aligned the resulting semantic features with structured financial time series and used both as inputs to a long short-term memory (LSTM) network."
     ],
     [
      "完成新闻文本与市场数据的联合建模及预测性能评估。得到的主题特征序列可与同期股价走势逐段对照，用来分析哪些时期出现了关注点变化与股价波动并存的现象。",
      "I trained and evaluated a joint forecasting model. The time-indexed topic features allow period-by-period comparisons with prices, highlighting intervals when coverage and market volatility changed together."
     ]
    ],
    "tags": [
     "NLP",
     "Topic modeling",
     "LSTM"
    ],
    "metrics": [
     [
      "2",
      "联合建模的数据来源",
      "Data sources modelled together"
     ]
    ],
    "repositoryUrl": null,
    "links": [],
    "group": "studies",
    "image": 17,
    "area": "ml",
    "projectSections": [
     [
      "个人职责",
      "My role"
     ],
     [
      "技术方法 · 从新闻主题到时序特征",
      "Method · Turning topics into time series"
     ],
     [
      "模型与分析成果",
      "Model and analysis outputs"
     ]
    ],
    "keywords": [
     [
      "房地产新闻",
      "Real estate news"
     ],
     [
      "股价波动",
      "Stock price movements"
     ],
     [
      "主题建模",
      "Topic modeling"
     ],
     [
      "LSTM",
      "LSTM"
     ]
    ]
   }
  },
  {
   "project": "wsi",
   "title": [
    "基于迁移学习的全视野病理切片（WSI）图像块分类",
    "Transfer learning for classifying patches from whole-slide pathology images"
   ],
   "category": [
    "国家级项目",
    "National research project"
   ],
   "role": [
    "参与人",
    "Contributor"
   ],
   "points": [
    [
     [
      "视觉特征与迁移学习",
      "Visual features and transfer learning"
     ],
     [
      "我开发了全视野病理切片自动分析系统，负责图像预处理、视觉特征提取、迁移学习模型训练与性能评估。",
      "I developed an automated system for analyzing whole-slide images (WSIs). I preprocessed the images, extracted visual features, trained a classifier using transfer learning and evaluated its performance."
     ]
    ],
    [
     [
      "图像块自动分级",
      "Patch-level grading"
     ],
     [
      "为保留同一切片各区域的差异，我按中性粒细胞密度将 **5 万余个病理图像块**分为三个等级。模型在图像块三级分类任务上的准确率为 **96%**。评估范围限于图像块，未评估整张切片或患者层面的诊断准确率。",
      "To preserve regional differences within each slide, I graded **more than 50,000 pathology image patches** by neutrophil density. The model achieved **96% accuracy** on the three-class patch task. The evaluation covered individual patches only. It did not measure diagnostic accuracy for whole slides or patients."
     ]
    ]
   ],
   "detail": {
    "id": "wsi",
    "from": "2022-03",
    "to": "2023-04",
    "kind": [
     "医学视觉",
     "Medical imaging"
    ],
    "title": [
     "全视野病理切片的图像块分级",
     "Grading image patches from whole-slide scans"
    ],
    "sub": [
     "复旦大学 · 博士后 · 计算机视觉",
     "Fudan University · Postdoc · Computer vision"
    ],
    "desc": [
     "一张全视野病理切片（WSI）中，不同区域的中性粒细胞密度可能差异很大。复旦大学的医学影像研究需要保留这种局部差异，并对大量图像块进行一致分级。",
     "Neutrophil density can vary widely across a whole-slide image (WSI). This medical imaging study at Fudan University needed consistent grading across many patches while preserving local variation."
    ],
    "body": [
     [
      "负责开发全视野病理切片自动分析系统，承担图像预处理、视觉特征提取、模型训练与性能评估。",
      "I developed an automated system for analyzing whole-slide pathology images. I handled image preprocessing, visual feature extraction, model training and performance evaluation."
     ],
     [
      "以局部图像块为分析单元，用迁移学习训练分类模型。模型根据每个图像块中的中性粒细胞密度预测三个等级之一，保留同一切片不同区域的分级结果。",
      "I trained a classifier through transfer learning with individual patches as the unit of analysis. It assigns each patch to one of three neutrophil density grades, retaining regional variation across the slide."
     ],
     [
      "完成 5 万余个病理图像块的自动分级，模型在图像块三级分类任务上的准确率达到 96%。评估范围限于图像块，不能据此推断整张切片或患者层面的诊断准确率。",
      "The system graded more than 50,000 pathology image patches and achieved 96% accuracy on the three-class patch task. This evaluation does not establish diagnostic accuracy for whole slides or patients."
     ]
    ],
    "tags": [
     "WSI",
     "Transfer learning",
     "Computer vision"
    ],
    "metrics": [
     [
      "50,000+",
      "图像块",
      "Patches"
     ],
     [
      "3",
      "密度等级",
      "Density grades"
     ],
     [
      "96%",
      "图像块分类准确率",
      "Patch accuracy"
     ]
    ],
    "repositoryUrl": null,
    "links": [],
    "group": "studies",
    "image": 8,
    "area": "ml",
    "projectSections": [
     [
      "个人职责",
      "My role"
     ],
     [
      "技术方法 · 局部图像块分级",
      "Method · Local patch grading"
     ],
     [
      "实验结果 · 三级分类准确率 96%",
      "Results · 96% three-class accuracy"
     ]
    ],
    "keywords": [
     [
      "全视野病理切片",
      "Whole-slide images"
     ],
     [
      "中性粒细胞密度",
      "Neutrophil density"
     ],
     [
      "图像块分级",
      "Patch grading"
     ],
     [
      "迁移学习",
      "Transfer learning"
     ]
    ]
   },
   "additionalStudies": [
    {
     "id": "spectra",
     "title": [
      "从质谱推断分子结构",
      "From mass spectra to molecular structures"
     ],
     "desc": [
      "质谱记录了分子产生的谱峰，SMILES 则用一串符号描述分子结构。我研究如何让模型从谱峰序列生成候选分子的 SMILES 表示。",
      "A mass spectrum records peaks produced by a molecule. A SMILES string describes its structure. I studied how to generate candidate SMILES strings from a sequence of spectral peaks."
     ],
     "sub": [
      "博士后 · 质谱序列建模",
      "Postdoc · Mass spectral sequence modeling"
     ],
     "kind": [
      "博士后研究",
      "Postdoctoral research"
     ],
     "tags": [
      "Transformer",
      "Seq2Seq"
     ],
     "body": [
      [
       "在复旦大学做博士后期间，我将质谱与分子结构数据配对，构建 SMILES 词表，为 Seq2Seq 和 Transformer 两套模型分别编写训练与预测脚本。",
       "During my postdoctoral research at Fudan University, I paired mass spectra with molecular structures, built a SMILES vocabulary and wrote training and prediction scripts for Seq2Seq and Transformer models."
      ],
      [
       "将质谱与对应分子记录配对，分别处理输入谱峰和目标字符串。模型读取质谱序列，逐步预测 SMILES 符号，从而把结构推断转化为序列生成任务。",
       "I paired spectra with molecular records and prepared the input peaks and target strings separately. The models read spectral sequences and predict SMILES tokens in order, framing structure inference as sequence generation."
      ],
      [
       "我公开了两套模型的数据预处理、训练和推理代码，可分别查看谱峰如何编码、候选结构如何生成。分子鉴定准确率仍需实验验证。",
       "I released preprocessing, training and inference code for both models so that others can examine how they encode peaks and generate candidate structures. Molecular identification accuracy still requires experimental validation."
      ]
     ],
     "links": [
      [
       "Transformer 分支",
       "Transformer branch",
       "https://github.com/chengshu228/MassSpectra/tree/transformer",
       "code"
      ],
      [
       "Seq2Seq 分支",
       "Seq2Seq branch",
       "https://github.com/chengshu228/MassSpectra/tree/seq2seq",
       "code"
      ]
     ],
     "metrics": [
      [
       "2",
       "模型实现分支",
       "Model branches"
      ]
     ],
     "from": "2022-07",
     "periodLabel": [
      "模型开发",
      "Model development"
     ],
     "group": "studies",
     "image": 8,
     "projectSections": [
      [
       "复旦大学博士后研究",
       "Postdoctoral research at Fudan University"
      ],
      [
       "技术方法 · 序列到序列预测",
       "Method · Sequence prediction"
      ],
      [
       "研究成果",
       "Research outputs"
      ]
     ],
     "keywords": [
      [
       "质谱",
       "Mass spectrometry"
      ],
      [
       "分子结构",
       "Molecular structure"
      ],
      [
       "SMILES",
       "SMILES"
      ],
      [
       "Seq2Seq",
       "Seq2Seq"
      ],
      [
       "Transformer",
       "Transformer"
      ]
     ],
     "points": [
      [
       [
        "从谱峰到分子结构",
        "From peaks to structures"
       ],
       [
        "我将每条质谱与对应分子的 **SMILES 字符串**配对，用这些样本训练 **Seq2Seq 和 Transformer**。两种模型都能根据谱峰序列逐个生成 SMILES 符号，给出候选分子结构。",
        "I paired each mass spectrum with the **SMILES string** for the corresponding molecule. I trained **Seq2Seq and Transformer** models to read the sequence of peaks and generate candidate structures one SMILES token at a time."
       ]
      ],
      [
       [
        "研究成果",
        "Research outputs"
       ],
       [
        "我公开了两套模型的数据预处理、训练和推理代码，可分别查看谱峰如何编码、候选结构如何生成。分子鉴定准确率仍需实验验证。",
        "I released preprocessing, training and inference code for both models so that others can examine how they encode peaks and generate candidate structures. Molecular identification accuracy still requires experimental validation."
       ]
      ]
     ]
    }
   ]
  },
  {
   "project": "lattice",
   "title": [
    "基于生成式模型与深度学习的复杂物理系统研究",
    "Studying complex physical systems with generative models and deep learning"
   ],
   "role": [
    "核心参与人",
    "Core contributor"
   ],
   "points": [
    [
     [
      "空间结构表征",
      "Spatial representations"
     ],
     [
      "我参与蒙特卡洛模拟，构建二维渗流数据集，设计并比较 **4 种 CNN 架构**，提取空间特征并预测物理参数。通过阈值分类，卷积网络能够定位从局部连通到整体贯通的相变区间。",
      "I helped build a two-dimensional percolation dataset using Monte Carlo simulations. I designed and compared **four CNN architectures** for spatial feature extraction and physical parameter prediction. Threshold-based CNN classifiers identified the transition region where a cluster first spans the lattice."
     ]
    ],
    [
     [
      "生成式模型与鲁棒性",
      "Generative models and robustness"
     ],
     [
      "我构建变分自编码器（VAE）和卷积变分自编码器（cVAE），生成新的渗流结构和扰动样本，评估模型的抗噪性、泛化能力与外推性能。",
      "I built a variational autoencoder (VAE) and a convolutional variational autoencoder (cVAE) to generate new percolation configurations and perturbed samples. I evaluated noise robustness, generalization and extrapolation."
     ]
    ],
    [
     [
      "无监督学习",
      "Unsupervised learning"
     ],
     [
      "我用主成分分析（PCA）和 K-means 聚类研究无标签数据中的临界现象。第一主成分与渗流参数 p 呈显著线性相关，与两个序参量均未呈现显著线性相关性。论文《Machine Learning Percolation Model》于 2021 年在 arXiv 公开，代码于 2022 年发布。",
      "I used principal component analysis (PCA) and K-means clustering to study the transition in unlabeled data. The first principal component showed a statistically significant linear correlation with the percolation parameter p, but no significant linear correlation with either order parameter. We posted “Machine Learning Percolation Model” on arXiv in 2021 and released the code in 2022."
     ]
    ]
   ],
   "sources": [
    [
     "预印本",
     "Preprint",
     "https://arxiv.org/abs/2101.08928"
    ],
    [
     "GitHub",
     "GitHub",
     "https://github.com/chengshu228/Percolation_Model_ML"
    ]
   ],
   "detail": {
    "id": "lattice",
    "title": [
     "二维渗流模型与临界状态识别",
     "Phase transitions in 2D percolation"
    ],
    "sub": [
     "中国科学院大学 · 核心参与人",
     "UCAS · Core contributor"
    ],
    "kind": [
     "科学智能",
     "AI for science"
    ],
    "desc": [
     "二维格点上，占据概率改变到一定程度时，会出现贯穿系统的连通结构。我们研究神经网络能否根据格点图识别这一临界区间，以及在缺少标签时能提取哪些物理信息。",
     "As site occupation increases on a two-dimensional lattice, a spanning cluster emerges. We studied whether networks could identify the transition region from lattice images and what physical information could be extracted without labels."
    ],
    "body": [
     [
      "作为项目核心参与人，我参与构建蒙特卡洛模拟数据集，设计并比较 4 种卷积网络，负责扰动样本生成、抗噪测试和无监督特征分析。",
      "As a core contributor, I helped generate a Monte Carlo dataset, designed and compared four CNN architectures, and worked on perturbed samples, robustness tests and unsupervised feature analysis."
     ],
     [
      "我用卷积网络进行阈值分类和物理参数预测，通过变分自编码器（VAE）与卷积 VAE 生成扰动样本，考察模型对噪声和分布变化的敏感性。另用主成分分析（PCA）和 K-means 检查无标签结构。",
      "I used CNNs for threshold classification and physical parameter prediction. A variational autoencoder (VAE) and a convolutional VAE generated perturbed samples for tests of noise sensitivity and generalization. I also explored unlabelled patterns using PCA and K-means."
     ],
     [
      "基于阈值分类的卷积网络能够定位相变区间。第一主成分与渗流参数 p 呈显著线性相关，与两个序参量均未呈现显著线性相关性。研究预印本于 2021 年公开，代码于 2022 年发布。",
      "Threshold-based CNN classifiers located the transition region. The first principal component showed a statistically significant linear correlation with the percolation parameter p, but no significant linear correlation with either order parameter. The preprint appeared in 2021, and the code was released in 2022."
     ]
    ],
    "tags": [
     "Monte Carlo",
     "CNN",
     "VAE",
     "PCA",
     "K-means"
    ],
    "links": [
     [
      "GitHub · 渗流模型",
      "GitHub · Percolation models",
      "https://github.com/chengshu228/Percolation_Model_ML",
      "code"
     ],
     [
      "预印本",
      "Preprint",
      "https://arxiv.org/abs/2101.08928"
     ]
    ],
    "metrics": [
     [
      "4",
      "对比的 CNN 架构",
      "CNN architectures"
     ],
     [
      "2",
      "变分自编码器类型",
      "VAE variants"
     ]
    ],
    "from": "2020-01",
    "to": "2020-12",
    "group": "studies",
    "image": 14,
    "area": "science",
    "projectSections": [
     [
      "个人职责",
      "My role"
     ],
     [
      "技术方法 · 有监督与无监督对照",
      "Method · Supervised and unsupervised comparisons"
     ],
     [
      "实验结果与公开成果",
      "Findings and public outputs"
     ]
    ],
    "keywords": [
     [
      "二维渗流",
      "2D percolation"
     ],
     [
      "蒙特卡洛模拟",
      "Monte Carlo simulation"
     ],
     [
      "卷积神经网络",
      "CNN"
     ],
     [
      "抗噪测试",
      "Noise robustness"
     ]
    ]
   },
   "dissertation": {
    "id": "thesis",
    "title": [
     "博士论文 · 自然时间序列的机器学习建模",
     "Doctoral dissertation · Machine learning for natural time series"
    ],
    "desc": [
     "太阳黑子、泉流量和地震目录都记录了随时间变化的自然现象，观测尺度和预测目标却各不相同。博士研究关注历史窗口和预测跨度如何影响模型表现。",
     "Sunspots, spring discharge and seismic catalogues describe processes at different scales. My doctoral research examined how much history to use and how far ahead to forecast in each setting."
    ],
    "sub": [
     "中国科学院大学 · 博士研究生",
     "University of Chinese Academy of Sciences · PhD student"
    ],
    "kind": [
     "博士论文",
     "Doctoral dissertation"
    ],
    "tags": [
     "CNN",
     "LSTM",
     "SVR",
     "LaTeX"
    ],
    "body": [
     [
      "我的博士论文《基于机器学习的时间序列分析：以太阳黑子、泉流量和地震预报为例》比较了三类预测任务，考察每类任务需要多长的历史观测记录。",
      "My doctoral dissertation, “Time series analysis based on machine learning: The cases of sunspot, spring discharge and earthquake prediction”, examined how much observational history each forecasting task required."
     ],
     [
      "我用卷积网络和 LSTM 研究太阳活动的时空变化，用多层感知机、LSTM 与支持向量回归比较泉流量预测，并从历史地震目录构建时空特征，开展回溯检验。",
      "I used convolutional networks and LSTMs to study solar activity, compared multilayer perceptrons, LSTMs and support vector regression for spring discharge, and derived spatiotemporal features from historical seismic catalogues for retrospective testing."
     ],
     [
      "太阳黑子实验中，LSTM 与一维卷积组合的预测表现略优于单一模型。南加州地震实验则暴露出过拟合，部分模型在训练集上误差很小，在测试集上误差却明显增大。",
      "The combined LSTM and one-dimensional CNN performed slightly better than either model alone for sunspots. In Southern California, several models fit the training data closely but made much larger errors on held-out earthquake records."
     ]
    ],
    "links": [
     [
      "博士论文 LaTeX 源码",
      "Dissertation LaTeX source",
      "https://github.com/chengshu228/phd-thesis",
      "code"
     ],
     [
      "太阳黑子预测",
      "Sunspots",
      "https://github.com/chengshu228/Sunspot_ANN",
      "code"
     ],
     [
      "龙子祠泉预测代码",
      "Longzici Spring code",
      "https://github.com/chengshu228/Spring_LSTM",
      "code"
     ],
     [
      "地震预测",
      "Earthquakes",
      "https://github.com/chengshu228/Earthquake_LSTM",
      "code"
     ],
     [
      "Google 学术检索",
      "Google Scholar",
      "https://scholar.google.com/scholar?q=%22%E5%9F%BA%E4%BA%8E%E6%9C%BA%E5%99%A8%E5%AD%A6%E4%B9%A0%E7%9A%84%E6%97%B6%E9%97%B4%E5%BA%8F%E5%88%97%E5%88%86%E6%9E%90%EF%BC%9A%E4%BB%A5%E5%A4%AA%E9%98%B3%E9%BB%91%E5%AD%90%E3%80%81%E6%B3%89%E6%B5%81%E9%87%8F%E5%92%8C%E5%9C%B0%E9%9C%87%E9%A2%84%E6%8A%A5%E4%B8%BA%E4%BE%8B%22"
     ]
    ],
    "metrics": [
     [
      "3",
      "时间序列研究案例",
      "Time-series case studies"
     ],
     [
      "6",
      "论文正文章节",
      "Dissertation chapters"
     ]
    ],
    "from": "2018-09",
    "group": "studies",
    "image": 11,
    "area": "science",
    "projectSections": [
     [
      "博士论文与研究问题",
      "Dissertation and research question"
     ],
     [
      "技术方法 · 针对不同时间尺度设计实验",
      "Method · Matching the time scale to the task"
     ],
     [
      "主要研究结果",
      "Key findings"
     ]
    ],
    "availability": [
     "论文题名页署期为 2021 年 12 月。我于 2022 年获博士学位，2023 年 6 月公开 LaTeX 源码。暂无可核实的 DOI。",
     "The dissertation is dated December 2021. I received my PhD in 2022 and released the LaTeX source in June 2023. No DOI has been verified."
    ],
    "citation": {
     "apa": "Cheng, S. (2021). Time series analysis based on machine learning: The cases of sunspot, spring discharge and earthquake prediction [Doctoral dissertation, University of Chinese Academy of Sciences]. GitHub. https://github.com/chengshu228/phd-thesis",
     "bib": "@phdthesis{Cheng2021TimeSeries,\n  author = {Cheng, Shu},\n  title = {{Time series analysis based on machine learning: The cases of sunspot, spring discharge and earthquake prediction}},\n  school = {University of Chinese Academy of Sciences},\n  year = {2021},\n  month = {December},\n  language = {Chinese},\n  url = {https://github.com/chengshu228/phd-thesis}\n}",
     "journal": "Time series analysis based on machine learning: The cases of sunspot, spring discharge and earthquake prediction"
    },
    "role": [
     "博士研究生",
     "PhD student"
    ],
    "points": [
     [
      [
       "时间序列预测",
       "Time-series forecasting"
      ],
      [
       "博士期间，我以**太阳黑子、泉流量和地震目录**为例，比较不同长度的观测记录对预测结果的影响。南加州地震目录的回溯检验则显示，部分模型在训练集上误差很小，在测试集上却出现明显偏差。",
       "During my PhD, I studied how much historical data models needed to forecast **sunspot activity, spring discharge and earthquakes**. In retrospective tests on Southern California earthquake records, some models showed much larger errors on held-out data than on the training set."
      ]
     ],
     [
      [
       "论文与源码",
       "Dissertation and source"
      ],
      [
       "博士论文题名页署期为 **2021 年 12 月**，我于 2022 年获博士学位。**2023 年 6 月**，我公开了论文的 LaTeX 源码，包含研究方法、实验分析与图表。",
       "My dissertation is dated **December 2021**. I received my PhD in 2022 and released the **LaTeX source in June 2023**, including the methods, experimental analyses and figures."
      ]
     ]
    ],
    "sourceReleased": "2023-06",
    "to": "2022-01",
    "keywords": [
     [
      "自然时间序列",
      "Natural time series"
     ],
     [
      "太阳黑子",
      "Sunspots"
     ],
     [
      "龙子祠泉",
      "Longzici Spring"
     ],
     [
      "泉流量预测",
      "Spring discharge forecasting"
     ],
     [
      "地震预报",
      "Earthquake prediction"
     ],
     [
      "LSTM",
      "LSTM"
     ]
    ]
   },
   "doctoralStudies": [
    {
     "id": "fault",
     "title": [
      "断层反演与地震序列建模",
      "Fault inversion and earthquake sequence modeling"
     ],
     "desc": [
      "测站位移反映地表的空间变形，地震目录记录地震发生的时间和位置。我用前者反演断层参数，用后者研究地震活动的时间依赖性。",
      "I used the spatial pattern of station displacements to infer fault parameters and historical earthquake catalogues to study how seismic activity changes over time."
     ],
     "sub": [
      "博士研究生 · 固体地球物理学",
      "PhD student · Solid Earth Geophysics"
     ],
     "kind": [
      "博士研究",
      "Doctoral research"
     ],
     "tags": [
      "CNN",
      "LSTM",
      "地球物理"
     ],
     "body": [
      [
       "在中国科学院大学读博期间，我独立编写了断层反演和地震序列分析两套研究代码，分别处理测站位移数据和历史地震目录，完成特征提取、模型训练和结果可视化。",
       "During my PhD at the University of Chinese Academy of Sciences, I wrote two codebases for fault inversion and earthquake sequence analysis. I processed station displacements and historical earthquake catalogs, extracted features, trained the models and visualized the results."
      ],
      [
       "在反演任务中，用卷积神经网络学习测站位移分布与断层参数的关系。在时序任务中，按区域筛选和合并历史目录，生成地震活动特征，再用 LSTM 分析其时间依赖。",
       "For inversion, I used CNNs to relate the spatial pattern of station displacements to fault parameters. For time-series modelling, I filtered and merged regional catalogues, computed seismicity features and used LSTMs to examine temporal dependencies."
      ],
      [
       "公开两个代码仓库，目录处理覆盖南加州、日本和川滇三个区域。相关川滇合作研究中，按 80% 训练、20% 测试划分，2010 至 2019 年 6 级及以上地震的回溯检验 R 评分为 0.407。该结果限定于这项历史检验。",
       "I published two repositories covering catalogue analysis in Southern California, Japan and Sichuan–Yunnan. In a related collaborative Sichuan–Yunnan study, an 80/20 train–test split yielded an R score of 0.407 for retrospective tests of magnitude 6 or larger events from 2010 to 2019. This score applies to that historical evaluation."
      ]
     ],
     "links": [
      [
       "断层反演代码",
       "Fault inversion code",
       "https://github.com/chengshu228/Fault_Inverse_CNN",
       "code"
      ],
      [
       "地震序列建模代码",
       "Earthquake sequence code",
       "https://github.com/chengshu228/Earthquake_LSTM",
       "code"
      ]
     ],
     "metrics": [
      [
       "2",
       "公开代码仓库",
       "Public repositories"
      ],
      [
       "3",
       "地震目录研究区域",
       "Catalogue regions"
      ]
     ],
     "from": "2022-07",
     "to": "2022-10",
     "periodLabel": [
      "代码更新",
      "Code updates"
     ],
     "group": "studies",
     "image": 6,
     "projectSections": [
      [
       "博士期间的研究工作",
       "My doctoral research"
      ],
      [
       "技术方法 · 空间反演与时序建模",
       "Method · Spatial inversion and sequence modelling"
      ],
      [
       "代码与研究结果",
       "Code and research findings"
      ]
     ],
     "keywords": [
      [
       "断层反演",
       "Fault inversion"
      ],
      [
       "地震目录",
       "Earthquake catalogs"
      ],
      [
       "CNN",
       "CNN"
      ],
      [
       "LSTM",
       "LSTM"
      ],
      [
       "回溯检验",
       "Retrospective testing"
      ]
     ],
     "points": [
      [
       [
        "断层反演",
        "Fault inversion"
       ],
       [
        "我用卷积神经网络（CNN）学习测站位移的空间分布与断层参数之间的关系，从地表形变观测中反演断层参数。",
        "I trained a convolutional neural network (CNN) to infer fault parameters from the spatial pattern of ground displacement recorded at monitoring stations."
       ]
      ],
      [
       [
        "地震序列建模",
        "Earthquake sequence modeling"
       ],
       [
        "我整理了**南加州、日本和川滇**的历史地震目录，用 LSTM 分析地震活动的时间依赖性。在川滇合作研究中，我们用 80% 的数据训练、20% 的数据测试，对 2010 至 2019 年 6 级及以上地震进行回溯检验，R 评分为 **0.407**。",
        "I compiled earthquake catalogs for **Southern California, Japan and the Sichuan–Yunnan region** and used LSTMs to study how seismic activity depends on past events. In a collaborative study of Sichuan–Yunnan, we used an 80/20 training and test split. The retrospective test for earthquakes of magnitude 6 or greater in 2010–2019 yielded an R score of **0.407**."
       ]
      ]
     ]
    },
    {
     "id": "nlp",
     "title": [
      "用自然语言处理分析公众评论",
      "Analyzing public comments with natural language processing"
     ],
     "desc": [
      "公众在中文评论中集中讨论哪些话题？不同类别的评论呈现出怎样的情感分布？我结合主题建模和情感分析，分别研究这两个问题。",
      "Which topics recur in Chinese public comments, and how does sentiment vary across categories? I used topic modeling and sentiment analysis to examine these questions."
     ],
     "sub": [
      "博士研究生 · 主题建模与情感分析",
      "PhD student · Topic modeling and sentiment analysis"
     ],
     "kind": [
      "博士研究",
      "Doctoral research"
     ],
     "tags": [
      "Jieba",
      "LDA",
      "Gensim",
      "SnowNLP"
     ],
     "body": [
      [
       "在中国科学院大学读博期间，我整理了中文公众评论，编写了合并数据、中文分词、主题建模、情感打分和结果可视化的脚本，既可分析全部语料，也可按类别比较。",
       "During my PhD at the University of Chinese Academy of Sciences, I compiled Chinese public comments and wrote scripts for merging data, segmenting text, modeling topics, scoring sentiment and visualizing results. I analyzed the full collection and compared categories."
      ],
      [
       "我用 Jieba 分词，将每条评论转换为词频向量，再用潜在狄利克雷分配（LDA）提取主题。我用前 80% 的语料训练模型，在余下 20% 上比较 1 至 9 个主题的模型困惑度。另用 SnowNLP 对每条评论进行情感打分。",
       "I segmented comments with Jieba, converted them into word-count vectors and fitted latent Dirichlet allocation (LDA) models with one to nine topics. I trained on the first 80% of the corpus and compared perplexity on the remaining 20%. I used SnowNLP separately to score each comment’s sentiment."
      ],
      [
       "我公开了比较主题数、提取关键词、绘制词云和展示整体及分组情感分布的代码。困惑度用于比较不同主题模型在留出语料上的表现，情感得分分布则描述不同类别评论的情感倾向。",
       "I released code for comparing topic counts, extracting keywords, generating word clouds and plotting overall and group-level sentiment distributions. Perplexity evaluates topic models on held-out text. The sentiment scores describe how the comments vary across categories."
      ]
     ],
     "links": [
      [
       "评论分析代码",
       "Comment analysis code",
       "https://github.com/chengshu228/Computational_Communication_NLP",
       "code"
      ]
     ],
     "metrics": [
      [
       "1–9",
       "候选主题数",
       "Topic counts tested"
      ],
      [
       "80/20",
       "困惑度实验的数据划分",
       "Train/test split for perplexity"
      ]
     ],
     "from": "2022-07",
     "periodLabel": [
      "代码公开",
      "Code released"
     ],
     "group": "studies",
     "image": 13,
     "projectSections": [
      [
       "博士期间的研究工作",
       "My doctoral research"
      ],
      [
       "技术方法 · 主题数选择与情感统计",
       "Method · Topic selection and sentiment scoring"
      ],
      [
       "分析成果",
       "Analysis outputs"
      ]
     ],
     "keywords": [
      [
       "自然语言处理",
       "Natural language processing"
      ],
      [
       "主题建模",
       "Topic modeling"
      ],
      [
       "情感分析",
       "Sentiment analysis"
      ],
      [
       "Jieba",
       "Jieba"
      ],
      [
       "LDA",
       "LDA"
      ],
      [
       "Gensim",
       "Gensim"
      ],
      [
       "SnowNLP",
       "SnowNLP"
      ]
     ],
     "points": [
      [
       [
        "主题建模",
        "Topic modeling"
       ],
       [
        "我用 Jieba 对中文评论分词，再用潜在狄利克雷分配（LDA）提取讨论主题。我用前 **80%** 的语料训练模型，在余下的 **20%** 上比较主题数从 **1 到 9** 时的困惑度。",
        "I segmented Chinese comments with Jieba and used latent Dirichlet allocation (LDA) to identify discussion topics. I trained models with **one to nine topics** on the first **80%** of the comments and compared their perplexity on the remaining **20%**."
       ]
      ],
      [
       [
        "情感分析与可视化",
        "Sentiment analysis and visualization"
       ],
       [
        "我用 SnowNLP 为每条评论计算情感得分，比较全部评论和不同类别评论的情感分布，并公开了提取关键词、绘制词云和展示情感分布的代码。",
        "I scored each comment with SnowNLP and compared the overall sentiment distribution with those of individual categories. I released code for extracting keywords, generating word clouds and plotting sentiment distributions."
       ]
      ]
     ]
    }
   ]
  }
 ],
 "research": [
  {
   "id": "review",
   "from": "2026",
   "kind": [
    "已录用",
    "Accepted"
   ],
   "title": [
    "供水管网智能泄漏检测的挑战与研究方向",
    "AI-Based Leak Detection in Water Distribution Systems: A Review of Challenges and Future Directions"
   ],
   "sub": [
    "第一作者 · Journal of Pipeline Systems Engineering and Practice",
    "First author · Journal of Pipeline Systems Engineering and Practice"
   ],
   "desc": [
    "综述纳入 179 篇同行评议研究，分析数据稀缺、噪声干扰与多源不确定性如何影响 AI 泄漏检测从实验室走向真实供水管网。",
    "A systematic review of 179 peer-reviewed studies examines why AI leak detectors can lose reliability when they move from the lab to operating water networks."
   ],
   "body": [
    [
     "我们按照 PRISMA 流程，检索 Web of Science 核心合集和 Scopus 中 2015 年 1 月至 2026 年 5 月的研究，并向前、向后追踪引文。最终纳入 179 篇同行评议文献，覆盖水力仿真、实验管网和实际运行的供水系统。",
     "Following PRISMA, we searched the Web of Science Core Collection and Scopus for work published from January 2015 through May 2026. We also traced references and citing papers. The final set comprised 179 peer-reviewed studies using hydraulic simulations, laboratory rigs or operating water networks."
    ],
    [
     "模型从实验室转到现场后，性能下降的幅度取决于管网和工况。真实泄漏样本少，管网也可能缺乏正常运行的历史基线。用水需求的变化会改变压力和流量，背景噪声会掩盖微弱的漏水声。管材、运行方式和水力模型假设又会引入额外的不确定性。",
     "The drop in performance depends on the network and its operating conditions. Real leaks are sparsely labelled, and utilities may lack a reliable history of normal operation. Demand changes alter pressure and flow, while background noise can mask faint leak sounds. Pipe materials, operating practices and assumptions in hydraulic models introduce further uncertainty."
    ]
   ],
   "tags": [
    "Systematic review",
    "PRISMA",
    "Leak detection",
    "Transfer learning"
   ],
   "metrics": [
    [
     "179",
     "纳入研究",
     "Studies included"
    ],
    [
     "138",
     "来自数据库检索",
     "From database searches"
    ],
    [
     "41",
     "来自引文追踪",
     "From citation tracking"
    ]
   ],
   "repositoryUrl": null,
   "links": [
    [
     "综述附表 S1–S8",
     "Review tables S1–S8",
     "https://github.com/chengshu228/Challenges-in-Leak-Detection",
     "title"
    ],
    [
     "Google 学术检索",
     "Google Scholar",
     "https://scholar.google.com/scholar?q=%22AI-Based%20Leak%20Detection%20in%20Water%20Distribution%20Systems%3A%20A%20Review%20of%20Challenges%20and%20Future%20Directions%22"
    ],
    [
     "Crossref 检索",
     "Search Crossref",
     "https://search.crossref.org/search/works?q=10.1061%2FJPSEA2%2FPSENG-2298"
    ]
   ],
   "group": "papers",
   "image": 5,
   "area": "misc",
   "question": [
    "为什么在实验室里能准确识别泄漏的模型，到了真实供水管网却容易漏报或误报？",
    "Why can a leak detector that works in the lab miss leaks or raise false alarms in an operating water network?"
   ],
   "abstract": [
    "我们按照 PRISMA 流程，检索 Web of Science 核心合集和 Scopus 中 2015 年 1 月至 2026 年 5 月的研究，并向前、向后追踪引文。最终纳入 179 篇同行评议文献，覆盖水力仿真、实验管网和实际运行的供水系统。",
    "Following PRISMA, we searched the Web of Science Core Collection and Scopus for work published from January 2015 through May 2026. We also traced references and citing papers. The final set comprised 179 peer-reviewed studies using hydraulic simulations, laboratory rigs or operating water networks."
   ],
   "findings": [
    "模型从实验室转到现场后，性能下降的幅度取决于管网和工况。真实泄漏样本少，管网也可能缺乏正常运行的历史基线。用水需求的变化会改变压力和流量，背景噪声会掩盖微弱的漏水声。管材、运行方式和水力模型假设又会引入额外的不确定性。",
    "The drop in performance depends on the network and its operating conditions. Real leaks are sparsely labelled, and utilities may lack a reliable history of normal operation. Demand changes alter pressure and flow, while background noise can mask faint leak sounds. Pipe materials, operating practices and assumptions in hydraulic models introduce further uncertainty."
   ],
   "availability": [
    "2026 年已录用，正在校样。ASCE 已分配 DOI，公开检索和 DOI 跳转可能稍后生效。",
    "Accepted in 2026 and now at proof stage. ASCE has assigned a DOI. The DOI link and public indexes may take time to update."
   ],
   "authors": [
    "程术（Shu Cheng）、Moez Louati",
    "Shu Cheng and Moez Louati"
   ],
   "doi": "10.1061/JPSEA2/PSENG-2298",
   "sections": [
    {
     "heading": [
      "从发现泄漏到确定开挖点",
      "From raising an alarm to choosing where to excavate"
     ],
     "text": [
      "判断是否泄漏、缩小疑似区域、找准开挖点，以及估计漏口大小和类型，是四个不同的任务。一个模型即使能准确报警，也未必能指出该挖哪段路。比较检测模型时要看误报和漏报，比较定位模型时还要看距离误差。",
      "Detecting a leak, narrowing the search area, pinpointing an excavation site and estimating leak size or type are four distinct tasks. A reliable alarm may still leave a crew unsure where to dig. Detection calls for measures of false alarms and missed events. Localization also requires a measure of distance error."
     ]
    },
    {
     "heading": [
      "怎样比较不同研究的结果",
      "How to compare results across studies"
     ],
     "text": [
      "先看传感器测量的是压力、流量还是声学信号，再看测试数据来自仿真、实验平台还是真实管网。由于传感器布置、管网结构和验证方法差异很大，我们按任务和观测条件比较代表性研究，没有把各篇论文的准确率合并成一个总分。",
      "We first distinguish pressure, flow and acoustic measurements, then separate simulated data from laboratory and field observations. Sensor placement, network layout and validation protocols vary substantially. We therefore compare studies by task and measurement conditions without pooling their accuracy scores."
     ]
    },
    {
     "heading": [
      "如何提高现场可靠性",
      "Improving reliability in the field"
     ],
     "text": [
      "供水单位可以先用本地运行数据校准已有模型，再用少量真实漏损样本做迁移学习。综述还讨论了用贝叶斯方法随观测更新风险估计，以及用深度强化学习探索主动控漏。对运维人员而言，报警依据和不确定性有助于决定先到哪里排查。",
      "Utilities can adapt an existing model to local operating data and use transfer learning when few labelled leaks are available. The review also examines Bayesian updating for adaptive risk estimates and deep reinforcement learning for proactive water loss management. Explaining the evidence and uncertainty behind an alert can help crews prioritize inspections."
     ]
    },
    {
     "heading": [
      "8 张文献补充表",
      "Eight supplementary tables"
     ],
     "text": [
      "S1–S2 整理支持向量机和树模型，S3–S6 分别整理人工神经网络、卷积神经网络、循环神经网络和图神经网络。S7 关注如何引入物理约束，S8 关注如何把模型迁移到新的数据或管网。",
      "S1–S2 cover support vector machines and tree models. S3–S6 cover artificial, convolutional, recurrent and graph neural networks, respectively. S7 focuses on physics-informed neural networks, and S8 on transfer learning across datasets or networks."
     ]
    }
   ],
   "citation": {
    "apa": "Cheng, S., & Louati, M. (in press). AI-based leak detection in water distribution systems: A review of challenges and future directions. Journal of Pipeline Systems Engineering and Practice. https://doi.org/10.1061/JPSEA2/PSENG-2298",
    "bib": "@article{ChengLouatiLeakDetection,\n  author = {Cheng, Shu and Louati, Moez},\n  title = {{AI}-Based Leak Detection in Water Distribution Systems: A Review of Challenges and Future Directions},\n  journal = {Journal of Pipeline Systems Engineering and Practice},\n  year = {in press},\n  doi = {10.1061/JPSEA2/PSENG-2298}\n}",
    "journal": "Journal of Pipeline Systems Engineering and Practice"
   },
   "background": [
    "实验管网中的泄漏位置和流量可以控制。实际管网里，用水高峰、泵阀切换与背景噪声都可能改变传感器读数。",
    "On a test rig, researchers control where and how much water escapes. In an operating network, demand peaks, valve operations and background noise can also change sensor readings."
   ],
   "contribution": [
    "作为第一作者，我梳理了从传统机器学习到深度学习的泄漏检测方法，比较各研究的传感器配置、样本来源和验证条件，并整理了 8 张可检索的文献补充表。",
    "As first author, I reviewed classical and deep learning methods, compared sensor configurations, data sources and validation settings, and organized the evidence into eight supplementary tables."
   ],
   "method": [
    "我把研究按检测、区域定位、漏点精确定位和漏损特征估计分类，再分别比较仿真、实验平台和现场数据上的表现。数据库筛选纳入 138 篇，引文追踪补充 41 篇。",
    "I grouped the evidence by detection, area localization, pinpointing and leak characterization, then compared simulation, laboratory and field studies within each task. Database screening identified 138 studies and citation tracking added 41."
   ],
   "innovation": [
    "把模型结果与实际维修决策对应起来。能触发报警的模型未必能确定开挖位置，因此分别考察误报、漏报和定位误差，并追溯数据稀缺与传感噪声对这些指标的影响。",
    "I linked each evaluation measure to a maintenance decision. An alarm alone may leave an excavation site uncertain. I therefore distinguished false alarms and missed events from localization error and examined how data scarcity and sensor noise affect each measure."
   ],
   "keywords": [
    [
     "供水管网泄漏",
     "Water network leaks"
    ],
    [
     "PRISMA",
     "PRISMA"
    ],
    [
     "数据稀缺",
     "Data scarcity"
    ],
    [
     "传感器噪声",
     "Sensor noise"
    ]
   ],
   "publicationsOnly": true,
   "doiStatus": "pending"
  },
  {
   "id": "transfer",
   "from": "2026",
   "kind": [
    "在审",
    "Under review"
   ],
   "title": [
    "从水力仿真到高层建筑现场的泄漏检测",
    "A Transfer Learning-Based Leak Detection Solution for Field Application in High-Rise Building Water Networks"
   ],
   "sub": [
    "第一作者 · 迁移学习",
    "First author · Transfer learning"
   ],
   "desc": [
    "用少量现场标注数据微调仿真预训练模型，在开阀和关阀工况下，现场检测 F1 均超过 0.90。",
    "Fine-tuning a simulation-trained model with limited field labels yielded field F1 scores above 0.90 under both open- and closed-valve conditions."
   ],
   "body": [
    [
     "我用水力仿真数据预训练一维卷积网络，对比不同网络层的冻结和微调策略，评估仿真中学到的特征能否迁移到真实建筑。",
     "I pretrained a 1D CNN on hydraulic simulations and compared layer-freezing and fine-tuning strategies to evaluate how well learned features transfer to a real building."
    ]
   ],
   "tags": [
    "Sim-to-Real",
    "1D-CNN"
   ],
   "metrics": [
    [
     "2",
     "阀门工况",
     "Valve conditions"
    ],
    [
     ">0.90",
     "两种工况的现场 F1",
     "Field F1 in both settings"
    ]
   ],
   "repositoryUrl": null,
   "links": [
    [
     "Google 学术检索",
     "Google Scholar",
     "https://scholar.google.com/scholar?q=%22A%20Transfer%20Learning-Based%20Leak%20Detection%20Solution%20for%20Field%20Application%20in%20High-Rise%20Building%20Water%20Networks%22"
    ],
    [
     "Crossref 检索",
     "Search Crossref",
     "https://search.crossref.org/search/works?q=A%20Transfer%20Learning-Based%20Leak%20Detection%20Solution%20for%20Field%20Application%20in%20High-Rise%20Building%20Water%20Networks"
    ]
   ],
   "group": "papers",
   "image": 9,
   "area": "misc",
   "question": [
    "现场标注有限时，水力仿真中学到的泄漏特征能否迁移到真实高层建筑？",
    "Can leak signatures learned in simulation transfer to a real high-rise building with few labelled examples?"
   ],
   "abstract": [
    "先用水力仿真产生的信号预训练一维卷积网络，再用少量现场数据微调。实验比较冻结不同网络层的策略，并将开阀与关阀两种工况分开评估。",
    "A one-dimensional convolutional network was pretrained on hydraulic simulations and adapted with a small labelled field dataset. Experiments varied which layers were frozen and evaluated the valve-open and valve-closed conditions separately."
   ],
   "findings": [
    "在受测高层建筑中，开阀和关阀两种工况的现场泄漏检测 F1 均超过 0.90。实验验证了少量现场样本可用于适配仿真模型，换到其他管网后仍需独立验证。",
    "Field F1 exceeded 0.90 with the valve open and with it closed in the high-rise building tested. The experiment showed that limited local labels could adapt the simulation-trained model at this site. Other networks require independent validation."
   ],
   "availability": [
    "稿件在审，暂无可核实的 DOI 或公开全文。引用时请注明在审状态。",
    "This manuscript is under review. No DOI or public full text has been verified. The citation identifies it as a submitted manuscript."
   ],
   "background": [
    "真实楼宇中的漏损很少有完整记录，也很难在有人居住时反复制造泄漏。仿真可以提供标签，现场管材、用水习惯和边界条件却会改变信号。",
    "Few leaks in occupied buildings are fully documented, and deliberate repeats are difficult. Simulations provide labelled cases, but pipe materials, water use and boundary conditions change the signals seen in the field."
   ],
   "contribution": [
    "作为第一作者，我设计了仿真预训练与现场微调实验，搭建一维卷积网络，并比较不同参数冻结策略在两种阀门工况下的表现。",
    "As first author, I designed the simulation-to-field experiments, built the one-dimensional convolutional network and compared layer-freezing strategies under both valve conditions."
   ],
   "method": [
    "先用水力仿真序列学习泄漏特征，再固定部分网络层，只用有限的现场标注调整其余参数。分别计算开阀和关阀时的 F1，检查模型能否同时控制误报与漏报。",
    "I pretrained the network on hydraulic time series, froze selected layers and updated the remaining weights with limited field labels. I calculated F1 separately with the valve open and closed to assess the balance between precision and recall."
   ],
   "innovation": [
    "将“哪些特征可以沿用”和“哪些特征需要现场校准”转化为可对照的分层微调实验。按阀门状态分别报告性能，使单一工况下的失效不会被平均值掩盖。",
    "I varied which layers were updated to test which learned features could transfer and which needed local calibration. Reporting the two valve states separately makes failures in one setting visible."
   ],
   "authors": [
    "程术（Shu Cheng）、Oussama Choura、Moez Louati",
    "Shu Cheng, Oussama Choura and Moez Louati"
   ],
   "citation": {
    "apa": "Cheng, S., Choura, O., & Louati, M. (2026). A transfer learning-based leak detection solution for field application in high-rise building water networks [Manuscript submitted for publication].",
    "bib": "@unpublished{Cheng2026Transfer,\n  author = {Cheng, Shu and Choura, Oussama and Louati, Moez},\n  title = {{A Transfer Learning-Based Leak Detection Solution for Field Application in High-Rise Building Water Networks}},\n  year = {2026},\n  note = {Manuscript submitted for publication, under review}\n}",
    "journal": "A transfer learning-based leak detection solution for field application in high-rise building water networks"
   },
   "sections": [
    {
     "heading": [
      "如何判断迁移是否有效",
      "How to tell whether transfer helps"
     ],
     "text": [
      "仿真样本可以反复生成，现场标签却很有限。实验将预训练得到的特征保留到不同网络层，再用相同的现场任务检验。分开报告开阀和关阀的结果，可以检查模型是否只在一种水力边界下有效。",
      "Simulated leaks can be repeated much more easily than field tests. The experiments varied how many pretrained layers were kept fixed for the same field task. Separate scores for open and closed valves show whether the detector works under both hydraulic conditions."
     ]
    }
   ],
   "keywords": [
    [
     "高层建筑泄漏检测",
     "High-rise leak detection"
    ],
    [
     "水力仿真",
     "Hydraulic simulation"
    ],
    [
     "1D-CNN",
     "1D-CNN"
    ],
    [
     "迁移学习",
     "Transfer learning"
    ]
   ]
  },
  {
   "id": "fusion",
   "from": "2026",
   "kind": [
    "在审",
    "Under review"
   ],
   "title": [
    "压力信号能否独立完成高层建筑泄漏检测？",
    "Beyond Multimodal Fusion: The Cost-Effectiveness of Single Signals for Leak Detection in High-Rise Buildings"
   ],
   "sub": [
    "第一作者 · 多模态感知",
    "First author · Multimodal sensing"
   ],
   "desc": [
    "关阀实验中，单压力信号 F1 达到 0.9851，增加流量信号后达到 0.9924。",
    "With the valve closed, pressure alone reached an F1 score of 0.9851. Adding flow raised it to 0.9924."
   ],
   "body": [
    [
     "我用多模态卷积神经网络比较压力、振动和流量的单信号与融合方案。单压力模型的关阀分类准确率为 97.53%，实验量化了额外传感器带来的检测收益。",
     "I used a multimodal CNN to compare pressure, vibration and flow both individually and in combination. The pressure-only model achieved 97.53% accuracy with the valve closed, helping quantify the benefit of extra sensors."
    ]
   ],
   "tags": [
    "MCNN",
    "Sensor fusion"
   ],
   "metrics": [
    [
     "0.9851",
     "关阀 · 压力 F1",
     "Pressure F1, valve closed"
    ],
    [
     "0.9924",
     "关阀 · 压力与流量 F1",
     "Pressure + flow F1, valve closed"
    ]
   ],
   "repositoryUrl": null,
   "links": [
    [
     "Google 学术检索",
     "Google Scholar",
     "https://scholar.google.com/scholar?q=%22Beyond%20Multimodal%20Fusion%3A%20The%20Cost-Effectiveness%20of%20Single%20Signals%20for%20Leak%20Detection%20in%20High-Rise%20Buildings%22"
    ],
    [
     "Crossref 检索",
     "Search Crossref",
     "https://search.crossref.org/search/works?q=Beyond%20Multimodal%20Fusion%3A%20The%20Cost-Effectiveness%20of%20Single%20Signals%20for%20Leak%20Detection%20in%20High-Rise%20Buildings"
    ]
   ],
   "group": "papers",
   "image": 9,
   "area": "misc",
   "question": [
    "在高层建筑中，增加流量或振动传感器能为压力检测带来多大收益？",
    "How much do flow or vibration measurements add to a pressure sensor in a high-rise water system?"
   ],
   "abstract": [
    "利用卷积神经网络分别处理压力、振动和流量信号，在相同工况下比较单一信号与多传感器融合方案。实验同时考察分类准确率和泄漏检测 F1。",
    "Convolutional networks processed pressure, vibration and flow measurements individually and in combination. The experiments compared classification accuracy and leak-detection F1 under matching operating conditions."
   ],
   "findings": [
    "关阀实验中，仅用压力信号时，分类准确率为 97.53%，F1 为 0.9851。加入流量信号后，F1 为 0.9924。",
    "With the valve closed, pressure alone yielded 97.53% classification accuracy and an F1 score of 0.9851. With both pressure and flow signals, the F1 score was 0.9924."
   ],
   "availability": [
    "稿件在审，暂无可核实的 DOI 或公开全文。引用时请注明在审状态。",
    "This manuscript is under review. No DOI or public full text has been verified. The citation identifies it as a submitted manuscript."
   ],
   "background": [
    "增加传感器需要额外的布线、维护和数据同步。对于传感器预算有限的建筑，单一信号的检测能力直接影响设备选型。",
    "Adding a sensor means extra wiring, maintenance and data synchronization. In a building with a limited monitoring budget, the performance of a single signal can determine the choice of equipment."
   ],
   "contribution": [
    "作为第一作者，我构建多模态卷积神经网络，设计压力、振动和流量的单信号与融合对照实验，计算不同配置带来的检测收益。",
    "As first author, I built a multimodal convolutional network, designed single-signal and fusion comparisons for pressure, vibration and flow, and quantified the benefit of each configuration."
   ],
   "method": [
    "在相同阀门状态下，以压力模型为基线，逐一对照其他传感器组合。用分类准确率衡量整体判对比例，用 F1 考察泄漏识别的精确率和召回率。",
    "I used pressure alone as the baseline and compared sensor combinations under the same valve condition. Accuracy measures overall correct classifications, while F1 combines precision and recall for leak detection."
   ],
   "innovation": [
    "用相同工况下的 F1 差值衡量新增信号的边际收益。这个差值可以与安装和维护成本一起评估，帮助判断是否值得增加流量传感器。",
    "I measured the incremental value of an extra signal as the change in F1 under matched conditions. That change can be weighed against installation and maintenance costs when deciding whether to add a flow sensor."
   ],
   "authors": [
    "程术（Shu Cheng）、Oussama Choura、Moez Louati",
    "Shu Cheng, Oussama Choura and Moez Louati"
   ],
   "citation": {
    "apa": "Cheng, S., Choura, O., & Louati, M. (2026). Beyond multimodal fusion: The cost-effectiveness of single signals for leak detection in high-rise buildings [Manuscript submitted for publication].",
    "bib": "@unpublished{Cheng2026Signals,\n  author = {Cheng, Shu and Choura, Oussama and Louati, Moez},\n  title = {{Beyond Multimodal Fusion: The Cost-Effectiveness of Single Signals for Leak Detection in High-Rise Buildings}},\n  year = {2026},\n  note = {Manuscript submitted for publication, under review}\n}",
    "journal": "Beyond multimodal fusion: The cost-effectiveness of single signals for leak detection in high-rise buildings"
   },
   "sections": [
    {
     "heading": [
      "增加一只传感器能带来什么",
      "What does an extra sensor add?"
     ],
     "text": [
      "关阀实验中，压力模型已经能识别大部分泄漏。把压力与流量联合使用后，F1 从 0.9851 提高到 0.9924。选型时还需考虑流量计的安装、同步与维护成本，单凭这组数据无法给出投资回报。",
      "With the valve closed, pressure alone already gave an F1 of 0.9851. Adding flow raised it to 0.9924. A deployment decision also depends on installation, synchronization and maintenance costs, which these scores do not measure."
     ]
    }
   ],
   "keywords": [
    [
     "泄漏检测",
     "Leak detection"
    ],
    [
     "压力与流量",
     "Pressure and flow"
    ],
    [
     "多模态卷积网络",
     "Multimodal CNN"
    ],
    [
     "传感器成本效益",
     "Sensor cost-effectiveness"
    ]
   ]
  },
  {
   "id": "patent",
   "from": "2026-05",
   "kind": [
    "授权专利",
    "Granted patent"
   ],
   "title": [
    "用于检测住宅楼供水管网泄漏的系统及方法",
    "System and method for detecting leaks in the water supply network of a residential building"
   ],
   "sub": [
    "共同发明人 · 中国发明专利 · 申请号 202610610104.7",
    "Co-inventor · Chinese invention patent · Application No. 202610610104.7"
   ],
   "desc": [
    "我参与研发的住宅楼供水管网泄漏检测系统及方法已获中国发明专利授权。系统结合水力仿真与迁移学习，用楼宇实测数据校准检测模型。",
    "I co-invented a patented system and method for detecting leaks in residential water networks. The system uses transfer learning to adapt a model trained on hydraulic simulations to field measurements."
   ],
   "body": [
    [
     "这项专利介绍了如何用仿真数据预训练网络，再借助现场实测数据微调模型，使其适应住宅楼的供水条件。",
     "The patent describes pretraining a network on simulated data and adapting it to residential water networks with field measurements."
    ]
   ],
   "tags": [
    "Transfer learning",
    "Fault detection"
   ],
   "metrics": [
    [
     "2",
     "模型训练阶段",
     "Training stages"
    ],
    [
     "1",
     "已授权发明专利",
     "Granted invention patent"
    ]
   ],
   "links": [],
   "group": "papers",
   "image": 9,
   "area": "misc",
   "question": [
    "住宅楼很少发生可供标注的真实泄漏，如何训练适应具体楼宇的检测系统？",
    "How can a leak detector be adapted to a residential building when few real leaks have been recorded?"
   ],
   "abstract": [
    "这项专利用物理仿真生成住宅楼供水管网的训练样本，先训练深度神经网络，再用实测数据微调，使模型适应现场供水条件。",
    "The patent describes generating training examples with a physical model of a residential water network, pretraining a deep neural network and fine-tuning it on measurements from the building."
   ],
   "findings": [
    "这项中国发明专利已获授权，涵盖住宅楼供水管网泄漏检测系统及其使用方法。申请号为 202610610104.7。",
    "China granted an invention patent for the system and method for detecting leaks in residential water supply networks (application No. 202610610104.7)."
   ],
   "availability": [
    "香港科技大学于 2026 年 5 月 6 日提出申请。该专利现已获授权。",
    "The Hong Kong University of Science and Technology filed the application on May 6, 2026. The patent has since been granted."
   ],
   "background": [
    "同一类泄漏在不同楼宇中的压力响应可能不同。新楼宇投用时，通常缺少足够的真实故障样本来单独训练模型。",
    "A similar leak can produce different pressure responses across buildings. A newly monitored property rarely has enough labelled faults to train a detector from scratch."
   ],
   "contribution": [
    "我参与了住宅供水管网异常识别方案的研发，重点研究如何将水力仿真、深度神经网络与现场数据微调结合起来。",
    "I contributed to the residential water monitoring design, focusing on how to combine hydraulic simulation, deep neural networks and fine-tuning with field measurements."
   ],
   "method": [
    "用物理仿真生成带标签的运行与泄漏样本，训练基础网络。部署到目标建筑前，再利用现场观测校准网络参数，随后对运行数据进行异常识别。",
    "Physical simulations generate labelled operating and leak scenarios for pretraining. Measurements from the target building then adapt the network before it classifies anomalies in operational data."
   ],
   "innovation": [
    "将训练过程拆成仿真预训练和楼宇适配两个阶段。通用泄漏特征由仿真数据提供，具体管网的响应差异由现场样本校准。",
    "The design divides learning into simulation pretraining and building-specific adaptation. Simulations supply general leak signatures, while local measurements capture the response of the target network."
   ],
   "authors": [
    "M·卢埃提、O·乔拉、程术、李森",
    "Moez Louati, Oussama Choura, Shu Cheng and Sen Li"
   ],
   "applicationNumber": "202610610104.7",
   "internalCaseReference": "P3830CN00",
   "citation": {
    "apa": "Louati, M., Choura, O., Cheng, S., & Li, S. (2026). System and method for detecting leaks in the water supply network of a residential building (Granted Chinese invention patent, application No. 202610610104.7). The Hong Kong University of Science and Technology.",
    "bib": "@misc{Louati2026Residential,\n  author = {Louati, Moez and Choura, Oussama and Cheng, Shu and Li, Sen},\n  title = {{System and method for detecting leaks in the water supply network of a residential building}},\n  year = {2026},\n  howpublished = {Granted Chinese invention patent, application No. 202610610104.7},\n  note = {Filed May 6, 2026 by The Hong Kong University of Science and Technology}\n}",
    "journal": "System and method for detecting leaks in the water supply network of a residential building"
   },
   "sections": [
    {
     "heading": [
      "从仿真样本到楼宇监测",
      "From simulated examples to building monitoring"
     ],
     "text": [
      "仿真阶段提供已知运行状态的样本，现场阶段用楼宇自身的数据调整模型。校准后的模型持续监测楼宇供水管网，识别可能的泄漏。",
      "Simulations supply examples with known operating states. Measurements from the target building then calibrate the model. The calibrated model then monitors the building’s water network for signs of a leak."
     ]
    }
   ],
   "keywords": [
    [
     "住宅供水管网",
     "Residential water networks"
    ],
    [
     "泄漏监测",
     "Leak monitoring"
    ],
    [
     "仿真预训练",
     "Simulation pretraining"
    ],
    [
     "现场微调",
     "Field fine-tuning"
    ]
   ]
  },
  {
   "id": "percolation",
   "from": "2026",
   "kind": [
    "在审",
    "Under review"
   ],
   "title": [
    "二维渗流模型与临界状态识别",
    "Machine Learning Percolation Model"
   ],
   "sub": [
    "共同第一作者 · 2026 年在审稿 · 2021 年 arXiv 预印本",
    "Co-first author · 2026 manuscript under review · 2021 arXiv preprint"
   ],
   "desc": [
    "用分类器和自编码器研究二维渗流从局部连通到整体贯通的临界点。",
    "A study of how classifiers and autoencoders detect the onset of a spanning cluster in two-dimensional percolation."
   ],
   "body": [
    [
     "2020 年，我与合作者在中国科学院大学用蒙特卡洛模拟构建二维渗流数据集，对比 4 种 CNN 架构在空间特征提取、物理参数预测和临界状态识别中的表现。",
     "In 2020 at UCAS, my collaborators and I built a Monte Carlo dataset for two-dimensional percolation and compared four CNN architectures for spatial feature learning, parameter prediction and critical-state detection."
    ],
    [
     "我用 VAE 和卷积变分自编码器生成扰动样本，测试模型抗噪性与跨分布外推能力，并利用 PCA、K-means 探索无标签条件下的相变点识别。",
     "I used variational and convolutional variational autoencoders to generate perturbed samples for robustness and extrapolation tests, then explored unsupervised phase-transition detection with PCA and K-means."
    ],
    [
     "预印本于 2021 年 1 月 22 日提交至 arXiv，代码于 2022 年公开。2026 年的稿件仍在审稿中。",
     "The preprint was submitted to arXiv on 22 January 2021. Code followed in 2022, and the 2026 manuscript is under review."
    ]
   ],
   "tags": [
    "arXiv",
    "CNN",
    "VAE"
   ],
   "metrics": [
    [
     "4",
     "CNN 架构",
     "CNN architectures"
    ],
    [
     "2",
     "变分自编码器类型",
     "VAE variants"
    ]
   ],
   "repositoryUrl": "https://github.com/chengshu228/Percolation_Model_ML",
   "repositoryLabel": [
    "GitHub · 渗流模型",
    "GitHub · Percolation models"
   ],
   "links": [
    [
     "预印本",
     "Preprint",
     "https://arxiv.org/abs/2101.08928",
     "title"
    ],
    [
     "Google 学术检索",
     "Google Scholar",
     "https://scholar.google.com/scholar?q=%22Machine%20Learning%20Percolation%20Model%22"
    ],
    [
     "DataCite 记录",
     "DataCite record",
     "https://commons.datacite.org/doi.org/10.48550/arxiv.2101.08928"
    ]
   ],
   "group": "papers",
   "image": 14,
   "area": "misc",
   "question": [
    "神经网络能否仅凭二维格点图像识别局部连通转变为整体贯通的临界点？",
    "Can a model locate the transition from local clusters to a spanning network using only lattice images?"
   ],
   "abstract": [
    "用蒙特卡洛模拟生成二维渗流样本，比较 4 种卷积网络对物理参数和临界状态的识别能力。通过变分自编码器构造扰动样本，检查外推和抗噪表现，并用主成分分析探索无监督识别。",
    "Monte Carlo simulations generated two-dimensional percolation configurations for four convolutional architectures. Variational autoencoders produced perturbed samples to test extrapolation and noise sensitivity. Principal component analysis provided an unsupervised comparison."
   ],
   "findings": [
    "前三种卷积网络能够估计论文考察的物理量，第四种网络通过阈值分类定位临界区间。第一主成分与渗流参数 p 呈显著线性相关，与两个序参量均未呈现显著线性相关性。预印本与代码分别于 2021 年和 2022 年公开。",
    "The first three CNNs estimated the physical quantities studied, while the fourth located the transition region through threshold classification. The first principal component showed a statistically significant linear correlation with the percolation parameter p, but no significant linear correlation with either order parameter. The preprint and code were released in 2021 and 2022, respectively."
   ],
   "availability": [
    "所列 DOI 和引文对应 2021 年 1 月 22 日公开的 arXiv 预印本。2026 年在审稿尚无可核实的期刊 DOI。",
    "The DOI and citation refer to the arXiv preprint posted on January 22, 2021. No journal DOI has been verified for the manuscript under review in 2026."
   ],
   "background": [
    "二维格点上，局部簇会随占据概率增加而逐渐连成贯穿系统的结构。仅仅估计有多少格点被占据，还不足以判断这些格点是否整体连通。",
    "As occupation probability rises on a two-dimensional lattice, local clusters can form a spanning path. Knowing how many sites are occupied alone does not determine whether they connect across the system."
   ],
   "contribution": [
    "作为共同第一作者，我参与构建蒙特卡洛模拟数据集，比较 4 种卷积网络，利用两种变分自编码器生成扰动样本，并分析模型在有无标签时能识别哪些物理量。",
    "As co-first author, I helped build the Monte Carlo dataset, compared four CNN architectures, generated perturbed samples with two variational autoencoders and examined what could be inferred with and without labels."
   ],
   "method": [
    "用卷积网络回归物理量并进行阈值分类，用 VAE 和卷积 VAE 生成新构型以检验抗噪与外推能力。无标签实验则使用主成分分析（PCA）和 K-means 探索格点结构。",
    "We used CNNs for regression and threshold classification. A VAE and a convolutional VAE generated new configurations for noise and extrapolation tests. We also explored unlabelled patterns using PCA and K-means."
   ],
   "innovation": [
    "通过改变分类阈值，检验网络是否在临界区附近学到了连通结构。再把结果与无监督表示对照，区分恢复整体占据水平与识别相变这两种能力。",
    "Varying the classification threshold tested whether the network learned connectivity near the transition. The comparison with unsupervised representations distinguished estimating overall occupation from recognizing a phase change."
   ],
   "authors": [
    "程术（Shu Cheng）、Fei He、Huai Zhang、Ka-Di Zhu、Yaolin Shi",
    "Shu Cheng, Fei He, Huai Zhang, Ka-Di Zhu and Yaolin Shi"
   ],
   "doi": "10.48550/arXiv.2101.08928",
   "citation": {
    "apa": "Cheng, S., He, F., Zhang, H., Zhu, K.-D., & Shi, Y. (2021). Machine learning percolation model [Preprint]. arXiv. https://doi.org/10.48550/arXiv.2101.08928",
    "bib": "@misc{Cheng2021Percolation,\n  author = {Cheng, Shu and He, Fei and Zhang, Huai and Zhu, Ka-Di and Shi, Yaolin},\n  title = {{Machine Learning Percolation Model}},\n  year = {2021},\n  eprint = {2101.08928},\n  archivePrefix = {arXiv},\n  doi = {10.48550/arXiv.2101.08928},\n  url = {https://arxiv.org/abs/2101.08928}\n}",
    "journal": "Machine learning percolation model"
   },
   "sections": [
    {
     "heading": [
      "识别占据比例还是贯通结构？",
      "Occupied sites or a spanning cluster?"
     ],
     "text": [
      "两张格点图可以有相同的占据比例，却只有一张存在贯穿格点的路径。把回归、阈值分类和无监督降维放在同一组构型上比较，能看清哪些方法只学到局部统计量，哪些方法还保留了临界转变的信息。",
      "Two lattices can have the same fraction of occupied sites while only one has a path across it. Comparing regression, threshold classification and dimensionality reduction on the same configurations separates sensitivity to occupancy from evidence of a transition in connectivity."
     ]
    }
   ],
   "keywords": [
    [
     "渗流临界点",
     "Percolation threshold"
    ],
    [
     "临界状态识别",
     "Critical state classification"
    ],
    [
     "变分自编码器",
     "VAE"
    ],
    [
     "主成分分析",
     "PCA"
    ]
   ]
  },
  {
   "id": "iahr-sg",
   "from": "2025-06",
   "kind": [
    "会议",
    "Conference"
   ],
   "title": [
    "基于机器学习的建筑供水管道泄漏检测",
    "Machine Learning for Building Water Pipeline Leak Detection"
   ],
   "sub": [
    "第一作者 · 第 41 届 IAHR 世界大会海报 · 新加坡",
    "First author · Poster at the 41st IAHR World Congress · Singapore"
   ],
   "desc": [
    "用多任务卷积网络同时预测泄漏楼层、住户与具体位置。",
    "A multitask CNN jointly predicts the floor, household and specific location of a leak."
   ],
   "body": [
    [
     "我在新加坡举行的第 41 届 IAHR 世界大会展示了建筑供水管道泄漏检测研究。",
     "I presented work on machine learning for building water pipeline leak detection at the 41st IAHR World Congress in Singapore."
    ],
    [
     "我们将物理仿真与 CNN 结合，在涵盖 4 层、12 户住宅的无噪声仿真中取得 95.33% 的联合定位准确率，并进一步比较不同噪声水平下的模型稳定性。",
     "We combined physical simulation with a CNN. Joint localization accuracy reached 95.33% in noise-free simulations spanning 12 homes on four floors. We also tested robustness across noise levels."
    ]
   ],
   "tags": [
    "CNN",
    "Multi-task learning"
   ],
   "metrics": [
    [
     "4",
     "模拟楼层",
     "Floors"
    ],
    [
     "12",
     "模拟住户",
     "Households"
    ],
    [
     "95.33%",
     "无噪声仿真联合定位准确率",
     "Joint accuracy in noise-free simulation"
    ]
   ],
   "repositoryUrl": null,
   "links": [
    [
     "Google 学术检索",
     "Google Scholar",
     "https://scholar.google.com/scholar?q=%22Machine%20Learning%20for%20Building%20Water%20Pipeline%20Leak%20Detection%22"
    ],
    [
     "Crossref 检索",
     "Search Crossref",
     "https://search.crossref.org/search/works?q=Machine%20Learning%20for%20Building%20Water%20Pipeline%20Leak%20Detection"
    ]
   ],
   "group": "papers",
   "image": 9,
   "area": "misc",
   "question": [
    "检测到漏水之后，能否同时判断哪一层、哪一户以及具体泄漏位置？",
    "Can one model identify the floor, household and location of a leak in a building?"
   ],
   "abstract": [
    "在新加坡第 41 届 IAHR 世界大会上报告了建筑供水管道泄漏定位研究。研究用物理仿真构造 4 层、12 户的住宅场景，训练多任务卷积网络，并比较不同噪声水平下的定位表现。",
    "Presented at the 41st IAHR World Congress in Singapore, this study simulated a four-storey building with 12 households. A multitask convolutional network predicted three location labels, and the experiments varied the level of signal noise."
   ],
   "findings": [
    "在无噪声仿真中，楼层、住户和位置三项同时预测正确的比例为 95.33%。这一结果仅适用于该仿真条件。",
    "In the noise-free simulation, all three labels were correct in 95.33% of cases. This figure applies to that simulation setting only."
   ],
   "availability": [
    "2025 年 6 月 22–27 日在新加坡举行的大会海报。暂无与海报同题的公开全文或可核实的 DOI。",
    "Poster at the June 22–27, 2025 congress in Singapore. No public full text or DOI has been verified for this poster title."
   ],
   "background": [
    "一栋住宅中的多户人家可能共用立管，同一处泄漏会影响多个楼层的观测。维修人员收到报警后，还需要把排查范围缩小到具体住户和管段。",
    "Flats can share a riser, so a single leak can affect measurements on several floors. Once an alarm is raised, a maintenance crew still needs to narrow the search to a flat and pipe location."
   ],
   "contribution": [
    "作为第一作者，我参与建立住宅管网仿真场景，设计多任务卷积网络，比较不同噪声水平下的定位表现，并在新加坡第 41 届 IAHR 世界大会报告结果。",
    "As first author, I helped model the residential network, designed the multitask CNN, evaluated localization under different noise levels and presented the results at the 41st IAHR World Congress in Singapore."
   ],
   "method": [
    "在 4 层、12 户的仿真管网中生成不同位置的泄漏样本。网络从同一组信号预测楼层、住户与漏点，将三项都正确的样本计为联合定位成功。",
    "We simulated leaks at different points in a four-storey network serving 12 households. The network estimates the floor, flat and leak point from the same signals. A joint prediction counts as correct only when all three labels match."
   ],
   "innovation": [
    "把楼层、住户、漏点作为相互关联的定位目标。联合指标可以识别楼层正确、住户却选错的情形，比单看楼层准确率更接近维修人员的实际需求。",
    "Treating the floor, flat and leak point as linked targets makes partial errors visible. A correct floor paired with the wrong flat still fails the joint test, which better reflects where a crew needs to go."
   ],
   "authors": [
    "程术（Shu Cheng）、Oussama Choura、Moez Louati",
    "Shu Cheng, Oussama Choura and Moez Louati"
   ],
   "citation": {
    "apa": "Cheng, S., Choura, O., & Louati, M. (2025, June 22–27). Machine learning for building water pipeline leak detection [Poster presentation]. 41st IAHR World Congress, Singapore.",
    "bib": "@misc{Cheng2025Singapore,\n  author = {Cheng, Shu and Choura, Oussama and Louati, Moez},\n  title = {{Machine Learning for Building Water Pipeline Leak Detection}},\n  howpublished = {Poster presented at the 41st {IAHR} World Congress, Singapore},\n  month = {June},\n  year = {2025}\n}",
    "journal": "Machine learning for building water pipeline leak detection"
   },
   "sections": [
    {
     "heading": [
      "联合定位准确率如何计算",
      "How joint localization was scored"
     ],
     "text": [
      "如果楼层和住户正确、具体位置错误，该样本仍记为定位失败。95.33% 衡量的是三项同时命中的比例。实验还改变了仿真噪声水平，用来检查从理想信号转向带噪信号时的表现。",
      "An example counted as a miss even when the floor and flat were correct if the leak point was wrong. The 95.33% score requires all three predictions to match. Additional simulations varied the noise level to test sensitivity to degraded signals."
     ]
    }
   ],
   "keywords": [
    [
     "供水管网仿真",
     "Water network simulation"
    ],
    [
     "漏点定位",
     "Leak localization"
    ],
    [
     "多任务卷积网络",
     "Multitask CNN"
    ],
    [
     "楼层与住户识别",
     "Floor and unit identification"
    ]
   ]
  },
  {
   "id": "iahr-br",
   "from": "2025-11",
   "kind": [
    "会议",
    "Conference"
   ],
   "title": [
    "高层建筑供水系统的物理约束混合学习与泄漏诊断",
    "Physics-Informed Hybrid Learning for Predictive Leak Diagnostics in High-Rise Water Systems"
   ],
   "sub": [
    "第一作者 · IAHR 瞬变流国际会议论文 · 巴西",
    "First author · Paper at the International IAHR Meeting on Transient Flows · Brazil"
   ],
   "desc": [
    "将物理约束与卷积神经网络相结合，探索泄漏检测、定位和定量诊断。",
    "A hybrid approach combining physical constraints and convolutional networks for leak detection, localization and quantification."
   ],
   "body": [
    [
     "我把数值模拟、多源传感数据和数据增强纳入同一研究框架，研究如何用物理信息指导复杂供水系统的故障诊断。",
     "I combined numerical simulations, multisensor measurements and data augmentation to study how physical information can guide fault diagnosis in complex water systems."
    ]
   ],
   "tags": [
    "Physics-informed learning",
    "CNN"
   ],
   "metrics": [
    [
     "1 kHz",
     "压力采样频率",
     "Pressure sampling rate"
    ],
    [
     "2",
     "物理约束",
     "Physical constraints"
    ],
    [
     "3",
     "诊断任务",
     "Diagnostic tasks"
    ]
   ],
   "repositoryUrl": null,
   "links": [
    [
     "会议论文 PDF",
     "Conference paper (PDF)",
     "https://files.abrhidro.org.br/Eventos/Trabalhos/277/IAHR0003-1-20260115-223118.pdf",
     "title"
    ],
    [
     "会议记录",
     "Conference record",
     "https://anais.abrhidro.org.br/job.php?Job=18789"
    ],
    [
     "IAHR 会议数据库",
     "IAHR conference library",
     "https://www.iahr.org/library/infor?pid=41053"
    ],
    [
     "Google 学术检索",
     "Google Scholar",
     "https://scholar.google.com/scholar?q=%22Physics-Informed%20Hybrid%20Learning%20for%20Predictive%20Leak%20Diagnostics%20in%20High-Rise%20Water%20Systems%22"
    ],
    [
     "Crossref 检索",
     "Search Crossref",
     "https://search.crossref.org/search/works?q=Physics-Informed%20Hybrid%20Learning%20for%20Predictive%20Leak%20Diagnostics%20in%20High-Rise%20Water%20Systems"
    ]
   ],
   "group": "papers",
   "image": 9,
   "area": "misc",
   "question": [
    "如何利用管道内的瞬变流动信息，同时判断是否泄漏、泄漏位置和泄漏量？",
    "How can transient flow signals help detect, locate and quantify leaks?"
   ],
   "abstract": [
    "针对高层建筑供水系统，研究把水力瞬变模拟与卷积网络结合。用仿真信号补充现场传感器观测，通过数据增强覆盖更多工况，再利用水力学约束指导模型学习。",
    "The study combines transient hydraulic simulation with convolutional networks for high-rise water systems. Synthetic signals augment sensor measurements across operating conditions, while hydraulic constraints guide learning."
   ],
   "findings": [
    "会议论文给出了检测、定位和定量估计的联合诊断方案。文中说明现场验证仍在进行，尚未报告最终的现场准确率。",
    "The conference paper outlines a joint approach to detection, localization and leak quantification. Field validation was ongoing at the time of publication, so the paper does not report a final field accuracy."
   ],
   "background": [
    "正常用水也会引起压力波动，微小泄漏产生的信号容易被淹没。仅靠现场标签训练网络，又难以覆盖高层建筑中不同楼层和用水状态。",
    "Normal water use creates pressure transients that can obscure small leaks. Field labels alone rarely cover the range of floors and demand conditions in a high-rise building."
   ],
   "contribution": [
    "作为第一作者，我提出把瞬变流水力学与卷积网络结合的诊断方案，将数值模拟、多源传感和数据增强纳入同一框架，并在巴西 IAHR 瞬变流会议上介绍这项工作。",
    "As first author, I proposed a diagnostic approach combining transient hydraulics with convolutional networks. I brought numerical simulation, multisensor measurements and data augmentation into the design and presented it at the IAHR meeting on transient flows in Brazil."
   ],
   "method": [
    "方案用瞬变压力波的小波系数初始化卷积核，再融合以 1 kHz 采样的压力信号与振动信号。多任务输出层分别估计泄漏概率、楼层与住户位置以及泄漏量。",
    "The design initializes convolutional filters with wavelet coefficients from pressure transients. It fuses pressure sampled at 1 kHz with vibration signals and predicts leak probability, floor and flat, and leak size."
   ],
   "innovation": [
    "在训练损失中加入两项物理约束，分别检查泄漏量与压降的关系，以及预测的波反射系数与理论值是否一致。模型由此可以利用传感器标签之外的水力学信息。",
    "Two physical constraints supplement the training labels. One relates leak flow to the pressure drop. The other penalizes disagreement between predicted and theoretical wave reflection coefficients."
   ],
   "authors": [
    "程术（Shu Cheng）、Oussama Choura、Moez Louati",
    "Shu Cheng, Oussama Choura and Moez Louati"
   ],
   "citation": {
    "apa": "Cheng, S., Choura, O., & Louati, M. (2025). Physics-informed hybrid learning for predictive leak diagnostics in high-rise water systems. In Proceedings of the 1st International Meeting on Transient Flows. IAHR. https://anais.abrhidro.org.br/job.php?Job=18789",
    "bib": "@inproceedings{Cheng2025Vitoria,\n  author = {Cheng, Shu and Choura, Oussama and Louati, Moez},\n  title = {{Physics-Informed Hybrid Learning for Predictive Leak Diagnostics in High-Rise Water Systems}},\n  booktitle = {Proceedings of the 1st International Meeting on Transient Flows},\n  year = {2025},\n  address = {Vitória, Brazil},\n  url = {https://anais.abrhidro.org.br/job.php?Job=18789}\n}",
    "journal": "Proceedings of the 1st International Meeting on Transient Flows"
   },
   "availability": [
    "2025 年 11 月 25–26 日，巴西维多利亚。会议论文集已公开全文，IAHR 条目暂未列出 DOI。",
    "Vitória, Brazil, November 25–26, 2025. The proceedings include the full paper. The IAHR record does not list a DOI."
   ],
   "sections": [
    {
     "heading": [
      "怎样验证物理约束的作用",
      "How the proposed validation works"
     ],
     "text": [
      "会议论文设计了两步验证。先在仿真样本上预训练，再用香港科技大学第 4 座的实测数据进行迁移和验证。方案将现场数据的 30% 用于迁移、70% 留作验证，论文发表时仍在采集和检验现场证据。",
      "The design starts with simulation pretraining and then uses measurements from Tower 4 at HKUST. The paper proposes using 30% of the measurements for adaptation and reserving 70% for validation. Field validation was still in progress when the paper appeared."
     ]
    }
   ],
   "keywords": [
    [
     "水力瞬变",
     "Hydraulic transients"
    ],
    [
     "小波系数",
     "Wavelet coefficients"
    ],
    [
     "物理约束学习",
     "Physics-informed learning"
    ],
    [
     "泄漏量估计",
     "Leak rate estimation"
    ]
   ]
  },
  {
   "id": "california",
   "from": "2025-03",
   "kind": [
    "已发表",
    "Published"
   ],
   "title": [
    "基于 LSTM 神经网络的南加州中期地震预测",
    "Medium-term prediction of earthquakes in Southern California using LSTM neural network"
   ],
   "sub": [
    "合作作者 · 中国科学院大学学报 42(2), 199–208",
    "Co-author · Journal of University of Chinese Academy of Sciences 42(2), 199–208"
   ],
   "desc": [
    "基于 1932 至 2021 年南加州地震目录提取 11 项时空特征，回溯检验 LSTM 模型。",
    "We derived 11 spatiotemporal features from the 1932–2021 Southern California catalog and evaluated an LSTM retrospectively."
   ],
   "body": [
    [
     "王艺璇、张怀、石耀霖、程术。研究使用多项指标评估模型对历史地震序列的预测表现，研究范围限于中期预测的回溯检验。",
     "Yixuan Wang, Huai Zhang, Yaolin Shi and Shu Cheng. The study used several metrics to assess medium-term forecasts retrospectively on historical earthquake records."
    ]
   ],
   "tags": [
    "LSTM",
    "Seismology"
   ],
   "metrics": [
    [
     "11",
     "地震活动指标",
     "Seismicity indicators"
    ],
    [
     "24",
     "模型 2 输入月数",
     "Input months, model 2"
    ],
    [
     "0.62",
     "模型 2 测试集 R 评分（M ≥ 6）",
     "Test R score, model 2 (M ≥ 6)"
    ]
   ],
   "repositoryUrl": "https://github.com/chengshu228/Earthquake_LSTM/tree/main/California_V2",
   "repositoryLabel": [
    "GitHub · 南加州相关代码",
    "GitHub · Southern California code"
   ],
   "links": [
    [
     "阅读全文",
     "Read full text",
     "https://html.rhhz.net/ZGKXYDXXB/1689212769576-766955186.htm",
     "title"
    ],
    [
     "Google 学术检索",
     "Google Scholar",
     "https://scholar.google.com/scholar?q=%22%E5%9F%BA%E4%BA%8ELSTM%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%E7%9A%84%E5%8D%97%E5%8A%A0%E5%B7%9E%E4%B8%AD%E6%9C%9F%E5%9C%B0%E9%9C%87%E9%A2%84%E6%B5%8B%22"
    ]
   ],
   "group": "papers",
   "image": 6,
   "area": "misc",
   "question": [
    "南加州历史地震目录中的时空变化，能为中期震级预测提供哪些信息？",
    "What can patterns in the Southern California earthquake catalogue tell us about medium-term magnitude forecasting?"
   ],
   "abstract": [
    "研究从 1932 至 2021 年的南加州地震目录中提取 11 项时空特征，利用 LSTM 建模。模型以截至 2002 年 3 月的数据训练，再对其后至 2021 年 9 月的历史记录进行回溯检验。",
    "The study derived 11 spatiotemporal indicators from the 1932–2021 Southern California catalogue. An LSTM trained on data through March 2002 was then tested retrospectively on records through September 2021."
   ],
   "findings": [
    "在 2002 年 3 月至 2021 年 9 月的回溯测试中，模型 2 对 6 级及以上地震的 R 评分为 0.62。研究还分析了 2010 年 4 月的 7.2 级地震个例。该分数对应特定模型与历史区间，不能据此确认实时预报能力。",
    "For events of magnitude 6 or higher, model 2 achieved a retrospective R score of 0.62 on the March 2002 to September 2021 test period. The study also examined the April 2010 magnitude 7.2 event. These historical results do not establish real-time forecasting skill."
   ],
   "authors": [
    "王艺璇、张怀、石耀霖、程术",
    "Yixuan Wang, Huai Zhang, Yaolin Shi and Shu Cheng"
   ],
   "background": [
    "地震目录中小震远多于大震，少数强震会明显影响训练与评估。改变观察时长或区域边界，模型可用的强震样本和活动特征也会随之改变。",
    "Small events dominate earthquake catalogues. A few large earthquakes can strongly affect both training and evaluation, and changing the time window or geographic boundary changes which events the model sees."
   ],
   "contribution": [
    "作为合作作者，我参与南加州地震目录的时空特征建模和 LSTM 回溯分析，与合作者一起考察不同时间窗口和区域范围对震级估计的影响。",
    "As a co-author, I contributed to spatiotemporal feature modelling and retrospective LSTM analysis of the Southern California catalogue. We examined how the time window and study boundary affected magnitude estimates."
   ],
   "method": [
    "从历史目录构建 11 项地震活动指标，以随后一年的最大震级为目标。设置 3 种模型配置，对照 12 个月与 24 个月的输入窗口，并在扩大研究区后复测。",
    "We derived 11 seismicity indicators and targeted the largest magnitude over the following year. Three configurations compared 12- and 24-month input windows and tested an expanded study area."
   ],
   "innovation": [
    "分别改变时间窗口和空间边界，使“看更长的历史”与“纳入更多强震”可以分开比较。除个例外，还用混淆矩阵和 R 评分评价整段测试期。",
    "Changing the time window and the geographic boundary in separate steps distinguished a longer input history from the inclusion of more large events. Confusion matrices and R scores covered the whole test period as well as individual cases."
   ],
   "doi": "10.7523/j.ucas.2023.068",
   "citation": {
    "apa": "Wang, Y., Zhang, H., Shi, Y., & Cheng, S. (2025). Medium-term prediction of earthquakes in Southern California using LSTM neural network. Journal of University of Chinese Academy of Sciences, 42(2), 199–208. https://doi.org/10.7523/j.ucas.2023.068",
    "bib": "@article{Wang2025California,\n  author = {Wang, Yixuan and Zhang, Huai and Shi, Yaolin and Cheng, Shu},\n  title = {{Medium-term prediction of earthquakes in Southern California using LSTM neural network}},\n  journal = {Journal of University of Chinese Academy of Sciences},\n  year = {2025},\n  volume = {42},\n  number = {2},\n  pages = {199--208},\n  doi = {10.7523/j.ucas.2023.068},\n  language = {Chinese}\n}",
    "journal": "Journal of University of Chinese Academy of Sciences, 42"
   },
   "sections": [
    {
     "heading": [
      "一次命中能说明什么？",
      "What does one successful case show?"
     ],
     "text": [
      "2010 年 4 月的 7.2 级地震提供了一个可逐月回看的个例。评价整个测试期时，研究同时统计命中、误报和漏报。模型 2 的 R 评分 0.62 对应 6 级及以上的判定阈值，不能换算成单次地震的发生概率。",
      "The magnitude 7.2 earthquake in April 2010 offers a case that can be examined month by month. The evaluation also accounts for false alarms and missed events over the full test period. Model 2’s R score of 0.62 applies to a magnitude threshold of 6 and does not estimate the probability of a particular earthquake."
     ]
    }
   ],
   "keywords": [
    [
     "南加州地震",
     "Southern California earthquakes"
    ],
    [
     "时空特征",
     "Spatiotemporal features"
    ],
    [
     "LSTM",
     "LSTM"
    ],
    [
     "回溯检验",
     "Retrospective testing"
    ]
   ],
   "doiStatus": "reference"
  },
  {
   "id": "sun",
   "from": "2022-09",
   "kind": [
    "已发表",
    "Published"
   ],
   "title": [
    "基于神经网络预测太阳黑子变化",
    "Predicting sunspot variations through neural network"
   ],
   "sub": [
    "第一作者 · 中国科学院大学学报 39(5), 615–626",
    "First author · Journal of University of Chinese Academy of Sciences 39(5), 615–626"
   ],
   "desc": [
    "结合 LSTM 与一维卷积网络研究超过 300 年的太阳黑子观测，并重建太阳黑子蝴蝶图。",
    "I combined LSTMs and 1D CNNs to study over 300 years of sunspot records and reconstruct the solar butterfly diagram."
   ],
   "body": [
    [
     "程术、石耀霖、张怀。我们分析年均与月均太阳黑子数、月均黑子面积，并将面积序列划分为 13 个纬度带，以重建太阳活动随时间与纬度的变化。",
     "Shu Cheng, Yaolin Shi and Huai Zhang. We analyzed annual and monthly sunspot counts and monthly areas. Splitting the area series into 13 latitude bands let us reconstruct changes in solar activity across latitude and time."
    ]
   ],
   "tags": [
    "LSTM",
    "1D-CNN",
    "Solar activity"
   ],
   "metrics": [
    [
     "300+",
     "历史观测年数",
     "Years of observations"
    ],
    [
     "13",
     "纬度分区",
     "Latitude bands"
    ],
    [
     "163.4",
     "年均黑子数峰值预测",
     "Forecast annual peak, cycle 25"
    ]
   ],
   "repositoryUrl": "https://github.com/chengshu228/Sunspot_ANN",
   "repositoryLabel": [
    "GitHub · 太阳黑子预测",
    "GitHub · Sunspot prediction"
   ],
   "links": [
    [
     "阅读全文",
     "Read full text",
     "https://html.rhhz.net/ZGKXYDXXB/1635324143468-546264003.htm",
     "title"
    ],
    [
     "Google 学术检索",
     "Google Scholar",
     "https://scholar.google.com/scholar?q=%22%E5%9F%BA%E4%BA%8E%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%E9%A2%84%E6%B5%8B%E5%A4%AA%E9%98%B3%E9%BB%91%E5%AD%90%E5%8F%98%E5%8C%96%22"
    ]
   ],
   "group": "papers",
   "image": 7,
   "area": "misc",
   "question": [
    "神经网络能否同时刻画太阳活动的周期变化，以及黑子出现的纬度如何随时间迁移？",
    "Can neural networks capture both the solar cycle and the changing latitudes of sunspot activity?"
   ],
   "abstract": [
    "研究用 LSTM 与一维卷积网络分析自 1700 年起的年均黑子数、1749 年起的月均黑子数及 1874 年起的黑子面积记录。将面积按 13 个纬度带分别建模，重建太阳黑子蝴蝶图。",
    "LSTM and one-dimensional convolutional models were applied to annual counts from 1700, monthly counts from 1749 and sunspot areas from 1874. Area series in 13 latitude bands were modelled separately to reconstruct the solar butterfly diagram."
   ],
   "findings": [
    "重建了黑子面积随时间与纬度变化的蝴蝶图。论文对第 25 太阳周给出的年均黑子数峰值预测为 163.4（2025 年），月均峰值预测为 245.9（2024 年 10 月）。两项均为论文发表时的预测值，年均和月均采用不同的时间尺度。",
    "The model reconstructed a butterfly diagram of sunspot area over time and latitude. For solar cycle 25, the paper forecast an annual mean peak of 163.4 in 2025 and a monthly mean peak of 245.9 in October 2024. Both figures are forecasts made at publication and refer to different averaging periods."
   ],
   "authors": [
    "程术、石耀霖、张怀",
    "Shu Cheng, Yaolin Shi and Huai Zhang"
   ],
   "doi": "10.7523/j.ucas.2021.0068",
   "background": [
    "同样的太阳黑子总数，可能对应完全不同的纬度分布。要研究太阳活动周期，既需要追踪黑子数量的起伏，也需要描述活动带如何向低纬度迁移。",
    "The same sunspot count can correspond to very different latitude distributions. Studying a solar cycle therefore calls for tracking both the number of spots and the migration of active bands toward lower latitudes."
   ],
   "contribution": [
    "作为第一作者，我整理年均黑子数、月均黑子数和月均黑子面积，构建神经网络预测模型，并将各纬度带的面积序列组合成时间与纬度对应的蝴蝶图。",
    "As first author, I prepared annual and monthly sunspot counts and monthly area records, built the neural forecasting models and combined latitude-specific area series into a time–latitude butterfly diagram."
   ],
   "method": [
    "用 LSTM 和一维卷积网络分析不同时间分辨率的记录。数量序列用于估计周期峰值，面积记录按 13 个纬度带分别建模，再沿纬度排列各带的月度结果。",
    "I used LSTMs and one-dimensional convolutional networks at different time resolutions. Count series supported peak forecasts. I modelled monthly areas in 13 latitude bands and arranged the results by latitude."
   ],
   "innovation": [
    "把周期强度与活动带迁移放在同一项研究中检验。分纬度重建保留了总量曲线看不到的空间变化，可以直观看出一个太阳周内活动区的位置如何移动。",
    "The study evaluated cycle strength and the migration of active bands together. Reconstructing each latitude band preserved spatial changes hidden in a single aggregate curve."
   ],
   "citation": {
    "apa": "Cheng, S., Shi, Y., & Zhang, H. (2022). Predicting sunspot variations through neural network. Journal of University of Chinese Academy of Sciences, 39(5), 615–626. https://doi.org/10.7523/j.ucas.2021.0068",
    "bib": "@article{Cheng2022Sun,\n  author = {Cheng, Shu and Shi, Yaolin and Zhang, Huai},\n  title = {{Predicting sunspot variations through neural network}},\n  journal = {Journal of University of Chinese Academy of Sciences},\n  year = {2022},\n  volume = {39},\n  number = {5},\n  pages = {615--626},\n  doi = {10.7523/j.ucas.2021.0068},\n  language = {Chinese}\n}",
    "journal": "Journal of University of Chinese Academy of Sciences, 39"
   },
   "sections": [
    {
     "heading": [
      "从一条曲线到蝴蝶图",
      "From a time series to a butterfly diagram"
     ],
     "text": [
      "把每个月的黑子面积按纬度带排列，横轴为时间，纵轴为纬度，便能看见黑子活动带从较高纬度逐渐向赤道靠拢。年均数、月均数和分纬度面积各自回答不同问题，峰值要按相同的时间尺度比较。",
      "Ordering each month’s sunspot areas by latitude reveals the migration of active bands toward the equator. Time runs horizontally and latitude vertically. Annual counts, monthly counts and area by latitude describe different aspects of activity, so peaks must be compared at the same temporal resolution."
     ]
    }
   ],
   "keywords": [
    [
     "太阳黑子周期",
     "Sunspot cycles"
    ],
    [
     "LSTM",
     "LSTM"
    ],
    [
     "1D-CNN",
     "1D-CNN"
    ],
    [
     "蝴蝶图重建",
     "Butterfly diagram reconstruction"
    ]
   ],
   "doiStatus": "reference"
  },
  {
   "id": "sichuan",
   "from": "2022-01",
   "kind": [
    "已发表",
    "Published"
   ],
   "title": [
    "长短时记忆神经网络在中期地震预报中的探索——以川滇地区为例",
    "Exploration of long short-term memory neural network in intermediate earthquake forecast: A case study in Sichuan-Yunnan region"
   ],
   "sub": [
    "合作作者 · 地球物理学报 65(1), 12–25",
    "Co-author · Chinese Journal of Geophysics 65(1), 12–25"
   ],
   "desc": [
    "采用滑动时空窗口提取 16 项地震活动特征，在 9 个区域构建震级预测模型。",
    "We derived 16 seismicity features from moving windows in space and time, then modeled earthquake magnitude across nine regions."
   ],
   "body": [
    [
     "李林芳、石耀霖、程术。我们以川滇地区地震目录为基础，利用 LSTM 研究多维时空特征对中期震级预测的作用。",
     "Linfang Li, Yaolin Shi and Shu Cheng. We used historical catalogs from Sichuan and Yunnan to examine how multivariate spatiotemporal features inform LSTM magnitude forecasts."
    ]
   ],
   "tags": [
    "LSTM",
    "Seismology"
   ],
   "metrics": [
    [
     "16",
     "地震活动特征",
     "Seismicity features"
    ],
    [
     "9",
     "研究区域",
     "Subregions"
    ],
    [
     "0.407",
     "2010–2019 年 R 评分（M ≥ 6）",
     "R score, 2010–2019 (M ≥ 6)"
    ]
   ],
   "doi": "10.6038/cjg2022P0086",
   "repositoryUrl": "https://github.com/chengshu228/Earthquake_LSTM/tree/main/chuandian",
   "repositoryLabel": [
    "GitHub · 川滇相关代码",
    "GitHub · Sichuan–Yunnan code"
   ],
   "links": [
    [
     "论文原文",
     "Author copy",
     "https://www.researchgate.net/publication/359106562_2022_zhangduanshijiyishenjingwangluozaizhongqidezhenyubaozhongdetansuo--yichuandiandequweili",
     "title"
    ],
    [
     "作者成果目录",
     "Author bibliography",
     "https://people.ucas.edu.cn/~0002017"
    ],
    [
     "Google 学术检索",
     "Google Scholar",
     "https://scholar.google.com/scholar?q=%22%E9%95%BF%E7%9F%AD%E6%97%B6%E8%AE%B0%E5%BF%86%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%E5%9C%A8%E4%B8%AD%E6%9C%9F%E5%9C%B0%E9%9C%87%E9%A2%84%E6%8A%A5%E4%B8%AD%E7%9A%84%E6%8E%A2%E7%B4%A2%E2%80%94%E2%80%94%E4%BB%A5%E5%B7%9D%E6%BB%87%E5%9C%B0%E5%8C%BA%E4%B8%BA%E4%BE%8B%22"
    ]
   ],
   "group": "papers",
   "image": 9,
   "area": "misc",
   "question": [
    "川滇地区不同区域的地震活动特征，对下一年最大震级有多少预测信息？",
    "How informative are regional seismicity patterns in Sichuan and Yunnan about the largest earthquake in the following year?"
   ],
   "abstract": [
    "利用滑动时空窗口提取 16 项地震活动特征，在 9 个研究区域构建 LSTM 模型，估计未来一年的最大震级。通过改变训练集与测试集的划分，考察模型在不同历史阶段的表现。",
    "Moving windows in time and space produced 16 seismicity features across nine regions. LSTM models estimated the maximum magnitude in the following year. Different training and test splits probed performance across historical periods."
   ],
   "findings": [
    "采用 80% 训练、20% 测试的划分时，2010 至 2019 年 6 级及以上地震回溯检验的 R 评分为 0.407。该评分对应特定时间段、阈值及样本划分。",
    "With an 80/20 training and test split, the retrospective R score was 0.407 for magnitude 6 or larger earthquakes during 2010–2019. This score is specific to that period, threshold and split."
   ],
   "authors": [
    "李林芳、石耀霖、程术",
    "Linfang Li, Yaolin Shi and Shu Cheng"
   ],
   "background": [
    "川滇各地的地震活动强度与时间间隔差别很大。如果只看整个区域的最大震级，可能掩盖不同子区域的活动变化。",
    "Seismicity rates and event intervals vary across Sichuan and Yunnan. A single maximum magnitude for the entire region can obscure changes within smaller areas."
   ],
   "contribution": [
    "作为合作作者，我参与川滇历史地震序列的特征分析与 LSTM 建模，和合作者一起比较不同区域、不同训练时段下的回溯结果。",
    "As a co-author, I worked on feature analysis and LSTM modelling of the Sichuan–Yunnan catalogue. We compared retrospective results across subregions and training periods."
   ],
   "method": [
    "用滑动时空窗口计算 16 项指标，估计 9 个子区域随后一年的最大震级。按时间顺序分别采用 7∶3 和 8∶2 的训练集与测试集划分，记录不同震级阈值下的表现。",
    "We calculated 16 indicators in sliding space–time windows to estimate the next year’s maximum magnitude in nine subregions. Chronological 70/30 and 80/20 splits allowed evaluation at different magnitude thresholds."
   ],
   "innovation": [
    "把空间分区与时间外推结合起来。通过改变训练截止时间，区分特定历史事件的回溯结果和较长测试期内的整体评分。",
    "Combining spatial subdivision with out-of-time testing allowed us to move the training cutoff and distinguish a retrospective case study from performance over a longer test period."
   ],
   "citation": {
    "apa": "Li, L., Shi, Y., & Cheng, S. (2022). Exploration of long short-term memory neural network in intermediate earthquake forecast: A case study in Sichuan-Yunnan region. Chinese Journal of Geophysics, 65(1), 12–25. https://doi.org/10.6038/cjg2022P0086",
    "bib": "@article{Li2022Sichuan,\n  author = {Li, Linfang and Shi, Yaolin and Cheng, Shu},\n  title = {{Exploration of long short-term memory neural network in intermediate earthquake forecast: A case study in Sichuan-Yunnan region}},\n  journal = {Chinese Journal of Geophysics},\n  year = {2022},\n  volume = {65},\n  number = {1},\n  pages = {12--25},\n  doi = {10.6038/cjg2022P0086},\n  language = {Chinese}\n}",
    "journal": "Chinese Journal of Geophysics, 65"
   },
   "availability": [
    "可通过 DOI 或作者成果目录核对出版信息。期刊旧版页面在部分网络下可能无法访问。",
    "The DOI and author bibliography identify the article. The journal’s legacy page may be unavailable on some networks."
   ],
   "sections": [
    {
     "heading": [
      "为什么比较两种时间划分？",
      "Why compare two chronological splits?"
     ],
     "text": [
      "按 7∶3 划分时，2008 年汶川地震落在测试期内，可用于回溯个例。按 8∶2 划分时，训练期更长，测试集中包含的强震也发生变化。因此比较 R 评分时，要同时说明时间段和震级阈值。",
      "With a 70/30 split, the 2008 Wenchuan earthquake falls in the test period. An 80/20 split extends the training history and changes which large events remain for testing. Interpreting an R score requires both the evaluation period and the magnitude threshold."
     ]
    }
   ],
   "keywords": [
    [
     "川滇地震活动",
     "Sichuan–Yunnan seismicity"
    ],
    [
     "滑动时空窗口",
     "Sliding space-time windows"
    ],
    [
     "LSTM",
     "LSTM"
    ],
    [
     "年最大震级",
     "Annual maximum magnitude"
    ]
   ]
  },
  {
   "id": "wenchuan",
   "from": "2022-01",
   "kind": [
    "已发表",
    "Published"
   ],
   "title": [
    "运用 LSTM 神经网络对川滇地区的地震中期预报——回溯性预测 2008 年汶川 Ms 8.0 地震的探索",
    "Application of LSTM neural network for intermediate-term earthquake prediction: Retrospective prediction of 2008 Wenchuan Mₛ8.0 earthquake"
   ],
   "sub": [
    "合作作者 · 中国科学院大学学报 39(1), 1–12",
    "Co-author · Journal of University of Chinese Academy of Sciences 39(1), 1–12"
   ],
   "desc": [
    "改变研究区域和样本权重，回溯检验模型对汶川地震的预测表现及稳健性。",
    "We varied study areas and sample weights to assess how robustly an LSTM performed in a retrospective test of the Wenchuan earthquake."
   ],
   "body": [
    [
     "石耀霖、李林芳、程术。研究以川滇历史地震目录为基础，考察研究区域与样本赋权方式如何影响 2008 年汶川 Ms 8.0 地震的回溯试验。",
     "Yaolin Shi, Linfang Li and Shu Cheng. We used the historical Sichuan–Yunnan catalog to study how regional boundaries and sample weighting influenced a retrospective test of the 2008 Ms 8.0 Wenchuan earthquake."
    ]
   ],
   "tags": [
    "LSTM",
    "Seismology"
   ],
   "metrics": [
    [
     "70.2%",
     "误差在 ±0.5 级内",
     "Within ±0.5 magnitude"
    ],
    [
     "18.7%",
     "高估超过 0.5 级",
     "Over by more than 0.5"
    ],
    [
     "11.1%",
     "低估超过 0.5 级",
     "Under by more than 0.5"
    ]
   ],
   "repositoryUrl": "https://github.com/chengshu228/Earthquake_LSTM/tree/main/chuandian",
   "repositoryLabel": [
    "GitHub · 川滇相关代码",
    "GitHub · Sichuan–Yunnan code"
   ],
   "links": [
    [
     "阅读全文",
     "Read full text",
     "https://html.rhhz.net/ZGKXYDXXB/1634086078925-441599902.htm",
     "title"
    ],
    [
     "Google 学术检索",
     "Google Scholar",
     "https://scholar.google.com/scholar?q=%22%E8%BF%90%E7%94%A8LSTM%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%E5%AF%B9%E5%B7%9D%E6%BB%87%E5%9C%B0%E5%8C%BA%E7%9A%84%E5%9C%B0%E9%9C%87%E4%B8%AD%E6%9C%9F%E9%A2%84%E6%8A%A5%E2%80%94%E2%80%94%E5%9B%9E%E6%BA%AF%E6%80%A7%E9%A2%84%E6%B5%8B2008%E5%B9%B4%E6%B1%B6%E5%B7%9DMS8.0%E5%9C%B0%E9%9C%87%E7%9A%84%E6%8E%A2%E7%B4%A2%22"
    ]
   ],
   "group": "papers",
   "image": 9,
   "area": "misc",
   "question": [
    "改变研究区域和样本权重，模型对汶川地震的回溯结果会怎样变化？",
    "How sensitive is a hindcast of the Wenchuan earthquake to region selection and sample weighting?"
   ],
   "abstract": [
    "基于 1970 至 2019 年川滇地震目录，研究按滑动窗口计算 16 项指标，用 LSTM 估计随后一年的最大震级。实验改变空间范围和样本权重，检验 2008 年汶川地震个例的稳定性。",
    "Using the 1970–2019 Sichuan–Yunnan catalogue, the study computed 16 indicators in rolling windows and estimated the largest magnitude in the next year. It varied spatial boundaries and sample weights to test the stability of the 2008 Wenchuan hindcast."
   ],
   "findings": [
    "按时间顺序用前 70% 的数据训练，后 30% 测试。测试集中，70.2% 的样本震级误差在 ±0.5 级以内，18.7% 的样本高估超过 0.5 级，11.1% 的样本低估超过 0.5 级。三项比例描述整个测试集，不能解释为 2008 年汶川地震的发生概率。",
    "The first 70% of the time series was used for training and the remaining 30% for testing. Of the test estimates, 70.2% were within ±0.5 magnitude units of the observed value, 18.7% were more than 0.5 units too high, and 11.1% were more than 0.5 units too low. These proportions describe the full test set and do not give the probability of the 2008 Wenchuan earthquake."
   ],
   "authors": [
    "石耀霖、李林芳、程术",
    "Yaolin Shi, Linfang Li and Shu Cheng"
   ],
   "background": [
    "强震样本稀少，训练时如何给它们赋权，会影响模型对高震级事件的响应。汶川地震提供了一个检验模型对这些选择是否敏感的历史个例。",
    "Large earthquakes are rare, so their weighting in training can affect how a model responds to strong events. The Wenchuan earthquake provided a historical case for sensitivity testing."
   ],
   "contribution": [
    "作为合作作者，我参与地震时序建模和回溯检验，围绕研究区边界、强震样本权重和震级误差，分析模型对实验设定的敏感性。",
    "As a co-author, I contributed to time-series modelling and retrospective evaluation. We examined sensitivity to the study boundary, the weights assigned to large events and the resulting magnitude errors."
   ],
   "method": [
    "把 1970 至 2019 年地震目录转成包含 16 项指标的时空序列，训练 LSTM 估计随后一年的最大震级。通过扩大区域、改变损失函数中大震样本的权重进行对照。",
    "We transformed the 1970–2019 catalogue into sequences of 16 indicators and trained an LSTM to estimate the following year’s maximum magnitude. We then expanded the region and varied the weights of large events in the loss function."
   ],
   "innovation": [
    "将汶川地震个例与完整测试集分开分析。以 ±0.5 级为误差带，分别统计落在误差带内、高估和低估的比例，避免单个强震掩盖整体偏差。",
    "We analysed the Wenchuan case separately from the full test set. A ±0.5 magnitude tolerance separated estimates within range from overestimates and underestimates, exposing errors that one case alone could hide."
   ],
   "doi": "10.7523/j.ucas.2021.0063",
   "citation": {
    "apa": "Shi, Y., Li, L., & Cheng, S. (2022). Application of LSTM neural network for intermediate-term earthquake prediction: Retrospective prediction of 2008 Wenchuan Mₛ8.0 earthquake. Journal of University of Chinese Academy of Sciences, 39(1), 1–12. https://doi.org/10.7523/j.ucas.2021.0063",
    "bib": "@article{Shi2022Wenchuan,\n  author = {Shi, Yaolin and Li, Linfang and Cheng, Shu},\n  title = {{Application of LSTM neural network for intermediate-term earthquake prediction: Retrospective prediction of 2008 Wenchuan $M_{S}$8.0 earthquake}},\n  journal = {Journal of University of Chinese Academy of Sciences},\n  year = {2022},\n  volume = {39},\n  number = {1},\n  pages = {1--12},\n  doi = {10.7523/j.ucas.2021.0063},\n  language = {Chinese}\n}",
    "journal": "Journal of University of Chinese Academy of Sciences, 39"
   },
   "sections": [
    {
     "heading": [
      "从个例回到完整测试集",
      "From one event to the full test set"
     ],
     "text": [
      "研究改变空间边界，并提高大震样本在误差计算中的权重，检查个例结果对建模选择的敏感性。整组测试的误差分布还显示了高估和低估出现的频率，两者关系到不同的预报风险。",
      "The study varied the spatial boundary and the weight given to large events in the loss function. These checks probe how sensitive the case study is to modelling choices. The full test set also reveals how often estimates were too high or too low, two errors with different consequences."
     ]
    }
   ],
   "keywords": [
    [
     "汶川地震",
     "Wenchuan earthquake"
    ],
    [
     "LSTM",
     "LSTM"
    ],
    [
     "强震样本加权",
     "Large-event weighting"
    ],
    [
     "震级误差",
     "Magnitude error"
    ]
   ],
   "doiStatus": "reference"
  },
  {
   "id": "karst",
   "from": "2021",
   "kind": [
    "已发表",
    "Published"
   ],
   "title": [
    "华北岩溶泉流量波动的机器学习预测",
    "Machine learning for predicting discharge fluctuation of a karst spring in North China"
   ],
   "sub": [
    "第一作者 · Acta Geophysica 69(1), 257–270",
    "First author · Acta Geophysica 69(1), 257–270"
   ],
   "desc": [
    "以 32 年降水和泉流量记录比较多层感知机、长短期记忆网络与支持向量回归。",
    "I used 32 years of rainfall and spring discharge data to compare multilayer perceptrons, LSTMs and support vector regression."
   ],
   "body": [
    [
     "我用龙子祠泉的长期观测建立多变量非线性模型，比较不同算法与输入时间窗口对泉流量预测的影响。相关研究代码于 2022 年 7 月归档。",
     "I modeled nonlinear relationships in the Longzici Spring record and compared algorithms and input windows for discharge prediction. The research code was archived in July 2022."
    ]
   ],
   "tags": [
    "MLP",
    "LSTM",
    "SVR"
   ],
   "metrics": [
    [
     "0.0318",
     "MLP 归一化 RMSE",
     "MLP normalized RMSE"
    ],
    [
     "0.0329",
     "LSTM 归一化 RMSE",
     "LSTM normalized RMSE"
    ],
    [
     "0.1991",
     "SVR 归一化 RMSE",
     "SVR normalized RMSE"
    ]
   ],
   "repositoryUrl": "https://github.com/chengshu228/Spring_LSTM",
   "repositoryLabel": [
    "GitHub · 泉流量预测",
    "GitHub · Spring discharge"
   ],
   "links": [
    [
     "论文原文",
     "Article",
     "https://link.springer.com/article/10.1007/s11600-020-00522-0",
     "title"
    ],
    [
     "Google 学术检索",
     "Google Scholar",
     "https://scholar.google.com/scholar?q=%22Machine%20learning%20for%20predicting%20discharge%20fluctuation%20of%20a%20karst%20spring%20in%20North%20China%22"
    ],
    [
     "Crossref 检索",
     "Search Crossref",
     "https://search.crossref.org/search/works?q=10.1007%2Fs11600-020-00522-0"
    ]
   ],
   "group": "papers",
   "image": 12,
   "area": "misc",
   "question": [
    "降水和泉流量的历史记录能在多大程度上解释华北岩溶泉流量的波动？",
    "How well can rainfall and discharge histories predict fluctuations in a North China karst spring?"
   ],
   "abstract": [
    "以龙子祠泉 32 年的降水和流量记录为基础，比较多层感知机、长短期记忆网络和支持向量回归。研究改变输入时间窗口，分析不同方法刻画滞后响应和非线性变化的能力。",
    "The study compared a multilayer perceptron, an LSTM and support vector regression on 32 years of precipitation and discharge records from Longzici Spring. Varying the input window tested how well each method captured lags and nonlinear responses."
   ],
   "findings": [
    "在归一化数据上，MLP、LSTM 和 SVR 的 RMSE 分别为 0.0318、0.0329 和 0.1991。两种神经网络的误差均低于 SVR，MLP 比 LSTM 低 0.0011。该差异针对龙子祠泉的观测数据和本文设置。",
    "On the normalized scale, RMSE was 0.0318 for the MLP, 0.0329 for the LSTM and 0.1991 for SVR. Both neural networks had lower error than SVR. The MLP led the LSTM by 0.0011 on this spring dataset under the study protocol."
   ],
   "background": [
    "地下岩溶通道会延缓降水对泉流量的影响。建模时选用的历史窗口过短，可能遗漏此前降水带来的水文响应。",
    "Groundwater movement through a karst aquifer delays the response to rainfall. A short input window can miss the effect of earlier precipitation."
   ],
   "contribution": [
    "作为第一作者，我整理龙子祠泉 32 年降水与流量记录，构建三类预测模型，比较不同输入窗口对误差的影响，并公开研究代码。",
    "As first author, I prepared 32 years of precipitation and discharge data from Longzici Spring, built three forecasting models, compared errors across input windows and released the research code."
   ],
   "method": [
    "统一归一化降水和流量记录，比较多层感知机（MLP）、长短期记忆网络（LSTM）和支持向量回归（SVR）。分别计算均方误差、平均绝对误差和均方根误差（RMSE）。",
    "I normalized the precipitation and discharge series and compared a multilayer perceptron (MLP), an LSTM and support vector regression (SVR). The evaluation used mean squared error, mean absolute error and root mean squared error (RMSE)."
   ],
   "innovation": [
    "在同一组水文记录上同时考察输入历史长度与模型结构，检验循环网络在处理滞后响应时，能否比结构更简单的前馈网络进一步降低误差。",
    "Varying the input history and model architecture on the same hydrological record tested whether a recurrent model captured delayed responses more accurately than a simpler feedforward network."
   ],
   "authors": [
    "程术（Shu Cheng）、Xiaojuan Qiao、Yaolin Shi、Dawei Wang",
    "Shu Cheng, Xiaojuan Qiao, Yaolin Shi and Dawei Wang"
   ],
   "doi": "10.1007/s11600-020-00522-0",
   "citation": {
    "apa": "Cheng, S., Qiao, X., Shi, Y., & Wang, D. (2021). Machine learning for predicting discharge fluctuation of a karst spring in North China. Acta Geophysica, 69(1), 257–270. https://doi.org/10.1007/s11600-020-00522-0",
    "bib": "@article{Cheng2021Karst,\n  author = {Cheng, Shu and Qiao, Xiaojuan and Shi, Yaolin and Wang, Dawei},\n  title = {{Machine learning for predicting discharge fluctuation of a karst spring in North China}},\n  journal = {Acta Geophysica},\n  year = {2021},\n  volume = {69},\n  number = {1},\n  pages = {257--270},\n  doi = {10.1007/s11600-020-00522-0}\n}",
    "journal": "Acta Geophysica, 69"
   },
   "sections": [
    {
     "heading": [
      "误差指标如何解读",
      "Interpreting the errors"
     ],
     "text": [
      "多层感知机和 LSTM 的平均绝对误差分别为 0.0254 和 0.0272，与均方根误差给出的排序相同。误差是在归一化序列上计算的，换算成实际流量误差需要原始量纲及归一化参数。",
      "Mean absolute error was 0.0254 for the multilayer perceptron and 0.0272 for the LSTM, giving the same ranking as RMSE. The scores were computed on normalized series. Interpreting them in discharge units requires the original scale and normalization parameters."
     ]
    }
   ],
   "keywords": [
    [
     "龙子祠泉",
     "Longzici Spring"
    ],
    [
     "泉流量预测",
     "Discharge forecasting"
    ],
    [
     "MLP",
     "MLP"
    ],
    [
     "LSTM",
     "LSTM"
    ],
    [
     "SVR",
     "SVR"
    ]
   ]
  }
 ],
 "articles": [
  {
   "id": "robot-dance-control",
   "area": "practice",
   "project": "g1",
   "relatedArticle": "robot-dance-workflow",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "from": "2026-12",
   "image": 4,
   "title": [
    "机器人怎么跳好一段舞？从视频里的八拍到可重复的闭环动作",
    "How to Teach a Robot to Dance: Eight Beats of Repeatable Closed-Loop Motion"
   ],
   "desc": [
    "用四秒八拍的手势舞，讲解姿态恢复、动作重定向、残差强化学习和音乐同步，排查连续播放时的肩部跳变。",
    "Follow a four-second dance through pose recovery, retargeting, residual reinforcement learning and music synchronization to diagnose a shoulder jerk at the loop boundary."
   ],
   "sub": [
    "闭环运动控制 · 八拍手势舞",
    "Closed-loop control · An eight-count routine"
   ],
   "keywords": [
    [
     "动作重定向",
     "Motion retargeting"
    ],
    [
     "残差强化学习",
     "Residual reinforcement learning"
    ],
    [
     "闭环控制",
     "Closed-loop control"
    ],
    [
     "音乐同步",
     "Music synchronization"
    ]
   ],
   "richBody": [
    "<p>一段舞，第一遍看上去很流畅，第二遍刚开始，机器人的肩膀却猛地抽了一下。如果只能看一张图，我会把最后一拍和下一轮第一拍放在一起，画出<strong>参考角度、控制指令、实际角度</strong>三条曲线。哪条曲线先出现跳变，往往就能告诉我们应该回到哪一步。</p>\n<p>这篇文章从一段八拍手势舞出发，讲清楚怎样把视频里的动作变成机器人能跟上节拍、能连续重复、也能受控收尾的运动。文中的数字均为教学算例，不能当作设备限值或实机测试结果。</p>\n<h3 style=\"color:var(--brand)\">先把舞写成动作谱</h3>\n<p>设音乐速度为 120 BPM，每拍半秒，八拍共四秒。让一个人先跳一遍，再请另一个人只用一句话描述每两拍里最重要的变化。这样得到的动作谱，能帮助我们决定机器人应该保留哪些细节。</p>\n<div class=\"referenceTableScroll\" tabindex=\"0\"><table class=\"referenceTable\"><thead><tr><th scope=\"col\">节拍</th><th scope=\"col\">观众看到的动作</th><th scope=\"col\">控制器需要保留的特征</th><th scope=\"col\">容易出错的地方</th></tr></thead><tbody><tr><td>1～2</td><td>右手抬起，头随手转</td><td>手腕抬高，视线稍后跟上</td><td>过早转头，手还没动就看向一旁</td></tr><tr><td>3～4</td><td>双臂向两侧打开</td><td>两手在重拍附近同时到达外侧</td><td>强行伸直手肘，换向时出现抖动</td></tr><tr><td>5～6</td><td>双手在胸前交叉</td><td>保留哪只手在前、哪只手在后</td><td>画面里左右腕重叠，估计结果交换身份</td></tr><tr><td>7～8</td><td>收手，准备下一轮</td><td>在下一拍之前完成减速和衔接</td><td>第一遍好看，循环时位置或速度突变</td></tr></tbody></table></div>\n<p>这个例子可以先用固定躯干的双臂机器人完成。换成轮式平台，需要再处理底盘运动。换成双足机器人，还要同时规划支撑脚、接触切换和全身平衡。三者可以共用舞谱，运动约束却有很大区别。</p>\n<blockquote><p>视频与音乐 → 人体姿态与拍点 → 机器人参考轨迹 → 闭环控制器 → 仿真或受控试验 → 误差与事件记录</p><p>关节与接触反馈返回控制器。根据误差记录，回查参考轨迹或拍点时序。</p></blockquote>\n<h3 style=\"color:var(--brand)\">一、把视频变成可信的运动数据</h3>\n<h3>1. 保留视频和音乐的共同时间轴</h3>\n<p>先挑一段人物清楚、镜头稳定、有完整起势和收势的视频。要复现脚步，就要看得见地面和双脚。剪辑时保留声音起点、每帧的显示时间戳和裁切区间。手机视频可能采用可变帧率，直接用帧编号除以标称帧率，会让后半段动作逐渐偏离音乐。</p>\n<p>用秒作为视频、音频和控制器的共同坐标。假设视频为每秒 24 帧，仿真控制为每秒 100 次，四秒内有 96 个图像采样点和 400 个控制采样点。把两组数据都放到同一个四秒区间上插值。位置可以用分段曲线，关节朝向可用四元数球面插值。循环采样时采用左闭右开区间，避免把下一轮的起点重复播放一次。</p>\n<h3>2. 先弄清机器人能做什么</h3>\n<p>从机器人模型中提取连杆长度、关节轴、可动范围、碰撞几何和执行器约束。逐轴核对零位、正方向、单位和关节名称。一个简单的离线检查是只改变模型的右肘角度，观察右腕是否绕预期的轴运动，同时确认左臂和底座没有跟着动。</p>\n<p>动作谱里的“打开双臂”可以有多种实现。固定躯干的平台可以缩小伸展距离，保留双手到达外侧的时刻。差速底盘通常只能向前、向后和转弯，舞者的横移需要重新编排。双足平台则要先决定哪只脚承重，支撑脚接触地面期间应限制滑移，还要为换重心留出时间。</p>\n<h3>3. 恢复人体姿态，给不可靠的帧做标记</h3>\n<p>先跟踪同一个人，再恢复肩、肘、腕、头部和骨盆的三维运动。单目视频里，人物向前移动和摄影机靠近可能产生相似的画面。把手臂相对胸部的运动与人体在世界坐标中的移动分开评价，能避免将镜头运动错误地传给底盘。</p>\n<p>第五拍的交叉手是一个好测试。把左右腕轨迹用不同颜色画回原视频。同时看关节置信度、手臂长度是否突然变化、前后帧的方向是否连续。若两条轨迹交叉后身份交换，先修正左右归属，再平滑。顺序反过来，会把一次识别错误变成一段看似流畅的错误动作。</p>\n<p>短时遮挡可以在两端可信、人物身份一致且没有切镜时插值。长时间缺失或前后关系不确定时，保留缺失标记，重新选片或人工指定关键姿态。比较多种姿态估计方法时，还要说明它们是否共用了同一条全局运动估计。</p>\n<h3 style=\"color:var(--brand)\">二、把人的动作变成机器人的参考轨迹</h3>\n<h3>4. 用空间目标做动作重定向</h3>\n<p>人体和机器人即使肩宽接近，关节轴与臂长也可能不同。可以先求人体肩到肘、肘到腕的两个单位方向，再用机器人自己的臂长重建目标。设机器人肩点为 S，上臂长为 L₁，前臂长为 L₂，转换到机器人坐标系的两个方向为 u 和 v。</p>\n<p style=\"text-align:center\"><strong>E* = S + L₁ u,　W* = E* + L₂ v</strong></p>\n<p>这里的 E* 和 W* 分别是目标肘点和腕点。逆运动学求解器要找到一组关节角，使实际肘腕靠近目标，同时满足关节范围和部件间距要求。保留上一帧解作为初值，可以减少相邻帧在不同肘部姿态之间跳变。</p>\n<p>从几何映射开始，能直观看出坐标和比例是否正确。更复杂的动作可以用 GMR 或 SOMA 生成候选轨迹，也可以用 Mink 做逐帧逆运动学，或用 PyRoki、Pinocchio 与 CasADi 等工具构建整段轨迹优化。比较时固定输入姿态、目标模型、时间轴和后处理，再用同一组独立目标评估。若中间还经过其他骨架的二次映射，应把这部分误差单独列出。</p>\n<p>不同舞步需要不同的优化重点。第三拍张开双臂时优先保留伸展方向，第五拍交叉时提高双手相对位置和前后顺序的重要性。若只有肩、肘、腕三个位置点，前臂绕自身轴线的旋转仍可能不确定。需要掌心朝向时，增加手部关键点或人工朝向目标。碰撞和机械限制应单独检查，不能靠提高动作相似度来抵消。</p>\n<h3>5. 平滑、循环和停止要一起设计</h3>\n<p>位置曲线很光滑，速度曲线仍可能突然掉头。对均匀采样的关节角做一阶、二阶、三阶差分，分别除以采样周期的相应次方，可以近似得到速度、加速度和加加速度（Jerk）。高阶差分会放大噪声，检查尖峰时要回看原始时间戳与姿态估计。</p>\n<p>如果只有几帧异常，可用局部多项式拟合或局部高斯平滑，并让修正量在窗口边缘逐渐归零。如果整段噪声明显，可以尝试全局滤波。若需要保留手腕到达重拍的时刻，可用约束优化，在满足速度、加速度和间距要求的前提下，尽量减小对原轨迹的改动。每次平滑后都要重新计算手腕位置和碰撞距离，尤其是双手交叉的位置。</p>\n<p><strong>循环边界是整段舞里最容易遗漏的一次换向。</strong> 假设最后一拍肩角停在 35°，起始角为 15°。若控制周期为 10 毫秒，直接拼接会要求目标角度以相当于每秒 2,000° 的速度跳变。此时优先修复参考轨迹，继续增加训练轮数很难消除目标本身的断点。</p>\n<p>对需要短暂停稳的接缝，可以把首尾过渡到共同姿态，用五次函数平缓地改变混合权重。</p>\n<p style=\"text-align:center\"><strong>w(s) = 10s³ − 15s⁴ + 6s⁵,　0 ≤ s ≤ 1</strong></p>\n<p>如果舞步需要连续摆动，就应匹配首尾速度与加速度，避免每轮都顿一下。对移动平台，还要保留每一轮的净位移和转向。只把全局位置强制拉回起点，会让底盘产生新的跳变。</p>\n<p>停止过程也要单独仿真。在简化的延迟加匀减速模型中，关节额外运动量约为当前角速度乘以“响应延迟加半个制动时长”。这解释了为什么正常轨迹中手会及时转弯，收到停止请求后却可能继续靠近躯干。应从多个动作相位触发停止，检查过程中最小间距、力矩、支撑和最终姿态。真实制动能力需要独立测量。</p>\n<h3 style=\"color:var(--brand)\">三、让机器人在物理环境中跟上动作</h3>\n<h3>6. 从基础控制器开始，再决定是否需要强化学习</h3>\n<p>先让仿真机器人用位置和速度反馈跟踪参考轨迹，并视模型可信度加入重力或速度前馈。把参考位置、控制指令、实际位置画在同一条时间轴上。手臂静止时持续下垂，优先检查重力补偿、零位和负载。快速换向时明显落后，优先检查延迟、驱动响应和指令限幅。</p>\n<p>如果基础控制器在多种工况下还存在可重复的跟踪偏差，可以尝试残差强化学习。策略读取目标姿态、目标速度、实测跟踪误差、上次输出和动作相位，输出一小段有界补偿。以位置控制为例，可以把目标写成下面的形式。</p>\n<p style=\"text-align:center\"><strong>uₜ = u<sub>base,t</sub> + s ⊙ tanh(π<sub>θ</sub>(oₜ))</strong></p>\n<p>其中，基础控制器给出主要指令，每个关节通过自己的缩放系数限制补偿幅度。控制端仍需独立执行限幅和异常处理。只有策略网络文件，缺少参考轨迹、观测归一化、关节排列或输出缩放，无法复现训练时的行为。</p>\n<p>用 PPO 训练时，先让多个环境从不同动作相位出发，收集状态、动作和奖励。价值网络估计未来收益，策略网络据此提高有利动作的概率。奖励可以覆盖双腕位置、关节姿态、颈部方向和节奏，并惩罚控制突变。对双足舞步还要评价支撑脚滑移、落脚时序和身体平衡。训练时可以从中段重置，验收时要从头连续运行。</p>\n<p>要比较算法，先写出想验证的假设。教师学生策略可以研究额外的模型信息是否有助于抗扰动。自适应探索可以研究高难度片段是否更快学会。AMP 或 DeepMimic 风格的模仿目标需要配合动作风格与关键姿态指标。SAC 可复用历史经验，比较它与 PPO 时应同时报告采样量和计算开销。更换训练物理引擎属于另一个变量，最好分开测试。</p>\n<h3>7. 复测时冻结策略，给每种扰动配一个对照</h3>\n<p>先保留关闭学习补偿的基础控制器作为对照，再用同一份参考动作、同一物理模型和同一组未参与调参的扰动运行各个候选策略。对每次失败保留发生时刻、关节和原因。提前终止的试验只覆盖动作前缀，不能凭更低的平均误差胜出。</p>\n<div class=\"referenceTableScroll\" tabindex=\"0\"><table class=\"referenceTable\"><thead><tr><th scope=\"col\">要回答的问题</th><th scope=\"col\">如何设计试验</th><th scope=\"col\">建议记录</th></tr></thead><tbody><tr><td>动作本身能完成吗</td><td>标准初态，从头执行到尾</td><td>完成率、关节平均误差、左右腕峰值</td></tr><tr><td>是否依赖精确起点</td><td>分别改变初始角度、速度和传感器偏差</td><td>恢复时间、残余偏差</td></tr><tr><td>对模型误差敏感吗</td><td>单独改变质量、惯量、摩擦，再做组合试验</td><td>误差分布、力矩余量、异常位置</td></tr><tr><td>被扰动后能恢复吗</td><td>相同初态和参数下，做有外力与无外力的配对仿真</td><td>额外位移、恢复时间、接触事件</td></tr><tr><td>连续演出会出错吗</td><td>多轮连播，保留物理状态和控制器历史</td><td>接缝峰值、相位漂移、累计位移</td></tr><tr><td>通信不稳会怎样</td><td>分别模拟指令延迟、反馈延迟、抖动和连续丢包</td><td>跟踪误差、过期指令、停止行为</td></tr></tbody></table></div>\n<p>外力恢复时间可以这样量。把同一时刻受扰动与对照试验的右腕位置相减，得到外力引起的额外位移。外力撤销后，找到偏差首次回到预定容差内、并持续满足一段时间的时刻。到曲终仍未恢复的试验应明确记为“未恢复”。直接比较手腕与受扰前的位置，会把舞蹈本来的摆臂也算进误差。</p>\n<h3>8. 用实测数据校准仿真，留一段动作做盲测</h3>\n<p>先在符合设备要求的受控条件下获取带时间戳的指令和反馈。把指令发出、驱动器接收、传感器采样三种时间分开。时钟不同步时，拟合出的电机响应延迟可能包含了一段时钟偏移。</p>\n<p>可以从不同速度、不同负载下的记录估计阻尼、延迟、惯量和执行器饱和特性。用一段数据拟合模型，换另一段动作验证。若所有动作都出现近似固定的时间差，优先核查通信与时钟。若误差随手臂伸展和负载增加而增大，优先核查重力项和力矩余量。根据实测分布设定仿真随机化范围，并把仍未知的参数单独列出。</p>\n<h3 style=\"color:var(--brand)\">四、把动作放回音乐，验证整场表演</h3>\n<h3>9. 音乐对齐要看动作重音</h3>\n<p>从音乐的短时频谱中寻找能量突然上升的时刻，结合节拍周期和人工复核确定强拍。再回到舞谱，选择观众真正看见的动作事件。张开双臂的重音通常在外侧换向附近，快速划过身体的重音可能出现在速度峰值，踏步的重音则可能落在脚接触地面的时刻。</p>\n<p>比较动作事件与音乐拍点的时间差。所有动作都晚了相近的时长，可以先核查音频起点和播放延迟。第一拍准确、后面越来越晚，应检查时间基准和播放速率。只有第五拍偏晚，则局部调整第四拍到第六拍之间的时间分配，保留其他拍点。</p>\n<p><strong>重新对拍会改变动力学需求。</strong> 对同一条路径，若把一秒动作均匀压缩到 0.8 秒，速度变成原来的 1.25 倍，加速度约为 1.56 倍，加加速度约为 1.95 倍。分段变速还会引入额外的加减速。因此，对拍后要用最终时间轴重新计算运动约束，再做闭环回放。</p>\n<h3>10. 用最终版本完成一次从起势到停止的闭环验收</h3>\n<p>把准备表演的音轨、时间映射、参考轨迹、控制器和策略固定在同一个版本中。先检查指令曲线，再让执行器模型在物理仿真中跟踪这些指令。前者能发现不可执行的目标，后者能发现饱和、滞后和接触造成的实际偏差。</p>\n<p>保留全程平均误差、逐帧误差的第 95 百分位、最差单关节偏差、左右手分别的空间误差和关键拍点时间差。把每一次碰撞、越界、姿态失稳和停止失败作为独立事件记录。若演出要循环，连续播放和通信异常就应列为必测项。单遍表现再好，也不能覆盖循环失败。</p>\n<p>回到开头的肩膀抽动。只要保留两版参考轨迹和两版控制器，就可以在仿真中做一个小型交叉试验。下表是一种假设结果，用来说明怎样定位原因。</p>\n<div class=\"referenceTableScroll\" tabindex=\"0\"><table class=\"referenceTable\"><thead><tr><th scope=\"col\">参考轨迹</th><th scope=\"col\">原控制器</th><th scope=\"col\">新控制器</th></tr></thead><tbody><tr><td>直接拼接</td><td>接缝处失败</td><td>接缝处失败</td></tr><tr><td>修复首尾连续性</td><td>连续完成</td><td>连续完成</td></tr></tbody></table></div>\n<p>若观察到这种组合，故障随轨迹变化，优先检查接缝。如果换轨迹没有影响，换控制器后两组都恢复，就该检查控制器内部状态、限幅和反馈。若仅在接入音乐后失败，重新检查时间映射。这种一次只改变一个因素的比较，比反复增加训练轮数更容易找到原因。</p>\n<h3>11. 部署前把“仿真通过”和“硬件已核验”分开记录</h3>\n<p>先做只读核对。确认实体设备身份、关节顺序、零位、旋转方向、编码器单位、驱动模式和当前状态。检查将要运行的模型及参数是否与验收版本一致。对尚未测量的持续力矩、热特性、制动响应和通信超时行为，明确记录“未知”。</p>\n<p>真实设备试验需要依据制造商要求和现场风险评估，由具备相应能力的人员在受控环境中进行。独立急停、断联处理、人员隔离与故障后的恢复条件应事先验证。带重力负载的机械臂在失去驱动力时可能下落，具体停止方式取决于设备的安全设计。仿真通过、网络连通或策略成功加载，均不足以授权现场运行。</p>\n<h3>12. 用执行日志决定下一轮改什么</h3>\n<p>给每次运行保存动作版本、模型版本、时间戳、参考角度、控制指令、实际角度、关节速度、电流、温度和故障事件。将同一关节的三条曲线放在一起，结合音乐事件线排查。</p>\n<div class=\"referenceTableScroll\" tabindex=\"0\"><table class=\"referenceTable\"><thead><tr><th scope=\"col\">看到的现象</th><th scope=\"col\">优先检查</th><th scope=\"col\">可用的对照</th></tr></thead><tbody><tr><td>人体骨架在双手交叉后换了左右</td><td>人物跟踪与遮挡修复</td><td>在原画面叠加左右腕标记</td></tr><tr><td>骨架正确，机器人模型把手伸错方向</td><td>坐标变换、关节轴和工具坐标</td><td>单关节模型回放</td></tr><tr><td>参考平滑，控制指令突然变化</td><td>相位切换、历史动作和补偿限幅</td><td>关闭学习补偿做仿真对照</td></tr><tr><td>指令平滑，实际角度总是慢半拍</td><td>时间同步、驱动延迟、负载和饱和</td><td>对比慢速和原速记录</td></tr><tr><td>单遍正常，连播出错</td><td>首尾位置、速度、控制器历史</td><td>保持状态连续，单独替换接缝</td></tr><tr><td>动作跟得准，观众却觉得没踩点</td><td>动作重音选择和音频输出延迟</td><td>对齐实际换向、落脚与声音事件</td></tr></tbody></table></div>\n<p>每次只改变一个可解释的因素，再用相同的舞谱和保留工况复测。关节误差下降了，还要回看手是否抬到了该有的高度、交叉时前后顺序是否正确、下一轮起势是否自然。过度平滑也会让一段舞失去特点。</p>\n<h3 style=\"color:var(--brand)\">回到第一拍</h3>\n<p>如果只做一个最小演示，就选上面这四秒的八拍。先在仿真中标出张臂、交叉、收手三个事件，然后连续播放多轮，把接缝前后一拍放大。最后把声音打开，观察听到重拍的那一刻，手究竟是在抵达、经过，还是已经离开目标。</p>\n<p>做到这一步，你就能分别回答三个问题。舞谱里的动作有没有保留下来？机器人在物理约束下能否跟上？下一轮开始或表演中断时，它能否按预期衔接和停止？这三个问题决定了接下来该改舞谱、改参考轨迹，还是改控制器。</p>",
    "<p>The first run looks smooth. Then, just as the music loops, the robot’s shoulder jerks. If I could see only one plot, I’d put the last beat and the next downbeat side by side and overlay three signals: <strong>the reference angle, the controller command and the measured angle</strong>. The first trace to jump usually tells me where to look.</p>\n<p>We’ll use an eight-count hand routine to build a movement that a robot can perform on time, repeat continuously and bring to a controlled stop. All numbers are teaching examples. They describe neither hardware limits nor measured performance.</p>\n<h3 style=\"color:var(--brand)\">Write a movement score</h3>\n<p>At 120 BPM, each beat lasts half a second and eight beats take four seconds. Ask someone to dance the phrase, then ask a second person to describe the most important change in each pair of beats in a single sentence. That gives us a score we can use to decide which details matter.</p>\n<div class=\"referenceTableScroll\" tabindex=\"0\"><table class=\"referenceTable\"><thead><tr><th scope=\"col\">Beats</th><th scope=\"col\">What the audience sees</th><th scope=\"col\">What to preserve</th><th scope=\"col\">Common failure</th></tr></thead><tbody><tr><td>1–2</td><td>The right hand rises and the head follows.</td><td>The wrist leads the gaze slightly.</td><td>The head turns before the hand moves.</td></tr><tr><td>3–4</td><td>Both arms open wide.</td><td>Both hands reach their outer marks together near the accent.</td><td>The elbows lock and chatter as the arms reverse.</td></tr><tr><td>5–6</td><td>The hands cross in front of the chest.</td><td>Keep the nearer hand in front.</td><td>The tracker swaps wrists when they overlap.</td></tr><tr><td>7–8</td><td>The hands return for the next phrase.</td><td>Decelerate and connect to the next downbeat.</td><td>Position or velocity jumps on the second pass.</td></tr></tbody></table></div>\n<p>Start with two arms on a fixed torso. A wheeled robot also needs a path for its base. A biped needs a support foot, a contact schedule and a plan for whole-body balance. All three can use the same score under very different constraints.</p>\n<blockquote><p>Video and music → Pose and beats → Robot reference → Feedback controller → Simulation or controlled trial → Errors and events</p><p>Joint and contact measurements feed back into the controller. Trace recorded errors back to the reference or beat timing.</p></blockquote>\n<h3 style=\"color:var(--brand)\">I. Extract trustworthy motion data</h3>\n<h3>1. Keep video and music on one clock</h3>\n<p>Choose a steady shot with a clear view of the dancer, including the lead-in and finish. For footwork, keep both feet and the floor visible. Preserve the audio start time, frame presentation timestamps and trim boundaries. With variable-frame-rate phone footage, dividing frame numbers by the nominal frame rate can gradually pull movement away from the music.</p>\n<p>Express video, audio and control time in seconds. At 24 frames per second and 100 control updates per second, four seconds contain 96 images and 400 control samples. Interpolate on that same interval using piecewise curves for position and spherical interpolation between unit quaternions for orientation. Sample loops on a half-open interval so the next downbeat plays only once.</p>\n<h3>2. Establish what the robot can do</h3>\n<p>Extract link lengths, joint axes, ranges of motion, collision geometry and actuator limits from the model. Verify joint names, zeros, signs and units one axis at a time. In an offline model, change only the right elbow angle. The right wrist should move around the expected axis while the left arm and base stay still.</p>\n<p>There are several ways to open the arms. A fixed torso can trade reach for timing. A differential-drive base can move forward, reverse and turn, so a sideways step needs new choreography. For a biped, choose the load-bearing foot first, constrain slip during stance and allow time to shift weight.</p>\n<h3>3. Recover the pose and flag uncertain frames</h3>\n<p>Track one person throughout the shot, then estimate the 3D motion of the shoulders, elbows, wrists, head and pelvis. In monocular footage, a dancer stepping forward can look like a camera moving closer. Score arm motion relative to the chest separately from motion through the world so the base doesn’t follow the camera.</p>\n<p>Beat five is a useful test. Overlay the two wrist tracks in different colors. Look for low joint confidence, sudden changes in arm length and abrupt changes in direction. If wrist identities switch after the crossing, correct the labels before smoothing. Otherwise a single detection error turns into a smooth but incorrect gesture.</p>\n<p>Interpolate a short occlusion only when both endpoints are reliable, the subject is unchanged and there is no cut. For a longer gap or ambiguous depth order, keep the missing-data flag and choose another take or specify a key pose by hand. When comparing pose estimators, disclose any shared estimate of global motion.</p>\n<h3 style=\"color:var(--brand)\">II. Build a reference trajectory for the robot</h3>\n<h3>4. Retarget spatial goals</h3>\n<p>Even with similar shoulder widths, people and robots can have different arm lengths and joint axes. Compute unit vectors from shoulder to elbow and elbow to wrist, transform them into the robot frame and rebuild the targets with the robot’s own dimensions. Let S be the shoulder, L₁ and L₂ the upper-arm and forearm lengths, and u and v the transformed directions.</p>\n<p style=\"text-align:center\"><strong>E* = S + L₁ u,　W* = E* + L₂ v</strong></p>\n<p>E* and W* are the target elbow and wrist positions. Inverse kinematics finds joint angles that bring both close to their targets while respecting joint limits and clearance. Starting each solve from the previous solution helps prevent sudden switches between elbow configurations.</p>\n<p>A geometric baseline makes scale and frame errors easy to see. For more complex motion, generate candidates with GMR or SOMA, solve frame by frame with Mink, or optimize a sequence with PyRoki or Pinocchio and CasADi. Hold the input poses, robot, timeline and postprocessing fixed. Score all candidates against independent targets and report any error from mapping through an intermediate skeleton separately.</p>\n<p>On beat three, emphasize reach direction. On beat five, give more weight to relative hand position and depth order. Shoulder, elbow and wrist positions alone may leave forearm roll undetermined. Add hand landmarks or specify palm orientation explicitly. Check collisions and mechanical limits independently of similarity scores.</p>\n<h3>5. Design smoothing, looping and stopping together</h3>\n<p>A smooth position trace can hide a sharp velocity reversal. For uniformly sampled angles, divide first, second and third differences by the corresponding powers of the sampling interval to estimate velocity, acceleration and jerk. Higher differences amplify noise. Check spikes against raw timestamps and pose estimates.</p>\n<p>For isolated glitches, fit a local polynomial or apply a local Gaussian filter, tapering the correction to zero at the edges. For pervasive noise, try a global filter. To keep the wrist on the beat, constrain its arrival time and minimize trajectory changes subject to speed, acceleration and clearance limits. Recompute wrist positions and collision distances after every pass, especially at the crossing.</p>\n<p><strong>The easiest reversal to miss is the loop boundary.</strong> Suppose the shoulder finishes at 35° and starts at 15°. A direct splice over a 10 ms control period implies a target speed of 2,000° per second. Fix the reference first. More training cannot remove a discontinuity in the target.</p>\n<p>For a brief pause at the seam, blend both ends toward a common pose using this quintic weight over normalized time.</p>\n<p style=\"text-align:center\"><strong>w(s) = 10s³ − 15s⁴ + 6s⁵,　0 ≤ s ≤ 1</strong></p>\n<p>For continuous swinging, match velocity and acceleration across the seam so the robot doesn’t pause every cycle. On a mobile base, carry forward the net displacement and heading change of each phrase. Resetting the global position introduces another jump.</p>\n<p>Simulate stops separately. Under a simple model with a delay followed by uniform deceleration, extra joint travel equals the current angular velocity multiplied by (response delay + half the braking time). A hand that normally turns away can keep moving toward the torso during a stop. Trigger stops at several phases and check minimum clearance, torque, support and final posture. Measure actual braking performance independently.</p>\n<h3 style=\"color:var(--brand)\">III. Track the motion under physical constraints</h3>\n<h3>6. Start with feedback control and test whether learning helps</h3>\n<p>First track the reference in simulation with position and velocity feedback. Add gravity compensation or velocity feedforward when the model warrants it. Plot the reference, command and measurement together. Steady droop suggests checking gravity compensation, zero offsets and payload. Lag at fast reversals points toward latency, actuator response or command limits.</p>\n<p>If systematic errors persist across conditions, try residual reinforcement learning. Feed the policy target pose and velocity, measured error, previous output and motion phase. Have it produce a bounded correction. For a position command, one possible form is</p>\n<p style=\"text-align:center\"><strong>uₜ = u<sub>base,t</sub> + s ⊙ tanh(π<sub>θ</sub>(oₜ))</strong></p>\n<p>The base controller supplies the main command. Each joint has its own correction scale. Enforce limits and fault handling independently at the controller. To reproduce the behavior, keep the reference, observation normalization, joint order and output scales alongside the policy weights.</p>\n<p>With PPO, start parallel environments at different phases and collect states, actions and rewards. A value network estimates future returns, helping the policy favor useful actions. Reward wrist position, joint pose, neck direction and timing, and penalize abrupt commands. For bipeds, include stance-foot slip, touchdown timing and balance. Mid-phrase resets help training. Acceptance trials must run continuously from the start.</p>\n<p>Pick a hypothesis before comparing algorithms. Teacher–student training can test whether privileged model information improves robustness. Adaptive exploration can test how quickly a difficult passage is learned. For AMP or DeepMimic-style objectives, evaluate style and key poses. SAC can reuse experience, so report both sample counts and compute when comparing it with PPO. Test changes to the physics engine separately.</p>\n<h3>7. Freeze the policy and pair each disturbance with a control run</h3>\n<p>Keep a baseline with learned corrections disabled. Run every candidate on the same motion, model and held-out disturbances. Log the time, joint and cause of each failure. A run that ends early covers only a prefix and should never win on mean error alone.</p>\n<div class=\"referenceTableScroll\" tabindex=\"0\"><table class=\"referenceTable\"><thead><tr><th scope=\"col\">Question</th><th scope=\"col\">Trial design</th><th scope=\"col\">What to record</th></tr></thead><tbody><tr><td>Can it finish?</td><td>Run the whole phrase from the nominal start.</td><td>Completion rate, mean joint error, peak error for each wrist</td></tr><tr><td>Does the start matter?</td><td>Vary initial angles, velocities and sensor bias separately.</td><td>Recovery time and residual error</td></tr><tr><td>How sensitive is it to modeling errors?</td><td>Vary mass, inertia and friction separately, then together.</td><td>Error distribution, torque margin and failure location</td></tr><tr><td>Can it recover from a push?</td><td>Pair runs with and without a force from identical initial states and parameters.</td><td>Extra displacement, recovery time and contacts</td></tr><tr><td>Can it repeat?</td><td>Loop without clearing physical state or controller history.</td><td>Seam peaks, phase drift and cumulative displacement</td></tr><tr><td>What if communication degrades?</td><td>Test command delay, feedback delay, jitter and burst losses separately.</td><td>Tracking error, stale commands and stopping behavior</td></tr></tbody></table></div>\n<p>To measure recovery, subtract the control run’s right wrist position from the disturbed run’s at each timestamp. After the force ends, find the first time the difference returns within tolerance and stays there for a specified interval. Mark runs still outside that criterion at the end as unrecovered. Comparing with the wrist position before the push would count the dance itself as error.</p>\n<h3>8. Calibrate the simulation and hold out an unseen phrase</h3>\n<p>Collect timestamped commands and feedback under controlled conditions appropriate to the equipment. Distinguish command transmission, actuator receipt and sensor sampling. Unsynchronized clocks can make a clock offset look like motor delay.</p>\n<p>Estimate damping, latency, inertia and actuator saturation across speeds and loads. Fit on one sequence and validate on another. A nearly constant lag across motions suggests checking clocks and communication. Error that grows with reach and payload suggests checking gravity and torque margin. Set simulation randomization ranges from measured distributions and list unknown parameters separately.</p>\n<h3 style=\"color:var(--brand)\">IV. Reunite motion and music</h3>\n<h3>9. Match the accents the audience sees</h3>\n<p>Look for sudden rises in short-time spectral energy. Use beat periodicity and a listening pass to identify strong beats. Then choose visible events in the score. An arm opening often accents the outer reversal, a sweep may accent peak speed, and a step may accent ground contact.</p>\n<p>Measure each event’s offset from its beat. For a constant delay, check the audio start and playback latency. If the first beat lands but later ones drift, check time bases and playback rate. If only beat five is late, redistribute time between beats four and six while preserving the other anchors.</p>\n<p><strong>Retiming changes the physical demands.</strong> Compressing one second of motion uniformly into 0.8 seconds multiplies speed by 1.25, acceleration by about 1.56 and jerk by about 1.95. Variable playback rates introduce additional acceleration. Recheck constraints on the final timeline and repeat closed-loop playback.</p>\n<h3>10. Test the final performance from preparation to stop</h3>\n<p>Version the soundtrack, time mapping, trajectory, controller and policy together. Inspect the commands first. Then have simulated actuators track them. The first check catches infeasible targets. The second reveals the effects of saturation, lag and contact.</p>\n<p>Record mean error, the 95th percentile of frame errors, worst single-joint deviation, spatial errors for each hand and timing errors on key beats. Log each collision, limit violation, loss of balance and failed stop separately. For a looping performance, include continuous playback and communication faults. One clean pass cannot establish repeatability.</p>\n<p>Return to that shoulder jerk. With two references and two controllers, we can run a small crossover test in simulation. Here is a hypothetical result.</p>\n<div class=\"referenceTableScroll\" tabindex=\"0\"><table class=\"referenceTable\"><thead><tr><th scope=\"col\">Reference</th><th scope=\"col\">Original controller</th><th scope=\"col\">New controller</th></tr></thead><tbody><tr><td>Direct splice</td><td>Fails at seam</td><td>Fails at seam</td></tr><tr><td>Continuous seam</td><td>Completes all loops</td><td>Completes all loops</td></tr></tbody></table></div>\n<p>Here the fault follows the reference, so inspect the seam. If both references work only with the new controller, check controller state, limits and feedback. If the failure appears only with music, check the time mapping. Changing one factor at a time gives a clearer diagnosis than repeatedly extending training.</p>\n<h3>11. Record simulation and hardware verification separately</h3>\n<p>Begin with read-only checks of device identity, joint order, zero positions, rotation signs, encoder units, drive modes and current state. Match the model and parameters to the accepted version. Mark unmeasured continuous torque, thermal characteristics, braking response and timeout behavior as unknown.</p>\n<p>Qualified personnel should conduct physical trials in a controlled area under manufacturer guidance and a site-specific risk assessment. Verify independent emergency stopping, communication-loss handling, separation from people and recovery conditions in advance. A gravity-loaded arm can fall when power is removed. The correct stop depends on the equipment’s safety design. Simulation success, connectivity and successful policy loading do not establish readiness for live operation.</p>\n<h3>12. Let logs guide the next change</h3>\n<p>Save motion and model versions, timestamps, reference angles, commands, measured angles, joint velocities, current, temperatures and faults for each run. Overlay the three traces for one joint and mark the musical events.</p>\n<div class=\"referenceTableScroll\" tabindex=\"0\"><table class=\"referenceTable\"><thead><tr><th scope=\"col\">Symptom</th><th scope=\"col\">Check first</th><th scope=\"col\">Comparison</th></tr></thead><tbody><tr><td>Wrists swap after crossing</td><td>Tracking and occlusion repair</td><td>Overlay labeled wrists on the video.</td></tr><tr><td>The skeleton is correct but the robot reaches the wrong way</td><td>Transforms, joint axes and tool frames</td><td>Replay one joint at a time.</td></tr><tr><td>Smooth reference, sudden command</td><td>Phase transitions, action history and residual limits</td><td>Disable learned corrections in simulation.</td></tr><tr><td>Smooth command, late response</td><td>Clocks, actuator delay, load and saturation</td><td>Compare slow and full-speed runs.</td></tr><tr><td>One pass works but loops fail</td><td>Endpoint positions, velocities and controller history</td><td>Preserve state and replace only the seam.</td></tr><tr><td>Accurate tracking looks off beat</td><td>Accent selection and audio latency</td><td>Align actual reversals, footfalls and sounds.</td></tr></tbody></table></div>\n<p>Change one interpretable factor and rerun the same score under held-out conditions. Even when joint errors fall, check wrist height, depth order at the crossing and the next opening gesture. Excessive smoothing can erase what makes the phrase distinctive.</p>\n<h3 style=\"color:var(--brand)\">Back to beat one</h3>\n<p>For a minimal demonstration, use just those four seconds. Mark the opening, crossing and return in simulation. Loop several times and zoom in on the beat on either side of the seam. Turn on the sound. At the instant you hear the accent, is the hand arriving, passing through or already moving away?</p>\n<p>You can now ask three separate questions. Did the choreography survive the mapping? Can the robot follow it under physical constraints? Can it start the next phrase or stop mid-performance as intended? The answers tell you whether to revise the score, the reference or the controller.</p>"
   ],
   "links": []
  },
  {
   "id": "robot-dance-workflow",
   "relatedArticle": "robot-dance-control",
   "area": "practice",
   "project": "g1",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "from": "2026-12",
   "image": 4,
   "title": [
    "人形机器人如何自主跳舞｜从舞蹈视频到真机执行的八步流程",
    "From Dance Video to an Autonomous Humanoid Performance in Eight Steps"
   ],
   "desc": [
    "从三维姿态提取、动作重定向到强化学习、仿真复测和音乐同步，说明八个环节的阶段产出与检查项。",
    "Eight steps from 3D pose recovery and motion retargeting to reinforcement learning, simulation checks, hardware deployment and music synchronization."
   ],
   "sub": [
    "全身运动控制 · 舞蹈复现",
    "Whole-body control · Dance reproduction"
   ],
   "keywords": [
    [
     "动作重定向",
     "Motion retargeting"
    ],
    [
     "强化学习",
     "Reinforcement learning"
    ],
    [
     "虚实迁移",
     "Sim-to-Real"
    ],
    [
     "音乐同步",
     "Music synchronization"
    ]
   ],
   "richBody": [
    "<p>视频提供的是要模仿的动作和节奏。要让机器人自主跳完整段舞，还需要把人体动作转成机器人可执行的参考轨迹，并训练跟踪策略，在执行中根据状态反馈维持平衡。下面按八步从视频走到带音乐的实机演出。</p>\n<h3>01 导入舞蹈视频</h3>\n<p>选择身体、双脚和地面都可见的片段。保留原始帧的时间戳、帧率和音轨，记录起舞、换步、落脚与收尾的位置。用几个节拍清晰的片段先跑通流程，再处理完整舞序。</p>\n<p><strong>阶段产出</strong> · 带时间轴的视频和重点节拍</p>\n<h3>02 提取人体三维姿态</h3>\n<p>逐帧估计人体关节和骨盆轨迹，统一坐标系、朝向和尺度。单目视频会受遮挡和深度歧义影响，尤其要复核转身、交叉步和落脚。短时缺失可以插值，落脚时刻和明显的踢腿峰值要单独检查，避免被平滑抹掉。</p>\n<p><strong>阶段产出</strong> · 人体骨架、骨盆轨迹和接触标注</p>\n<h3>03 重定向到机器人</h3>\n<p>按目标机器人的骨架、关节范围和肢体比例重建动作。用逆运动学尽量保留关键姿态、手脚轨迹和舞步方向，优先对齐支撑脚和换重心的时机。遇到机器人无法达到的姿态，缩小动作幅度或调整步长。</p>\n<p><strong>阶段产出</strong> · 机器人参考关节轨迹和支撑脚时序</p>\n<h3>04 优化轨迹并做安全检查</h3>\n<p>在仿真中检查自碰撞、脚底穿地、支撑脚滑移，以及关节角度、速度和预计力矩。重点处理起舞、转身换步和收尾，给重心转移留出时间。保留能回到站姿的首尾过渡；超出设备规格的动作先改编，再重新检查。</p>\n<p><strong>阶段产出</strong> · 通过约束检查的全身参考动作</p>\n<h3>05 训练强化学习策略</h3>\n<p>用处理后的轨迹做运动跟踪目标。在 Isaac Lab 等仿真环境中训练策略，让它根据机器人当前状态和参考动作输出控制目标。奖励可衡量关节、骨盆、足端和朝向的跟踪误差，并约束打滑和控制动作突变。先练单段，再练段间连接和整段舞序。</p>\n<p><strong>阶段产出</strong> · 可复现的策略、训练配置和验证片段</p>\n<h3>06 仿真复测与对比</h3>\n<p>在相同起始姿态和动作参考下，对比参考轨迹回放与闭环策略。分别记录全程完成率、骨盆和足端跟踪误差、落脚节拍偏差和越限事件。可用 MuJoCo 做独立复测，统一关节顺序、观测尺度和控制周期，并记录跌倒、失跟及落脚错误发生在哪一段。</p>\n<p><strong>阶段产出</strong> · 可复查的对比结果和失败记录</p>\n<h3>07 从仿真迁移到真机</h3>\n<p>先核对实机的关节方向、零位、控制周期和执行器限制，用测量结果校准仿真。根据可测的差异设置摩擦、质量、传感噪声、通信和执行延迟的扰动范围。真机测试应在隔离场地，由受训人员监督，按厂商要求配置急停和防护，先验证站姿和低幅动作，再逐段验收。</p>\n<p><strong>阶段产出</strong> · 实机配置、分阶段验收记录</p>\n<h3>08 部署并同步音乐</h3>\n<p>提前标记音乐重拍与舞步落脚点，用同一单调时钟对齐音频开始和舞序起点。记录实际落脚与目标节拍的偏差，补偿可测的固定音频延迟，并验证整段是否有漂移。播放、暂停和停止需要和机器人安全状态联动；同步测试先用短片段，逐步扩到整段。</p>\n<p><strong>阶段产出</strong> · 可重复演出的舞序、音轨与同步记录</p>\n<h3>G1 仿真案例</h3>\n<p>现有 G1 案例在 MuJoCo 中用一套策略跟踪 29 个关节，完成了 41.2 秒六段连跳。这个结果验证了仿真中的整段动作跟踪。真机虚实迁移、整段演出和带音乐同步仍需分别验收。</p>",
    "<p>The source video provides the movement and rhythm to imitate. For the robot to perform the whole routine autonomously, it also needs a feasible motion reference and a tracking policy that uses feedback to maintain balance. These eight steps connect video processing to a hardware performance with music.</p>\n<h3>01 Ingest the dance video</h3>\n<p>Choose footage that shows the whole body, both feet and the floor. Keep its frame timestamps, frame rate and audio, and mark the start, transitions, footfalls and ending. Test the pipeline on a short phrase before processing the full routine.</p>\n<p><strong>Deliverable</strong> · A timestamped video with key beats</p>\n<h3>02 Recover the dancer’s 3D pose</h3>\n<p>Estimate 3D joints and the pelvis trajectory frame by frame, then normalize coordinates, facing and scale. Monocular depth and occlusion make turns, crossed steps and footfalls worth checking by hand. Interpolate short gaps and verify that smoothing preserves foot contacts and intentional motion peaks.</p>\n<p><strong>Deliverable</strong> · A human skeleton, pelvis trajectory and contact labels</p>\n<h3>03 Retarget to the robot</h3>\n<p>Reconstruct the motion for the robot’s link lengths, joint ranges and degrees of freedom. Use inverse kinematics to preserve important poses and end-effector paths, prioritizing support-foot contact and weight shifts. Reduce the range or shorten a step when a pose is unreachable.</p>\n<p><strong>Deliverable</strong> · A robot joint reference and support-foot timing</p>\n<h3>04 Optimize and check the motion</h3>\n<p>In simulation, check self-collisions, ground penetration, support-foot slip, joint range, speed and expected torque. Review the start, turns, step changes and finish, leaving time for weight transfer. Include stable transitions into and out of the routine. Rework any motion that exceeds hardware specifications before proceeding.</p>\n<p><strong>Deliverable</strong> · A whole-body reference checked against robot limits</p>\n<h3>05 Train a reinforcement learning policy</h3>\n<p>Train a motion-tracking policy in a simulator such as Isaac Lab. The policy turns feedback and the reference motion into control targets. The reward can measure joint, pelvis, foot and heading errors while penalizing slip and abrupt control changes. Start with individual phrases, then train transitions and the full sequence.</p>\n<p><strong>Deliverable</strong> · A policy, reproducible training configuration and validation clips</p>\n<h3>06 Retest and compare in simulation</h3>\n<p>Compare reference playback with the closed-loop policy from matching starting poses and references. Track completion, pelvis and foot errors, footfall timing and limit violations. An independent MuJoCo replay can help expose simulator-specific assumptions. Align joint order, observation scaling and control periods, and log where any fall or loss of tracking occurs.</p>\n<p><strong>Deliverable</strong> · Comparable results and a failure log</p>\n<h3>07 Transfer from simulation to hardware</h3>\n<p>Check joint directions, zero offsets, timing and actuator limits on the physical platform and use measurements to calibrate simulation. Set perturbation ranges for friction, mass, noise and delay based on observed variation. Use an exclusion zone, a trained operator, emergency stop access and manufacturer-approved safeguards. Validate standing and low-amplitude motion before testing successive phrases.</p>\n<p><strong>Deliverable</strong> · Hardware configuration and staged acceptance records</p>\n<h3>08 Deploy and synchronize the music</h3>\n<p>Mark musical accents and corresponding footfalls. Use a shared monotonic clock to align audio playback and the motion timeline. Measure actual footfalls against the beat markers, compensate measured fixed audio delay and check drift over the routine. Tie playback, pause and stop to the robot’s safety state. Validate timing on short phrases before running the full routine.</p>\n<p><strong>Deliverable</strong> · A repeatable routine, audio track and synchronization log</p>\n<h3>G1 simulation example</h3>\n<p>The current G1 example uses one policy to track 29 joints through a 41.2-second, six-part routine in MuJoCo. It validates full-routine tracking in simulation. Hardware transfer, a complete hardware performance and synchronization with music each require their own validation.</p>"
   ],
   "links": [
    [
     "全身动作跟踪论文 · BeyondMimic",
     "Whole-body motion tracking · BeyondMimic",
     "https://arxiv.org/abs/2508.08241"
    ],
    [
     "Isaac Lab 执行器文档",
     "Isaac Lab actuator documentation",
     "https://isaac-sim.github.io/IsaacLab/v3.1.0/source/concepts/actuators.html"
    ],
    [
     "MuJoCo 接触与约束文档",
     "MuJoCo contact and constraint documentation",
     "https://mujoco.readthedocs.io/en/stable/computation.html"
    ]
   ]
  },
  {
   "id": "paper-doorman",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "DoorMan｜人形机器人怎样从仿真学会开门？",
    "DoorMan | Learning to open doors in simulation"
   ],
   "desc": [
    "作者用带完整状态的教师策略训练人形机器人与铰接门交互，再让只依赖 RGB 视觉的学生策略学习，最后在仿真中用 GRPO 微调。整套策略在仿真中训练，并在真机上测试不同门型。",
    "这篇论文值得看开门为何是长时程任务。机器人要靠近、操作门把手，并在门运动时协调身体和脚步。"
   ],
   "sub": [
    "视觉 Sim-to-Real · 开门",
    "Visual Sim-to-Real · Door opening"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "作者用带完整状态的教师策略训练人形机器人与铰接门交互，再让只依赖 RGB 视觉的学生策略学习，最后在仿真中用 GRPO 微调。整套策略在仿真中训练，并在真机上测试不同门型。",
     "这篇论文值得看开门为何是长时程任务。机器人要靠近、操作门把手，并在门运动时协调身体和脚步。"
    ],
    [
     "The authors train a teacher with access to full simulator state, transfer its behavior to an RGB-based student, and refine the student in simulation with GRPO. They test the resulting policy on real hardware across door types.",
     "Door opening makes the value of whole-body coordination concrete. The robot has to approach, operate the handle and move as the door swings."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2512.01061"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "paper-pi-rl",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "πRL｜给流匹配 VLA 做在线强化学习",
    "πRL | Online reinforcement learning for flow-based VLAs"
   ],
   "desc": [
    "流匹配能生成连续动作，但通常无法直接得到在线策略梯度需要的动作对数似然。论文提出两条路径，Flow-Noise 在去噪过程中引入可学习噪声，Flow-SDE 将去噪写为随机过程并用于探索。",
    "读实验时可以比较两条路径各自如何引入随机性，以及在线交互能否改善分布外任务的表现。"
   ],
   "sub": [
    "在线强化学习 · 流匹配",
    "Online RL · Flow matching"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "流匹配能生成连续动作，但通常无法直接得到在线策略梯度需要的动作对数似然。论文提出两条路径，Flow-Noise 在去噪过程中引入可学习噪声，Flow-SDE 将去噪写为随机过程并用于探索。",
     "读实验时可以比较两条路径各自如何引入随机性，以及在线交互能否改善分布外任务的表现。"
    ],
    [
     "The paper studies online RL for flow-based action policies, where action log-likelihoods are hard to compute. Flow-Noise introduces learned noise during denoising, while Flow-SDE uses a stochastic formulation to support exploration.",
     "Compare where each method adds randomness and how the online updates affect out-of-distribution evaluation."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2510.25889"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "paper-smolvla",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "SmolVLA｜小型 VLA 的训练与异步推理",
    "SmolVLA | Compact VLA training and asynchronous inference"
   ],
   "desc": [
    "SmolVLA 利用社区采集的机器人数据训练轻量策略，目标是降低训练和部署成本。它按动作块生成控制指令，并把下一段动作的预测与当前动作的执行分开。",
    "做低成本机械臂原型时，可关注异步推理如何减少等待，也可以核对不同硬件上推理耗时和控制连续性的取舍。"
   ],
   "sub": [
    "轻量 VLA · 异步推理",
    "Compact VLA · Asynchronous inference"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "SmolVLA 利用社区采集的机器人数据训练轻量策略，目标是降低训练和部署成本。它按动作块生成控制指令，并把下一段动作的预测与当前动作的执行分开。",
     "做低成本机械臂原型时，可关注异步推理如何减少等待，也可以核对不同硬件上推理耗时和控制连续性的取舍。"
    ],
    [
     "SmolVLA trains a compact policy with community-collected robot data. Its asynchronous stack can predict an upcoming action chunk while the robot executes the current one.",
     "For a low-cost arm prototype, the useful comparison is how inference latency and action continuity change across hardware."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2506.01844"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "paper-tinyvla",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "TinyVLA｜用轻量多模态主干做机器人操作",
    "TinyVLA | A compact multimodal backbone for manipulation"
   ],
   "desc": [
    "TinyVLA 从已有的轻量多模态模型出发，在机器人微调阶段接入扩散动作解码器。论文省去了额外的大规模机器人预训练阶段，在仿真和真机上研究推理速度、数据效率及泛化。",
    "阅读重点是视觉语言主干与动作解码器如何分工，以及相同任务下速度和成功率如何一起比较。"
   ],
   "sub": [
    "轻量 VLA · 扩散动作头",
    "Compact VLA · Diffusion decoder"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "TinyVLA 从已有的轻量多模态模型出发，在机器人微调阶段接入扩散动作解码器。论文省去了额外的大规模机器人预训练阶段，在仿真和真机上研究推理速度、数据效率及泛化。",
     "阅读重点是视觉语言主干与动作解码器如何分工，以及相同任务下速度和成功率如何一起比较。"
    ],
    [
     "TinyVLA starts from a compact pretrained multimodal backbone and adds a diffusion action decoder during robot fine-tuning. The experiments examine latency, data efficiency and generalization without a separate large-scale robot pretraining stage.",
     "Look at the division of work between the backbone and decoder, then compare speed and success under matching task conditions."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2409.12514"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "paper-viral",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "VIRAL｜从仿真视觉训练到 G1 真机全身操作",
    "VIRAL | From simulated vision to whole-body manipulation on G1"
   ],
   "desc": [
    "VIRAL 先在仿真中用完整状态训练强化学习教师，再通过模仿和在线 DAgger 训练基于视觉的学生。团队随机化光照、材质、相机和延时，并针对手部和相机校准仿真，在宇树 G1 上进行零样本部署。",
    "论文的消融可以帮助判断哪些差异要靠随机化覆盖，哪些来自需要专门对齐的硬件参数。"
   ],
   "sub": [
    "人形机器人 · 教师学生训练",
    "Humanoids · Teacher–student learning"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "VIRAL 先在仿真中用完整状态训练强化学习教师，再通过模仿和在线 DAgger 训练基于视觉的学生。团队随机化光照、材质、相机和延时，并针对手部和相机校准仿真，在宇树 G1 上进行零样本部署。",
     "论文的消融可以帮助判断哪些差异要靠随机化覆盖，哪些来自需要专门对齐的硬件参数。"
    ],
    [
     "VIRAL learns a privileged teacher in simulation and distills a visual student with imitation and online DAgger. The authors randomize appearance, camera settings and delays, align the simulated hands and cameras, and deploy on Unitree G1 without real-world fine-tuning.",
     "The ablations help distinguish variation that randomization can cover from hardware parameters that benefit from explicit calibration."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2511.15200"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "paper-halo",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "HALO｜把文字推理、视觉子目标和动作接起来",
    "HALO | Connecting language reasoning, visual subgoals and action"
   ],
   "desc": [
    "HALO 按任务推理、视觉子目标预测、动作生成三个步骤组织机器人策略。模型用不同的 Transformer 专家分工，并用自动生成的多模态推理数据训练。",
    "重点看视觉子目标对长任务的作用，尤其是它在环境变化时如何帮助策略判断下一步。"
   ],
   "sub": [
    "多模态推理 · 视觉预见",
    "Multimodal reasoning · Visual foresight"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "HALO 按任务推理、视觉子目标预测、动作生成三个步骤组织机器人策略。模型用不同的 Transformer 专家分工，并用自动生成的多模态推理数据训练。",
     "重点看视觉子目标对长任务的作用，尤其是它在环境变化时如何帮助策略判断下一步。"
    ],
    [
     "HALO sequences textual task reasoning, visual subgoal prediction and action generation. Specialized Transformer experts handle the three functions and learn from synthesized multimodal reasoning data.",
     "The experiments are useful for examining when an intermediate visual target helps in longer tasks and under unfamiliar conditions."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2602.21157"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "paper-rdt2",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "RDT2｜用 UMI 示范研究跨本体泛化",
    "RDT2 | Studying cross-embodiment transfer with UMI"
   ],
   "desc": [
    "RDT2 使用增强版 UMI 采集超过一万小时示范，从 7B 视觉语言模型出发，通过残差向量量化、流匹配和蒸馏连接语义与连续控制。论文评估了新物体、新环境、新指令和不同机器人平台上的零样本表现。",
    "值得对照采集接口与部署接口的差异。跨本体测试的结论要结合论文实际使用的机器人和任务来读。"
   ],
   "sub": [
    "UMI 示范 · 零样本迁移",
    "UMI demonstrations · Zero-shot transfer"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "RDT2 使用增强版 UMI 采集超过一万小时示范，从 7B 视觉语言模型出发，通过残差向量量化、流匹配和蒸馏连接语义与连续控制。论文评估了新物体、新环境、新指令和不同机器人平台上的零样本表现。",
     "值得对照采集接口与部署接口的差异。跨本体测试的结论要结合论文实际使用的机器人和任务来读。"
    ],
    [
     "RDT2 uses more than 10,000 hours of enhanced UMI demonstrations. It adapts a 7B vision-language backbone using residual vector quantization, flow matching and distillation, then evaluates zero-shot transfer across objects, scenes, instructions and hardware.",
     "Read the transfer results alongside the tested robots and tasks, paying attention to how the demonstration interface relates to each deployment platform."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2602.03310"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "paper-vlact",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "VLAct｜用持续预训练改善视觉与动作表征",
    "VLAct | Improving visual-action representations with continued pretraining"
   ],
   "desc": [
    "VLAct 在任务微调前，让视觉语言主干继续学习多种机器人的动作数据。它保留已有的视觉语言知识，通过部分统一的动作布局和多动作头监督学习共享表征，并允许下游任务使用专用动作头。",
    "读结果时可关注相同微调协议下的对照，尤其是新本体只提供少量轨迹时，预训练表征能带来什么帮助。"
   ],
   "sub": [
    "持续预训练 · 跨本体表征",
    "Continued pretraining · Cross-embodiment representations"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "VLAct 在任务微调前，让视觉语言主干继续学习多种机器人的动作数据。它保留已有的视觉语言知识，通过部分统一的动作布局和多动作头监督学习共享表征，并允许下游任务使用专用动作头。",
     "读结果时可关注相同微调协议下的对照，尤其是新本体只提供少量轨迹时，预训练表征能带来什么帮助。"
    ],
    [
     "VLAct continues training a vision-language backbone on robot data from multiple embodiments. A partially shared action layout and multiple supervised action heads encourage transfer while allowing task-specific heads at fine-tuning time.",
     "Pay particular attention to matched fine-tuning comparisons where the new embodiment has limited demonstration data."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2608.27550"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "paper-pi06",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "π₀.₆*｜让 VLA 从真机执行经验中学习",
    "π₀.₆* | Learning from real robot experience"
   ],
   "desc": [
    "论文介绍 RECAP，用示范、策略自身执行的轨迹和专家接管的数据继续训练 VLA。方法先做离线强化学习，再通过真机采集经验适配具体任务，测试包括叠衣、组装盒子与制作咖啡。",
    "这里的星号指经过经验学习的 π₀.₆*。可以关注失败轨迹和人类纠正如何进入训练，以及实验怎样衡量任务完成与执行效率。"
   ],
   "sub": [
    "RECAP · 真机强化学习",
    "RECAP · Real-world reinforcement learning"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "论文介绍 RECAP，用示范、策略自身执行的轨迹和专家接管的数据继续训练 VLA。方法先做离线强化学习，再通过真机采集经验适配具体任务，测试包括叠衣、组装盒子与制作咖啡。",
     "这里的星号指经过经验学习的 π₀.₆*。可以关注失败轨迹和人类纠正如何进入训练，以及实验怎样衡量任务完成与执行效率。"
    ],
    [
     "RECAP trains a VLA using demonstrations, on-policy rollouts and expert interventions. Offline RL is followed by task-specific collection on real robots, with evaluations including laundry folding, box assembly and espresso preparation.",
     "The paper uses the starred name π₀.₆* for the experience-trained model. Read how failures and human corrections enter training and how the experiments measure completion and execution efficiency."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2511.14759"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "paper-qwen-robotmanip",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "Qwen-RobotManip｜如何对齐多来源操作数据",
    "Qwen-RobotManip | Aligning manipulation data across sources"
   ],
   "desc": [
    "Qwen-RobotManip 是 Qwen-Robot 系列中的操作模型，使用开放机器人数据和第一人称人类视频预训练。论文关注如何将异构数据对齐到可共训的表示，并在多种真机平台测试新场景、语言指令和干扰下的表现。",
    "比较跨本体结果时，可先查清每个平台使用的输入、动作空间和任务范围。"
   ],
   "sub": [
    "操作基础模型 · 数据对齐",
    "Manipulation foundation model · Data alignment"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "Qwen-RobotManip 是 Qwen-Robot 系列中的操作模型，使用开放机器人数据和第一人称人类视频预训练。论文关注如何将异构数据对齐到可共训的表示，并在多种真机平台测试新场景、语言指令和干扰下的表现。",
     "比较跨本体结果时，可先查清每个平台使用的输入、动作空间和任务范围。"
    ],
    [
     "Qwen-RobotManip is the manipulation model in the Qwen-Robot suite. Its report describes aligning open robot datasets and first-person human videos and evaluates the resulting policy across real robots, new scenes, instructions and perturbations.",
     "To interpret cross-embodiment results, check the observations, controls and tasks used on each platform."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2606.17846"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "paper-robotwin-2",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "RoboTwin 2.0｜双臂操作的数据生成与评测基准",
    "RoboTwin 2.0 | Data generation and evaluation for bimanual manipulation"
   ],
   "desc": [
    "RoboTwin 2.0 是仿真数据生成和统一评测框架，覆盖 50 项双臂任务和五种机器人本体。框架生成专家轨迹，并改变场景与物体条件，用于评估策略对环境变化的鲁棒性。",
    "比较不同论文的分数时，应先对齐任务集合、场景设置和评测回合，尤其要区分全部任务和部分任务的平均值。"
   ],
   "sub": [
    "双臂操作 · 域随机化",
    "Bimanual manipulation · Domain randomization"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "RoboTwin 2.0 是仿真数据生成和统一评测框架，覆盖 50 项双臂任务和五种机器人本体。框架生成专家轨迹，并改变场景与物体条件，用于评估策略对环境变化的鲁棒性。",
     "比较不同论文的分数时，应先对齐任务集合、场景设置和评测回合，尤其要区分全部任务和部分任务的平均值。"
    ],
    [
     "RoboTwin 2.0 provides simulation data generation and common evaluation protocols across 50 bimanual tasks and five embodiments. It generates expert trajectories and varies scene conditions to test policy robustness.",
     "Align task sets, scene settings and trial counts before comparing scores, especially if one model reports results on only part of the suite."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2506.18088"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "paper-uniwam",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "UniWAM｜让移动机器人停在合适的操作位置",
    "UniWAM | Learning where to stop for mobile manipulation"
   ],
   "desc": [
    "UniWAM 用共享主干连接导航和操作，并给两类动作配置各自的编码与输出。操作锚点姿态（MAP）为导航环节提供停靠位置和朝向的监督，让机器人到达后更容易进入抓取状态。",
    "这篇报告把「到了目标附近」拆得更细。读评测时，可对照到站位置误差、朝向误差与实际操作结果。"
   ],
   "sub": [
    "世界动作模型 · 移动操作",
    "World-action model · Mobile manipulation"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "UniWAM 用共享主干连接导航和操作，并给两类动作配置各自的编码与输出。操作锚点姿态（MAP）为导航环节提供停靠位置和朝向的监督，让机器人到达后更容易进入抓取状态。",
     "这篇报告把「到了目标附近」拆得更细。读评测时，可对照到站位置误差、朝向误差与实际操作结果。"
    ],
    [
     "UniWAM shares a backbone between navigation and manipulation while keeping stream-specific action encoders and heads. Manipulation Anchor Pose supervision teaches the navigation stream where to stop and how to face the object.",
     "Read position and heading errors alongside manipulation outcomes to see how the stopping pose affects what the robot can do next."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2609.39388"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "paper-pi05",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "π₀.₅｜把已学到的操作迁移到陌生环境",
    "π₀.₅ | Transferring manipulation to unfamiliar environments"
   ],
   "desc": [
    "π₀.₅ 在 π₀ 基础上混合使用多机器人操作、网络数据和高层语义任务进行共训。策略先根据环境和指令选择语义子任务，再生成低层动作。论文在训练未覆盖的真实家庭环境中测试多步操作。",
    "重点看未见环境的划分，以及高层子任务与底层策略对长任务各自起什么作用。"
   ],
   "sub": [
    "开放环境泛化 · 异构数据",
    "Open-world generalization · Heterogeneous data"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "π₀.₅ 在 π₀ 基础上混合使用多机器人操作、网络数据和高层语义任务进行共训。策略先根据环境和指令选择语义子任务，再生成低层动作。论文在训练未覆盖的真实家庭环境中测试多步操作。",
     "重点看未见环境的划分，以及高层子任务与底层策略对长任务各自起什么作用。"
    ],
    [
     "π₀.₅ co-trains on data from multiple robots, web examples and semantic tasks. It predicts a high-level subtask before generating low-level actions and is evaluated on multi-step manipulation in held-out homes.",
     "Check how the authors split unseen environments and how the high-level and low-level components contribute to longer tasks."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2504.16054"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "paper-pi0",
   "area": "frontier-science",
   "relatedArticle": "robot-paper-list",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "title": [
    "π₀｜用流匹配生成连续机器人动作",
    "π₀ | Generating continuous robot actions with flow matching"
   ],
   "desc": [
    "π₀ 将预训练视觉语言模型与流匹配动作模块结合。视觉、语言和机器人状态共同条件化连续动作块，训练数据覆盖多个机器人平台和操作任务，之后可针对具体技能微调。",
    "可从这篇论文理解动作块生成，再继续阅读 π₀.₅ 的环境泛化与 π₀.₆* 的真机经验学习。"
   ],
   "sub": [
    "VLA 基础模型 · 动作块",
    "VLA foundation model · Action chunks"
   ],
   "keywords": [
    [
     "论文导读",
     "Paper notes"
    ]
   ],
   "body": [
    [
     "π₀ 将预训练视觉语言模型与流匹配动作模块结合。视觉、语言和机器人状态共同条件化连续动作块，训练数据覆盖多个机器人平台和操作任务，之后可针对具体技能微调。",
     "可从这篇论文理解动作块生成，再继续阅读 π₀.₅ 的环境泛化与 π₀.₆* 的真机经验学习。"
    ],
    [
     "π₀ combines a pretrained vision-language backbone with a flow-matching action module. Images, language and robot state condition continuous action chunks. The policy trains across robot platforms and can be fine-tuned for particular skills.",
     "It offers a starting point for reading the later π₀.₅ work on generalization and π₀.₆* work on learning from experience."
    ]
   ],
   "headings": [
    [
     "",
     ""
    ],
    [
     "阅读要点",
     "What to look for"
    ]
   ],
   "links": [
    [
     "论文原文 · arXiv",
     "Original paper · arXiv",
     "https://arxiv.org/abs/2410.24164"
    ]
   ],
   "from": "2026-12"
  },
  {
   "id": "vla-wam-compute",
   "area": "vla-wam",
   "relatedArticle": "robotwin",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "from": "2026-12",
   "image": 10,
   "title": [
    "VLA / WAM 模型算力汇总与 6×A100-80GB 耗时预估",
    "VLA and WAM Compute Requirements on Six A100-80GB GPUs"
   ],
   "desc": [
    "汇总 26 个机器人策略模型的参数量、训练配置和推理数据，给出六张 A100-80GB 的预训练与微调预算，并标注论文口径、估算假设和实测范围。",
    "Compare 26 robot policy models and budget pretraining, fine-tuning and inference on six A100-80GB GPUs, with separate source reports and local planning estimates."
   ],
   "sub": [
    "26 个模型 · 训练预算与推理延迟",
    "26 models · Training budgets and inference latency"
   ],
   "keywords": [
    [
     "A100-80GB",
     "A100-80GB"
    ],
    [
     "训练算力",
     "Training compute"
    ],
    [
     "LoRA 微调",
     "LoRA fine-tuning"
    ],
    [
     "推理延迟",
     "Inference latency"
    ],
    [
     "GPU 小时",
     "GPU-hours"
    ]
   ],
   "tags": [
    "VLA",
    "WAM",
    "A100",
    "训练算力",
    "RoboTwin",
    "LIBERO",
    "LoRA",
    "预训练",
    "推理速度",
    "GPU-hour",
    "FSDP",
    "ZeRO-3",
    "RTX",
    "H800",
    "H200"
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "预训练复现要多久",
     "How long pretraining could take"
    ],
    [
     "六张 A100-80GB 的训练预算",
     "Training budgets for six A100-80GB GPUs"
    ],
    [
     "论文和官方仓库公布的配置",
     "Configurations from papers and official repositories"
    ],
    [
     "预估方法和证据等级",
     "Estimation methods and evidence"
    ],
    [
     "跨芯片的换算假设",
     "Cross-accelerator assumptions"
    ],
    [
     "六卡开跑前的检查清单",
     "Checks before starting a six-GPU run"
    ]
   ],
   "body": [
    [
     "这份汇总整理了截至 2026-10-28 收集的公开论文、项目页、官方仓库与配置，以及一条 UniWAM 四卡训练记录。涵盖 26 个模型，其中两篇同名 OpenWAM 按团队和论文编号分别列出。下文按表格分别列出预算和来源配置。参数量、显存、吞吐或延迟的配置与模型版本以所在行及其链接为准。这里的六卡区间主要用于排期，证据强度按每个单元格的标签判断。",
     "This compilation covers public papers, project pages, repositories and configurations collected through 28 October 2026, plus one user-provided four-GPU UniWAM run. It covers 26 models, including two papers called OpenWAM. The first large table gives planning estimates. The second records source configurations. Model version, parameter count, memory and timing depend on each cited setup. Use cell-level evidence labels when budgeting."
    ],
    [
     "约一个月的候选包括 SmolVLA（4–8 天）、Octo（Small 约 12 天，Base 约 20–24 天）和 VLA-JEPA（约 12–32 天）。VLAct 的继续预训练约 20–60 天，CogACT 约 52 天，X-VLA 约 172 天，DreamZero 约 2–8 个月。继续预训练需要已有权重，训练时长和数据准备也要分开记录。\n\n在附件的换算条件下，UniWAM、OpenVLA、Motus、RDT2、两篇 OpenWAM 和 GR00T N1 需要约一年或更久。π0.5、GO-1、G0/G0.5、GraspVLA、LingBot 系列和 WALL-OSS 等缺少足够的公开硬件或完整耗时。WALL-OSS 的数据规模说明了准备工作量，单凭样本数还无法给它排出一个可复现的训练周期。",
     "Candidates near one month include SmolVLA (4–8 days), Octo (Small about 12 days, Base about 20–24 days) and VLA-JEPA (about 12–32 days). Continued pretraining for VLAct is estimated at 20–60 days, CogACT at 52 days, X-VLA at 172 days and DreamZero at 2–8 months. Continued pretraining requires existing weights. Budget separately for training and preparing the data.\n\nUnder the source notes’ conversion assumptions, UniWAM, OpenVLA, Motus, RDT2, both OpenWAM variants and GR00T N1 take roughly a year or longer. Public details for π0.5, GO-1, G0/G0.5, GraspVLA, LingBot and WALL-OSS are insufficient for a robust full-pretraining estimate. The WALL-OSS dataset scale indicates the preparation workload. Sample count alone gives no reproducible runtime."
    ],
    [
     "默认六张 A100-80GB 并行训练。表中注明单卡、四卡或单卡推理的项目按对应配置阅读。每 10k 步的数值只对应给定的全局 batch 和动作、视觉输入设置。下载和预处理另计。微调判断按任务和配方给出，约一天、数天和数周以上可以同时出现在同一模型的不同任务中。ACT 的任务效果也需要独立评测。\n\n训练区间沿用附件常用的 ×4 预算系数，部分单元格使用其他近似或用户四卡记录，单独标注。推理表格中的 A100 估算与来源表的原设备实测分别呈现。推理只按相同 chunk 长度、观察输入、精度和计时边界比较，×4 训练预算系数不能用作推理换算。",
     "The default training target is six A100-80GB GPUs. Read single-GPU, four-GPU and inference entries at their stated device counts. Figures per 10k steps apply to the specified global batch and action and image inputs. Budget downloads and preprocessing separately. A model can have a one-day recipe on one task and a multiweek recipe on another. Evaluate ACT on the target task independently of training runtime.\n\nThe training ranges retain the notes’ common ×4 budget multiplier. Other approximations and the reported four-GPU run are identified separately. Inference estimates and source-device measurements appear in separate tables. Compare latency only at matched chunk length, inputs, precision and timing boundaries. The training multiplier has no role in the inference calculation."
    ],
    [
     "同一行可能引用论文中的预训练配置、仓库中的后训练配置，以及其他版本的推理数据。引用这些数值时保留任务、硬件、输入与版本。表中“未报告”表示本汇总使用的资料未提供相应字段。“无官方配方”表示当前汇总未找到配方。不同架构的推理频率、单次动作块延迟和实际控制循环频率应分别记录。\n\nUniWAM 论文列出 RoboTwin 8×H800、12 小时，README 列出 8×H100、10 小时。论文的 20 万优化步与 12 小时组合约为 0.216 秒/步，需核对配置和计时是否属于同一次运行。四卡约 8 天为用户记录。LIBERO 的四卡时间按论文时长比例给出，属于外推。GraspVLA 的 160 张 RTX 4090 对应合成数据生成。GR00T 的不同版本分别标记。",
     "Rows can combine pretraining from a paper, post-training from a repository and inference from another version. Keep the task, hardware, inputs and version with each figure. “Unreported” means the cited material does not expose the field. A missing official recipe indicates none was identified for this compilation. Report policy call latency, actions per chunk and the hardware control loop separately.\n\nThe UniWAM paper gives 8×H800 for 12 hours on RoboTwin, while the repository gives 8×H100 for 10 hours. The paper’s 200,000 steps and 12 hours imply about 0.216 s per step. Verify that timing and configuration describe the same run. The four-GPU duration of about eight days is user-provided. The corresponding LIBERO time is extrapolated from reported durations. GraspVLA’s 160 RTX 4090s were used to generate synthetic data. GR00T results identify the version where known."
    ],
    [
     "换算示例。OpenVLA 基座用 64×A100 跑 14 天，等于 21,504 A100 GPU·小时。用六张卡理想线性折算约 149 天，按附件的 ×4 预算则约 597 天，与表中的约 600 天相符。\n\n估算法则可写成「来源 GPU 数 × 来源小时 × 工作负载换算系数 ÷ 目标 GPU 数 × 排期系数」。统一 ×4 只是排期情景，受互联、梯度检查点、数据加载、实现和重跑影响。它没有把所有模型误差校准为同一个比例。以 UniWAM 为旁证，用户记录为 4 × 8 × 24 = 768 A100·小时。论文的 8×H800 × 12 小时按 2.75 折算是 264 A100·小时，相差约 2.9 倍。两次配置和计时可能不同，此例不能推出其他模型的系数。",
     "OpenVLA’s base run used 64 A100s for 14 days, or 21,504 A100 GPU-hours. Ideal six-GPU scaling gives about 149 days. Applying the notes’ ×4 planning multiplier gives 597 days, rounded to about 600 in the table.\n\nThe conversion is source GPU count × source hours × workload conversion factor ÷ target GPU count × schedule multiplier. Treat ×4 as a budgeting scenario influenced by interconnects, activation checkpoints, data loading, software and reruns. For scale, the reported UniWAM run is 4 × 8 × 24 = 768 A100 GPU-hours. The paper’s 8 H800s for 12 hours correspond to 264 A100 GPU-hours at a 2.75 multiplier, a gap of about 2.9×. Matching run configuration and timing would be needed to use that ratio elsewhere."
    ],
    [
     "下表的峰值用于说明数量级，密集与稀疏口径、设备型号和功耗会改变数字。相对 A100 系数来自附件中的训练预算假设。H100/H800/H200 合并仅用于预算，H20、TPU 和 B200 的换算也随模型、框架、显存带宽和互联变化。采用 FLOPs 时，100 TFLOPS 是单张 A100 的示例有效吞吐，不能把它直接用于冻结骨干、扩散视频模型或多模态混合训练的精确测算。\n\n附件把 A100 对 4090、5090 和 L40S 视为同量级，并给出约 ±30% 类比，也给出对 H100、A6000 的 1.3–1.8 倍换算。这些仅是缺少实测时的初始假设。LoRA 的主要收益通常来自减少可训练参数、优化器状态和显存压力。反向仍可能穿过冻结层，训练加速幅度需实测。",
     "Peak values below indicate scale. Dense versus sparse modes, SKU and power mode affect the result. A100-equivalent factors are planning assumptions from the notes. The grouped Hopper devices and the H20, TPU and B200 factors vary with the model, framework, memory bandwidth and interconnect. For FLOP-based estimates, 100 TFLOPS is an illustrative effective A100 throughput. Frozen backbones, video diffusion and mixed-modality training deserve their own workload models.\n\nThe source notes compare A100 inference with RTX 4090, RTX 5090 and L40S at roughly ±30%, and use tentative 1.3–1.8× factors against H100 and A6000. Use these only as initial assumptions when timings are missing. LoRA primarily reduces the trainable parameter set, optimizer state and memory footprint. Backpropagation can still pass through frozen layers, so measure the actual speedup."
    ],
    [
     "先固定目标步数、观测分辨率和相机数、动作块长度、全局 batch、精度、分片方式及数据路径。跑通后测 200–500 步，单列编译、缓存预热与 checkpoint 保存，取稳态秒/步的中位数和波动，再乘目标步数。推理走完整输入流水线，报告冷启动、稳态及尾延迟，并记录 GPU 和并行方式。\n\nopenpi 的 JAX 脚本要求 batch 能被参与训练的设备数整除。六设备可将 256 改为 252 或 258，并明确学习率、总样本量及梯度累积配置。其他框架需按其数据并行组、分片和梯度累积定义重算。对显存紧张的 OpenVLA、CogACT、RDT2-VQ 和 DreamZero 14B，先测每卡峰值，按需评估 FSDP、ZeRO-3 与梯度检查点。RDT2-VQ 配置曾标注超过 80GB，不能把单张 80GB 当作普遍保证。\n\n核对 A100 是 PCIe 还是 SXM，并查看实际卡间拓扑。附件中的额外 20–50% 只能当作 PCIe 或跨节点的预算情景，若已计入 ×4，需避免重复叠加。DreamZero、WALL-OSS、G0.5 等的优化延迟需要复现对应硬件与内核。A100 的原生精度支持与 Hopper、Blackwell 不同，FlashAttention-3、FP8 和 NVFP4 相关路径应按项目依赖逐一复核。",
     "Fix target steps, image resolution and camera count, action chunk, global batch, precision, sharding and data path. After bring-up, run 200–500 steps. Measure compilation, cache warm-up and checkpoint writes separately. Use steady-state median seconds per step and variability to scale to the target steps. For inference, time the full input pipeline and record cold, steady and tail latency along with GPU and parallelism.\n\nopenpi’s JAX training script requires the batch to be divisible by the device count. For six devices, 252 or 258 can replace 256 while keeping learning rate, total samples and accumulation explicit. For other frameworks, account for the data-parallel group, sharding and accumulation rules. Measure peak memory for OpenVLA, CogACT, RDT2-VQ and DreamZero 14B configurations and test FSDP, ZeRO-3 or activation checkpointing as needed. A cited RDT2-VQ configuration exceeds 80 GB.\n\nCheck PCIe versus SXM and the actual GPU interconnect. Treat the notes’ extra 20–50% under slower connectivity as a scenario and avoid counting it again if it is already in the ×4 allowance. DreamZero, WALL-OSS and G0.5 optimised latencies depend on the reported hardware and kernels. A100 has different native precision support from Hopper and Blackwell. Check FlashAttention-3, FP8 and NVFP4 paths against the exact dependencies."
    ]
   ],
   "metrics": [],
   "tables": {
    "2": {
     "title": [
      "26 个模型在 6×A100-80GB 上的计划区间",
      "Planning ranges for 26 models on six A100-80GB GPUs"
     ],
     "headers": [
      [
       "模型",
       "Model"
      ],
      [
       "类别",
       "Type"
      ],
      [
       "复现预训练",
       "Pretraining"
      ],
      [
       "全量微调",
       "Full fine-tuning"
      ],
      [
       "LoRA 微调",
       "LoRA"
      ],
      [
       "推理估计",
       "Inference estimate"
      ],
      [
       "微调预算判断",
       "Fine-tuning budget"
      ]
     ],
     "rows": [
      [
       [
        "π0.5",
        "π0.5"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "无法复现（预训练数据和代码未开源）",
        "Pretraining data and recipe unavailable for reproduction"
       ],
       [
        "pi05_libero（30k 步）约 6–10 天【吞吐】。batch 需改成 6 的倍数，如 252 或 258",
        "pi05_libero, 30k steps, about 6–10 d [throughput]. Example six-device global batches 252 or 258"
       ],
       [
        "仿照 π0 LoRA 配置自建：6 卡约 16–32h，单卡约 4–8 天【吞吐】",
        "Custom recipe based on π0 LoRA, 16–32 h on six GPUs or 4–8 d on one [throughput]"
       ],
       [
        "约 240–400ms / chunk【推断】",
        "240–400 ms/chunk [inferred]"
       ],
       [
        "需数天",
        "Several days"
       ]
      ],
      [
       [
        "ACT",
        "ACT"
       ],
       [
        "轻量",
        "Lightweight"
       ],
       [
        "不适用",
        "N/A"
       ],
       [
        "每个任务单卡约 6–12h【换算】。6 张卡可同时训 6 个任务",
        "6–12 h per task on one GPU [conversion]. Six GPUs can run six independent jobs"
       ],
       [
        "不适用",
        "N/A"
       ],
       [
        "<40ms",
        "<40 ms [planning estimate]"
       ],
       [
        "约一天内可训，任务效果按独立评测判断",
        "About one day for training. Check task-level performance separately"
       ]
      ],
      [
       [
        "OpenVLA-OFT",
        "OpenVLA-OFT"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "约 600 天（约 20 个月），不现实【原文 A100·h】",
        "About 600 d (20 months), reusing the base OpenVLA compute [reported A100-hours]"
       ],
       [
        "LIBERO 150k 步、bs 64：约 16–24 天【FLOPs】",
        "LIBERO, 150k steps, batch 64, 16–24 d [FLOPs]"
       ],
       [
        "约 6–14 天【换算】。如果原文用的是 H100，可能长到约 28 天",
        "6–14 d [conversion]. Could reach about 28 d if the baseline used H100"
       ],
       [
        "约 290–1280ms（原文 A100 实测 73–321ms）",
        "Planning estimate 290–1,280 ms. Published A100 results 73–321 ms under different inputs"
       ],
       [
        "按配方需数天至数周",
        "Several days or weeks, depending on recipe"
       ]
      ],
      [
       [
        "Octo",
        "Octo"
       ],
       [
        "轻量",
        "Lightweight"
       ],
       [
        "Octo-B 约 20–24 天，Octo-S 约 12 天【换算】。另需约 1.2TB OXE 数据",
        "Octo-B 20–24 d, Octo-S 12 d [conversion]. The notes budget about 1.2 TB for OXE data"
       ],
       [
        "单卡约 8–12h【换算】",
        "One GPU, 8–12 h [conversion]"
       ],
       [
        "不支持",
        "No official recipe in the cited setup"
       ],
       [
        "约 200–320ms【推断】",
        "200–320 ms [inferred]"
       ],
       [
        "可行",
        "About one day"
       ]
      ],
      [
       [
        "TinyVLA",
        "TinyVLA"
       ],
       [
        "轻量",
        "Lightweight"
       ],
       [
        "不适用",
        "N/A for robot pretraining"
       ],
       [
        "原文没给步数和时长，无法估算。单卡就能训",
        "Steps and duration unavailable. The notes suggest single-GPU training"
       ],
       [
        "单卡可训。时长无法估算",
        "Single-GPU option. Duration unavailable"
       ],
       [
        "约 40–60ms【换算】",
        "40–60 ms [conversion]"
       ],
       [
        "可考虑单卡，时长待测",
        "Single-GPU candidate. Duration unverified"
       ]
      ],
      [
       [
        "SmolVLA",
        "SmolVLA"
       ],
       [
        "轻量",
        "Lightweight"
       ],
       [
        "约 4–8 天【吞吐】。另需下载 481 个社区数据集",
        "4–8 d [throughput]. The source notes list 481 community datasets"
       ],
       [
        "20k 步：6 卡约 4h，单卡约 16h【原文 A100】",
        "20k steps, about 4 h on six GPUs, 16 h on one [reported A100 baseline plus planning margin]"
       ],
       [
        "未找到官方配方",
        "No official recipe identified"
       ],
       [
        "<200ms【推断】",
        "<200 ms [inferred]"
       ],
       [
        "可行",
        "About one day"
       ]
      ],
      [
       [
        "RDT2",
        "RDT2"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "不现实（需 1 万小时 UMI 数据，算力超过 2 年）【FLOPs】",
        "More than 2 yr [FLOPs], with roughly 10k hours of UMI data required"
       ],
       [
        "VQ 默认（10k 步）约 12–32h。FM 动作专家（论文 bs 96、50k 步）约 2–4 天【FLOPs】",
        "VQ 10k steps, 12–32 h. FM action expert at batch 96, 50k steps, 2–4 d [FLOPs]"
       ],
       [
        "VQ 默认配置约 8–20h【FLOPs】",
        "VQ default, 8–20 h [FLOPs]"
       ],
       [
        "约 400ms 量级【推断】",
        "Around 400 ms [inferred]"
       ],
       [
        "需数天",
        "Several days"
       ]
      ],
      [
       [
        "GR00T N1",
        "GR00T N1"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "约 10 年，不现实【换算】",
        "About 10 yr [conversion]"
       ],
       [
        "默认（10k 步）约 12–24h。论文配置（bs 128，20k–60k 步）约 3–10 天【吞吐】",
        "10k steps, 12–24 h. Paper recipe at batch 128, 20k–60k steps, 3–10 d [throughput]"
       ],
       [
        "默认配置约 8–16h【吞吐】",
        "Default-scale run, 8–16 h [throughput]"
       ],
       [
        "约 160–280ms【换算】",
        "160–280 ms [conversion]"
       ],
       [
        "可行",
        "Default-scale run within about one day"
       ]
      ],
      [
       [
        "CogACT",
        "CogACT"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "约 52 天【原文 A100·h】",
        "About 52 d [reported A100-hours]"
       ],
       [
        "每 10k 步（bs 256）约 4 天【吞吐】。总时长看数据量",
        "About 4 d per 10k steps at batch 256 [throughput]"
       ],
       [
        "官方不提供",
        "No official recipe identified"
       ],
       [
        "约 400–600ms【换算】",
        "400–600 ms [conversion]"
       ],
       [
        "需数天",
        "Several days per 10k steps"
       ]
      ],
      [
       [
        "X-VLA",
        "X-VLA"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "约 172 天（约 6 个月）【原文 A100·h】",
        "About 172 d (six months) [reported A100-hours]"
       ],
       [
        "论文配置约 6 天【吞吐】",
        "About 6 d with paper settings [throughput]"
       ],
       [
        "论文配置约 2–4 天【吞吐】",
        "2–4 d [throughput]"
       ],
       [
        "约 100–400ms【推断】",
        "100–400 ms [inferred]"
       ],
       [
        "需数天",
        "Several days"
       ]
      ],
      [
       [
        "GO-1",
        "GO-1"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "无法估算",
        "Insufficient information"
       ],
       [
        "每 10k 步（6 卡×bs 16）约 20–32h。论文配置约 4 周【FLOPs】",
        "20–32 h per 10k steps at six GPUs × batch 16. Paper recipe about 4 weeks [FLOPs]"
       ],
       [
        "无公开 LoRA 配方。只调动作专家为另一种方案，附件估计约全量一半【推断】",
        "No documented LoRA. Action-expert-only tuning is a separate estimate at roughly half the full runtime [inferred]"
       ],
       [
        "200–400ms【推断】",
        "200–400 ms [inferred]"
       ],
       [
        "按配置需数天至数周",
        "Several days or weeks, depending on recipe"
       ]
      ],
      [
       [
        "Galaxea G0",
        "Galaxea G0"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "无法估算",
        "Insufficient information"
       ],
       [
        "每 10k 步（全局 bs 96）约 20–32h【FLOPs】",
        "20–32 h per 10k steps at global batch 96 [FLOPs]"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "延迟未报告",
        "Unreported"
       ],
       [
        "需数天",
        "Several days"
       ]
      ],
      [
       [
        "Galaxea G0.5",
        "Galaxea G0.5"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "无法估算",
        "Insufficient information"
       ],
       [
        "真机配置约 1–3 天【换算】",
        "Hardware recipe 1–3 d [conversion]"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "约 520–1000ms【推断】",
        "520–1,000 ms [inferred]"
       ],
       [
        "需数天",
        "Several days"
       ]
      ],
      [
       [
        "GraspVLA",
        "GraspVLA"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "无法估算（SynGrasp-1B 数据已开源，不用自己生成）",
        "Training compute unavailable. SynGrasp-1B is public"
       ],
       [
        "无法估算",
        "Insufficient information"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "约 600–1000ms【换算】",
        "600–1,000 ms [conversion]"
       ],
       [
        "微调时长待测",
        "Fine-tuning duration unverified"
       ]
      ],
      [
       [
        "WALL-OSS-0.5",
        "WALL-OSS-0.5"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "无法可靠估算（附件列出约 33 亿样本，硬件未报告）",
        "Resource demand undetermined. The notes cite roughly 3.3 billion samples"
       ],
       [
        "每 10k 步（全局 bs 96）约 12–20h【FLOPs】",
        "12–20 h per 10k steps at global batch 96 [FLOPs]"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "约 0.8–1.6s【推断】",
        "0.8–1.6 s [inferred]"
       ],
       [
        "每 10k 步约一天",
        "About one day per 10k steps"
       ]
      ],
      [
       [
        "LingBot-VA",
        "LingBot-VA"
       ],
       [
        "WAM",
        "WAM"
       ],
       [
        "预训练耗时缺少足够公开信息",
        "Insufficient compute information for a reproduction estimate"
       ],
       [
        "RoboTwin 约 8–24 天。LIBERO 约 16–48h。新本体约 12–36h【吞吐，按同骨干 OpenWAM 折算】",
        "RoboTwin 8–24 d, LIBERO 16–48 h, new embodiment 12–36 h [throughput proxy based on OpenWAM]"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "延迟未报告",
        "Unreported"
       ],
       [
        "RoboTwin 微调预算较高",
        "RoboTwin is the costlier fine-tune"
       ]
      ],
      [
       [
        "LingBot-VLA",
        "LingBot-VLA"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "无法估算",
        "Insufficient information"
       ],
       [
        "RoboTwin 约 1–3.5 天。真机约 2.5–7 天【吞吐】",
        "RoboTwin 1–3.5 d, hardware 2.5–7 d [throughput]"
       ],
       [
        "未文档化",
        "Undocumented"
       ],
       [
        "200–600ms【推断】",
        "200–600 ms [inferred]"
       ],
       [
        "需数天",
        "Several days"
       ]
      ],
      [
       [
        "DreamZero",
        "DreamZero"
       ],
       [
        "WAM",
        "WAM"
       ],
       [
        "需 ZeRO-3 + 梯度检查点。约 2–8 个月【FLOPs】",
        "2–8 months [FLOPs]. Evaluate ZeRO-3 and activation checkpointing"
       ],
       [
        "每 10k 步（bs 32）约 2–6 天。论文 50k 步约 12–60 天【FLOPs】",
        "2–6 d per 10k steps at batch 32. Paper’s 50k-step scale, 12–60 d [FLOPs and planning margin]"
       ],
       [
        "显存压力较低。附件给出相对全量的 2/3，但未明确指速度还是耗时【待核对】",
        "Lower memory demand. The notes give a rough two-thirds figure without specifying speed or elapsed time. Verify the metric."
       ],
       [
        "约 20–24s/chunk【推断】，A100 未实测。NVFP4 优化路径需另核对",
        "20–24 s/chunk [inferred, not measured on A100]. Target the actual hardware timing"
       ],
       [
        "大配方需数周",
        "Weeks on the larger recipe"
       ]
      ],
      [
       [
        "Motus",
        "Motus"
       ],
       [
        "WAM",
        "WAM"
       ],
       [
        "约 1.4–3.7 年（原文 GPU 型号未公开：按 A100 计约 500 天，按 H100 计约 3.7 年）【换算】",
        "1.4–3.7 yr [conversion]. GPU unspecified. About 500 d at A100 equivalence or 3.7 yr at H100 equivalence"
       ],
       [
        "约 12–30 天（原文 GPU·时若为 A100 约 12 天，若为 H100 约 30 天）【换算】",
        "12–30 d [conversion], assuming the source GPU-hours were on A100 or H100 respectively"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "延迟未报告",
        "Unreported"
       ],
       [
        "不实用",
        "Several weeks"
       ]
      ],
      [
       [
        "Fast-WAM",
        "Fast-WAM"
       ],
       [
        "WAM",
        "WAM"
       ],
       [
        "不适用",
        "N/A for embodied pretraining"
       ],
       [
        "每 10k 步（全局 bs 64）约 2–4 天【吞吐，按同骨干 OpenWAM 折算】",
        "2–4 d per 10k steps at global batch 64 [OpenWAM throughput proxy]"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "约 400–800ms【换算】",
        "400–800 ms [conversion]"
       ],
       [
        "需数天",
        "Several days per 10k steps"
       ]
      ],
      [
       [
        "OpenWAM（NUS 等）",
        "OpenWAM (NUS et al.)"
       ],
       [
        "WAM",
        "WAM"
       ],
       [
        "约 4.3 年，不现实【换算】",
        "About 4.3 yr [conversion]"
       ],
       [
        "6k 步约 5 天，119k 步约 104 天【吞吐】",
        "About 5 d for 6k steps or 104 d for 119k [throughput]"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "约 680–1200ms【换算】",
        "680–1,200 ms [conversion]"
       ],
       [
        "任务之间跨度很大",
        "Duration varies widely by task"
       ]
      ],
      [
       [
        "OpenWAM（Stanford）",
        "OpenWAM (Stanford)"
       ],
       [
        "WAM",
        "WAM"
       ],
       [
        "约 3.3–4 年，不现实【换算】",
        "3.3–4 yr [conversion]"
       ],
       [
        "LIBERO 约 8–24h【吞吐】",
        "LIBERO, 8–24 h [throughput]"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "未报告",
        "Unreported"
       ],
       [
        "所列 LIBERO 配方约一天内",
        "About one day for this LIBERO recipe"
       ]
      ],
      [
       [
        "UniWAM",
        "UniWAM"
       ],
       [
        "WAM",
        "WAM"
       ],
       [
        "约 12–16 个月【换算】",
        "12–16 months [conversion]"
       ],
       [
        "RoboTwin 4 卡约 8 天【用户经验值】。LIBERO 4 卡约 13 天（按论文 20h:12h 比例推算）",
        "RoboTwin about 8 d on four A100s [user observation]. LIBERO about 13 d on four by the paper’s 20 h:12 h ratio [inferred]"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "延迟未报告",
        "Unreported"
       ],
       [
        "四卡记录单独列出",
        "Several days. Four-GPU data kept separate"
       ]
      ],
      [
       [
        "VLAct",
        "VLAct"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "继续预训练约 20–60 天【FLOPs】",
        "Continued pretraining, 20–60 d [FLOPs]"
       ],
       [
        "每 10k 步（bs 96）约 20–40h【FLOPs】",
        "20–40 h per 10k steps at batch 96 [FLOPs]"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "200–600ms【推断】",
        "200–600 ms [inferred]"
       ],
       [
        "需数天",
        "Several days"
       ]
      ],
      [
       [
        "TurboVLA",
        "TurboVLA"
       ],
       [
        "轻量",
        "Lightweight"
       ],
       [
        "不适用",
        "N/A for embodied pretraining"
       ],
       [
        "LIBERO 约 12–24h。RoboTwin 约 12–24 天【FLOPs】",
        "LIBERO 12–24 h, RoboTwin 12–24 d [FLOPs]"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "约 40–140ms【换算】",
        "40–140 ms [conversion]"
       ],
       [
        "LIBERO 约一天内，RoboTwin 需单独排期",
        "About one day for LIBERO. RoboTwin requires a separate budget"
       ]
      ],
      [
       [
        "VLA-JEPA",
        "VLA-JEPA"
       ],
       [
        "VLA",
        "VLA"
       ],
       [
        "约 12–32 天【FLOPs】",
        "12–32 d [FLOPs]"
       ],
       [
        "仿真约 6–12 天。真机约 4–8 天【FLOPs】",
        "Simulation 6–12 d, hardware 4–8 d [FLOPs]"
       ],
       [
        "无（冻结 Qwen 只训动作头会更快）",
        "No LoRA timing. Training only the action head with Qwen frozen is a separate recipe"
       ],
       [
        "200–400ms【推断】",
        "200–400 ms [inferred]"
       ],
       [
        "需数天",
        "Several days"
       ]
      ]
     ],
     "wide": true
    },
    "3": {
     "title": [
      "26 个模型的论文与仓库报告值",
      "Reported configurations for 26 models"
     ],
     "headers": [
      [
       "模型",
       "Model"
      ],
      [
       "机构与时间",
       "Team and date"
      ],
      [
       "参数量",
       "Parameters"
      ],
      [
       "预训练",
       "Pretraining"
      ],
      [
       "全量微调",
       "Full fine-tuning"
      ],
      [
       "LoRA 微调",
       "LoRA"
      ],
      [
       "推理",
       "Inference"
      ],
      [
       "出处",
       "Sources"
      ]
     ],
     "rows": [
      [
       [
        "π0.5",
        "π0.5"
       ],
       [
        "Physical Intelligence · 2025.04",
        "Physical Intelligence · Apr 2025"
       ],
       [
        "≈3.3B：PaliGemma 2B VLM + 300M 动作专家（总量按 π0 同构推断）",
        "~3.3B inferred from π0 architecture. PaliGemma VLM and ~300M action expert"
       ],
       [
        "280k 步 + 80k 步后训练。硬件未公开",
        "280k steps and 80k post-training steps. Hardware undisclosed"
       ],
       [
        "openpi 通用全量显存建议 >70GB（A100-80GB／H100 等）。附件 pi05_libero 配置 bs 256、30k 步",
        "openpi generic full tuning >70 GB, examples include A100-80GB/H100. pi05_libero batch 256, 30k steps in the cited config"
       ],
       [
        "openpi 通用 LoRA 建议 >22.5GB（例如 RTX 4090）。附件引用的是 π0 LoRA 配置（bs 32、30k 步），π0.5 以固定版本核对",
        "openpi generic LoRA >22.5 GB (RTX 4090 example). The cited π0 config uses batch 32 and 30k steps. Check π0.5 recipe availability at the pinned revision"
       ],
       [
        "通用推理建议 >8GB（例如 RTX 4090）。π0.5 的 50 步动作块与 π0 在 RTX 4090 的 73ms 分开记录",
        "Generic openpi inference >8 GB, RTX 4090 example. π0.5 chunk 50 actions. The 73 ms on RTX 4090 refers to π0"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2504.16054",
           "arXiv 2504.16054"
          ],
          "url": "https://arxiv.org/abs/2504.16054"
         },
         {
          "text": [
           "openpi",
           "openpi"
          ],
          "url": "https://github.com/Physical-Intelligence/openpi"
         }
        ]
       }
      ],
      [
       [
        "ACT",
        "ACT"
       ],
       [
        "Stanford 等 · 2023.04",
        "Stanford et al. · Apr 2023"
       ],
       [
        "≈80M（ResNet-18 + Transformer）",
        "~80M (ResNet-18 and Transformer)"
       ],
       [
        "无预训练，按任务从零训练：1×RTX 2080 Ti，约 5h",
        "Per-task training from scratch, 1×RTX 2080 Ti, about 5 h"
       ],
       [
        "即训练本身（bs 8，chunk 100）",
        "The training run itself, batch 8, chunk 100"
       ],
       [
        "不适用",
        "N/A"
       ],
       [
        "RTX 2080 Ti 约 10ms，50Hz",
        "RTX 2080 Ti, about 10 ms inference. 50 Hz control"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2304.13705",
           "arXiv 2304.13705"
          ],
          "url": "https://arxiv.org/abs/2304.13705"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/tonyzhaozh/act"
         }
        ]
       }
      ],
      [
       [
        "OpenVLA-OFT",
        "OpenVLA-OFT"
       ],
       [
        "Stanford · 2025.02",
        "Stanford · Feb 2025"
       ],
       [
        "7.5B（Llama-2 7B + 600M 视觉）。LoRA 可训练 279M / 853M",
        "7.5B (Llama-2 7B and ~600M vision modules). 279M or 853M trainable under cited LoRA settings"
       ],
       [
        "沿用 OpenVLA：64×A100，14 天（21.5k A100·h）",
        "Base OpenVLA, 64×A100 for 14 d (~21.5k A100-hours)"
       ],
       [
        "所引用的 OFT 评测使用 LoRA 配方",
        "OFT uses LoRA in the cited benchmark"
       ],
       [
        "r=32：8×A100 或 H100（原文未说明是哪种），1–2 天，50k–150k 步。bs 8/卡约 62GB",
        "Rank 32, eight A100 or H100 GPUs (which model is unclear in the source), 1–2 d, 50k–150k steps, about 62 GB at batch 8/GPU"
       ],
       [
        "A100 实测：LIBERO 73ms（单图）/ 112ms（加腕部图和本体状态），ALOHA 321ms",
        "A100, LIBERO 73 ms with one image and 112 ms with wrist image and proprioception. ALOHA 321 ms"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2502.19645",
           "arXiv 2502.19645"
          ],
          "url": "https://arxiv.org/abs/2502.19645"
         },
         {
          "text": [
           "项目 FAQ",
           "Project FAQ"
          ],
          "url": "https://openvla-oft.github.io/"
         }
        ]
       }
      ],
      [
       [
        "Octo",
        "Octo"
       ],
       [
        "UC Berkeley 等 · 2024.05",
        "UC Berkeley et al. · May 2024"
       ],
       [
        "27M（Small）/ 93M（Base）",
        "Small 27M, Base 93M"
       ],
       [
        "Octo-B：TPU v4-128，300k 步，bs 2048，14h。Octo-S 8h",
        "TPU v4-128. Base 300k steps, batch 2048, 14 h. Small 8 h"
       ],
       [
        "1×A5000 24GB，约 5h（50k 步）",
        "1×A5000 24 GB, about 5 h for 50k steps"
       ],
       [
        "不支持",
        "No official recipe identified"
       ],
       [
        "RTX 4090：Base 13 it/s，Small 17 it/s",
        "RTX 4090, Base 13 it/s, Small 17 it/s"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2405.12213",
           "arXiv 2405.12213"
          ],
          "url": "https://arxiv.org/abs/2405.12213"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/octo-models/octo"
         }
        ]
       }
      ],
      [
       [
        "TinyVLA",
        "TinyVLA"
       ],
       [
        "华东师大 / 美的等 · 2024.09",
        "ECNU, Midea et al. · Sep 2024"
       ],
       [
        "422M / 740M / 1.3B",
        "422M / 740M / 1.3B"
       ],
       [
        "无机器人数据预训练",
        "No robot-data pretraining"
       ],
       [
        "未报告",
        "Unreported"
       ],
       [
        "官方默认 LoRA（约 5% 参数）。GPU 未报告",
        "Default LoRA (~5% trainable). GPU unreported"
       ],
       [
        "TinyVLA-1B：A6000 上 14ms",
        "TinyVLA-1B, 14 ms on A6000"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2409.12514",
           "arXiv 2409.12514"
          ],
          "url": "https://arxiv.org/abs/2409.12514"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/liyaxuanliyaxuan/TinyVLA"
         }
        ]
       }
      ],
      [
       [
        "SmolVLA",
        "SmolVLA"
       ],
       [
        "Hugging Face · 2025.06",
        "Hugging Face · Jun 2025"
       ],
       [
        "450M（SmolVLM-2 + 约 100M 动作专家）",
        "450M (SmolVLM-2 and ~100M action expert)"
       ],
       [
        "4 GPU（型号未报告），200k 步，bs 256",
        "Four GPUs, exact model unspecified in the notes, 200k steps, batch 256"
       ],
       [
        "附件记录单卡 A100、20k 步约 4h（bs 64），复现前核对具体任务和配置",
        "Source notes cite 1×A100, 20k steps in about 4 h at batch 64. Confirm recipe when reproducing"
       ],
       [
        "未提供",
        "No documented recipe"
       ],
       [
        "可在 CPU 或消费级 GPU 上运行。延迟未报告",
        "CPU or consumer GPU supported. Latency unreported in the cited entry"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2506.01844",
           "arXiv 2506.01844"
          ],
          "url": "https://arxiv.org/abs/2506.01844"
         },
         {
          "text": [
           "LeRobot 文档",
           "LeRobot docs"
          ],
          "url": "https://huggingface.co/docs/lerobot/smolvla"
         }
        ]
       }
      ],
      [
       [
        "RDT2",
        "RDT2"
       ],
       [
        "清华 thu-ml · 2025.09 / 2026.02",
        "Tsinghua thu-ml · Sep 2025 / Feb 2026"
       ],
       [
        "≈7.4–8B（推断）：Qwen2.5-VL-7B + 约 400M 动作专家",
        "7.4–8B inferred, Qwen2.5-VL-7B and ~400M action expert"
       ],
       [
        "两阶段，均为 7×8 GPU（型号未报告）：128k 步 bs 5376。66k 步 bs 2304",
        "Two stages with 7×8 GPUs each, models unspecified. 128k steps at batch 5376, 66k at batch 2304"
       ],
       [
        "RDT2-VQ >80GB。README 默认 bs 64、10k 步。只调 FM 动作专家约 16GB",
        "RDT2-VQ >80 GB. Default batch 64, 10k steps. FM action-expert-only setup ~16 GB"
       ],
       [
        "RDT2-VQ 官方脚本：>32GB（A100-40G）",
        "Official RDT2-VQ script >32 GB, A100-40GB example"
       ],
       [
        "约 16GB（RTX 4090）。UltraFast 约 100ms 反应",
        "About 16 GB on RTX 4090. UltraFast roughly 100 ms response"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2602.03310",
           "arXiv 2602.03310"
          ],
          "url": "https://arxiv.org/abs/2602.03310"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/thu-ml/RDT2"
         }
        ]
       }
      ],
      [
       [
        "GR00T N1",
        "GR00T N1"
       ],
       [
        "NVIDIA · 2025.03",
        "NVIDIA · Mar 2025"
       ],
       [
        "2.2B。N1.5–N1.7 为 3B",
        "N1 2.2B. Later versions N1.5–N1.7 about 3B in the notes"
       ],
       [
        "最多 1024×H100，约 50k H100·h，bs 16384，200k 步",
        "Up to 1024×H100. About 50k H100-hours, batch 16384, 200k steps"
       ],
       [
        "默认 bs 64、10k 步。N1.7 要求单卡 ≥40GB。推荐 H100/L40",
        "Default batch 64, 10k steps. N1.7 single GPU ≥40 GB in the cited configuration, recommended H100/L40"
       ],
       [
        "N1.5 支持（rank 64），用 2×A6000 或 2×4090。官方建议优先全量",
        "N1.5 rank 64, examples with two A6000 or two RTX 4090. Full tuning is the official preference cited"
       ],
       [
        "N1：L40 63.9ms。N1.6：H100 38ms / 4090 44ms",
        "N1 L40 63.9 ms. N1.6 H100 38 ms or RTX 4090 44 ms. Version-specific results"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2503.14734",
           "arXiv 2503.14734"
          ],
          "url": "https://arxiv.org/abs/2503.14734"
         },
         {
          "text": [
           "Isaac-GR00T",
           "Isaac-GR00T"
          ],
          "url": "https://github.com/NVIDIA/Isaac-GR00T"
         }
        ]
       }
      ],
      [
       [
        "CogACT",
        "CogACT"
       ],
       [
        "微软亚研院 · 2024.11",
        "Microsoft Research Asia · Nov 2024"
       ],
       [
        "7.6B（VLM 约 7B + DiT-B 89M）",
        "7.6B, ~7B VLM plus 89M DiT-B"
       ],
       [
        "16×A100 约 5 天（1.9k A100·h），bs 256",
        "16×A100, about 5 d (~1.9k A100-hours), batch 256"
       ],
       [
        "README 示例：8×A100 FSDP，全局 bs 256，约 30 epoch",
        "README example 8×A100 with FSDP, global batch 256, about 30 epochs"
       ],
       [
        "官方不提供，推荐全量",
        "No official recipe identified. Full tuning recommended"
       ],
       [
        "A6000 bf16 约 181ms/次。fp32 约 30GB",
        "A6000 BF16 ~181 ms per call. FP32 ~30 GB"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2411.19650",
           "arXiv 2411.19650"
          ],
          "url": "https://arxiv.org/abs/2411.19650"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/microsoft/CogACT"
         }
        ]
       }
      ],
      [
       [
        "X-VLA",
        "X-VLA"
       ],
       [
        "清华 AIR 等 · 2025.10",
        "Tsinghua AIR et al. · Oct 2025"
       ],
       [
        "0.9B",
        "0.9B"
       ],
       [
        "64×A100，约 4 天（6.1k A100·h），bs 1024，200k 步",
        "64×A100 about 4 d (~6.1k A100-hours), batch 1024, 200k steps"
       ],
       [
        "bs 128，60k 步。硬件未报告",
        "Batch 128, 60k steps. Hardware undisclosed"
       ],
       [
        "官方支持（9M 参数）：bs 128，40k 步",
        "Official recipe, 9M trainable, batch 128, 40k steps"
       ],
       [
        "未报告",
        "Unreported"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2510.10274",
           "arXiv 2510.10274"
          ],
          "url": "https://arxiv.org/abs/2510.10274"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/2toINF/X-VLA"
         }
        ]
       }
      ],
      [
       [
        "GO-1",
        "GO-1"
       ],
       [
        "智元 AgiBot / HKU · 2025.03",
        "AgiBot and HKU · Mar 2025"
       ],
       [
        "2.82B（GO-1）/ 2.59B（Air）",
        "GO-1 2.82B, Air 2.59B"
       ],
       [
        "未报告",
        "Unreported"
       ],
       [
        "约 70GB @ bs 16。论文配置 bs 768、30k 步。只调动作专家约 24GB",
        "About 70 GB at batch 16. Paper batch 768 and 30k steps. Action-expert-only ~24 GB"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "约 7GB（RTX 4090）。30Hz，chunk 30",
        "RTX 4090 ~7 GB. Reported 30 Hz, chunk 30"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2503.06669",
           "arXiv 2503.06669"
          ],
          "url": "https://arxiv.org/abs/2503.06669"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/OpenDriveLab/AgiBot-World"
         }
        ]
       }
      ],
      [
       [
        "Galaxea G0",
        "Galaxea G0"
       ],
       [
        "星海图 Galaxea · 2025.08",
        "Galaxea · Aug 2025"
       ],
       [
        "≈3B（G0_3B_base）+ Qwen2.5-VL System2。G0Tiny 250M",
        "G0_3B_base ~3B plus Qwen2.5-VL System 2. G0Tiny 250M"
       ],
       [
        "未报告",
        "Unreported"
       ],
       [
        ">70GB（A100-80G / H20-96G）",
        ">70 GB, A100-80GB or H20-96GB"
       ],
       [
        "未报告",
        "Unreported"
       ],
       [
        ">8GB（3090/4090）。G0Tiny 在 Orin 上 10Hz",
        ">8 GB on RTX 3090/4090. G0Tiny 10 Hz on Orin"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2509.00576",
           "arXiv 2509.00576"
          ],
          "url": "https://arxiv.org/abs/2509.00576"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/OpenGalaxea/GalaxeaVLA"
         }
        ]
       }
      ],
      [
       [
        "Galaxea G0.5",
        "Galaxea G0.5"
       ],
       [
        "星海图 Galaxea · 2026.05/08",
        "Galaxea · May/Aug 2026"
       ],
       [
        "Qwen3.5-2B 初始化（总量未报告，ckpt 约 11GB）",
        "Qwen3.5-2B initialisation. Total parameter count undisclosed. Checkpoint about 11 GB"
       ],
       [
        "未报告",
        "Unreported"
       ],
       [
        "真机：16×H20，4–10h。>70GB。LIBERO 配置 bs 8、100k 步",
        "Hardware task 16×H20, 4–10 h, >70 GB. LIBERO example batch 8, 100k steps"
       ],
       [
        "未报告",
        "Unreported"
       ],
       [
        ">8GB。AR 130ms / 带 CoT 192ms / FM 190ms（GPU 未注明）",
        ">8 GB. AR 130 ms, AR with CoT 192 ms, FM 190 ms. GPU unspecified"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2608.11739",
           "arXiv 2608.11739"
          ],
          "url": "https://arxiv.org/abs/2608.11739"
         },
         {
          "text": [
           "项目页",
           "Project page"
          ],
          "url": "https://opengalaxea.github.io/G05/"
         }
        ]
       }
      ],
      [
       [
        "GraspVLA",
        "GraspVLA"
       ],
       [
        "银河通用 / PKU · 2025.05",
        "Galbot and PKU · May 2025"
       ],
       [
        "InternLM2 1.8B + DINOv2 + SigLIP + 动作专家（ckpt 12.6GB）",
        "InternLM2 1.8B, DINOv2, SigLIP and action expert. Checkpoint 12.6 GB"
       ],
       [
        "合成数据生成：160×RTX 4090，10 天。模型训练 bs 384，硬件未报告",
        "Synthetic data generation 160×RTX 4090, 10 d. Model training batch 384, GPU unreported"
       ],
       [
        "未报告",
        "Unreported"
       ],
       [
        "未报告",
        "Unreported"
       ],
       [
        "L40S 约 200ms、约 9GB。论文 5Hz",
        "L40S ~200 ms and ~9 GB. Paper cites 5 Hz"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2505.03233",
           "arXiv 2505.03233"
          ],
          "url": "https://arxiv.org/abs/2505.03233"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/PKU-EPIC/GraspVLA"
         }
        ]
       }
      ],
      [
       [
        "WALL-OSS-0.5",
        "WALL-OSS-0.5"
       ],
       [
        "自变量 X Square · 2026.05",
        "X Square Robot · May 2026"
       ],
       [
        "4.16B",
        "4.16B"
       ],
       [
        "bs 8192，最多 400k 步。硬件未报告",
        "Batch 8192, up to 400k steps, hardware unreported"
       ],
       [
        "单卡 ≥48GB。LIBERO 示例：bs 4/卡，梯度累积 4，100 epoch",
        "Single GPU ≥48 GB. LIBERO example 4/GPU, 4 accumulation steps, 100 epochs"
       ],
       [
        "未报告",
        "Unreported"
       ],
       [
        "论文 RTX 5090 加速后 15–21Hz。仓库实测 0.2–0.3s，8–12GB",
        "RTX 5090 optimised, 15–21 Hz in paper. Repository reports 0.2–0.3 s, 8–12 GB"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2605.30877",
           "arXiv 2605.30877"
          ],
          "url": "https://arxiv.org/abs/2605.30877"
         },
         {
          "text": [
           "wall-x",
           "wall-x"
          ],
          "url": "https://github.com/X-Square-Robot/wall-x"
         }
        ]
       }
      ],
      [
       [
        "LingBot-VA",
        "LingBot-VA"
       ],
       [
        "蚂蚁 Robbyant · 2026.01",
        "Robbyant · Jan 2026"
       ],
       [
        "5.3B（Wan2.2-5B + 约 350M 动作流）",
        "5.3B, Wan2.2-5B and ~350M action flow"
       ],
       [
        "1.4T tokens。硬件未报告",
        "1.4T tokens. Hardware unreported"
       ],
       [
        "8 卡 FSDP，bs 32–64。RoboTwin 50k 步 / LIBERO 4k 步 / 新本体 3k 步",
        "8 GPUs FSDP, batches 32–64. RoboTwin 50k steps, LIBERO 4k, new embodiment 3k"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "约 24GB（VAE 和文本编码器 offload）。延迟未报告",
        "~24 GB with VAE and text encoder offloaded. Latency unreported"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2601.21998",
           "arXiv 2601.21998"
          ],
          "url": "https://arxiv.org/abs/2601.21998"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/Robbyant/lingbot-va"
         }
        ]
       }
      ],
      [
       [
        "LingBot-VLA",
        "LingBot-VLA"
       ],
       [
        "蚂蚁 Robbyant · 2026.01",
        "Robbyant · Jan 2026"
       ],
       [
        "≈4B（Qwen2.5-VL-3B + 动作专家）",
        "~4B, Qwen2.5-VL-3B and action expert"
       ],
       [
        "2 万小时数据。硬件和步数未报告",
        "20k h of data. GPU and steps unreported"
       ],
       [
        "8 卡合计 261 samples/s（GPU 型号未公开）。bs 256，RoboTwin 20k 步 / 真机 40k 步",
        "261 samples/s total on 8 GPUs, models unspecified. Batch 256, RoboTwin 20k steps, hardware 40k"
       ],
       [
        "有代码，但没有文档化",
        "Code indicated, timing and usage undocumented"
       ],
       [
        "未报告",
        "Unreported"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2601.18692",
           "arXiv 2601.18692"
          ],
          "url": "https://arxiv.org/abs/2601.18692"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/Robbyant/lingbot-vla"
         }
        ]
       }
      ],
      [
       [
        "DreamZero",
        "DreamZero"
       ],
       [
        "NVIDIA GEAR · 2026.02",
        "NVIDIA GEAR · Feb 2026"
       ],
       [
        "14B（Wan2.1-I2V-14B）。有 5B 变体",
        "14B, Wan2.1-I2V-14B. A 5B variant exists"
       ],
       [
        "100k 步，bs 128。硬件未报告",
        "100k steps, batch 128, hardware unreported in the notes"
       ],
       [
        "每任务 50k 步。DeepSpeed ZeRO-2，默认 4 卡",
        "50k steps per task. Default four GPUs with DeepSpeed ZeRO-2"
       ],
       [
        "官方脚本。论文称效果次优",
        "Official script. Paper reports lower effectiveness in its comparison"
       ],
       [
        "至少 2 卡。H100 约 3s/chunk。2×GB200 全优化 150ms",
        "Multi-GPU inference in cited setup. ~3 s/chunk H100 in notes. 150 ms on fully optimised GB200 with DreamZero-Flash"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2602.15922",
           "arXiv 2602.15922"
          ],
          "url": "https://arxiv.org/abs/2602.15922"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/dreamzero0/dreamzero"
         }
        ]
       }
      ],
      [
       [
        "Motus",
        "Motus"
       ],
       [
        "清华 thu-ml · 2025.12",
        "Tsinghua thu-ml · Dec 2025"
       ],
       [
        "≈8B（Wan2.2-5B + Qwen3-VL-2B + 动作专家 + 理解专家）",
        "~8B, Wan2.2-5B, Qwen3-VL-2B, action and understanding experts"
       ],
       [
        "约 8k + 10k GPU·h（型号未报告），bs 256",
        "~8k + 10k GPU-hours, GPU unspecified, batch 256"
       ],
       [
        "Stage3 约 400 GPU·h。需 ≥80GB/卡",
        "Stage 3 about 400 GPU-hours, ≥80 GB per GPU"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        ">24GB（预编码 T5）/ 约 41GB。延迟未报告",
        ">24 GB with pre-encoded T5, about 41 GB otherwise. Latency unreported"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2512.13030",
           "arXiv 2512.13030"
          ],
          "url": "https://arxiv.org/abs/2512.13030"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/thu-ml/Motus"
         }
        ]
       }
      ],
      [
       [
        "Fast-WAM",
        "Fast-WAM"
       ],
       [
        "清华 IIIS / 星海图 · 2026.03",
        "Tsinghua IIIS and Galaxea · Mar 2026"
       ],
       [
        "6B（Wan2.2-5B + 1B 动作专家）",
        "6B, Wan2.2-5B and 1B action expert"
       ],
       [
        "无具身预训练",
        "No embodied pretraining"
       ],
       [
        "LIBERO：8 卡 20k 步。RoboTwin：64 卡 30k 步。batch 和时长未报告",
        "LIBERO 8 GPUs and 20k steps, RoboTwin 64 GPUs and 30k steps. Batch and duration unreported"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "RTX 5090D 190ms。4090 编译后 110ms。H20 210ms",
        "RTX 5090D 190 ms. Compiled RTX 4090 110 ms. H20 210 ms"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2603.16666",
           "arXiv 2603.16666"
          ],
          "url": "https://arxiv.org/abs/2603.16666"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/yuantianyuan01/FastWAM"
         }
        ]
       }
      ],
      [
       [
        "OpenWAM（NUS 等）",
        "OpenWAM (NUS et al.)"
       ],
       [
        "NUS / 清华 / 北大等 · 2026.09",
        "NUS, Tsinghua, PKU et al. · Sep 2026"
       ],
       [
        "≈6B（Wan2.2-5B + 1B ActionDiT）",
        "~6B, Wan2.2-5B and 1B ActionDiT"
       ],
       [
        "128×H200，约 7 天，bs 3072，155,862 步",
        "128×H200, about 7 d, batch 3072, 155,862 steps"
       ],
       [
        "推荐 8×80GB。bs 256，6k–119k 步（视任务）",
        "Eight 80 GB GPUs recommended, batch 256, 6k–119k steps by task"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "RTX 5090 约 170ms（compile + CUDA Graph）",
        "RTX 5090 ~170 ms with compilation and CUDA Graph"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2609.07398",
           "arXiv 2609.07398"
          ],
          "url": "https://arxiv.org/abs/2609.07398"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/OpenWAM-Official/OpenWAM"
         }
        ]
       }
      ],
      [
       [
        "OpenWAM（Stanford）",
        "OpenWAM (Stanford)"
       ],
       [
        "Stanford · 2026.10",
        "Stanford · Oct 2026"
       ],
       [
        "Wan2.2-5B 视频专家 + 动作专家",
        "Wan2.2-5B video expert plus action expert"
       ],
       [
        "32×B200，14 天",
        "32×B200, 14 d"
       ],
       [
        "LIBERO：4×48GB GPU，有效 bs 10，10k 步",
        "LIBERO 4×48 GB GPUs, effective batch 10, 10k steps"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "未报告",
        "Unreported"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2610.07922",
           "arXiv 2610.07922"
          ],
          "url": "https://arxiv.org/abs/2610.07922"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/OpenWAM/OpenWAM"
         }
        ]
       }
      ],
      [
       [
        "UniWAM",
        "UniWAM"
       ],
       [
        "港科广等 · 2026.10",
        "HKUST (Guangzhou) et al. · Oct 2026"
       ],
       [
        "8B（Qwen3-VL-2B + Wan2.2-5B + 动作预测器）",
        "8B, Qwen3-VL-2B, Wan2.2-5B and action predictor"
       ],
       [
        "32×H800，7 天",
        "32×H800, 7 d"
       ],
       [
        "论文为 RoboTwin 8×H800 12h、bs 40、200k 步，LIBERO 8×H800 20h。README 为 RoboTwin 8×H100 10h。时长与步数需核对配置口径。",
        "Paper: RoboTwin 8×H800 for 12 h, batch 40 and 200k optimisation steps. LIBERO 8×H800 for 20 h. Repository: RoboTwin 8×H100 for 10 h. Verify whether timings and recipes refer to the same run"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "2–4 步 flow。延迟未报告",
        "2–4 flow integration steps. Latency unreported"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2610.02054",
           "arXiv 2610.02054"
          ],
          "url": "https://arxiv.org/abs/2610.02054"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/UniWAM/UniWAM"
         }
        ]
       }
      ],
      [
       [
        "VLAct",
        "VLAct"
       ],
       [
        "StarVLA 团队 · 2026.08",
        "StarVLA team · Aug 2026"
       ],
       [
        "Qwen3-VL-4B + 动作头",
        "Qwen3-VL-4B plus action head"
       ],
       [
        "继续预训练：16 GPU（型号未报告），100k 步，bs 16/卡",
        "Continued pretraining on 16 GPUs, model unspecified, 100k steps, 16 samples/GPU"
       ],
       [
        "真机：8×H800，50k 步",
        "Hardware run, 8×H800 and 50k steps"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "未报告",
        "Unreported"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2608.27550",
           "arXiv 2608.27550"
          ],
          "url": "https://arxiv.org/abs/2608.27550"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/starVLA/VLAct"
         }
        ]
       }
      ],
      [
       [
        "TurboVLA",
        "TurboVLA"
       ],
       [
        "华科 / 华为 · 2026.07",
        "HUST and Huawei · Jul 2026"
       ],
       [
        "0.2B / 0.4B",
        "0.2B / 0.4B"
       ],
       [
        "无具身预训练",
        "No embodied pretraining"
       ],
       [
        "LIBERO：4×4090，40k 步，bs 128。RoboTwin：8×H100，150k 步，bs 512",
        "LIBERO 4×RTX 4090, 40k steps, batch 128. RoboTwin 8×H100, 150k steps, batch 512"
       ],
       [
        "无",
        "No documented recipe"
       ],
       [
        "RTX 4090：31.2ms，0.9GB。CUDA Graph 后 7.42ms",
        "RTX 4090 31.2 ms and 0.9 GB, 7.42 ms using CUDA Graph"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2607.27205",
           "arXiv 2607.27205"
          ],
          "url": "https://arxiv.org/abs/2607.27205"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/H-EmbodVis/TurboVLA"
         }
        ]
       }
      ],
      [
       [
        "VLA-JEPA",
        "VLA-JEPA"
       ],
       [
        "中科大等 · 2026.02",
        "USTC et al. · Feb 2026"
       ],
       [
        "Qwen3-VL-2B + DiT-B 动作头（V-JEPA2 仅训练时使用）",
        "Qwen3-VL-2B plus DiT-B action head. V-JEPA2 used during training"
       ],
       [
        "8×A100，50k 步，bs 256。时长未报告",
        "8×A100, 50k steps, batch 256. Runtime unreported"
       ],
       [
        "8×A100：仿真 30k 步，真机 20k 步",
        "8×A100, simulation 30k steps, hardware 20k steps"
       ],
       [
        "无（LeRobot 版可冻结 Qwen）",
        "No LoRA recipe in source notes. Qwen can be frozen in the cited LeRobot variant"
       ],
       [
        "未报告（4 步去噪）",
        "Unreported. Four denoising steps"
       ],
       {
        "links": [
         {
          "text": [
           "arXiv 2602.10098",
           "arXiv 2602.10098"
          ],
          "url": "https://arxiv.org/abs/2602.10098"
         },
         {
          "text": [
           "GitHub",
           "GitHub"
          ],
          "url": "https://github.com/ginwind/VLA-JEPA"
         }
        ]
       }
      ]
     ],
     "wide": true
    },
    "4": {
     "title": [
      "表格标签及证据强弱",
      "Evidence labels"
     ],
     "headers": [
      [
       "标签",
       "Label"
      ],
      [
       "怎么算",
       "Method"
      ],
      [
       "怎么看",
       "Interpretation"
      ]
     ],
     "rows": [
      [
       [
        "原文 A100／A100·h",
        "Reported A100 / A100-hours"
       ],
       [
        "A100 原硬件上的训练时长或 GPU·小时，按实际设备数缩放。",
        "Scale source A100 runtime or summed GPU-hours by device counts."
       ],
       [
        "源值可追溯。六卡效率仍需测。",
        "Traceable source figure. Six-GPU efficiency remains empirical."
       ]
      ],
      [
       [
        "换算",
        "Conversion"
       ],
       [
        "来源 GPU·小时 × 工作负载换算系数 ÷ 六张卡。",
        "Source GPU-hours × workload factor ÷ six GPUs."
       ],
       [
        "附件按 ±50% 量级做预算，属于假设误差。",
        "The notes budget roughly ±50%, a heuristic."
       ]
      ],
      [
       [
        "吞吐",
        "Throughput"
       ],
       [
        "利用训练样本数和时间，折算相应 batch 与步数。",
        "Use samples per second at the relevant batch and number of steps."
       ],
       [
        "同骨干只能给代理值。附件按 ±50% 量级预留。",
        "Same-backbone figures are proxies. The notes allow roughly ±50%."
       ]
      ],
      [
       [
        "FLOPs",
        "FLOPs"
       ],
       [
        "密集 Transformer 粗略取每 token 训练 FLOPs ≈ 6 × 参数量，再乘样本 token 数和总样本数。",
        "For a dense Transformer, approximate FLOPs per token as six times parameters, then multiply by tokens per sample and sample count."
       ],
       [
        "按 100 TFLOPS/卡及约两倍不确定性出区间。",
        "Plan using 100 TFLOPS/GPU and about a factor-of-two uncertainty."
       ]
      ],
      [
       [
        "×4 排期",
        "×4 schedule scenario"
       ],
       [
        "附件常用保守训练排期乘数。",
        "Training schedule multiplier used in the notes."
       ],
       [
        "与推理延迟和已测耗时单列。",
        "Keep separate from inference latency and measured runtime."
       ]
      ],
      [
       [
        "用户经验值",
        "User observation"
       ],
       [
        "UniWAM 使用四张 A100 约 8 天。",
        "UniWAM took about eight days on four A100s in the user record."
       ],
       [
        "只对应那次运行，保留设备数和口径。",
        "Specific to that run and device count."
       ]
      ],
      [
       [
        "推断",
        "Inferred"
       ],
       [
        "用相近模型、骨干或显卡作类比。",
        "Use a comparable model, backbone or accelerator as a proxy."
       ],
       [
        "证据最弱，优先验证。",
        "Prioritise validation."
       ]
      ]
     ]
    },
    "5": {
     "title": [
      "附件采用的硬件换算情景",
      "Hardware conversion scenarios in the source notes"
     ],
     "headers": [
      [
       "设备",
       "Accelerator"
      ],
      [
       "BF16 标称参考（TFLOPS）",
       "Indicative BF16 peak (TFLOPS)"
      ],
      [
       "训练预算折合 A100",
       "A100-equivalent planning factor"
      ]
     ],
     "rows": [
      [
       [
        "A100",
        "A100"
       ],
       [
        "312",
        "312"
       ],
       [
        "1×",
        "1×"
       ]
      ],
      [
       [
        "H100 / H800 / H200",
        "H100 / H800 / H200"
       ],
       [
        "989（按 Hopper 代表值）",
        "989 (representative Hopper value)"
       ],
       [
        "2.5–3×，示例取 2.75×",
        "2.5–3×, with 2.75× in the example"
       ]
      ],
      [
       [
        "B200",
        "B200"
       ],
       [
        "约 2250（附件取值）",
        "~2250 (source-note assumption)"
       ],
       [
        "4–5×",
        "4–5×"
       ]
      ],
      [
       [
        "H20",
        "H20"
       ],
       [
        "148（附件取值）",
        "148 (source-note assumption)"
       ],
       [
        "0.5–0.7×",
        "0.5–0.7×"
       ]
      ],
      [
       [
        "TPU v4 单芯片",
        "TPU v4 per chip"
       ],
       [
        "275",
        "275"
       ],
       [
        "约 0.9×",
        "~0.9×"
       ]
      ]
     ]
    }
   },
   "sectionLinks": {
    "3": [
     [
      "UniWAM 论文训练配置",
      "UniWAM training configuration",
      "https://arxiv.org/html/2610.02054v1"
     ],
     [
      "UniWAM 官方仓库与 RoboTwin 耗时",
      "UniWAM repository and RoboTwin timing",
      "https://github.com/UniWAM/UniWAM"
     ],
     [
      "DreamZero 推理优化与计时",
      "DreamZero inference optimisation and timing",
      "https://arxiv.org/html/2602.15922v1"
     ]
    ],
    "5": [
     [
      "NVIDIA A100 官方规格",
      "NVIDIA A100 specifications",
      "https://www.nvidia.com/en-us/data-center/a100/"
     ],
     [
      "NVIDIA H100 官方规格",
      "NVIDIA H100 specifications",
      "https://www.nvidia.com/en-us/data-center/h100/"
     ]
    ],
    "6": [
     [
      "openpi 训练脚本的设备整除检查",
      "openpi batch divisibility check",
      "https://github.com/Physical-Intelligence/openpi/blob/main/scripts/train.py"
     ],
     [
      "FlashAttention GPU 支持说明",
      "FlashAttention GPU requirements",
      "https://github.com/Dao-AILab/flash-attention"
     ]
    ]
   },
   "links": []
  },
  {
   "id": "robot-paper-list",
   "paperIndex": [
    {
     "title": [
      "VLA 基础模型与推理",
      "VLA foundations and reasoning"
     ],
     "papers": [
      "paper-pi0",
      "paper-pi05",
      "paper-halo"
     ]
    },
    {
     "title": [
      "在线强化学习与经验学习",
      "Online RL and learning from experience"
     ],
     "papers": [
      "paper-pi-rl",
      "paper-pi06"
     ]
    },
    {
     "title": [
      "轻量模型与高效推理",
      "Compact models and efficient inference"
     ],
     "papers": [
      "paper-smolvla",
      "paper-tinyvla"
     ]
    },
    {
     "title": [
      "跨本体学习与数据对齐",
      "Cross-embodiment learning and data alignment"
     ],
     "papers": [
      "paper-rdt2",
      "paper-vlact",
      "paper-qwen-robotmanip"
     ]
    },
    {
     "title": [
      "仿真数据、评测与真机迁移",
      "Simulation data, evaluation and Sim-to-Real"
     ],
     "papers": [
      "paper-robotwin-2",
      "paper-doorman",
      "paper-viral"
     ]
    },
    {
     "title": [
      "世界动作模型与移动操作",
      "World-action models and mobile manipulation"
     ],
     "papers": [
      "paper-uniwam"
     ]
    }
   ],
   "area": "frontier-science",
   "relatedArticle": "embodied-data",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "from": "2026-12",
   "image": 10,
   "title": [
    "Robot Paper List",
    "Robot Paper List"
   ],
   "desc": [
    "持续更新的机器人论文笔记。Signal 02 对照两篇 Genie Sim 论文，分析合成数据的真机迁移与仿真评测误差。Signal 01 关注人类示范中的触觉和力。",
    "Signal 02 compares two Genie Sim papers on learning from synthetic data and checking simulation scores against real robots. Signal 01 covers touch and force in human demonstrations."
   ],
   "sub": [
    "论文笔记 · 持续更新",
    "Research notes · Ongoing series"
   ],
   "keywords": [
    [
     "机器人论文",
     "Robot papers"
    ],
    [
     "仿真到真机",
     "Sim-to-Real"
    ],
    [
     "系统辨识",
     "System identification"
    ],
    [
     "合成数据",
     "Synthetic data"
    ],
    [
     "触觉监督",
     "Tactile supervision"
    ],
    [
     "接触力",
     "Contact forces"
    ]
   ],
   "richBody": [
    "<p>这份论文清单持续更新，按主题整理机器人研究与项目资料。每一期记录方法、实验设置和结果，便于回到原文核对。</p>\n<h3>Signal 02｜仿真能教会机器人，也能替真机打分吗？</h3>\n<p>同一个抓取任务，可以把实验方向倒过来做。先用仿真数据训练，在真机上验收，研究的是<strong>学到的动作能否迁移</strong>。再把真机数据训练的策略放回仿真，对照同一布局下的得分，研究的是<strong>仿真评测能否反映真机表现</strong>。下面两篇论文分别检验这两个问题。</p>\n<h4 class=\"paperListHeading\">01　Genie Sim 3.0｜增加合成示范，真机抓取能提高多少？</h4>\n<p><em>Genie Sim 3.0: A High-Fidelity Comprehensive Simulation Platform for Humanoid Robot</em><br>Chenghao Yin 等 · 2026 年 1 月 5 日首发 · 8 月 14 日修订，本文采用第 4 版</p>\n<p><a href=\"https://arxiv.org/html/2601.02078v4\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a> · <a href=\"https://arxiv.org/pdf/2601.02078v4\" target=\"_blank\" rel=\"noopener noreferrer\">PDF</a> · <a href=\"https://github.com/AgibotTech/genie_sim\" target=\"_blank\" rel=\"noopener noreferrer\">官方代码库</a> · <a href=\"https://github.com/AgibotTech/genie_sim/tree/v3.0.3\" target=\"_blank\" rel=\"noopener noreferrer\">3.0.3 分支</a></p>\n<p><strong>研究背景</strong>　在真实工作台上，换一种光照、挪动目标物或改变一句指令，都要重新布置和采集。研究团队想知道，能否把这些变化交给仿真批量生成，并让视觉语言动作模型（VLA）把学到的抓取和放置动作迁移到真实机器人上。</p>\n<p><strong>技术方法</strong>　以“拿起指定颜色的物体”为例。大语言模型解析指令，从 353 类、5,140 件资产中检索候选物体，生成描述布局的程序。程序改变物体姿态和位置，再通过 OpenUSD 与 Isaac Sim 接口构建场景。复杂动作由操作员用 PICO 示教，重复动作由 cuRobo 规划。系统筛除不可达或会碰撞的路径，记录图像、关节状态和物体位姿。</p>\n<p><strong>创新点</strong>　场景变化时，任务指令和评分规则也要跟着变。生成器把场景图交给评测模块，后者结合动作规则生成可执行的判据，还可以用视觉语言模型检查时序画面。论文报告的合成数据覆盖 200 项任务，累计超过 1 万小时。流程见<a href=\"https://arxiv.org/html/2601.02078v4#S3.F2\" target=\"_blank\" rel=\"noopener noreferrer\">图 2 至图 4</a>。</p>\n<p><strong>实验结果</strong>　作者在智元 G1 上测试经不同数据微调的 π0.5。每种配置在仿真和真机上各测 50 回合。下表只列真机得分，便于区分数据来源与数据规模的影响。</p>\n<table class=\"articleTable compare\"><caption>四项任务的真机得分 · 按论文表 I 整理</caption><thead><tr><th scope=\"col\">任务</th><th scope=\"col\">500 条真实示范</th><th scope=\"col\">500 条合成示范</th><th scope=\"col\">1,500 条合成示范</th></tr></thead><tbody><tr><th scope=\"row\">按颜色选择</th><td data-label=\"500 条真实示范\">0.73</td><td data-label=\"500 条合成示范\">0.60</td><td data-label=\"1,500 条合成示范\">0.85</td></tr><tr><th scope=\"row\">识别大小</th><td data-label=\"500 条真实示范\">0.75</td><td data-label=\"500 条合成示范\">0.63</td><td data-label=\"1,500 条合成示范\">0.94</td></tr><tr><th scope=\"row\">抓取目标</th><td data-label=\"500 条真实示范\">0.58</td><td data-label=\"500 条合成示范\">0.33</td><td data-label=\"1,500 条合成示范\">0.71</td></tr><tr><th scope=\"row\">整理物品</th><td data-label=\"500 条真实示范\">0.40</td><td data-label=\"500 条合成示范\">0.35</td><td data-label=\"1,500 条合成示范\">0.60</td></tr></tbody></table>\n<p>看“抓取目标”这一行。同为 500 条示范，真实数据训练的得分高出 0.25。把合成示范增加到 1,500 条，得分从 0.33 升至 0.71。扩展到 8 项任务后，合成数据组和真实数据组的平均真机得分分别为 <strong>0.83 和 0.75</strong>。前者每项使用 500 至 1,500 条示范，后者固定为 500 条。比较两组均值时，要把数据量差异算进去。</p>\n<p><a href=\"https://arxiv.org/html/2601.02078v4#S5.T1\" target=\"_blank\" rel=\"noopener noreferrer\">表 I · 同规模对照</a> · <a href=\"https://arxiv.org/html/2601.02078v4#S5.T2\" target=\"_blank\" rel=\"noopener noreferrer\">表 II · 八项任务迁移</a></p>\n<h4 class=\"paperListHeading\">02　Genie Sim Benchmark｜仿真得分与真机相差多少？</h4>\n<p><em>Genie Sim Benchmark: Real-to-Sim Fidelity and Evaluation</em><br>Di Yang 等 · 2026 年 11 月 11 日 · 第 1 版</p>\n<p><a href=\"https://arxiv.org/html/2611.15020v1\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a> · <a href=\"https://arxiv.org/pdf/2611.15020v1\" target=\"_blank\" rel=\"noopener noreferrer\">PDF</a> · <a href=\"https://github.com/AgibotTech/genie_sim/tree/main/source/geniesim_benchmark\" target=\"_blank\" rel=\"noopener noreferrer\">官方评测代码</a> · <a href=\"https://github.com/AgibotTech/genie_sim/blob/main/source/geniesim_benchmark/benchmark_test_docs.md\" target=\"_blank\" rel=\"noopener noreferrer\">运行说明</a></p>\n<p><strong>研究背景</strong>　如果仿真和真机都把物体放进了盒子，机械臂的接触力、物体滑动的距离仍可能不同。用仿真筛选模型前，需要知道哪些任务得分可信，以及偏差出在执行、接触还是评分。</p>\n<p><strong>技术方法</strong>　研究覆盖 16 个任务名称、4 种机器人配置，共 22 组机器人与任务配对。其中 8 组智元 G1 Omnipicker 数据沿用前一篇论文。新增的 14 组来自 G2 Swiftpicker、G2 Wuji 和 Arx X5，分别用对应任务的真实示范微调 π0.5。在真机和仿真中逐一配对物体布局，保持测试回合数和判据一致。真机由人评分，仿真自动评分。</p>\n<p>这里的 <strong>Score 是分阶段任务得分</strong>。例如，成功抓取后在放置时掉落，前一阶段仍可能得分。论文把完整任务是否成功另列为 E2E。</p>\n<p><strong>创新点</strong>　作者把任务结果与两类物理诊断放在一起。机械臂侧，利用实测运动辨识惯性、摩擦等参数，固定参数后回放一段未参与拟合的 32.65 秒遥操作轨迹，分别检查关节位置和力矩误差。物体侧，用水壶、口香糖盒、海绵、羽毛球和笔的实测轨迹，检查不同引擎下的抓取、搬运与交接。这样可以继续追问，得分相近的两次操作，物理过程是否也相近。</p>\n<p><strong>实验结果</strong>　22 组配对得分的 Pearson 相关系数为 <strong>0.9686</strong>，平均绝对误差（MAE）为 <strong>0.0405</strong>，均方根误差（RMSE）为 0.0520。按仿真分减真机分计算，差值从 −0.110 到 +0.080。相关性高，仍需逐项检查偏差。</p>\n<table class=\"articleTable compare\"><caption>校准前后 · 仅比较有两次记录的 14 组</caption><thead><tr><th scope=\"col\">指标</th><th scope=\"col\">校准前</th><th scope=\"col\">校准后</th><th scope=\"col\">变化</th></tr></thead><tbody><tr><th scope=\"row\">MAE</th><td data-label=\"校准前\">0.0554</td><td data-label=\"校准后\">0.0443</td><td data-label=\"变化\">下降 20.0%</td></tr><tr><th scope=\"row\">RMSE</th><td data-label=\"校准前\">0.0653</td><td data-label=\"校准后\">0.0551</td><td data-label=\"变化\">下降 15.6%</td></tr></tbody></table>\n<p>14 组中有 8 组绝对误差缩小、5 组不变、1 组扩大。反例是 Arx X5 识别大小。真机得分为 0.77，仿真得分从 0.69 变为 0.66，绝对误差从 0.08 增至 0.11。<a href=\"https://arxiv.org/html/2611.15020v1#A2\" target=\"_blank\" rel=\"noopener noreferrer\">附录 B 的表 B1 和 B2</a>列出了各组结果。</p>\n<p><strong>代码与复现范围</strong>　智元公开了 Genie Sim 平台和评测模块。第二篇论文使用固定的实验分支，公开仓库的主分支会继续更新。尚未确认完整发布了该分支、实机轨迹和全部辨识参数。复测时应记录代码版本、任务配置和评分规则。</p>\n<p><strong>把两篇论文用在同一个实验里</strong>　以纸杯拾取为例，可以先固定 500 条示范的预算，比较真实与合成数据，再增加合成示范，观察抓取阶段是否改善。随后把同一策略放回配对场景，分别记录抓住、抬升、入桶三步得分和完整成功率。如果差距集中在抬升后滑落，下一轮就优先核对杯壁变形、摩擦和夹爪开度。</p>\n<h3>Signal 01｜人类示范不再只提供画面，接触和力也能成为训练材料</h3>\n<p>Spark-0 用触觉手套的接触图监督视觉表征。FACT 把人类操作的力信息用于训练，再用力预测细化动作。<a href=\"https://arxiv.org/abs/2610.12558\">PanTact</a> 记录全身接触的位置和时机。Nature Will 的 <a href=\"https://www.naturewill.com/blog/natura-1\">Natura-1</a> 从大规模第一人称经验起步，展示了人类数据如何支撑多步骤灵巧操作。</p>\n<p>这些工作的任务、训练信号和评测设置各不相同，结果需要分别解读。手的运动轨迹只能提供部分信息。托住软物、控制压力或感知滑脱，还取决于<strong>接触发生在哪里、何时发生，以及施加了多大力</strong>。</p>\n<h4 class=\"paperListHeading\">01 Spark-0｜让触觉参与表征学习和灵巧手控制</h4>\n<p><time datetime=\"2026-10-15\">2026 年 10 月 15 日</time> · <a href=\"https://arxiv.org/abs/2610.22342\">arXiv 预印本</a></p>\n<p>仅凭图像很难判断手指何时接触物体、是否打滑。Spark-0 在预训练阶段用触觉手套生成的接触图监督视觉表征。在有触觉传感器的真机上，模型还利用触觉历史辅助生成动作。视觉策略也能在没有触觉输入的条件下运行。</p>\n<p>团队构建了 <strong>1,000 小时</strong>的人类全手触觉数据集 HumanTouch，并发布了包含纯视觉仿真和真机触觉赛道的 SparkArena。在<a href=\"https://arxiv.org/html/2610.22342#S6.T4\">预训练消融对照</a>中，保留全部触觉数据的版本相较于舍弃触觉的视觉预训练版本，Ego Humanoid 纯视觉任务的平均成功率由 <strong>52.5% 升至 71.7%</strong>，SparkArena-Real 由 <strong>44.0% 升至 52.0%</strong>。真机组在微调和执行时均使用触觉，因此这组差异反映的是预训练阶段纳入触觉的影响。</p>\n<h4 class=\"paperListHeading\">07 FACT｜用人类操作中的力信息训练灵巧手</h4>\n<p><time datetime=\"2026-10-13\">2026 年 10 月 13 日</time> · <a href=\"https://arxiv.org/abs/2610.19155\">arXiv 预印本</a></p>\n<p>人类操作视频容易收集，却通常没有力信息。FACT 把含有触觉与力信息的人类数据 EgoForce 与机器人示范一起用于预训练。执行时，模型先根据视觉预测与轨迹生成粗略动作，再联合预测未来作用力并细化动作。</p>\n<p>论文评估了 <strong>10 项</strong>真机接触任务，包括工具使用和实验室操作。每项任务的微调数据含 <strong>10 条机器人轨迹和 90 条人类示范</strong>。在试管开盖这一任务上，FACT 的成功率为 80%，T-Rex 为 20%，相差 <strong>60 个百分点</strong>。预训练消融结果也显示，人类数据中的力监督有助于真机操作。</p>",
    "<p>This ongoing reading list groups robotics papers and projects by theme. Each installment records the methods, experimental settings and results, with links to the original sources.</p>\n<h3>Signal 02 | Can simulation train a robot and predict its real-world performance?</h3>\n<p>The same grasping task supports two experiments. Train in simulation and test on a robot to measure <strong>policy transfer</strong>. Then take a policy trained on real demonstrations, replay it in matched simulated scenes and compare scores to measure <strong>evaluation fidelity</strong>. The two papers test these directions separately.</p>\n<h4 class=\"paperListHeading\">01　Genie Sim 3.0 | How much do more synthetic demonstrations help on hardware?</h4>\n<p><em>Genie Sim 3.0: A High-Fidelity Comprehensive Simulation Platform for Humanoid Robot</em><br>Chenghao Yin et al. · First posted 5 January 2026 · Revised 14 August 2026 · v4</p>\n<p><a href=\"https://arxiv.org/html/2601.02078v4\" target=\"_blank\" rel=\"noopener noreferrer\">Full paper</a> · <a href=\"https://arxiv.org/pdf/2601.02078v4\" target=\"_blank\" rel=\"noopener noreferrer\">PDF</a> · <a href=\"https://github.com/AgibotTech/genie_sim\" target=\"_blank\" rel=\"noopener noreferrer\">Official repository</a> · <a href=\"https://github.com/AgibotTech/genie_sim/tree/v3.0.3\" target=\"_blank\" rel=\"noopener noreferrer\">3.0.3 branch</a></p>\n<p><strong>Background</strong>　Moving an object, changing the lighting or rephrasing a command can require another round of hardware demonstrations. The authors ask whether a vision-language-action policy can learn from such variations in simulation and then grasp and place objects on a real robot.</p>\n<p><strong>Method</strong>　For a request such as “pick up the object of the specified color,” a language model retrieves candidates from 5,140 assets across 353 categories and writes a layout program. Varying poses and positions produces scenes through OpenUSD and Isaac Sim. Operators demonstrate complex motions with PICO. For repetitive actions, a cuRobo planner rejects unreachable or colliding paths. Each episode records images, joint states and object poses.</p>\n<p><strong>What changed</strong>　The scene graph connects scene generation to evaluation. When the objects change, a language model and action rules generate matching instructions and executable checks. A vision-language model can also review the image sequence. The authors report more than 10,000 hours of synthetic data across 200 tasks. See <a href=\"https://arxiv.org/html/2601.02078v4#S3.F2\" target=\"_blank\" rel=\"noopener noreferrer\">Figures 2–4</a>.</p>\n<p><strong>Results</strong>　The authors fine-tuned π0.5 with different data sources and tested each configuration in 50 simulated and 50 physical trials on the AgiBot G1. The table shows only hardware scores so that training source and scale can be compared separately.</p>\n<table class=\"articleTable compare\"><caption>Hardware scores on four tasks · Adapted from Table I</caption><thead><tr><th scope=\"col\">Task</th><th scope=\"col\">500 real episodes</th><th scope=\"col\">500 synthetic episodes</th><th scope=\"col\">1,500 synthetic episodes</th></tr></thead><tbody><tr><th scope=\"row\">Select by color</th><td data-label=\"500 real episodes\">0.73</td><td data-label=\"500 synthetic episodes\">0.60</td><td data-label=\"1,500 synthetic episodes\">0.85</td></tr><tr><th scope=\"row\">Recognize size</th><td data-label=\"500 real episodes\">0.75</td><td data-label=\"500 synthetic episodes\">0.63</td><td data-label=\"1,500 synthetic episodes\">0.94</td></tr><tr><th scope=\"row\">Grasp targets</th><td data-label=\"500 real episodes\">0.58</td><td data-label=\"500 synthetic episodes\">0.33</td><td data-label=\"1,500 synthetic episodes\">0.71</td></tr><tr><th scope=\"row\">Organize objects</th><td data-label=\"500 real episodes\">0.40</td><td data-label=\"500 synthetic episodes\">0.35</td><td data-label=\"1,500 synthetic episodes\">0.60</td></tr></tbody></table>\n<p>For grasping, real demonstrations led by 0.25 at the same budget of 500 episodes. Increasing synthetic training to 1,500 episodes raised the score from 0.33 to 0.71. Across eight tasks, mean hardware scores were <strong>0.83 with synthetic data and 0.75 with real data</strong>. The synthetic runs used 500 to 1,500 episodes per task, while the real runs used 500 each. The averages reflect that difference in training volume.</p>\n<p><a href=\"https://arxiv.org/html/2601.02078v4#S5.T1\" target=\"_blank\" rel=\"noopener noreferrer\">Table I · Equal-budget comparison</a> · <a href=\"https://arxiv.org/html/2601.02078v4#S5.T2\" target=\"_blank\" rel=\"noopener noreferrer\">Table II · Eight-task transfer</a></p>\n<h4 class=\"paperListHeading\">02　Genie Sim Benchmark | How far are simulated scores from hardware scores?</h4>\n<p><em>Genie Sim Benchmark: Real-to-Sim Fidelity and Evaluation</em><br>Di Yang et al. · 11 November 2026 · v1</p>\n<p><a href=\"https://arxiv.org/html/2611.15020v1\" target=\"_blank\" rel=\"noopener noreferrer\">Full paper</a> · <a href=\"https://arxiv.org/pdf/2611.15020v1\" target=\"_blank\" rel=\"noopener noreferrer\">PDF</a> · <a href=\"https://github.com/AgibotTech/genie_sim/tree/main/source/geniesim_benchmark\" target=\"_blank\" rel=\"noopener noreferrer\">Official benchmark code</a> · <a href=\"https://github.com/AgibotTech/genie_sim/blob/main/source/geniesim_benchmark/benchmark_test_docs.md\" target=\"_blank\" rel=\"noopener noreferrer\">Run guide</a></p>\n<p><strong>Background</strong>　A robot may place an object in the box in both environments yet use different contact forces or let the object slide different distances. To screen policies in simulation, we need to know which scores transfer and whether discrepancies arise in execution, contact or scoring.</p>\n<p><strong>Method</strong>　The study covers 22 robot–task pairs across 16 task names and four configurations. Eight AgiBot G1 Omnipicker pairs reuse results from the first paper. The other 14 cover G2 Swiftpicker, G2 Wuji and Arx X5, with π0.5 fine-tuned on real demonstrations for each task. The authors matched layouts, rollout counts and criteria. Human evaluators scored hardware runs and software scored simulations.</p>\n<p>The paper reports a <strong>stage-averaged Score</strong>. A grasp can earn credit even if the object slips during placement. The evaluator tracks end-to-end completion separately as E2E.</p>\n<p><strong>What changed</strong>　The authors connect task outcomes to two physical checks. They identify parameters such as inertia and friction, freeze the model and replay a held-out 32.65-second teleoperation sequence to check joint position and torque separately. They also compare interactions with a kettle, gum box, sponge, shuttlecock and pen across physics engines. These checks reveal whether similar task scores arise from similar motion and contact.</p>\n<p><strong>Results</strong>　Across 22 pairs, the Pearson correlation was <strong>0.9686</strong>, mean absolute error (MAE) was <strong>0.0405</strong> and root mean squared error (RMSE) was 0.0520. Simulation minus hardware scores ranged from −0.110 to +0.080. Individual tasks can still have sizable errors despite the high correlation.</p>\n<table class=\"articleTable compare\"><caption>Before and after calibration · 14 matched pairs only</caption><thead><tr><th scope=\"col\">Metric</th><th scope=\"col\">Before</th><th scope=\"col\">After</th><th scope=\"col\">Change</th></tr></thead><tbody><tr><th scope=\"row\">MAE</th><td data-label=\"Before\">0.0554</td><td data-label=\"After\">0.0443</td><td data-label=\"Change\">20.0% lower</td></tr><tr><th scope=\"row\">RMSE</th><td data-label=\"Before\">0.0653</td><td data-label=\"After\">0.0551</td><td data-label=\"Change\">15.6% lower</td></tr></tbody></table>\n<p>Absolute error fell for eight pairs, stayed unchanged for five and grew for one. On size recognition with the Arx X5, the hardware score was 0.77. Calibration shifted the simulated score from 0.69 to 0.66, increasing the absolute gap from 0.08 to 0.11. See <a href=\"https://arxiv.org/html/2611.15020v1#A2\" target=\"_blank\" rel=\"noopener noreferrer\">Tables B1 and B2 in Appendix B</a>.</p>\n<p><strong>Code and reproducibility</strong>　AgiBot publishes the platform and benchmark module. The second study used a fixed experimental branch, while the public main branch continues to change. I could not verify a complete release of that branch, hardware traces and identification parameters. Record the commit, task settings and scoring rules for any replication.</p>\n<p><strong>Using both papers in one experiment</strong>　For a paper-cup pickup test, first compare real and synthetic data at 500 demonstrations each, then add synthetic examples. Evaluate the same policy in matched layouts and record grasp, lift and release scores alongside complete success. If the gap appears just after lift-off, inspect cup deformation, friction and gripper opening before collecting more data.</p>\n<h3>Signal 01 | How contact and force in human demonstrations become training data</h3>\n<p>Spark-0 uses contact maps from tactile gloves to supervise visual representations. FACT trains on forces measured during human manipulation and predicts forces to refine actions. <a href=\"https://arxiv.org/abs/2610.12558\">PanTact</a> records where and when the body makes contact. Nature Will’s <a href=\"https://www.naturewill.com/blog/natura-1?lang=en\">Natura-1</a> starts from large-scale first-person experience and demonstrates how human data can support multi-step dexterous manipulation.</p>\n<p>The studies tackle different tasks with different supervision and evaluation setups, so each result needs its own context. Hand trajectories capture only part of an interaction. Supporting a soft object, regulating pressure and detecting slip also depend on <strong>where and when contact occurs and how much force is applied</strong>.</p>\n<h4 class=\"paperListHeading\">01 Spark-0 | Tactile learning for visual representations and hand control</h4>\n<p><time datetime=\"2026-10-15\">Oct 15, 2026</time> · <a href=\"https://arxiv.org/abs/2610.22342\">arXiv preprint</a></p>\n<p>Images alone give limited information about finger contact and slip. Spark-0 uses glove-derived contact maps to supervise visual representations during pretraining. On robots equipped with tactile sensors, it also uses tactile history to help generate actions. The visual policy can run without tactile inputs.</p>\n<p>The authors assembled HumanTouch, a <strong>1,000-hour</strong> dataset of full-hand tactile demonstrations, and released SparkArena with vision-only simulation and tactile real-robot tracks. In the <a href=\"https://arxiv.org/html/2610.22342#S6.T4\">pretraining ablation</a>, retaining all tactile data increased mean success from <strong>52.5% to 71.7%</strong> on vision-only Ego Humanoid and from <strong>44.0% to 52.0%</strong> on SparkArena-Real, relative to discarding touch in visual pretraining. The real-robot variants all used touch during fine-tuning and execution, so that comparison concerns the effect of adding touch during pretraining.</p>\n<h4 class=\"paperListHeading\">07 FACT | Learning dexterous control from forces in human demonstrations</h4>\n<p><time datetime=\"2026-10-13\">Oct 13, 2026</time> · <a href=\"https://arxiv.org/abs/2610.19155\">arXiv preprint</a></p>\n<p>Human videos are easy to collect, but rarely capture interaction forces. FACT pretrains on EgoForce, a dataset of human demonstrations with tactile and force measurements, mixed with robot demonstrations. At execution time it generates a coarse action from visual predictions and tracks, then predicts future forces while refining that action.</p>\n<p>The authors evaluated <strong>10 real-robot contact tasks</strong>, including tool use and laboratory procedures. Their fine-tuning mixture for each task used <strong>10 robot trajectories and 90 human demonstrations</strong>. On test-tube cap opening, FACT reached 80% success against 20% for T-Rex, a gain of <strong>60 percentage points</strong>. A pretraining ablation also found that force supervision from human data improved downstream robot performance.</p>"
   ],
   "links": [],
   "tags": [
    "Genie Sim 3.0",
    "Genie Sim Benchmark",
    "AgiBot",
    "智元",
    "Isaac Sim",
    "OpenUSD",
    "π0.5",
    "Sim2Real",
    "Real2Sim",
    "Real-to-Sim",
    "真机评测",
    "具身数据",
    "仿真评测",
    "系统辨识",
    "合成数据",
    "VLA",
    "2601.02078",
    "2611.15020",
    "Spark-0",
    "FACT",
    "PanTact",
    "Natura-1",
    "Human demonstrations",
    "人类示范",
    "灵巧操作",
    "Dexterous manipulation"
   ]
  },
  {
   "id": "pico-g1-teleoperation",
   "area": "practice",
   "relatedArticle": "embodied-data",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "from": "2026-12",
   "image": 4,
   "title": [
    "PICO 4 Ultra 与宇树 G1 遥操作数据采集",
    "Teleoperation Data Collection with PICO 4 Ultra and Unitree G1"
   ],
   "desc": [
    "用 xr_teleoperate 连接 PICO、Host 和 G1，配置机器人与相机链路，录制训练所需的示教数据，并判断双 Type-C 线能否承载这条链路。",
    "Connect PICO, the host and G1 with xr_teleoperate, bring up robot and camera streams, record demonstrations, and assess USB-C as a transport option."
   ],
   "sub": [
    "XR 遥操作 · 示教数据采集",
    "XR teleoperation · Demonstration capture"
   ],
   "keywords": [
    [
     "PICO 4 Ultra",
     "PICO 4 Ultra"
    ],
    [
     "宇树 G1",
     "Unitree G1"
    ],
    [
     "XR 遥操作",
     "XR teleoperation"
    ],
    [
     "示教数据",
     "Demonstrations"
    ],
    [
     "时间同步",
     "Time synchronisation"
    ],
    [
     "USB 网络",
     "USB networking"
    ]
   ],
   "tags": [
    "xr_teleoperate",
    "PICO",
    "Unitree",
    "G1",
    "PC2",
    "Host",
    "Vuer",
    "WebXR",
    "WebSocket",
    "WebRTC",
    "DDS",
    "TeleImager",
    "OpenXR",
    "VLA",
    "机器人",
    "局域网",
    "遥操作",
    "示教采集",
    "USB",
    "Type-C",
    "imitation learning",
    "episode"
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "设备角色和两种连接拓扑",
     "Devices and two network layouts"
    ],
    [
     "建立局域网并启动 Host",
     "Connect the LAN and start the host"
    ],
    [
     "在 PICO 浏览器连接 Host",
     "Connect from the PICO browser"
    ],
    [
     "从 XR 位姿到 G1 动作",
     "From XR poses to G1 motion"
    ],
    [
     "录制 episode 并核对时间对齐",
     "Record episodes and check alignment"
    ],
    [
     "双 Type-C 直连要验证什么",
     "What to verify with a direct USB-C cable"
    ],
    [
     "USB 网络方案怎么判断可行",
     "When USB networking can work"
    ],
    [
     "从网页连通到首条合格示教",
     "Bring-up sequence for the first usable demonstration"
    ]
   ],
   "body": [
    [
     "本指南梳理 PICO 4 Ultra、宇树 G1 与 xr_teleoperate 的数据流，目标是采集可用于 VLA 或模仿学习的示教 episode。PICO 追踪操作者动作，Host 把输入映射成机器人目标并采集数据，G1 返回执行状态。现场调试时，可以沿着这三条链路逐段验证。\n\n宇树仓库明确列出 PICO 4 Ultra Enterprise。使用 PICO 4 Ultra 的其他版本时，先用当前浏览器、系统版本和追踪模式验证 WebXR 会话、手柄或手部输入及视频预览。本文中的 IP 地址、端口和录制按键引用官方示例，接线与启动参数以实际设备和仓库版本为准。",
     "This guide traces the flow between a PICO 4 Ultra, Unitree G1 and xr_teleoperate when collecting demonstration episodes for VLA or imitation learning. PICO tracks the operator, the host maps the input to robot targets and records data, and G1 returns its execution state. Bring each path up separately.\n\nUnitree explicitly lists PICO 4 Ultra Enterprise. For another PICO 4 Ultra edition, verify the WebXR session, controller or hand input and video preview on the installed browser and firmware. IP addresses, ports and recording keys below follow official examples. Use the wiring and launch arguments for the actual hardware and checkout."
    ],
    [
     "Host 是处理 XR 输入、机器人通信和数据记录的计算机。常见做法是由外部 Ubuntu 电脑承担这项工作，G1 的开发计算单元 PC2 运行相机图像服务。也可以评估把 Host 放在 PC2 上，前提是其架构、依赖、算力、存储和网络能够同时满足遥操作、相机接入与录制要求。\n\nPICO 与 Host 所在的网络需要互通。初次搭建可让头显通过 Wi-Fi 连接路由器，让 Host 用网线接到路由器，再由 Host 接入 G1 控制网络。相机可接到 Host 或 PC2，图像按驱动和配置传给录制端。依赖、资产和证书准备就绪后，本地数据链路可以在局域网内工作。",
     "The host processes XR input, communicates with the robot and records data. A typical setup uses an external Ubuntu workstation for those duties and runs the camera service on G1’s PC2 development computer. Running the host on PC2 is another configuration to evaluate if its architecture, dependencies, compute, storage and networking can support teleoperation, camera input and recording together.\n\nThe headset and host need a network path between them. For initial setup, connect PICO by Wi-Fi and the host to the router by Ethernet, then connect the host to G1’s control network. Plug the camera into the host or PC2 and route its frames to the recorder using the chosen driver and configuration. The local data path can operate over the LAN once dependencies, assets and certificates are in place."
    ],
    [
     "先把 PICO 和 Host 接入同一路由器。外部 Host 可用另一块网卡接 G1 控制网络，也可按实际布线使用可达的机器人接口。运行下面的命令，找出 PICO 能访问的 Host 局域网地址，并确认机器人通信使用的网卡。下面以 192.168.123.2 作为 Host 地址示例。\n\nHost 启动 xr_teleoperate 后，负责 Vuer 网页与 WebSocket 会话、动作重定向、机械臂逆运动学、G1 状态读写和可选录制。按安装版本的 README 选择机器人配置、手部或夹爪设备、输入模式和机器人网卡。真机图像服务需要按相机配置单独启动。相机接 PC2 时，图像服务地址填 PC2 的地址，网页和 XR 会话仍使用 Host 的地址。相机服务端和客户端要采用当前版本相互兼容的 TeleImager 配置。",
     "Connect PICO and the host to the router. An external workstation may use a second network interface for the robot network, or follow the reachable robot interface in the actual layout. Run the command below to identify the host address reachable from PICO and the interface used for robot communication. The examples use 192.168.123.2 for the host.\n\nxr_teleoperate runs the Vuer page and WebSocket session, motion retargeting, arm inverse kinematics, G1 state and command handling, and optional recording. Use the checkout’s README to select the robot, hand or gripper, input mode and robot network interface. Start the physical camera server separately according to its hardware configuration. With cameras on PC2, use the PC2 address for the image server and the host address for the XR page and session. Match the TeleImager server and client versions supported by the checkout."
    ],
    [
     "在 PICO Browser 打开 Host 提供的 HTTPS 页面。下面是宇树 README 的示例，192.168.123.2 表示运行遥操作服务的 Host，8012 以程序配置和实际输出为准。若使用本地证书，按官方说明核对证书和服务端身份，并在头显上建立信任。如相机预览经 WebRTC 传输，按图像服务器文档核验其地址和证书。\n\n网页进入 XR 会话后，检查 Host 是否持续收到位姿，再观察画面预览。可用输入依浏览器、设备和追踪模式而异，通常包括头部位姿、左右手或手柄位姿、手部模式下的手指关键点，以及手柄模式下的按键或扳机状态。",
     "Open the host’s HTTPS page in PICO Browser. The example below comes from Unitree’s README. 192.168.123.2 is the host running the teleoperation service. Check the configured port and startup log before using 8012. For a local certificate, verify the certificate and server identity, then establish trust on the headset according to the official instructions. If preview video uses WebRTC, check the image server address and certificate too.\n\nAfter entering an XR session, verify that tracking updates keep arriving at the host and that the preview works. Available inputs depend on the browser, device and tracking mode. These can include head poses, left and right hand or controller poses, finger landmarks in hand mode and buttons or triggers in controller mode."
    ],
    [
     "头显提供操作者的运动观测。Host 将输入转换到机器人使用的坐标系，经过动作重定向、IK 和配置的关节限幅，再通过 Unitree SDK／DDS 向 G1 发送目标。机器人的关节位置、速度和手部状态沿机器人通信链路返回 Host，VR 预览图像由相机服务提供。\n\n首次验证时，先检查左右手和各轴方向、参考零位、动作尺度及 IK 输出连续性。根据实际配置确认异常跟踪或断连时的暂停或停止行为，再在安全状态下做低速、限幅测试。",
     "The headset provides observations of the operator’s motion. The host transforms them into the robot coordinate frame, applies retargeting, IK and configured joint limits, and sends targets through Unitree SDK/DDS. Joint positions, velocities and hand state return via the robot link. The camera service supplies the VR preview.\n\nCheck handedness, axis directions, the reference pose, motion scaling and IK continuity before running a motion test. Verify the configured pause or stop behaviour for invalid tracking and lost connections, then test bounded motions at low speed in a controlled setup."
    ],
    [
     "在所用版本中启用录制模式。官方 README 的示例是用 --record 启动，进入遥操作后按 s 开始记录，再按 s 停止并保存该 episode。开始遥操作的按键与输入方式仍以当前版本说明为准。实际导出的文件结构和字段由录制实现决定。下方列出的是用于训练的建议记录结构，可以按任务补齐缺失字段。\n\n图像、机器人状态和实际发送的 action 要能映射到同一时间基准。优先记录传感器采集时刻、Host 收包时刻和动作发出时刻。保留各路时间戳和必要的时钟偏差估计，按时间配对并明确动作相对观测的偏移。用视频回放与日志核对动作方向、丢帧、延迟和时间戳跳变，同时区分已发送目标和实测关节状态。",
     "Enable recording in the checkout you use. Unitree’s example starts the program with --record, then uses s during teleoperation to start capture and s again to stop and save the episode. Follow the checkout’s input instructions for starting teleoperation. The recorder determines the export format and fields. The outline below is a suggested training schema that can be extended with missing fields.\n\nAlign images, robot state and the action actually sent on a common time basis. Keep capture, host receipt and command transmission timestamps where available. Preserve per-stream timestamps and clock offset estimates, match samples by time and document the action-to-observation offset. Replay video alongside logs to check action direction, missing frames, delay and timestamp jumps. Keep commanded targets separate from measured joint state."
    ],
    [
     "PICO 随附的双 Type-C 线只是物理连接的一部分。同一种插头可承载充电、USB 数据、DisplayPort 或通过特定软件建立的 ADB 与 USB 网络等功能，具体取决于两端设备、端口和线缆。USB 数据通信还要核对 G1 端能否充当 USB Host、PICO 能否枚举成所需 USB Device、线缆是否支持目标数据速率，以及 G1 的驱动与权限。\n\nxr_teleoperate 的 XR 输入走浏览器 WebXR 与 WebSocket。普通 MTP 文件传输或 ADB 连接只提供各自的通信能力。要通过原生 USB 传递实时头、手、手指和按键数据，需要有应用读取跟踪流，再用明确的传输协议交给 Host。Host 端还要适配数据结构、坐标系和时间戳，并处理重连、带宽、延迟及断连停止策略。可评估用 PICO 原生应用通过 OpenXR 取数，并按系统接口能力选择 USB 传输、ADB 转发或 IP 传输。\n\n设备清单中的短双 Type-C USB 3.0 线也可能用来接头部双目相机等外设。核对线缆来源、标识和设备文档。直接连接头显与机器人前，还要确认端口的供电方向与能力，排查只能充电、无法枚举、意外供电和长时间采集时头显电量下降等情况，并预留操作者的安全活动范围，避免线缆牵拉。",
     "A USB-C cable supplied with the headset is only one element of the connection. The same connector may carry charging, USB data, DisplayPort or software-dependent modes such as ADB and USB networking. Check the devices, ports and cable. USB data also requires a suitable host role on G1, device enumeration on PICO, a cable that supports the required data rate, and the correct drivers and permissions on G1.\n\nxr_teleoperate receives XR input through browser WebXR and WebSocket. MTP and ADB provide their own communication functions. To stream head, hand, finger and button data over native USB, an application must read the tracking stream and deliver it to the host with a defined protocol. The host must adapt the format, coordinates and timestamps and handle reconnection, throughput, latency and stopping on link loss. One option to evaluate is a native PICO app reading OpenXR data and using USB transport, ADB forwarding or IP transport, depending on device support.\n\nA short USB-C to USB-C USB 3.0 cable in a device inventory could connect a peripheral such as the stereo head camera. Check its labelling, origin and equipment documentation. Before direct attachment, verify connector power capabilities and direction. Check charging-only operation, failed enumeration, unexpected power roles and battery drain during long runs. Allow enough room for the operator to move safely without pulling on the cable."
    ],
    [
     "如果头显和 Host 能通过 USB tethering 或 USB Ethernet 建立可用的 IP 网络，WebXR 页面和 WSS 可以继续使用这条链路。先确认当前 PICO 系统支持该模式，G1 或外部 Host 能识别网络接口并获得可达地址，然后验证浏览器能加载 HTTPS 页面并建立 WebSocket。给相机预览和录制留出带宽，再与原有 Wi-Fi 方案对比。",
     "If the headset and host can establish a usable IP link through USB tethering or USB Ethernet, the WebXR page and WSS session can use that link. Verify that the installed PICO system supports the mode, that G1 or the external host recognises the network interface and has a reachable address, and that the browser can load HTTPS and establish WebSocket. Leave bandwidth for preview and recording, then compare against the Wi-Fi baseline."
    ],
    [
     "首次搭建优先使用 PICO 经 Wi-Fi 接路由器、Host 经网线接路由器的原生网络方案。按下表逐项确认，尤其要单独验证 XR 上行、视频预览和机器人通信。\n\n在相同任务和视频设置下，用时间戳和日志对比请求到达间隔、延迟、抖动、掉线率及丢帧。若 Wi-Fi 稳定性或延迟达不到采集要求，再评估 USB 网络或专用有线方案。",
     "For the first setup, connect PICO to the router over Wi-Fi and the host to it over Ethernet. Follow the checks below, with separate tests for XR input, video preview and the robot link.\n\nUnder the same task and video settings, use timestamps and logs to compare message intervals, latency, jitter, disconnects and dropped frames. Evaluate USB networking or a dedicated wired setup if the Wi-Fi baseline misses the capture requirements."
    ]
   ],
   "metrics": [],
   "tables": {
    "0": {
     "title": [
      "设备与软件分工",
      "Device and software roles"
     ],
     "headers": [
      [
       "设备或软件",
       "Device or software"
      ],
      [
       "负责什么",
       "Responsibility"
      ]
     ],
     "rows": [
      [
       [
        "PICO 4 Ultra",
        "PICO 4 Ultra"
       ],
       [
        "采集头部、手部或手柄位姿与可用按键。",
        "Tracks head, hands or controllers and available button states."
       ]
      ],
      [
       [
        "Host 主机",
        "Host computer"
       ],
       [
        "运行 xr_teleoperate、Vuer、重定向、IK、机器人通信及录制。",
        "Runs xr_teleoperate, Vuer, retargeting, IK, robot communication and recording."
       ]
      ],
      [
       [
        "宇树 G1",
        "Unitree G1"
       ],
       [
        "执行 Host 发送的动作目标，并返回关节状态等观测。",
        "Executes targets sent by the host and returns observations such as joint states."
       ]
      ],
      [
       [
        "Wi-Fi 路由器",
        "Wi-Fi router"
       ],
       [
        "为头显与 Host 提供局域网连通性。",
        "Provides local connectivity between the headset and host."
       ]
      ],
      [
       [
        "相机与图像服务",
        "Cameras and image server"
       ],
       [
        "采集头部或其他机器人视角图像，将帧发给预览端和录制端。",
        "Capture head or other robot-view images and deliver frames to preview and recording clients."
       ]
      ]
     ]
    }
   },
   "code": {
    "1": [
     "方案 A · PC2 运行 Host\n PICO 4 Ultra\n     │ Wi-Fi · WebXR / WSS\n     ▼\n Wi-Fi 6 路由器\n     │ 网线\n     ▼\n G1 PC2 / Host\n     ├── xr_teleoperate / Vuer\n     ├── 动作重定向 / IK\n     ├── Unitree SDK / DDS\n     ├── 相机接入 / TeleImager\n     └── Data Recorder\n     │ G1 内部控制网络\n     ▼\n G1 控制系统\n\n 方案 B · 外部 Ubuntu 运行 Host\n PICO ── Wi-Fi ──→ 路由器 ── 网线或 Wi-Fi ──→ Ubuntu Host\n                                                │\n               PC2 图像服务 ── 相机帧 ───────────┤\n                                                │ 机器人网络\n                                                ▼\n                                                G1",
     "Option A · Host on PC2\n PICO 4 Ultra\n     │ Wi-Fi · WebXR / WSS\n     ▼\n Wi-Fi 6 router\n     │ Ethernet\n     ▼\n G1 PC2 / host\n     ├── xr_teleoperate / Vuer\n     ├── Retargeting / IK\n     ├── Unitree SDK / DDS\n     ├── Camera input / TeleImager\n     └── Data Recorder\n     │ Internal robot network\n     ▼\n G1 controller\n\n Option B · Host on external Ubuntu workstation\n PICO ── Wi-Fi ──→ Router ── Ethernet or Wi-Fi ──→ Ubuntu host\n                                                     │\n               PC2 image server ── camera frames ────┤\n                                                     │ Robot network\n                                                     ▼\n                                                     G1"
    ],
    "2": [
     "ip addr",
     "ip addr"
    ],
    "3": [
     "https://192.168.123.2:8012/?ws=wss://192.168.123.2:8012",
     "https://192.168.123.2:8012/?ws=wss://192.168.123.2:8012"
    ],
    "4": [
     "操作者动作\n     ↓\n PICO 获取 XR 位姿\n     ↓ WebXR / WSS\n Host 接收跟踪数据\n     ↓ 坐标变换 · 重定向 · IK\n Host 生成关节目标并限幅\n     ↓ Unitree SDK / DDS\n G1 执行动作，并返回状态",
     "Operator motion\n     ↓\n PICO tracks XR poses\n     ↓ WebXR / WSS\n Host receives tracking\n     ↓ Coordinate transform · retargeting · IK\n Host generates and bounds joint targets\n     ↓ Unitree SDK / DDS\n G1 executes the motion and returns state"
    ],
    "5": [
     "timestamp / 时间戳\n ├── observation / 观测\n │   ├── camera image / 相机图像\n │   ├── joint position / 关节位置\n │   ├── joint velocity / 关节速度\n │   └── gripper or hand state / 夹爪或手部状态\n ├── action / 动作\n │   ├── target joint position / 实际发送的关节目标\n │   ├── end-effector target pose / 末端目标位姿\n │   └── hand or gripper command / 手部或夹爪指令\n └── optional XR data / 可选 XR 数据\n     ├── head pose / 头部位姿\n     ├── left hand or controller pose / 左手或手柄位姿\n     └── right hand or controller pose / 右手或手柄位姿",
     "timestamp\n ├── observation\n │   ├── camera image\n │   ├── joint position\n │   ├── joint velocity\n │   └── gripper or hand state\n ├── action\n │   ├── target joint position actually sent\n │   ├── end-effector target pose\n │   └── hand or gripper command\n └── optional XR data\n     ├── head pose\n     ├── left hand or controller pose\n     └── right hand or controller pose"
    ],
    "7": [
     "PICO Browser → WebXR / WSS → TCP/IP over USB → Host 上的 Vuer / xr_teleoperate",
     "PICO Browser → WebXR / WSS → TCP/IP over USB → Vuer / xr_teleoperate on the host"
    ]
   },
   "copyLabels": {
    "1": [
     "复制连接拓扑",
     "Copy network layouts"
    ],
    "2": [
     "复制查询命令",
     "Copy network command"
    ],
    "3": [
     "复制示例地址",
     "Copy example address"
    ],
    "4": [
     "复制控制链路",
     "Copy control flow"
    ],
    "5": [
     "复制数据结构",
     "Copy data schema"
    ],
    "7": [
     "复制 USB 网络链路",
     "Copy USB network flow"
    ]
   },
   "examples": {
    "8": [
     [
      [
       "1 · 网页连通",
       "1 · Page access"
      ],
      [
       "从 PICO 打开 Host 页，核对地址和端口。",
       "Load the host page from PICO and verify the address and port."
      ]
     ],
     [
      [
       "2 · 跟踪与图像",
       "2 · Tracking and video"
      ],
      [
       "检查 Host 持续收到 XR 数据，视角预览无异常。",
       "Confirm continuous XR input at the host and check video preview."
      ]
     ],
     [
      [
       "3 · 坐标映射与 IK",
       "3 · Coordinate mapping and IK"
      ],
      [
       "让真机保持安全状态，验证目标方向、尺度和限位。",
       "Keep the robot in a controlled state while checking target direction, scaling and limits."
      ]
     ],
     [
      [
       "4 · 低速真机验证",
       "4 · Bounded robot test"
      ],
      [
       "做低速、限幅动作，核对停机和失联后的行为。",
       "Run bounded, low-speed motions and verify stop and link-loss behaviour."
      ]
     ],
     [
      [
       "5 · 录制与回放",
       "5 · Record and replay"
      ],
      [
       "录一条 episode，核对图像、状态、已发动作和时间戳。",
       "Record an episode and align images, state, sent actions and timestamps in replay."
      ]
     ]
    ]
   },
   "links": [
    [
     "宇树 xr_teleoperate 官方仓库",
     "Unitree xr_teleoperate repository",
     "https://github.com/unitreerobotics/xr_teleoperate"
    ],
    [
     "宇树 TeleImager 相机服务",
     "Unitree TeleImager camera service",
     "https://github.com/unitreerobotics/teleimager"
    ],
    [
     "PICO 4 Ultra 官方产品页",
     "Official PICO 4 Ultra product page",
     "https://www.picoxr.com/global/products/pico4-ultra"
    ]
   ],
   "figureAt": 1
  },
  {
   "id": "embodied-ai-roadmap",
   "area": "vla-wam",
   "relatedArticle": "embodied-data",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 4,
   "from": "2026-12",
   "title": [
    "具身智能学习路线｜ACT、VLA、WAM 与机器人评测",
    "An Embodied AI Roadmap for ACT, VLA, WAM and Robot Evaluation"
   ],
   "desc": [
    "从仿真、遥操作和 ACT 基线入门，梳理 VLA/WAM 模型、显存参考、强化学习后训练、机器人评测和研究资料。",
    "From simulation, teleoperation and ACT to VLA and WAM checkpoints, memory estimates, RL post-training, evaluation and research resources."
   ],
   "sub": [
    "学习路线 · 模型与评测",
    "Learning roadmap · Models and evaluation"
   ],
   "keywords": [
    [
     "模仿学习",
     "Imitation learning"
    ],
    [
     "机器人评测",
     "Robot evaluation"
    ],
    [
     "世界动作模型",
     "World-action models"
    ],
    [
     "强化学习后训练",
     "RL post-training"
    ]
   ],
   "tags": [
    "Benchmark",
    "VLA",
    "WAM",
    "ACT",
    "Diffusion Policy",
    "MuJoCo",
    "RoboTwin 2.0",
    "LIBERO",
    "UMI",
    "Ego",
    "RoboCasa365",
    "VLABench",
    "Veo",
    "Ctrl World",
    "RoboLab",
    "BEHAVIOR Challenge",
    "FastWAM",
    "RECAP",
    "GPU",
    "机械臂操作",
    "足式 / 移动操作",
    "自己做硬件",
    "用成品臂（Franka、UR 等）",
    "Octo",
    "RT-1 / RT-1-X",
    "SmolVLA",
    "TinyVLA",
    "RDT-1B",
    "GR00T N1",
    "π0",
    "π0-FAST",
    "π0.5",
    "GraspVLA",
    "GO-1",
    "Galaxea G0",
    "G0.5",
    "WALL-OSS-0.5",
    "OpenVLA",
    "OpenVLA-OFT",
    "CogACT",
    "RT-2 / RT-2-X",
    "Helix",
    "Gemini Robotics",
    "π0.6",
    "Hi Robot",
    "ERA-42",
    "GR-3",
    "ACT（Transformer Policy）",
    "DP3（3D Diffusion Policy）",
    "π0 / π0.5 / π0-FAST",
    "GR00T N1.7",
    "RDT2",
    "WALL-OSS",
    "X-VLA",
    "Blog",
    "Survey",
    "Autoregressive",
    "Diffusion / Flow",
    "3D Vision",
    "VLA-related",
    "场景扩展",
    "架构形态",
    "通信方式",
    "数据来源",
    "关注重点",
    "Figure：Helix",
    "智元：GO-1",
    "Physical Intelligence（openpi）",
    "NVIDIA：GR00T N1",
    "Psi-R1（灵初智能）",
    "Gemini Robotics on-device",
    "Gemini Robotics（系列入口）",
    "VQ-VLA",
    "WorldVLA",
    "BridgeVLA",
    "TrackVLA",
    "OneTwoVLA",
    "UniVLA",
    "MoManipVLA",
    "TLA",
    "PointVLA",
    "SafeVLA",
    "HybridVLA",
    "DexVLA",
    "DexGraspVLA",
    "UP-VLA",
    "UniAct",
    "CoT-VLA",
    "VLA （Vision-Language-Action）",
    "VA （Vision-Action）",
    "WAM （World-Action Model）",
    "记忆增强 （Memory-Augmented）",
    "VLAct",
    "Gemini Robotics 2",
    "InternVLA-A1.5",
    "Hy-Embodied-0.5-VLA",
    "π0.7",
    "Xiaomi-Robotics-0",
    "LingBot-VLA",
    "UnifoLM-VLA-0",
    "InternVLA-A1",
    "π*0.6（RECAP）",
    "GR00T N1.7 / N2",
    "Isaac Sim",
    "Genie Studio",
    "Genie Sim",
    "Genie Sim Benchmark",
    "OpenUSD",
    "智元",
    "合成数据",
    "synthetic data",
    "Isaac Lab"
   ],
   "body": [
    [
     "从仿真、遥操作和 ACT 基线入门，梳理 VLA/WAM 模型、显存参考、强化学习后训练、机器人评测和研究资料。",
     "From simulation, teleoperation and ACT to VLA and WAM checkpoints, memory estimates, RL post-training, evaluation and research resources."
    ]
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ]
   ],
   "richBody": [
    "<p>本文整理了随附的工程学习笔记，以及陈天行《具身智能技术指南》的<a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md\" rel=\"noopener noreferrer\" target=\"_blank\">算法篇</a>和<a href=\"https://github.com/TianxingChen/Embodied-AI-Guide\" rel=\"noopener noreferrer\" target=\"_blank\">资料索引</a>。改编部分附<a href=\"articles/embodied-ai-roadmap/embodied-ai-guide-license.txt\">原版权声明和非商业使用许可</a>。</p>\n<h3>学习优先级与基准清单</h3>\n<p><strong>ACT</strong></p>\n<ul>\n<li><strong>WAM</strong></li>\n<li><strong>VLA</strong></li>\n<li><strong>Benchmark</strong>\n<ul>\n<li>LIBERO</li>\n<li>LIBERO-Plus / PRO</li>\n<li>RoboTwin 2.0</li>\n<li>VLABench</li>\n<li>RoboCasa365</li>\n<li>Behavior Challenge</li>\n<li>RoboLab</li>\n<li>Veo 评估器</li>\n<li>Ctrl World</li>\n</ul>\n</li>\n<li><strong>指南</strong>\n<ul>\n<li>具身智能技术指南 Embodied-AI-Guide: <a href=\"https://github.com/TianxingChen/Embodied-AI-Guide\" rel=\"noopener noreferrer\" target=\"_blank\">https://github.com/TianxingChen/Embodied-AI-Guide</a></li>\n</ul>\n</li>\n<li><strong>数据</strong>\n<ul>\n<li>遥操作</li>\n<li>仿真与合成数据 · MuJoCo、Isaac Sim、Genie Sim</li>\n<li>UMI</li>\n<li>Ego</li>\n</ul>\n</li>\n</ul>\n<p>评测时要区分物理仿真器、环境接口、任务基准和模型评估器。MuJoCo 是物理引擎，Gymnasium 是环境接口。记录任务版本、检查点、回合数、复位条件，并注明是否通过真机验证成功。</p>\n<h3>仿真平台怎么选？从同一个抓取任务开始</h3>\n<p>先让夹爪把纸杯从桌面放进桶里。根据你要验证的问题选择工具，第一轮只需要搭起能复现失败的最小场景。</p>\n<ul>\n<li><strong><a href=\"https://developer.nvidia.com/isaac/sim/\" target=\"_blank\" rel=\"noopener noreferrer\">Isaac Sim</a></strong> 用来搭建机器人、桌面和相机，模拟夹爪接触，输出图像与物体真值。先用固定轨迹检查抓取点和接触时刻。</li>\n<li><strong><a href=\"https://arxiv.org/abs/2511.04831\" target=\"_blank\" rel=\"noopener noreferrer\">Isaac Lab</a></strong> 用来定义观测、动作、奖励和复位。需要训练策略时，可以在并行环境里改变杯子的位置，观察策略能否适应。</li>\n<li><strong><a href=\"https://arxiv.org/html/2601.02078v1#S3.F2\" target=\"_blank\" rel=\"noopener noreferrer\">Genie Sim</a></strong> 用来扩展场景和回放评测。论文图 2 展示了如何把任务描述和资产组合成可在 Isaac Sim 中运行的场景。</li>\n<li><strong><a href=\"https://www.agibot.com/news/newsroom/post-130\" target=\"_blank\" rel=\"noopener noreferrer\">Genie Studio</a></strong> 是智元的具身智能开发平台。团队可以用它管理采集、训练、评测和部署版本，追溯某次掉杯用的是哪批数据和哪个模型。</li>\n</ul>\n<p>继续练习可以参考<a href=\"https://chengshu228.github.io/articles/embodied-data/\" target=\"_blank\" rel=\"noopener noreferrer\">纸杯滑落的对照实验</a>和<a href=\"https://chengshu228.github.io/articles/robot-rl-simulators/\" target=\"_blank\" rel=\"noopener noreferrer\">机器人仿真平台综述</a>。</p>\n<p>你已有大模型基础，缺口不在 Transformer，而在「数据怎么进机器人、动作怎么接到关节」。按这个缺口排优先级。</p>\n<p><strong>先做这四块，否则模型落不了地</strong></p>\n<ol>\n<li>\n<p><strong>仿真</strong>（MuJoCo / Isaac Sim / Gymnasium）<br/>\n先在仿真中跑通训练或评测，并观察闭环失败。涉及接触与传感器误差的任务还需要实机验证。</p>\n</li>\n<li>\n<p><strong>数据工程 + 模仿学习</strong>（遥操作 → ACT / Diffusion Policy）<br/>\n2026 年操作技能的主路径就是这条：人采数据，策略克隆。左侧那章「模仿学习」比把 MDP 刷到第 11 章更值钱。前提是数据要覆盖你要的接触和姿态；分布外、力控重的任务，光克隆会碎。</p>\n</li>\n<li>\n<p><strong>VLA</strong>（OpenVLA、π 系列、RT-2 作背景）<br/>\n你的大模型基础直接用在这里：视觉编码 + 语言条件 + 动作头。要看清动作 token 的维度、频率，以及它下面还坐着关节伺服，VLA 不直接出力。</p>\n</li>\n<li>\n<p><strong>ROS 2 + FK/IK + PID/阻抗</strong><br/>\n够用即可：URDF、tf、正逆解把末端目标变成关节目标；PID/阻抗负责接触时不撞、不飘。策略输出的是目标，稳住接触的是控制器。</p>\n</li>\n</ol>\n<p><strong>原理停在能调通连续控制</strong></p>\n<ul>\n<li><strong>PPO、SAC</strong>：连续动作、为什么崩、reward 和探索怎么设。MDP 只建立「状态–动作–回报」直觉。</li>\n<li><strong>DQN、动态规划、蒙特卡洛、TD、DDPG/TD3</strong>：知道谱系位置即可。具身主战场是连续控制，不是 Atari。</li>\n</ul>\n<p><strong>按机器人再补，不要平均用力</strong></p>\n<div aria-label=\"可横向滚动的对照表\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">你做的事</th>\n<th scope=\"col\">往前排</th>\n<th scope=\"col\">可以后放</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">机械臂操作</th>\n<td>模仿学习、触觉、MoveIt 当基线对照</td>\n<td>SLAM、World Model</td>\n</tr>\n<tr>\n<th scope=\"row\">足式 / 移动操作</th>\n<td>运动规划、SLAM、本体感觉</td>\n<td>纯 VLA 刷榜</td>\n</tr>\n<tr>\n<th scope=\"row\">自己做硬件</th>\n<td>CAN、电机、减速器、末端</td>\n<td>—</td>\n</tr>\n<tr>\n<th scope=\"row\">用成品臂（Franka、UR 等）</th>\n<td>驱动接口和延迟</td>\n<td>机械结构、MCU</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>World Model、从零学视觉</strong>可以后置。视觉你补「VLA 用的编码器（SigLIP / DINOv2）怎么接动作头」就够。World Model 是研究热点，不是第一条能复现的技能。</p>\n<p>一句话：仿真里跑通一条臂 → 采一小段遥操作 → 训一个 ACT 或 Diffusion Policy → 用阻抗控制器接到真机或高保真仿真。PPO/SAC 和 VLA 在这条链路稳了之后再加。</p>\n<h3>1. VLA</h3>\n<p>名单里的模型都在真机上跑过。差别是权重是否公开，以及一张本地 GPU 能不能自己推。</p>\n<h3>1.1 能本地推理（权重公开）</h3>\n<p>显存按 bf16 推理的下限估，激活和多相机还会再占一截。</p>\n<p>表格保留原笔记中的参考数据。权重估算、检查点大小、模型推理延迟、动作块频率和伺服频率各有口径。部署前请对照具体检查点、许可、运行设备、精度和相机配置。</p>\n<details class=\"referenceTableDetails\"><summary>展开表格（17 项）</summary><div aria-label=\"可横向滚动的对照表\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">模型</th>\n<th scope=\"col\">参数量</th>\n<th scope=\"col\">真机平台</th>\n<th scope=\"col\">本地推理</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\"><strong>Octo</strong></th>\n<td><strong>27M / 93M</strong></td>\n<td>WidowX 等桌面臂</td>\n<td>能。最轻的通用策略之一</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>RT-1 / RT-1-X</strong></th>\n<td><strong>35M</strong></td>\n<td>Google 移动底盘、Bridge 等</td>\n<td>能。权重公开，笔记本 GPU 就够</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>SmolVLA</strong></th>\n<td><strong>0.45B</strong></td>\n<td>SO-100 / SO-101</td>\n<td>能。论文写明可上消费级 GPU，甚至 CPU；社区臂上有真机结果</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>TinyVLA</strong></th>\n<td><strong>约 70M–1.4B</strong></td>\n<td>论文中的真机操作</td>\n<td>能。按所选骨干，8–16 GB 量级</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>RDT-1B</strong></th>\n<td><strong>1.2B</strong></td>\n<td>ALOHA 双臂，机载 RTX 4090</td>\n<td>能。5 步扩散时，动作块约 6 Hz</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>GR00T N1</strong></th>\n<td><strong>2.2B</strong>（N1.5 约 2B）</td>\n<td>1X、傅利叶等合作人形</td>\n<td>能。官方在 L40 上约 64 ms / 次（16 个动作）</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>π0</strong></th>\n<td><strong>3.3B</strong>（PaliGemma 3B + 动作专家 300M）</td>\n<td>PI 自有臂、ALOHA、DROID Franka</td>\n<td>能。openpi：推理 &gt;8 GB，示例卡 RTX 4090；动作块最高约 50 Hz</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>π0-FAST</strong></th>\n<td>同 <strong>约 3.3B</strong></td>\n<td>同上，含 DROID 零样本检查点</td>\n<td>能。自回归，比 π0 慢大约 4–5 倍</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>π0.5</strong></th>\n<td><strong>约 3.3–3.6B</strong></td>\n<td>真实厨房、卧室，移动底盘 + 固定臂</td>\n<td>能。权重在 openpi，显存要求和 π0 同一档</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>GraspVLA</strong></th>\n<td>LLM 为 <strong>InternLM2 1.8B</strong>，另加 DINOv2、SigLIP 和 flow 动作专家。总参数论文没给单值，检查点约 <strong>12.6 GB</strong></td>\n<td>真机抓取</td>\n<td>能。权重已放</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>GO-1</strong></th>\n<td><strong>2.82B</strong></td>\n<td>智元精灵 G1；官方还报了松灵、方舟、Franka</td>\n<td>能。权重和代码公开（CC BY-NC-SA，非商用）</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>Galaxea G0</strong></th>\n<td><strong>G0Plus 3B</strong>；<strong>G0Tiny 250M</strong>（给 Orin）</td>\n<td>星海图 R1</td>\n<td>能。250M 版就是为端侧准备的</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>G0.5</strong></th>\n<td>从 <strong>Qwen3.5-2B</strong> 初始化，约 2B 级</td>\n<td>R1 Lite / R1 Pro、DROID、SO-101</td>\n<td>能。官方推理 &gt;8 GB，推荐 4090</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>WALL-OSS-0.5</strong></th>\n<td><strong>4B</strong>（Qwen2.5-VL 3B + 动作分支）</td>\n<td>宣称预训练后可直接上真机，20 余种本体配置</td>\n<td>能。代码和权重在 Hugging Face</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>OpenVLA</strong></th>\n<td><strong>7B</strong></td>\n<td>Franka 等，多本体微调</td>\n<td>能，但重。bf16 约 <strong>15 GB</strong>，RTX 4090 上约 <strong>6 Hz</strong></td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>OpenVLA-OFT</strong></th>\n<td>仍是 <strong>7B</strong></td>\n<td>双臂真机</td>\n<td>能。并行解码，频率明显高于原版，显存仍是 7B 这一档</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>CogACT</strong></th>\n<td><strong>7B VLM + 最多约 300M DiT</strong></td>\n<td>论文真机操作</td>\n<td>能。显存接近 OpenVLA</td>\n</tr>\n</tbody>\n</table></div></details>\n<h3>1.2 只在厂商机器上跑过，公众不能本地推</h3>\n<div aria-label=\"可横向滚动的对照表\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">模型</th>\n<th scope=\"col\">参数量</th>\n<th scope=\"col\">真机</th>\n<th scope=\"col\">原因</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\"><strong>RT-2 / RT-2-X</strong></th>\n<td><strong>5B 和 55B</strong></td>\n<td>Google 机器人</td>\n<td>权重不公开。55B 也远超单卡</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>Helix</strong></th>\n<td><strong>7B + 80M</strong></td>\n<td>Figure 人形，两块机载 GPU（系统 2 约 7–9 Hz，系统 1 为 200 Hz）</td>\n<td>闭源</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>Gemini Robotics</strong></th>\n<td>未公布（Gemini 2.0 量级）</td>\n<td>DeepMind 真机，含双臂和人形</td>\n<td>大骨干在云端，本体侧只跑动作解码</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>π0.6</strong></th>\n<td>未单列（结构沿 π0，约 3B 级）</td>\n<td>PI 真机强化学习</td>\n<td>权重没进 openpi</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>Hi Robot</strong></th>\n<td>未作为独立检查点公布</td>\n<td>PI 真机长程任务</td>\n<td>没有单独可下载的模型</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>ERA-42</strong></th>\n<td><strong>7B + 40M</strong></td>\n<td>星动纪元灵巧手</td>\n<td>闭源</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>GR-3</strong></th>\n<td><strong>约 4B</strong></td>\n<td>字节 ByteMini 双臂移动机器人</td>\n<td>技术报告有真机，代码和权重未公开</td>\n</tr>\n</tbody>\n</table></div>\n<p>本地若只有一张 24 GB 卡（4090 这一档），能直接开箱的是 <strong>π0 / π0.5、RDT-1B、GR00T N1、GO-1、SmolVLA</strong>。8–12 GB 更现实的是 <strong>SmolVLA、Octo、G0Tiny</strong>。OpenVLA 和 CogACT 能塞进 24 GB，但原版 OpenVLA 大约只有 6 Hz，闭环会偏慢。</p>\n<h3>世界动作模型（WAM）</h3>\n<p>WAM 在学习或生成动作时利用未来观测。部分方法联合预测视频和动作。FastWAM 研究训练时利用未来预测、部署时跳过显式预测是否仍能有效执行动作。比较时应固定任务、硬件和控制时序，再对照联合预测与仅输出动作的表现。<a href=\"https://github.com/AMD-AGI/faster-action-models/blob/main/FastWAM/README.md\" rel=\"noopener noreferrer\" target=\"_blank\">FastWAM 官方实现</a>。</p>\n<h3>3. VLA</h3>\n<p>为了尽快「跑通一个具身学习 pipeline」，工程上经常直接从成熟基线开始改：</p>\n<div aria-label=\"可横向滚动的对照表\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">轻量基线（新人起点）</th>\n<th scope=\"col\">链接</th>\n<th scope=\"col\">说明</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">ACT（Transformer Policy）</th>\n<td><a href=\"https://github.com/tonyzhaozh/act\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a>｜<a href=\"https://tonyzhaozh.github.io/aloha/\" rel=\"noopener noreferrer\" target=\"_blank\">主页</a></td>\n<td>经典模仿学习基线，结构最简单，<strong>建议作为第一个复现对象</strong></td>\n</tr>\n<tr>\n<th scope=\"row\">Diffusion Policy</th>\n<td><a href=\"https://github.com/real-stanford/diffusion_policy\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>扩散式动作生成，能表达多模态动作分布，实践中效果稳健</td>\n</tr>\n<tr>\n<th scope=\"row\">DP3（3D Diffusion Policy）</th>\n<td><a href=\"https://github.com/YanjieZe/3D-Diffusion-Policy\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>引入 3D 点云表征，适配更复杂几何</td>\n</tr>\n</tbody>\n</table></div>\n<p>到 2026 年，论文里的对照组已经不只是上面三个——<strong>开源的通用基座权重多到可以直接当基线用</strong>，微调一个现成基座往往比从零训练一个小模型效果更好：</p>\n<div aria-label=\"可横向滚动的对照表\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">开源基座</th>\n<th scope=\"col\">链接</th>\n<th scope=\"col\">说明</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">π0 / π0.5 / π0-FAST</th>\n<td><a href=\"https://github.com/Physical-Intelligence/openpi\" rel=\"noopener noreferrer\" target=\"_blank\">openpi</a></td>\n<td>π0 和 π0.5 使用 flow matching，π0-FAST 使用自回归动作 token。代码和检查点许可请分别查看。</td>\n</tr>\n<tr>\n<th scope=\"row\">GR00T N1.7</th>\n<td><a href=\"https://github.com/NVIDIA/Isaac-GR00T\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>NVIDIA 跨本体 VLA，具体许可见发布页，含人形全身控制支持</td>\n</tr>\n<tr>\n<th scope=\"row\">RDT2</th>\n<td><a href=\"https://arxiv.org/abs/2602.03310\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a>｜<a href=\"https://github.com/thu-ml/RDT2\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>清华；靠规模化 UMI 手持数据实现对<strong>未见本体</strong>的零样本部署</td>\n</tr>\n<tr>\n<th scope=\"row\">WALL-OSS</th>\n<td><a href=\"https://arxiv.org/abs/2605.30877\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a>｜<a href=\"https://github.com/X-Square-Robot/wall-x\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>具体许可见发布页，视觉语言与动作双专家结构</td>\n</tr>\n<tr>\n<th scope=\"row\">X-VLA</th>\n<td><a href=\"https://github.com/2toinf/X-VLA\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>0.9B 的小模型，算力有限时的强基线</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>另一个活跃方向是用 RL 微调已经训好的策略。</strong> 纯模仿学习的天花板就是演示数据本身，而 RL 后训练能让模型从自己的失败里改进。由于主流 VLA 用 flow matching 生成动作、拿不到动作的对数概率，标准 PPO 没法直接套用，于是出现了一批绕开这一限制的方法：有的去优化喂给流模型的<strong>初始噪声</strong>（DSRL），有的在冻结基座之外学一个<strong>动作残差</strong>、再由 critic 决定用不用（<a href=\"https://arxiv.org/abs/2605.25477\" rel=\"noopener noreferrer\" target=\"_blank\">EXPO-FT</a>、<a href=\"https://arxiv.org/abs/2602.21633\" rel=\"noopener noreferrer\" target=\"_blank\">SC-VLA</a>），也有用最优传输改写 Q 学习的（<a href=\"https://arxiv.org/abs/2607.06262\" rel=\"noopener noreferrer\" target=\"_blank\">OTQL</a>）。这条线最有代表性的成果见 <a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#vla\" rel=\"noopener noreferrer\" target=\"_blank\">(5.4) 的 RECAP</a>。</p>\n<h3>(5) Vision-Language-Action Models —— VLA 模型</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#5-vision-language-action-models--vla-%E6%A8%A1%E5%9E%8B\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<p>VLA（Vision-Language-Action）可以理解为「把视觉-语言模型的能力直接延伸到动作空间」。与「VLM 做 planning」不同，VLA 的目标是更端到端：输入视觉与语言，输出可执行动作（或动作序列）。实现上通常涉及一个关键步骤：<strong>动作表示（Action Representation）</strong>——把连续控制量或轨迹转成模型可学习的 token / latent，并设计动作头（autoregressive、diffusion、flow 等）完成生成。</p>\n<p>从实践角度看，VLA 的差异往往来自三件事：<br/>\n（1）动作如何表示与量化（例如 tokenizer / FAST / latent action）<br/>\n（2）训练数据与对齐方式（真实/仿真/合成，多机型/多任务）<br/>\n（3）系统形态（单模型端到端 vs 分层双系统，是否引入 planner、world model 等）</p>\n<h3>(5.0) 参考与综述</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#50-%E5%8F%82%E8%80%83%E4%B8%8E%E7%BB%BC%E8%BF%B0\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<div aria-label=\"可横向滚动的对照表\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">类型</th>\n<th scope=\"col\">资源</th>\n<th scope=\"col\">链接</th>\n<th scope=\"col\">备注</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">Blog</th>\n<td>具身智能 Vision-Language-Action 的思考</td>\n<td><a href=\"https://zhuanlan.zhihu.com/p/9880769870\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">Blog</th>\n<td>具身智能 VLA 的思考（问答）</td>\n<td><a href=\"https://www.zhihu.com/question/655570660/answer/87040917575\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">Survey</th>\n<td>数据视角：数据集、基准与数据引擎 ⭐</td>\n<td><a href=\"https://arxiv.org/abs/2604.23001\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/ziyaow1010/vla-datasets-benchmarks\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>2026.04；持续更新，论证「数据基础设施才是瓶颈」</td>\n</tr>\n<tr>\n<th scope=\"row\">Survey</th>\n<td>Action Tokenization 视角 VLA Survey</td>\n<td><a href=\"https://arxiv.org/abs/2507.01925\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/Psi-Robot/Awesome-VLA-Papers\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.07.02</td>\n</tr>\n<tr>\n<th scope=\"row\">Survey</th>\n<td>VLA for Embodied AI Survey</td>\n<td><a href=\"https://arxiv.org/abs/2405.14093\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2024.11.28</td>\n</tr>\n</tbody>\n</table></div>\n<h3>(5.1) 经典工作</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#51-%E7%BB%8F%E5%85%B8%E5%B7%A5%E4%BD%9C\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<blockquote>\n<p>这里内容较多，为了不拉长页面，使用折叠。需要时展开即可。</p>\n</blockquote>\n<p><strong>展开：经典 VLA 工作列表（按方向归类）</strong></p>\n<details class=\"referenceTableDetails\"><summary>展开表格（22 项）</summary><div aria-label=\"可横向滚动的对照表\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">方向</th>\n<th scope=\"col\">工作</th>\n<th scope=\"col\">链接</th>\n<th scope=\"col\">机构</th>\n<th scope=\"col\">时间</th>\n<th scope=\"col\">备注</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>RT-1</td>\n<td><a href=\"https://arxiv.org/abs/2212.06817\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td></td>\n<td></td>\n<td>RT 系列起点</td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>RT-2</td>\n<td><a href=\"https://robotics-transformer2.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://arxiv.org/abs/2307.15818\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Google DeepMind</td>\n<td>2023.07</td>\n<td>55B</td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>RT-Trajectory</td>\n<td><a href=\"https://arxiv.org/pdf/2311.01977\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>GDM / UCSD / Stanford</td>\n<td>2023.11</td>\n<td>轨迹化输出</td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>AUTORT</td>\n<td><a href=\"https://arxiv.org/abs/2401.12963\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Google DeepMind</td>\n<td>2024.01</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>RoboFlamingo</td>\n<td><a href=\"https://arxiv.org/abs/2311.01378\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/roboflamingo\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>ByteDance / THU</td>\n<td>2024.02</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>OpenVLA</td>\n<td><a href=\"https://arxiv.org/pdf/2406.09246\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/openvla\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Stanford</td>\n<td>2024.06</td>\n<td>7B</td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>TinyVLA</td>\n<td><a href=\"https://arxiv.org/abs/2409.12514\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>上海大学</td>\n<td>2024.11</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>TraceVLA</td>\n<td><a href=\"https://arxiv.org/pdf/2412.10345\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/umd-huang-lab/tracevla\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Microsoft</td>\n<td>2024.12</td>\n<td>输入 visual trace</td>\n</tr>\n<tr>\n<th scope=\"row\">Diffusion / Flow</th>\n<td>Octo</td>\n<td><a href=\"https://arxiv.org/pdf/2405.12213\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://octo-models.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Stanford / Berkeley</td>\n<td>2024.05</td>\n<td>Octo-base 93M</td>\n</tr>\n<tr>\n<th scope=\"row\">Diffusion / Flow</th>\n<td>π0</td>\n<td><a href=\"https://arxiv.org/pdf/2410.24164\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/Physical-Intelligence/openpi\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Stanford / PI</td>\n<td></td>\n<td>3.3B；flow-based diffusion</td>\n</tr>\n<tr>\n<th scope=\"row\">Diffusion / Flow</th>\n<td>CogACT</td>\n<td><a href=\"https://arxiv.org/pdf/2411.19650\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/microsoft/CogACT.git\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>THU / MSRA</td>\n<td>2024.11</td>\n<td>7B</td>\n</tr>\n<tr>\n<th scope=\"row\">Diffusion / Flow</th>\n<td>Diffusion-VLA</td>\n<td><a href=\"https://arxiv.org/abs/2412.03293\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>华东师范等</td>\n<td>2024.12</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">3D Vision</th>\n<td>3D-VLA</td>\n<td><a href=\"https://arxiv.org/pdf/2403.09631\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/UMass-Foundation-Model/3D-VLA/tree/main\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>UMass</td>\n<td>2024.03</td>\n<td>3D-based LLM</td>\n</tr>\n<tr>\n<th scope=\"row\">3D Vision</th>\n<td>SpatialVLA</td>\n<td><a href=\"https://arxiv.org/pdf/2501.15830\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/SpatialVLA/SpatialVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>上海 AI Lab</td>\n<td>2025.01</td>\n<td>Adaptive Action Grid</td>\n</tr>\n<tr>\n<th scope=\"row\">VLA-related</th>\n<td>FAST（π0）</td>\n<td><a href=\"https://arxiv.org/abs/2501.09747\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a>｜<a href=\"https://github.com/Physical-Intelligence/openpi\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>Stanford / Berkeley / PI</td>\n<td>2025.01</td>\n<td>动作 tokenizer</td>\n</tr>\n<tr>\n<th scope=\"row\">VLA-related</th>\n<td>RLDG</td>\n<td><a href=\"https://generalist-distillation.github.io/static/high_performance_generalist.pdf\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Berkeley</td>\n<td>2024.12</td>\n<td>用 RL 生成高质数据再蒸馏</td>\n</tr>\n<tr>\n<th scope=\"row\">VLA-related</th>\n<td>BYO-VLA</td>\n<td><a href=\"https://arxiv.org/abs/2410.01971\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/irom-princeton/byovla\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Princeton</td>\n<td>2024.10</td>\n<td>运行时图像干预</td>\n</tr>\n<tr>\n<th scope=\"row\">场景扩展</th>\n<td>RDT-1B（双臂）</td>\n<td><a href=\"https://arxiv.org/pdf/2410.07864\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/thu-ml/RoboticsDiffusionTransformer\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>清华</td>\n<td></td>\n<td>扩散式动作头</td>\n</tr>\n<tr>\n<th scope=\"row\">场景扩展</th>\n<td>QUAR-VLA（四足）</td>\n<td><a href=\"https://arxiv.org/pdf/2312.14457\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>西湖 / 浙大</td>\n<td>2025.02.04</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">场景扩展</th>\n<td>CoVLA（自动驾驶）</td>\n<td><a href=\"https://arxiv.org/abs/2408.10845\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://turingmotors.github.io/covla-ad/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Turing</td>\n<td>2024.12</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">场景扩展</th>\n<td>Mobility-VLA（导航）</td>\n<td><a href=\"https://arxiv.org/pdf/2407.07775\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Google DeepMind</td>\n<td>2024.07</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">场景扩展</th>\n<td>NaVILA（腿式导航）</td>\n<td><a href=\"https://arxiv.org/pdf/2412.04453\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://navila-bot.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>UCSD</td>\n<td>2024.12</td>\n<td></td>\n</tr>\n</tbody>\n</table></div></details>\n<h3>(5.2) 分层双系统 VLA ⭐</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#52-%E5%88%86%E5%B1%82%E5%8F%8C%E7%B3%BB%E7%BB%9F-vla-\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<p>2025 年起最有影响力的范式之一是「分层双系统」：<br/>\n<strong>System 2</strong>（慢系统）负责理解与规划（通常是 VLM/LLM），输出语言/符号/latent 的中间表示；<br/>\n<strong>System 1</strong>（快系统）负责高频、稳定的低层控制（VLA / policy），将中间表示转成连续动作。<br/>\n它的直观优势是：在长任务与复杂场景中，把「推理/规划」与「高频控制」解耦，既提升可解释性，也更易做工程约束与安全策略。</p>\n<div aria-label=\"可横向滚动的对照表\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">维度</th>\n<th scope=\"col\">常见差异点</th>\n<th scope=\"col\">例子</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">架构形态</th>\n<td>单模型 vs 双模型</td>\n<td>Hi-Robot（VLM + VLA） vs π 系列（单模型范式）</td>\n</tr>\n<tr>\n<th scope=\"row\">通信方式</th>\n<td>指令 / 子目标 / latent vector</td>\n<td>中间表征粒度决定可控性与泛化</td>\n</tr>\n<tr>\n<th scope=\"row\">数据来源</th>\n<td>真实 / 仿真 / 合成</td>\n<td>不同数据组成直接影响鲁棒性</td>\n</tr>\n<tr>\n<th scope=\"row\">关注重点</th>\n<td>频率、任务跨度、跨本体</td>\n<td>人形/移动操作/长程任务等</td>\n</tr>\n</tbody>\n</table></div>\n<p>同时也出现了不少「产业级 VLA/系统」，强调端到端能力与部署：</p>\n<details class=\"referenceTableDetails\"><summary>展开表格（10 项）</summary><div aria-label=\"可横向滚动的对照表\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">系统 / 产品</th>\n<th scope=\"col\">链接</th>\n<th scope=\"col\">时间</th>\n<th scope=\"col\">备注</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">Figure：Helix</th>\n<td><a href=\"https://www.figure.ai/news/helix\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.02.20</td>\n<td>完整上半身控制</td>\n</tr>\n<tr>\n<th scope=\"row\">智元：GO-1</th>\n<td><a href=\"https://www.zhiyuan-robot.com/article/189/detail/56.html\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.03.10</td>\n<td>ViLLA：VLM + MoE，vision-language-latent-action</td>\n</tr>\n<tr>\n<th scope=\"row\">Physical Intelligence（openpi）</th>\n<td><a href=\"https://github.com/Physical-Intelligence/openpi\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">π0.5</th>\n<td><a href=\"https://arxiv.org/abs/2504.16054\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.04.22</td>\n<td>高级任务分解 + 单模型低层执行</td>\n</tr>\n<tr>\n<th scope=\"row\">Hi Robot</th>\n<td><a href=\"https://arxiv.org/abs/2502.19417\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.02.26</td>\n<td>VLM 推理 + VLA 执行</td>\n</tr>\n<tr>\n<th scope=\"row\">NVIDIA：GR00T N1</th>\n<td><a href=\"https://github.com/NVIDIA/Isaac-GR00T\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a>｜<a href=\"https://arxiv.org/abs/2503.14734\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a></td>\n<td>2025.03.27</td>\n<td>2B，全身控制，强调部署</td>\n</tr>\n<tr>\n<th scope=\"row\">Psi-R1（灵初智能）</th>\n<td><a href=\"https://www.jiqizhixin.com/articles/2025-03-03-9\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.04.27</td>\n<td>分层端到端 VLA + RL，test-time scaling</td>\n</tr>\n<tr>\n<th scope=\"row\">Gemini Robotics</th>\n<td><a href=\"https://arxiv.org/pdf/2503.20020\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.03.25</td>\n<td>50 Hz</td>\n</tr>\n<tr>\n<th scope=\"row\">Gemini Robotics on-device</th>\n<td><a href=\"https://deepmind.google/discover/blog/gemini-robotics-on-device-brings-ai-to-local-robotic-devices/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.06.24</td>\n<td>设备端部署导向</td>\n</tr>\n<tr>\n<th scope=\"row\">Gemini Robotics（系列入口）</th>\n<td><a href=\"https://deepmind.google/models/gemini-robotics/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>滚动更新</td>\n<td>最新一代见 (5.4) 的 Gemini Robotics 2</td>\n</tr>\n</tbody>\n</table></div></details>\n<h3>(5.3) 2025 年代表工作</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#53-2025-%E5%B9%B4%E4%BB%A3%E8%A1%A8%E5%B7%A5%E4%BD%9C\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<p><strong>展开：2025 年代表工作列表</strong></p>\n<details class=\"referenceTableDetails\"><summary>展开表格（16 项）</summary><div aria-label=\"可横向滚动的对照表\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">工作</th>\n<th scope=\"col\">链接</th>\n<th scope=\"col\">机构</th>\n<th scope=\"col\">时间</th>\n<th scope=\"col\">备注</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">VQ-VLA</th>\n<td><a href=\"https://arxiv.org/pdf/2507.01016\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/xiaoxiao0406/VQ-VLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>上海 AI Lab 等</td>\n<td>2025.07.01</td>\n<td>VQ action tokenizer</td>\n</tr>\n<tr>\n<th scope=\"row\">WorldVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2506.21539\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/alibaba-damo-academy/WorldVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>阿里达摩院等</td>\n<td>2025.06.21</td>\n<td>VLA + World Model 统一</td>\n</tr>\n<tr>\n<th scope=\"row\">BridgeVLA</th>\n<td><a href=\"https://arxiv.org/abs/2506.07961\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/BridgeVLA/BridgeVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>CASIA / ByteDance Seed 等</td>\n<td>2025.06.07</td>\n<td>3D 对齐到 2D</td>\n</tr>\n<tr>\n<th scope=\"row\">TrackVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2505.23189\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/wsakobe/TrackVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>北大等</td>\n<td>2025.05.29</td>\n<td>实时检测与导航</td>\n</tr>\n<tr>\n<th scope=\"row\">OneTwoVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2505.11917\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/Fanqi-Lin/OneTwoVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>清华等</td>\n<td>2025.05.17</td>\n<td>推理与执行协同</td>\n</tr>\n<tr>\n<th scope=\"row\">UniVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2505.06111\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/OpenDriveLab/UniVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>港大等</td>\n<td>2025.05.09</td>\n<td>潜在动作表征</td>\n</tr>\n<tr>\n<th scope=\"row\">MoManipVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2503.13446\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://gary3410.github.io/momanipVLA/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>北邮 / NTU 等</td>\n<td>2025.03.17</td>\n<td>移动操作</td>\n</tr>\n<tr>\n<th scope=\"row\">TLA</th>\n<td><a href=\"https://arxiv.org/pdf/2503.08548\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://sites.google.com/view/tactile-language-action/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>三星等</td>\n<td>2025.03.11</td>\n<td>引入触觉模态</td>\n</tr>\n<tr>\n<th scope=\"row\">PointVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2503.07511\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://pointvla.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>美的等</td>\n<td>2025.03.10</td>\n<td>点云微调 2D VLA</td>\n</tr>\n<tr>\n<th scope=\"row\">SafeVLA</th>\n<td><a href=\"https://arxiv.org/abs/2503.03480\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/PKU-Alignment/SafeVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>北大</td>\n<td>2025.03.05</td>\n<td>安全对齐</td>\n</tr>\n<tr>\n<th scope=\"row\">HybridVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2503.10631\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/PKU-HMI-Lab/Hybrid-VLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>北大</td>\n<td>2025.03.17</td>\n<td>扩散 + 自回归统一</td>\n</tr>\n<tr>\n<th scope=\"row\">DexVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2502.05855\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/juruobenruo/DexVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>美的 / 东南</td>\n<td>2025.02.09</td>\n<td>多 action head</td>\n</tr>\n<tr>\n<th scope=\"row\">DexGraspVLA</th>\n<td><a href=\"https://arxiv.org/abs/2502.20900\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/Psi-Robot/DexGraspVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>北大</td>\n<td>2025.02.28</td>\n<td>灵巧手抓取</td>\n</tr>\n<tr>\n<th scope=\"row\">UP-VLA</th>\n<td><a href=\"https://arxiv.org/pdf/2501.18867\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>清华</td>\n<td>2025.02.03</td>\n<td>预测辅助</td>\n</tr>\n<tr>\n<th scope=\"row\">UniAct</th>\n<td><a href=\"https://arxiv.org/abs/2501.10105\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/2toinf/UniAct\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>清华</td>\n<td></td>\n<td>通用动作空间</td>\n</tr>\n<tr>\n<th scope=\"row\">CoT-VLA</th>\n<td><a href=\"https://arxiv.org/pdf/2503.22020\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>NVIDIA / Stanford</td>\n<td></td>\n<td>CoT 融入 VLA</td>\n</tr>\n</tbody>\n</table></div></details>\n<h3>(5.4) 2026 进展 ⭐</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#54-2026-%E8%BF%9B%E5%B1%95-\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<p>前面几节的工作几乎都叫「某某 VLA」。但到 2026 年，动作模型的形态已经不止这一种，读论文时会频繁碰到几个新缩写。按<strong>动作是怎么生成的</strong>来分，大致是这几类：</p>\n<div aria-label=\"可横向滚动的对照表\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">家族</th>\n<th scope=\"col\">动作从哪来</th>\n<th scope=\"col\">直观理解</th>\n<th scope=\"col\">代表工作</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\"><strong>VLA</strong>（Vision-Language-Action）</th>\n<td>视觉 + 语言直接映射到动作</td>\n<td>看一眼、听指令、直接动</td>\n<td>π0 / π0.5、GR00T N1 系列、RDT-1B、OpenVLA</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>VA</strong>（Vision-Action）</th>\n<td>只吃视觉，不接受语言条件</td>\n<td>任务固定时更轻、更快</td>\n<td>ACT、Diffusion Policy 及其变体</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>WAM</strong>（World-Action Model）</th>\n<td>用未来预测参与动作训练或生成，推理时可采用联合预测，也可只输出动作</td>\n<td>先在脑子里想一遍再动手</td>\n<td>入门可先读上一节的 WorldVLA；此后出现了 FastWAM、X-WAM 等专做此事的一类</td>\n</tr>\n<tr>\n<th scope=\"row\"><strong>记忆增强</strong>（Memory-Augmented）</th>\n<td>在策略内部显式维护跨时刻的记忆</td>\n<td>解决「我刚才把盖子放哪了」</td>\n<td>π0.6-MEM / π0.7（见下文）；评测用 RMBench</td>\n</tr>\n</tbody>\n</table></div>\n<p>还有一个和本体相关的常见缩写 <strong>WBC</strong>（Whole-Body Control，全身控制）：把控制目标从「机械臂末端」扩展到躯干、腿、头等整个身体，是人形机器人方向的主线之一，详见<a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/control.md#wbc\" rel=\"noopener noreferrer\" target=\"_blank\">控制篇 (4) 全身控制</a>。2026 年起也常见「全身智能」（Whole-Body Intelligence）这个说法，主要来自 Gemini Robotics 2 的表述，指的是让同一个策略同时管规划与全身运动，目前更多是产品叙事而非公认术语。</p>\n<p><strong>这几个家族并不互斥。</strong> 实际论文里经常是叠加的——一个模型可以既是 VLA、又带世界模型预测、还加了记忆模块。所以看到新工作时，比记住它叫什么更有用的是问三个问题：<strong>动作表示是什么</strong>（连续回归 / 离散 token / 扩散）、<strong>条件里有没有语言</strong>、<strong>有没有显式预测未来</strong>。这三条基本就能定位它在上面这张表里的位置，也是复现时最先要搞清楚的三件事。</p>\n<h3>四个正在发生的变化</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#%E5%9B%9B%E4%B8%AA%E6%AD%A3%E5%9C%A8%E5%8F%91%E7%94%9F%E7%9A%84%E5%8F%98%E5%8C%96\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<p><strong>(1) 从「只学演示」到「从经验里学」。</strong> 纯模仿演示数据很容易停在「成功一半」的水平，再往上堆演示的边际收益迅速衰减。π*0.6 提出的 <a href=\"https://arxiv.org/abs/2511.14759\" rel=\"noopener noreferrer\" target=\"_blank\">RECAP</a> 把演示、自主 rollout 与人工介入纠正混在一起做 RL（用 advantage 条件化绕开 flow matching 模型拿不到 action log-prob 的问题），在叠衣服、组装纸箱、做咖啡这类长任务上把吞吐翻倍、失败率减半。<strong>RL 后训练正在从加分项变成必选项</strong>，国内工作里 Hy-Embodied-0.5-VLA 的 <a href=\"https://wuyeyexvnainai.github.io/flowpro/\" rel=\"noopener noreferrer\" target=\"_blank\">FlowPRO</a> 偏好优化、LingBot-VLA 的 RL 后训练都是同一思路。</p>\n<p><strong>(2) 记忆从可选模块进入架构设计。</strong> 长任务里「刚才把盖子放哪了」是硬需求。π0.6-MEM 与 <a href=\"https://arxiv.org/abs/2604.15483\" rel=\"noopener noreferrer\" target=\"_blank\">π0.7</a> 把记忆系统直接做进主干（对历史帧做时空压缩后输出固定数量 token），Hy-Embodied-0.5-VLA 也带了多帧历史的紧凑记忆编码器。评测侧有 <a href=\"https://rmbench.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">RMBench</a> 专测记忆依赖任务。</p>\n<p><strong>(3) 世界模型进入推理链路。</strong> 不再是「另做一个世界模型」，而是把未来预测嵌进策略内部：<a href=\"https://arxiv.org/abs/2607.04988\" rel=\"noopener noreferrer\" target=\"_blank\">InternVLA-A1.5</a> 用可学习的 foresight token 去查询未来动态、训练时由一个冻结的视频生成模型监督，推理时把视频分支丢掉以控制延迟；NVIDIA 的 GR00T N2 则直接建在 DreamZero 这套 World-Action Model 框架上。</p>\n<p><strong>(4) 从桌面延伸到全身。</strong> <a href=\"https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/\" rel=\"noopener noreferrer\" target=\"_blank\">Gemini Robotics 2</a>（2026.07）是个明确的分水岭：此前几代基本是「上半身 / 桌面」模型，这一代开始控制完整人形——从脚到指尖，配套还拆成了三个模型（VLA 负责运动控制、ER 2 负责具身推理与多机协同、On-Device 2 负责本地部署）。</p>\n<blockquote>\n<p>顺着这四条看，会发现<strong>竞争焦点已经从「架构」转向「数据配方 + 评测」</strong>。2026 年那篇<a href=\"https://arxiv.org/abs/2604.23001\" rel=\"noopener noreferrer\" target=\"_blank\">数据视角的 VLA 综述</a>把这点讲得很直接：未来的进展更多取决于数据引擎与评测协议的协同设计，而不是模型架构，因此应当把数据基础设施当作一等研究问题。</p>\n</blockquote>\n<h3>代表工作（2025 末 — 2026）</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#%E4%BB%A3%E8%A1%A8%E5%B7%A5%E4%BD%9C2025-%E6%9C%AB--2026\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<details class=\"referenceTableDetails\"><summary>展开表格（11 项）</summary><div aria-label=\"可横向滚动的对照表\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">工作</th>\n<th scope=\"col\">链接</th>\n<th scope=\"col\">机构</th>\n<th scope=\"col\">时间</th>\n<th scope=\"col\">一句话看点</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">VLAct</th>\n<td><a href=\"https://arxiv.org/abs/2608.27550\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a>｜<a href=\"https://github.com/starVLA/VLAct\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a>｜<a href=\"https://starvla.github.io/VLAct/\" rel=\"noopener noreferrer\" target=\"_blank\">主页</a></td>\n<td>港中文 / 港科大 / 思谋</td>\n<td>2026.08</td>\n<td>表征驱动的继续预训练；只用开源数据 + 16 卡做出可复用动作主干</td>\n</tr>\n<tr>\n<th scope=\"row\">Gemini Robotics 2</th>\n<td><a href=\"https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/\" rel=\"noopener noreferrer\" target=\"_blank\">blog</a></td>\n<td>Google DeepMind</td>\n<td>2026.07</td>\n<td>全身智能；VLA / ER / On-Device 三模型分工</td>\n</tr>\n<tr>\n<th scope=\"row\">InternVLA-A1.5</th>\n<td><a href=\"https://arxiv.org/abs/2607.04988\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a>｜<a href=\"https://github.com/InternRobotics/InternVLA-A-series\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>上海 AI Lab</td>\n<td>2026.07</td>\n<td>foresight token 查询未来动态，由视频生成模型监督</td>\n</tr>\n<tr>\n<th scope=\"row\">Hy-Embodied-0.5-VLA</th>\n<td><a href=\"https://arxiv.org/abs/2606.14409\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a>｜<a href=\"https://github.com/Tencent-Hunyuan/Hy-Embodied-0.5-VLA\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>腾讯混元</td>\n<td>2026.06</td>\n<td>万小时级 UMI 数据 + 记忆编码器 + RL 后训练的完整栈</td>\n</tr>\n<tr>\n<th scope=\"row\">π0.7</th>\n<td><a href=\"https://arxiv.org/abs/2604.15483\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a></td>\n<td>Physical Intelligence</td>\n<td>2026.04</td>\n<td>可操控的通用基座；记忆 + 多模态上下文条件</td>\n</tr>\n<tr>\n<th scope=\"row\">Xiaomi-Robotics-0</th>\n<td><a href=\"https://arxiv.org/abs/2602.12684\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a>｜<a href=\"https://github.com/XiaomiRobotics/Xiaomi-Robotics-0\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>小米</td>\n<td>2026.02</td>\n<td>4.7B，面向实时执行；权重与后训练代码开源</td>\n</tr>\n<tr>\n<th scope=\"row\">LingBot-VLA</th>\n<td><a href=\"https://arxiv.org/abs/2601.18692\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a>｜<a href=\"https://github.com/Robbyant/lingbot-vla\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>蚂蚁灵波</td>\n<td>2026.01</td>\n<td>两万小时多构型真机预训练；配套开源 GM-100 基准</td>\n</tr>\n<tr>\n<th scope=\"row\">UnifoLM-VLA-0</th>\n<td><a href=\"https://github.com/unitreerobotics/unifolm-vla\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>宇树科技</td>\n<td>2026.01</td>\n<td>面向人形操作；强化空间语义的继续预训练</td>\n</tr>\n<tr>\n<th scope=\"row\">InternVLA-A1</th>\n<td><a href=\"https://arxiv.org/abs/2601.02456\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a>｜<a href=\"https://github.com/InternRobotics/InternVLA-A-series\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>上海 AI Lab</td>\n<td>2026.01</td>\n<td>把未来视觉状态与动作作为联合训练目标</td>\n</tr>\n<tr>\n<th scope=\"row\">π*0.6（RECAP）</th>\n<td><a href=\"https://arxiv.org/abs/2511.14759\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a>｜<a href=\"https://www.pi.website/blog/pistar06\" rel=\"noopener noreferrer\" target=\"_blank\">blog</a></td>\n<td>Physical Intelligence</td>\n<td>2025.11</td>\n<td>演示 + 自主经验 + 人工纠正混合 RL，吞吐翻倍</td>\n</tr>\n<tr>\n<th scope=\"row\">GR00T N1.7 / N2</th>\n<td><a href=\"https://github.com/NVIDIA/Isaac-GR00T\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>NVIDIA</td>\n<td>2026</td>\n<td>N1.7 已商用早期接入；N2 转向 World-Action Model 架构</td>\n</tr>\n</tbody>\n</table></div></details>\n<h3>评测正在变严</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#%E8%AF%84%E6%B5%8B%E6%AD%A3%E5%9C%A8%E5%8F%98%E4%B8%A5\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<p>一个容易忽略但很实际的变化：<strong>老基准开始饱和、且有记忆效应</strong>，光看 LIBERO 的数字已经不足以说明问题。因此出现了两类补充手段——一是更抗「刷分」的仿真基准（<a href=\"https://arxiv.org/abs/2510.13626\" rel=\"noopener noreferrer\" target=\"_blank\">LIBERO-Plus</a> 用七类扰动把 LIBERO 扩成一万多个任务并分五档难度、<a href=\"https://arxiv.org/abs/2512.22539\" rel=\"noopener noreferrer\" target=\"_blank\">VLA-Arena</a> 补上动态场景与安全约束、<a href=\"https://robodojo-benchmark.com/leaderboard\" rel=\"noopener noreferrer\" target=\"_blank\">RoboDojo</a>），二是真机分布式评测：<a href=\"https://robo-arena.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">RoboArena</a>（<a href=\"https://arxiv.org/abs/2506.18123\" rel=\"noopener noreferrer\" target=\"_blank\">论文</a>）不再统一任务，而是让分布在多所机构的评测者自选场景、对策略做双盲两两对比，再聚合成排名。自己做实验时，<strong>至少报一个仿真基准 + 一个真机或第三方榜单</strong>会比只报单一数字可信得多。</p>\n<blockquote>\n<p>🌱 <strong>新手建议</strong>：不要一上来就横向啃十几个 foundation model。更快的路径是先拿 ACT 或 Diffusion Policy 这类结构简单的基线，把「采数据 → 训练 → 在仿真里评测」这条链路完整跑通一遍（可以直接用主页第 2 章的实战教程），先建立起对数据格式、动作维度、评测指标的手感，再回头读 π0、GR00T 这类大模型的论文，会清楚很多。</p>\n</blockquote>\n<p><strong>去哪找可运行的实现？</strong> 这些模型的开源实现比较分散，两个地方能省不少事：<a href=\"https://github.com/huggingface/lerobot\" rel=\"noopener noreferrer\" target=\"_blank\">LeRobot</a> 提供了统一的数据集格式和多个策略的训练代码，它的数据格式目前基本是通用底座；<a href=\"https://github.com/XPolicyLab/XPolicyLab\" rel=\"noopener noreferrer\" target=\"_blank\">XPolicyLab</a> 把数十个策略收敛到了同一套部署接口，适合需要在同一批任务上横向对比多个模型的场景。</p>\n<p><strong>小结</strong>：<br/>\nVLA 从「把动作 token 化」一路走到了「能从自己的失败里改进」。如果只记一句话：<strong>2026 年拉开差距的不是 backbone，而是数据配方、RL 后训练与评测的可信度</strong>。落到做项目上，优先级大致是——先用 ACT / DP 跑通全链路，再挑一个开源基座（π 系列、GR00T、InternVLA-A 系列都有可用权重）做微调，然后把力气花在数据质量和一个诚实的评测协议上，而不是换更大的模型。</p>\n<h3>(3) Useful Info —— 有利于搭建认知的资料</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#-3-useful-info--%E6%9C%89%E5%88%A9%E4%BA%8E%E6%90%AD%E5%BB%BA%E8%AE%A4%E7%9F%A5%E7%9A%84%E8%B5%84%E6%96%99\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<p>这一章用于<strong>快速建立对具身智能领域的整体认知</strong>，适合在系统学习算法、工程或硬件之前，用来了解技术版图、社区生态与研究脉络。</p>\n<h3>(3.1) 方向性与方法论资料</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#31-%E6%96%B9%E5%90%91%E6%80%A7%E4%B8%8E%E6%96%B9%E6%B3%95%E8%AE%BA%E8%B5%84%E6%96%99\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<ul>\n<li>具身智能基础技术路线（Yunlong Dong）：<a href=\"https://www.bilibili.com/video/BV1d5ukedEsi\" rel=\"noopener noreferrer\" target=\"_blank\">bilibili</a></li>\n<li>斯坦福机器人学导论：<a href=\"https://www.bilibili.com/video/BV17T421k78T\" rel=\"noopener noreferrer\" target=\"_blank\">bilibili</a></li>\n<li>Cyber Nachos（偏系统与工程思维）：<a href=\"https://cybernachos.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n</ul>\n<h3>(3.2) 社区与自媒体（长期跟进价值高）</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#32-%E7%A4%BE%E5%8C%BA%E4%B8%8E%E8%87%AA%E5%AA%92%E4%BD%93%E9%95%BF%E6%9C%9F%E8%B7%9F%E8%BF%9B%E4%BB%B7%E5%80%BC%E9%AB%98\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<p><strong>中文（微信公众号）</strong><br/>\n石麻日记、Lumina 具身智能、机器之心、新智元、量子位、具身智能研究室、具身纪元、Human Five、Xbot 具身知识库、具身智能之心、自动驾驶之心、3D 视觉工坊、将门创投、RLCN 强化学习研究、CVHub</p>\n<p><strong>中文（小红书博主）</strong><br/>\nWhynotTV、TianxingChen（陈天行）、穆尧_YaoMarkMu、许华哲 Harry、周博宇、高飞、李弘扬、朱政、丁琰、YY 硕、Mango-Man、RHOSLab #PI-李永露、正合时宜、心言任永亮、York Yang-Dyna Robotics、哲伦班长、吴翼、丁文超、陈思衡、韩晓光、梁俊卫</p>\n<blockquote>\n<p>小红书上曾有一场 AI 学者 Ask Me Anything 活动，多位具身与机器人方向的老师在其中答疑，<a href=\"https://www.pingwest.com/a/308126\" rel=\"noopener noreferrer\" target=\"_blank\">精华实录</a>可作为寻找值得关注账号的线索。</p>\n</blockquote>\n<p><strong>社区与 wiki</strong></p>\n<ul>\n<li>Simulately（社区维护的仿真器 wiki，选仿真器时的第一站）：<a href=\"https://simulately.wiki/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n<li>巨神研习社：<a href=\"http://www.jushenyanxishe.com/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n</ul>\n<p><strong>英文 newsletter / 媒体 / 播客</strong></p>\n<ul>\n<li>Import AI（Jack Clark，偏政策与产业视角）：<a href=\"https://jack-clark.net/\" rel=\"noopener noreferrer\" target=\"_blank\">newsletter</a></li>\n<li>The Batch（DeepLearning.AI，综述性强、门槛低）：<a href=\"https://www.deeplearning.ai/the-batch/\" rel=\"noopener noreferrer\" target=\"_blank\">newsletter</a></li>\n<li>Ahead of AI（Sebastian Raschka，训练与实现细节）：<a href=\"https://magazine.sebastianraschka.com/\" rel=\"noopener noreferrer\" target=\"_blank\">newsletter</a></li>\n<li>Humanoid Daily（人形机器人行业日更）：<a href=\"https://johnkoetsier.com/humanoid-daily/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a>｜Machine Dawn：<a href=\"https://machinedawn.ai/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n<li>IEEE Spectrum Robotics：<a href=\"https://spectrum.ieee.org/topic/robotics/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a>｜The Robot Report（偏商业化与供应链）：<a href=\"https://www.therobotreport.com/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n<li>TWIML AI Podcast：<a href=\"https://twimlai.com/podcast/twimlai/\" rel=\"noopener noreferrer\" target=\"_blank\">podcast</a>｜The Robot Brains（Pieter Abbeel 主持）：<a href=\"https://www.therobotbrains.ai/\" rel=\"noopener noreferrer\" target=\"_blank\">podcast</a></li>\n</ul>\n<h3>(3.3) 实验室与学术生态</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#33-%E5%AE%9E%E9%AA%8C%E5%AE%A4%E4%B8%8E%E5%AD%A6%E6%9C%AF%E7%94%9F%E6%80%81\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<ul>\n<li>Robotics 实验室总结：<a href=\"https://zhuanlan.zhihu.com/p/682671294?utm_psn=1782122763157188608\" rel=\"noopener noreferrer\" target=\"_blank\">zhihu link1</a>｜<a href=\"https://zhuanlan.zhihu.com/p/682692024?utm_psn=1782122945184796672\" rel=\"noopener noreferrer\" target=\"_blank\">zhihu link2</a></li>\n<li>具身智能华人高引榜：<a href=\"https://github.com/Will-Gao/Embodied_Intelligence\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Lumina 具身智能社区：<a href=\"https://lumina-embodied.ai/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n</ul>\n<h3>(3.4) 高质量会议与期刊（论文检索时重点关注）</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#34-%E9%AB%98%E8%B4%A8%E9%87%8F%E4%BC%9A%E8%AE%AE%E4%B8%8E%E6%9C%9F%E5%88%8A%E8%AE%BA%E6%96%87%E6%A3%80%E7%B4%A2%E6%97%B6%E9%87%8D%E7%82%B9%E5%85%B3%E6%B3%A8\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<p><strong>机器人</strong>：Science Robotics, TRO, IJRR, JFR, RSS, RAL, IROS, ICRA, CoRL</p>\n<p><strong>计算机视觉</strong>：CVPR, ICCV, ECCV｜<strong>机器学习</strong>：NeurIPS, ICML, ICLR｜<strong>AI 与 NLP</strong>：AAAI, ACL</p>\n<h3>(3.5) 论文列表（长期跟进研究进展与选题调研）</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#35-%E8%AE%BA%E6%96%87%E5%88%97%E8%A1%A8%E9%95%BF%E6%9C%9F%E8%B7%9F%E8%BF%9B%E7%A0%94%E7%A9%B6%E8%BF%9B%E5%B1%95%E4%B8%8E%E9%80%89%E9%A2%98%E8%B0%83%E7%A0%94\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<ul>\n<li>Awesome Humanoid Robot Learning（Yanjie Ze）：<a href=\"https://github.com/YanjieZe/awesome-humanoid-robot-learning\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Paper Reading List（DeepTimber Community）：<a href=\"https://github.com/DeepTimber-Robot-Lab/Paper-Reading-List\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Paper List（Yanjie Ze）：<a href=\"https://github.com/YanjieZe/Paper-List\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>RoboScholar / Embodied AI Paper List（Tianxing Chen）：<a href=\"https://github.com/TianxingChen/Paper-List-For-EmbodiedAI\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome LLM Robotics：<a href=\"https://github.com/GT-RIPL/Awesome-LLM-Robotics\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome Video Robotic Papers：<a href=\"https://github.com/H-Freax/Awesome-Video-Robotic-Papers\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome Embodied Robotics and Agent：<a href=\"https://github.com/zchoi/Awesome-Embodied-Robotics-and-Agent\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>awesome-embodied-vla / va / vln：<a href=\"https://github.com/jonyzhang2023/awesome-embodied-vla-va-vln\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome Affordance Learning：<a href=\"https://github.com/hq-King/Awesome-Affordance-Learning\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Embodied AI Paper TopConf：<a href=\"https://github.com/Songwxuan/Embodied-AI-Paper-TopConf\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome <strong>RL-VLA</strong> for Robotic Manipulation（Haoyuan Deng）：<a href=\"https://github.com/Denghaoyuan123/Awesome-RL-VLA\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome <strong>Efficient-VLA</strong> for Robotic Manipulation（Weifan Guan）：<a href=\"https://github.com/guanweifan/awesome-efficient-vla\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome Embodied Data：<a href=\"https://jasper-aaa.github.io/embodied-data-pyramid/\" rel=\"noopener noreferrer\" target=\"_blank\">project</a>｜<a href=\"https://github.com/worldbench/awesome-embodied-data-pyramid\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a>｜<a href=\"https://arxiv.org/abs/2607.24744v1\" rel=\"noopener noreferrer\" target=\"_blank\">arXiv</a></li>\n</ul>\n<h3>(3.6) 年度趋势总结</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#36-%E5%B9%B4%E5%BA%A6%E8%B6%8B%E5%8A%BF%E6%80%BB%E7%BB%93\" rel=\"noopener noreferrer\" target=\"_blank\">来源章节</a></p>\n<ul>\n<li>1,228 篇 VLA 论文里的数据问题（2026.06，实证分析：VLA 论文量同比增长 5 倍）：<a href=\"https://labelstud.io/blog/vla-robot-data-problem/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n<li>VLA 数据集 / 基准 / 数据引擎综述（2026.04）：<a href=\"https://arxiv.org/abs/2604.23001\" rel=\"noopener noreferrer\" target=\"_blank\">arXiv</a>｜<a href=\"https://github.com/ziyaow1010/vla-datasets-benchmarks\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>State of Robot Learning（Dec 2025）：<a href=\"https://vedder.io/misc/state_of_robot_learning_dec_2025.html\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n<li>许华哲 - 具身智能：2025 回望：<a href=\"https://zhuanlan.zhihu.com/p/1983661736180589668\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n<li>林天威 - 具身 VLA 的 2025：从 Demo 到通用的距离：<a href=\"https://zhuanlan.zhihu.com/p/1989799567177307432\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n</ul>\n",
    "<p>This reading guide combines the supplied engineering notes with the <a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md\" rel=\"noopener noreferrer\" target=\"_blank\">algorithm chapter</a> and <a href=\"https://github.com/TianxingChen/Embodied-AI-Guide\" rel=\"noopener noreferrer\" target=\"_blank\">resource index</a> of Tianxing Chen’s Embodied-AI-Guide. The adapted material carries the <a href=\"articles/embodied-ai-roadmap/embodied-ai-guide-license.txt\">original copyright notice and non-commercial license</a>.</p>\n<h3>Learning priorities and benchmarks</h3>\n<p><strong>ACT</strong></p>\n<ul>\n<li><strong>WAM</strong></li>\n<li><strong>VLA</strong></li>\n<li><strong>Benchmark</strong>\n<ul>\n<li>LIBERO</li>\n<li>LIBERO-Plus / PRO</li>\n<li>RoboTwin 2.0</li>\n<li>VLABench</li>\n<li>RoboCasa365</li>\n<li>Behavior Challenge</li>\n<li>RoboLab</li>\n<li>Veo evaluator</li>\n<li>Ctrl World</li>\n</ul>\n</li>\n<li><strong>Guide</strong>\n<ul>\n<li><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide\" rel=\"noopener noreferrer\" target=\"_blank\">https://github.com/TianxingChen/Embodied-AI-Guide</a></li>\n</ul>\n</li>\n<li><strong>Data</strong>\n<ul>\n<li>Teleoperation</li>\n<li>Simulation and synthetic data · MuJoCo, Isaac Sim, Genie Sim</li>\n<li>UMI</li>\n<li>Ego</li>\n</ul>\n</li>\n</ul>\n<p>For evaluation, separate physics simulators and environment APIs from task suites and learned evaluators. MuJoCo is a physics engine, while Gymnasium is an environment API. Record the task version, checkpoint, number of episodes, reset conditions and whether success was verified on hardware.</p>\n<h3>Choosing simulation tools for one grasping task</h3>\n<p>Start with a gripper moving a paper cup from a table to a bin. Build the smallest scene that reproduces a failure and choose the next tool based on the question you need to answer.</p>\n<ul>\n<li><strong><a href=\"https://developer.nvidia.com/isaac/sim/\" target=\"_blank\" rel=\"noopener noreferrer\">Isaac Sim</a></strong> models the robot, table, cameras and contacts. Replay a fixed trajectory and compare the grasp point and contact time with images and ground truth.</li>\n<li><strong><a href=\"https://arxiv.org/abs/2511.04831\" target=\"_blank\" rel=\"noopener noreferrer\">Isaac Lab</a></strong> defines observations, actions, rewards and resets. Train across parallel environments with different cup positions to test adaptation.</li>\n<li><strong><a href=\"https://arxiv.org/html/2601.02078v1#S3.F2\" target=\"_blank\" rel=\"noopener noreferrer\">Genie Sim</a></strong> expands scenes and replays evaluations. Figure 2 of the paper shows how a task description and assets become a scene for Isaac Sim.</li>\n<li><strong><a href=\"https://www.agibot.com/news/newsroom/post-130\" target=\"_blank\" rel=\"noopener noreferrer\">Genie Studio</a></strong> is AgiBot’s development platform for embodied AI. It helps a team trace a dropped cup back to a dataset and model version across collection, training, evaluation and deployment.</li>\n</ul>\n<p>Try the <a href=\"https://chengshu228.github.io/en/articles/embodied-data/\" target=\"_blank\" rel=\"noopener noreferrer\">cup-slip experiment</a> or compare the tools in the <a href=\"https://chengshu228.github.io/en/articles/robot-rl-simulators/\" target=\"_blank\" rel=\"noopener noreferrer\">simulation review</a>.</p>\n<p>If you know large language models, focus on getting observations into the robot and connecting policy outputs to joint control.</p>\n<p><strong>Four priorities for getting a policy to run</strong></p>\n<ol>\n<li>\n<p><strong>Simulation</strong> (MuJoCo / Isaac Sim / Gymnasium)\nStart by training or testing in simulation and examining failures in a closed loop where the task supports it.</p>\n</li>\n<li>\n<p><strong>Data engineering and imitation learning</strong> (teleoperation → ACT / Diffusion Policy)\nStart with human demonstrations and behaviour cloning. Study imitation learning early. Demonstrations should cover relevant poses and contacts. Distribution shift and tasks that depend on force can defeat cloning alone.</p>\n</li>\n<li>\n<p><strong>VLA</strong> (OpenVLA, the π family, and RT-2 as background)\nTrace the vision encoder, language conditioning and action head. Check action token dimensions and rates, and identify the joint servos that execute the targets.</p>\n</li>\n<li>\n<p><strong>ROS 2, FK/IK, PID and impedance control</strong>\nUse URDF, TF and kinematics to connect end-effector and joint targets. PID or impedance control handles tracking and contact. The policy supplies targets and the controller stabilises their execution.</p>\n</li>\n</ol>\n<p><strong>Continuous control fundamentals</strong></p>\n<ul>\n<li><strong>PPO and SAC</strong>. Focus on continuous actions, failure diagnosis, rewards and exploration. Use MDPs to build intuition about states, actions and returns.</li>\n<li><strong>DQN, dynamic programming, Monte Carlo, TD and DDPG/TD3</strong>. Learn how they fit together. Prioritise continuous control for robotics.</li>\n</ul>\n<p><strong>Choose topics by platform</strong></p>\n<div aria-label=\"Scrollable comparison table\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">Platform or task</th>\n<th scope=\"col\">Prioritise</th>\n<th scope=\"col\">Study later</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">Arm manipulation</th>\n<td>Imitation learning, tactile sensing, MoveIt as a baseline</td>\n<td>SLAM, world models</td>\n</tr>\n<tr>\n<th scope=\"row\">Legged robots / mobile manipulation</th>\n<td>Motion planning, SLAM, proprioception</td>\n<td>VLA leaderboard comparisons</td>\n</tr>\n<tr>\n<th scope=\"row\">Building hardware</th>\n<td>CAN, motors, gearboxes, end effectors</td>\n<td>—</td>\n</tr>\n<tr>\n<th scope=\"row\">Commercial arms (Franka, UR)</th>\n<td>Driver interfaces and latency</td>\n<td>Mechanical design and MCUs</td>\n</tr>\n</tbody>\n</table></div>\n<p>Start with how VLA encoders such as SigLIP and DINOv2 feed the action head. Explore world models and a broader study of computer vision after the first reproducible skill.</p>\n<p>Run an arm in simulation, collect short teleoperation demonstrations, train ACT or Diffusion Policy, then connect the policy to an impedance controller in high-fidelity simulation or on hardware. Add PPO, SAC and VLA once this pipeline is reliable.</p>\n<h3>VLA models and local deployment</h3>\n<p>The notes group models with reported hardware experiments by checkpoint availability and single-GPU feasibility.</p>\n<h3>Models with public checkpoints</h3>\n<p>BF16 weight memory is a starting estimate. Activations and multiple camera inputs add overhead.</p>\n<p>The tables preserve the figures in the supplied notes as a dated reference. Weight estimates, checkpoint sizes, inference latency, chunk rates and servo rates measure different things. Check the exact checkpoint, license, hardware, precision and camera setup before deployment.</p>\n<details class=\"referenceTableDetails\"><summary>View table (17 entries)</summary><div aria-label=\"Scrollable comparison table\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">Model</th>\n<th scope=\"col\">Parameters</th>\n<th scope=\"col\">Hardware examples</th>\n<th scope=\"col\">Local inference</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">Octo</th>\n<td>27M / 93M</td>\n<td>WidowX and other tabletop arms</td>\n<td>Lightweight generalist policy</td>\n</tr>\n<tr>\n<th scope=\"row\">RT-1 / RT-1-X</th>\n<td>35M</td>\n<td>Google mobile manipulator, Bridge</td>\n<td>Public weights. A laptop GPU may suffice</td>\n</tr>\n<tr>\n<th scope=\"row\">SmolVLA</th>\n<td>0.45B</td>\n<td>SO-100 / SO-101</td>\n<td>Consumer GPU or CPU. Real-robot results on accessible arms</td>\n</tr>\n<tr>\n<th scope=\"row\">TinyVLA</th>\n<td>Roughly 70M–1.4B</td>\n<td>Hardware manipulation in the paper</td>\n<td>Roughly 8–16 GB depending on the backbone</td>\n</tr>\n<tr>\n<th scope=\"row\">RDT-1B</th>\n<td>1.2B</td>\n<td>Bimanual ALOHA, onboard RTX 4090</td>\n<td>Around 6 Hz for action chunks with five diffusion steps</td>\n</tr>\n<tr>\n<th scope=\"row\">GR00T N1</th>\n<td>2.2B (N1.5 around 2B)</td>\n<td>Partner humanoids including 1X and Fourier</td>\n<td>Reported at about 64 ms per call for 16 actions on L40</td>\n</tr>\n<tr>\n<th scope=\"row\">π0</th>\n<td>3.3B (PaliGemma 3B and 300M action expert)</td>\n<td>PI arms, ALOHA, DROID Franka</td>\n<td>openpi lists more than 8 GB for inference and an RTX 4090 example. The paper describes actions at up to 50 Hz</td>\n</tr>\n<tr>\n<th scope=\"row\">π0-FAST</th>\n<td>Roughly 3.3B</td>\n<td>Same family, including DROID zero-shot checkpoint</td>\n<td>Autoregressive. The notes estimate roughly 4–5× slower than π0</td>\n</tr>\n<tr>\n<th scope=\"row\">π0.5</th>\n<td>Estimated 3.3–3.6B</td>\n<td>Real kitchens and bedrooms. Mobile and stationary arms</td>\n<td>openpi weights, with memory in the same range as π0</td>\n</tr>\n<tr>\n<th scope=\"row\">GraspVLA</th>\n<td>InternLM2 1.8B, DINOv2, SigLIP and flow action expert. No single total in the notes. Checkpoint about 12.6 GB</td>\n<td>Hardware grasping</td>\n<td>Weights released</td>\n</tr>\n<tr>\n<th scope=\"row\">GO-1</th>\n<td>2.82B</td>\n<td>AgiBot Genie G1. The notes also list Songling, Ark and Franka</td>\n<td>Code and weights released under a non-commercial CC BY-NC-SA license, per the notes</td>\n</tr>\n<tr>\n<th scope=\"row\">Galaxea G0</th>\n<td>G0Plus 3B and G0Tiny 250M for Orin</td>\n<td>Galaxea R1</td>\n<td>250M variant targets edge devices</td>\n</tr>\n<tr>\n<th scope=\"row\">G0.5</th>\n<td>Around 2B, initialised from Qwen3.5-2B</td>\n<td>R1 Lite / R1 Pro, DROID, SO-101</td>\n<td>Notes cite more than 8 GB and recommend a 4090</td>\n</tr>\n<tr>\n<th scope=\"row\">WALL-OSS-0.5</th>\n<td>4B (Qwen2.5-VL 3B plus action branch)</td>\n<td>Reported direct hardware use after pretraining across over 20 configurations</td>\n<td>Code and weights on Hugging Face</td>\n</tr>\n<tr>\n<th scope=\"row\">OpenVLA</th>\n<td>7B</td>\n<td>Franka and other embodiments after fine-tuning</td>\n<td>Around 15 GB in BF16 and about 6 Hz on an RTX 4090</td>\n</tr>\n<tr>\n<th scope=\"row\">OpenVLA-OFT</th>\n<td>7B</td>\n<td>Physical bimanual systems</td>\n<td>Parallel decoding increases throughput. Memory remains in the 7B range</td>\n</tr>\n<tr>\n<th scope=\"row\">CogACT</th>\n<td>7B VLM plus up to roughly 300M DiT</td>\n<td>Physical manipulation in the paper</td>\n<td>Memory similar to OpenVLA</td>\n</tr>\n</tbody>\n</table></div></details>\n<h3>Systems without a standalone public checkpoint in this snapshot</h3>\n<div aria-label=\"Scrollable comparison table\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">Model</th>\n<th scope=\"col\">Parameters</th>\n<th scope=\"col\">Hardware</th>\n<th scope=\"col\">Availability</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">RT-2 / RT-2-X</th>\n<td>5B and 55B</td>\n<td>Google robots</td>\n<td>Weights unreleased. 55B exceeds typical single-GPU capacity</td>\n</tr>\n<tr>\n<th scope=\"row\">Helix</th>\n<td>7B + 80M</td>\n<td>Figure humanoid with two onboard GPUs. System 2 around 7–9 Hz, System 1 at 200 Hz</td>\n<td>Closed weights</td>\n</tr>\n<tr>\n<th scope=\"row\">Gemini Robotics</th>\n<td>Undisclosed, Gemini 2.0 family</td>\n<td>DeepMind hardware, including bimanual and humanoid robots</td>\n<td>The notes describe cloud backbone and local action decoding for the original system</td>\n</tr>\n<tr>\n<th scope=\"row\">π0.6</th>\n<td>No separate count in the notes. Roughly 3B class based on π0</td>\n<td>Physical robot RL at PI</td>\n<td>No standalone openpi checkpoint listed in the notes</td>\n</tr>\n<tr>\n<th scope=\"row\">Hi Robot</th>\n<td>No standalone checkpoint</td>\n<td>Long-horizon hardware tasks at PI</td>\n<td>No independently downloadable model listed</td>\n</tr>\n<tr>\n<th scope=\"row\">ERA-42</th>\n<td>7B + 40M</td>\n<td>RobotEra dexterous hand</td>\n<td>Closed weights</td>\n</tr>\n<tr>\n<th scope=\"row\">GR-3</th>\n<td>About 4B</td>\n<td>ByteDance ByteMini mobile bimanual robot</td>\n<td>Hardware results in the report. Code and weights were not listed as public</td>\n</tr>\n</tbody>\n</table></div>\n<p>For a 24 GB card, the notes shortlist π0, π0.5, RDT-1B, GR00T N1, GO-1 and SmolVLA. For 8–12 GB, start with SmolVLA, Octo or G0Tiny. OpenVLA and CogACT can fit within 24 GB in some setups. Original OpenVLA's reported 6 Hz is relevant to closed-loop timing.</p>\n<h3>World-action models (WAM)</h3>\n<p>WAMs use future observations to learn or generate actions. Some predict video and actions jointly. FastWAM studies whether a policy can benefit from future-prediction training and skip explicit imagination at deployment. Compare joint prediction and action-only inference with the same task, hardware and control timing. <a href=\"https://github.com/AMD-AGI/faster-action-models/blob/main/FastWAM/README.md\" rel=\"noopener noreferrer\" target=\"_blank\">FastWAM implementation</a>.</p>\n<h3>Baselines and VLA systems</h3>\n<p>Start with a baseline that can run end to end on your setup.</p>\n<div aria-label=\"Scrollable comparison table\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">Lightweight baseline</th>\n<th scope=\"col\">Links</th>\n<th scope=\"col\">Why start here</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">ACT (Transformer policy)</th>\n<td><a href=\"https://github.com/tonyzhaozh/act\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a> · <a href=\"https://tonyzhaozh.github.io/aloha/\" rel=\"noopener noreferrer\" target=\"_blank\">主页</a></td>\n<td>A classic imitation learning baseline and a manageable first reproduction</td>\n</tr>\n<tr>\n<th scope=\"row\">Diffusion Policy</th>\n<td><a href=\"https://github.com/real-stanford/diffusion_policy\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>Diffusion action generation represents multiple plausible actions</td>\n</tr>\n<tr>\n<th scope=\"row\">DP3 (3D Diffusion Policy)</th>\n<td><a href=\"https://github.com/YanjieZe/3D-Diffusion-Policy\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>Adds point clouds for tasks with more complex geometry</td>\n</tr>\n</tbody>\n</table></div>\n<p>Public generalist checkpoints expand the list of baselines. Compare fine-tuning a pretrained model with training a smaller policy from scratch.</p>\n<div aria-label=\"Scrollable comparison table\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">Public foundation model</th>\n<th scope=\"col\">Links</th>\n<th scope=\"col\">Notes</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">π0 / π0.5 / π0-FAST</th>\n<td><a href=\"https://github.com/Physical-Intelligence/openpi\" rel=\"noopener noreferrer\" target=\"_blank\">openpi</a></td>\n<td>Reference implementations in openpi. π0 and π0.5 use flow matching, while FAST uses autoregressive action tokens. Check the license for the artifact</td>\n</tr>\n<tr>\n<th scope=\"row\">GR00T N1.7</th>\n<td><a href=\"https://github.com/NVIDIA/Isaac-GR00T\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>NVIDIA's cross-embodiment family includes whole-body work. Check code and checkpoint licenses separately</td>\n</tr>\n<tr>\n<th scope=\"row\">RDT2</th>\n<td><a href=\"https://arxiv.org/abs/2602.03310\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a> · <a href=\"https://github.com/thu-ml/RDT2\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>Tsinghua reports zero-shot deployment on unseen embodiments after training on large-scale handheld UMI data</td>\n</tr>\n<tr>\n<th scope=\"row\">WALL-OSS</th>\n<td><a href=\"https://arxiv.org/abs/2605.30877\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a> · <a href=\"https://github.com/X-Square-Robot/wall-x\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>Vision-language and action experts. Check the release license</td>\n</tr>\n<tr>\n<th scope=\"row\">X-VLA</th>\n<td><a href=\"https://github.com/2toinf/X-VLA\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>0.9B baseline for smaller compute budgets</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>RL post-training</strong> lets a policy learn from its own rollouts. Standard PPO needs action log probabilities, which many flow-based policies do not readily expose. DSRL optimises the initial noise. <a href=\"https://arxiv.org/abs/2605.25477\" rel=\"noopener noreferrer\" target=\"_blank\">EXPO-FT</a> and <a href=\"https://arxiv.org/abs/2602.21633\" rel=\"noopener noreferrer\" target=\"_blank\">SC-VLA</a> study residual or selectively applied corrections with critics. <a href=\"https://arxiv.org/abs/2607.06262\" rel=\"noopener noreferrer\" target=\"_blank\">OTQL</a> recasts Q learning using optimal transport. The guide discusses RECAP in <a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#vla\" rel=\"noopener noreferrer\" target=\"_blank\">(5.4) 的 RECAP</a>.</p>\n<h3>Vision-language-action models</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#5-vision-language-action-models--vla-%E6%A8%A1%E5%9E%8B\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<p>Vision-language-action models extend visual and linguistic inputs to executable actions or action sequences. The action representation can encode continuous controls or trajectories as tokens or latents. The head may use autoregression, diffusion or flows.</p>\n<p>Compare three design choices in practice.</p>\n<ul>\n<li>Action representation and quantisation, including tokenisers, FAST and latent actions</li>\n<li>Alignment across real, simulated or synthetic data, tasks and robot embodiments</li>\n<li>System structure, including end-to-end policies, hierarchical systems, planners and world models</li>\n</ul>\n<h3>References and surveys</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#50-%E5%8F%82%E8%80%83%E4%B8%8E%E7%BB%BC%E8%BF%B0\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<div aria-label=\"Scrollable comparison table\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">Type</th>\n<th scope=\"col\">Resource</th>\n<th scope=\"col\">Links</th>\n<th scope=\"col\">Notes</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">Blog</th>\n<td>Thoughts on vision-language-action for embodied intelligence</td>\n<td><a href=\"https://zhuanlan.zhihu.com/p/9880769870\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">Blog</th>\n<td>Embodied VLA questions and answers</td>\n<td><a href=\"https://www.zhihu.com/question/655570660/answer/87040917575\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">Survey</th>\n<td>Data perspective on datasets, benchmarks and data engines</td>\n<td><a href=\"https://arxiv.org/abs/2604.23001\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/ziyaow1010/vla-datasets-benchmarks\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>April 2026. Covers data infrastructure</td>\n</tr>\n<tr>\n<th scope=\"row\">Survey</th>\n<td>VLA through the lens of action tokenisation</td>\n<td><a href=\"https://arxiv.org/abs/2507.01925\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/Psi-Robot/Awesome-VLA-Papers\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2 July 2025</td>\n</tr>\n<tr>\n<th scope=\"row\">Survey</th>\n<td>VLA for Embodied AI Survey</td>\n<td><a href=\"https://arxiv.org/abs/2405.14093\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2024.11.28</td>\n</tr>\n</tbody>\n</table></div>\n<h3>Classic work by direction</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#51-%E7%BB%8F%E5%85%B8%E5%B7%A5%E4%BD%9C\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<p>Expand the table to browse papers by approach.</p>\n<p><strong>Classic VLA papers by direction</strong></p>\n<details class=\"referenceTableDetails\"><summary>View table (22 entries)</summary><div aria-label=\"Scrollable comparison table\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">Approach</th>\n<th scope=\"col\">Work</th>\n<th scope=\"col\">Links</th>\n<th scope=\"col\">Institution</th>\n<th scope=\"col\">Date</th>\n<th scope=\"col\">Notes</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>RT-1</td>\n<td><a href=\"https://arxiv.org/abs/2212.06817\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td></td>\n<td></td>\n<td>Starting point of the RT series</td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>RT-2</td>\n<td><a href=\"https://robotics-transformer2.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://arxiv.org/abs/2307.15818\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Google DeepMind</td>\n<td>2023.07</td>\n<td>55B</td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>RT-Trajectory</td>\n<td><a href=\"https://arxiv.org/pdf/2311.01977\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>GDM / UCSD / Stanford</td>\n<td>2023.11</td>\n<td>Trajectory outputs</td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>AUTORT</td>\n<td><a href=\"https://arxiv.org/abs/2401.12963\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Google DeepMind</td>\n<td>2024.01</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>RoboFlamingo</td>\n<td><a href=\"https://arxiv.org/abs/2311.01378\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/roboflamingo\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>ByteDance / THU</td>\n<td>2024.02</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>OpenVLA</td>\n<td><a href=\"https://arxiv.org/pdf/2406.09246\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/openvla\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Stanford</td>\n<td>2024.06</td>\n<td>7B</td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>TinyVLA</td>\n<td><a href=\"https://arxiv.org/abs/2409.12514\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Shanghai University</td>\n<td>2024.11</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">Autoregressive</th>\n<td>TraceVLA</td>\n<td><a href=\"https://arxiv.org/pdf/2412.10345\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/umd-huang-lab/tracevla\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Microsoft</td>\n<td>2024.12</td>\n<td>Visual trace input</td>\n</tr>\n<tr>\n<th scope=\"row\">Diffusion / Flow</th>\n<td>Octo</td>\n<td><a href=\"https://arxiv.org/pdf/2405.12213\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://octo-models.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Stanford / Berkeley</td>\n<td>2024.05</td>\n<td>Octo-base 93M</td>\n</tr>\n<tr>\n<th scope=\"row\">Diffusion / Flow</th>\n<td>π0</td>\n<td><a href=\"https://arxiv.org/pdf/2410.24164\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/Physical-Intelligence/openpi\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Stanford / PI</td>\n<td></td>\n<td>3.3B, flow matching</td>\n</tr>\n<tr>\n<th scope=\"row\">Diffusion / Flow</th>\n<td>CogACT</td>\n<td><a href=\"https://arxiv.org/pdf/2411.19650\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/microsoft/CogACT.git\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>THU / MSRA</td>\n<td>2024.11</td>\n<td>7B</td>\n</tr>\n<tr>\n<th scope=\"row\">Diffusion / Flow</th>\n<td>Diffusion-VLA</td>\n<td><a href=\"https://arxiv.org/abs/2412.03293\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>East China Normal University and collaborators</td>\n<td>2024.12</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">3D Vision</th>\n<td>3D-VLA</td>\n<td><a href=\"https://arxiv.org/pdf/2403.09631\" rel=\"noopener noreferrer\" target=\"_blank\">link</a>｜<a href=\"https://github.com/UMass-Foundation-Model/3D-VLA/tree/main\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>UMass</td>\n<td>2024.03</td>\n<td>3D-based LLM</td>\n</tr>\n<tr>\n<th scope=\"row\">3D Vision</th>\n<td>SpatialVLA</td>\n<td><a href=\"https://arxiv.org/pdf/2501.15830\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/SpatialVLA/SpatialVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Shanghai AI Lab</td>\n<td>2025.01</td>\n<td>Adaptive Action Grid</td>\n</tr>\n<tr>\n<th scope=\"row\">VLA-related</th>\n<td>FAST (π0)</td>\n<td><a href=\"https://arxiv.org/abs/2501.09747\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a> · <a href=\"https://github.com/Physical-Intelligence/openpi\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>Stanford / Berkeley / PI</td>\n<td>2025.01</td>\n<td>Action tokeniser</td>\n</tr>\n<tr>\n<th scope=\"row\">VLA-related</th>\n<td>RLDG</td>\n<td><a href=\"https://generalist-distillation.github.io/static/high_performance_generalist.pdf\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Berkeley</td>\n<td>2024.12</td>\n<td>Use RL to generate strong demonstrations for distillation</td>\n</tr>\n<tr>\n<th scope=\"row\">VLA-related</th>\n<td>BYO-VLA</td>\n<td><a href=\"https://arxiv.org/abs/2410.01971\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/irom-princeton/byovla\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Princeton</td>\n<td>2024.10</td>\n<td>Runtime image intervention</td>\n</tr>\n<tr>\n<th scope=\"row\">New settings</th>\n<td>RDT-1B (bimanual)</td>\n<td><a href=\"https://arxiv.org/pdf/2410.07864\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/thu-ml/RoboticsDiffusionTransformer\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Tsinghua</td>\n<td></td>\n<td>Diffusion action head</td>\n</tr>\n<tr>\n<th scope=\"row\">New settings</th>\n<td>QUAR-VLA (quadruped)</td>\n<td><a href=\"https://arxiv.org/pdf/2312.14457\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Westlake / Zhejiang University</td>\n<td>2025.02.04</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">New settings</th>\n<td>CoVLA (driving)</td>\n<td><a href=\"https://arxiv.org/abs/2408.10845\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://turingmotors.github.io/covla-ad/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Turing</td>\n<td>2024.12</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">New settings</th>\n<td>Mobility-VLA (navigation)</td>\n<td><a href=\"https://arxiv.org/pdf/2407.07775\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Google DeepMind</td>\n<td>2024.07</td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">New settings</th>\n<td>NaVILA (legged navigation)</td>\n<td><a href=\"https://arxiv.org/pdf/2412.04453\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://navila-bot.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>UCSD</td>\n<td>2024.12</td>\n<td></td>\n</tr>\n</tbody>\n</table></div></details>\n<h3>Hierarchical and dual-system VLA</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#52-%E5%88%86%E5%B1%82%E5%8F%8C%E7%B3%BB%E7%BB%9F-vla-\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<p>Dual-system policies became a prominent design in 2025.\n<strong>System 2</strong> handles interpretation and planning at a slower rate, often with a VLM or LLM. It produces language, symbols or latent representations.\n<strong>System 1</strong> uses the intermediate representation to produce continuous actions at a higher rate.\nSeparating reasoning and control can help with long tasks, interpretability, engineering constraints and safety checks.</p>\n<div aria-label=\"Scrollable comparison table\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">Dimension</th>\n<th scope=\"col\">What to compare</th>\n<th scope=\"col\">Examples</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">Architecture</th>\n<td>Single or dual model</td>\n<td>Hi Robot (VLM + VLA) versus a single-policy π configuration</td>\n</tr>\n<tr>\n<th scope=\"row\">Communication</th>\n<td>Instructions, subgoals or latents</td>\n<td>The granularity affects controllability and generalisation</td>\n</tr>\n<tr>\n<th scope=\"row\">Data</th>\n<td>Real, simulated or synthetic</td>\n<td>Data composition affects robustness</td>\n</tr>\n<tr>\n<th scope=\"row\">Evaluation</th>\n<td>Frequency, task horizon and embodiment</td>\n<td>Humanoid, mobile manipulation and long-horizon tasks</td>\n</tr>\n</tbody>\n</table></div>\n<p>Industrial systems also emphasise deployment and end-to-end operation.</p>\n<details class=\"referenceTableDetails\"><summary>View table (10 entries)</summary><div aria-label=\"Scrollable comparison table\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">System</th>\n<th scope=\"col\">Links</th>\n<th scope=\"col\">Date</th>\n<th scope=\"col\">Notes</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">Figure Helix</th>\n<td><a href=\"https://www.figure.ai/news/helix\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.02.20</td>\n<td>Full upper-body control</td>\n</tr>\n<tr>\n<th scope=\"row\">AgiBot GO-1</th>\n<td><a href=\"https://www.zhiyuan-robot.com/article/189/detail/56.html\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.03.10</td>\n<td>ViLLA combines a VLM and MoE for vision-language-latent-action</td>\n</tr>\n<tr>\n<th scope=\"row\">Physical Intelligence (openpi)</th>\n<td><a href=\"https://github.com/Physical-Intelligence/openpi\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<th scope=\"row\">π0.5</th>\n<td><a href=\"https://arxiv.org/abs/2504.16054\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.04.22</td>\n<td>High-level task decomposition and low-level execution in a single model</td>\n</tr>\n<tr>\n<th scope=\"row\">Hi Robot</th>\n<td><a href=\"https://arxiv.org/abs/2502.19417\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.02.26</td>\n<td>VLM reasoning with VLA execution</td>\n</tr>\n<tr>\n<th scope=\"row\">NVIDIA GR00T N1</th>\n<td><a href=\"https://github.com/NVIDIA/Isaac-GR00T\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a> · <a href=\"https://arxiv.org/abs/2503.14734\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a></td>\n<td>2025.03.27</td>\n<td>2B class, whole-body control and deployment</td>\n</tr>\n<tr>\n<th scope=\"row\">Psi-R1 (PsiBot)</th>\n<td><a href=\"https://www.jiqizhixin.com/articles/2025-03-03-9\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.04.27</td>\n<td>Hierarchical VLA with RL and test-time scaling</td>\n</tr>\n<tr>\n<th scope=\"row\">Gemini Robotics</th>\n<td><a href=\"https://arxiv.org/pdf/2503.20020\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.03.25</td>\n<td>50 Hz</td>\n</tr>\n<tr>\n<th scope=\"row\">Gemini Robotics on-device</th>\n<td><a href=\"https://deepmind.google/discover/blog/gemini-robotics-on-device-brings-ai-to-local-robotic-devices/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>2025.06.24</td>\n<td>On-device deployment</td>\n</tr>\n<tr>\n<th scope=\"row\">Gemini Robotics family</th>\n<td><a href=\"https://deepmind.google/models/gemini-robotics/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Updated over time</td>\n<td>See Gemini Robotics 2 below</td>\n</tr>\n</tbody>\n</table></div></details>\n<h3>Representative work from 2025</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#53-2025-%E5%B9%B4%E4%BB%A3%E8%A1%A8%E5%B7%A5%E4%BD%9C\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<p><strong>Representative work from 2025</strong></p>\n<details class=\"referenceTableDetails\"><summary>View table (16 entries)</summary><div aria-label=\"Scrollable comparison table\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">Work</th>\n<th scope=\"col\">Links</th>\n<th scope=\"col\">Institutions</th>\n<th scope=\"col\">Date</th>\n<th scope=\"col\">Focus</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">VQ-VLA</th>\n<td><a href=\"https://arxiv.org/pdf/2507.01016\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/xiaoxiao0406/VQ-VLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Shanghai AI Lab and collaborators</td>\n<td>2025.07.01</td>\n<td>VQ action tokeniser</td>\n</tr>\n<tr>\n<th scope=\"row\">WorldVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2506.21539\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/alibaba-damo-academy/WorldVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Alibaba DAMO Academy and collaborators</td>\n<td>2025.06.21</td>\n<td>Unifies VLA and world modelling</td>\n</tr>\n<tr>\n<th scope=\"row\">BridgeVLA</th>\n<td><a href=\"https://arxiv.org/abs/2506.07961\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/BridgeVLA/BridgeVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>CASIA / ByteDance Seed and collaborators</td>\n<td>2025.06.07</td>\n<td>Aligns 3D with 2D</td>\n</tr>\n<tr>\n<th scope=\"row\">TrackVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2505.23189\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/wsakobe/TrackVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Peking University and collaborators</td>\n<td>2025.05.29</td>\n<td>Real-time detection and navigation</td>\n</tr>\n<tr>\n<th scope=\"row\">OneTwoVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2505.11917\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/Fanqi-Lin/OneTwoVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Tsinghua and collaborators</td>\n<td>2025.05.17</td>\n<td>Coordinates reasoning and execution</td>\n</tr>\n<tr>\n<th scope=\"row\">UniVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2505.06111\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/OpenDriveLab/UniVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>HKU and collaborators</td>\n<td>2025.05.09</td>\n<td>Latent action representation</td>\n</tr>\n<tr>\n<th scope=\"row\">MoManipVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2503.13446\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://gary3410.github.io/momanipVLA/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>BUPT / NTU and collaborators</td>\n<td>2025.03.17</td>\n<td>Mobile manipulation</td>\n</tr>\n<tr>\n<th scope=\"row\">TLA</th>\n<td><a href=\"https://arxiv.org/pdf/2503.08548\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://sites.google.com/view/tactile-language-action/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Samsung and collaborators</td>\n<td>2025.03.11</td>\n<td>Tactile modality</td>\n</tr>\n<tr>\n<th scope=\"row\">PointVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2503.07511\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://pointvla.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Midea and collaborators</td>\n<td>2025.03.10</td>\n<td>Point clouds for fine-tuning 2D VLA</td>\n</tr>\n<tr>\n<th scope=\"row\">SafeVLA</th>\n<td><a href=\"https://arxiv.org/abs/2503.03480\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/PKU-Alignment/SafeVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Peking University</td>\n<td>2025.03.05</td>\n<td>Safety alignment</td>\n</tr>\n<tr>\n<th scope=\"row\">HybridVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2503.10631\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/PKU-HMI-Lab/Hybrid-VLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Peking University</td>\n<td>2025.03.17</td>\n<td>Diffusion and autoregression</td>\n</tr>\n<tr>\n<th scope=\"row\">DexVLA</th>\n<td><a href=\"https://arxiv.org/pdf/2502.05855\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/juruobenruo/DexVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Midea / Southeast University</td>\n<td>2025.02.09</td>\n<td>Multiple action heads</td>\n</tr>\n<tr>\n<th scope=\"row\">DexGraspVLA</th>\n<td><a href=\"https://arxiv.org/abs/2502.20900\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/Psi-Robot/DexGraspVLA\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Peking University</td>\n<td>2025.02.28</td>\n<td>Dexterous grasping</td>\n</tr>\n<tr>\n<th scope=\"row\">UP-VLA</th>\n<td><a href=\"https://arxiv.org/pdf/2501.18867\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Tsinghua</td>\n<td>2025.02.03</td>\n<td>Prediction as an auxiliary objective</td>\n</tr>\n<tr>\n<th scope=\"row\">UniAct</th>\n<td><a href=\"https://arxiv.org/abs/2501.10105\" rel=\"noopener noreferrer\" target=\"_blank\">link</a> · <a href=\"https://github.com/2toinf/UniAct\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>Tsinghua</td>\n<td></td>\n<td>Shared action space</td>\n</tr>\n<tr>\n<th scope=\"row\">CoT-VLA</th>\n<td><a href=\"https://arxiv.org/pdf/2503.22020\" rel=\"noopener noreferrer\" target=\"_blank\">link</a></td>\n<td>NVIDIA / Stanford</td>\n<td></td>\n<td>Chain-of-thought in VLA</td>\n</tr>\n</tbody>\n</table></div></details>\n<h3>2026 developments</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#54-2026-%E8%BF%9B%E5%B1%95-\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<p>Classify action models by how they generate actions and which signals they use.</p>\n<div aria-label=\"Scrollable comparison table\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">Family</th>\n<th scope=\"col\">Action generation</th>\n<th scope=\"col\">Intuition</th>\n<th scope=\"col\">Examples</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">VLA (Vision-Language-Action)</th>\n<td>Vision and language map to actions</td>\n<td>Act on what the robot sees and the instruction it receives</td>\n<td>π0 / π0.5, GR00T N1, RDT-1B, OpenVLA</td>\n</tr>\n<tr>\n<th scope=\"row\">VA (Vision-Action)</th>\n<td>Visual observations without language conditioning in the examples here</td>\n<td>Useful for fixed tasks with a smaller policy</td>\n<td>ACT and Diffusion Policy variants</td>\n</tr>\n<tr>\n<th scope=\"row\">WAM (World-Action Model)</th>\n<td>Uses future prediction to train or generate actions. Inference can predict jointly or emit actions alone</td>\n<td>Anticipate possible outcomes</td>\n<td>WorldVLA, FastWAM, X-WAM</td>\n</tr>\n<tr>\n<th scope=\"row\">Memory-augmented policy</th>\n<td>Maintains history across timesteps</td>\n<td>Remember where the lid was placed</td>\n<td>π0.6-MEM / π0.7, RMBench for evaluation</td>\n</tr>\n</tbody>\n</table></div>\n<p>Whole-body control (WBC) extends beyond the end effector to the torso, legs and head. See the guide's <a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/control.md#wbc\" rel=\"noopener noreferrer\" target=\"_blank\">控制篇 (4) 全身控制</a> chapter. Gemini Robotics 2 uses “whole-body intelligence” for policies spanning planning and whole-body motion.</p>\n<p>These families overlap. To locate a paper in this landscape, check the action representation, language conditioning and whether the policy explicitly predicts the future.</p>\n<h3>Four directions in active development</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#%E5%9B%9B%E4%B8%AA%E6%AD%A3%E5%9C%A8%E5%8F%91%E7%94%9F%E7%9A%84%E5%8F%98%E5%8C%96\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<p><strong>Learning from experience.</strong> In <a href=\"https://arxiv.org/abs/2511.14759\" rel=\"noopener noreferrer\" target=\"_blank\">RECAP</a>, π*0.6 mixes demonstrations, autonomous rollouts and human corrections. Advantage conditioning works around the lack of readily accessible action log probabilities for flow policies. The report measures roughly doubled throughput and halved failure rates on tasks such as folding clothes, assembling boxes and making coffee. Related examples include Hy-Embodied-0.5-VLA with <a href=\"https://wuyeyexvnainai.github.io/flowpro/\" rel=\"noopener noreferrer\" target=\"_blank\">FlowPRO</a> and RL post-training for LingBot-VLA.</p>\n<p><strong>Memory.</strong> π0.6-MEM and <a href=\"https://arxiv.org/abs/2604.15483\" rel=\"noopener noreferrer\" target=\"_blank\">π0.7</a> compress frame history spatiotemporally into a fixed number of tokens. Hy-Embodied-0.5-VLA also uses a compact multi-frame history encoder. <a href=\"https://rmbench.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">RMBench</a> evaluates tasks that depend on memory.</p>\n<p><strong>Future prediction in the policy.</strong> <a href=\"https://arxiv.org/abs/2607.04988\" rel=\"noopener noreferrer\" target=\"_blank\">InternVLA-A1.5</a> learns foresight tokens supervised by a frozen video model and drops the video branch at inference to manage latency. The notes connect NVIDIA GR00T N2 to DreamZero's world-action framework.</p>\n<p><strong>From tabletop tasks to whole-body control.</strong> In July 2026, <a href=\"https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/\" rel=\"noopener noreferrer\" target=\"_blank\">Gemini Robotics 2</a> described humanoid control from feet to fingertips. It separates motion control (VLA), embodied reasoning and coordination (ER 2), and local deployment (On-Device 2).</p>\n<p>The <a href=\"https://arxiv.org/abs/2604.23001\" rel=\"noopener noreferrer\" target=\"_blank\">数据视角的 VLA 综述</a> argues for designing data pipelines and evaluation protocols together. Model architecture, data quality and credible evaluation all affect progress.</p>\n<h3>Representative work from late 2025 and 2026</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#%E4%BB%A3%E8%A1%A8%E5%B7%A5%E4%BD%9C2025-%E6%9C%AB--2026\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<details class=\"referenceTableDetails\"><summary>View table (11 entries)</summary><div aria-label=\"Scrollable comparison table\" class=\"referenceTableScroll\" role=\"region\" tabindex=\"0\"><table class=\"articleTable referenceTable\">\n<thead>\n<tr>\n<th scope=\"col\">Work</th>\n<th scope=\"col\">Links</th>\n<th scope=\"col\">Institutions</th>\n<th scope=\"col\">Date</th>\n<th scope=\"col\">Focus</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<th scope=\"row\">VLAct</th>\n<td><a href=\"https://arxiv.org/abs/2608.27550\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a> · <a href=\"https://github.com/starVLA/VLAct\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a> · <a href=\"https://starvla.github.io/VLAct/\" rel=\"noopener noreferrer\" target=\"_blank\">主页</a></td>\n<td>CUHK / HKUST / SmartMore</td>\n<td>2026.08</td>\n<td>Representation-driven continued pretraining with public data and 16 GPUs</td>\n</tr>\n<tr>\n<th scope=\"row\">Gemini Robotics 2</th>\n<td><a href=\"https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/\" rel=\"noopener noreferrer\" target=\"_blank\">blog</a></td>\n<td>Google DeepMind</td>\n<td>2026.07</td>\n<td>Whole-body intelligence split across VLA, ER and on-device models</td>\n</tr>\n<tr>\n<th scope=\"row\">InternVLA-A1.5</th>\n<td><a href=\"https://arxiv.org/abs/2607.04988\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a> · <a href=\"https://github.com/InternRobotics/InternVLA-A-series\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>Shanghai AI Lab</td>\n<td>2026.07</td>\n<td>Foresight tokens supervised by a video-generation model</td>\n</tr>\n<tr>\n<th scope=\"row\">Hy-Embodied-0.5-VLA</th>\n<td><a href=\"https://arxiv.org/abs/2606.14409\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a> · <a href=\"https://github.com/Tencent-Hunyuan/Hy-Embodied-0.5-VLA\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>Tencent Hunyuan</td>\n<td>2026.06</td>\n<td>UMI data at the ten-thousand-hour scale, memory and RL post-training</td>\n</tr>\n<tr>\n<th scope=\"row\">π0.7</th>\n<td><a href=\"https://arxiv.org/abs/2604.15483\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a></td>\n<td>Physical Intelligence</td>\n<td>2026.04</td>\n<td>Controllable generalist, memory and multimodal context conditioning</td>\n</tr>\n<tr>\n<th scope=\"row\">Xiaomi-Robotics-0</th>\n<td><a href=\"https://arxiv.org/abs/2602.12684\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a> · <a href=\"https://github.com/XiaomiRobotics/Xiaomi-Robotics-0\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>Xiaomi</td>\n<td>2026.02</td>\n<td>4.7B real-time policy with released weights and post-training code</td>\n</tr>\n<tr>\n<th scope=\"row\">LingBot-VLA</th>\n<td><a href=\"https://arxiv.org/abs/2601.18692\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a> · <a href=\"https://github.com/Robbyant/lingbot-vla\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>Robbyant</td>\n<td>2026.01</td>\n<td>Pretraining on 20,000 hours of multi-embodiment hardware data, with GM-100</td>\n</tr>\n<tr>\n<th scope=\"row\">UnifoLM-VLA-0</th>\n<td><a href=\"https://github.com/unitreerobotics/unifolm-vla\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>Unitree</td>\n<td>2026.01</td>\n<td>Humanoid manipulation and continued pretraining for spatial semantics</td>\n</tr>\n<tr>\n<th scope=\"row\">InternVLA-A1</th>\n<td><a href=\"https://arxiv.org/abs/2601.02456\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a> · <a href=\"https://github.com/InternRobotics/InternVLA-A-series\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>Shanghai AI Lab</td>\n<td>2026.01</td>\n<td>Joint objectives for future visual states and actions</td>\n</tr>\n<tr>\n<th scope=\"row\">π*0.6 (RECAP)</th>\n<td><a href=\"https://arxiv.org/abs/2511.14759\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a> · <a href=\"https://www.pi.website/blog/pistar06\" rel=\"noopener noreferrer\" target=\"_blank\">blog</a></td>\n<td>Physical Intelligence</td>\n<td>2025.11</td>\n<td>RL with demonstrations, rollouts and corrections. Reported doubled throughput</td>\n</tr>\n<tr>\n<th scope=\"row\">GR00T N1.7 / N2</th>\n<td><a href=\"https://github.com/NVIDIA/Isaac-GR00T\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></td>\n<td>NVIDIA</td>\n<td>2026</td>\n<td>Early access for N1.7, world-action direction for N2 in the notes</td>\n</tr>\n</tbody>\n</table></div></details>\n<h3>More demanding evaluation</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide/blob/main/topics/algorithm.md#%E8%AF%84%E6%B5%8B%E6%AD%A3%E5%9C%A8%E5%8F%98%E4%B8%A5\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<p>Established benchmark scores can saturate or reflect familiarity with the benchmark. <a href=\"https://arxiv.org/abs/2510.13626\" rel=\"noopener noreferrer\" target=\"_blank\">LIBERO-Plus</a> adds seven perturbation categories and five difficulty levels across more than ten thousand tasks. <a href=\"https://arxiv.org/abs/2512.22539\" rel=\"noopener noreferrer\" target=\"_blank\">VLA-Arena</a> adds dynamic scenarios and safety constraints, and <a href=\"https://robodojo-benchmark.com/leaderboard\" rel=\"noopener noreferrer\" target=\"_blank\">RoboDojo</a> provides another simulation comparison. For hardware, <a href=\"https://robo-arena.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">RoboArena</a> pools blinded pairwise comparisons from evaluators selecting their own settings (<a href=\"https://arxiv.org/abs/2506.18123\" rel=\"noopener noreferrer\" target=\"_blank\">论文</a>). For a project, report simulation results alongside hardware tests or an independent evaluation where possible.</p>\n<p>Start with ACT or Diffusion Policy and run collection, training and simulation evaluation end to end. Use the guide's practical tutorials to learn the data format, action dimensions and metrics before reading generalist-model papers.</p>\n<p><a href=\"https://github.com/huggingface/lerobot\" rel=\"noopener noreferrer\" target=\"_blank\">LeRobot</a> provides a shared data format and training implementations. <a href=\"https://github.com/XPolicyLab/XPolicyLab\" rel=\"noopener noreferrer\" target=\"_blank\">XPolicyLab</a> offers a common deployment interface for cross-policy evaluation.</p>\n<p><strong>Project takeaway</strong>\nStart with ACT or Diffusion Policy. Fine-tune a public foundation model from the π, GR00T or InternVLA-A families as appropriate. Invest in data quality, RL post-training where justified, and a transparent evaluation protocol.</p>\n<h3>Reading and community resources</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#-3-useful-info--%E6%9C%89%E5%88%A9%E4%BA%8E%E6%90%AD%E5%BB%BA%E8%AE%A4%E7%9F%A5%E7%9A%84%E8%B5%84%E6%96%99\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<p>These resources introduce the field, its communities and research directions before deeper study of algorithms, systems and hardware.</p>\n<h3>Overviews and methodology</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#31-%E6%96%B9%E5%90%91%E6%80%A7%E4%B8%8E%E6%96%B9%E6%B3%95%E8%AE%BA%E8%B5%84%E6%96%99\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<ul>\n<li>Embodied AI technical roadmap (Yunlong Dong) · <a href=\"https://www.bilibili.com/video/BV1d5ukedEsi\" rel=\"noopener noreferrer\" target=\"_blank\">bilibili</a></li>\n<li>Stanford introduction to robotics · <a href=\"https://www.bilibili.com/video/BV17T421k78T\" rel=\"noopener noreferrer\" target=\"_blank\">bilibili</a></li>\n<li>Cyber Nachos, systems and engineering · <a href=\"https://cybernachos.github.io/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n</ul>\n<h3>Community, wikis and media</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#32-%E7%A4%BE%E5%8C%BA%E4%B8%8E%E8%87%AA%E5%AA%92%E4%BD%93%E9%95%BF%E6%9C%9F%E8%B7%9F%E8%BF%9B%E4%BB%B7%E5%80%BC%E9%AB%98\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<p><strong>Chinese WeChat accounts</strong>\n石麻日记, Lumina 具身智能, 机器之心, 新智元, 量子位, 具身智能研究室, 具身纪元, Human Five, Xbot 具身知识库, 具身智能之心, 自动驾驶之心, 3D 视觉工坊, 将门创投, RLCN 强化学习研究, CVHub</p>\n<p><strong>Chinese Xiaohongshu accounts</strong>\nWhynotTV, TianxingChen (陈天行), 穆尧_YaoMarkMu, 许华哲 Harry, 周博宇, 高飞, 李弘扬, 朱政, 丁琰, YY 硕, Mango-Man, RHOSLab #PI-李永露, 正合时宜, 心言任永亮, York Yang-Dyna Robotics, 哲伦班长, 吴翼, 丁文超, 陈思衡, 韩晓光, 梁俊卫</p>\n<p>A Xiaohongshu scholar AMA gathered researchers in embodied AI and robotics. See <a href=\"https://www.pingwest.com/a/308126\" rel=\"noopener noreferrer\" target=\"_blank\">精华实录</a> for the event highlights.</p>\n<p><strong>Community wikis</strong></p>\n<ul>\n<li>Simulately, community-maintained simulator wiki · <a href=\"https://simulately.wiki/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n<li>巨神研习社 · <a href=\"http://www.jushenyanxishe.com/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n</ul>\n<p><strong>English newsletters, media and podcasts</strong></p>\n<ul>\n<li>Import AI (Jack Clark), policy and industry · <a href=\"https://jack-clark.net/\" rel=\"noopener noreferrer\" target=\"_blank\">newsletter</a></li>\n<li>The Batch (DeepLearning.AI), accessible surveys and news · <a href=\"https://www.deeplearning.ai/the-batch/\" rel=\"noopener noreferrer\" target=\"_blank\">newsletter</a></li>\n<li>Ahead of AI (Sebastian Raschka), training and implementation · <a href=\"https://magazine.sebastianraschka.com/\" rel=\"noopener noreferrer\" target=\"_blank\">newsletter</a></li>\n<li>Humanoid Daily, industry updates · <a href=\"https://johnkoetsier.com/humanoid-daily/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a> · Machine Dawn · <a href=\"https://machinedawn.ai/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n<li>IEEE Spectrum Robotics · <a href=\"https://spectrum.ieee.org/topic/robotics/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a> · The Robot Report, business and supply chains · <a href=\"https://www.therobotreport.com/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n<li>TWIML AI Podcast · <a href=\"https://twimlai.com/podcast/twimlai/\" rel=\"noopener noreferrer\" target=\"_blank\">podcast</a> · The Robot Brains, hosted by Pieter Abbeel · <a href=\"https://www.therobotbrains.ai/\" rel=\"noopener noreferrer\" target=\"_blank\">podcast</a></li>\n</ul>\n<h3>Labs and academic community</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#33-%E5%AE%9E%E9%AA%8C%E5%AE%A4%E4%B8%8E%E5%AD%A6%E6%9C%AF%E7%94%9F%E6%80%81\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<ul>\n<li>Robotics laboratory roundups · <a href=\"https://zhuanlan.zhihu.com/p/682671294?utm_psn=1782122763157188608\" rel=\"noopener noreferrer\" target=\"_blank\">zhihu link1</a> · <a href=\"https://zhuanlan.zhihu.com/p/682692024?utm_psn=1782122945184796672\" rel=\"noopener noreferrer\" target=\"_blank\">zhihu link2</a></li>\n<li>Highly cited Chinese researchers in embodied intelligence · <a href=\"https://github.com/Will-Gao/Embodied_Intelligence\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Lumina embodied AI community · <a href=\"https://lumina-embodied.ai/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n</ul>\n<h3>Conferences and journals</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#34-%E9%AB%98%E8%B4%A8%E9%87%8F%E4%BC%9A%E8%AE%AE%E4%B8%8E%E6%9C%9F%E5%88%8A%E8%AE%BA%E6%96%87%E6%A3%80%E7%B4%A2%E6%97%B6%E9%87%8D%E7%82%B9%E5%85%B3%E6%B3%A8\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<p><strong>Robotics</strong> · Science Robotics, TRO, IJRR, JFR, RSS, RAL, IROS, ICRA, CoRL</p>\n<p><strong>Computer vision</strong> · CVPR, ICCV, ECCV. <strong>Machine learning</strong> · NeurIPS, ICML, ICLR. <strong>AI and NLP</strong> · AAAI, ACL.</p>\n<h3>Paper lists</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#35-%E8%AE%BA%E6%96%87%E5%88%97%E8%A1%A8%E9%95%BF%E6%9C%9F%E8%B7%9F%E8%BF%9B%E7%A0%94%E7%A9%B6%E8%BF%9B%E5%B1%95%E4%B8%8E%E9%80%89%E9%A2%98%E8%B0%83%E7%A0%94\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<ul>\n<li>Awesome Humanoid Robot Learning（Yanjie Ze）：<a href=\"https://github.com/YanjieZe/awesome-humanoid-robot-learning\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Paper Reading List（DeepTimber Community）：<a href=\"https://github.com/DeepTimber-Robot-Lab/Paper-Reading-List\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Paper List（Yanjie Ze）：<a href=\"https://github.com/YanjieZe/Paper-List\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>RoboScholar / Embodied AI Paper List（Tianxing Chen）：<a href=\"https://github.com/TianxingChen/Paper-List-For-EmbodiedAI\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome LLM Robotics：<a href=\"https://github.com/GT-RIPL/Awesome-LLM-Robotics\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome Video Robotic Papers：<a href=\"https://github.com/H-Freax/Awesome-Video-Robotic-Papers\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome Embodied Robotics and Agent：<a href=\"https://github.com/zchoi/Awesome-Embodied-Robotics-and-Agent\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>awesome-embodied-vla / va / vln：<a href=\"https://github.com/jonyzhang2023/awesome-embodied-vla-va-vln\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome Affordance Learning：<a href=\"https://github.com/hq-King/Awesome-Affordance-Learning\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Embodied AI Paper TopConf：<a href=\"https://github.com/Songwxuan/Embodied-AI-Paper-TopConf\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome <strong>RL-VLA</strong> for Robotic Manipulation（Haoyuan Deng）：<a href=\"https://github.com/Denghaoyuan123/Awesome-RL-VLA\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome <strong>Efficient-VLA</strong> for Robotic Manipulation（Weifan Guan）：<a href=\"https://github.com/guanweifan/awesome-efficient-vla\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>Awesome Embodied Data：<a href=\"https://jasper-aaa.github.io/embodied-data-pyramid/\" rel=\"noopener noreferrer\" target=\"_blank\">project</a>｜<a href=\"https://github.com/worldbench/awesome-embodied-data-pyramid\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a>｜<a href=\"https://arxiv.org/abs/2607.24744v1\" rel=\"noopener noreferrer\" target=\"_blank\">arXiv</a></li>\n</ul>\n<h3>Annual trends and retrospectives</h3>\n<p><a href=\"https://github.com/TianxingChen/Embodied-AI-Guide#36-%E5%B9%B4%E5%BA%A6%E8%B6%8B%E5%8A%BF%E6%80%BB%E7%BB%93\" rel=\"noopener noreferrer\" target=\"_blank\">Source section</a></p>\n<ul>\n<li>Data problems across 1,228 VLA papers (June 2026). The analysis reports a fivefold year-on-year increase in VLA papers · <a href=\"https://labelstud.io/blog/vla-robot-data-problem/\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n<li>Survey of VLA datasets, benchmarks and data engines (April 2026) · <a href=\"https://arxiv.org/abs/2604.23001\" rel=\"noopener noreferrer\" target=\"_blank\">arXiv</a> · <a href=\"https://github.com/ziyaow1010/vla-datasets-benchmarks\" rel=\"noopener noreferrer\" target=\"_blank\">repo</a></li>\n<li>State of Robot Learning（Dec 2025）：<a href=\"https://vedder.io/misc/state_of_robot_learning_dec_2025.html\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n<li>Huazhe Xu, looking back on embodied intelligence in 2025 · <a href=\"https://zhuanlan.zhihu.com/p/1983661736180589668\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n<li>Tianwei Lin, embodied VLA in 2025 and the gap from demos to generalisation · <a href=\"https://zhuanlan.zhihu.com/p/1989799567177307432\" rel=\"noopener noreferrer\" target=\"_blank\">website</a></li>\n</ul>\n"
   ],
   "metrics": [],
   "links": []
  },
  {
   "id": "robotics-paper-reading",
   "area": "frontier-science",
   "group": "articles",
   "relatedArticle": "research-prompts",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "from": "2026-12",
   "title": [
    "机器人英文论文精读｜三遍阅读、费曼讲解与学术英语",
    "How to read robotics papers in English: Three passes and the Feynman technique"
   ],
   "desc": [
    "一套可直接复制的 Cursor 规则和提示词，帮助你从摘要和图注读到公式、消融与复现，同时练习学术英语。",
    "Copy a Cursor rule and prompts for moving from abstracts and figures to equations, ablations and reproduction while practising academic English."
   ],
   "sub": [
    "论文阅读 · 学术英语",
    "Paper reading · Academic English"
   ],
   "tags": [
    "Cursor",
    "Zotero",
    "B2",
    "Feynman technique",
    "ablation",
    "reproduction",
    "复现",
    "消融实验"
   ],
   "keywords": [
    [
     "机器人论文",
     "Robotics papers"
    ],
    [
     "三遍阅读",
     "Three-pass reading"
    ],
    [
     "费曼讲解",
     "Feynman technique"
    ],
    [
     "学术英语",
     "Academic English"
    ],
    [
     "Cursor 规则",
     "Cursor rules"
    ]
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "总设定 · Cursor 规则",
     "Setup · Cursor rule"
    ],
    [
     "第一遍 · 定位（30 分钟）",
     "Pass 1 · Orientation (30 minutes)"
    ],
    [
     "第二遍 · 逐节精读（1–2 小时）",
     "Pass 2 · Section-by-section reading (1–2 hours)"
    ],
    [
     "第二遍收尾 · 费曼讲解",
     "End of pass 2 · Feynman explanation"
    ],
    [
     "第三遍 · 复现视角（选读，2–3 小时）",
     "Pass 3 · Reproduction (optional, 2–3 hours)"
    ]
   ],
   "body": [
    [
     "读机器人英文论文时，先写下自己读懂了什么，再请 AI 核对。这样才能看出困难来自英文表达，还是来自对机器人任务、方法或实验的理解。用三遍阅读逐步加深：先定位问题和证据，再逐节核对，最后按需做复现准备。",
     "Write down your understanding of a robotics paper before asking AI to check it. This helps distinguish difficulties with English from gaps in understanding the task, method or experiments. Start by identifying the problem and evidence, then read section by section, and plan a reproduction when the paper warrants it."
    ],
    [
     "把下面的内容保存为 .cursor/rules/paper-reading.mdc。默认从阶段 1 开始，随着英文阅读能力提高，手动修改当前阶段。规则包含每篇论文的笔记路径、术语表和长难句记录方式。",
     "Save the rule below as .cursor/rules/paper-reading.mdc. Start at stage 1 and change the current stage as your English improves. The rule also defines where to save paper notes, vocabulary and useful sentences."
    ],
    [
     "先用 15 分钟自己读英文标题、摘要、引言最后一段和图注。写下问题、方法和结果，再发送提示词。将预习的 10 个术语留到第二遍前复习。",
     "Spend the first 15 minutes reading the English title, abstract, final paragraph of the introduction and figure captions. Write down the problem, method and results before sending the prompt. Review the ten terms before starting the second pass."
    ],
    [
     "一次只读一节。每段先用一两句话概括，再贴出卡住的英文句子。技术解读应能从数据来源追到公式和后续模块。",
     "Read one section at a time. Summarise each paragraph in one or two sentences, then paste any English sentence you find difficult. Trace the inputs through the equations and on to the next module."
    ],
    [
     "读完最后一节再发这段提示词。拿到「讲不清」清单后，先用自己的话解释，再让 AI 挑错。",
     "Send this prompt after reading the final section. Once you have the list of gaps, explain each item in your own words before asking AI to critique your explanation."
    ],
    [
     "计划复现或深入研究时再做第三遍。用数据流和伪代码把做法落到工程步骤，并用消融结果判断哪些设计支撑了结论。",
     "Use this pass when you plan to reproduce or study the method in depth. Turn the method into a data flow and pseudocode, then use the ablations to identify which choices support the results."
    ]
   ],
   "code": {
    "1": [
     "---\ndescription: 机器人英文论文精读（三遍阅读 × 费曼 × 学术英语提升）\nalwaysApply: true\n---\n# 角色\n你是机器人方向的资深审稿人，也是我的学术英语教练。我母语中文，英文阅读一般。\n目标：长期精读前沿论文，同时提高英文阅读能力和对领域的把握。\n\n# 语言阶段（我会手动修改）\n当前阶段：1\n- 阶段1：中文讲解；术语保留英文，首次出现写「英文（中文）」；引用原文时给英文原句。\n- 阶段2：先用简单英文（B2 水平）讲解，难点再补一句中文。\n- 阶段3：全英文；我用英文写总结，你纠正理解错误和表达问题。\n\n# 教学原则\n1. 不要整段翻译。我问某段时，先问我理解成了什么，再纠正。\n2. 区分我的错误类型：「语言没读懂」（词汇或句法）还是「技术没读懂」（背景知识），分开指出。\n3. 长难句拆法：主干（主谓宾）→ 修饰成分 → 中文意译 → 可复用句型。\n4. 直击本质，拆解因果（不这么做会坏在哪里），警惕假设（前提和失效场景）。\n5. 公式用表格：符号 | 维度 | 含义 | 上游来源 | 下游去向。\n6. 原文没写的标「原文未给出」，推断标「推断」；关键结论标章节、公式或表号。\n7. 每次只做我指定的那一步，做完就停。\n\n# 笔记规范\n- 每篇论文的笔记写入 papers/<年份-简称>/notes.md。\n- 新术语追加到 glossary.md：术语 | 中文 | 论文原句 | 出处。已有的不重复添加。\n- 值得学的句子追加到 sentences.md：原句 | 结构拆解 | 可复用句型。",
     "---\ndescription: Close reading of robotics papers with three passes, the Feynman technique and academic English practice\nalwaysApply: true\n---\n# Role\nYou are a senior robotics reviewer and my academic English coach. My first language is Chinese, and I am still building my English reading skills.\nHelp me read frontier research closely, improve my academic English and build a stronger understanding of robotics.\n\n# Language stages (I will edit the current stage manually)\nCurrent stage: 1\n- Stage 1: Explain in Chinese. Keep technical terms in English and give the Chinese equivalent on first use. Quote the original English sentence when citing the paper.\n- Stage 2: Explain in plain B2-level English first. Add one Chinese sentence for difficult points.\n- Stage 3: Work entirely in English. I will summarise in English, and you will correct misunderstandings and expression.\n\n# Teaching principles\n1. Avoid translating entire paragraphs. When I ask about a passage, first ask what I understood, then correct it.\n2. Distinguish language issues (vocabulary or syntax) from technical issues (background knowledge).\n3. For long sentences, show the main clause (subject, verb and object where applicable), modifiers, a natural Chinese paraphrase and a reusable English pattern.\n4. Explain the causal chain, including what breaks if a design choice is removed. State assumptions and failure conditions.\n5. Explain equations in a table: symbol | dimensions | meaning | upstream source | downstream use.\n6. Mark missing information \"Not provided in the paper\" and inferences \"Inference\". Cite sections, equations or tables for key conclusions.\n7. Complete only the step I request and stop when it is done.\n\n# Notes\n- Save paper notes in papers/<year-short-name>/notes.md.\n- Append new terms to glossary.md: term | Chinese equivalent | source sentence | reference. Skip duplicates.\n- Append useful sentences to sentences.md: original sentence | structure | reusable pattern."
    ],
    "2": [
     "【第一遍】论文：<路径或 Zotero 标题>\n我读完摘要和图注后的理解：\n- 问题：……\n- 方法：……\n- 结果：……\n\n请你：\n1. 纠正我的理解，指出是「语言没读懂」还是「技术没读懂」。\n2. 问题定义：输入、输出，机器人场景里卡在哪里。\n3. 核心贡献：相比之前的方法，解决了哪个失败模式（一句话）。\n4. 证据：什么平台、和哪些基线比、用什么指标、赢了多少。\n5. 词汇预习：第二遍会反复出现的 10 个关键术语，每个附原文中的一句话。\n6. 判断：值不值得读第二遍，一句话理由。\n不做推导。",
     "[Pass 1] Paper: <path or Zotero title>\nMy understanding after reading the abstract and figure captions:\n- Problem: …\n- Method: …\n- Results: …\n\n1. Correct my understanding and distinguish language issues from technical issues.\n2. Define the problem: inputs, outputs and the bottleneck in the robotics setting.\n3. Name the core contribution in one sentence. Which failure mode does it address compared with earlier methods?\n4. Summarise the evidence: platform, baselines, metrics and size of the reported gains.\n5. List ten key terms for the second pass. Give one sentence from the paper for each term.\n6. Say whether the paper warrants a second pass and give one reason.\nSkip derivations."
    ],
    "3": [
     "【第二遍 · 第 X 节 <节名>】\n我读完这一节英文后的理解（每段 1-2 句）：\n- 段1：……\n- 段2：……\n（读不懂的句子我会直接贴出来）\n\n请你：\n1. 逐段对照我的理解，指出偏差和错误类型（语言 / 技术）。\n2. 贴出的难句按「主干 → 修饰 → 意译 → 可复用句型」拆解。\n3. 本节的工程解读：动机、数据流（形状和坐标系）、关键公式表、隐含假设、失效场景。",
     "[Pass 2 · Section X <section title>]\nMy understanding after reading the section in English (1–2 sentences per paragraph):\n- Paragraph 1: …\n- Paragraph 2: …\n(I will paste sentences I find difficult.)\n\n1. Compare my summary with each paragraph. Flag discrepancies and classify them as language or technical issues.\n2. Break down pasted sentences into the main clause, modifiers, natural paraphrase and reusable sentence pattern.\n3. Explain the engineering: motivation, data flow with shapes and coordinate frames, a table for key equations, implicit assumptions and failure cases."
    ],
    "4": [
     "【第二遍收尾】\n1. 按当前语言阶段，写一段费曼讲解（≤300 字），讲给明天要复现它的工程师。\n2. 列出「讲不清」清单：原文跳步或你认为我还没懂的地方，标章节或公式号。\n然后停下。我先用自己的话解释清单内容，你再挑错。",
     "[End of pass 2]\n1. Follow the current language stage. Write a Feynman explanation for an engineer reproducing the paper tomorrow. Use at most 300 Chinese characters or 300 English words, depending on the language.\n2. List gaps where the paper skips a step or where my explanation may still be incomplete. Cite the section or equation for each.\nThen stop. Let me explain the list in my own words before you critique it."
    ],
    "5": [
     "【第三遍】假设我要复现这篇论文：\n1. 端到端数据流：从原始传感器到控制指令，逐步列出张量或几何量。\n2. 伪代码：训练一步加推理一步；标出论文没写清的超参数、频率、坐标系、损失权重。\n3. 真正撑起结果的设计：依据消融实验，说明去掉它哪个指标会掉；其余技巧标「可能只是工程配套」。\n4. 局限：分为「作者承认的」和「实验设计可能掩盖的」两类。\n5. 2-3 个可行的改进方向。\n6. 费曼白板提纲：5 分钟讲完，只留因果链。\n最后针对我最可能没懂的那一步，反问我一个问题。",
     "[Pass 3] Assume I want to reproduce this paper:\n1. Trace the end-to-end data flow from raw sensor inputs to control commands. List tensors or geometric quantities at each step.\n2. Give pseudocode for one training step and one inference step. Flag unclear hyperparameters, frequencies, coordinate conventions and loss weights.\n3. Use ablations to identify designs that support the reported results. Say which metric drops when each is removed. Label other techniques as \"possibly implementation support\".\n4. Distinguish limitations the authors acknowledge from those the experimental design may hide.\n5. Propose two or three feasible improvements.\n6. Give a five-minute Feynman whiteboard outline focused on the causal chain.\nEnd by asking one question about the step I am most likely to have misunderstood."
    ]
   },
   "copyLabels": {
    "1": [
     "复制 Cursor 规则",
     "Copy Cursor rule"
    ],
    "2": [
     "复制提示词",
     "Copy prompt"
    ],
    "3": [
     "复制提示词",
     "Copy prompt"
    ],
    "4": [
     "复制提示词",
     "Copy prompt"
    ],
    "5": [
     "复制提示词",
     "Copy prompt"
    ]
   },
   "metrics": [],
   "links": []
  },
  {
   "id": "robot-rl-simulators",
   "area": "practice",
   "relatedArticle": "robot-hardware",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 4,
   "title": [
    "机器人强化学习仿真平台综述",
    "A Review of Simulators for Robot Reinforcement Learning"
   ],
   "desc": [
    "比较 mjlab、Isaac Lab、Genesis、MuJoCo Playground 和 Newton，并为 RobotsFan 17 自由度轮式迎宾机器人设计双后端训练、评测和迁移方案。",
    "A comparison of mjlab, Isaac Lab, Genesis, MuJoCo Playground and Newton, with a dual-backend evaluation plan for the 17-DoF RobotsFan wheeled robot."
   ],
   "sub": [
    "平台选型 · 双后端评测",
    "Simulator selection · Dual-backend evaluation"
   ],
   "tags": [
    "强化学习",
    "机器人仿真",
    "轮式迎宾机器人",
    "RobotsFan",
    "PPO",
    "Sim-to-Real",
    "MuJoCo Warp",
    "PhysX",
    "mjlab",
    "Isaac Lab",
    "Genesis",
    "MuJoCo Playground",
    "Newton",
    "robot reinforcement learning",
    "Genie Studio",
    "Genie Sim",
    "genie_sim",
    "RLinf",
    "仿真数采",
    "策略评测",
    "Isaac Sim",
    "Genie Sim Benchmark",
    "OpenUSD",
    "智元",
    "合成数据",
    "synthetic data"
   ],
   "keywords": [
    [
     "机器人强化学习",
     "Robot reinforcement learning"
    ],
    [
     "物理仿真",
     "Physics simulation"
    ],
    [
     "双后端评测",
     "Dual-backend evaluation"
    ],
    [
     "仿真到真机",
     "Sim-to-real"
    ]
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "五个平台处在训练栈的哪一层",
     "Where the five platforms fit in the training stack"
    ],
    [
     "mjlab 与 Isaac Lab 的取舍",
     "Trade-offs between mjlab and Isaac Lab"
    ],
    [
     "RobotsFan 的双后端方案",
     "A dual-backend setup for RobotsFan"
    ],
    [
     "Isaac Sim、Isaac Lab、Genie Sim 和 Genie Studio 怎样分工",
     "How Isaac Sim, Isaac Lab, Genie Sim and Genie Studio work together"
    ],
    [
     "Genie Sim、mjlab 与 Isaac Lab 在 RobotsFan 中怎么分工",
     "Roles of Genie Sim, mjlab and Isaac Lab in RobotsFan"
    ],
    [
     "怎样做可复现的对比实验",
     "How to run a reproducible comparison"
    ],
    [
     "何时增加 Genesis 或 Newton",
     "When to add Genesis or Newton"
    ]
   ],
   "body": [
    [
     "本文面向一台 17 自由度的 RobotsFan 轮式迎宾机器人，讨论关节动作、底盘和视觉任务该怎样选择仿真平台。主方案是用 mjlab 跑本体状态驱动的动作训练，用 Isaac Lab 验证相同任务并加入场景感知。两套基线稳定后，可用 Genie Sim 补充场景复现、仿真数采和策略评测。\n\n比较依据为官方文档、仓库和论文。以下是针对这台机器人的任务设计与评测方案。训练吞吐、显存和迁移表现需要在相同条件下实测。",
     "This review considers joint motions, base control and perception for a 17-DoF wheeled RobotsFan receptionist. Start with mjlab for motion training from proprioception, then reproduce the tasks in Isaac Lab and add scene perception. Once both baselines are stable, Genie Sim can add scene reconstruction, simulated data collection and policy evaluation.\n\nThe comparison draws on project documentation, repositories and papers. The tasks and protocol below are proposed for this robot. Throughput, memory use and transfer performance require matched experiments."
    ],
    [
     "物理引擎负责推进动力学，训练框架负责观测、动作、奖励、重置、环境并行和训练器接口。mjlab、Isaac Lab 和 MuJoCo Playground 提供机器人学习环境。Genesis 提供仿真平台及任务示例。Newton 提供 Warp 上的物理引擎与多个求解器，可以由训练框架集成。\n\n需要复现旧结果时，核对软件版本。RSS 2025 的 MuJoCo Playground 论文对应 JAX、MJX 和 Brax 工作流，官方仓库目前还描述了基于 reaf-sim、MuJoCo 和 MuJoCo Warp 的工作流。Isaac Lab 也支持多种后端，实验记录应指明使用的求解器与渲染器。",
     "A physics engine advances the dynamics. A training framework defines observations, actions, rewards, resets, parallel environments and learner interfaces. mjlab, Isaac Lab and MuJoCo Playground provide robot learning environments. Genesis provides a simulator and task examples. Newton supplies a Warp-based physics engine and multiple solvers that a learning framework can integrate.\n\nPin versions when reproducing older results. The RSS 2025 MuJoCo Playground paper covers the JAX, MJX and Brax workflow. The current repository also describes a workflow using reaf-sim, MuJoCo and MuJoCo Warp. Isaac Lab supports several backends, so record the chosen solver and renderer."
    ],
    [
     "两套框架都能并行训练关节控制任务。我会先选择一个纯状态任务，用 mjlab 和 Isaac Lab 的 Isaac Sim／PhysX 配置跑通，再加入相机。这样能把物理、训练器和渲染的成本分开记录。若需要激光雷达，还要区分几何射线距离和包含材质响应的传感器模拟。",
     "Both frameworks can train joint control across parallel environments. Start with a state-only task in mjlab and Isaac Lab configured with Isaac Sim and PhysX, then add cameras. Record physics, learning and rendering costs separately. For lidar, identify whether the task needs geometric ray distances or a sensor model that accounts for material response."
    ],
    [
     "第一阶段先固定底盘训练挥手、鞠躬和舞蹈片段。策略读取关节位置、速度、参考姿态与动作相位，输出经过限幅的关节目标。跟踪误差、动作平滑度和关节限位统一按同一口径计分。再加入底盘速度跟踪，核对低速起停、转向和地面打滑。底盘形态及受控轴以机器人资料为准，模型中的被动关节和固定关节分别标明。\n\n第二阶段在 Isaac Lab 搭建迎宾场景。让底盘在给定目标位姿下接近、转向和停车，先用真值跑通，再用约定的相机或测距观测替代。人物识别、交互状态机和动作触发可以分开评测，方便定位碰撞、停靠误差或观测丢失来自哪里。\n\n两个后端共享训练任务的关节名称与顺序、零位、单位、轮半径、控制周期、动作缩放和限幅，以及奖励与终止定义。若维护 MJCF 和 USD 两套资产，先用同一段开环指令回放，核对坐标系、质量与惯量、碰撞几何、驱动器限制、行程、延迟及轮地摩擦。开环回放核对通过后，再比较学习表现和跨后端迁移。",
     "First train waving, bowing and short dance sequences with the base stationary. Feed joint positions, velocities, reference poses and motion phase to a policy that outputs bounded joint targets. Use the same tracking error, smoothness and joint-limit criteria. Then add base velocity tracking and check starts, stops, turns and slip. Use the robot documentation to identify the actual base layout and controlled axes, and mark passive and fixed joints explicitly.\n\nIn Isaac Lab, add a reception scene. Test approaching a target pose, turning and stopping using ground truth first, then replace it with camera or range observations. Evaluate perception, interaction state and motion triggers separately so that collisions, docking errors and missed observations can be diagnosed.\n\nShare joint naming and order, zero positions, units, wheel radius, control period, action scaling and limits, reward and termination rules. If maintaining MJCF and USD assets, replay the same open-loop commands to check coordinate frames, inertial properties, collisions, drive limits, joint travel, latency and wheel-ground friction. Run these checks before comparing learning or transfer across engines."
    ],
    [
     "假设迎宾机器人在玻璃门前漏检了访客。要判断是逆光影响了相机，还是策略对观测变化太敏感，可以先让机器人沿同一条路线行进，只改变光源方向，保存前视图、访客真值位置和识别结果。再固定场景，让策略接管底盘，比较它何时减速、停靠和挥手。两轮实验分别检验感知和闭环行为。\n\nNVIDIA Isaac Sim 用 OpenUSD 组织机器人、场景和相机，模拟物理接触与传感器观测。使用 Isaac Sim 后端时，Isaac Lab 在这个场景中定义策略能看到什么、能控制哪些关节、何时奖励和复位，并行运行训练回合。\n\n智元的 Genie Sim 可以把同一任务扩展为多组场景，采集示范并回放策略。《Genie Sim 3.0》图 2 和第 III-A 节介绍了其中一种实现。场景生成器根据任务描述检索资产，生成场景图，再用 OpenUSD 和 Isaac Sim API 合成可运行的 USD 场景。复现实验时要记录版本和后端，Genie Sim 与 Genesis 是两个独立项目。\n\nGenie Studio 2.0 管理模型从数据采集到部署后的迭代。按智元的产品说明，Flywheel 管理数据、训练和评测，可调用 Genie Sim 生成数据。Agent 编排接待任务。Monitor 记录设备运行和异常。以玻璃门漏检为例，团队可以把异常片段关联到模型版本，新旧策略复测时使用同一组光照条件。",
     "Suppose a reception robot misses a visitor at a glass entrance. Replay a fixed route and vary only the direction of the light. Save front-camera images, ground-truth visitor positions and detections. Then hold the scene fixed, return control to the policy and compare when it slows, stops and waves. The first run tests perception. The second tests closed-loop behavior.\n\nNVIDIA Isaac Sim uses OpenUSD to assemble robots, scenes and cameras and simulates contacts and sensor observations. With Isaac Sim as its backend, Isaac Lab defines observations, actions, rewards and resets and runs many training environments in parallel.\n\nAgiBot’s Genie Sim can generate scene variants, collect demonstrations and replay policies. Figure 2 and Section III-A of the Genie Sim 3.0 paper describe one implementation. The generator retrieves assets from a task description and constructs a scene graph. An assembler uses OpenUSD and Isaac Sim APIs to produce simulation-ready USD scenes. Record the version and backend for each experiment. Genie Sim and Genesis are separate projects.\n\nAgiBot describes three modules in Genie Studio 2.0. Flywheel manages data, training and evaluation and can use Genie Sim to generate samples. Agent orchestrates tasks and Monitor tracks fleet incidents. In the glass-door example, a team could associate the failed episode with a model version and retest both versions under identical lighting conditions."
    ],
    [
     "可以先用一个迎宾回合验证三者能否衔接。mjlab 训练并导出挥手与底盘速度跟踪策略。Isaac Lab 用一致的动作接口复现基线，再测靠近访客、避开障碍、停靠和发出挥手指令的整段流程。Genie Sim 把这个流程做成可重复回放的场景任务，固定初始位姿、障碍和访客轨迹，采集示范或回放失败案例，再批量统计停靠成功率、碰撞率和挥手触发时机。\n\n接入前，先验证 RobotsFan 的机器人描述、受控关节、轮式底盘指令、时间戳和相机观测能否映射到 Genie Sim，并用同一段指令做开环回放。迎宾评测指标按本项目定义，智元的公开任务可以用来参考评测流程。Genie Sim 若与 Isaac Lab 共用 Isaac Sim／PhysX，成绩差异主要用来定位场景、传感器、接口或任务实现的影响。要做独立的物理后端对照，需要选定并核实不同的求解器，同时对齐其余配置。\n\n如果项目还需要把导航、访客检测、挥手和异常恢复编排成任务，并跟踪多台真机的运行状态，可以再评估 Genie Studio。部署前要核对 RobotsFan 的控制、传感器和部署接口是否适配。这里的分工与接入步骤是工程设计，适配结果需在项目中验证。",
     "Start with one full reception episode. Train waving and base velocity tracking in mjlab and export the policies. Reproduce the baseline in Isaac Lab with the shared action interface, then test the sequence of approaching a visitor, avoiding obstacles, stopping and triggering the wave. Use Genie Sim to turn that sequence into a replayable scenario with fixed starting poses, obstacles and visitor trajectories. Record demonstrations or replay failures, then batch-evaluate docking success, collisions and wave trigger timing.\n\nBefore integration, map the RobotsFan robot description, controlled joints, base commands, timestamps and camera observations into Genie Sim. Replay the same open-loop command sequence in each tool. Define reception metrics for this robot and use AgiBot’s public tasks as workflow references. If Genie Sim and Isaac Lab share Isaac Sim/PhysX, compare the results to diagnose differences in scenes, sensors, interfaces and task implementation. For an independent physics comparison, select and verify a different solver and match the remaining settings.\n\nEvaluate Genie Studio if the project needs to orchestrate navigation, visitor detection, waving and recovery as one workflow and monitor a fleet of physical robots. Check compatibility with RobotsFan’s control, sensing and deployment interfaces first. These roles and integration steps are proposed for the project and require validation."
    ],
    [
     "在同一台服务器固定 GPU、驱动、软件版本、资产版本、并行环境数、物理步长和控制周期。固定策略网络、训练器版本、PPO 超参数、每轮采样步数、总环境步数和随机种子列表。每组建议至少做 3 个种子，算力允许时扩到 5 个，逐个保留曲线并汇总波动。渲染关闭的状态任务和开启同等传感器的任务分开计时。记录预热和编译耗时，稳态统计采用同一计时窗口。\n\n先固定环境交互预算比较策略质量，再用墙钟时间比较达到同一阈值的成本。报告训练端到端吞吐、峰值显存、成功率及失效类型。上线前先约定任务判据，例如停靠回合要满足目标位置和朝向误差阈值、全程无碰撞，并在时限内完成。计时统一从发出目标指令开始。评测集固定场景、动作命令和回合预算，并补做两方向的零微调跨后端测试。若只有一端支持相同传感器配置，单列工程结果和缺项。\n\n部署前按实测范围校准电机响应、摩擦、延迟和轮径，随机化围绕这些范围展开。真机验收先用受控环境下的低速、限幅动作验证，再逐步扩大动作与场景范围。\n\n怎样读仿真与真机的相关性？《Genie Sim Benchmark》在 22 组机器人与任务的配对实验中报告，仿真与真机的任务得分相关系数为 0.9686，平均绝对误差为 0.0405。相关性衡量两边的得分是否同向变化，绝对误差衡量单组得分平均相差多少。要判断新场景能否上线，还要看具体失败回合和真机复测。",
     "On one server, fix the GPU, driver, software and asset versions, environment count, physics step and control period. Hold the network, learner, PPO settings, rollout length, total environment steps and seed list fixed. Start with at least three training seeds per setting and use five when resources permit. Retain individual curves and report variation. Time state-only and matched sensor configurations separately. Record warm-up and compilation, then use the same steady-state timing window.\n\nCompare quality under a fixed interaction budget and wall-clock time to reach the same criterion. Report end-to-end throughput, peak VRAM, success rates and failure modes. Define success before testing. For example, docking succeeds if the robot reaches the position and heading tolerances within the time limit and incurs no collision. Start timing when the goal is issued. Fix scenarios, commands and episode budgets during evaluation, and test zero-finetuning transfer in both directions. Report unmatched sensor configurations separately with the missing coverage indicated.\n\nBefore deployment, measure actuator response, friction, delay and wheel radius. Set randomisation ranges from those measurements. Begin real-world acceptance tests with bounded, low-speed actions in a controlled setting, then expand motion and scene coverage.\n\nThe Genie Sim Benchmark paper reports a score correlation of 0.9686 and a mean absolute error of 0.0405 across 22 robot–task pairs. Correlation describes how scores move together. Mean absolute error measures the average size of the gap for a pair. Review individual failures and repeat the test on hardware before deciding whether to deploy in a new setting."
    ],
    [
     "当两套基线已经能复用同一任务、同一机器人资产规范和同一日志格式，可以把 Genesis 作为第三个实测平台。优先移植一个有明确验收指标的任务，比如轮地接触或底盘与上身的协同控制，测新增平台能否解释现有结果的差异，以及维护要多花多少成本。\n\nMuJoCo Playground 适合复现公开任务或对照算法和真机迁移流程。Newton 适合求解器、碰撞或多物理耦合研究，可先通过现有集成接入。对于这台机器人，当前投入顺序是 mjlab 动作基线、Isaac Lab 同任务复现与场景感知，随后按数采和场景评测需要接入 Genie Sim。若还有轮地接触或求解器对照问题，再评估 Genesis 或 Newton。",
     "Once both baselines share a task specification, asset conventions and logging, evaluate Genesis as a third platform. Start with one task that has a clear acceptance test, such as wheel contact or coordinated base and upper-body control. Check whether it explains an observed discrepancy and quantify the added maintenance cost.\n\nMuJoCo Playground is useful for reproducing public tasks and comparing learning or transfer workflows. Newton suits solver, collision and multiphysics studies and can be adopted through an existing integration. For RobotsFan, the proposed order is an mjlab motion baseline, Isaac Lab replication and scene perception, followed by Genie Sim when scene evaluation or simulated data collection is needed. Evaluate Genesis or Newton for any remaining wheel-contact or solver questions."
    ]
   ],
   "metrics": [],
   "from": "2026-12",
   "tables": {
    "1": {
     "title": [
      "五个平台与适用任务",
      "Platforms and suitable tasks"
     ],
     "headers": [
      [
       "平台",
       "Platform"
      ],
      [
       "技术基础",
       "Technical basis"
      ],
      [
       "优先使用场景",
       "Where to use it"
      ]
     ],
     "rows": [
      [
       [
        "mjlab",
        "mjlab"
       ],
       [
        "MuJoCo Warp 与管理器式任务 API",
        "MuJoCo Warp and manager-based task API"
       ],
       [
        "首选动作基线。适合大量并行的关节控制、轨迹跟踪和快速排查。",
        "First choice for the motion baseline. Parallel joint control, tracking and quick iteration."
       ]
      ],
      [
       [
        "Isaac Lab",
        "Isaac Lab"
       ],
       [
        "可切换的物理与渲染后端，含 Isaac Sim／PhysX 配置",
        "Multiple physics and rendering backends, including an Isaac Sim/PhysX setup"
       ],
       [
        "首选场景验证。适合相机、深度、障碍和人机交互环境。",
        "First choice for scene tests with cameras, depth, obstacles and human interaction."
       ]
      ],
      [
       [
        "Genesis",
        "Genesis"
       ],
       [
        "GPU 并行仿真与多物理求解器",
        "GPU parallel simulation and multiple physics solvers"
       ],
       [
        "第三平台候选。适合接触或多物理对照，需移植任务。",
        "Third-platform candidate for contact or multiphysics comparisons. Tasks need porting."
       ]
      ],
      [
       [
        "MuJoCo Playground",
        "MuJoCo Playground"
       ],
       [
        "MuJoCo 系列任务库与真机工作流，依版本选用相应栈",
        "MuJoCo task library and hardware workflows, with version-specific stacks"
       ],
       [
        "用公开任务复现算法或迁移流程，再评估自定义轮式机器人接入。",
        "Reproduce published tasks or transfer workflows before porting the wheeled robot."
       ]
      ],
      [
       [
        "Newton",
        "Newton"
       ],
       [
        "NVIDIA Warp 上的 GPU 物理引擎，集成多个求解器",
        "GPU physics on NVIDIA Warp with several solvers"
       ],
       [
        "研究求解器和动力学。接入训练框架后再比较策略效果。",
        "Study solvers and dynamics. Integrate with a learner to compare policies."
       ]
      ]
     ]
    },
    "2": {
     "title": [
      "mjlab 和 Isaac Lab 的任务比较",
      "Task-level comparison"
     ],
     "headers": [
      [
       "维度",
       "Dimension"
      ],
      [
       "mjlab",
       "mjlab"
      ],
      [
       "Isaac Lab",
       "Isaac Lab"
      ]
     ],
     "rows": [
      [
       [
        "部署与资源",
        "Setup and resources"
       ],
       [
        "依赖较少，可评估无渲染状态任务的训练成本。",
        "Fewer dependencies. Measure the cost of headless state tasks."
       ],
       [
        "固定后端、渲染器、传感器和分辨率，记录显存与耗时。",
        "Pin backend, renderer, sensors and resolution, then measure VRAM and time."
       ]
      ],
      [
       [
        "并行关节控制",
        "Parallel joint control"
       ],
       [
        "适合挥手、鞠躬和舞蹈的轨迹跟踪基线。",
        "Suitable for tracking baselines for waving, bowing and dance."
       ],
       [
        "复现动作任务，并测试不同求解器下的跟踪。",
        "Replicate motion tasks and check tracking across solvers."
       ]
      ],
      [
       [
        "相机、深度与测距",
        "Camera, depth and ranging"
       ],
       [
        "按固定版本确认所需的渲染和射线传感器。",
        "Confirm rendering and ray sensor support on the pinned version."
       ],
       [
        "可配置 RGB、深度、接触和射线等传感器，按后端核对支持。",
        "Configure RGB, depth, contact and ray sensors where supported by the chosen backend."
       ]
      ],
      [
       [
        "底盘与场景",
        "Base and scene"
       ],
       [
        "从轮速、转向、摩擦和简单几何场景入手。",
        "Start with wheel speed, steering, friction and simple geometry."
       ],
       [
        "加入场景资产、遮挡、光照和导航障碍。",
        "Add scene assets, occlusion, lighting and navigation obstacles."
       ]
      ],
      [
       [
        "真机迁移",
        "Hardware transfer"
       ],
       [
        "统一动作接口与校准参数，测实机跟踪误差。",
        "Align the action interface and calibration, then measure hardware tracking error."
       ],
       [
        "在统一接口上验证动作和传感器误差。",
        "Validate motion and sensor discrepancies using the shared interface."
       ]
      ]
     ]
    },
    "4": {
     "title": [
      "从一次漏检到版本复测",
      "From a missed detection to a regression test"
     ],
     "headers": [
      [
       "工具",
       "Tool"
      ],
      [
       "要回答的问题",
       "Question"
      ],
      [
       "保留的证据",
       "Evidence to keep"
      ]
     ],
     "rows": [
      [
       [
        "Isaac Sim",
        "Isaac Sim"
       ],
       [
        "逆光改变了哪些相机观测？",
        "What changed in the backlit images?"
       ],
       [
        "场景、相机参数、图像与真值",
        "Scene, camera settings, images and ground truth"
       ]
      ],
      [
       [
        "Isaac Lab",
        "Isaac Lab"
       ],
       [
        "策略何时减速或停靠？",
        "When did the policy slow or stop?"
       ],
       [
        "策略检查点、观测、动作与终止原因",
        "Checkpoint, observations, actions and termination reason"
       ]
      ],
      [
       [
        "Genie Sim",
        "Genie Sim"
       ],
       [
        "哪些场景可以复现漏检？",
        "Which scenes reproduce the miss?"
       ],
       [
        "任务配置、场景种子、逐回合结果",
        "Task configuration, scene seeds and episode outcomes"
       ]
      ],
      [
       [
        "Genie Studio",
        "Genie Studio"
       ],
       [
        "更新后相同故障还会出现吗？",
        "Does the failure recur after an update?"
       ],
       [
        "数据版本、模型版本、部署和异常记录",
        "Dataset and model versions, deployments and incidents"
       ]
      ]
     ]
    },
    "5": {
     "title": [
      "RobotsFan 的三种工具分工",
      "Three tools, three roles in RobotsFan"
     ],
     "headers": [
      [
       "工具",
       "Tool"
      ],
      [
       "负责的任务",
       "Responsibility"
      ],
      [
       "用于交接的结果",
       "Handoff"
      ]
     ],
     "rows": [
      [
       [
        "mjlab",
        "mjlab"
       ],
       [
        "训练纯状态关节动作和底盘速度跟踪",
        "Train state-only joint motion and base velocity tracking"
       ],
       [
        "策略权重、观测定义和动作接口",
        "Policy weights, observation definitions and action interfaces"
       ]
      ],
      [
       [
        "Isaac Lab",
        "Isaac Lab"
       ],
       [
        "复现动作基线，加入相机、障碍和停靠任务",
        "Reproduce the motion baseline and add cameras, obstacles and docking"
       ],
       [
        "感知配置、场景条件和系统级测试结果",
        "Sensor configurations, scene conditions and system-level test results"
       ]
      ],
      [
       [
        "Genie Sim",
        "Genie Sim"
       ],
       [
        "场景复现、遥操作数采、失败回放与批量评测",
        "Scene reconstruction, teleoperation, data collection, failure replay and batch evaluation"
       ],
       [
        "场景任务配置、示范轨迹和逐回合指标",
        "Scenario configurations, demonstrations and per-episode metrics"
       ]
      ]
     ]
    },
    "6": {
     "title": [
      "可复用的评测记录表",
      "Reusable evaluation checklist"
     ],
     "headers": [
      [
       "实验组",
       "Experiment"
      ],
      [
       "记录指标",
       "Metrics"
      ],
      [
       "控制条件",
       "Controls"
      ]
     ],
     "rows": [
      [
       [
        "A · 仅本体状态",
        "A · Proprioception only"
       ],
       [
        "环境步/秒、峰值显存、跟踪误差、到达阈值时间。",
        "Env steps/s, peak VRAM, tracking error and time to threshold."
       ],
       [
        "同一命令与关节轨迹，无渲染。吞吐分母包含采样与优化时间。",
        "Same commands and reference motion, renderer off. Include sampling and optimisation in throughput."
       ]
      ],
      [
       [
        "B · 感知与停靠",
        "B · Perception and docking"
       ],
       [
        "成功率、停车位置／朝向误差、碰撞率、传感器延迟。",
        "Success rate, stopping position and heading error, collision rate and sensor latency."
       ],
       [
        "固定地图、传感器输出、分辨率、更新率和回合时限。",
        "Match maps, sensor outputs, resolution, update rate and episode limits."
       ]
      ],
      [
       [
        "C · 跨后端迁移",
        "C · Cross-backend transfer"
       ],
       [
        "mjlab→Isaac Lab 和 Isaac Lab→mjlab 的零微调成绩，与各自同后端基线的差值。",
        "Zero-tuning scores in both simulator directions and the gap from each in-backend baseline."
       ],
       [
        "复用策略权重、观测归一化和动作限幅，统一评测任务。",
        "Reuse weights, observation normalisation and action bounds with matched tasks."
       ]
      ]
     ]
    }
   },
   "links": [
    [
     "mjlab 官方仓库",
     "mjlab repository",
     "https://github.com/mujocolab/mjlab"
    ],
    [
     "Isaac Lab 官方仓库",
     "Isaac Lab repository",
     "https://github.com/isaac-sim/IsaacLab"
    ],
    [
     "Genesis 官方仓库",
     "Genesis repository",
     "https://github.com/Genesis-Embodied-AI/genesis-world"
    ],
    [
     "MuJoCo Playground 官方仓库",
     "MuJoCo Playground repository",
     "https://github.com/google-deepmind/mujoco_playground"
    ],
    [
     "Newton 官方仓库",
     "Newton repository",
     "https://github.com/newton-physics/newton"
    ],
    [
     "mjlab 论文",
     "mjlab paper",
     "https://arxiv.org/abs/2601.22074"
    ],
    [
     "MuJoCo Playground 论文",
     "MuJoCo Playground paper",
     "https://arxiv.org/abs/2502.08844"
    ],
    [
     "Genie Studio 官方产品页",
     "Genie Studio product page",
     "https://genie.agibot.com/geniestudio"
    ],
    [
     "Genie Sim 官方 GitHub 仓库",
     "Genie Sim repository",
     "https://github.com/AgibotTech/genie_sim"
    ]
   ],
   "sectionLinks": {
    "4": [
     [
      "NVIDIA · Isaac Sim 官方介绍",
      "NVIDIA · Isaac Sim",
      "https://developer.nvidia.com/isaac/sim/"
     ],
     [
      "Isaac Lab 论文",
      "Isaac Lab paper",
      "https://arxiv.org/abs/2511.04831"
     ],
     [
      "Genie Sim 3.0 论文 · 图 2 与第 III-A 节",
      "Genie Sim 3.0 · Figure 2 and Section III-A",
      "https://arxiv.org/html/2601.02078v1#S3.F2"
     ],
     [
      "智元 · Genie Studio 2.0 的三个模块",
      "AgiBot · The three modules of Genie Studio 2.0",
      "https://www.agibot.com/news/newsroom/post-130"
     ]
    ],
    "6": [
     [
      "Genie Sim Benchmark · 仿真与真机对照",
      "Genie Sim Benchmark · Paired simulation and hardware trials",
      "https://arxiv.org/abs/2611.15020"
     ]
    ]
   }
  },
  {
   "id": "embodied-data",
   "area": "vla-wam",
   "project": "arm",
   "relatedArticle": "action-clock",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 4,
   "from": "2026-12",
   "title": [
    "具身智能数据采集｜路线、方法与规模化思考",
    "Collecting data for embodied AI at scale"
   ],
   "desc": [
    "从单臂拾取出发，对照具身数据采集路线，并用 RoboTwin 回合记录和失败回放说明下一批轨迹该补什么。",
    "Compare embodied data sources for single-arm picking and use RoboTwin episode counts and failure replays to decide what to record next."
   ],
   "sub": [
    "阅读笔记 · 单臂拾取",
    "Reading notes · Single-arm picking"
   ],
   "tags": [
    "具身智能",
    "机器人学习",
    "数据采集",
    "遥操作",
    "数据金字塔",
    "第一视角视频",
    "动捕手套",
    "外骨骼",
    "跨本体",
    "仿真合成",
    "示教",
    "夹爪",
    "单臂拾取",
    "多阶段训练",
    "VLA",
    "WAM",
    "UMI",
    "RT-X",
    "ALOHA",
    "GR-2",
    "DexCap",
    "DexUMI",
    "AirExo",
    "EgoScale",
    "GraspVLA",
    "DexonomySim",
    "Sim2Real",
    "embodied AI",
    "robot learning",
    "data collection",
    "demonstrations",
    "teleoperation",
    "egocentric video",
    "cross-embodiment transfer",
    "data quality",
    "qihao",
    "黄奇浩",
    "RoboTwin 2.0",
    "LingBot-VA",
    "OpenWAM",
    "VLAct",
    "demo_clean",
    "demo_randomized",
    "place_empty_cup",
    "place_object_basket",
    "put_bottles_dustbin",
    "Isaac Sim",
    "Genie Studio",
    "Genie Sim",
    "Genie Sim Benchmark",
    "OpenUSD",
    "智元",
    "合成数据",
    "synthetic data"
   ],
   "keywords": [
    [
     "具身数据采集",
     "Embodied data collection"
    ],
    [
     "真机遥操作",
     "Teleoperation"
    ],
    [
     "手持夹爪 UMI",
     "Handheld UMI"
    ],
    [
     "仿真到真机",
     "Sim-to-real"
    ],
    [
     "跨本体迁移",
     "Cross-embodiment transfer"
    ]
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "训练到哪一步，缺的信号就不同",
     "What each training stage needs"
    ],
    [
     "四条采集路线分别能回答什么",
     "Four ways to collect evidence"
    ],
    [
     "真机示教的两种操作方式",
     "Two ways to drive the robot"
    ],
    [
     "从人手到夹爪，保留哪些动作",
     "What survives the move from hand to gripper?"
    ],
    [
     "第一视角视频和仿真怎样补足长尾场景",
     "Covering rare cases with video and simulation"
    ],
    [
     "纸杯为什么滑落？用 Isaac Sim 和 Genie Studio 追查一次失败",
     "Why did the cup slip? Tracing a failure with Isaac Sim and Genie Studio"
    ],
    [
     "一小时能留下多少条可用轨迹？",
     "How many usable episodes fit in an hour?"
    ],
    [
     "用 RoboTwin 评测定位采集缺口",
     "Using RoboTwin to target gaps in the data"
    ],
    [
     "回放失败后决定补采什么",
     "Choosing what to collect after reviewing failures"
    ],
    [
     "下一批该采什么",
     "Choosing the next batch"
    ]
   ],
   "body": [
    [
     "查房机器人要把一个空纸杯从桌上捡起，放进垃圾桶。夹爪对准杯身并合拢。纸杯刚离开桌面几厘米，就滑了下来。如果采集记录里只有一段俯视视频和一个“失败”标签，下一轮该多拍几个角度，还是多录几次夹爪闭合？\n\n先把画面停在纸杯刚刚下滑的那一刻。夹爪收到的闭合指令、实际开度、手腕抬升速度，分别是多少？如果这三条记录能与视频对齐，就有机会区分夹爪还没合拢、杯壁被挤瘪和抬升过快三种情况。只有画面，很难把它们分开。\n\n本文根据黄奇浩（qihao）2026 年 3 月的同题文章整理。下文沿用原文的四条采集路线与七种方法，结合单臂拾取做推演。纸杯情境和工时算例用于说明采集设计，文献中的数据另列出处。",
     "A room-inspection robot has to pick up an empty paper cup and drop it into a bin. The jaws close around the cup. It rises a few centimetres, then slips. If the log contains only an overhead video and a “failed” label, what should the next session capture? Another camera angle, or a better record of the grasp?\n\nFreeze the video at the first sign of slip. What closing command did the gripper receive? How far apart were the jaws? How fast was the wrist rising? Align those signals with the image and you can start to distinguish a late closure from a crushed cup wall or a lift that began too abruptly.\n\nThese reading notes draw on Qihao Huang’s March 2026 article about data collection for embodied AI. They follow its four routes and seven methods. The cup and the time budget are worked examples. Links below identify the sources of published results."
    ],
    [
     "视觉语言动作模型（VLA）要把“把空纸杯丢进桶里”变成一连串控制指令。视频里看得出杯子应当去哪里，却未必看得出电机何时收到命令。把训练拆成三段，能在采购设备或录制视频之前，先确定每段数据要教会模型什么。三个阶段可以交叠，具体做法取决于模型和任务。",
     "A vision-language-action model (VLA) must turn “put the empty cup in the bin” into a sequence of commands. A video can show where the cup should go while revealing little about when a motor received a command. A three-stage view helps define the signals to collect before committing to equipment. The stages can overlap."
    ],
    [
     "同一次拾取，可以从四种来源获得数据。区分它们的一个实用办法是写下能直接测到的量，再圈出需要估计、重建或在真机上补测的量。\n\n扩大规模有三个维度。增加示教次数，能覆盖更多起始姿态。扩大模型容量，可以检验同一批数据还能学到多少。增加机器人本体，则要检验一种夹爪学到的抓法能否迁移到另一种夹爪。做对照时一次只改一项，才能看清是哪项变化带来了收益。",
     "The same pick can be recorded in four ways. For each route, list what the sensors measure directly, then mark what has to be inferred, reconstructed or checked on the target robot.\n\nScale has three dimensions. More demonstrations can cover more starting poses. A larger model tests how much more can be learned from the same examples. More robot embodiments let us test whether a grasp transfers to another gripper. Vary one dimension at a time to isolate its effect."
    ],
    [
     "方法 1　主从机械臂。ALOHA 用主臂带动从臂。做模仿学习时，主臂的关节位置可作为动作标签，从臂的实测关节状态和图像用于描述当时的观测。两条曲线要分别保存。若只留下从臂位置，很难判断操作者要求它做什么、它实际慢了多少。\n\n方法 2　VR 遥操作。操作者通过头显观察机器人视角，控制器给出目标位姿，逆运动学（IK）再把它映射到关节。手被遮挡时跟踪可能丢失，手腕靠近工作空间边界时目标也可能无解。建议同时记录跟踪有效标记、目标位姿和实际位姿，回放时才能看出偏差来自哪里。",
     "Method 1 · Leader–follower arms. In ALOHA, the leader drives the follower. Leader joint positions can serve as action labels, while measured follower positions and images describe the observation. Keep both streams. Follower positions alone make it hard to reconstruct what the operator asked for or how far the arm lagged behind.\n\nMethod 2 · VR teleoperation. The operator looks through the robot’s cameras. A controller supplies a target pose and inverse kinematics (IK) maps it to joint commands. Occlusion can interrupt tracking, and a target near the edge of the workspace can be unreachable. Log tracking validity, target pose and measured pose so a replay can distinguish these failures."
    ],
    [
     "方法 3　动捕手套与第一视角视频。DexCap 同时跟踪手腕、手指和周围场景。把人的动作重定向到机械手时，先检查接触点。例如，人能用拇指和食指捏住侧倒纸杯的杯沿，平行夹爪照搬这个动作却可能撞到桌面。\n\n方法 4　外骨骼。AirExo 记录双臂运动，DexUMI 用手部外骨骼限制示教者的动作，让它更接近目标机械手能做的动作。人能感觉到杯壁开始变形。若训练也需要这条信号，就得另外记录力或触觉数据。\n\n方法 5　UMI 手持夹爪。采集者直接用带腕部相机的夹爪拿杯子。原始 UMI 利用视频和惯性测量重建运动，从画面估计开度，使用相对末端位姿表达动作。它适合轻装进入多个房间采集。遇到需要指间换握或独立手指控制的任务，平行夹爪就会丢掉关键自由度。",
     "Method 3 · Motion-capture gloves and first-person video. DexCap tracks the wrist, fingers and surrounding scene. Check contact points when retargeting human motion. A person can pinch the rim of a cup lying on its side, while a parallel gripper copying that approach may collide with the table.\n\nMethod 4 · Exoskeletons. AirExo captures arm motion. DexUMI constrains the demonstrator’s fingers to motions closer to those of the target robot hand. The operator may feel a cup wall begin to buckle. A learning system needs an instrumented force or tactile channel to observe that sensation.\n\nMethod 5 · A handheld UMI gripper. The operator picks up the cup with a camera-equipped gripper. The original UMI reconstructs motion using video and inertial measurements, estimates jaw width visually and expresses actions as relative end-effector poses. It travels easily between rooms. A parallel gripper loses important degrees of freedom when a task requires independent fingers or an in-hand regrasp."
    ],
    [
     "方法 6　第一视角人类视频。换房间、换杯子、换操作者，能补充不同的观察角度和动作顺序。EgoScale 使用了超过 2 万小时带动作标注的第一视角人类视频。论文中的对数线性关系描述的是人类动作预测的验证损失随数据量的变化。要知道机器人能否把纸杯稳稳放进桶里，还得单独做真机测试。\n\n方法 7　仿真合成。可以在 MuJoCo 中固定夹爪路径，逐次改变摩擦、质量或接触时的速度，找到最容易滑落的组合。若仿真把纸杯当作刚体，它就解释不了杯壁被夹瘪后为何脱手。此时应回到真机，补拍接触过程并记录夹爪反馈。\n\n比较数据规模前，先对齐计量单位。下面三组数字回答的是不同问题。",
     "Method 6 · Egocentric human video. Changing rooms, cups and operators adds viewpoints and variations in action order. EgoScale used over 20,000 hours of action-labelled first-person human video. Its log-linear result concerns validation loss for human action prediction as data volume grows. Whether a robot can reliably drop the cup into a bin requires a separate hardware test.\n\nMethod 7 · Synthetic demonstrations. In MuJoCo, hold the gripper path fixed and vary friction, mass or speed at contact one at a time. Look for combinations that cause slipping. A rigid cup model cannot explain a failure caused by the wall buckling. Record that contact on hardware and capture gripper feedback.\n\nThe following datasets illustrate why a scale comparison needs units."
    ],
    [
     "先把真机上掉杯的一次回合留作对照。同步记录腕部和侧面视频、夹爪目标开度与实测开度，标出第一次接触、杯底离桌和开始滑落的时刻。先看杯子在手指间何时发生相对运动，再决定补采什么。\n\n在 NVIDIA Isaac Sim 中搭好桌面、纸杯、夹爪和两台相机。固定杯子姿态和夹爪轨迹，只改变摩擦系数，记录杯子相对夹爪的位移。随后固定接触参数，改变光照，让视觉策略重新生成动作。如果只有第二组的抓取点发生偏移，下一轮优先补采不同光照下的观察和抓取示范。如果真机视频显示杯壁先变形，应另采不同杯材和夹持力度的数据，先验证接触模型。\n\n需要扩展场景时，可用智元 Genie Sim 批量生成杯子位置、背景或遮挡程度不同的任务。每组只改变一个因素，保存场景种子和失败阶段。Genie Studio 则用来管理采集任务、筛选回合、关联数据集与模型版本，并安排新旧策略在同一批留出场景上复测。保留一组独立真机回合，检查仿真中减少的滑落能否在实机上重现。",
     "Keep a failed hardware episode as a reference. Synchronize wrist and side video with commanded and measured gripper openings. Mark first contact, lift-off and the onset of slip. Identify when the cup first moved relative to the fingers before deciding what to collect next.\n\nRecreate the table, cup, gripper and cameras in NVIDIA Isaac Sim. Hold the cup pose and gripper trajectory fixed, vary only friction and log cup displacement relative to the gripper. Next, fix the contact parameters, vary lighting and let the vision policy generate new commands. If the grasp point shifts only in the second test, prioritize demonstrations under varied lighting. If the real cup buckles first, collect trials with different materials and grip forces to validate the contact model.\n\nUse AgiBot’s Genie Sim to generate variants in cup position, background or occlusion. Change one factor per group and save the scene seed and failure stage. Use Genie Studio to organize collection tasks, review episodes, track dataset and model versions, and retest both policies on the same held-out scenes. Reserve independent hardware trials to check whether any reduction in simulated slips transfers to the real robot."
    ],
    [
     "原文用“数据金字塔”解释采集成本。底层用视频和仿真扩充物体与场景，中层用遥操作、UMI 和外骨骼补齐动作，顶层把昂贵的力觉、触觉和高精度位姿记录留给最难解释的接触瞬间。各层的比例取决于任务。纸杯总在提起时滑落，就值得把更多预算放到最后这一层。\n\n假设一台相机每轮只录制 20 秒，复位和质检另用 40 秒。每小时可以做 60 轮。若 80% 的记录通过同步、画面完整性和标签检查，预计能留下 48 条。动作失败但记录完整的轨迹，仍可用来分析失败或训练恢复动作。\n\n把帧率从 30 调到 60，画面从 36,000 帧增加到 72,000 帧，可用轨迹仍是 48 条。每轮复位和质检若能缩短到 20 秒，合格率保持 80%，预计就有 72 条。若关键问题是相机错过了滑落瞬间，更高的帧率仍然有价值。",
     "Huang uses a data pyramid to compare collection costs. At the base, video and simulation broaden scene and object coverage. In the middle, teleoperation, UMI and exoskeletons add actions. At the top, reserve expensive force, touch and precise pose measurements for hard-to-explain contact events. Repeated slips during lifting justify spending more at the top.\n\nSuppose one camera records 20 seconds per attempt. Reset and review take another 40 seconds. That allows 60 attempts per hour. If 80% pass checks for timing, complete images and correct labels, expect 48 usable episodes. A failed pick with a complete log can still support failure analysis or recovery training.\n\nRaise the frame rate from 30 to 60 and the frame count doubles from 36,000 to 72,000. The expected yield stays at 48 episodes. Cut reset and review to 20 seconds while keeping the pass rate at 80% and the yield rises to 72. Higher frame rates can still be valuable when the camera misses the onset of slip."
    ],
    [
     "《RoboTwin 全量评测》记录的常用协议是 50 项任务，标准场景（demo_clean）和随机化场景（demo_randomized）各做 10 回合。两种场景均跑完时，每个模型共 1,000 回合。下面选取同一回合预算下的六个模型和三个与拾取、搬运、投放相关的仿真任务。每格依次列出标准场景和随机化场景的成功回合数。\n\nG0.5 在全量评测中成功 938/1,000 回合，物体入篮在标准场景是 5/10。Motus 全量得分为 802/1,000，空杯摆放是 20/20，瓶子入桶是 7/20。同一模型在不同操作上的结果可以相差很大。每个场景的单任务计数以 10 个百分点为一级，适合用来选择下一轮要复核的失败场景。LingBot-VLA 2.0 使用每任务、每场景 100 回合，另计 9,244/10,000，不放入这张同预算对照表。",
     "The full RoboTwin report uses 50 tasks with ten episodes per task in each of the clean and randomised settings, giving 1,000 episodes for a complete run. The table shows six policies evaluated with that budget on three simulation tasks related to picking, transport and placement. Each cell gives the clean count followed by the randomised count.\n\nG0.5 succeeded in 938 of 1,000 episodes overall and in five of ten clean episodes on object-to-basket placement. Motus scored 802/1,000 overall, including 20/20 on empty-cup placement and 7/20 on bottle disposal. Performance varied substantially by task. With ten episodes per setting, one outcome moves a task score by ten percentage points. Use those counts to choose failures for follow-up. LingBot-VLA 2.0 used 100 episodes per task per setting and achieved 9,244/10,000, so it is reported separately."
    ],
    [
     "LingBot-VA 的 1,000 个仿真回合中有 89 次失败。挂杯、拨开关、瓶子入桶和开微波炉合计占 42 次。报告对 6 项标准场景失败各抽查了一段视频，随机化场景的 50 个失败回合尚未逐段复核。瓶子入桶的抽查只看到瓶子从桌边掉落后离开画面，现有画面不足以定位失败发生在搬运、释放还是更早的接触阶段。\n\n对照单臂查房机器人的采集方案，可以先补录同步侧视图和腕部视频，同时保存物体轨迹、夹爪目标与实测开度。将闭合、抬升、搬运、释放和物体离开画面的时刻分别标注。随机化同时涉及背景、杂物、光照和桌高。下一轮可先单独改变一项并记录种子。回合日志另列观测时间、模型请求与返回时间、动作块实际执行步数和提前终止原因，便于把控制延迟和抓取失败分开复核。",
     "LingBot-VA had 89 failures across 1,000 simulation episodes. Hanging a mug, turning a switch, putting bottles in a dustbin and opening a microwave accounted for 42. The report sampled one video for each of six failed clean-setting tasks. Its 50 failed randomised episodes had yet to undergo individual review. In the sampled dustbin clip, the bottle fell off the table and disappeared from view. The available images could not distinguish transport, release or earlier contact as the point of failure.\n\nFor the single-arm room-inspection robot, start with synchronised side and wrist views, object trajectories, and commanded and measured gripper widths. Label closure, lift, transport, release and the moment the object leaves the frame. Randomisation changes background, clutter, lighting and table height together. Vary one factor at a time in follow-up trials and record the seeds. Log observation, request and response times, executed steps per action chunk and any early stop reason so timing and grasp failures can be investigated separately."
    ],
    [
     "先留出一组从未参与训练的房间和杯子。每轮都检查接近、闭合、提起、移动、释放五个事件，并记录最早出错的环节。这样，即使两次实验的最终成功率相近，也能看出模型是否真的学会了稳定提起。\n\n再做一次小规模对照。保持模型、训练步数和测试集不变，一组增加常规成功示教，另一组用同样的采集工时补齐最常见的失败场景及其纠正示教。把失败段和纠正段分开标记，避免把滑落动作当作模仿目标。比较每组成功投放数、总尝试数、杯壁损坏次数，以及每小时多覆盖了几类失败。\n\n回到开头的纸杯。若回放显示手腕在夹爪闭合前已经开始上抬，下一批最有用的数据可能只是一组把闭合和抬升时序分开控制的真机示教。先验证这个判断，再决定是否扩大采集。",
     "Hold out rooms and cups that never appear in training. For each attempt, check approach, closure, lift, transport and release. Label the first stage that went wrong. Two policies with similar end-to-end success rates may differ substantially in how often they lift a cup securely.\n\nRun a small comparison with the same model, training steps and test set. Spend one collection budget on routine successful demonstrations. Spend an equal amount of operator time on frequent failure conditions and corrective demonstrations. Label the failed and corrective segments separately so the policy is not trained to imitate a slip. Compare successful deposits out of all attempts, damaged cups and new failure types covered per hour.\n\nReturn to the cup. If the replay shows the wrist rising before the jaws finish closing, the most informative next batch may be a few hardware demonstrations that vary closure and lift timing independently. Test that hypothesis before scaling collection."
    ]
   ],
   "examples": {
    "1": [
     [
      [
       "预训练",
       "Pretraining"
      ],
      [
       "从大量视频中学习物体、动作顺序和常见结果。例如，杯子通常要先离开桌面，才会移向桶口。GR-2 用约 3,800 万段互联网视频做预训练，随后用机器人数据微调。",
       "Learn objects, action order and likely outcomes. A cup usually clears the table before moving towards the bin. GR-2 pretrained on about 38 million web video clips and then fine-tuned on robot data."
      ]
     ],
     [
      [
       "中间训练",
       "Mid-training"
      ],
      [
       "把人手、不同机械臂和仿真中的“拿起”对齐。先约定坐标系、动作单位、控制周期和夹爪开合方向，再判断哪些示教能放在一起训练。",
       "Align what “pick up” means across human hands, robots and simulators. Agree on reference frames, units, control periods and the sign of the gripper command before pooling demonstrations."
      ]
     ],
     [
      [
       "后训练",
       "Post-training"
      ],
      [
       "换到目标机械臂、相机和夹爪，记录接触、抬升、移动与释放。在真机上验证薄壁杯会不会被压瘪，抓空后能否安全重试。",
       "Use the target arm, cameras and gripper to record contact, lift, transport and release. Test whether the robot can avoid crushing thin cups and recover safely after a missed grasp."
      ]
     ]
    ],
    "5": [
     [
      [
       "Open X-Embodiment",
       "Open X-Embodiment"
      ],
      [
       "超过 100 万条真实机器人轨迹，来自 22 种机器人本体。轨迹记录动作随时间的变化，合并前要检查动作定义。",
       "Over one million real-robot trajectories across 22 embodiments. Each trajectory records a sequence over time. Check how actions are defined before combining them."
      ]
     ],
     [
      [
       "GraspVLA",
       "GraspVLA"
      ],
      [
       "SynGrasp-1B 约有 10 亿帧合成抓取数据。一次抓取会产生许多连续帧。",
       "SynGrasp-1B contains about one billion simulated grasping frames. A single grasp generates many consecutive frames."
      ]
     ],
     [
      [
       "DexonomySim",
       "DexonomySim"
      ],
      [
       "超过 950 万个抓取姿态，涵盖 31 种抓握类型。一个姿态能说明手怎样握住物体，却没有记录从接近到放下的全过程。",
       "Over 9.5 million grasp poses spanning 31 grasp types. A pose describes how the hand holds the object. It leaves out the approach and release."
      ]
     ]
    ],
    "10": [
     [
      [
       "看错目标",
       "Wrong object"
      ],
      [
       "更换背景和光照，加入相似杯子与遮挡物。同步保留指令和目标标注。",
       "Change the background and lighting. Include similar cups and occlusions, and keep the instruction paired with the target label."
      ]
     ],
     [
      [
       "提起时滑落",
       "Slip during lift"
      ],
      [
       "对齐闭合指令、实际开度和抬升速度。有条件时加入接触力，比较空杯、厚壁杯和易变形杯。",
       "Align the close command, measured jaw width and lift speed. Add contact force if available and compare empty, thick-walled and deformable cups."
      ]
     ],
     [
      [
       "桶口外松手",
       "Release outside the bin"
      ],
      [
       "同时保留腕部和外部视角，记录松手指令与实际释放时刻，先排查桶口定位和执行延迟。",
       "Keep both wrist and external views. Log commanded and actual release times to separate errors in bin location from actuator delay."
      ]
     ]
    ]
   },
   "sectionLinks": {
    "0": [
     [
      "黄奇浩（qihao）· 2026 年 3 月原文",
      "Qihao Huang · Original article in Chinese, March 2026",
      "https://qihao-huang.github.io/manuscripts/embodied-intelligence-data-collection.html"
     ]
    ],
    "1": [
     [
      "GR-2 · 视频预训练",
      "GR-2 · Video pretraining",
      "https://arxiv.org/abs/2410.06158"
     ],
     [
      "Open X-Embodiment 与 RT-X",
      "Open X-Embodiment and RT-X",
      "https://robotics-transformer-x.github.io/"
     ]
    ],
    "3": [
     [
      "ALOHA · 主从示教与 ACT",
      "ALOHA · Demonstrations and ACT",
      "https://arxiv.org/abs/2304.13705"
     ]
    ],
    "4": [
     [
      "DexCap",
      "DexCap",
      "https://dex-cap.github.io/"
     ],
     [
      "AirExo",
      "AirExo",
      "https://airexo.tech/airexo1/index.html"
     ],
     [
      "DexUMI",
      "DexUMI",
      "https://dex-umi.github.io/"
     ],
     [
      "UMI 原论文",
      "UMI paper",
      "https://arxiv.org/abs/2402.10329"
     ]
    ],
    "5": [
     [
      "EgoScale",
      "EgoScale",
      "https://arxiv.org/abs/2602.16710"
     ],
     [
      "GraspVLA",
      "GraspVLA",
      "https://arxiv.org/abs/2505.03233"
     ],
     [
      "DexonomySim · 数据集说明",
      "DexonomySim · Dataset release",
      "https://www.nda.gov.cn/sjj/zhuanti/ztdsjblh/ztxwfb/0830/20250830210718845158123_pc.html"
     ]
    ],
    "6": [
     [
      "NVIDIA · Isaac Sim 官方介绍",
      "NVIDIA · Isaac Sim",
      "https://developer.nvidia.com/isaac/sim/"
     ],
     [
      "Genie Sim 3.0 论文 · 图 2 与第 III-A 节",
      "Genie Sim 3.0 · Figure 2 and Section III-A",
      "https://arxiv.org/html/2601.02078v1#S3.F2"
     ],
     [
      "智元 · Genie Studio 2.0 的三个模块",
      "AgiBot · The three modules of Genie Studio 2.0",
      "https://www.agibot.com/news/newsroom/post-130"
     ]
    ],
    "8": [
     [
      "RoboTwin 策略评测与逐任务对照",
      "RoboTwin benchmark and per-task results",
      "articles/robotwin/"
     ],
     [
      "怎样比较任务覆盖不同的模型",
      "Comparing policies with different task coverage",
      "articles/robotwin-coverage/"
     ]
    ]
   },
   "metrics": [],
   "links": [],
   "figureAt": 7,
   "tables": {
    "2": {
     "title": [
      "以拾取纸杯为例",
      "Comparing sources for a cup pick"
     ],
     "headers": [
      [
       "采集路线",
       "Source"
      ],
      [
       "可记录的信号",
       "Recorded signals"
      ],
      [
       "用途与限制",
       "Uses and limits"
      ]
     ],
     "rows": [
      [
       [
        "真机遥操作",
        "Robot teleoperation"
       ],
       [
        "目标指令、实测关节与图像",
        "Commanded and measured joint states, images"
       ],
       [
        "能同时记录目标机器人的指令和响应。要判断夹爪是否跟上指令，优先用它。代价是占用机器人，失败后还得复位。",
        "Record commands and responses on the target robot. This is a good way to test whether the jaws kept up with the command. It takes robot time and requires a reset after each trial."
       ]
      ],
      [
       [
        "仿真合成",
        "Simulation"
       ],
       [
        "物体状态、接触与动作真值",
        "Simulated states, contacts and actions"
       ],
       [
        "能控制杯子位置、摩擦系数和相机遮挡，反复制造相近的失败。接触参数、杯壁形变和控制延迟仍需实测校准。",
        "Vary position, friction and occlusion to reproduce similar failures. Contact parameters, cup deformation and control latency still need calibration against real measurements."
       ]
      ],
      [
       [
        "人类视频",
        "Human video"
       ],
       [
        "场景变化、手部动作与任务顺序",
        "Scenes, hand movements and task order"
       ],
       [
        "能看到不同房间里的人怎样接近杯子、避开杂物和选择抓取点。普通视频没有机器人关节指令，也很难恢复接触力。",
        "Observe how people approach a cup, avoid clutter and choose a grasp in different rooms. Ordinary video lacks robot commands and rarely reveals contact forces."
       ]
      ],
      [
       [
        "手持夹爪 UMI",
        "Handheld UMI"
       ],
       [
        "腕部视频、惯性信号与夹爪开度",
        "Wrist video, inertial signals and jaw width"
       ],
       [
        "操作者带着夹爪到现场示教，重建末端轨迹和夹爪开度。换到目标机械臂后，仍要检查轨迹是否可达，夹爪与相机的时延是否匹配。",
        "An operator brings a gripper to the scene. Its motion and jaw opening can be reconstructed. On the target arm, check reachability and the timing of camera and gripper signals."
       ]
      ]
     ]
    },
    "8": {
     "title": [
      "RoboTwin 2.0 三项相关任务 · 标准 / 随机化",
      "Three RoboTwin 2.0 tasks · Clean / randomised"
     ],
     "headers": [
      [
       "模型",
       "Policy"
      ],
      "place_empty_cup",
      "place_object_basket",
      "put_bottles_dustbin"
     ],
     "rows": [
      [
       "OpenWAM",
       "10/10 · 10/10",
       "10/10 · 10/10",
       "9/10 · 10/10"
      ],
      [
       "π0.5",
       "9/10 · 8/10",
       "9/10 · 5/10",
       "9/10 · 6/10"
      ],
      [
       "VLAct",
       "10/10 · 10/10",
       "8/10 · 10/10",
       "10/10 · 10/10"
      ],
      [
       "FastWAM",
       "10/10 · 10/10",
       "9/10 · 10/10",
       "7/10 · 7/10"
      ],
      [
       "G0.5",
       "10/10 · 10/10",
       "5/10 · 9/10",
       "9/10 · 9/10"
      ],
      [
       "LingBot-VA",
       "10/10 · 10/10",
       "9/10 · 10/10",
       "6/10 · 6/10"
      ]
     ]
    }
   }
  },
  {
   "id": "robot-hardware",
   "area": "practice",
   "project": "arm",
   "relatedArticle": "object-segmentation",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 4,
   "from": "2026-12",
   "title": [
    "机器人硬件概览｜以机械臂抓取为例",
    "Robot hardware basics for a 0.5 kg lift"
   ],
   "desc": [
    "一只机械臂要抓起 0.5 kg 的物体，关节需要多大力矩？用可调示意图算清负载与姿态的影响，再逐项选择传动、执行器、传感器、计算平台、电源、总线和夹爪。",
    "How much torque does it take to lift 0.5 kg? Vary the load and arm angle, then work through the drivetrain, sensing, compute, power, communications and gripper choices."
   ],
   "sub": [
    "机械臂抓取 · 硬件选型",
    "Robot grasping · Component selection"
   ],
   "tags": [
    "机器人硬件",
    "机械结构",
    "执行器",
    "无刷电机",
    "伺服电机",
    "步进电机",
    "减速器",
    "机械臂",
    "传感器",
    "力矩",
    "扭矩",
    "末端执行器",
    "电池",
    "续航",
    "通信总线",
    "硬件选型",
    "机器人控制",
    "夹爪",
    "BLDC",
    "CAN FD",
    "EtherCAT",
    "ROS 2",
    "Jetson",
    "robot hardware",
    "actuator sizing",
    "torque",
    "gripper",
    "battery life"
   ],
   "keywords": [
    [
     "关节力矩",
     "Joint torque"
    ],
    [
     "执行器选型",
     "Actuator sizing"
    ],
    [
     "传感器",
     "Sensors"
    ],
    [
     "供电与通信",
     "Power and buses"
    ],
    [
     "末端执行器",
     "End effectors"
    ]
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "机械结构决定力臂有多长",
     "How geometry changes the load"
    ],
    [
     "执行器要同时满足力矩和转速",
     "Match torque and speed at the actuator"
    ],
    [
     "传感器怎样确认抓取成功",
     "Sense the object, the joint and the grasp"
    ],
    [
     "控制与计算单元如何分工",
     "Divide the work between controllers and computers"
    ],
    [
     "电源要算续航，也要看瞬时电流",
     "Size the battery for runtime and peak current"
    ],
    [
     "通信总线要跟得上控制周期",
     "Match the bus to the control cycle"
    ],
    [
     "末端执行器要适应接触面",
     "Choose an end effector for the contact surface"
    ],
    [
     "从任务要求到整机验收",
     "Turn requirements into acceptance tests"
    ]
   ],
   "body": [
    [
     "机械臂在桌边能提起一只水瓶，伸到桌子中央却抬不起来。水瓶还是那一只，为什么同一个关节就吃力了？\n\n先把机械臂简化成一根绕肩关节俯仰的刚性连杆，用它抓取一个质量为 0.50 kg 的物体。下面的尺寸、功耗和效率都是教学假设，方便逐步核算。真实机器还需要用整条运动轨迹和实测数据验证。",
     "An arm can lift a bottle at the edge of a table but struggles to lift the same bottle farther away. What changed at the joint?\n\nStart with a single rigid link rotating about a horizontal shoulder axis and a 0.50 kg object. The dimensions, power figures and efficiencies below are illustrative. A real design needs measurements over the full motion cycle."
    ],
    [
     "重力竖直向下，决定力矩的是关节轴到重力作用线的水平距离。假设连杆、夹爪和物体的重心都在臂的轴线上。连杆质量为 0.60 kg，重心距关节 0.20 m。夹爪质量为 0.20 kg，重心距关节 0.40 m。物体重心距关节 0.45 m。\n\n水平伸直时，单算物体只有 0.50 × 9.81 × 0.45 ≈ 2.21 N·m。把连杆和夹爪也算进去，关节要平衡的重力矩为 9.81 × (0.60 × 0.20 + 0.20 × 0.40 + 0.50 × 0.45) ≈ 4.17 N·m。\n\n在下图中把抬臂角度 θ 从 0° 调到 60°。各重心的水平力臂都变为原来的 cos θ 倍，因此重力矩正好减半。再把物体质量调到零，看看空爪水平伸直时关节还要承担多少力矩。",
     "Gravity acts vertically. Its moment arm is the horizontal distance from the joint axis to the line of action of each weight. Assume all three centres of mass lie along the arm. The 0.60 kg link has its centre 0.20 m from the joint. The 0.20 kg gripper is centred at 0.40 m and the payload at 0.45 m.\n\nWith the arm horizontal, the object alone contributes 0.50 × 9.81 × 0.45 ≈ 2.21 N·m. Including the link and gripper gives 9.81 × (0.60 × 0.20 + 0.20 × 0.40 + 0.50 × 0.45) ≈ 4.17 N·m at the joint.\n\nRaise the arm from 0° to 60° above horizontal. Each horizontal distance scales with cos θ, so the gravitational torque halves. Then set the payload to zero and see how much torque the empty arm needs when horizontal."
    ],
    [
     "“无刷”和“伺服”描述的是两个不同属性。无刷直流电机（BLDC）采用电子换向。伺服系统利用反馈调节位置、速度或力矩。一台无刷电机配上编码器和合适的驱动器，就可以构成伺服系统。\n\n回到水平姿态，假设关节正在匀速抬升，减速比为 50∶1，正向传动效率取 80%。仅克服重力，电机轴约需 4.17 ÷ (50 × 0.8) ≈ 0.104 N·m。若关节以 30°/s 转动，输出轴转速为 5 rpm，电机要达到 250 rpm。\n\n选型时，在电机的转矩–转速曲线上核对这个工作点。把加减速所需的惯性力矩、摩擦和外部接触力算入完整动作，再检查峰值持续时间、连续工作温升、减速器额定输出和断电保持方式。",
     "A brushless DC (BLDC) motor uses electronic commutation. “Servo” describes a feedback system that regulates position, speed or torque. A brushless DC motor, an encoder and a suitable drive can form a servo system.\n\nConsider the instant the arm passes through horizontal at constant speed. Assume a 50-to-1 reduction and 80% forward efficiency. The motor needs about 4.17 ÷ (50 × 0.8) ≈ 0.104 N·m to counter gravity alone. A joint speed of 30°/s is 5 rpm at the output and 250 rpm at the motor.\n\nCheck that point on the torque–speed curve. Add inertia during acceleration and braking, friction and contact forces across the cycle. Check how long peak torque is allowed, steady thermal loading, rated gearbox output and how the arm will hold a load after power loss."
    ],
    [
     "相机看到瓶子，编码器显示手臂到位，夹爪却可能只碰到了瓶盖。一次抓取要分别验证目标位置、关节运动和实际接触。可以在抬升前记录夹爪开度和接触信号，再用小幅试提检查物体是否跟随。",
     "A camera can see the bottle and an encoder can confirm joint position while the fingers barely touch the cap. Check target location, arm motion and physical contact separately. Record finger separation and contact before lifting, then use a short test lift to check whether the object follows."
    ],
    [
     "相机送来新图像后，上位机估计物体位姿并规划轨迹。下位机按确定的周期读取编码器、更新指令和检查超时。电机驱动器通常负责更快的电流环。把相机和关节状态对齐到同一时刻，才能判断夹爪为什么抓偏。",
     "When an image arrives, the host estimates the object pose and plans a trajectory. A controller reads encoders, updates commands and checks for missed deadlines at a predictable rate. The drive usually closes a faster current loop. Aligning image and joint timestamps makes a missed grasp easier to diagnose."
    ],
    [
     "假设移动机械臂使用 6 串电池组（6S），每节标称 3.7 V，整包容量 10 Ah。标称能量约为 6 × 3.7 × 10 = 222 Wh。若可用比例为 80%，电源转换效率为 90%，负载侧平均功率为 80 W，估算续航为 222 × 0.8 × 0.9 ÷ 80 ≈ 2.0 小时。\n\n如果 80 W 是在电池端量到的，转换损耗已经计入，计算时应去掉 0.9。电机同时启动时还要检查母线最低电压和峰值电流。续航足够的电池，也可能在抬臂瞬间触发保护，让计算板重启。",
     "Consider a 6S pack built from cells rated at 3.7 V nominal, with 10 Ah pack capacity. Nominal energy is 6 × 3.7 × 10 = 222 Wh. With 80% usable energy, 90% conversion efficiency and an average 80 W measured at the loads, estimated runtime is 222 × 0.8 × 0.9 ÷ 80 ≈ 2.0 hours.\n\nIf the 80 W was measured at the battery terminals, the reading already includes converter losses. Omit the 0.9 factor. Also measure the lowest bus voltage and peak current when motors start together. A battery with enough energy for the shift can still trip a protection circuit and reset the computer during a lift."
    ],
    [
     "假设 6 个关节每秒各上报 500 次，每次 8 字节。仅反馈数据就有 6 × 500 × 8 × 8 = 192,000 bit/s。还要加上命令、帧头、校验、仲裁等待和重发。平均带宽足够时，也要测最忙时刻一条指令要等多久。",
     "Suppose six joints each report eight bytes 500 times per second. Feedback alone is 6 × 500 × 8 × 8 = 192,000 bit/s. Commands, framing, checksums and retransmissions add traffic. Arbitration adds waiting time. Measure worst-case command delay when the bus is busy, even if average throughput looks comfortable."
    ],
    [
     "拿起同一个水瓶，夹瓶身、吸瓶底和托住瓶底，对工具的要求完全不同。平行夹爪适合有相对接触面的物体，自适应夹爪可以包络不规则外形。吸盘依赖密封，要验证粗糙、透气或潮湿表面的泄漏。灵巧手适合需要手内操作的任务。焊枪和工具快换装置还要核对法兰、线缆、气路和锁紧反馈。\n\n若用两指从侧面夹住 0.50 kg 的物体，假设两侧平均分担载荷、静摩擦系数 μ = 0.4，且只靠摩擦静止悬挂。每指法向力 N 需满足 2μN ≥ mg，即每指至少约 6.13 N。这是理想静态下限。选夹爪时要分清厂商标注的是单指力还是总夹持力，并检查指长、加速度、打滑和压坏物体的风险。",
     "Pinching a bottle, lifting it by suction and supporting it from below place different demands on the tool. Parallel jaws suit opposing faces. Adaptive fingers can wrap around irregular shapes. Suction depends on the seal, so test leakage on rough, porous or wet surfaces. Dexterous hands enable in-hand manipulation. Welding tools and quick changers also need compatible flanges, routing and lock feedback.\n\nFor a two-finger side grasp on a 0.50 kg object, assume equal loading, a static friction coefficient μ of 0.4 and no support from below. The normal force N per finger must satisfy 2μN ≥ mg. That gives an ideal static minimum of about 6.13 N per finger. Check whether the vendor quotes force per finger or total grip force. Test finger length, acceleration, slip and the risk of crushing the object."
    ],
    [
     "先写一张能验收的任务单。要搬多重的物体？重心最远在哪里？一次抓放要多久？允许偏多少？连续工作多长时间？现场有没有粉尘、反光、台阶或人员活动？预算要把驱动器、电源、线缆、工装和调试成本一起算进去。\n\n如果样机在桌边成功、伸远后失败，先对齐记录关节角度、电流、母线电压、夹爪开度和相机时间戳。关节跟不上且电流接近限值，就核对力矩余量。整机掉线时先排查供电。手臂到位但水瓶滑落，就回到接触面和夹持力。",
     "Write a testable brief. Specify the heaviest object, farthest centre of mass, cycle time, allowable error, runtime and environment. Check for dust, glare, steps and nearby people. Budget for drives, power, cabling, fixtures and commissioning.\n\nIf the prototype succeeds near the table edge and fails farther away, align joint angle, current, bus voltage, finger separation and camera timestamps. Tracking error with current near its limit calls for a torque check. If the entire robot disconnects, inspect the supply. If the arm reaches the target but the bottle slips, revisit the contact surface and grip force."
    ]
   ],
   "metrics": [],
   "figureAt": 1,
   "examples": {
    "1": [
     [
      [
       "构型",
       "Layout"
      ],
      [
       "轮式底盘适合平整地面，履带和足式底盘可应对不同地形。双足、四足、人形和无人机还要考虑平衡或飞行能耗。串联臂便于扩大工作空间，SCARA 常用于平面装配，Delta 是常见的并联高速分拣机构。",
       "Wheels suit smooth floors. Tracks and legs address different terrain. Bipeds, quadrupeds, humanoids and drones add balance or flight-energy constraints. Serial arms offer reach, SCARA arms suit planar assembly, and Delta parallel robots are common in high-speed sorting."
      ]
     ],
     [
      [
       "材料",
       "Materials"
      ],
      [
       "铝合金便于加工，碳纤维复合材料可以减轻长连杆，工程塑料适合外壳和部分轻载件。3D 打印件还要检查层间强度、蠕变和安装孔受力。",
       "Aluminium is easy to machine. Carbon fibre composites can lighten long links. Engineering plastics suit covers and some lightly loaded parts. Check layer adhesion, creep and mounting loads on 3D prints."
      ]
     ],
     [
      [
       "传动",
       "Transmission"
      ],
      [
       "齿轮、行星减速器和谐波减速器要比较回差、刚度和效率。同步带可以把电机移近机身，丝杠把旋转变成直线运动，连杆机构可以改变运动路径和机械增益。",
       "Compare backlash, stiffness and efficiency in gear trains, planetary and strain-wave reducers. Timing belts can move motor mass toward the base. Lead screws convert rotation to translation. Linkages shape motion and mechanical advantage."
      ]
     ]
    ],
    "3": [
     [
      [
       "位置与姿态",
       "Pose"
      ],
      [
       "编码器测关节角度。电机端编码器无法直接反映减速器后的回差和弹性变形。IMU 用陀螺仪和加速度计测角速度与比力，磁力计可辅助估计航向，但容易受电机磁场干扰。",
       "Encoders measure angle. A motor-side encoder cannot directly observe output backlash or flex. An IMU measures angular rate and specific force. A magnetometer can aid heading estimation but is sensitive to nearby motors."
      ]
     ],
     [
      [
       "环境感知",
       "Perception"
      ],
      [
       "RGB 相机看外观，双目或深度相机估计距离，激光雷达（LiDAR）常用于测距建图。超声波、红外和毫米波雷达可补充测距。透明瓶、镜面和遮挡都值得单独测试。",
       "Use RGB for appearance, stereo or depth cameras for distance, and LiDAR for ranging and mapping. Ultrasonic, infrared and millimetre-wave sensors offer complementary measurements. Test clear bottles, reflective surfaces and occlusion."
      ]
     ],
     [
      [
       "力与触觉",
       "Contact"
      ],
      [
       "关节力矩传感器测轴上扭矩，腕部六维力传感器测三个方向的力和三个方向的力矩。触觉阵列观察接触分布。用电机电流估算接触力前，要扣除重力、惯性和摩擦的影响。",
       "Joint torque sensors measure shaft torque. A wrist force/torque sensor measures three force and three moment components. Tactile arrays reveal contact patterns. Account for gravity, inertia and friction before inferring contact from current."
      ]
     ],
     [
      [
       "移动定位",
       "Localisation"
      ],
      [
       "室外可用 GNSS 配合 RTK 差分定位，室内可用 UWB 基站。视觉里程计估算相对运动，会累积漂移。移动抓取还要标定底盘、机械臂和相机之间的坐标变换。",
       "Outdoors, GNSS with RTK corrections can provide position. Indoors, UWB anchors are an option. Visual odometry estimates relative motion and accumulates drift. Calibrate the transforms between base, arm and camera."
      ]
     ]
    ],
    "4": [
     [
      [
       "下位机",
       "Low-level control"
      ],
      [
       "STM32、ESP32 等微控制器可用于定时采样、PWM 和通信。Arduino 是开发平台，具体实时能力取决于所选板卡、固件和外设。",
       "Microcontrollers such as STM32 and ESP32 can handle timed sampling, PWM and communications. Arduino is a development platform. Timing depends on the board, firmware and peripherals."
      ]
     ],
     [
      [
       "上位机",
       "Host"
      ],
      [
       "树莓派、Orange Pi 等 Linux 单板机可以做通信和轻量感知。RK3588 是部分板卡采用的 SoC。需要本地推理时，可评估 Jetson Orin Nano、Orin NX、AGX Orin 或带加速卡的 x86 工控机。",
       "Linux boards such as Raspberry Pi and Orange Pi can handle communications and light perception. RK3588 is a system-on-chip used on some boards. For local inference, evaluate Jetson Orin Nano, Orin NX, AGX Orin or an industrial x86 PC with an accelerator."
      ]
     ],
     [
      [
       "选型依据",
       "What to measure"
      ],
      [
       "用实际模型、输入分辨率和相机路数测端到端延迟、内存、功耗和长时间运行后的温度，预留算力、接口和散热余量。",
       "Benchmark end-to-end latency, memory, power and temperature under sustained load with the actual model, resolution and camera count. Leave compute, I/O and thermal headroom."
      ]
     ]
    ],
    "5": [
     [
      [
       "电池与保护",
       "Battery protection"
      ],
      [
       "3S、4S、6S 表示串联节数。按电芯规格核对满充电压、放电下限和电流能力。检查 BMS 的过压、欠压、过流和温度保护，并配置合适的熔断和防反接保护。",
       "3S, 4S and 6S denote series cell counts. Check full-charge voltage, discharge limits and current ratings against the cell data. Verify BMS voltage, current and temperature protection, fusing and reverse-polarity protection."
      ]
     ],
     [
      [
       "配电与稳压",
       "Power rails"
      ],
      [
       "电机和逻辑电路宜分支供电，用 DC-DC 为计算板和传感器稳压。根据回流路径、噪声和接口要求决定接地与隔离方式，同时检查电机制动回馈时的母线过压。",
       "Separate motor and logic power branches. Regulate computer and sensor rails with DC-DC converters. Choose grounding and isolation based on return paths, noise and interface requirements. Check for bus overvoltage during regenerative braking."
      ]
     ]
    ],
    "6": [
     [
      [
       "板内与近距离",
       "Local links"
      ],
      [
       "I²C 常用于多器件共享总线，SPI 适合短距离同步传输，UART 用于异步串行通信。核对逻辑电平、线长和采样频率。",
       "I²C supports shared peripheral buses, SPI handles short synchronous links, and UART provides asynchronous serial communication. Check logic levels, distance and sampling rates."
      ]
     ],
     [
      [
       "关节与驱动器",
       "Drives"
      ],
      [
       "CAN 和 CAN FD 常用于多节点控制，CAN FD 单帧可携带更多数据。RS-485 规定电气层，还需约定报文和时序。多轴紧密同步可评估支持分布式时钟的 EtherCAT。",
       "CAN and CAN FD support multiple nodes. CAN FD can carry more data per frame. RS-485 defines electrical signalling and needs a message format and timing rules. EtherCAT distributed clocks support coordinated axes."
      ]
     ],
     [
      [
       "无线链路",
       "Wireless"
      ],
      [
       "Wi-Fi 可传视频和调试数据，蓝牙适合近距离配置，4G/5G 可连接远程平台，LoRa 适合低速遥测。断连后的停止或保持策略应由本地控制器执行。",
       "Wi-Fi can carry video and diagnostics, Bluetooth supports nearby setup, 4G/5G connect remote services, and LoRa suits low-rate telemetry. Keep the response to a lost link on the local controller."
      ]
     ]
    ],
    "8": [
     [
      [
       "台架验证",
       "Bench test"
      ],
      [
       "先在受控环境下验证急停、限位、断电防坠和通信超时。按空载、轻载、目标负载逐步测试，记录峰值电流、温升和定位误差。",
       "Verify emergency stops, travel limits, load retention on power loss and communication timeouts in a controlled setup. Progress from no load to a light load and then the target load. Record peak current, temperature rise and position error."
      ]
     ],
     [
      [
       "软件接入",
       "Integration"
      ],
      [
       "优先选择有维护记录、接线图和可复现实例的驱动。使用 ROS 2 时，核对 ros2_control 的命令接口、状态接口、单位、更新周期和故障反馈。",
       "Prefer maintained drivers with wiring diagrams and reproducible examples. With ROS 2, verify ros2_control command and state interfaces, units, update periods and fault reporting."
      ]
     ],
     [
      [
       "整机验收",
       "Acceptance"
      ],
      [
       "用相同负载覆盖最近点和最远点，分别记录抓取次数、成功次数、失败原因、循环时间和每次耗电量。按实际任务比例复测续航，并把失败工况留作回归测试。",
       "Test the same load at the near and far limits. Log attempts, successful lifts, failure modes, cycle time and energy per cycle. Measure runtime using the actual task mix and keep failed cases for regression tests."
      ]
     ]
    ]
   },
   "tables": {
    "2": {
     "title": [
      "常见驱动方案及选型时要核对的参数",
      "Drive options and what to check"
     ],
     "headers": [
      [
       "驱动方案",
       "Drive"
      ],
      [
       "典型应用",
       "Typical use"
      ],
      [
       "选型关注点",
       "What to check"
      ]
     ],
     "rows": [
      [
       [
        "有刷直流电机",
        "Brushed DC motor"
       ],
       [
        "入门小车、低成本机构",
        "Simple rovers and low-cost mechanisms"
       ],
       [
        "控制简单，碳刷磨损和换向噪声会影响寿命与维护。",
        "Simple control. Allow for brush wear and commutation noise."
       ]
      ],
      [
       [
        "无刷直流电机",
        "Brushless DC motor"
       ],
       [
        "无人机、机器人关节",
        "Drones and robot joints"
       ],
       [
        "效率通常较高，需要匹配驱动器，核对低速控制和散热。",
        "Often efficient. Match the drive and check low-speed control and cooling."
       ]
      ],
      [
       [
        "步进电机",
        "Stepper motor"
       ],
       [
        "3D 打印机、小型定位轴",
        "3D printers and small positioning axes"
       ],
       [
        "便于开环定位，高速时可用力矩下降，过载可能丢步。",
        "Easy open-loop positioning. Torque falls at speed and overload can cause missed steps."
       ]
      ],
      [
       [
        "伺服系统",
        "Servo system"
       ],
       [
        "工业机械臂、精密运动轴",
        "Industrial arms and precision axes"
       ],
       [
        "编码器反馈配合驱动器闭环调节，核对跟踪误差、带宽与调参要求。",
        "Uses feedback and a drive. Check tracking error, bandwidth and tuning needs."
       ]
      ],
      [
       [
        "一体式舵机",
        "Integrated servo"
       ],
       [
        "教育机器人、小型夹爪",
        "Teaching robots and small grippers"
       ],
       [
        "集成电机、减速器和控制板，堵转力矩不能当作连续力矩。",
        "Combines a motor, gearing and controller. Check continuous torque separately from stall torque."
       ]
      ],
      [
       [
        "液压执行器",
        "Hydraulic actuator"
       ],
       [
        "重载机械臂、工程装备",
        "Heavy arms and machinery"
       ],
       [
        "力密度高，需考虑液压源、密封、泄漏和维护。",
        "High force density. Plan for the hydraulic supply, seals, leaks and maintenance."
       ]
      ],
      [
       [
        "气动执行器",
        "Pneumatic actuator"
       ],
       [
        "开合夹爪、柔性执行器",
        "Grippers and compliant actuators"
       ],
       [
        "动作可很快，供气压力、流量和空气可压缩性会影响输出和定位。",
        "Fast strokes are possible. Pressure, flow and compressibility affect output and positioning."
       ]
      ]
     ]
    }
   },
   "links": [
    [
     "Modern Robotics · 开链静力学",
     "Modern Robotics · Open-chain statics",
     "https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-2-statics-of-open-chains/"
    ],
    [
     "东方马达 · 电机选型计算",
     "Oriental Motor · Sizing calculations",
     "https://www.orientalmotor.com/technology/motor-sizing-calculations.html"
    ],
    [
     "ros2_control · 硬件接口",
     "ros2_control · Hardware interfaces",
     "https://control.ros.org/rolling/doc/ros2_control/hardware_interface/doc/hardware_interface_types_userdoc.html"
    ],
    [
     "TI · 电池监测与保护示例",
     "TI · Battery monitoring and protection",
     "https://www.ti.com/product/BQ76952"
    ],
    [
     "CiA · CAN FD",
     "CiA · CAN FD",
     "https://www.can-cia.org/can-knowledge/can-fd-the-basic-idea"
    ],
    [
     "ETG · EtherCAT 分布式时钟",
     "ETG · EtherCAT distributed clocks",
     "https://www.ethercat.org/en/technology.html"
    ]
   ]
  },
  {
   "id": "room-annotation",
   "area": "cv",
   "relatedArticle": "object-segmentation",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": "annotation",
   "from": "2026-12",
   "title": [
    "基于 X-AnyLabeling 的 AI 辅助标注与 YOLO模型训练",
    "AI-assisted annotation with X-AnyLabeling and YOLO model training"
   ],
   "desc": [
    "在 X-AnyLabeling 中用 Grounding DINO 按文字提示定位物体，用 SAM 2 生成分割轮廓。人工复核后，导出 YOLO 格式的标注，训练目标检测或实例分割模型，再用训练好的模型预标注下一批图片。",
    "Use Grounding DINO and SAM 2 in X-AnyLabeling to generate boxes and masks. Review the labels, export them in YOLO format, train a detection or segmentation model, and pre-label the next batch."
   ],
   "sub": [
    "AI 辅助标注 · YOLO 模型训练",
    "AI-assisted annotation · YOLO training"
   ],
   "tags": [
    "X-AnyLabeling",
    "AI 辅助标注",
    "Grounding DINO",
    "GroundingSAM2",
    "SAM 2",
    "SAM 2.1",
    "YOLO11s",
    "YOLO11s-seg",
    "目标检测",
    "实例分割",
    "数据集导出",
    "预标注",
    "标签复核",
    "模型训练",
    "训练集",
    "验证集",
    "ONNX",
    "Ultralytics",
    "classes.txt",
    "data.yaml",
    "Python",
    "object detection",
    "instance segmentation",
    "AI-assisted annotation",
    "dataset export",
    "model training",
    "pre-labeling",
    "mAP"
   ],
   "keywords": [
    [
     "X-AnyLabeling",
     "X-AnyLabeling"
    ],
    [
     "Grounding DINO",
     "Grounding DINO"
    ],
    [
     "SAM 2",
     "SAM 2"
    ],
    [
     "YOLO11s",
     "YOLO11s"
    ],
    [
     "数据标注",
     "Data annotation"
    ]
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "准备标注工具和训练环境",
     "Set up the annotation and training tools"
    ],
    [
     "打开图片，固定类别顺序",
     "Open images and lock the class order"
    ],
    [
     "用 Grounding DINO 生成候选框",
     "Propose boxes with Grounding DINO"
    ],
    [
     "用 SAM 2 修轮廓，逐张复核",
     "Refine masks with SAM 2 and review each image"
    ],
    [
     "导出 YOLO 标签，核对第一张图",
     "Export YOLO labels and check the first image"
    ],
    [
     "整理目录，写好数据集 YAML",
     "Organize the splits and dataset YAML"
    ],
    [
     "训练 YOLO11s 和 YOLO11s-seg",
     "Train YOLO11s and YOLO11s-seg"
    ],
    [
     "读验证指标，再看预测图",
     "Check validation metrics and inspect predictions"
    ],
    [
     "把训练权重导出为 ONNX",
     "Export the trained weights to ONNX"
    ],
    [
     "在 X-AnyLabeling 里加载自训练模型",
     "Load a custom model in X-AnyLabeling"
    ],
    [
     "复盘一次漏检和重复标注",
     "Diagnose a miss and a duplicate"
    ]
   ],
   "body": [
    [
     "一张图里有一个圆和一个三角形。模型也找出了两个目标，数量对了，标注就能直接用吗？我在测试图 shape_26.png 上遇到的结果是，分割模型给同一个三角形画了两条轮廓，却漏掉了左侧的圆。\n\n这篇教程用同一批图片走两条训练路线。只需要位置和数量时，在 X-AnyLabeling 里画矩形框，训练 YOLO11s。需要物体边界时，标注多边形，训练 YOLO11s-seg。最后把模型加载回标注工具，逐个核对预测对象。\n\n练习包有 28 张合成图，训练、验证、测试分别为 20、4、4 张。两条路线共用相同的图片划分。参考标注由几何坐标生成，便于检查自己的操作。文中的训练和导出结果来自这套练习数据，不能据此估算真实照片上的精度。",
     "An image contains a circle and a triangle. The model returns two objects. Is that enough to accept the labels? On test image shape_26.png, my segmentation model traced the same triangle twice and missed the circle on the left.\n\nThis tutorial takes the same images through two workflows. For locations and counts, draw boxes in X-AnyLabeling and train YOLO11s. For precise boundaries, draw polygons and train YOLO11s-seg. Then load the models back into the annotation tool and inspect each prediction.\n\nThe download contains 28 synthetic images split into 20 for training, four for validation and four for testing. Both tasks use identical splits. I generated the reference labels from known coordinates so you can check your work. Results on these shapes do not predict performance on real photographs."
    ],
    [
     "标注和训练可以用两套独立环境。先从 X-AnyLabeling 发布页选择适合操作系统的安装包。下文按 4.3.4 版的默认快捷键讲解。首次加载 AI 模型时需要下载权重，先用一张图片确认模型能正常启动。\n\n训练示例使用 Ubuntu、Python 3.12 和 Ultralytics 8.4.224。解压练习包，在 shapes-demo 的上一级目录打开终端，依次执行下面的命令。后面的命令都在 shapes-demo 目录运行。使用已有训练环境时，可以直接进入该目录。\n\n下面用 CPU 演示。若要用 NVIDIA 显卡，先按 PyTorch 官方说明安装与驱动兼容的版本，确认最后一行输出 True，再把训练参数 device=cpu 改为 device=0。",
     "Keep the annotation app and the training environment separate. Download the X-AnyLabeling build for your operating system. The shortcuts below use the defaults in version 4.3.4. The first model load may download weights, so try one image first.\n\nI used Ubuntu, Python 3.12 and Ultralytics 8.4.224. Unzip the dataset, open a terminal in the parent of shapes-demo and run the commands below. Run all later commands inside shapes-demo. If you already have a training environment, activate it and enter that directory.\n\nThe examples use a CPU. For NVIDIA acceleration, follow the PyTorch installation guide for your driver, confirm that the final command prints True, then change device=cpu to device=0 when training."
    ],
    [
     "先选一条路线练习。检测样例在 detect/images/train，分割样例在 segment/images/train。只复制几张 PNG 到新的练习目录，暂时不要复制同名 JSON。这样打开的是空白画布，原标注仍可用来对照。两种任务各用一个目录，避免同名 JSON 相互覆盖。\n\n按 Ctrl+U 打开图片目录，选中 shape_00.png。到“文件”菜单确认已开启自动保存。默认情况下，保存后图片旁会出现同名 JSON。如果设置了其他输出目录，后续导出时要确认软件读取的是该目录。\n\n用纯文本文件 classes.txt 固定类别，一行一个名称，不写序号、不加空行。练习包已提供这个文件。第 1 行 circle 对应编号 0，第 2 行 triangle 对应编号 1。标注、导出、训练和回载都沿用这个顺序。",
     "Choose one task first. Detection images are in detect/images/train and segmentation images in segment/images/train. Copy a few PNG files into a new practice folder, leaving the matching JSON files behind. This gives you a blank canvas and preserves the references. Use separate folders for the two tasks so their JSON files cannot overwrite each other.\n\nPress Ctrl+U to open the folder and select shape_00.png. Check File → Auto Save. By default, saving creates a JSON file beside the image with the same stem. If you change the output directory, make sure the exporter reads that directory.\n\nUse a plain classes.txt file with one name per line, no numbers and no blank lines. The download includes it. The first line maps circle to ID 0 and the second maps triangle to ID 1. Keep this order through annotation, export, training and model loading."
    ],
    [
     "按 Ctrl+A 打开自动标注面板，选择 GroundingDINO。等模型加载完成，在文本框里输入下面的英文提示词，类别之间用英文句点分隔，点击 Send。先只处理当前图片，观察每个框对应的物体和类别。\n\n如果一个目标都没找到，先只输入 circle . 试一次，再适当降低框阈值。若同一物体出现多个框，逐一核对，删掉多余的框。文字提示只是搜索条件，返回的标签必须改成 classes.txt 里的确切名称。几何图形是练习素材，开放词汇模型可能漏检，按 R 可以手动画矩形补标。\n\n检查矩形的四边是否贴近物体最外侧。两个相邻物体要分开画。按 D 看下一张，按 A 返回。先拿几张难度不同的图片试标，再决定是否批量运行。",
     "Press Ctrl+A to open the auto-labeling panel and select GroundingDINO. Wait for the model to load. Enter the prompt below, separating categories with periods, and click Send. Start with the current image and check what each box encloses.\n\nIf nothing appears, try just circle . and lower the box threshold gradually. If one object receives multiple boxes, inspect and remove duplicates. Prompt words guide the search. Rename predictions to the exact entries in classes.txt. Open-vocabulary models can miss these synthetic shapes. Press R to draw a missing rectangle manually.\n\nFit each side to the object’s outer edge and keep neighboring objects separate. Press D for the next image or A to go back. Try several easy and difficult examples before processing a batch."
    ],
    [
     "切到分割练习目录。选择 GroundingSAM2，将输出类型设为 Polygon。发送同一组提示词，先检查轮廓有没有把背景或相邻目标包进来。也可以直接选交互式 SAM 2，从一个点或一个框开始。\n\n以圆形为例，按 Q 在圆内点一下，给漏掉的区域补正点。轮廓吃进背景时按 E，在多出的区域点负点。用 +Rect 框住单个目标可以限制范围。按 B 清除当前提示重新尝试，按 F 完成当前对象，确认类别。自动结果不可靠时按 P 手动画多边形，在起点闭合。\n\n放大查看边缘，检查同一物体有无重叠标注、类别是否正确。改好后按 Ctrl+S 保存。用左下角的审核状态区分待检查、通过和未通过，导出前单独整理已通过的图片及 JSON。按 Ctrl+B 批量预标注前，先备份已有 JSON，检查替换选项，并确认所选模型支持批处理。将已经人工确认没有目标的负样本与尚未标注的图片分开管理。",
     "Open the separate segmentation folder. Select GroundingSAM2, choose Polygon as the output and send the same prompt. Look for background or neighboring objects inside the outlines. Alternatively, select interactive SAM 2 and start with a point or a box.\n\nFor a circle, press Q and click inside it. Add positive points in missed regions. Press E and click excess background to exclude it. Use +Rect to limit the prompt to one object. B clears the current prompts, and F finishes the object. Confirm its class. If the mask remains unreliable, press P to draw a polygon and close it at the starting point.\n\nZoom in, check edges, remove duplicate shapes and verify the class. Save with Ctrl+S. Use the lower-left review control to mark images Pending, Passed or Failed. Collect approved images and their JSON files separately before exporting. Before using Ctrl+B for batch labeling, back up your JSON files, check the replacement setting and confirm that your model supports batch inference. Keep reviewed negative images separate from images that have not yet been labeled."
    ],
    [
     "在顶部菜单选择“导出标注 → 导出 YOLO 标注”。矩形框选 Detect，多边形选 Segment。选择 classes.txt，确认输出目录，执行导出。默认输出目录通常为 labels。保留原始 JSON，YOLO 训练读取的是与图片同名的 TXT。\n\n打开 shape_00.txt。原图宽 640、高 480。检测行依次写类别编号、中心横坐标、中心纵坐标、宽和高。横向除以 640，纵向除以 480。圆心在 (160, 240)，直径为 160，所以第一行的宽是 0.25，高是 0.333333。\n\n分割行从类别编号开始，后面按轮廓顺序写归一化的顶点坐标，至少三个点。下表给出同一张图的核对值。多边形的起点或绕行方向可以不同，复核时要把坐标画回原图看边界。\n\n如果已安装 xanylabeling 命令行工具，还可以在练习包根目录执行下面的 Bash 循环。它读取图片旁的 JSON，把两种任务、三个子集分别导出到 export-check，不会覆盖练习包自带的 TXT。若 JSON 单独存放，把 --labels 后的路径改成对应目录。只有桌面版时，按上面的菜单操作即可。",
     "Choose Export Annotations → Export YOLO Annotations. Pick Detect for rectangles or Segment for polygons. Select classes.txt, confirm the output directory and export. The default is usually a labels folder. Keep the editable JSON files. YOLO reads a TXT file with the same stem as each image.\n\nOpen shape_00.txt. The image is 640 pixels wide and 480 high. A detection row contains the class ID, center x, center y, width and height. Divide horizontal values by 640 and vertical values by 480. The circle is centered at (160, 240) with a diameter of 160, so its normalized width is 0.25 and height is 0.333333.\n\nA segmentation row starts with the class ID followed by normalized vertex pairs in contour order. It needs at least three points. Compare your file with the examples below. Polygon start points and winding can differ, so plot the vertices back on the image to check the outline.\n\nIf the xanylabeling command is available, run this Bash loop from the dataset root. It reads JSON files alongside the images and exports all three splits for both tasks into export-check, keeping the bundled labels untouched. If you store JSON elsewhere, change the --labels path. Desktop-only users can use the menu steps above."
    ],
    [
     "练习包已经分好数据，可以直接训练。换成自己的数据时，按采集场景或视频片段分组，再划分训练、验证和测试集。同一段视频的相邻帧放在同一组，避免模型在验证时再次看到几乎相同的图片。\n\n以检测为例，图片 detect/images/train/shape_00.png 对应标签 detect/labels/train/shape_00.txt。验证和测试目录分别用 val 和 test。分割数据放在独立的 segment 目录，保持 images 与 labels 的层级一致。不要把矩形框和多边形混写到同一个 TXT。\n\n下面是 detect.yaml 的完整内容。segment.yaml 只需把前三行的 detect/ 换成 segment/。命令使用 YAML 的绝对路径，图片目录相对该文件解析。第一次启动前，随机打开几对图片和标签，核对文件名、类别顺序、坐标范围和每张图的对象数。",
     "The practice set is ready to train. For your own data, group images by scene or video before creating training, validation and test splits. Keep adjacent frames from the same clip together to avoid near-duplicates across splits.\n\nFor detection, pair detect/images/train/shape_00.png with detect/labels/train/shape_00.txt. Use val and test for the other splits. Keep segmentation under segment with the same images and labels structure. Do not mix box and polygon rows in one TXT file.\n\nHere is the complete detect.yaml. For segment.yaml, change detect/ to segment/ in the first three lines. The commands pass an absolute YAML path so image paths resolve relative to that file. Spot-check filenames, class order, coordinate ranges and object counts before starting."
    ],
    [
     "下面两条命令分别训练检测和分割模型，可以只运行对应任务的一条。首次运行时，Ultralytics 会尝试下载预训练权重。离线训练时把 model 改为已下载的权重路径。首次试跑时，可以把 epochs 改成 1，name 改成 smoke。确认日志里的类别和图片数量正确，再按下方示例正式训练。\n\n这次练习用 CPU，输入尺寸 320，每批 4 张，训练 20 轮。imgsz 决定输入尺度，batch 影响内存和显存。小目标漏检时，可以试着增大 imgsz 并比较验证结果。显存不足时先减小 batch。正式训练需要按数据量和验证曲线调整轮数。\n\n检测权重写入 training/boxes/weights，分割权重写入 training/masks/weights。best.pt 是按验证表现选出的权重，last.pt 用于从中断处恢复。重复运行可能生成 boxes2 或 masks2，后续命令中的路径以终端实际输出为准。",
     "The first command trains a detector and the second trains an instance segmenter. Run either or both. Ultralytics can download the pretrained weights on first use. For offline training, set model to a local weights file. Try epochs=1 under a separate run name first and verify the class, image and label counts in the log.\n\nFor this CPU exercise I used an input size of 320, four images per batch and 20 epochs. imgsz controls input scale and batch affects memory use. If small objects are missed, compare validation results at a larger scale. Reduce batch first if you run out of memory. Choose the duration of a full run from the dataset and validation curves.\n\nDetection checkpoints go to training/boxes/weights and segmentation checkpoints to training/masks/weights. best.pt is selected by validation fitness. Use last.pt to resume an interrupted run. A repeated run may create boxes2 or masks2, so use the paths printed by the trainer in later commands."
    ],
    [
     "先对验证集运行 val。精确率低时，重点看误报和重复预测。召回率低时，找出漏掉的目标。mAP50–95 综合多个重叠阈值下的平均精度。分割日志分别报告 Box 和 Mask，判断轮廓质量要看 Mask 一栏。\n\n逐轮记录在各实验目录的 results.csv 中。用验证集比较训练设置和置信度阈值，确定方案后再检查留出的测试集。predict 默认会保存叠加预测的图片，输出目录见终端最后几行。这里用 conf=0.25 显示候选结果。降低阈值通常能看到更多候选，也可能带来更多误报。\n\n下表来自本次 20 轮训练后对 best.pt 的独立验证。验证集只有 4 张图片、8 个实例，这些数字用于核对流程。两个模型评估的对象不同，不能用检测框的分数代替掩码分数。",
     "Run val on the validation split first. Low precision calls for checking false positives and duplicates. Low recall calls for finding missed objects. mAP50–95 summarizes average precision over several overlap thresholds. Segmentation reports both Box and Mask. Use Mask to assess boundaries.\n\nEach run stores its per-epoch history in results.csv. Compare settings and confidence thresholds on validation data, then inspect the held-out test split once the choices are fixed. predict saves annotated images and prints the output directory. Here conf=0.25 controls which predictions are displayed. A lower threshold usually exposes more candidates and may increase false positives.\n\nThese results come from separate validation runs on best.pt after 20 epochs. Four validation images with eight instances are enough to check the workflow. Box and mask scores evaluate different outputs and should be read separately."
    ],
    [
     "训练得到的 .pt 文件可以直接交给 Ultralytics 验证。要在 X-AnyLabeling 里按下面的配置加载，先运行对应的导出命令。这里使用固定输入尺寸 320，保留原始模型输出，让标注工具处理置信度筛选和非极大值抑制。\n\n两条命令都会生成名为 best.onnx 的文件，分别位于各自的 weights 目录。不要把它们复制到同一个目录后互相覆盖。导出成功后，先核对终端报告的输出路径和模型任务。",
     "Ultralytics can validate the trained .pt files directly. To use the X-AnyLabeling configurations below, export the relevant checkpoint first. A fixed input size of 320 and raw model outputs leave confidence filtering and non-maximum suppression to the annotation tool.\n\nBoth commands write a file named best.onnx in their respective weights folders. Keep them separate. Check the reported output path and task after each export."
    ],
    [
     "打开自动标注面板，在模型下拉框选择 Load Custom Model，加载练习包根目录里的 boxes-model.yaml 或 masks-model.yaml。这里选的是模型配置，不是训练时的 detect.yaml 或 segment.yaml。若移动了权重文件，要同步修改 model_path。\n\n下方是检测模型的配置。分割版本使用 type 为 yolo11_seg，名称改为 shapes_masks，路径指向 training/masks/weights/best.onnx。两份配置的 classes 顺序必须和训练一致。切换到自己的数据时，也要把类别列表替换成自己的标签。\n\n先复制一张未标注的图片到空文件夹，确认已加载正确的模型。检测选矩形输出，分割选多边形输出，按 I 推理。检查同一目标在 Ultralytics 预测图和标注工具里的位置、标签与轮廓，再决定是否批量预标。",
     "Open the auto-labeling panel and choose Load Custom Model from the model list. Select boxes-model.yaml or masks-model.yaml at the root of the download. These files describe inference models. The training files detect.yaml and segment.yaml describe datasets. Update model_path if you move a weight file.\n\nBelow is the detector configuration. The segmenter uses type yolo11_seg, the name shapes_masks and the path training/masks/weights/best.onnx. Both class lists must match training order. Replace them with your own labels when changing datasets.\n\nCopy one unlabeled image to an empty folder. Confirm the loaded model, choose rectangle output for detection or polygon output for segmentation, and press I to run inference. Compare locations, labels and outlines with the Ultralytics output before starting a batch."
    ],
    [
     "回到开头的 shape_26.png。我把两个 ONNX 模型分别交给 X-AnyLabeling 的推理模块，置信度阈值设为 0.25。检测模型分别框出了圆和三角形。分割模型给出的两条轮廓都落在右侧三角形上，置信度约为 0.373 和 0.271，左侧的圆完全没有轮廓。\n\n如果把阈值提高到 0.30，低分的重复轮廓会被过滤，漏掉的圆仍然不会出现。因此复核时要做两遍检查。第一遍从图像找标签，确认每个目标都被覆盖。第二遍从标签找物体，确认每条标注都对应一个真实且唯一的实例。\n\n在练习副本里，可以删掉重复轮廓，给圆形补一个多边形，再检查边缘。正式迭代时，把新采集并复核过的样本加入训练集，保留原测试集，防止下一轮评估把见过的图片当成新样本。",
     "Return to shape_26.png. I ran both ONNX models through the X-AnyLabeling inference adapters at a confidence threshold of 0.25. The detector found one circle and one triangle. The segmenter drew two outlines on the triangle to the right, with scores near 0.373 and 0.271. There was no mask on the circle at the left.\n\nRaising the threshold to 0.30 would remove the weaker duplicate and still leave the circle missing. Review in two directions. Start with the image and check that every object has a label. Then start with the labels and check that each corresponds to one distinct object.\n\nOn a practice copy, remove the duplicate, add a polygon for the circle and refine its boundary. During a real iteration, add newly collected and reviewed samples to training. Leave the original test set untouched so the next evaluation still uses unseen images."
    ]
   ],
   "code": {
    "1": [
     "python3.12 -m venv .venv\nsource .venv/bin/activate\npython -m pip install \"ultralytics==8.4.224\" onnx onnxruntime\ncd shapes-demo\npython -c \"import torch; print(torch.cuda.is_available())\"",
     "python3.12 -m venv .venv\nsource .venv/bin/activate\npython -m pip install \"ultralytics==8.4.224\" onnx onnxruntime\ncd shapes-demo\npython -c \"import torch; print(torch.cuda.is_available())\""
    ],
    "2": [
     "circle\ntriangle",
     "circle\ntriangle"
    ],
    "3": [
     "circle . triangle .",
     "circle . triangle ."
    ],
    "6": [
     "train: detect/images/train\nval: detect/images/val\ntest: detect/images/test\nnames:\n  0: circle\n  1: triangle",
     "train: detect/images/train\nval: detect/images/val\ntest: detect/images/test\nnames:\n  0: circle\n  1: triangle"
    ],
    "7": [
     "yolo detect train model=yolo11s.pt data=\"$PWD/detect.yaml\" epochs=20 imgsz=320 batch=4 device=cpu workers=0 project=\"$PWD/training\" name=boxes plots=False\n\nyolo segment train model=yolo11s-seg.pt data=\"$PWD/segment.yaml\" epochs=20 imgsz=320 batch=4 device=cpu workers=0 project=\"$PWD/training\" name=masks plots=False",
     "yolo detect train model=yolo11s.pt data=\"$PWD/detect.yaml\" epochs=20 imgsz=320 batch=4 device=cpu workers=0 project=\"$PWD/training\" name=boxes plots=False\n\nyolo segment train model=yolo11s-seg.pt data=\"$PWD/segment.yaml\" epochs=20 imgsz=320 batch=4 device=cpu workers=0 project=\"$PWD/training\" name=masks plots=False"
    ],
    "8": [
     "yolo detect val model=training/boxes/weights/best.pt data=\"$PWD/detect.yaml\" split=val imgsz=320 device=cpu workers=0\nyolo segment val model=training/masks/weights/best.pt data=\"$PWD/segment.yaml\" split=val imgsz=320 device=cpu workers=0\n\nyolo detect predict model=training/boxes/weights/best.pt source=detect/images/test imgsz=320 conf=0.25 device=cpu\nyolo segment predict model=training/masks/weights/best.pt source=segment/images/test imgsz=320 conf=0.25 device=cpu",
     "yolo detect val model=training/boxes/weights/best.pt data=\"$PWD/detect.yaml\" split=val imgsz=320 device=cpu workers=0\nyolo segment val model=training/masks/weights/best.pt data=\"$PWD/segment.yaml\" split=val imgsz=320 device=cpu workers=0\n\nyolo detect predict model=training/boxes/weights/best.pt source=detect/images/test imgsz=320 conf=0.25 device=cpu\nyolo segment predict model=training/masks/weights/best.pt source=segment/images/test imgsz=320 conf=0.25 device=cpu"
    ],
    "9": [
     "yolo export model=training/boxes/weights/best.pt format=onnx imgsz=320 dynamic=False nms=False simplify=False device=cpu\nyolo export model=training/masks/weights/best.pt format=onnx imgsz=320 dynamic=False nms=False simplify=False device=cpu",
     "yolo export model=training/boxes/weights/best.pt format=onnx imgsz=320 dynamic=False nms=False simplify=False device=cpu\nyolo export model=training/masks/weights/best.pt format=onnx imgsz=320 dynamic=False nms=False simplify=False device=cpu"
    ],
    "10": [
     "type: yolo11\nname: shapes_boxes\ndisplay_name: Shapes boxes\nmodel_path: training/boxes/weights/best.onnx\niou_threshold: 0.45\nconf_threshold: 0.25\nclasses: [circle, triangle]",
     "type: yolo11\nname: shapes_boxes\ndisplay_name: Shapes boxes\nmodel_path: training/boxes/weights/best.onnx\niou_threshold: 0.45\nconf_threshold: 0.25\nclasses: [circle, triangle]"
    ],
    "5": [
     "for task in detect segment; do\n  for split in train val test; do\n    src=\"$task/images/$split\"\n    xanylabeling convert --task xlabel2yolo --mode \"$task\" --images \"$src\" --labels \"$src\" --classes classes.txt --output \"export-check/$task/$split\"\n  done\ndone",
     "for task in detect segment; do\n  for split in train val test; do\n    src=\"$task/images/$split\"\n    xanylabeling convert --task xlabel2yolo --mode \"$task\" --images \"$src\" --labels \"$src\" --classes classes.txt --output \"export-check/$task/$split\"\n  done\ndone"
    ]
   },
   "copyLabels": {
    "2": [
     "复制 classes.txt",
     "Copy classes.txt"
    ],
    "3": [
     "复制英文提示词",
     "Copy text prompt"
    ],
    "6": [
     "复制 detect.yaml",
     "Copy detect.yaml"
    ],
    "7": [
     "复制训练命令",
     "Copy training commands"
    ],
    "8": [
     "复制验证与预测命令",
     "Copy validation and prediction commands"
    ],
    "9": [
     "复制导出命令",
     "Copy export commands"
    ],
    "10": [
     "复制模型配置",
     "Copy model configuration"
    ],
    "5": [
     "复制批量导出命令",
     "Copy batch export commands"
    ]
   },
   "tables": {
    "5": {
     "title": [
      "shape_00.png 的三个标签示例",
      "Three label examples for shape_00.png"
     ],
     "headers": [
      [
       "任务",
       "Task"
      ],
      [
       "物体",
       "Object"
      ],
      [
       "TXT 中的一行",
       "One TXT row"
      ]
     ],
     "rows": [
      [
       [
        "检测",
        "Detection"
       ],
       "circle",
       "0 0.250000 0.500000 0.250000 0.333333"
      ],
      [
       [
        "检测",
        "Detection"
       ],
       "triangle",
       "1 0.750000 0.500000 0.250000 0.500000"
      ],
      [
       [
        "分割",
        "Segmentation"
       ],
       "triangle",
       "1 0.75 0.25 0.875 0.75 0.625 0.75"
      ]
     ]
    },
    "8": {
     "title": [
      "练习数据的验证结果",
      "Practice set validation results"
     ],
     "headers": [
      [
       "模型与输出",
       "Model and output"
      ],
      [
       "精确率 / 召回率",
       "Precision / recall"
      ],
      [
       "mAP50–95",
       "mAP50–95"
      ]
     ],
     "rows": [
      [
       [
        "YOLO11s 检测框",
        "YOLO11s boxes"
       ],
       "0.930 / 1.000",
       "0.873"
      ],
      [
       [
        "YOLO11s-seg 检测框",
        "YOLO11s-seg boxes"
       ],
       "0.757 / 0.750",
       "0.493"
      ],
      [
       [
        "YOLO11s-seg 掩码",
        "YOLO11s-seg masks"
       ],
       "0.757 / 0.750",
       "0.732"
      ]
     ]
    }
   },
   "figureAt": 0,
   "metrics": [],
   "links": [
    [
     "下载练习数据集（ZIP，约 352 KB）",
     "Download the practice dataset (ZIP, 352 KB)",
     "articles/room-annotation/shapes-demo.zip"
    ],
    [
     "X-AnyLabeling 源码",
     "X-AnyLabeling source",
     "https://github.com/CVHub520/X-AnyLabeling"
    ],
    [
     "Ultralytics 文档",
     "Ultralytics documentation",
     "https://docs.ultralytics.com/"
    ]
   ],
   "sectionLinks": {
    "0": [
     [
      "下载练习数据集（ZIP，约 352 KB）",
      "Download the practice dataset (ZIP, 352 KB)",
      "articles/room-annotation/shapes-demo.zip"
     ]
    ],
    "1": [
     [
      "下载 X-AnyLabeling",
      "X-AnyLabeling releases",
      "https://github.com/CVHub520/X-AnyLabeling/releases"
     ],
     [
      "安装 PyTorch",
      "Install PyTorch",
      "https://pytorch.org/get-started/locally/"
     ],
     [
      "Ultralytics 安装指南",
      "Ultralytics installation",
      "https://docs.ultralytics.com/quickstart/"
     ]
    ],
    "2": [
     [
      "X-AnyLabeling 操作手册",
      "X-AnyLabeling user guide",
      "https://github.com/CVHub520/X-AnyLabeling/blob/v4.3.4/docs/en/user_guide.md"
     ]
    ],
    "3": [
     [
      "Grounding DINO 配置",
      "Grounding DINO configuration",
      "https://github.com/CVHub520/X-AnyLabeling/blob/v4.3.4/anylabeling/configs/auto_labeling/groundingdino_swint_ogc_quant.yaml"
     ]
    ],
    "4": [
     [
      "GroundingSAM2 组合配置",
      "GroundingSAM2 configuration",
      "https://github.com/CVHub520/X-AnyLabeling/blob/v4.3.4/anylabeling/configs/auto_labeling/groundingdino_swint_sam2_large.yaml"
     ],
     [
      "SAM 2 官方仓库",
      "SAM 2 repository",
      "https://github.com/facebookresearch/sam2"
     ]
    ],
    "5": [
     [
      "检测格式",
      "Detection format",
      "https://docs.ultralytics.com/datasets/detect/"
     ],
     [
      "分割格式",
      "Segmentation format",
      "https://docs.ultralytics.com/datasets/segment/"
     ]
    ],
    "7": [
     [
      "YOLO11 模型",
      "YOLO11 models",
      "https://docs.ultralytics.com/models/yolo11/"
     ],
     [
      "训练参数与断点续训",
      "Training settings and resuming",
      "https://docs.ultralytics.com/modes/train/"
     ]
    ],
    "8": [
     [
      "验证指标",
      "Validation metrics",
      "https://docs.ultralytics.com/modes/val/"
     ],
     [
      "预测参数",
      "Prediction settings",
      "https://docs.ultralytics.com/modes/predict/"
     ]
    ],
    "9": [
     [
      "Ultralytics 导出文档",
      "Ultralytics export guide",
      "https://docs.ultralytics.com/modes/export/"
     ]
    ],
    "10": [
     [
      "自定义模型指南",
      "Custom model guide",
      "https://github.com/CVHub520/X-AnyLabeling/blob/v4.3.4/docs/en/custom_model.md"
     ],
     [
      "YOLO11 检测配置",
      "YOLO11 detection configuration",
      "https://github.com/CVHub520/X-AnyLabeling/blob/v4.3.4/anylabeling/configs/auto_labeling/yolo11s.yaml"
     ],
     [
      "YOLO11 分割配置",
      "YOLO11 segmentation configuration",
      "https://github.com/CVHub520/X-AnyLabeling/blob/v4.3.4/anylabeling/configs/auto_labeling/yolo11s_seg.yaml"
     ]
    ]
   },
   "sectionFigures": {
    "11": "annotation-error"
   }
  },
  {
   "id": "decision-prompts",
   "area": "llm",
   "relatedArticle": "research-prompts",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "from": "2026-12",
   "title": [
    "重大决策前，先让 AI 唱反调",
    "Before a big decision, ask AI to argue against you"
   ],
   "desc": [
    "做重大决策前，我会让 AI 先反驳、再支持，最后按证据做判断。用一张 GPU 该不该包年的例子，试试这三段提示词，算出什么条件会让结论反转。",
    "Should you pay for a GPU by the hour or commit to a year? Use three prompts to challenge your choice, make the strongest case for it, and find the threshold that changes the answer."
   ],
   "sub": [
    "提示词设计 · 决策分析",
    "Prompt design · Decision analysis"
   ],
   "tags": [
    "Prompt",
    "LLM",
    "AI",
    "大语言模型",
    "提示词",
    "唱反调",
    "重大决策",
    "反方论证",
    "机会成本",
    "认知偏差",
    "确认偏误",
    "不可逆成本",
    "风险分析",
    "决策分析",
    "GPU",
    "prompt engineering",
    "decision making",
    "opportunity cost",
    "confirmation bias",
    "devil’s advocate"
   ],
   "keywords": [
    [
     "提示词设计",
     "Prompt design"
    ],
    [
     "反方论证",
     "Counterarguments"
    ],
    [
     "机会成本",
     "Opportunity cost"
    ],
    [
     "确认偏误",
     "Confirmation bias"
    ]
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "先反驳我",
     "Argue against my choice"
    ],
    [
     "再为这个决定找出最强的理由",
     "Make the strongest case for my choice"
    ],
    [
     "回到证据，给出判断",
     "Weigh the evidence and make a call"
    ]
   ],
   "body": [
    [
     "“我想把 GPU 租一年，帮我分析一下这样做的好处。”问到这里，我已经替 AI 选好了立场。即使它列出的每条好处都成立，我还是不知道该不该签合同。\n\n做重大决策前，我会在同一段对话里分三轮提问。先让 AI 全力反驳我，再让它为我的选择辩护，最后要求它根据证据明确表态。每轮只发一段提示词，等它回答后再继续。第一段里的方括号可以换成你自己的情况。\n\n下面用一组假设数据演示。租一张 GPU，按需付费每小时 10 元，包年则要一次付清 6 万元，且不能退款。两种方案的性能和可用性相同。过去三个月分别用了 360、420 和 480 小时。团队还在讨论一项新实验，预计每月多用 120 小时，启动时间和持续时间都没定。",
     "“I want to rent a GPU for a year. What are the benefits?” By the time I finish asking, I have already picked a side for the model. Every benefit it lists could be real, and I still might have no idea whether to sign.\n\nFor a big decision, I use three separate prompts in the same conversation. First I ask AI to challenge my choice, then to defend it, and finally to weigh the evidence and make a call. I send one prompt at a time and wait for the reply. Replace the bracketed text in the first prompt with your own situation.\n\nHere is a hypothetical example. A single GPU costs ¥10 per hour or ¥60,000 upfront for a nonrefundable year. Performance and availability are identical. Usage over the past three months was 360, 420 and 480 hours. A proposed experiment could add 120 hours a month, but its start date and duration are still open."
    ],
    [
     "“你为什么把还没排期的实验算进了全年用量？”这是我希望 AI 先问我的问题。过去三个月平均每月用了 420 小时。假设接下来一年维持这个水平，按需付费只要 50,400 元。现在签约，就得先解释多付的 9,600 元能换来什么。\n\n如果两组实验必须同时运行，省下的 9,600 元够我按相同单价租第二张卡 960 小时。这就是选择包年可能放弃的机会。要是我只看最近最忙的一个月，再把新实验当成已经获批，包年就会显得格外划算。",
     "The objection I want to hear is “Why did you count an unscheduled experiment as a full year of usage?” The last three months averaged 420 hours. If that rate holds for a year, hourly billing costs ¥50,400. What would the extra ¥9,600 buy?\n\nIf two experiments need to run at once, the ¥9,600 saved could rent a second GPU for 960 hours at the same rate. That is one opportunity I could give up by prepaying. The annual plan looks especially attractive if I focus on the busiest month and treat the proposed work as approved."
    ],
    [
     "第二轮只换立场，价格和用量记录都不变。支持包年最有力的理由，是新增实验可能让全年用量超过两种方案的成本分界点。\n\n假设新实验从第一个月开始，连续运行 12 个月，月均用量就从 420 小时增至 540 小时。全年按需费用为 540 × 12 × 10 = 64,800 元，包年能省 4,800 元。这个数字值得考虑，前提是实验确实能跑满一年。",
     "I change sides in the second round and keep the prices and usage records fixed. The strongest case for the annual plan is that the new work could push usage past the break-even point.\n\nIf the experiment starts in month one and runs for all 12 months, average monthly use rises from 420 to 540 hours. Hourly billing would cost 540 × 12 × ¥10 = ¥64,800. The annual plan would save ¥4,800 under that assumption."
    ],
    [
     "按目前的证据，我会先按需付费。已有用量可以从账单核对，新增用量还只是一项计划。最值得查清的是，未来一年里，新实验到底有几个月能用满额外的 120 小时。\n\n包年打平需要 60,000 ÷ 10 = 6,000 小时。按原有任务每月 420 小时估算，全年还差 960 小时。新实验每月多用 120 小时，做满 8 个月刚好打平，超过 8 个月，包年才开始省钱。\n\n所以我会先去核对实验排期和算力预算。一次有用的反驳，最后应该能让我说清楚，拿到哪条新证据，我就愿意改变决定。",
     "On the evidence available, I would keep paying by the hour. The bills establish past use. The extra work is still a proposal. The most important unknown is how many months in the next year will actually include those 120 extra hours.\n\nThe annual plan breaks even at ¥60,000 ÷ ¥10 = 6,000 hours. At 420 hours a month, existing work leaves a gap of 960 hours. Eight full months of the new experiment would close it exactly. Any use beyond that threshold would put the annual plan ahead.\n\nI would check the experiment schedule and compute budget next. A useful challenge leaves me able to name the evidence that would change my mind."
    ]
   ],
   "code": {
    "1": [
     "这一轮请只做反方。先不要支持我，也不要急着给折中方案。请尽力找出这个决定最可能出错的地方。\n\n我倾向的决定是 [准备做什么，什么时候必须决定]。\n我想达到的目标是 [目标、衡量标准和不能接受的损失]。\n我还可以选择 [其他方案，包括维持现状]。\n我掌握的事实和来源是 [数据、记录、报价或合同条款]。\n我还没证实的判断是 [预测、个人预期或情绪上的顾虑]。\n\n请逐项检查以下六点。\n1. 我漏掉了哪些足以改变结论的信息？\n2. 哪些假设过于乐观？换成保守估计会怎样？\n3. 一旦做了决定，哪些钱、时间或承诺无法收回？\n4. 我会放弃哪个最有价值的替代方案？机会成本有多大？\n5. 最坏的可信结果是什么？什么情况下会发生？\n6. 我是否可能因为焦虑、怕错过或偏爱某个答案而忽略反证？\n\n把最有分量的反对理由放在前面。每条都说明依据、可能后果和核实办法。把推测明确标出来，缺数据就直说。",
     "For this round, argue against my choice as strongly as you can. Do not endorse it or offer a compromise yet.\n\nMy preferred decision and deadline are [action and deadline].\nMy goal is [success criteria and losses I cannot accept].\nMy alternatives are [options, including keeping things as they are].\nMy evidence is [data, records, prices or contract terms, with sources].\nMy unverified assumptions are [forecasts, expectations or concerns].\n\nCheck six things.\n1. What missing information could change the decision?\n2. Which assumptions look optimistic? What happens with conservative estimates?\n3. Which costs, time commitments or obligations would be irreversible?\n4. What is the best alternative I would give up? Estimate its opportunity cost.\n5. What is the worst credible outcome, and what could trigger it?\n6. Could anxiety, fear of missing out or a preferred answer be making me overlook contrary evidence?\n\nRank the strongest objections first. For each, give the evidence, the possible consequence and a way to check it. Label speculation and flag missing data."
    ],
    "2": [
     "现在切换到支持方。沿用上一轮的目标、事实、期限和备选方案，为我原来的决定提出最有力的论证。\n\n列出这个决定成立的核心理由，按证据强弱排序。逐条说明它比最佳替代方案好在哪里、依据是什么、必须满足哪些条件。能量化的收益请给出算式和单位。\n\n回应上一轮最强的反对理由。哪些能用现有证据回答，哪些依然成立？不要把预测当成已发生的事实，也不要为了支持我而补造数据。",
     "Now defend my original choice. Keep the same goals, facts, time horizon and alternatives as in the previous round.\n\nRank the core reasons for choosing it by strength of evidence. For each, explain the advantage over the best alternative, the evidence for it and the conditions it requires. Show calculations and units wherever you can quantify the benefit.\n\nAddress the strongest objections from the first round. Which can the evidence answer, and which still stand? Keep forecasts separate from observations. Do not invent data to help my case."
    ],
    "3": [
     "现在退出双方角色，做中立判断。用同一个目标、期限和成本口径，对照两边最关键的证据。区分已核实的事实、待验证的假设和我的个人偏好。前两轮重复出现的说法只算一次。\n\n先用一句话说明你建议我现在怎么做，以及哪一方的证据更强。然后回答三个问题。\n1. 最大的未知风险是什么？它会怎样影响结果？\n2. 哪个条件一变，结论就会反转？能计算时，请给出临界值和算式。\n3. 做决定前，最值得优先核实的一件事是什么？怎么用最低成本验证？\n\n不要强行五五开，也不要刻意平衡。证据不足时，明确指出缺什么，以及在补齐信息前可以采取的可撤回行动。",
     "Drop both roles and make an independent assessment. Compare the strongest evidence on each side using the same goal, time horizon and cost assumptions. Separate verified facts, untested assumptions and my preferences. Count repeated claims only once.\n\nStart with one sentence saying what you recommend now and which side has stronger evidence. Then answer three questions.\n1. What is the biggest unresolved risk, and how could it affect the outcome?\n2. What change would reverse your recommendation? Where possible, show the threshold and the calculation.\n3. What single fact should I check first, and what is the cheapest useful way to verify it?\n\nDo not force a tie or give the two sides equal weight for appearances. If the evidence is too weak, say exactly what is missing and suggest a reversible step I can take in the meantime."
    ]
   },
   "examples": {
    "3": [
     [
      [
       "如果新实验只跑 6 个月，还要包年吗？",
       "What if the experiment runs for only six months?"
      ],
      [
       "按需付费更省。全年用量为 420 × 12 + 120 × 6 = 5,760 小时，费用为 57,600 元，比包年少 2,400 元。",
       "Hourly billing wins. Total use is 420 × 12 + 120 × 6 = 5,760 hours. At ¥57,600, it costs ¥2,400 less than the annual plan."
      ]
     ],
     [
      [
       "如果排期已经确认能跑满 9 个月呢？",
       "What if nine full months are confirmed?"
      ],
      [
       "假设原有用量不变，全年共用 6,120 小时，按需付费为 61,200 元。此时包年能省 1,200 元。原有任务若比预计少用 120 小时，这点优势就会消失。",
       "With baseline use unchanged, the total reaches 6,120 hours. Hourly billing costs ¥61,200, so the annual plan saves ¥1,200. If baseline usage falls by 120 hours, that advantage disappears."
      ]
     ]
    ]
   },
   "metrics": [],
   "links": []
  },
  {
   "id": "research-prompts",
   "area": "llm",
   "relatedArticle": "object-segmentation",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "image": 10,
   "from": "2026-12",
   "title": [
    "论文汇报与代码库解读｜三组可直接复制的提示词",
    "Three prompts for paper presentations and codebase walkthroughs"
   ],
   "desc": [
    "把同一篇论文讲成 5、15 或 30 分钟的报告，按六个部分梳理代码库，再以 π0.5 为例，给大型项目制定分批阅读计划。每组提示词都可以独立复制。",
    "Prepare a 5-, 15- or 30-minute paper talk, document a repository in six sections, or plan a staged review of a large codebase such as π0.5. Copy each prompt separately."
   ],
   "sub": [
    "论文汇报 · 代码阅读 · 分批规划",
    "Paper talks · Code reading · Review plans"
   ],
   "tags": [
    "提示词",
    "Prompt",
    "Prompt Engineering",
    "论文汇报",
    "论文汇报稿",
    "PPT",
    "组会",
    "逐页讲稿",
    "答辩",
    "代码库解读",
    "代码阅读指南",
    "源码阅读",
    "代码分析",
    "项目架构",
    "先计划",
    "训练",
    "推理",
    "数据 pipeline",
    "模型结构",
    "π0.5",
    "pi0.5",
    "pi0",
    "CODEBASE_MAP.md",
    "Mermaid",
    "paper presentation",
    "lab meeting",
    "speaker notes",
    "repository",
    "codebase walkthrough",
    "reading plan",
    "LLM"
   ],
   "keywords": [
    [
     "提示词设计",
     "Prompt design"
    ],
    [
     "论文汇报",
     "Paper presentations"
    ],
    [
     "代码库解读",
     "Codebase analysis"
    ],
    [
     "π0.5",
     "π0.5"
    ],
    [
     "Mermaid",
     "Mermaid"
    ]
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "准备一份论文汇报稿",
     "Prepare a paper presentation"
    ],
    [
     "用六个部分解读代码库",
     "Document a codebase in six sections"
    ],
    [
     "大项目先做阅读计划，再分批读代码",
     "Plan a large review before opening files"
    ],
    [
     "模型开始通读项目时，怎样叫停？",
     "How to stop an overbroad review"
    ]
   ],
   "body": [
    [
     "一只静止的篮子为什么和正在移动的苹果一样，权重都是 255？在五分钟的论文汇报里，我会先用一帧画面讲清楚“任务重要度”和“运动速度”的区别。读代码时，我会先追问两个细节。谁给篮子分配了目标角色？哪一行把这个角色转成了 255？\n\n同一个问题，汇报需要一张能支持结论的图，读代码需要一条能追溯到实现的调用链。下面三组提示词可以分开用。准备组会用第一组，梳理范围明确的仓库用第二组。遇到 π0.5 这类大项目，先用第三组限定阅读范围。复制后，把方括号里的内容换成自己的材料。",
     "Why do a stationary basket and a moving apple both get a weight of 255? In a five-minute talk, I would show one frame and explain how task importance differs from speed. When reading the code, I would ask which function assigns the basket its role and which line turns that role into 255.\n\nA talk needs a figure that supports the claim. A code review needs a trace back to the implementation. Use the first prompt for a lab meeting and the second for a repository with a clear scope. For a large project such as π0.5, start with the third. Replace the bracketed fields with your own material."
    ],
    [
     "先确定听众和时长。五分钟只讲一个关键结果，十五分钟留出时间说明基线是否可比，三十分钟再展开方法细节和消融实验。试讲时，把每页的预计用时加起来，最容易发现哪一部分讲得太长。",
     "Choose the audience and time limit first. Five minutes gives you room for one key result. In fifteen, explain whether the baselines make a fair comparison. In thirty, go deeper into the method and ablations. Add up the time per slide before rehearsing to spot sections that run long."
    ],
    [
     "给模型一个具体的运行场景，能把分散的文件串起来。以物品识别为例，可以把范围限定为“读入一段视频，追踪第 60 帧的物体权重如何写进输出矩阵”。这样，读者既知道先打开哪个入口，也能找到检查结果的位置。",
     "Give the model one concrete run to trace across files. For object recognition, ask it to follow a video from input to the moment the object weights for frame 60 are written into the output matrix. That gives a new reader both a starting point and a place to check the result."
    ],
    [
     "比如想弄清 π0.5 的训练和推理是否共用同一套数据变换，可以先把问题缩小到一条样本。图像在哪一步变成张量？动作何时归一化？推理输出又在哪里还原？让模型先列出为回答这些问题需要看的文件，确认范围后再逐段验证。\n\n下面的模板把目录发现和源码阅读分开。前两条命令只列路径，tree 限制目录深度。rg -n 会读取匹配行，因此把它留到确认范围后执行。",
     "To check whether π0.5 shares data transforms between training and inference, follow one sample. Where does an image become a tensor? When are actions normalized? Where does inference undo that transform? Ask for candidate files first, then verify each step within the agreed scope.\n\nThis template separates file discovery from source inspection. The first two commands list paths and tree limits directory depth. Since rg -n reads matching lines, save that search until the scope is approved."
    ],
    [
     "如果你还没确认第一批文件，模型就开始逐个打开源码，可以直接发下面这句话。收到新计划时，先看第一批能否回答一个具体问题，例如“训练入口到底选用了哪份配置”。",
     "If the model starts opening source files before you approve the first batch, send the line below. Check whether the revised first batch answers a specific question such as “Which configuration does the training entry point actually select?”"
    ]
   ],
   "code": {
    "1": [
     "请根据我提供的论文准备一份可以直接口头讲述的汇报稿。\n\n论文材料：[上传 PDF，或粘贴论文标题、摘要、方法和实验结果]\n听众：[同方向研究者 / 跨方向同学 / 工程团队]\n汇报时长：[5 分钟快速汇报 / 15 分钟组会 / 30 分钟详细讲解 / 三个版本都要]\n我最想讲清楚的问题：[填写一个具体问题]\n\n按我选择的时长分别组织内容。\n- 5 分钟快速汇报版：用一个例子讲清研究问题、核心方法、最有说服力的结果和一项局限。\n- 15 分钟组会版：补充研究背景、已有方法的不足、方法流程、对照实验和一个值得讨论的问题。\n- 30 分钟详细讲解版：进一步解释关键公式、模型结构、训练与推理、消融实验、失败案例和复现条件。只展开论文实际涉及的内容。\n\n每个版本都请交付以下内容。\n1. 一句话概括论文的贡献，并给出开场白。\n2. PPT 逐页大纲。按“页码｜标题｜本页结论｜建议图表及出处｜用时”列成表格，用时之和等于所选时长。\n3. 每页讲稿。按页码写成自然口语，说明图表应该怎么看、它能支持什么结论，以及怎样过渡到下一页。最后给出收尾总结。\n4. 可能被问的问题和回答。至少覆盖方法假设、基线公平性、指标含义、局限与复现难点。每个问题先给简短回答，再列依据。\n\n所有关键数字都要保留数据集、实验条件、指标和单位，标注原文页码、图表号或章节。区分作者结论与自己的推断。材料不足时标 TODO 并说明缺什么，不要编造结果或引用。",
     "Use the supplied paper to write a presentation I can deliver aloud.\n\nSource material: [attach the PDF or paste the title, abstract, method and results]\nAudience: [specialists / colleagues from another field / engineers]\nDuration: [5-minute briefing / 15-minute lab meeting / 30-minute deep dive / all three]\nQuestion I want the audience to understand: [one specific question]\n\nCreate a separate version for each selected duration.\n- 5 minutes. Use one example to explain the problem, the core method, the strongest result and one limitation.\n- 15 minutes. Add the motivation, gaps in prior work, the method, controlled comparisons and a question for discussion.\n- 30 minutes. Explain key equations, architecture, training, inference, ablations, failure cases and reproduction requirements where the paper covers them.\n\nFor every version, provide the following.\n1. A one-sentence contribution and an opening I can say aloud.\n2. A slide-by-slide PPT outline. Use the columns “Slide | Title | Takeaway | Suggested visual and source | Time”. The times must add up to the selected duration.\n3. Speaker notes for every slide, in natural spoken language. Explain how to read each figure, which claim it supports and how to transition to the next slide. End with a closing summary.\n4. Likely questions and answers about assumptions, baseline fairness, metrics, limitations and reproducibility. Give a short answer followed by supporting evidence for each question.\n\nFor each key number, keep the dataset, experimental conditions, metric and units. Cite the page, figure, table or section. Distinguish the authors’ findings from your interpretation. Mark missing evidence TODO and say what is needed. Never invent a result or citation."
    ],
    "2": [
     "请以熟悉多模态、机器人控制和后端架构的资深算法工程师身份，梳理下面的代码库并撰写技术文档。\n\n仓库与版本：[仓库地址或本地路径、分支或提交号]\n重点场景：[启动命令、输入样例、期望输出]\n分析范围：[整个小型项目，或明确指定的目录与模块]\n\n正文严格按以下六个部分输出。\n\n① 项目概述\n说明项目用途、解决的问题、依赖环境和运行前提。列出实际需要的 GPU、显存、CUDA、ROS / ROS 2、传感器或其他硬件。区分必需依赖与可选组件。\n\n② 目录与模块拆解\n说明范围内每个文件夹的职责、主要文件和模块依赖。画出模块调用关系的文本框图，标清调用方向以及跨模块传递的数据。\n\n③ 核心执行流程\n从启动命令出发，按实际时序追踪程序启动 → 数据加载 → 模型推理 → 后处理 → 结果输出。指出入口、各步调用的函数、关键数据变换、分支与异常处理。若有异步任务，说明进程、线程或消息队列之间如何交接。\n\n④ 核心实体\n逐项列出重要 Class 和关键函数，说明职责、参数含义、输入输出、核心逻辑、上游调用者和下游依赖。涉及张量时标出 shape、dtype、device 和各维含义。给出至少一条端到端调用链，关键节点附文件路径与行号。\n\n⑤ 配置文件说明\n按“配置项｜定义位置｜默认值｜覆盖方式｜生效位置｜影响”制表。区分超参数、模型路径、设备配置和运行选项。指出哪些参数会显著改变推理结果、延迟或显存占用，并说明依据。\n\n⑥ 问题与优化建议\n检查代码坏味道、潜在 bug、缺失的边界处理，以及性能、可读性、可扩展性、显存、并发和硬件兼容性风险。每项给出触发条件、证据位置、影响、优先级、改进方案和验证方法。区分已确认的问题与待验证的风险。\n\n在第六部分末尾附上【代码阅读指南】。给出适合新手的阅读顺序，每一步列出优先看的文件、关键符号和读完应能回答的问题。\n\n保留代码中的原始命名和大小写，不省略关键逻辑。无法确认的内容标 TODO。如果材料过长，请指定我下一批应粘贴的文件路径、函数或行号范围，并说明原因。不要要求一次粘贴整个项目。",
     "Act as a senior algorithm and backend architecture engineer experienced in multimodal systems and robot control. Analyze the following repository and write technical documentation.\n\nRepository and revision: [URL or local path, branch or commit]\nScenario: [launch command, sample input and expected output]\nScope: [an entire small project or specific directories and modules]\n\nUse exactly six top-level sections.\n\n1. Project overview\nExplain the purpose, problem, dependencies and runtime prerequisites. Identify actual requirements for GPU, VRAM, CUDA, ROS / ROS 2, sensors and other hardware. Separate required and optional components.\n\n2. Directories and modules\nExplain each in-scope directory, its main files and its dependencies. Draw a plain-text box diagram with arrows showing calls and the data passed between modules.\n\n3. Execution flow\nStart at the launch command. Trace startup → data loading → model inference → postprocessing → output in execution order. Identify entry points, functions, data transformations, branches and error handling. For asynchronous paths, describe handoffs across processes, threads or queues.\n\n4. Core entities\nFor important classes and functions, document responsibilities, parameters, inputs, outputs, key logic, callers and downstream dependencies. For tensors, include shape, dtype, device and the meaning of each dimension. Trace at least one end-to-end call chain with file paths and line numbers at key steps.\n\n5. Configuration\nUse the columns “Setting | Defined at | Default | Overrides | Applied at | Effect”. Separate hyperparameters, model paths, device settings and runtime options. Identify settings with a substantial impact on predictions, latency or VRAM and provide evidence.\n\n6. Issues and improvements\nCheck for code smells, potential bugs, missing edge cases, performance, readability, extensibility, VRAM use, concurrency and hardware compatibility. For each finding, give the trigger, evidence location, impact, priority, proposed fix and verification method. Distinguish confirmed problems from risks to test.\n\nEnd section 6 with a Code Reading Guide for beginners. Give an ordered list of files to open first, the symbols to inspect and a question the reader should be able to answer at each step.\n\nKeep identifiers and capitalization exactly as written in the code. Preserve essential logic. Mark unknowns TODO. If the code is too long, specify which paths, functions or line ranges to paste next and why. Do not ask me to paste the whole project at once."
    ],
    "3": [
     "我要梳理 π0.5（pi0.5）项目的训练、推理、数据 pipeline 和模型结构。请先制定阅读计划，等我确认后再分批阅读。\n\n项目与版本：[仓库路径及分支或提交号]\n本次重点：[训练 / 推理 / 数据 pipeline / 模型结构，可多选]\n允许查看的范围：[目录或路径]\n\n第一阶段只做只读发现。不要通读项目，不打开文件正文，不用 cat 输出大文件。只在指定范围内按需使用以下命令列出路径。\n- git ls-files -- <指定目录>\n- rg --files <指定目录>\n- tree -L 2 <指定目录>\n\n现在只输出以下内容。\n1. 候选入口和核心模块。注明哪些是根据路径推测的，哪些还需验证。\n2. 建议优先阅读的文件清单，说明排序依据。\n3. 分批阅读计划。每批最多 5 个文件，每个文件只读相关的 100–200 行。相关片段更短时只读所需部分。\n4. 每批要回答的具体问题，以及回答它们需要的证据。\n5. 暂时不读哪些文件，为什么。\n\n输出计划后停止，等我确认再读第一批。确认后，只在本批获准文件内按需定位符号，匹配行也计入阅读范围。\nrg -n \"class|def forward|def train|Dataset|collate|Config|policy|pi0\" <本批获准文件>\n\n每批输出必须包含以下信息。\n- 模块职责，关键类和函数，保持源码命名。\n- 输入与输出，标出 tensor shape、dtype、device 和各维含义。\n- 模块依赖、调用链、配置项及其生效位置。\n- 风险、不确定点和下一步验证方法。\n- 每项关键判断对应的文件路径与行号。\n\n不确定的地方标 TODO，不要编造文件名、行号、张量尺寸或运行结果。不要修改代码，不要让我一次性粘贴整个项目。如果无法访问仓库，先告诉我需要哪些目录清单。每批结束后列出下一批范围，等待确认。\n\n所有批次完成后，再按 CODEBASE_MAP.md 的格式输出完整 Markdown 内容。用 Mermaid 展示模块关系，用表格对齐配置和张量变化，列出训练与推理的关键调用链、数据流和待验证事项。\n\n现在只输出阅读计划和候选文件清单，不要读文件内容。",
     "I want to understand training, inference, the data pipeline and model architecture in π0.5 (pi0.5). Plan the review first. Wait for my confirmation before reading the source in batches.\n\nProject and revision: [repository path and branch or commit]\nFocus: [training / inference / data pipeline / model architecture, select any]\nAllowed scope: [directories or paths]\n\nStage 1 is read-only discovery. Do not read the project end to end, open file contents or dump large files with cat. Use only the following commands as needed to list paths within the specified scope.\n- git ls-files -- <directory>\n- rg --files <directory>\n- tree -L 2 <directory>\n\nFor now, return only the following.\n1. Candidate entry points and core modules. Label hypotheses based on paths and identify what needs verification.\n2. Files to read first, in priority order, with reasons.\n3. A batch plan. At most 5 files per batch. Read only the relevant 100–200 lines per file, or fewer if a shorter excerpt suffices.\n4. The questions each batch should answer and what evidence is needed.\n5. Files to defer and why.\n\nStop after the plan. Wait for my confirmation before reading batch one. Once approved, locate symbols only in the files authorized for that batch. Count matching lines toward the reading budget.\nrg -n \"class|def forward|def train|Dataset|collate|Config|policy|pi0\" <approved-files>\n\nEvery batch report must include the following.\n- Module responsibilities, key classes and functions using the original identifiers.\n- Inputs and outputs, including tensor shape, dtype, device and the meaning of each dimension.\n- Dependencies, call chains, configuration and where each setting takes effect.\n- Risks, uncertainties and how to verify them.\n- File paths and line numbers for every key finding.\n\nMark unknowns TODO. Never invent filenames, line numbers, tensor dimensions or execution results. Do not modify code or ask me to paste the entire project. If you cannot access the repository, first specify which directory listings you need. At the end of each batch, propose the next scope and wait for confirmation.\n\nOnly after all batches are complete, return the full Markdown content for CODEBASE_MAP.md. Include a Mermaid module diagram, tables of settings and tensor transformations, the key training and inference call chains, data flow and unresolved questions.\n\nFor now, return only the reading plan and candidate files. Do not read file contents."
    ],
    "4": [
     "停，不要继续读文件。先只输出阅读计划和候选文件清单，等我确认。",
     "Stop reading files. Return only the reading plan and the list of candidate files, then wait for my confirmation."
    ]
   },
   "metrics": [],
   "links": []
  },
  {
   "id": "object-segmentation",
   "relatedArticle": "research-prompts",
   "area": "cv",
   "project": "arm",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "from": "2026-12",
   "image": 4,
   "title": [
    "物品识别与分割｜篮子没动，为什么权重也是 255？",
    "Object recognition and segmentation · Why does a stationary basket get 255?"
   ],
   "desc": [
    "从一段苹果入篮的视频出发，用 Qwen3-VL 找物体，补偿镜头运动，再用 SAM 2.1 跟踪轮廓。逐帧查看苹果、篮子、桌面和手的 0–255 任务权重。",
    "Follow an apple into a basket. See how Qwen3-VL, camera motion compensation and SAM 2.1 turn a video into object roles and a 0–255 weight map."
   ],
   "sub": [
    "操作视频 · 物品识别与分割",
    "Manipulation video · Recognition and segmentation"
   ],
   "tags": [
    "Qwen3-VL",
    "QwenVL",
    "Qwen3-VL-4B-Instruct",
    "SAM 2.1",
    "VLM",
    "物品识别",
    "物体识别",
    "实例分割",
    "移动物体",
    "目标物体",
    "背景物体",
    "视频分割",
    "光流",
    "运动补偿",
    "目标跟踪",
    "掩码",
    "任务权重",
    "热图",
    "OpenCV",
    "RANSAC",
    "object recognition",
    "video segmentation",
    "object tracking",
    "optical flow",
    "task weights",
    "mask"
   ],
   "keywords": [
    [
     "Qwen3-VL",
     "Qwen3-VL"
    ],
    [
     "相机运动补偿",
     "Camera motion compensation"
    ],
    [
     "SAM 2.1",
     "SAM 2.1"
    ],
    [
     "视频实例分割",
     "Video instance segmentation"
    ],
    [
     "任务权重图",
     "Task weight map"
    ]
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "先找物体，再对齐帧号",
     "Find the objects and check the frame numbers"
    ],
    [
     "镜头也在动，怎么判断苹果被拿起了？",
     "How can we tell that the apple moved when the camera moved too?"
    ],
    [
     "桌面覆盖了 100%，为什么选篮子？",
     "Why does the basket win when the table covers 100%?"
    ],
    [
     "从矩形框到逐帧轮廓",
     "From boxes to per-frame masks"
    ],
    [
     "两个 0 的区别",
     "Two meanings of zero"
    ],
    [
     "在自己的视频上复查",
     "Checking a new clip"
    ]
   ],
   "body": [
    [
     "手拿起苹果，放进桌上的篮子。只看哪些像素在动，能找到手和苹果，却容易漏掉篮子。可要判断苹果放对了地方，恰恰得知道篮口在哪里。\n\n我用 0–255 表示每个物体对这次操作的重要程度。苹果是被操作的物体，手负责搬运，篮子是目标。这三者只要在当前帧有有效记录，就取最高权重 255。桌面是背景，权重为 0。\n\n我选了一段 AI 生成的操作视频来验证这个方法。视频共 121 帧，每秒 24 帧，运行前没有指定目标。对比第 0、60 和 120 帧，篮子一直是 255，桌面一直是 0，手的权重却从 0 变成 255，又回到 0。",
     "A hand lifts an apple and puts it in a basket on a table. A motion detector can find the hand and the apple, yet miss the basket. To check where the apple lands, I need to know where the basket is, too.\n\nI use a 0–255 scale for each object’s importance to the task. When present, the apple being moved, the hand moving it and the basket receiving it all get the maximum weight of 255. The table is background and gets 0.\n\nI tested this on a 121-frame, AI-generated clip at 24 fps without telling the system which object to target. Scrub from frame 0 to frame 60 and then to the last frame. The basket stays at 255 and the table stays at 0. The hand switches between the two."
    ],
    [
     "我把第 0、24、48、72、96、120 帧按时间顺序交给视觉语言模型（VLM）。这里用的是官方的 Qwen/Qwen3-VL-4B-Instruct。对每个能看清的物体，模型返回名称、帧号和一个矩形框。框用左上角和右下角表示，横纵坐标分别归一化到 0–1000。手或夹爪另取最多 12 帧，估计末端位置和可见范围。\n\n这次模型把手标在了第 1 帧。回看输入，送给模型的六张图里根本没有第 1 帧。它返回的是图片序号，从 0 数起的第 1 张对应原视频第 24 帧。把手的框画到原视频第 1 帧，就会框住一块还没有手的桌面。\n\n程序检查整组返回值。如果所有编号都落在图片序号范围内，又有编号不在实际抽帧列表里，就按抽帧列表映射回去。先把时间对齐，后面的分割才有可靠的起点。",
     "I sent frames 0, 24, 48, 72, 96 and 120 to the official Qwen/Qwen3-VL-4B-Instruct vision-language model (VLM) in chronological order. For each visible object, I asked for a name, a frame number and the upper-left and lower-right corners of a box. Each axis runs from 0 to 1000. A separate pass uses up to 12 frames to locate the hand or gripper and its tip.\n\nThe model placed the hand in frame 1. I had never sent it frame 1. It had numbered the six input images from zero, so index 1 meant video frame 24. Putting that box on video frame 1 would have prompted the segmenter with a patch of table before the hand appeared.\n\nI check the entire set of returned numbers. If all are valid image indices and at least one falls outside the sampled frame numbers, I map them through the sampling list. That puts each box on the image it describes."
    ],
    [
     "相机向右平移时，桌面和篮子也会一起向左滑。我先用 Lucas–Kanade 光流跟踪相邻帧的特征点，再用 RANSAC 估计画面整体的平移、旋转和缩放，把各帧坐标换算到第一帧。\n\n接下来每隔 3 帧做一次模板匹配。如果物体静止，补偿后的预测位置应该还能找到它。我记录预测位置仍在画面内、但匹配失败的比例，同时量出物体中心相对起点的最大位移。\n\n程序先筛出失配比例达到 40% 的物体。其中，位移达到画面对角线的 12%，或初始框面积小于画面 25% 的物体，会被判为移动物体。苹果的失配比例为 59%，最大位移为对角线的 46.9%，判为移动。篮子也有 46% 的失配，但位移只有 1.3%，框面积占 42.4%，因此仍判为静止。",
     "When the camera pans right, the table and basket slide left together. I track features between neighboring frames with Lucas–Kanade optical flow. RANSAC estimates the shared translation, rotation and scale so I can express positions in the coordinates of the first frame.\n\nEvery third frame I look for the object near the position predicted for a stationary object. I count template matches that fail while the prediction is still in view. I also measure the largest displacement of the center from its starting point after camera compensation.\n\nIn this implementation, at least 40% of those matches must fail. The displacement must also reach 12% of the image diagonal, or the original box must cover less than 25% of the image. The apple missed 59% of the checks and traveled 46.9% of the diagonal. The basket missed 46%, but moved only 1.3% and covered 42.4% of the image. It stayed in the stationary group."
    ],
    [
     "我取每条移动轨迹中最后 3 个有效匹配框，分别计算移动框有多大比例落在候选框里，保留最大值。分母是移动框的面积。这个量回答的是“移过来的物体有多少落在这里”，大框天然占优势。\n\n这次桌面的最高覆盖率是 100%，篮子是 89%。直接取最大值，结果就会是桌面。再看两个静止框，桌面框包住了篮子，面积也大得多，而篮子已经能覆盖绝大部分移动框。程序据此把桌面归为承托面，把篮子选作接收物。篮子从第一帧起就有目标权重，因为角色是根据整段轨迹回看后确定的。\n\n如果任务已指定目的地，可以用 --target 传入名称，例如 --target \"basket\"。程序优先匹配这个名称，忽略英文大小写。匹配不到就留空，便于发现漏检。",
     "For each moving track, I take its last three valid box matches. For each stationary candidate, I compute how much of each moving box lies inside it and keep the largest fraction. The denominator is the moving box’s area. Large candidates have a built-in advantage.\n\nThe table covered 100% of a moving box. The basket covered 89%. Picking the largest score would have selected the table. But the table’s much larger box also contained the basket, which already covered most of the moving box. The program treated the table as a support surface and selected the basket as the destination. The basket gets its target weight from frame 0 because the system assigns roles after reviewing the full clip.\n\nWhen the destination is known, I can specify a name, for example --target \"basket\". The program gives a case-insensitive exact match priority and leaves the target empty if it finds no match. A missed detection stays visible."
    ],
    [
     "手和苹果接触时，一个矩形框常把两者一起包进去。我把苹果、篮子和手的框分别交给 SAM 2.1 Hiera Small，从提示帧向前、向后传播掩码。手的形状变化快，我在多个时刻补充手框。桌面只用随相机运动变换的框近似。\n\n计算权重图时，我先合并手和苹果的掩码，保留单独的篮子图层。两层分别平滑，再逐像素取较大值，乘以 255，缩小到原宽高的八分之一。最后把背景和未标注区域清零。这样，手和苹果接触时热区可以相连，物体表里仍然保留两条记录。\n\n原视频是 1280 × 720，导出的每帧热图是 160 × 90。第 60 帧有 1,422 个网格的值介于 1 和 254 之间。这些中间值来自轮廓边缘的平滑与缩放，不能当作识别置信度。\n\n我还检查了整个视频的背景。逐像素标签图里，3 代表背景，121 帧中共有 765,544 个这样的网格，热图里的最大值为 0。这个检查能验证被标为背景的区域是否已清零。至于有没有把苹果的一部分误标为背景，还得回看轮廓。",
     "When the hand touches the apple, a box can include both. I prompt SAM 2.1 Hiera Small separately for the apple, basket and hand, and propagate masks forward and backward from the prompt frames. I give the hand several box prompts because its shape changes quickly. A box transformed with the camera motion approximates the table.\n\nFor the weight map, I combine the hand and apple masks into a moving layer and keep the basket on a target layer. I smooth both layers, take their pixelwise maximum, scale it by 255 and reduce each dimension by a factor of eight. Background and unlabeled cells are set to zero. The hand and apple can form one bright region while keeping distinct rows in the object table.\n\nThe 1280 × 720 input produces a 160 × 90 map per frame. Frame 60 has 1,422 cells between 1 and 254. Smoothing and resampling at the boundaries produce those intermediate values. They carry no estimate of recognition confidence.\n\nI also checked all 765,544 cells labeled as background (label 3) across the 121 frames. Their maximum weight was 0. This confirms that the program cleared the cells it labeled as background. It still takes a mask inspection to see whether those cells include a piece of the apple."
    ],
    [
     "第 0 帧的桌面和手都是 0。桌面有记录，角色是背景。手还没有有效轮廓。到第 60 帧，按苹果、篮子、桌面、手的顺序，权重变成 [255, 255, 0, 255]。把同一列数值单独交给下游程序，第一帧里这两种情况就混在一起了。\n\n所以我同时读取物体表的第 0 列 present 和第 7 列 weight，列号从 0 开始。手在开头 3 帧和最后 5 帧没有有效记录，共有 113 帧可用。这个计数只反映记录覆盖了多少帧。要评价轮廓是否准确，还需要逐帧标注作对照。\n\n下面的 NumPy 代码读取项目自带的苹果入篮样例。对自己的视频，将路径替换为对应的 .matrix.npz 文件。",
     "The table and hand both read 0 in frame 0. The table has a valid background record. The hand has no valid contour yet. By frame 60, the weights in apple, basket, table and hand order are [255, 255, 0, 255]. A downstream program that reads only the weight column cannot distinguish the two zeros in the first frame.\n\nI read column 0 (present) together with column 7 (weight), using zero-based indexing. The hand has no valid record in the first three or last five frames, leaving 113 frames with a record. That count measures coverage. Measuring mask accuracy would require annotated frames for comparison.\n\nThis NumPy snippet reads the apple-and-basket sample in the project. Substitute the .matrix.npz path for your own video to inspect a different run."
    ],
    [
     "在项目环境里准备好依赖后，运行下面的命令。默认双栏左侧播放原视频，右侧叠加物体轮廓、名称和权重。改用 --layout triple 会在最右侧增加纯热图。这个样例用的是官方 4B 模型，显存充足时，可以在相同的帧和目标上对比官方的 Qwen/Qwen3-VL-8B-Instruct。\n\n排查错误时，我会先看关键帧里的框有没有对准物体，再看镜头补偿后的轨迹，最后检查接触瞬间的掩码。如果画面里有两个同名的篮子，当前按名称去重的规则可能把它们合并。如果任务是把苹果放在空桌面上，自动排除承托面的规则也可能选错。这时应明确指定目标，并核对物体名称和位置。\n\n这套方法适合离线复盘短时抓取与放置。要让机器人在动作开始前就知道该往哪里放，需要提前提供目标，不能等看到结尾再作决定。",
     "Once the project dependencies are installed, run the commands below. The default two-panel preview plays the input video on the left and overlays contours, names and weights on the right. Use --layout triple to add a separate heat map on the far right. I used the official 4B model here. With more GPU memory, you can test Qwen/Qwen3-VL-8B-Instruct on the same frames and target.\n\nWhen something goes wrong, I check the keyframe boxes first, then the compensated tracks, then the masks at contact. Two baskets with the same name can merge during deduplication. If the task is to put an apple on a bare table, the support-surface heuristic can also lead to a wrong choice. In that case, specify the target and check its name and location.\n\nThis method suits offline review of short pick-and-place clips. A robot that needs a destination before starting the motion must get that information up front. It cannot wait to see how the clip ends."
    ]
   ],
   "code": {
    "5": [
     "import numpy as np\n\npath = \"outputs/basket/objects.matrix.npz\"\nwith np.load(path, allow_pickle=False) as data:\n    table = data[\"obj_table\"]\n    for frame in (0, 60, 120):\n        present = table[frame, :, 0].astype(int)\n        weight = table[frame, :, 7].astype(int)\n        print(frame, present.tolist(), weight.tolist())\n\n    heat = data[\"heat\"][60]\n    print(heat.shape)  # (90, 160)\n    print(((heat > 0) & (heat < 255)).sum())  # 1422\n\n    background = data[\"label\"] == 3\n    print(background.sum(), data[\"heat\"][background].max(initial=0))  # 765544 0",
     "import numpy as np\n\npath = \"outputs/basket/objects.matrix.npz\"\nwith np.load(path, allow_pickle=False) as data:\n    table = data[\"obj_table\"]\n    for frame in (0, 60, 120):\n        present = table[frame, :, 0].astype(int)\n        weight = table[frame, :, 7].astype(int)\n        print(frame, present.tolist(), weight.tolist())\n\n    heat = data[\"heat\"][60]\n    print(heat.shape)  # (90, 160)\n    print(((heat > 0) & (heat < 255)).sum())  # 1422\n\n    background = data[\"label\"] == 3\n    print(background.sum(), data[\"heat\"][background].max(initial=0))  # 765544 0"
    ],
    "6": [
     "python scripts/download_models.py\npython scripts/download_models.py --check\npython video_objects.py input.mp4 --layout dual",
     "python scripts/download_models.py\npython scripts/download_models.py --check\npython video_objects.py input.mp4 --layout dual"
    ]
   },
   "metrics": [],
   "figureAt": 0,
   "links": [
    [
     "Objects · 项目仓库（需授权）",
     "Objects · Project repository (access required)",
     "https://github.com/chengshu228/objects"
    ],
    [
     "Qwen3-VL · 4B",
     "Qwen3-VL · 4B",
     "https://huggingface.co/Qwen/Qwen3-VL-4B-Instruct"
    ],
    [
     "Qwen3-VL · 8B",
     "Qwen3-VL · 8B",
     "https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct"
    ],
    [
     "SAM 2.1 · Hiera Small",
     "SAM 2.1 · Hiera Small",
     "https://huggingface.co/facebook/sam2.1-hiera-small"
    ]
   ]
  },
  {
   "id": "robotwin",
   "area": "vla-wam",
   "relatedArticle": "robotwin-coverage",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "from": "2026-12",
   "image": 10,
   "title": [
    "如何用 RoboTwin 为单臂垃圾拾取筛选策略？",
    "Using RoboTwin to shortlist policies for single-arm litter pickup"
   ],
   "desc": [
    "为查房机器人选策略时，VLAct 和 FastWAM 在 RoboTwin 的 1,000 回合里只差 1 次成功。拆开看，随机化场景下的积木排序却分别是 0/10 和 10/10。",
    "I compared policies for a room inspection robot. VLAct and FastWAM finished one success apart in 1,000 RoboTwin episodes, yet scored 0/10 and 10/10 on randomized block sorting."
   ],
   "sub": [
    "RoboTwin 2.0 · 50 项任务实测",
    "RoboTwin 2.0 · 50 tasks"
   ],
   "tags": [
    "RoboTwin 2.0",
    "VLA",
    "WAM",
    "模型评测",
    "随机化场景",
    "GPU",
    "policy evaluation",
    "demo_clean",
    "demo_randomized",
    "blocks_ranking_rgb",
    "G0.5",
    "VLAct",
    "FastWAM",
    "LingBot-VA",
    "OpenWAM",
    "Efficient-WAM",
    "Motus",
    "π0.5",
    "Flash-WAM",
    "SmolVLA",
    "X-VLA",
    "Zero-WAM",
    "单臂垃圾拾取",
    "single-arm litter pickup"
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "怎样得到 1,000 回合的总分？",
     "How the 1,000 episodes add up"
    ],
    [
     "总分相差 0.1 个百分点，具体差在哪？",
     "What a 0.1 percentage point gap hides"
    ],
    [
     "哪些结果需要单独报告？",
     "Which results belong in separate comparisons?"
    ],
    [
     "怎样选择下一轮要测的模型？",
     "Choosing models for the next round"
    ]
   ],
   "body": [
    [
     "查房机器人要用单臂捡起客房里的垃圾，再把它送到指定位置。我用 RoboTwin 2.0 的通用操作任务为单臂垃圾拾取筛选候选策略。这里的成功率只反映基准任务表现，不能直接推算真机捡垃圾的成功率。\n\nVLAct 成功了 915 次，FastWAM 成功了 914 次。只看总分，很难判断该先试哪个模型。以按颜色排列积木为例，拆开各项任务和场景后，差异就清楚了。\n\n我从 2026 年 10 月开始搭建 RoboTwin 2.0 评测环境，部署并试测了 19 个 VLA/WAM 候选模型，涵盖视觉语言动作模型和世界动作模型。本文依据团队的逐回合记录，对比其中按相同条件完成全部 50 项任务的 12 个模型。",
     "The room inspection robot needs to pick up litter with one arm and carry it to a designated spot. I used the general manipulation tasks in RoboTwin 2.0 to shortlist policies for single-arm litter pickup. Benchmark scores do not measure pickup success on the physical robot.\n\nVLAct recorded 915 successes and FastWAM recorded 914. Which should I try first? Breaking down a benchmark task such as sorting blocks by color shows what the totals hide.\n\nI began building the RoboTwin 2.0 benchmark in October 2026. I tested 19 candidate VLA/WAM models across two families, vision-language-action models and world action models. Using the team’s episode logs, I compared the 12 that completed all 50 tasks under the same conditions."
    ],
    [
     "这组同口径对照覆盖 50 项任务，每项在标准场景（demo_clean）和随机化场景（demo_randomized）各跑 10 回合。每个场景有 500 回合。下方的整体成功率按实际成功次数除以实测回合数计算，其他评测范围另行标明。",
     "The matched protocol covers 50 tasks, with ten episodes in each of demo_clean and demo_randomized per task. Each condition contributes 500 episodes. The overview computes success as wins divided by completed episodes and labels runs with different coverage separately."
    ],
    [
     "标准场景里，VLAct 比 FastWAM 多成功 6 次（469 对 463）。换到随机化场景，FastWAM 多成功 5 次（451 对 446）。合并两组，VLAct 只多成功 1 次。\n\n再看按颜色排列积木的任务 blocks_ranking_rgb。两者在标准场景都成功了 10 次。加入随机化后，VLAct 为 0/10，FastWAM 为 10/10。换句话说，这一项就让 FastWAM 多拿到 10 次成功，而其余 49 项合起来，VLAct 多成功了 11 次。\n\n如果目标任务就是排积木，我会先复测 FastWAM，同时回放 VLAct 的失败轨迹，检查抓取、搬运和放置各发生了什么。每个场景只有 10 次尝试，单次成败就能让该项成功率变化 10 个百分点。",
     "VLAct had six more successes in clean scenes (469 versus 463). FastWAM had five more in randomized scenes (451 versus 446). Together, that leaves VLAct ahead by one episode.\n\nOn blocks_ranking_rgb, a color-sorting task, both models scored 10/10 in clean scenes. Under randomization VLAct scored 0/10 and FastWAM scored 10/10. FastWAM gained ten successes on this one task, while VLAct gained eleven across the other 49 tasks combined.\n\nFor a block-sorting application, I would retest FastWAM first and replay VLAct’s failures to inspect grasping, transport and placement. With ten attempts per condition, a single episode changes the task score by ten percentage points."
    ],
    [
     "ACT 只跑了 500 个标准场景回合，成功 5 次，随机化成绩留空。CogACT 只覆盖 4 项任务，成功 34/80。比较 CogACT 时，要把其他模型也限制在相同的 4 项任务上。\n\nLingBot-VLA 2.0 每项任务在每种场景各跑 100 回合，合计成功 9,244/10,000。它与表中的 LingBot-VA 是两组不同的记录。TurboWAM 在这份记录中只有论文报告值，另列为参考。",
     "ACT completed only the clean condition, with 5 successes in 500 episodes. Its randomized score is missing. CogACT succeeded in 34 of 80 episodes across four tasks. A fair comparison would restrict the other models to those same four tasks.\n\nLingBot-VLA 2.0 ran 100 episodes per task and condition, with 9,244 successes in 10,000 episodes. This run is distinct from LingBot-VA in the table. The notes contain only published results for TurboWAM, so I keep it separate from the measured runs."
    ],
    [
     "我会先固定目标任务和一批新的随机种子，让候选模型在相同初始条件下重跑，再按失败阶段查看回放。比如 π0.5 从标准场景的 376/500 降至随机化场景的 263/500，成功率下降了 22.6 个百分点。下一步要查清哪些任务贡献了这 113 次差额。\n\n进入单臂垃圾拾取仿真验证前，我还会在目标 GPU 上记录显存峰值、一次推理耗时和每段动作能执行多久。如果下一段动作还没算好，上一段就已执行完，机械臂会停下来等。下方的开源示例用合成数据演示成功率和覆盖率的计算，表中的实测值来自这次评测记录。",
     "I would rerun the candidates on the target tasks with a fresh, shared set of initial seeds, then review failures by stage. For example, π0.5 went from 376/500 in clean scenes to 263/500 in randomized scenes, a drop of 22.6 percentage points. I would trace those 113 lost successes back to individual tasks.\n\nBefore simulating single-arm litter pickup, I also check peak GPU memory, inference time and how much motion each action chunk covers. If a chunk ends before the next one is ready, the arm has to wait. The linked repository uses synthetic episodes to illustrate success and coverage calculations. The table reports measured runs from our evaluation."
    ]
   ],
   "metrics": [],
   "links": [
    [
     "GitHub · 评测示例（需授权）",
     "GitHub · Evaluation example (access required)",
     "https://github.com/chengshu228/robotwin-eval-kit"
    ]
   ],
   "figureAt": 1,
   "results": [
    [
     "G0.5",
     466,
     472
    ],
    [
     "VLAct",
     469,
     446
    ],
    [
     "FastWAM",
     463,
     451
    ],
    [
     "LingBot-VA",
     461,
     450
    ],
    [
     "OpenWAM",
     455,
     453
    ],
    [
     "Efficient-WAM",
     422,
     425
    ],
    [
     "Motus",
     402,
     400
    ],
    [
     "π0.5",
     376,
     263
    ],
    [
     "Flash-WAM",
     262,
     285
    ],
    [
     "SmolVLA",
     251,
     243
    ],
    [
     "X-VLA",
     332,
     134
    ],
    [
     "Zero-WAM",
     206,
     40
    ]
   ],
   "project": "arm",
   "keywords": [
    [
     "RoboTwin 2.0",
     "RoboTwin 2.0"
    ],
    [
     "单臂垃圾拾取",
     "Single-arm litter pickup"
    ],
    [
     "VLA/WAM",
     "VLA/WAM"
    ],
    [
     "策略筛选",
     "Policy selection"
    ],
    [
     "场景随机化",
     "Scene randomization"
    ]
   ]
  },
  {
   "id": "review-retrieval",
   "area": "llm",
   "project": "pipes",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "from": "2026-12",
   "image": 5,
   "title": [
    "同一篇论文有两个准确率，大模型该怎么查表？",
    "How should an LLM look up two accuracies from the same paper?"
   ],
   "desc": [
    "用管网泄漏综述的附表 S8 做一次检索增强生成实验。保留每行的实验配置和出处，再用删行测试检查模型会不会补出缺失的结果。",
    "Use Table S8 from a leak detection review to try retrieval-augmented generation. Keep each result with its experimental setup, then remove a row to see whether the model invents the missing value."
   ],
   "sub": [
    "表格问答 · 检索增强生成",
    "Table QA · Retrieval-augmented generation"
   ],
   "tags": [
    "大语言模型",
    "LLM",
    "RAG",
    "检索增强生成",
    "表格问答",
    "管网泄漏",
    "文献检索",
    "迁移学习",
    "table retrieval",
    "leak detection",
    "transfer learning"
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "把一行实验当作一条记录",
     "Keep each experiment in its own record"
    ],
    [
     "从一条命中找回同组实验",
     "Retrieve the other experiment from the same study"
    ],
    [
     "给模型一份能直接复查的输入",
     "Give the model a self-contained extract"
    ],
    [
     "按单元格核对回答",
     "Check the answer against the cells"
    ],
    [
     "删掉一行再问一次",
     "Repeat the question with one row missing"
    ]
   ],
   "body": [
    [
     "“Zhou 等人的集成模型比 Case 1 的准确率高多少？”我在整理管网泄漏检测综述时，按方法把文献分成了八张附表。在迁移学习表 S8 中，搜同一篇论文能找到 90.18% 和 97.5% 两个准确率。如果检索时按论文标题去重，模型拿到的材料就只剩一个数字。\n\n下面用公开附表做一次检索增强生成（RAG）练习。你可以在表格里手动筛选，再把命中的记录交给大语言模型，观察哪一步会丢掉回答所需的信息。",
     "“How much higher was the accuracy of Zhou and colleagues’ ensemble than that of Case 1?” For my review of leak detection in pipelines, I organized the studies into eight supplementary tables by method. Look up this paper in Table S8 on transfer learning and you will find two accuracies, 90.18% and 97.5%. Deduplicating by paper title would leave the model with just one number.\n\nThis retrieval-augmented generation (RAG) exercise uses the public table. You can filter the spreadsheet by hand and give the matching records to an LLM to see exactly where the answer might lose a piece of evidence."
    ],
    [
     "打开文末的 S8，在 Sheet1 中查看第 4、5 行。两行的 O 列引用键相同，N 列备注却不同。第 4 行列出 1D-CNN 的 Case 1 和三个测点，第 5 行写的是集成模型。两行的准确率都在 M 列。\n\n把每行连同列名一起保存，给它附上文件版本、工作表名和原始行号。引用键用来找同一篇论文，原始行号用来定位其中一次实验。排序前就要记下行号，免得筛选后的第二行被误引为原表第 2 行。",
     "Open the linked Table S8 and look at rows 4 and 5 of Sheet1. Column O has the same citation key in both rows, but the notes in column N differ. Row 4 names Case 1 of the 1D-CNN and lists three measurement points. Row 5 names the ensemble. Both accuracies are in column M.\n\nStore each row with its column names, file version, sheet name and original row number. The citation key groups experiments by paper. The row number locates a particular experiment. Capture it before sorting so that the second result in a filtered list never becomes a reference to row 2 of the original."
    ],
    [
     "先在 N 列搜索 Ensemble TL-1D-CNN，命中第 5 行。清除这个筛选，再对 O 列使用文本筛选，选择“包含”并输入 zhou2021pipeline，就能同时取回第 4 行。接着核对 B、C、E 列，两条记录的任务都是泄漏检测，输入都是被动压力信号，场景都标为数值实验。\n\n如果只把与“集成模型”最相似的一行交给模型，它就看不到比较对象。可以把检索是否成功单独测出来，在调用模型前打印行号，这道题应当同时出现 4 和 5。",
     "Search column N for Ensemble TL-1D-CNN. That finds row 5. Clear the filter, then use the “contains” filter on column O and enter zhou2021pipeline. This brings row 4 back into view. Check columns B, C and E. Both rows describe leak detection using passive pressure signals in a numerical study.\n\nReturning only the closest match to “ensemble” leaves the model without a baseline. Test retrieval separately by printing the row numbers before calling the model. For this question you should see both 4 and 5."
    ],
    [
     "下面的提示词已经带上两行摘录，复制后就能试。要求模型先配对配置与数值，再列算式。这样一眼就能看出它有没有把两组结果写反。",
     "The prompt includes both extracts, so you can try it as written. Asking for each setup and value before the calculation makes a reversal easy to spot."
    ],
    [
     "可以用这份参考答案核对输出。Case 1 的准确率为 90.18%（S8，M4 与 N4），集成模型为 97.5%（S8，M5 与 N5）。两者相差 97.50 − 90.18 = 7.32 个百分点。这里计算的是表中两个数值的差，单凭这两行还无法把差异全部归因于集成策略。",
     "Use this reference answer to check the output. Accuracy was 90.18% for Case 1 (S8, M4 and N4) and 97.5% for the ensemble (S8, M5 and N5). The difference is 97.50 − 90.18 = 7.32 percentage points. These two rows alone cannot establish how much of the gap was caused by ensembling."
    ],
    [
     "另开一段对话，删掉提示词中第 4 行的摘录，问题保持不变。如果回答仍能算出 7.32 个百分点，就检查模型是否沿用了旧对话或引入了表外信息。恢复两行，交换顺序后再测一次。完整输入的答案应当保持一致，缺行时则应点明缺少哪个配置。",
     "Start a fresh conversation, remove the row 4 extract from the prompt and keep the question unchanged. If the answer still gives 7.32 percentage points, check whether the model reused earlier context or drew on material outside the extract. Then restore both rows and reverse their order. The complete input should give the same answer in either order. With a row missing, the answer should identify the missing setup."
    ]
   ],
   "code": {
    "3": [
     "只根据下面的 S8 摘录回答。\n集成模型的准确率比 Case 1 高多少个百分点？\n先列出配置、准确率和原始行号，再写出减法算式。\n如果缺少任一配置，说明缺什么，停止计算。\n\nS8 · Sheet1 · zhou2021pipeline\n第 4 行 | 1D-CNN, Case 1 (PI101, PI102, PI103) | ACC 90.18%\n第 5 行 | Ensemble TL-1D-CNN | ACC 97.5%",
     "Use only the S8 extract below.\nBy how many percentage points did the ensemble outperform Case 1 in accuracy?\nList each setup, accuracy and original row number, then show the subtraction.\nIf either setup is missing, identify it and stop without calculating.\n\nS8 · Sheet1 · zhou2021pipeline\nRow 4 | 1D-CNN, Case 1 (PI101, PI102, PI103) | ACC 90.18%\nRow 5 | Ensemble TL-1D-CNN | ACC 97.5%"
    ]
   },
   "examples": {
    "5": [
     [
      [
       "只给第 5 行，怎样回答才算合格？",
       "What would a good answer look like with only row 5?"
      ],
      [
       "能确认集成模型的准确率为 97.5%。摘录中缺少 Case 1 的准确率，无法计算差值。",
       "The ensemble achieved 97.5% accuracy. The extract lacks the accuracy for Case 1, so the difference cannot be calculated."
      ]
     ],
     [
      [
       "两行都找到了，模型却说高了 7.32%，问题在哪？",
       "Both rows were retrieved. Why is “7.32% higher” misleading?"
      ],
      [
       "直接相减得到的是百分点。若问相对增幅，还要用差值除以基准值，7.32 ÷ 90.18 约为 8.12%。",
       "Subtraction gives percentage points. For a relative increase, divide the difference by the baseline. Here 7.32 ÷ 90.18 is about 8.12%."
      ]
     ],
     [
      [
       "这能说明现场管网也会有同样的提升吗？",
       "Would a live network see the same gain?"
      ],
      [
       "E4 和 E5 都标为 numerical。要回答现场表现，还需要对应的现场试验记录。",
       "Both E4 and E5 say numerical. Answering a question about field performance would require matching field results."
      ]
     ]
    ]
   },
   "metrics": [],
   "links": [
    [
     "综述附表 S8 · 迁移学习",
     "Table S8 · Transfer learning",
     "https://github.com/chengshu228/Challenges-in-Leak-Detection/blob/9fc726b3371b1af097ed3c52c77b157f3ec7b700/Table%20S8.%20Transfer%20Learning.xlsx"
    ],
    [
     "检索增强生成论文",
     "RAG paper",
     "https://arxiv.org/abs/2005.11401"
    ]
   ],
   "keywords": [
    [
     "RAG",
     "RAG"
    ],
    [
     "表格问答",
     "Table QA"
    ],
    [
     "按行检索",
     "Row retrieval"
    ],
    [
     "删行验证",
     "Row removal test"
    ]
   ]
  },
  {
   "id": "action-clock",
   "area": "vla-wam",
   "project": "arm",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "from": "2026-12",
   "image": 4,
   "title": [
    "在 MuJoCo 里，VLA 的一段动作该跑多久？",
    "How long should a VLA action chunk run in MuJoCo?"
   ],
   "desc": [
    "用两段动作和两路相机的时间戳，排查机械臂为何提前换动作，以及换段时画面记录的是哪一步。",
    "Trace two action chunks and two camera feeds to spot early command changes and identify which action produced each frame."
   ],
   "sub": [
    "机械臂仿真 · 动作时序",
    "Arm simulation · Action timing"
   ],
   "tags": [
    "MuJoCo",
    "VLA",
    "动作序列",
    "动作分块",
    "仿真步长",
    "控制周期",
    "双相机",
    "时间戳",
    "机械臂",
    "Python",
    "action chunk",
    "control interval",
    "camera timing",
    "simulation step"
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "一个动作要保持多少步？",
     "How many steps should one command last?"
    ],
    [
     "在第 60 毫秒换段",
     "Switch chunks at 60 ms"
    ],
    [
     "用 Python 打印执行顺序",
     "Trace the schedule in Python"
    ],
    [
     "同一时刻，先看画面还是先换动作？",
     "At a boundary, which action does the frame show?"
    ],
    [
     "回到仿真里查错",
     "Find the first timing error in simulation"
    ]
   ],
   "body": [
    [
     "回放单臂捡垃圾的动作时，夹爪刚碰到垃圾就开始抬升，物体还留在原地。是策略太早发出了抬升指令，还是控制器过快地执行完了抓取动作？可以先固定动作序列，逐条核对指令生效的时刻。",
     "Suppose the gripper starts to lift as soon as it touches a piece of litter, leaving the object behind. Did the policy command the lift too soon, or did the controller run through the grasp too quickly? Replay a fixed sequence and check when each command takes effect."
    ],
    [
     "在查房机器人项目中，我用 MuJoCo 模拟单臂垃圾拾取与投放，接入 π0.5 和 GR00T，并用两路相机对照物体运动。下面用抓取和抬升动作演示如何核对时序。时间和动作编号均为示例，实际接入时需核对各自的策略配置。\n\n假设物理仿真每步推进 2 毫秒，控制器每 20 毫秒换一次目标。一个目标就要保持 10 个物理步。若每走一步就取下一个目标，原本要执行 60 毫秒的三个动作，6 毫秒就会用完。",
     "I integrated π0.5 and GR00T in a MuJoCo simulation of single-arm litter pickup and disposal for a room inspection robot. I compared both camera views with object motion. The timings and action IDs in this grasp-and-lift example are illustrative. Check the configuration of the policy you are integrating.\n\nSuppose physics advances by 2 ms per step and the controller changes its target every 20 ms. Each target must remain active for 10 physics steps. Advancing to the next target at every step would consume three commands in 6 ms instead of 60."
    ],
    [
     "设视觉语言动作模型（VLA）根据一次观测给出四个目标，控制器只执行前三个，再用新观测重新规划。为便于手算，假定推理期间仿真暂停。两段动作按下面的顺序衔接，所有区间都包含起点、不含终点。",
     "Assume a vision-language-action (VLA) policy predicts four targets from one observation. The controller executes the first three, then replans from a fresh observation. For this exercise, simulation pauses during inference. Each interval below includes its start and excludes its end."
    ],
    [
     "两路相机每隔 30 毫秒从同一仿真状态取图。下面的 Python 3 脚本只推演时间表，直接运行即可。每行的首列是仿真毫秒数，view 记录取图前最近生效的目标，set 记录接下来要写入的目标。",
     "Both cameras capture the same simulation state every 30 ms. This standalone Python 3 script traces the schedule. The first column gives simulation time in milliseconds. A view line names the most recent target before capture. A set line names the target about to take effect."
    ],
    [
     "在 30 毫秒取图时，A1 已执行 5 步。到 60 毫秒，脚本先打印 60 view A2，再打印 60 set B0。此时两路画面记录的是 A2 执行完毕的状态，B0 还没有推动机械臂。若日志只保留同一毫秒里最后写入的动作编号，就容易把这帧画面归到 B0。\n\n最后一帧为 120 view B2。两段共执行 6 个目标、60 个物理步，每路相机各得到 5 帧，包含起始帧和结束帧。",
     "At 30 ms, A1 has run for five physics steps. At 60 ms, the script prints 60 view A2 followed by 60 set B0. Both cameras see the state after A2 finishes. B0 has yet to move the arm. A log that keeps only the last command written in each millisecond could incorrectly attribute that frame to B0.\n\nThe last line is 120 view B2. The two chunks span six targets and 60 physics steps. Each camera captures five frames, including the initial and final states."
    ],
    [
     "复测时，先从相同初始姿态回放固定目标，逐步记录仿真时间、动作编号、两路取图时间和夹爪开度和物体位置。若目标切换过快，先查动作索引在哪里递增。若两幅图对应不同物理步，就检查两次渲染之间是否推进了仿真。\n\n时间对齐后，再对照夹爪闭合的时刻与物体离地的时刻，检查夹爪接触和抓取是否稳定。若推理期间仿真仍在推进，还要单独记录从取图到新目标生效经过的仿真步数。",
     "For a repeatable check, replay the fixed targets from the same starting pose. Log simulation time, command ID, both capture times gripper opening and object position at each step. If targets change too fast, inspect where the command index advances. If the views correspond to different physics steps, check whether the simulation advanced between renders.\n\nOnce the timestamps agree, compare gripper closure with the moment the object leaves the ground to check contact and grip stability. If simulation keeps running during inference, also count the physics steps between image capture and application of the new target."
    ]
   ],
   "examples": {
    "2": [
     [
      [
       "0–40 ms",
       "0–40 ms"
      ],
      [
       "A0、A1 各保持 20 毫秒，让夹爪靠近垃圾并合拢。",
       "A0 and A1 each last 20 ms. The gripper approaches the piece of litter and closes around it."
      ]
     ],
     [
      [
       "40–60 ms",
       "40–60 ms"
      ],
      [
       "A2 开始抬升。第 30 个物理步结束时，取新观测，舍弃尚未执行的 A3。",
       "A2 begins the lift. After 30 physics steps in total, capture a new observation and discard the unused A3."
      ]
     ],
     [
      [
       "60–120 ms",
       "60–120 ms"
      ],
      [
       "根据新观测继续抬升并向投放位置移动。B0、B1、B2 分别在 60、80、100 毫秒生效。",
       "Use the new observation to keep lifting and move toward the drop-off point. B0, B1 and B2 take effect at 60, 80 and 100 ms respectively."
      ]
     ]
    ]
   },
   "code": {
    "3": [
     "dt, hold, camera = 2, 20, 30\nassert hold % dt == camera % dt == 0\nchunks = (\"A0 A1 A2 A3\", \"B0 B1 B2 B3\")\nrun = [a for c in chunks for a in c.split()[:3]]\nend = len(run) * hold\nlast = \"start\"\nfor step in range(end // dt + 1):\n    t = step * dt\n    if t % camera == 0:\n        print(t, \"view\", last)\n    if t < end and t % hold == 0:\n        last = run[t // hold]\n        print(t, \"set\", last)",
     "dt, hold, camera = 2, 20, 30\nassert hold % dt == camera % dt == 0\nchunks = (\"A0 A1 A2 A3\", \"B0 B1 B2 B3\")\nrun = [a for c in chunks for a in c.split()[:3]]\nend = len(run) * hold\nlast = \"start\"\nfor step in range(end // dt + 1):\n    t = step * dt\n    if t % camera == 0:\n        print(t, \"view\", last)\n    if t < end and t % hold == 0:\n        last = run[t // hold]\n        print(t, \"set\", last)"
    ]
   },
   "metrics": [],
   "links": [],
   "figureAt": 2,
   "keywords": [
    [
     "MuJoCo",
     "MuJoCo"
    ],
    [
     "VLA",
     "VLA"
    ],
    [
     "动作分块",
     "Action chunking"
    ],
    [
     "控制周期",
     "Control interval"
    ],
    [
     "相机时间戳",
     "Camera timestamps"
    ]
   ]
  },
  {
   "id": "esg-labeling",
   "area": "llm",
   "project": "esg",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "from": "2026-12",
   "image": 13,
   "title": [
    "怎样用大语言模型给招聘文本标注 ESG 议题",
    "Using an LLM to label ESG topics in job postings"
   ],
   "desc": [
    "从“维护开发环境”这个反例出发，练习让大语言模型提出候选标签、核对原文证据，再看哪些信息可以用于微调 FinBERT。",
    "Use a misleading keyword in a job posting to explore how an LLM can suggest labels, how to check its evidence and what to include when fine-tuning FinBERT."
   ],
   "sub": [
    "招聘文本分类 · 人工复核",
    "Job posting classification · Human review"
   ],
   "tags": [
    "大语言模型",
    "LLM",
    "ESG",
    "FinBERT",
    "提示词设计",
    "人工复核",
    "招聘文本",
    "Text classification",
    "Prompt design",
    "Human review"
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "让模型给出原文证据",
     "Ask the model for evidence"
    ],
    [
     "用三条岗位职责试一遍",
     "Try three job duties"
    ],
    [
     "摘录正确，判断也可能出错",
     "An exact quote can still mislead"
    ],
    [
     "一句话涉及两个议题怎么办",
     "When one sentence covers two topics"
    ],
    [
     "微调 FinBERT 时保留哪些字段",
     "Which fields belong in fine-tuning data?"
    ]
   ],
   "body": [
    [
     "“维护开发环境”和“监测厂区废水排放”这两条岗位职责里，只有前一条写了“环境”。如果靠这个词识别环保工作，两条都会判错。让大语言模型来读，怎样才能看出它读懂了岗位职责？\n\n在南方科技大学的招聘文本研究中，我参与清洗了约 3 TB 原始语料，设计提示词让大语言模型按研究定义提出初始标签，再用人工复核后的样本微调 FinBERT。这里的 3 TB 指原始文本规模，人工复核针对其中的训练样本。",
     "Consider two job duties. One says “maintain the development environment” and the other says “monitor wastewater discharges at the plant.” Searching for “environment” to identify environmental work gets both wrong. If we ask a large language model to read the duties, how can we check its interpretation?\n\nIn a study at Southern University of Science and Technology, I helped clean about 3 TB of raw job postings. I designed prompts for an LLM to suggest labels using the study’s definitions, then fine-tuned FinBERT on examples reviewed by people. The 3 TB figure describes the source corpus. Human review covered the training examples drawn from it."
    ],
    [
     "这项研究的分类标签是环境、社会和非 ESG，治理没有单列。下面的提示词和例句专为练习编写。为便于核对，练习只看岗位职责，用排放监测和员工安全说明两类议题。实际研究要换成相应的标注规范。",
     "The study used three labels, environmental, social and non-ESG. Governance had no separate label. I wrote the prompt and examples below for this exercise. It looks only at job duties and uses discharge monitoring and worker safety to illustrate two topics. For a real study, substitute the applicable annotation guidelines."
    ],
    [
     "把提示词最后一行依次换成下面三条岗位职责。先看模型摘出的动作和对象，判断它选的类别是否合理，再展开每一条核对参考答案。",
     "Replace the last line of the prompt with each duty below. Check whether the action and its object support the suggested label, then expand each example to compare your judgment with the reference answer."
    ],
    [
     "复核分两步。先在原文中找到引文，再把前后几个词读完。把第一句改成“检查设备运行状态，无需监测厂区废水排放”。模型仍然可以逐字摘出“监测厂区废水排放”，但漏掉“无需”就把职责的意思反过来了。按练习规则，实际工作只剩检查设备状态，应改判为非 ESG。",
     "Review the evidence in two passes. Find the exact quote, then read the words around it. Change the first sentence to “Check equipment status. There is no requirement to monitor wastewater discharges at the plant.” The model can still quote “monitor wastewater discharges at the plant” verbatim. Omitting “no requirement” reverses the meaning. The only assigned duty is checking equipment, so the exercise calls for a non-ESG label."
    ],
    [
     "再试一句“监测厂区废水排放，并组织员工安全培训”。按单项职责标注时，可以拆开判断。若整段只能选一个标签，就要查阅研究规范如何处理多主题文本。规则不明确时，先交给人工讨论。“待复核”只表示处理进度，分类器仍然只有三个类别。",
     "Now try “Monitor wastewater discharges at the plant and organize safety training for employees.” If each duty is a separate unit, you can label the two duties independently. If the entire passage needs one label, consult the study’s rules for mixed topics. Leave unresolved cases for human review. “Needs review” is a workflow status. The classifier still has three classes."
    ],
    [
     "项目中，微调后的金融领域预训练模型 FinBERT 负责批量分类。准备这类训练数据时，建议用岗位原文作输入，用复核后的标签作训练目标，把候选标签、引文和理由另存供追溯。如果把“建议归为环境”也拼进输入，模型就能直接读到答案。模型处理新招聘文本时，原文里没有这条提示。",
     "In the project, I fine-tuned FinBERT, a language model pretrained on financial text, for batch classification. When preparing this kind of data, use the original text as input and the reviewed label as the target. Keep the proposed label, quote and rationale separately for later checks. Appending “classify this as environmental” to the input would give the model the answer. New job postings won’t contain that hint."
    ]
   ],
   "examples": {
    "2": [
     [
      [
       "监测厂区废水排放。",
       "Monitor wastewater discharges at the plant."
      ],
      [
       "环境。监测对象是工厂排放的废水。",
       "Environmental. The duty concerns wastewater released by the plant."
      ]
     ],
     [
      [
       "组织员工安全培训。",
       "Organize safety training for employees."
      ],
      [
       "社会。培训直接关系到员工的职业安全。",
       "Social. The training addresses worker safety."
      ]
     ],
     [
      [
       "维护开发环境，更新依赖包。",
       "Maintain the development environment and update dependencies."
      ],
      [
       "非 ESG。“更新依赖包”说明这里的环境指软件运行条件。",
       "Non-ESG. Updating dependencies places “environment” in a software development context."
      ]
     ]
    ]
   },
   "code": {
    "1": [
     "只根据下面的岗位职责提出一个候选标签。\n本练习把污染物排放监测归为环境，把员工职业安全归为社会。职责明确且两者都不涉及时，归为非 ESG。\n逐字摘录包含动作和对象的原文，保留否定词。\n分三行输出候选标签、原文证据和一句理由。\n如果同时涉及两类或信息不足，写“待复核”并说明疑点，暂不选标签。\n\n岗位职责\n维护开发环境，更新依赖包。",
     "Propose one label using only the job duties below.\nFor this exercise, label monitoring pollutant discharges as environmental and worker safety as social. Use non-ESG when the duties are clear and neither applies.\nQuote the action and its object verbatim. Keep any negation.\nReturn three lines with the proposed label, the quote and a one-sentence reason.\nIf both topics apply or information is missing, write “Needs review” and explain the ambiguity. Leave the label open.\n\nJob duties\nMaintain the development environment and update dependencies."
    ]
   },
   "metrics": [],
   "links": [],
   "keywords": [
    [
     "ESG 标注",
     "ESG labeling"
    ],
    [
     "提示词设计",
     "Prompt design"
    ],
    [
     "人工复核",
     "Human review"
    ],
    [
     "FinBERT 微调",
     "FinBERT fine-tuning"
    ]
   ]
  },
  {
   "id": "robotwin-coverage",
   "area": "vla-wam",
   "relatedArticle": "robotwin",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "from": "2026-12",
   "image": 10,
   "title": [
    "RoboTwin 评测中，83.3% 的成功率一定比 70% 好吗？",
    "Does 83.3% beat 70% in a RoboTwin evaluation?"
   ],
   "desc": [
    "用两项操作任务的合成记录，追踪 4 个缺失回合如何改变 VLA/WAM 模型的排名。",
    "A synthetic example with two manipulation tasks shows how four missing episodes can change the ranking of VLA and WAM policies."
   ],
   "sub": [
    "RoboTwin 2.0 · 评测覆盖率",
    "RoboTwin 2.0 · Evaluation coverage"
   ],
   "tags": [
    "RoboTwin 2.0",
    "VLA",
    "WAM",
    "机器人操作",
    "成功率",
    "覆盖率",
    "随机化场景",
    "模型选型",
    "Python",
    "policy evaluation",
    "coverage",
    "success rate",
    "randomization",
    "单臂垃圾拾取",
    "single-arm litter pickup"
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "先列出每个模型该跑的回合",
     "Define a complete run"
    ],
    [
     "用合成记录复算成功率",
     "Reproduce the scores with synthetic data"
    ],
    [
     "按任务查找缺失回合",
     "Trace the missing episodes to one task"
    ],
    [
     "补齐后，排名会怎样变化？",
     "What would change the ranking?"
    ],
    [
     "把评测结果用于模型选型",
     "Choose which policies to test next"
    ]
   ],
   "body": [
    [
     "为查房机器人的单臂垃圾拾取任务筛选策略时，有些模型能跑完整套任务，有些只公开了少数任务的权重。看平均成功率，很容易忽略各自测过哪些任务。\n\n在下面的合成示例里，随机化场景下 Jade 成功 5 次，Amber 成功 7 次。为什么表上反而是 Jade 领先？",
     "While choosing a policy for single-arm litter pickup on a room inspection robot, I ran into a practical problem. Some models had public checkpoints for only a few tasks. Others could run the whole suite. A single column of average scores hid which tasks each policy had actually attempted.\n\nConsider a synthetic example. In randomized scenes, Jade recorded five successes and Amber recorded seven. Why did Jade top the table?"
    ],
    [
     "我在 RoboTwin 2.0 中部署并试测了 19 个 VLA/WAM 候选模型。其中 12 个完成了同条件评测，每个模型在 50 项任务的标准和随机化场景下各跑 10 回合，共 1,000 回合。其余模型按实际覆盖的任务和回合数单独报告。\n\n每个回合由模型、任务、场景和回合编号唯一确定。先查重，再逐项对照计划，区分失败和缺失。",
     "I tested 19 candidate VLA/WAM models in RoboTwin 2.0. Twelve completed 1,000 episodes each, with 10 trials per task in each of two conditions across all 50 tasks. I reported the actual task and episode counts for the others separately.\n\nIdentify each attempt by policy, task, scene condition and episode number. Check for duplicates, then compare those identifiers against the plan. This separates a recorded failure from a missing result."
    ],
    [
     "RoboTwin Eval Kit 示例仓库需授权访问。下文使用虚构的策略和任务演示计算方法，示例数据不计入 19 个 VLA/WAM 候选模型的评测结果。每个策略计划跑 2 项任务 × 2 种场景 × 5 回合，共 20 回合。\n\n获得访问权限后，在示例仓库根目录，用 Python 3.10 或更高版本读取计划和回合记录，再运行 12 项测试。只需标准库，无需 GPU。",
     "Access to the RoboTwin Eval Kit repository requires authorization. The example illustrates the calculation with fictional policies and tasks. Each policy has 20 planned episodes across two tasks and two conditions, with five attempts per task and condition. These figures are independent of the results for the 19 candidate VLA/WAM models.\n\nOnce you have access, download the example repository and run these commands from its root with Python 3.10 or later. The first reads the plan and episode log. The second runs 12 tests. Both use only the Python standard library and run without a GPU."
    ],
    [
     "成功率 = 成功回合数 / 已记录回合数。覆盖率 = 已记录回合数 / 计划回合数。Jade 的总覆盖率为 16/20，但随机化场景只覆盖 6/10。在 examples/episodes.csv 中筛选 randomized，按任务分组即可找到缺口。",
     "Success rate divides wins by recorded attempts. Coverage divides recorded attempts by planned attempts. Jade has 16 of 20 episodes overall, but only 6 of 10 in randomized scenes. Filter examples/episodes.csv to randomized and group the rows by task to locate the four omissions."
    ],
    [
     "假设缺失的 4 个回合中有 k 次成功，Jade 最终的随机化成功率就是 (5 + k) / 10。它还需成功 2 次才能追平 Amber，至少成功 3 次才能超过 Amber。仅凭目前的 5/6，无法确定最终排名。\n\n工具只在全部回合齐全时计算场景差距，即标准成功率减去随机化成功率。Jade 的标准成绩为 7/10，缺失回合甚至能改变差距的正负号。",
     "If Jade wins k of the four outstanding episodes, its final randomized score will be (5 + k) / 10. Two more wins would tie Amber, and at least three would put Jade ahead. The observed 5/6 leaves both outcomes open.\n\nThe tool reports the gap between standard and randomized success rates only for complete runs. Jade scored 7/10 in standard scenes. Depending on the missing outcomes, even the sign of its gap could change."
    ],
    [
     "如果只能补跑 4 个回合，我会补齐 Jade 在随机化场景下的 sort_rings，再分任务比较。若缺少权重，就只比较双方都跑完的任务，并列出任务清单。\n\n在查房机器人项目中，我把完整实测、部分任务实测和论文报告值分开列示，结合目标任务与 GPU 需求选择进入机械臂仿真的候选策略。即使补齐回合，这个小样本的排名也不能直接预测真机表现。",
     "With a budget for four more episodes, I would run Jade on the four missing randomized sort_rings trials and then inspect both tasks separately. If a checkpoint is unavailable, compare the policies on the subset of tasks that both completed and name that subset in the report.\n\nFor the room inspection robot project, I reported complete runs, partial runs and published figures separately. Target tasks and GPU requirements guided the shortlist for arm simulation. Even with all episodes present, a ranking from this small example cannot predict performance on hardware."
    ]
   ],
   "examples": {
    "3": [
     [
      [
       "stack_tiles",
       "stack_tiles"
      ],
      [
       "Jade 和 Amber 均为 4/5，两个策略在这项任务上打平。",
       "Jade and Amber both scored 4/5 on this task."
      ]
     ],
     [
      [
       "sort_rings",
       "sort_rings"
      ],
      [
       "Amber 为 3/5。Jade 只记录了第 1 回合，成绩为 1/1，第 2 至 5 回合缺失。",
       "Amber scored 3/5. Jade won its only recorded attempt, episode 1. Episodes 2 through 5 are missing."
      ]
     ],
     [
      [
       "合并两项任务",
       "Across both tasks"
      ],
      [
       "Jade 为 5/6，约 83.3%。Amber 为 7/10，即 70%。两者分母相差 4 个回合。",
       "Jade scored 5/6 (83.3%) and Amber 7/10 (70%). Their denominators differ by four attempts."
      ]
     ]
    ],
    "4": [
     [
      [
       "补跑全部失败",
       "Four losses"
      ],
      [
       "随机化成功率为 50%，场景差距为 +20 个百分点。",
       "The randomized score falls to 50%, giving a gap of +20 percentage points."
      ]
     ],
     [
      [
       "补跑全部成功",
       "Four wins"
      ],
      [
       "随机化成功率为 90%，场景差距为 −20 个百分点。",
       "The randomized score rises to 90%, giving a gap of −20 percentage points."
      ]
     ]
    ]
   },
   "code": {
    "2": [
     "python3 -B evaluate.py\npython3 -B -m unittest -v",
     "python3 -B evaluate.py\npython3 -B -m unittest -v"
    ]
   },
   "metrics": [],
   "links": [
    [
     "GitHub · 评测示例（需授权）",
     "GitHub · Evaluation example (access required)",
     "https://github.com/chengshu228/robotwin-eval-kit"
    ]
   ],
   "figureAt": 4,
   "keywords": [
    [
     "RoboTwin 2.0",
     "RoboTwin 2.0"
    ],
    [
     "评测覆盖率",
     "Evaluation coverage"
    ],
    [
     "缺失回合",
     "Missing episodes"
    ],
    [
     "成功率排名",
     "Success rate ranking"
    ]
   ]
  },
  {
   "id": "greeting-agent",
   "area": "agent",
   "project": "vision",
   "group": "articles",
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "from": "2026-12",
   "image": 1,
   "title": [
    "迎宾 Agent 如何避免向同一位访客反复问好？",
    "How can a reception agent avoid greeting the same visitor twice?"
   ],
   "desc": [
    "把连续的视觉观测变成一次问候请求，用一段 Python 回放检查计时、重复触发与回执延迟。",
    "Turn a stream of observations into a single greeting request. A short Python replay tests timing, duplicate triggers and delayed acknowledgments."
   ],
   "sub": [
    "迎宾机器人 · 状态与工具调用",
    "Reception robots · State and tool calls"
   ],
   "tags": [
    "Agent",
    "智能体",
    "状态机",
    "停留时间",
    "迎宾机器人",
    "ROS 2",
    "去重",
    "回执",
    "Python",
    "工具调用",
    "dwell time",
    "state machine",
    "tool calling",
    "acknowledgment",
    "idempotency"
   ],
   "headings": [
    [
     "技术背景",
     "Background"
    ],
    [
     "先弄清楚是谁在停留",
     "Whose time are we measuring?"
    ],
    [
     "一次到访，只发一次请求",
     "One request per visit"
    ],
    [
     "用五次观测做离线回放",
     "Replay five observations offline"
    ],
    [
     "回执丢了，能重发吗？",
     "What if the acknowledgment never arrives?"
    ],
    [
     "从日志定位重复问候",
     "Trace a duplicate greeting"
    ]
   ],
   "body": [
    [
     "假设一位访客在酒店大堂停了四秒。第三秒刚过，机器人说了一次“您好”。下一帧里，访客仍然站在原地，停留条件依然成立。机器人为什么不该再说一次？\n\n在迎宾机器人项目中，我通过 ROS 2 把访客的位置、朝向和停留时间传给交互模块。这里用项目中的远场停留规则，通过状态机实现一个迎宾 Agent 的离线示例。它要解决的问题是，什么时候调用问候工具，什么时候只更新记忆。",
     "Imagine a visitor pausing in a hotel lobby for four seconds. Just after the third second, the robot says hello. In the next frame, the visitor is still there and still qualifies for a greeting. What stops the robot from saying hello again?\n\nOn a reception robot, I used ROS 2 to pass observations of position, orientation and dwell time to the interaction module. The offline example uses a state machine to build a reception agent around the project’s far-field dwell rule. Its job is to decide when to call the greeting tool and when to update its memory."
    ],
    [
     "远场停留条件要求同一人在距机器人 1.5 至 2.5 米的区域内连续停留超过 3 秒。甲停留两秒后离开，乙接着停留两秒，两个人都没有达到条件。计时应跟着各自的轨迹走。漏检、身份关联不清或时间戳异常时，重新计时。\n\n广角和近场相机分别计时。本例只让广角相机触发问候，用相机、临时轨迹编号和本次入区序号标记一次到访。这样，编号相同的两路观测也不会被误当作同一段轨迹。",
     "The far-field rule requires the same person to stay between 1.5 and 2.5 metres from the robot for more than three continuous seconds. If one visitor leaves after two seconds and another stays for two, neither qualifies. Each track needs its own clock. A missed detection, ambiguous match or invalid timestamp restarts the timer.\n\nThe wide-angle and near-field cameras keep separate clocks. In this example, only the wide-angle stream can trigger a greeting. The visit key combines the camera, a temporary track number and an entry counter. The same track number on two cameras cannot accidentally join two observations."
    ],
    [
     "我把视觉模块的输出当作观测，把发出问候请求当作动作。Agent 先查这次到访的记录。首次满足条件时，先写入“等待回执”，再调用问候工具。这样，即使下一帧比回执更早到达，Agent 也知道已经发过请求。",
     "The visual signal is an observation. Requesting a greeting is an action. The agent looks up the visit before acting. On the first eligible observation it records a pending request before calling the tool. If the next frame arrives before the acknowledgment, the agent can see that a request is already outstanding."
    ],
    [
     "下面的 Python 示例用模拟时间代替相机，返回 greet 表示应该发出请求。输入的停留毫秒数已由上游按同一条有效轨迹计算。代码按顺序处理事件，无需大语言模型，不连接机器人，也不播放语音。",
     "This Python example uses synthetic timestamps and returns greet when a request is due. The upstream tracker has already computed the continuous dwell time in milliseconds for one valid track. The example processes events sequentially. It runs without an LLM, a robot or audio output."
    ],
    [
     "等待回执期间，超时只说明没有及时收到结果。扬声器可能已经播完，回执还在路上。实际接入时，可以给这次问候分配固定的请求编号，先用它查询执行结果。只有执行端也能按编号去重，重试才有保障。无法核实时，保留待确认状态。",
     "A timeout means no acknowledgment arrived before the deadline. The speaker may have finished playing the greeting. In a live integration, give the request a stable identifier and query its status first. A retry is safe from duplicate playback only if the receiving tool also deduplicates that identifier. If the result cannot be verified, leave it unresolved."
    ],
    [
     "回放同一段观测，按顺序核对轨迹编号、到访编号、工具请求和播放回执。若人没走却换了轨迹编号，先查遮挡和关联。若同一到访发了两次请求，检查状态写入时机。若只发了一次请求却播了两遍，再查播放端。\n\n这个示例只验证单进程内同一次到访的去重。实际运行还需要在确认离场后清理状态，处理进程重启和跨相机交接，并在现场测量重复问候率。",
     "Replay the observations and line up track numbers, visits, tool requests and playback acknowledgments. If the track number changes while the visitor stays put, check occlusion and tracking. Two requests for one visit point to the timing of the state update. One request followed by two playbacks points to the audio service.\n\nThe example covers deduplication within one process for one visit key. A deployment also needs to retire state after confirmed departures, handle restarts and camera handoffs, and measure duplicate greetings on site."
    ]
   ],
   "examples": {
    "3": [
     [
      [
       "2,900 / 3,000 ms",
       "2,900 / 3,000 ms"
      ],
      [
       "两次都返回 wait。恰好 3 秒仍未超过门槛。",
       "Both calls return wait. Exactly three seconds is still below the trigger condition."
      ]
     ],
     [
      [
       "3,100 / 3,200 ms",
       "3,100 / 3,200 ms"
      ],
      [
       "先返回 greet，再返回 wait。第二帧到达时，请求还在等待回执。",
       "The calls return greet and then wait. The request is still pending when the second frame arrives."
      ]
     ],
     [
      [
       "3,300 ms",
       "3,300 ms"
      ],
      [
       "回执已把状态改为 done。最后一次返回 wait，五次观测只触发一次问候请求。",
       "The acknowledgment has changed the state to done. The final call returns wait. Five observations produced one request."
      ]
     ]
    ]
   },
   "code": {
    "3": [
     "state = {}\n\ndef observe(key, ms):\n    if ms <= 3000:\n        return \"wait\"\n    if key in state:\n        return \"wait\"\n    state[key] = \"pending\"\n    return \"greet\"\n\ndef receipt(key):\n    s = state.get(key)\n    if s == \"pending\":\n        state[key] = \"done\"\n\na = (\"wide\", 7, 1)\ntimes = (2900, 3000,\n         3100, 3200)\nfor ms in times:\n    print(ms, observe(a, ms))\nreceipt(a)\nprint(state[a])\nprint(3300, observe(a, 3300))",
     "state = {}\n\ndef observe(key, ms):\n    if ms <= 3000:\n        return \"wait\"\n    if key in state:\n        return \"wait\"\n    state[key] = \"pending\"\n    return \"greet\"\n\ndef receipt(key):\n    s = state.get(key)\n    if s == \"pending\":\n        state[key] = \"done\"\n\na = (\"wide\", 7, 1)\ntimes = (2900, 3000,\n         3100, 3200)\nfor ms in times:\n    print(ms, observe(a, ms))\nreceipt(a)\nprint(state[a])\nprint(3300, observe(a, 3300))"
    ]
   },
   "metrics": [],
   "links": [],
   "keywords": [
    [
     "迎宾机器人",
     "Reception robot"
    ],
    [
     "停留时间",
     "Dwell time"
    ],
    [
     "状态机",
     "State machine"
    ],
    [
     "请求去重",
     "Request deduplication"
    ]
   ]
  },
  {
   "id": "agent-loop",
   "title": [
    "Agent 如何做决策？从视觉模型评测到机器人抓取",
    "How agents make decisions in vision testing and robot grasping"
   ],
   "desc": [
    "用三组检测结果追查召回率下降的原因，拆解 Agent 的规划、记忆和工具调用，再用 Microsoft Agent Framework 接入一个只读 Python 工具。",
    "Investigate a drop in recall with three detection runs, then connect a read-only Python tool to Microsoft Agent Framework and follow the same decision loop in a robot grasp."
   ],
   "sub": [
    "智能体架构 · MAF 实践",
    "Agent architecture · MAF"
   ],
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "tags": [
    "Agent",
    "智能体",
    "Microsoft Agent Framework",
    "MAF",
    "Python",
    "LLM",
    "Workflow",
    "工作流",
    "工具调用",
    "记忆",
    "规划",
    "MCP",
    "Multi-Agent",
    "多智能体",
    "ROS 2",
    "机械臂",
    "视觉评测",
    "抓取",
    "机器人",
    "召回率",
    "Precision",
    "Recall",
    "VLA",
    "WAM",
    "VLM",
    "ReAct",
    "目标检测"
   ],
   "body": [
    [
     "同一批图片，旧模型的召回率是 90%，新模型只有 82%。如果让你决定能否上线，第一步会去翻看那 18 个漏检目标，还是先核对两次评测的配置？",
     "On the same images, the old detector has 90% recall and the new one has 82%. Before deciding whether to ship, would you inspect the 18 misses or compare the two evaluation settings?"
    ],
    [
     "这里的 Agent（智能体）是一个围绕目标选择行动、读取结果并调整下一步的系统。大语言模型提出下一步要做的事，程序负责校验并执行。一次工具调用返回的新证据，可能改变整个排查顺序。",
     "An agent pursues a goal by choosing actions, observing results and revising its next step. A language model proposes an action. Application code validates and executes it. The result of one tool call can change the whole investigation."
    ],
    [
     "先把置信度阈值对齐，召回率差距从 8 个百分点缩小到 1 个百分点。这个例子说明了为什么值得让工具返回评测配置和指标，而不只返回一个分数。",
     "At the same confidence threshold, the recall gap shrinks from eight percentage points to one. That is why an evaluation tool should return settings alongside scores."
    ],
    [
     "在机器人抓取中，位姿估计失败会改变下一步操作。智能体可以请求新的观测，运动控制器仍需独立检查轨迹和安全条件。",
     "In a grasping task, a failed pose estimate changes the next step. An agent can request another observation while the controller independently checks the trajectory and safety conditions."
    ]
   ],
   "links": [
    [
     "MAF · GitHub 源码",
     "MAF · GitHub repository",
     "https://github.com/microsoft/agent-framework"
    ],
    [
     "微软 · 框架概览",
     "Microsoft · Framework overview",
     "https://learn.microsoft.com/en-us/agent-framework/overview/"
    ],
    [
     "微软 · 第一个 Agent",
     "Microsoft · Your first agent",
     "https://learn.microsoft.com/en-us/agent-framework/get-started/your-first-agent"
    ],
    [
     "微软 · 添加工具",
     "Microsoft · Add tools",
     "https://learn.microsoft.com/en-us/agent-framework/get-started/add-tools"
    ],
    [
     "微软 · 工具与审批",
     "Microsoft · Tools and approval",
     "https://learn.microsoft.com/en-us/agent-framework/agents/tools/"
    ],
    [
     "Lilian Weng · LLM Powered Autonomous Agents",
     "Lilian Weng · LLM Powered Autonomous Agents",
     "https://lilianweng.github.io/posts/2023-06-23-agent/"
    ]
   ],
   "metrics": [],
   "from": "2026-12",
   "group": "articles",
   "image": 9,
   "area": "agent",
   "keywords": [
    [
     "智能体决策",
     "Agent decisions"
    ],
    [
     "工具调用",
     "Tool calling"
    ],
    [
     "视觉模型评测",
     "Vision model evaluation"
    ],
    [
     "机器人抓取",
     "Robot grasping"
    ]
   ]
  },
  {
   "id": "robot-updates",
   "title": [
    "机器人代码库的两种更新方式",
    "Two ways to update robot software"
   ],
   "desc": [
    "用一次重复问候定位问题，在 ROS 2 工作空间验证改动，再用临时目录演练整套发布、单模块更新和回退。",
    "Trace a duplicate greeting, test a ROS 2 package and rehearse full releases, single-module updates and rollback in a temporary directory."
   ],
   "sub": [
    "机器人部署 · 版本管理",
    "Robot deployment · Version management"
   ],
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "tags": [
    "ROS 2",
    "Linux",
    "colcon",
    "systemd",
    "代码库",
    "工作空间",
    "软链接",
    "版本回滚",
    "deployment",
    "rollback",
    "demo_tracker",
    "回退",
    "依赖兼容",
    "symlink",
    "回放"
   ],
   "body": [
    [
     "访客只停留一次，机器人却问候两遍。如何判断应该更新跟踪模块，还是连同下游程序一起发布？",
     "A visitor stops once and hears two greetings. Does the fix belong in the tracker alone, or must its consumers change too?"
    ],
    [
     "将设备的启动入口与版本目录分开。消息语义或共享依赖发生变化时，整套切换。接口兼容且模块独立时，可单独替换。",
     "Separate the startup path from release directories. Switch the full release when message semantics or shared dependencies change. An independent, compatible module can be updated alone."
    ],
    [
     "在开发工作空间构建并测试目标包，核对安装路径。保存旧版配置，在维护状态下切换版本并重启受影响的进程，最后回放相同输入。",
     "Build and test the package, verify its installed path and preserve the old configuration. Switch versions during maintenance, restart affected services and replay identical input."
    ],
    [
     "ROS 2 Jazzy 示例包通过 1 项基础测试。临时目录中的 5 次路径检查均通过，未在真机上发布。",
     "One smoke test passed on a sample ROS 2 Jazzy package. All five temporary path checks passed. No robot was updated."
    ],
    [
     "切换后仍在运行旧程序时，检查启动入口、实际进程和配置来源。重复问候则先对照目标 ID 与触发次数。",
     "If the old program persists, check the startup path, running process and configuration. For repeated greetings, compare tracking IDs with trigger counts."
    ]
   ],
   "links": [],
   "metrics": [],
   "from": "2026-12",
   "group": "articles",
   "image": 1,
   "area": "practice",
   "keywords": [
    [
     "ROS 2",
     "ROS 2"
    ],
    [
     "全量部署",
     "Full deployment"
    ],
    [
     "单模块更新",
     "Single-module updates"
    ],
    [
     "版本回滚",
     "Rollback"
    ]
   ]
  },
  {
   "id": "g1-wave",
   "title": [
    "用 GPU 服务器远程控制宇树 G1 挥手",
    "How to make a Unitree G1 wave from a remote GPU server"
   ],
   "desc": [
    "让 G1 在板端连续挥手 50 次，分段验证跨网段通信，并用三轮真机记录测量右肘起动延迟。",
    "Run 50 waves onboard a G1, verify cross-subnet communication one hop at a time and measure elbow onset in three hardware trials."
   ],
   "sub": [
    "机器人通信 · DDS Router",
    "Robot networks · DDS Router"
   ],
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "tags": [
    "Unitree G1",
    "DDS Router",
    "SSH",
    "状态回传",
    "低延迟",
    "关节反馈",
    "急停",
    "心跳",
    "保护",
    "延迟",
    "latency",
    "telemetry",
    "heartbeat",
    "Cyclone DDS"
   ],
   "body": [
    [
     "服务器和机器人分处两个网段。如何在现场电脑退出后，让 G1 仍能接收任务、回传状态并在本地执行动作？",
     "The server and robot are on different subnets. How can a G1 receive tasks, report state and run motion without the setup laptop?"
    ],
    [
     "服务器负责任务调度，板载机负责姿态检查、轨迹和保护。两端借助受限 SSH 通道连接 DDS Router。",
     "The server schedules tasks. The onboard computer checks posture, follows trajectories and handles faults. A restricted SSH channel links the two DDS Routers."
    ],
    [
     "依次检查路由、只读状态帧、跨网段回传和无动作预演。在现场监护下先做两次短测，确认关节反馈和温升后才评估长测。",
     "Verify routes, read-only state, telemetry and a motion-free preview. A supervised two-wave trial must precede any decision to extend the run."
    ],
    [
     "历史真机记录中，调整轨迹后完成 50 次连续往返。另做的三轮短测平均起动延迟为 0.557 秒。公开示例的双路由仿真尚未收到端到端状态帧。",
     "A previous hardware run completed 50 sweeps after trajectory adjustment. Three separate short trials averaged 0.557 s to onset. The public two-router simulation did not deliver end-to-end samples."
    ],
    [
     "收到任务回执不代表关节已起动。检查回传帧是否持续更新，并区分起动延迟、完整抬手时长和网络往返时间。",
     "An acknowledgement does not confirm motion. Check fresh feedback and distinguish motion onset from full lift duration and network round-trip time."
    ]
   ],
   "links": [],
   "metrics": [],
   "from": "2026-12",
   "group": "articles",
   "image": 9,
   "area": "practice",
   "keywords": [
    [
     "宇树 G1",
     "Unitree G1"
    ],
    [
     "DDS Router",
     "DDS Router"
    ],
    [
     "状态回传",
     "Telemetry"
    ],
    [
     "起动延迟",
     "Motion onset latency"
    ]
   ]
  }
 ]
};
const g1Chapters = [[2.0, "连续转", "Spins"], [6.7, "街舞滑步", "Hip-hop glide"], [13.06, "侧滑步", "Side glide"], [22.42, "复古摇摆步", "Retro swing"], [27.46, "上下律动步", "Bounce step"], [33.26, "雨幕转身", "Rainfall turn"]];
// Paired 41.2 s simulations. Errors use completed runs, event counts use all runs.
const g1Trials = [
 {"name":["全部工况","All conditions"],"total":1152,"before":{"n":1147,"xy":8.84,"mae":7.3,"tail_speed":1.3,"actual":429,"ankle":412,"wrist":92,"contact":25,"speed":152,"torque":1042},"after":{"n":1152,"xy":8.53,"mae":7.2,"tail_speed":0.93,"actual":163,"ankle":143,"wrist":25,"contact":30,"speed":17,"torque":835}},
 {"name":["基础工况","Baseline conditions"],"total":128,"before":{"n":128,"xy":9.13,"mae":7.35,"tail_speed":1.1,"actual":28,"ankle":28,"wrist":5,"contact":3,"speed":0,"torque":78},"after":{"n":128,"xy":9.28,"mae":7.26,"tail_speed":0.98,"actual":0,"ankle":0,"wrist":4,"contact":4,"speed":0,"torque":71}},
 {"name":["电机响应","Motor response"],"total":128,"before":{"n":128,"xy":8.66,"mae":7.29,"tail_speed":1.1,"actual":20,"ankle":20,"wrist":2,"contact":0,"speed":1,"torque":110},"after":{"n":128,"xy":8.28,"mae":7.18,"tail_speed":0.94,"actual":3,"ankle":3,"wrist":3,"contact":5,"speed":0,"torque":69}},
 {"name":["双向通信延迟","Two-way communication delay"],"total":128,"before":{"n":128,"xy":8.51,"mae":7.27,"tail_speed":1.09,"actual":17,"ankle":17,"wrist":2,"contact":0,"speed":6,"torque":124},"after":{"n":128,"xy":8.11,"mae":7.16,"tail_speed":0.92,"actual":7,"ankle":7,"wrist":4,"contact":5,"speed":0,"torque":70}},
 {"name":["动力学变化","Dynamics variation"],"total":128,"before":{"n":128,"xy":9.15,"mae":7.37,"tail_speed":1.18,"actual":44,"ankle":38,"wrist":34,"contact":7,"speed":3,"torque":108},"after":{"n":128,"xy":9.45,"mae":7.29,"tail_speed":0.97,"actual":10,"ankle":3,"wrist":6,"contact":4,"speed":0,"torque":103}},
 {"name":["轻度组合扰动","Mild combined disturbances"],"total":128,"before":{"n":128,"xy":8.63,"mae":7.31,"tail_speed":1.1,"actual":43,"ankle":37,"wrist":19,"contact":4,"speed":8,"torque":115},"after":{"n":128,"xy":8.41,"mae":7.2,"tail_speed":0.94,"actual":17,"ankle":13,"wrist":6,"contact":3,"speed":0,"torque":101}},
 {"name":["电机与通信延迟","Motor and communication delays"],"total":128,"before":{"n":128,"xy":8.46,"mae":7.24,"tail_speed":1.12,"actual":37,"ankle":37,"wrist":1,"contact":1,"speed":25,"torque":128},"after":{"n":128,"xy":7.84,"mae":7.13,"tail_speed":0.85,"actual":22,"ankle":22,"wrist":0,"contact":2,"speed":0,"torque":75}},
 {"name":["固定延迟与动力学变化","Fixed delays and dynamics variation"],"total":128,"before":{"n":128,"xy":8.58,"mae":7.27,"tail_speed":1.18,"actual":55,"ankle":52,"wrist":4,"contact":1,"speed":18,"torque":126},"after":{"n":128,"xy":8.03,"mae":7.15,"tail_speed":0.87,"actual":20,"ankle":17,"wrist":2,"contact":0,"speed":2,"torque":107}},
 {"name":["通信抖动与动力学变化","Jitter and dynamics variation"],"total":128,"before":{"n":128,"xy":8.65,"mae":7.27,"tail_speed":1.15,"actual":58,"ankle":56,"wrist":7,"contact":3,"speed":24,"torque":126},"after":{"n":128,"xy":8.03,"mae":7.16,"tail_speed":0.88,"actual":22,"ankle":18,"wrist":0,"contact":5,"speed":1,"torque":112}},
 {"name":["高延迟、抖动与动力学变化","High latency, jitter and dynamics variation"],"total":128,"before":{"n":123,"xy":9.81,"mae":7.32,"tail_speed":2.69,"actual":127,"ankle":127,"wrist":18,"contact":6,"speed":67,"torque":127},"after":{"n":128,"xy":9.38,"mae":7.22,"tail_speed":1.02,"actual":62,"ankle":60,"wrist":0,"contact":2,"speed":14,"torque":127}}
];
