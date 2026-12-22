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
    "Algorithm Engineer · Embodied AI & robot vision"
   ],
   "location": [
    "上海市杨浦区",
    "Yangpu District, Shanghai"
   ],
   "desc": [
    "我在中露研发酒店服务机器人的视觉感知与操作算法。围绕大厅迎宾和客房巡检，我负责具身智能模型选型、机械臂仿真和 ROS 2 系统联调，并将视觉识别结果用于访客行为判断和客房物品检查。",
    "I develop perception and manipulation algorithms for hotel service robots at Zhonglu. My work spans model selection, robot arm simulation and ROS 2 integration, with applications in recognizing when visitors need assistance and checking whether guest-room items are in place."
   ],
   "body": [
    [
     "独立搭建覆盖 50 项机器人操作任务的 RoboTwin 2.0 评测环境，部署并实测 19 个视觉语言动作模型（VLA）和世界动作模型（WAM）。根据各模型实际支持的任务，横向比较任务成功率与 GPU 资源需求，形成模型选型报告和算力配置建议。",
     "I built a RoboTwin 2.0 benchmark covering 50 manipulation tasks and tested 19 models across two families, vision-language-action models (VLAs) and world action models (WAMs). I compared success rates and GPU requirements on the tasks each model supported, then produced a model selection report and GPU sizing recommendations."
    ],
    [
     "基于 MuJoCo 搭建开盖、物品拾取与投放两类操作场景，验证物体与机械臂的物理交互及双相机渲染效果。接入控制器和 π0.5 策略，交付可复用的仿真代码、场景配置和操作文档。",
     "I built two MuJoCo scenarios for lid opening and pick-and-place, checked physical interactions between the arm and objects, and verified both camera views. I integrated a controller and the π0.5 policy and delivered reusable simulation code, scene configurations and operating instructions."
    ],
    [
     "负责商用轮式机器人的相机内外参标定，开发年龄估计、儿童识别、人物属性、面部表情、着装及动物识别模块。参与远距离多人观察功能开发，结合姿态、朝向、距离和停留时间区分路过与等候的访客，并设计轮椅、儿童车和行李的检测方案。",
     "I calibrated camera intrinsics and extrinsics for commercial wheeled robots and developed modules for age estimation, child detection, and recognition of personal attributes, facial expressions, clothing and animals. I helped build a system that monitors groups at a distance and uses pose, orientation, distance and dwell time to distinguish passersby from waiting guests. I also designed detection methods for wheelchairs, strollers and luggage."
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
     "研究如何从客房图像中识别并定位待清理的垃圾，探索用 VLA 模型结合视觉观测和清理指令，生成机械臂的拾取动作。",
     "I am researching litter detection and localization in guest-room images and exploring how a VLA model can turn visual observations and cleanup instructions into pick-up actions for a robot arm."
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
    "OpenCV",
    "ROS 2",
    "VLM",
    "Unitree G1"
   ],
   "metrics": [
    [
     "19",
     "实测 VLA / WAM 模型",
     "VLA / WAM models tested"
    ],
    [
     "50",
     "评测任务",
     "Tasks in the benchmark"
    ],
    [
     "2",
     "机械臂仿真场景",
     "Arm simulation scenarios"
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
       "机械臂仿真与策略验证",
       "Robot arm simulation and policy validation"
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
       "查房机器人的垃圾检测与拾取",
       "Litter detection and pick-up with VLA models"
      ],
      [
       "客房物品识别与检测",
       "Recognizing and locating guest-room items"
      ]
     ]
    }
   ]
  },
  {
   "id": "hyele",
   "from": "2025-12",
   "to": "2026-08",
   "kind": [
    "兼职",
    "Part-time"
   ],
   "title": [
    "HYELE Limited",
    "HYELE Limited"
   ],
   "sub": [
    "数据科学家（兼职）",
    "Data Scientist (part-time)"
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
    "博士后 · 多模态算法",
    "Postdoctoral Researcher · Multimodal learning"
   ],
   "location": [
    "香港西贡区",
    "Sai Kung District, Hong Kong"
   ],
   "desc": [
    "作为香港创新及科技基金（ITF）智能管网项目的子课题负责人，我主导高层住宅供水管网泄漏检测与定位的算法研究，协调政府、企业与高校的实验需求。",
    "I led the algorithm workstream for Smart Pipes for Sustainable Buildings, supported by Hong Kong’s Innovation and Technology Fund (ITF). I coordinated government, industry and university partners on leak detection and localization experiments in high-rise housing."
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
     "在关阀实验中，仅用压力信号的分类准确率为 97.53%，F1 为 0.9851。加入流量信号后，F1 升至 0.9924。两者相差 0.0073，为评估额外传感器的部署成本与检测收益提供了依据。",
     "With the valve closed, pressure alone yielded 97.53% classification accuracy and an F1 score of 0.9851. Adding flow measurements raised F1 to 0.9924. The gain of 0.0073 helped the team weigh the benefit against the cost of another sensor."
    ],
    [
     "在覆盖 4 层、12 户的住宅管网仿真中，使用多任务模型同时预测泄漏楼层、住户和具体位置。无噪声条件下，三项全部正确的比例为 95.33%，并进一步测试了不同噪声水平下的稳定性。",
     "I trained a multitask model to predict the floor, household and leak point in a simulated four-storey building with 12 households. All three predictions were correct in 95.33% of noise-free cases. I also tested sensitivity to noise."
    ],
    [
     "撰写技术报告及多篇第一作者英文论文，参与住宅楼供水管网泄漏检测发明专利申请，并在新加坡和巴西的 IAHR 国际会议上报告研究成果。",
     "I wrote technical reports and several first-author manuscripts, contributed to an invention patent application for residential water leak detection and presented the research at IAHR meetings in Singapore and Brazil."
    ]
   ],
   "tags": [
    "Sim-to-Real",
    "1D-CNN",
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
       "论文、专利申请与国际交流",
       "Papers, patent application and conference presentations"
      ]
     ]
    }
   ]
  },
  {
   "id": "sustech",
   "from": "2024-04",
   "to": "2024-08",
   "kind": [
    "研究合作",
    "Research collaboration"
   ],
   "title": [
    "南方科技大学",
    "Southern University of Science and Technology"
   ],
   "sub": [
    "研究参与人 · 招聘文本 ESG 分类",
    "Research Collaborator · ESG text classification"
   ],
   "location": [
    "深圳市南山区",
    "Nanshan District, Shenzhen"
   ],
   "desc": [
    "我参与南方科技大学的招聘文本研究，负责将非结构化职位描述整理为可训练的数据，并微调 FinBERT，识别招聘信息中的环境与社会议题。",
    "I contributed to a study of environmental and social issues in job postings at SUSTech. I prepared unstructured job descriptions for model training and fine-tuned FinBERT to classify the text."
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
    "助理研究员 · 自然语言处理",
    "Research Assistant · Natural language processing"
   ],
   "location": [
    "香港油尖旺区",
    "Yau Tsim Mong District, Hong Kong"
   ],
   "desc": [
    "作为项目核心参与人，我研究房地产新闻的主题变化与股价波动之间的关联，负责将新闻文本转化为可与金融时间序列共同建模的特征。",
    "As a core contributor to a study of real estate news and stock price movements, I turned news coverage into features that could be modelled alongside financial time series."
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
    "博士后 · 计算机视觉",
    "Postdoctoral Researcher · Computer vision"
   ],
   "location": [
    "上海市杨浦区",
    "Yangpu District, Shanghai"
   ],
   "desc": [
    "我参与国家级医学影像研究项目，负责开发全视野病理切片（WSI）自动分析系统，依据中性粒细胞密度对局部图像块进行分级。",
    "I worked on a national medical imaging project at Fudan University, developing a whole-slide image (WSI) analysis system that graded individual patches by neutrophil density."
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
    }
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
    "Part-time Lecturer · Python & machine learning"
   ],
   "location": [
    "上海市杨浦区",
    "Yangpu District, Shanghai"
   ],
   "desc": [
    "我在中国科学院大学和复旦大学兼职授课，面向硕士、博士研究生讲授 Python 编程、数据分析与机器学习，负责课程设计和实践案例开发。",
    "I taught Python programming, data analysis and machine learning to master’s and doctoral students at the University of Chinese Academy of Sciences and Fudan University. I designed the curriculum and developed the programming exercises."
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
    "在计算地球动力学重点实验室师从石耀霖院士，用机器学习研究复杂系统中的时空变化与多尺度预测。",
    "I studied spatiotemporal patterns and multiscale forecasting in complex systems under Prof. Yaolin Shi at the Key Laboratory of Computational Geodynamics."
   ],
   "body": [
    [
     "在计算地球动力学重点实验室，我师从中国科学院院士石耀霖，研究机器学习与深度学习、复杂系统建模、时空数据分析和多尺度时间序列预测。",
     "At the Key Laboratory of Computational Geodynamics, I worked with Prof. Yaolin Shi, a member of the Chinese Academy of Sciences. My research covered machine learning and deep learning, complex systems modeling, spatiotemporal data analysis and multiscale time-series forecasting."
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
     "学术成果",
     "Publications"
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
    "数据分析实习生 · 气象时间序列",
    "Data Analyst Intern · Weather time series"
   ],
   "location": [
    "北京市朝阳区",
    "Chaoyang District, Beijing"
   ],
   "desc": [
    "在中国科学院实习期间，我整理国内多个城市的气象观测记录，利用多年历史数据预测降雨和气温的变化趋势。",
    "During my internship at the Chinese Academy of Sciences in Beijing, I combined historical weather records from several Chinese cities to study rainfall and temperature trends."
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
    "昆明",
    "Kunming"
   ],
   "desc": [
    "从计算机科学转入劳动经济学，学习用统计模型分析经济数据中多种因素的共同影响。",
    "I moved from computer science into labor economics and studied how to model the joint effects of multiple factors in economic data."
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
    "青岛",
    "Qingdao"
   ],
   "desc": [
    "从编程与数据结构起步，系统学习计算机网络、数据库原理和数字信号处理。",
    "I studied programming, data structures, computer networks, database systems and digital signal processing."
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
    "宇树 G1 机器人舞蹈与全身运动控制",
    "Robot dance and whole-body control on the Unitree G1"
   ],
   "sub": [
    "人形机器人 · 强化学习与动作跟踪",
    "Humanoid robotics · Reinforcement learning and motion tracking"
   ],
   "desc": [
    "我正在为酒店迎宾表演开发宇树 G1 的舞蹈动作。我把视频中的人体动作映射到机器人的 29 个关节，用强化学习训练跟踪策略，重点解决起舞、转身换步和收势时的平衡问题。",
    "I’m developing dance routines for the Unitree G1 to welcome hotel guests. I map human motion from video to the robot’s 29 joints and train a control policy with reinforcement learning. I focus on keeping the robot balanced as it starts, turns, changes steps and comes to a stop."
   ],
   "body": [
    [
     "把六段舞步连起来，难点在于转身和换步时如何转移重心，以及最后一步如何站稳。我保留了 37.2 秒的原始舞序，在首尾各加入 2 秒的站立与平滑过渡，并提高了训练中起步、转身和收势的采样频率。",
     "The hardest part was transferring weight between the feet during turns, step changes and the final stop. I kept the original 37.2-second routine intact, added two seconds at each end for standing and transitions, and sampled starts, turns and finishes more often during training."
    ],
    [
     "我用近端策略优化算法（PPO）继续训练基线策略，在训练中改变电机响应、通信延迟、摩擦和质量参数，并对踝关节接近限位、手腕过于靠近身体等情况施加惩罚。导出 ONNX 后，我在独立的 MuJoCo 环境中复测，物理仿真频率为 200 Hz，控制频率为 50 Hz。",
     "I fine-tuned the baseline policy with Proximal Policy Optimization (PPO), varying motor response, communication delay, friction and mass. I added penalties when the ankles approached their joint limits or the wrists came too close to the body. I exported the policy to ONNX and tested it in a separate MuJoCo environment with 200 Hz physics and 50 Hz control."
    ],
    [
     "基线策略在高延迟和抖动叠加动力学变化时有 5 次失跟。新策略在该工况下完成了全部 128 次测试，在全部 9 种工况下共完成 1,152 次。主测试也用于选择策略。选定策略后，我用新的随机种子另测了 108 次，全部完成。",
     "The baseline lost track five times when high latency and jitter coincided with changes in dynamics. The updated policy completed all 128 runs under that condition and all 1,152 runs across the nine conditions. I used the main tests for model selection, then froze the policy and ran 108 additional trials with new random seeds. It completed all 108."
    ],
    [
     "全程跟踪仍可能伴随关节越界、腕部空间不足或自碰撞。主测试中，至少出现其中一项的回合从 482 个降至 207 个，但发生自碰撞的回合从 25 个增至 30 个。新策略在 835 个回合中出现过力矩饱和。这些结果仅来自离线仿真，六段连跳尚未在真机上验证。",
     "Across the main tests, the number of runs with a joint-limit violation, insufficient wrist clearance or self-collision fell from 482 to 207. Self-collisions alone rose from 25 to 30 runs, and actuator torque saturated in 835 runs with the updated policy. All results come from offline simulation. The six-part routine has not been tested on the physical robot."
    ]
   ],
   "tags": [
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
    "迎宾机器人的端侧视觉与行为判断",
    "On-device perception for a reception robot"
   ],
   "sub": [
    "商用轮式机器人 · 视觉与系统联调",
    "Commercial mobile robotics · Perception & integration"
   ],
   "desc": [
    "结合相机标定、人体朝向和停留时间，区分路过大厅的行人和停步等候的访客。",
    "Camera calibration, body orientation and dwell time help the robot distinguish passersby from waiting visitors."
   ],
   "body": [
    [
     "我负责相机内外参标定，在 ROS 2 节点中用 OpenCV DNN 加载 ONNX 模型。将人体框底边中点投影到标定地面后，可以估计访客与机器人的距离。",
     "I calibrated the cameras and ran ONNX models with OpenCV DNN in ROS 2. Projecting the bottom center of a detection onto the calibrated floor plane gives an estimate of the visitor’s distance."
    ],
    [
     "广角与近场相机分别计时。远场判定要求访客在 1.5 至 2.5 米的观察区连续停留超过 3 秒。出现漏检、轨迹关联歧义或时间戳异常时，系统重新计时，避免把两个人的停留时间相加。",
     "The wide and near cameras time visits independently. The wide view registers a dwell after more than three continuous seconds in a 1.5–2.5 m zone. Missing detections, ambiguous associations or invalid timestamps reset the timer so that two people’s visits do not merge."
    ],
    [
     "我还开发了年龄估计、儿童识别、人物属性、面部表情、着装和动物识别模块，参与多人观察与姿态判断，并为轮椅、儿童车和行李等目标设计识别方案。原始画面留在采集设备上，视觉节点只发布结构化观测。",
     "I worked on age estimation and recognition of children, facial expressions, clothing and animals. I also helped with multi-person tracking and pose assessment and designed detection approaches for wheelchairs, strollers and luggage. The node publishes structured observations while raw video stays on the device."
    ],
    [
     "在虚拟大厅和真实摄像头环境中，我保存标定前后的画面对照，记录典型误判样本，供后续版本复测。",
     "For both the virtual lobby and physical cameras, I saved before-and-after calibration views and representative misclassifications for regression testing."
    ]
   ],
   "tags": [
    "ROS 2",
    "OpenCV",
    "ONNX"
   ],
   "metrics": [
    [
     "1.5–2.5 m",
     "远场观察范围",
     "Observation zone"
    ],
    [
     ">3 s",
     "连续停留阈值",
     "Dwell threshold"
    ],
    [
     "3",
     "数据核验环节",
     "Verification points"
    ]
   ],
   "links": [],
   "group": "projects",
   "image": 1,
   "area": "robot"
  },
  {
   "id": "robotwin",
   "from": "2026-10",
   "to": "present",
   "kind": [
    "模型评测",
    "Policy evaluation"
   ],
   "title": [
    "RoboTwin 双臂操作策略评测",
    "Bimanual policy evaluation in RoboTwin"
   ],
   "sub": [
    "客房巡检机器人 · 模型选型与算力评估",
    "Room inspection · Policy selection & GPU sizing"
   ],
   "desc": [
    "搭建覆盖 50 项操作任务的评测环境，实测 19 个 VLA 和 WAM 模型，比较任务表现与 GPU 需求。",
    "I built a 50-task benchmark and tested 19 VLA and WAM models to compare task performance and GPU requirements."
   ],
   "body": [
    [
     "我独立搭建 RoboTwin 2.0 评测环境，部署视觉语言动作模型（VLA）与世界动作模型（WAM）。候选模型包括 π0.5、VLAct、OpenWAM、SmolVLA、FastWAM、Efficient-WAM 和 Zero-WAM。",
     "I set up RoboTwin 2.0 and deployed vision-language-action (VLA) and world action models (WAM). The candidates included π0.5, VLAct, OpenWAM, SmolVLA, FastWAM, Efficient-WAM and Zero-WAM."
    ],
    [
     "部分模型只公开了少量任务的权重。我分别记录完整评测、部分任务实测和论文报告结果，保留每组实际任务数和回合数，再汇总为选型报告和 GPU 算力需求表。",
     "Some models provide weights for only a subset of tasks. I separated full runs, partial tests and published figures, recorded the actual task and episode counts for each, and delivered a model comparison report and GPU requirements table."
    ]
   ],
   "tags": [
    "RoboTwin 2.0",
    "VLA",
    "WAM"
   ],
   "metrics": [
    [
     "19",
     "实测候选模型",
     "Models tested"
    ],
    [
     "50",
     "任务集规模",
     "Tasks in the suite"
    ],
    [
     "1,000",
     "每轮完整评测回合数",
     "Episodes per full run"
    ]
   ],
   "links": [
    [
     "GitHub · 用合成数据比较评测成功率",
     "GitHub · Compare success rates with synthetic episodes",
     "https://github.com/chengshu228/robotwin-eval-kit"
    ]
   ],
   "group": "projects",
   "image": 3,
   "area": "robot"
  },
  {
   "id": "arm",
   "from": "2026-10",
   "to": "present",
   "kind": [
    "操作仿真",
    "Manipulation"
   ],
   "title": [
    "MuJoCo 机械臂操作与 π0.5 策略验证",
    "Robot arm simulation with MuJoCo and π0.5"
   ],
   "sub": [
    "客房巡检机器人 · 物理仿真",
    "Room inspection · Physics simulation"
   ],
   "desc": [
    "搭建开盖、物品拾取与投放两类操作场景，验证物理交互和双相机渲染。",
    "I built lid-opening and pick-and-place scenes and tested physical interactions and dual-camera rendering."
   ],
   "body": [
    [
     "为了在实机测试前重复验证操作策略，我用 MuJoCo 搭建机械臂仿真环境，配置两种任务所需的物体、交互与相机视角。",
     "I built a MuJoCo environment with task-specific objects, interactions and camera views so that manipulation policies could be tested repeatedly before hardware trials."
    ],
    [
     "我在仿真环境中接入控制器和 π0.5 策略，交付可复用的仿真代码、场景配置与操作文档。",
     "I connected the controller and π0.5 policy to the simulated arm and delivered reusable simulation code, scene configurations and operating instructions."
    ]
   ],
   "tags": [
    "MuJoCo",
    "π0.5",
    "VLA"
   ],
   "metrics": [
    [
     "2",
     "操作场景",
     "Manipulation scenes"
    ],
    [
     "2",
     "渲染相机",
     "Camera views"
    ]
   ],
   "links": [],
   "group": "projects",
   "image": 4,
   "area": "robot"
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
    "客房巡检机器人的花洒归位判定",
    "Shower-head placement checks for a room inspection robot"
   ],
   "sub": [
    "酒店客房 · 几何判定与回放测试",
    "Hotel rooms · Geometry & replay tests"
   ],
   "desc": [
    "把手柄与支架的相对位置转化为三项几何检查，在 31 个支架样本上逐项回放。",
    "I translated the relation between a handle and its holder into three geometry checks and replayed 31 holder samples."
   ],
   "body": [
    [
     "我使用人工标注的手柄轴线和卡口边缘，依次检查两者夹角、交点是否位于允许区间，以及交点到手柄的距离。",
     "I checked the angle between the annotated handle axis and the holder edge, whether their intersection was in range, and the distance from the intersection to the handle."
    ],
    [
     "我将判定逻辑封装为 ROS 2 服务，按原场景划分验证集和测试集。离线回放覆盖 31 个支架，分别记录空卡口、未归位和无效输入的处理结果。",
     "I wrapped the checks in a ROS 2 service and split validation and test data by scene. Offline replay covered 31 holders and distinguished empty holders, misplaced shower heads and invalid inputs."
    ],
    [
     "在更广泛的客房巡检方案中，我设计了计算机视觉与视觉语言模型的任务分工及降级策略，交付方案评审稿，并参与制定数据采集平台标准。",
     "For the wider inspection system, I designed how computer vision and vision-language models divide tasks and handle fallbacks, delivered a design for review and helped draft data collection standards."
    ]
   ],
   "tags": [
    "ROS 2",
    "CV",
    "VLM"
   ],
   "metrics": [
    [
     "31",
     "支架回放样本",
     "Holder samples"
    ],
    [
     "3",
     "几何检查条件",
     "Geometry checks"
    ]
   ],
   "links": [],
   "group": "projects",
   "image": 2,
   "area": "robot"
  },
  {
   "id": "guide",
   "title": [
    "遥操作引导臂设计",
    "Designing a teleoperation arm"
   ],
   "desc": [
    "设计一对与机器人上肢关节布局一致的引导臂，探索更直接的动作映射。",
    "A concept for a pair of leader arms that mirror the robot’s joint layout."
   ],
   "sub": [
    "个人项目",
    "Independent project"
   ],
   "kind": [
    "项目",
    "Project"
   ],
   "tags": [
    "遥操作",
    "概念设计"
   ],
   "body": [
    [
     "这份方案从操作员的动作出发。若引导臂与机器人上肢的关节位置、自由度和臂长一致，就可以简化动作映射。",
     "I explored a leader arm with the same joint positions, degrees of freedom and link lengths as the robot, aiming to simplify motion mapping."
    ],
    [
     "设计中，支架高度可调，手端模块可以更换，分别适配灵巧手和夹爪。这个阶段的记录是结构构思和选型考虑。",
     "The concept includes an adjustable stand and replaceable controls for a dexterous hand or a gripper. The work documented here covers mechanical design and component selection."
    ]
   ],
   "links": [],
   "metrics": [],
   "from": "2026-09",
   "periodLabel": [
    "方案设计",
    "Concept design"
   ],
   "group": "projects",
   "image": 4,
   "area": "robot"
  },
  {
   "id": "leak",
   "title": [
    "管网泄漏检测方法综述",
    "Mapping methods for leak detection"
   ],
   "desc": [
    "整理机器学习在泄漏检测中的应用，公开八组文献补充表。",
    "Eight supplementary tables mapping machine learning approaches to leak detection."
   ],
   "sub": [
    "个人项目",
    "Independent project"
   ],
   "kind": [
    "项目",
    "Project"
   ],
   "tags": [
    "机器学习",
    "文献综述"
   ],
   "body": [
    [
     "我按模型家族整理泄漏检测文献，涵盖支持向量机、树模型、神经网络、物理信息神经网络和迁移学习等方向。",
     "I organized work on leak detection by method, including support vector machines, tree models, neural networks, physics-informed networks and transfer learning."
    ],
    [
     "这些表格用于对照不同研究的问题设定和方法，仓库提供的是综述材料。",
     "The repository contains the supplementary tables for comparing studies and their assumptions."
    ]
   ],
   "links": [
    [
     "GitHub",
     "GitHub",
     "https://github.com/chengshu228/Challenges-in-Leak-Detection"
    ]
   ],
   "metrics": [],
   "from": "2026-06",
   "periodLabel": [
    "综述附表公开",
    "Review tables published"
   ],
   "group": "projects",
   "image": 5,
   "area": "science"
  },
  {
   "id": "pipes",
   "from": "2024-09",
   "to": "2025-12",
   "kind": [
    "智能诊断",
    "Fault diagnostics"
   ],
   "title": [
    "高层住宅供水管网的泄漏检测与定位",
    "Leak detection and localization in high-rise buildings"
   ],
   "sub": [
    "香港科技大学 · 香港创新及科技基金 ITF",
    "HKUST · Innovation and Technology Fund"
   ],
   "desc": [
    "用水力仿真补充现场故障样本，再比较不同传感器组合的检测收益与部署成本。",
    "I used hydraulic simulations to supplement field data and compared the detection benefits of different sensor configurations."
   ],
   "body": [
    [
     "在 Smart Pipes for Sustainable Buildings 项目中，我主导算法研究和政企需求对接，负责设计实验、协调技术协作，并比较多种传感器组合、网络架构和训练策略。",
     "For Smart Pipes for Sustainable Buildings, I led algorithm research, coordinated requirements with government and industry partners and designed experiments comparing sensor combinations, architectures and training strategies."
    ],
    [
     "现场泄漏样本有限。我先用水力仿真数据预训练一维卷积网络，再用少量现场标注数据微调。高层住宅现场实验的泄漏检测 F1 为 0.94。",
     "With few labeled leaks in the field, I pretrained a 1D CNN on hydraulic simulations and fine-tuned it on a small labeled field dataset. Leak detection reached an F1 score of 0.94 in a high-rise residential building."
    ],
    [
     "关阀实验中，单一压力信号的分类准确率为 97.53%。我分别测试了压力、振动和流量信号的组合，评估传感器配置对检测表现的影响。",
     "In the closed-valve experiment, a pressure-only model reached 97.53% accuracy. I tested different combinations of pressure, vibration and flow to assess their effect on detection."
    ],
    [
     "在覆盖 4 层、12 户的无噪声仿真中，多任务模型联合预测泄漏楼层、住户和具体位置，联合定位准确率达到 95.33%。我还对不同噪声条件下的模型表现进行了评估。",
     "In a noise-free simulation covering 12 homes on four floors, a multitask model jointly identified the floor, household and leak location with 95.33% accuracy. I also evaluated performance under varying noise levels."
    ]
   ],
   "tags": [
    "Sim-to-Real",
    "1D-CNN",
    "Sensor fusion"
   ],
   "metrics": [
    [
     "0.94",
     "现场检测 F1",
     "Field detection F1"
    ],
    [
     "0.9851",
     "关阀时单压力 F1",
     "Pressure-only F1, valve closed"
    ],
    [
     "95.33%",
     "无噪声仿真定位准确率",
     "Localization in noise-free simulation"
    ]
   ],
   "links": [
    [
     "综述补充表",
     "Review tables",
     "https://github.com/chengshu228/Challenges-in-Leak-Detection"
    ]
   ],
   "group": "projects",
   "image": 5,
   "area": "science"
  },
  {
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
    "南方科技大学 · 研究合作",
    "SUSTech · Research collaboration"
   ],
   "desc": [
    "清洗约 3 TB 招聘文本，结合大模型标注与人工复核训练三分类模型。",
    "I processed roughly 3 TB of job postings and combined language model annotations with human review to train a three-class classifier."
   ],
   "body": [
    [
     "我参与清洗大规模非结构化招聘文本，将大语言模型接入自动标注流程，通过提示词设计和人工复核构建训练数据集。",
     "I helped clean a large corpus of job postings and integrated a language model into the labeling workflow. Prompt design and human review helped build the training set."
    ],
    [
     "我微调金融领域预训练模型 FinBERT，将文本分为环境、社会与非 ESG 三类。",
     "I fine-tuned FinBERT, a pretrained financial language model, to assign environmental, social or non-ESG labels."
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
     "招聘文本规模",
     "Job posting corpus"
    ],
    [
     "3",
     "文本类别",
     "Text classes"
    ]
   ],
   "links": [],
   "group": "projects",
   "image": 13,
   "area": "ml"
  },
  {
   "id": "page",
   "title": [
    "建立个人学术主页",
    "Building my academic home on GitHub"
   ],
   "desc": [
    "从 Academic Pages 学术主页到双语个人网站，按时间串联机器人项目、论文与开源代码。",
    "I rebuilt my Academic Pages site as a bilingual portfolio linking robotics projects, publications and code."
   ],
   "sub": [
    "个人项目",
    "Independent project"
   ],
   "kind": [
    "项目",
    "Project"
   ],
   "tags": [
    "GitHub Pages",
    "JavaScript",
    "HTML",
    "CSS"
   ],
   "body": [
    [
     "最初我使用 Academic Pages 模板整理研究资料。现在的网站用 HTML、CSS 和 JavaScript 实现，中英文页面共用同一份项目与经历数据。读者可以按年份和研究方向筛选，也可以从项目直接查看评测方法、视频或论文。",
     "I started with the Academic Pages template. The current site uses HTML, CSS and JavaScript, with one set of project and career records for both languages. Readers can filter by year and topic, then open an evaluation, video or paper from the project page."
    ]
   ],
   "links": [
    [
     "当前网站源码",
     "Current website source",
     "https://github.com/chengshu228/chengshu228.github.io"
    ],
    [
     "个人主页 README",
     "Profile README",
     "https://github.com/chengshu228/chengshu228"
    ]
   ],
   "metrics": [],
   "from": "2024-02",
   "to": "present",
   "group": "projects",
   "image": 10,
   "area": "misc"
  },
  {
   "id": "thesis",
   "title": [
    "公开博士论文的 LaTeX 源码",
    "Publishing the source of my dissertation"
   ],
   "desc": [
    "把太阳黑子、泉流量和地震三个时间序列问题放在同一篇论文里。",
    "Three time-series studies in one dissertation: sunspots, spring discharge and earthquakes."
   ],
   "sub": [
    "个人项目",
    "Independent project"
   ],
   "kind": [
    "项目",
    "Project"
   ],
   "tags": [
    "时间序列",
    "LaTeX"
   ],
   "body": [
    [
     "《基于机器学习的时间序列分析：以太阳黑子、泉流量和地震预报为例》",
     "Time series analysis based on machine learning: The cases of sunspot, spring discharge and earthquake prediction."
    ],
    [
     "我比较了不同输入窗口和预测窗口对模型表现的影响。2023 年是源文件整理到 GitHub 的时间，博士学位于 2022 年获得。",
     "I studied how the lengths of the input and prediction windows affect the models. The source was archived in 2023, after the degree was awarded in 2022."
    ]
   ],
   "links": [
    [
     "GitHub",
     "GitHub",
     "https://github.com/chengshu228/phd-thesis"
    ]
   ],
   "metrics": [],
   "from": "2023-06",
   "periodLabel": [
    "源码公开",
    "Source released"
   ],
   "group": "projects",
   "image": 11,
   "area": "misc"
  },
  {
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
    "提取新闻主题的语义特征，与结构化金融数据联合建模，研究二者随时间变化的关联。",
    "I combined real estate news topics with structured financial data to study their relationship over time."
   ],
   "body": [
    [
     "作为项目核心参与人，我用主题建模把非结构化新闻转换为可随时间追踪的语义特征，研究新闻主题变化与股票价格波动之间的联系。",
     "As a core project contributor, I used topic modeling to turn unstructured news into time-varying semantic features and studied how they relate to changes in stock prices."
    ],
    [
     "我将文本特征与结构化金融时间序列共同输入 LSTM 多因子模型，完成模型训练与预测性能评估。",
     "I combined text features with financial time series as inputs to a multivariate LSTM, then trained the model and evaluated its forecasts."
    ]
   ],
   "tags": [
    "NLP",
    "Topic modeling",
    "LSTM"
   ],
   "metrics": [],
   "links": [],
   "group": "projects",
   "image": 17,
   "area": "ml"
  },
  {
   "id": "spectra",
   "title": [
    "从质谱推断分子结构",
    "From mass spectra to molecular structures"
   ],
   "desc": [
    "把质谱到分子 SMILES 表示的转换，建模成序列学习问题。",
    "Treating spectra-to-SMILES conversion as a sequence learning problem."
   ],
   "sub": [
    "个人项目",
    "Independent project"
   ],
   "kind": [
    "项目",
    "Project"
   ],
   "tags": [
    "Transformer",
    "Seq2Seq"
   ],
   "body": [
    [
     "这个实验尝试将质谱作为输入序列，预测描述分子结构的 SMILES 字符串。两个开发分支分别保留了 Transformer 和 Seq2Seq 的实现。",
     "The experiments use a mass spectrum as input and predict a SMILES string describing the molecule. Two branches preserve separate implementations."
    ]
   ],
   "links": [
    [
     "Transformer",
     "Transformer",
     "https://github.com/chengshu228/MassSpectra/tree/transformer"
    ],
    [
     "Seq2Seq",
     "Seq2Seq",
     "https://github.com/chengshu228/MassSpectra/tree/seq2seq"
    ]
   ],
   "metrics": [],
   "from": "2022-07",
   "periodLabel": [
    "模型开发",
    "Model development"
   ],
   "group": "projects",
   "image": 8,
   "area": "ml"
  },
  {
   "id": "fault",
   "title": [
    "断层反演与地震序列建模",
    "Fault inversion and seismic catalogs"
   ],
   "desc": [
    "公开断层反演和地震目录分析代码，比较空间与时间两种建模思路。",
    "Code for two complementary problems in geophysics: spatial inversion and temporal modeling."
   ],
   "sub": [
    "个人项目",
    "Independent project"
   ],
   "kind": [
    "项目",
    "Project"
   ],
   "tags": [
    "CNN",
    "LSTM",
    "地球物理"
   ],
   "body": [
    [
     "在断层反演项目中，我用卷积神经网络探索测站位移与断层参数之间的关系。在地震目录项目中，我整理了南加州、日本和川滇地区的历史序列，尝试用 LSTM 表达时间依赖。",
     "I explored the relationship between station displacements and fault parameters with CNNs. In a second project I used LSTMs with earthquake catalogs from Southern California, Japan and Sichuan–Yunnan."
    ]
   ],
   "links": [
    [
     "Fault_Inverse_CNN",
     "Fault_Inverse_CNN",
     "https://github.com/chengshu228/Fault_Inverse_CNN"
    ],
    [
     "Earthquake_LSTM",
     "Earthquake_LSTM",
     "https://github.com/chengshu228/Earthquake_LSTM"
    ]
   ],
   "metrics": [],
   "from": "2022-07",
   "to": "2022-10",
   "periodLabel": [
    "代码更新",
    "Code updates"
   ],
   "group": "projects",
   "image": 6,
   "area": "science"
  },
  {
   "id": "spring",
   "title": [
    "龙子祠泉流量预测",
    "Forecasting Longzici Spring discharge"
   ],
   "desc": [
    "用同一组水文序列对比 BPNN、LSTM 和支持向量回归。",
    "Comparing a feedforward network, LSTM and support vector regression on spring discharge."
   ],
   "sub": [
    "个人项目",
    "Independent project"
   ],
   "kind": [
    "项目",
    "Project"
   ],
   "tags": [
    "水文时间序列",
    "Python"
   ],
   "body": [
    [
     "这项工作把时间序列方法带到水文观测中。我用龙子祠泉流量记录考察不同模型及输入窗口的表现，相关代码于 2022 年 7 月归档。",
     "I used observations from Longzici Spring to compare methods and input windows. The code was archived in July 2022."
    ]
   ],
   "links": [
    [
     "GitHub",
     "GitHub",
     "https://github.com/chengshu228/Spring_LSTM"
    ]
   ],
   "metrics": [],
   "from": "2022-07",
   "periodLabel": [
    "代码归档",
    "Code archived"
   ],
   "group": "projects",
   "image": 12,
   "area": "science"
  },
  {
   "id": "nlp",
   "title": [
    "用自然语言处理分析公众评论",
    "Studying public comments with NLP"
   ],
   "desc": [
    "从文本中提取讨论主题，分析评论表达的情绪。",
    "Extracting themes and sentiment from public comments."
   ],
   "sub": [
    "个人项目",
    "Independent project"
   ],
   "kind": [
    "项目",
    "Project"
   ],
   "tags": [
    "NLP",
    "计算传播"
   ],
   "body": [
    [
     "除了自然科学数据，我也尝试用计算方法处理文本。这组代码围绕评论语料，探索了主题建模和情感分析。",
     "I also explored computational approaches to text. This code applies topic modeling and sentiment analysis to a collection of comments."
    ]
   ],
   "links": [
    [
     "GitHub",
     "GitHub",
     "https://github.com/chengshu228/Computational_Communication_NLP"
    ]
   ],
   "metrics": [],
   "from": "2022-07",
   "periodLabel": [
    "代码公开",
    "Code released"
   ],
   "group": "projects",
   "image": 13,
   "area": "ml"
  },
  {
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
    "复旦大学 · 医学人工智能",
    "Fudan University · Medical AI"
   ],
   "desc": [
    "按中性粒细胞密度将 5 万余个病理图像块分为三级，图像块分类准确率为 96%。",
    "I classified over 50,000 pathology patches into three neutrophil density grades with 96% patch-level accuracy."
   ],
   "body": [
    [
     "这项国家级研究以全视野病理切片（WSI）为输入。我负责图像预处理、视觉特征提取、迁移学习模型训练与性能评估。",
     "This national research project used whole-slide images (WSI). My work covered preprocessing, visual feature extraction, transfer learning and model evaluation."
    ],
    [
     "每个图像块根据中性粒细胞密度分级。96% 指的是图像块的三级分类准确率，研究没有用这个数字衡量整张切片或患者层面的诊断效果。",
     "Each patch was graded by neutrophil density. The 96% figure measures three-way classification of patches. Slide-level and patient-level diagnostic performance were outside the scope of this metric."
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
   "links": [],
   "group": "projects",
   "image": 8,
   "area": "ml"
  },
  {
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
    "用蒙特卡洛模拟生成二维渗流结构，比较四种卷积网络对临界状态的识别能力。",
    "I generated 2D lattices with Monte Carlo simulations and compared four CNNs on critical-state identification."
   ],
   "body": [
    [
     "我用变分自编码器与卷积变分自编码器生成扰动样本，评估模型在噪声下的表现和跨分布外推能力。",
     "I used a VAE and a convolutional VAE to generate perturbed samples for noise and out-of-distribution tests."
    ],
    [
     "在没有标签时，我将 PCA 和 K-means 用于特征提取与聚类，研究能否从结构变化中识别相变点。研究预印本于 2021 年公开。",
     "I explored PCA and K-means for identifying phase transitions from unlabeled configurations. The preprint appeared in 2021."
    ]
   ],
   "tags": [
    "CNN",
    "VAE",
    "K-means"
   ],
   "links": [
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
   "metrics": [],
   "from": "2020-01",
   "to": "2020-12",
   "group": "projects",
   "image": 14,
   "area": "science"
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
    "AI for leak detection in water distribution systems"
   ],
   "sub": [
    "第一作者 · Journal of Pipeline Systems Engineering and Practice",
    "First author · Journal of Pipeline Systems Engineering and Practice"
   ],
   "desc": [
    "综述机器学习、深度学习与多模态传感融合在泄漏检测中的应用，整理八组文献补充表。",
    "A review of machine learning, deep learning and multimodal sensing for leak detection, with eight supplementary tables."
   ],
   "body": [
    [
     "我按模型家族梳理支持向量机、树模型、神经网络、物理信息神经网络和迁移学习方法，比较不同研究的问题设定与数据条件。",
     "I organized studies by method, covering support vector machines, tree models, neural networks, physics-informed models and transfer learning, and compared their assumptions and data."
    ],
    [
     "文章重点讨论现场样本稀缺、跨域泛化和复杂环境下的鲁棒性，并分析物理约束与迁移学习在工业诊断中的应用。",
     "The article examines scarce field labels, generalization across domains and robustness in complex settings, with a focus on physical constraints and transfer learning in industrial diagnostics."
    ]
   ],
   "tags": [
    "Review",
    "Machine learning",
    "Sensor fusion"
   ],
   "metrics": [
    [
     "8",
     "文献补充表",
     "Supplementary tables"
    ]
   ],
   "links": [
    [
     "综述补充表",
     "Supplementary tables",
     "https://github.com/chengshu228/Challenges-in-Leak-Detection"
    ]
   ],
   "group": "papers",
   "image": 5,
   "area": "misc",
   "question": [
    "当传感器配置、漏损类型和数据来源不同，如何比较检测模型的表现？",
    "How can leak detectors be compared when sensors, leak types and data sources differ?"
   ],
   "abstract": [
    "综述按学习方法和观测条件梳理供水管网泄漏检测研究，比较支持向量机、树模型、深度神经网络和物理信息神经网络如何利用压力、流量等信号，并讨论迁移学习如何应对现场样本不足。",
    "The review groups studies by learning method and measurement conditions. It compares how support vector machines, tree models, deep networks and physics-informed networks use signals such as pressure and flow, and examines transfer learning when field labels are scarce."
   ],
   "findings": [
    "整理了 8 张文献补充表，便于按方法和数据条件查阅研究。综述指出，真实漏损样本稀缺、模型跨管网迁移和复杂工况下的稳定性仍是现场应用的主要难点。",
    "Eight supplementary tables organize the evidence by method and data conditions. The review identifies three obstacles to field use. Real leaks are sparsely labelled, models can struggle on unfamiliar networks, and performance may change with operating conditions."
   ],
   "availability": [
    "论文已录用，目前可查阅文献补充表，暂无公开全文链接。",
    "The paper has been accepted. The supplementary tables are available, but there is no public full-text link yet."
   ]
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
    "Transferring leak detectors from simulation to high-rise buildings"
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
     ">0.90",
     "两种阀门工况的现场 F1",
     "Field F1 in both valve settings"
    ]
   ],
   "links": [],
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
    "两种阀门工况下，现场泄漏检测的 F1 均超过 0.90。该结果来自受测建筑，模型迁移到其他管网时仍需当地数据验证。",
    "Field F1 exceeded 0.90 in both valve settings at the test building. Performance at other sites still needs to be evaluated against local measurements."
   ],
   "availability": [
    "稿件在审，暂无公开原文链接。",
    "This manuscript is under review. No public full text is available yet."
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
    "How far can pressure alone go in leak detection?"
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
   "links": [],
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
    "关阀时，单压力模型准确率为 97.53%，F1 为 0.9851。加入流量信号后 F1 提高至 0.9924，绝对增量为 0.0073。这个差值只反映关阀实验。",
    "With the valve closed, pressure alone yielded 97.53% accuracy and an F1 of 0.9851. Adding flow raised F1 to 0.9924, an absolute gain of 0.0073 in this setting."
   ],
   "availability": [
    "稿件在审，暂无公开原文链接。",
    "This manuscript is under review. No public full text is available yet."
   ]
  },
  {
   "id": "patent",
   "from": "2026",
   "kind": [
    "专利申请",
    "Patent application"
   ],
   "title": [
    "用于检测住宅楼供水管网泄漏的系统及方法",
    "System and method for detecting leaks in residential water networks"
   ],
   "sub": [
    "发明专利申请 · 202610610104.7",
    "Invention patent application · 202610610104.7"
   ],
   "desc": [
    "参与研发融合物理仿真、深度神经网络与迁移学习的住宅楼供水管网异常识别系统。",
    "I helped develop a leak detection system combining physical simulation, deep neural networks and transfer learning."
   ],
   "body": [
    [
     "这项申请描述了如何用仿真数据预训练网络，再借助现场实测数据微调模型，以适应住宅建筑中的供水环境。",
     "The application describes pretraining a network on simulated data and adapting it to residential water networks with field measurements."
    ]
   ],
   "tags": [
    "Transfer learning",
    "Fault detection"
   ],
   "metrics": [],
   "links": [],
   "group": "papers",
   "image": 9,
   "area": "misc",
   "question": [
    "住宅楼很少发生可供标注的真实泄漏，如何训练适应具体楼宇的检测系统？",
    "How can a leak detector be adapted to a residential building when few real leaks have been recorded?"
   ],
   "abstract": [
    "这项发明专利申请提出用物理仿真生成住宅楼供水管网的训练样本，先训练深度神经网络，再用实测数据微调，使模型适应现场供水条件。",
    "The application describes generating training examples with a physical model of a residential water network, pretraining a deep neural network and fine-tuning it on measurements from the building."
   ],
   "findings": [
    "申请将仿真样本生成、模型迁移及现场异常识别组织成一套检测流程，覆盖住宅楼供水管网泄漏检测系统及其使用方法。",
    "The application covers a residential leak detection system and method that combine simulation, model adaptation and anomaly detection on field measurements."
   ],
   "availability": [
    "此处列出的是专利申请，暂无公开说明书链接。",
    "This entry refers to a patent application. A public specification link is not yet available."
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
    "Machine Learning Percolation Model",
    "Machine Learning Percolation Model"
   ],
   "sub": [
    "共同第一作者 · 2021 年公开预印本",
    "Co-first author · Preprint available since 2021"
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
    ]
   ],
   "links": [
    [
     "预印本",
     "Preprint",
     "https://arxiv.org/abs/2101.08928"
    ],
    [
     "代码",
     "Code",
     "https://github.com/chengshu228/Percolation_Model_ML"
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
    "基于阈值分类的卷积网络能够定位相变区间。主成分分析可以提取与渗透率相关的信息，但未能同样恢复序参量。",
    "A threshold-based convolutional classifier located the transition region. Principal component analysis recovered information about permeability but did not recover the order parameter."
   ],
   "availability": [
    "下方为 2021 年公开的预印本和研究代码。2026 年的稿件仍在审。",
    "The links lead to the 2021 preprint and research code. The 2026 manuscript is under review."
   ]
  },
  {
   "id": "iahr-sg",
   "from": "2025",
   "kind": [
    "会议",
    "Conference"
   ],
   "title": [
    "基于机器学习的建筑供水管道泄漏检测",
    "Machine Learning for Building Water Pipeline Leak Detection"
   ],
   "sub": [
    "第一作者 · 第 41 届 IAHR 世界大会 · 新加坡",
    "First author · 41st IAHR World Congress · Singapore"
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
   "links": [],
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
    "暂未找到与此次报告题名相符的公开原文。",
    "No public full text matching this presentation title has been identified."
   ]
  },
  {
   "id": "iahr-br",
   "from": "2025",
   "kind": [
    "会议",
    "Conference"
   ],
   "title": [
    "高层建筑供水系统的物理约束混合学习与泄漏诊断",
    "Physics-Informed Hybrid Learning for Predictive Leak Diagnostics in High-Rise Water Systems"
   ],
   "sub": [
    "第一作者 · IAHR 瞬变流国际会议 · 巴西",
    "First author · International IAHR Meeting on Transient Flows · Brazil"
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
   "metrics": [],
   "links": [
    [
     "会议论文 PDF",
     "Conference paper (PDF)",
     "https://files.abrhidro.org.br/Eventos/Trabalhos/277/IAHR0003-1-20260115-223118.pdf"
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
     "时空特征",
     "Spatiotemporal features"
    ]
   ],
   "links": [
    [
     "论文全文",
     "Full text",
     "https://html.rhhz.net/ZGKXYDXXB/1689212769576-766955186.htm"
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
    "回溯试验中，模型对 2010 年 4 月的 7.2 级地震给出了较强信号。论文使用多项指标评估整体表现，单次历史事件的结果不能证明实时预报能力。",
    "The model flagged the April 2010 magnitude 7.2 event in the hindcast. The paper evaluates overall performance with several metrics. A single retrospective case cannot establish prospective forecasting skill."
   ],
   "authors": [
    "王艺璇、张怀、石耀霖、程术",
    "Yixuan Wang, Huai Zhang, Yaolin Shi and Shu Cheng"
   ]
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
    ]
   ],
   "links": [
    [
     "论文全文",
     "Full text",
     "https://html.rhhz.net/ZGKXYDXXB/1635324143468-546264003.htm"
    ],
    [
     "代码",
     "Code",
     "https://github.com/chengshu228/Sunspot_ANN"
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
    "模型重建了黑子活动随时间和纬度的变化。论文对第 25 个太阳活动周的预测为，年均黑子数在 2025 年达到峰值 163.4。该数值为论文发表时的预测值。",
    "The reconstruction captures how activity shifts in time and latitude. For solar cycle 25, the paper projected a peak annual mean of 163.4 in 2025. This was a forecast at publication time."
   ],
   "authors": [
    "程术、石耀霖、张怀",
    "Shu Cheng, Yaolin Shi and Huai Zhang"
   ],
   "doi": "10.7523/j.ucas.2021.0068"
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
    "Exploring intermediate-term earthquake forecasting in Sichuan and Yunnan with LSTMs"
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
     "Regions"
    ]
   ],
   "links": [
    [
     "论文原文（DOI）",
     "Article via DOI",
     "https://doi.org/10.6038/cjg2022P0086"
    ],
    [
     "作者成果目录",
     "Author bibliography",
     "https://people.ucas.edu.cn/~0002017"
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
    "A retrospective LSTM study of the 2008 Wenchuan earthquake"
   ],
   "sub": [
    "合作作者 · 中国科学院大学学报 39(1)",
    "Co-author · Journal of University of Chinese Academy of Sciences 39(1)"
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
   "metrics": [],
   "links": [
    [
     "论文全文",
     "Full text",
     "https://html.rhhz.net/ZGKXYDXXB/1634086078925-441599902.htm"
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
    "按 7∶3 划分训练集和测试集时，测试样本中 70.2% 的震级估计误差在 ±0.5 级以内。这一比例针对完整测试集，不能解读为汶川地震的发生概率。",
    "In the 70/30 split, 70.2% of test estimates were within half a magnitude unit of the observed value. This fraction describes the test set as a whole and does not give the probability of the Wenchuan event."
   ],
   "authors": [
    "石耀霖、李林芳、程术",
    "Yaolin Shi, Linfang Li and Shu Cheng"
   ]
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
    "Machine Learning for Predicting Discharge Fluctuation of a Karst Spring in North China"
   ],
   "sub": [
    "第一作者 · Acta Geophysica 69, 257–270",
    "First author · Acta Geophysica 69, 257–270"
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
     "32",
     "观测年数",
     "Years of observations"
    ]
   ],
   "links": [
    [
     "期刊原文",
     "Publisher page",
     "https://link.springer.com/article/10.1007/s11600-020-00522-0"
    ],
    [
     "代码",
     "Code",
     "https://github.com/chengshu228/Spring_LSTM"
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
    "在归一化数据上，多层感知机与 LSTM 的均方根误差分别为 0.0318 和 0.0329。两种神经网络均优于支持向量回归，多层感知机在该实验中略占优势。",
    "On the normalized scale, root mean squared errors were 0.0318 for the multilayer perceptron and 0.0329 for the LSTM. Both outperformed support vector regression, with a small advantage for the perceptron in this experiment."
   ]
  }
 ],
 "articles": [
  {
   "id": "robot-updates",
   "title": [
    "机器人代码库的两种更新方式",
    "Two ways to update robot software"
   ],
   "desc": [
    "以迎宾机器人为例，从开发目录中的源码联调，到设备上的整套版本切换、单模块更新与回退。",
    "Follow a reception robot from source changes and integration tests to a full release, a single-module update and rollback."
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
    "face_tracker",
    "代码库",
    "工作空间",
    "软链接",
    "版本回滚",
    "deployment",
    "rollback"
   ],
   "body": [],
   "links": [],
   "metrics": [],
   "from": "2026-12",
   "group": "articles",
   "image": 1,
   "area": "robot"
  },
  {
   "id": "g1-wave",
   "title": [
    "用 GPU 服务器远程控制宇树 G1 挥手",
    "How to make a Unitree G1 wave from a remote GPU server"
   ],
   "desc": [
    "跨网段读取机器人状态，在板端完成 50 次连续挥手，测量从服务器发令到右肘起动的延迟。",
    "Bridge robot telemetry across subnets, run 50 continuous waves onboard and measure the delay from request to elbow motion."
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
    "SSH"
   ],
   "body": [],
   "links": [],
   "metrics": [],
   "from": "2026-12",
   "group": "articles",
   "image": 9,
   "area": "misc"
  },
  {
   "id": "ssh",
   "title": [
    "通过 SSH 远程登录 Ubuntu",
    "Connecting to Ubuntu over SSH"
   ],
   "desc": [
    "从 Windows、macOS 或 Linux 连接 Ubuntu，核对主机指纹，排查超时和权限问题。",
    "Connect from Windows, macOS or Linux, verify the host fingerprint and troubleshoot timeouts and authentication errors."
   ],
   "sub": [
    "Linux 实践",
    "Linux notes"
   ],
   "kind": [
    "技术文章",
    "Technical article"
   ],
   "tags": [
    "SSH",
    "Ubuntu",
    "Linux"
   ],
   "body": [
    [
     "",
     ""
    ]
   ],
   "links": [],
   "metrics": [],
   "from": "2026-12",
   "group": "articles",
   "image": 9,
   "area": "misc"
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
