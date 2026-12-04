/* 由 scripts/gen-kb-static.js 自动生成，请勿手改 */
window.KB_STATIC = {
  "version": "第 1 课 · 2026-12-01",
  "metrics": [
    {
      "key": "ctr",
      "name": "CTR 点击率",
      "layer": "流量效率",
      "formula": "点击 ÷ 曝光",
      "note": "便宜可能牺牲精准率，要通盘看",
      "example": "500/10000=5%"
    },
    {
      "key": "cpc",
      "name": "CPC 单次点击成本",
      "layer": "流量效率",
      "formula": "广告费 ÷ 点击",
      "note": "",
      "example": "1000/500=2元"
    },
    {
      "key": "cvr",
      "name": "CVR 转化率",
      "layer": "转化效率",
      "formula": "留资 ÷ 到达",
      "note": "必须说清是哪个\"行动\"，口径全公司统一",
      "example": "40/400=10%"
    },
    {
      "key": "cpl",
      "name": "CPL 线索成本",
      "layer": "转化效率",
      "formula": "广告费 ÷ 有效线索",
      "note": "留资/0元/小额支付算不算线索，按统一标准一层层拆",
      "example": "1000/40=25元"
    },
    {
      "key": "cpa",
      "name": "CPA 行动成本",
      "layer": "转化效率",
      "formula": "广告费 ÷ 行动数",
      "note": "",
      "example": "1000/4=250元"
    },
    {
      "key": "cac",
      "name": "CAC 新客获取成本",
      "layer": "商业效率",
      "formula": "客户相关成本 ÷ 新客数",
      "note": "仅广告口径，品牌广告不算",
      "example": "1000/4=250元"
    },
    {
      "key": "roas",
      "name": "ROAS（投放ROI）",
      "layer": "商业效率",
      "formula": "广告归因收入 ÷ 广告费",
      "note": "不含项目/人力/经营成本，别与总ROI混淆",
      "example": "4000/1000=4"
    },
    {
      "key": "gp",
      "name": "毛利",
      "layer": "商业效率",
      "formula": "收入 × 毛利率",
      "note": "毛利率决定成败：60%毛利赚1400，20%毛利亏200",
      "example": "4000×60%=2400元"
    }
  ],
  "ways": [
    {
      "key": "jieliu",
      "name": "节流（截流）",
      "rank": 1,
      "desc": "找到已经表达需求的人",
      "scenes": "求助帖、评论区、需求平台",
      "cost": "最经济实惠，零预算起步",
      "fit": "什么都没有时上来就能验证；副业首选"
    },
    {
      "key": "search",
      "name": "搜索",
      "rank": 2,
      "desc": "让主动寻找答案的人发现你",
      "scenes": "产品/用户/使用场景/行业关键词布局",
      "cost": "低（内容成本）",
      "fit": "客户会主动搜的产品：短决策、目标明确"
    },
    {
      "key": "content",
      "name": "内容",
      "rank": 3,
      "desc": "让用户理解价值、建立信任",
      "scenes": "短视频、图文、直播",
      "cost": "中（持续内容成本）",
      "fit": "有内容能力；客户有问题但不知道解决方案"
    },
    {
      "key": "kol",
      "name": "达人合作",
      "rank": 4,
      "desc": "借鸡下蛋，找粉丝画像匹配的博主/机构/行业伙伴",
      "scenes": "坑位费、CPS、CPA、一口价、分成",
      "cost": "小达人几百元可测一个渠道",
      "fit": "客户集中在某些达人/机构手中"
    },
    {
      "key": "boost",
      "name": "内容投流",
      "rank": 5,
      "desc": "付费扩大已有内容触达（加热/推广）",
      "scenes": "抖加 100 元起、小红书薯条 75 元起",
      "cost": "小额可试，大额需验证跑通",
      "fit": "小闭环跑通后的放大动作"
    },
    {
      "key": "ads",
      "name": "信息流",
      "rank": 6,
      "desc": "广告系统直接买用户",
      "scenes": "广告素材、表单、落地页",
      "cost": "烧钱最快",
      "fit": "最后一步：验证跑通后才砸钱"
    }
  ],
  "needState": [
    {
      "key": "expressed",
      "label": "已公开表达需求（求助帖/评论吐槽）",
      "main": [
        "jieliu"
      ],
      "second": [
        "search"
      ],
      "why": "客户已开口，直接截流最经济"
    },
    {
      "key": "searching",
      "label": "在主动找答案（会搜关键词）",
      "main": [
        "search"
      ],
      "second": [
        "jieliu",
        "content"
      ],
      "why": "搜索意图明确，布局关键词让客户发现你"
    },
    {
      "key": "pained",
      "label": "有问题但不知道解决方案（不知道有这类产品）",
      "main": [
        "content"
      ],
      "second": [
        "kol"
      ],
      "why": "先做内容让客户\"看见\"工具能干什么"
    },
    {
      "key": "locked",
      "label": "集中在某些机构或达人手中",
      "main": [
        "kol"
      ],
      "second": [
        "content"
      ],
      "why": "找拥有这部分客户的达人/渠道借力"
    },
    {
      "key": "validated",
      "label": "已有初步转化证据（小额验证过）",
      "main": [
        "boost"
      ],
      "second": [
        "ads"
      ],
      "why": "投流是最后一步：跑通了才开始花钱放大"
    }
  ],
  "channels": [
    {
      "key": "weixin",
      "name": "微信私域 / 人脉验证",
      "type": "私域·节流",
      "platforms": "微信群、朋友圈、一对一、付费咨询",
      "bestFor": "任何产品的第一轮验证；离你最近的人",
      "cost": "0元",
      "speed": "最快（当天）",
      "how": [
        "列出前同事、前老板、前合作方、前同事等已有资源",
        "一对一沟通或朋友圈测试，定向咨询而非群发",
        "拉小群做付费咨询或线下见面",
        "验证完同样人群再用平台流量放大"
      ]
    },
    {
      "key": "xhs",
      "name": "小红书（节流+搜索+内容）",
      "type": "公域·搜索/内容",
      "platforms": "求助帖评论区、关键词搜索、图文笔记",
      "bestFor": "消费决策类、工具类、知识服务类；女性用户多",
      "cost": "薯条 75 元起",
      "speed": "1-2 周",
      "how": [
        "搜产品/场景关键词，找求助帖与吐槽评论做截流",
        "布局搜索关键词笔记（标题含搜索词）",
        "内容笔记讲清产品能干什么（信任型内容）",
        "薯条 75 元小额加热测水花"
      ]
    },
    {
      "key": "douyin",
      "name": "抖音（推荐+搜索+截流）",
      "type": "公域·推荐/搜索",
      "platforms": "短视频、评论区、搜索、直播",
      "bestFor": "大流量池、算法推荐、本地实体商家获客",
      "cost": "抖加 100 元起；信息流另算",
      "speed": "1-3 周",
      "how": [
        "评论区截流：找同行视频下的求助评论",
        "短视频做信任型内容（真实过程展示）",
        "搜索关键词布局（抖音搜索流量在涨）",
        "抖加 100 元测素材，跑通后放量"
      ]
    },
    {
      "key": "kol",
      "name": "达人合作 / 借渠道",
      "type": "公域·合作",
      "platforms": "抖音、小红书、B站、视频号的博主与机构",
      "bestFor": "客户集中在达人/机构手中；不想自己做内容",
      "cost": "小达人几百元/条起",
      "speed": "1-2 周",
      "how": [
        "筛选粉丝画像匹配的博主（男女比、城市层级、内容类型、痛点）",
        "谈坑位费 / CPS / CPA / 一口价 / 分成",
        "合作 10 个账号：2 个赚 2 个亏 5 个小赚是正常分布",
        "筛出长期合作渠道维护好"
      ]
    },
    {
      "key": "seo",
      "name": "搜索 SEO（百度/知乎/微信搜一搜）",
      "type": "公域·搜索",
      "platforms": "百度、知乎、微信搜一搜、必应",
      "bestFor": "短决策、目标明确、客户主动搜（AI 证件照类）",
      "cost": "低（内容+时间）",
      "speed": "2-8 周",
      "how": [
        "把产品、用户、使用场景、行业关键词全部列出",
        "知乎回答目标客户会搜的问题",
        "官网/落地页做关键词布局",
        "长尾词优先，竞争小转化高"
      ]
    },
    {
      "key": "industry",
      "name": "行业渠道 / 项目对接",
      "type": "线下·人脉",
      "platforms": "行业协会、展会、供应链上下游、老客户转介绍",
      "bestFor": "长决策强信任的 B 端（企业报表类）；客户高度集中",
      "cost": "中（时间与关系成本）",
      "speed": "1-3 月",
      "how": [
        "找到采购决策者所在的组织与场合",
        "用行业语言讲解决方案，不用流量话术",
        "依赖沟通与信任，周期长但要复购",
        "前公司/前合作方是最短路径"
      ]
    },
    {
      "key": "bilibili",
      "name": "B 站（深度内容）",
      "type": "公域·内容",
      "platforms": "中长视频、专栏",
      "bestFor": "知识密集型产品、需要教育市场的工具",
      "cost": "低-中",
      "speed": "2-6 周",
      "how": [
        "做教程/测评/对比类深度内容",
        "讲清\"现在怎么解决（竞品）→ 为什么换\" ",
        "评论区置顶转化入口"
      ]
    },
    {
      "key": "local",
      "name": "本地实体商家赋能打法",
      "type": "公域·内容获客",
      "platforms": "抖音同城、视频号",
      "bestFor": "有实体产业（建材/厨具/家具等）要获客的商家",
      "cost": "低（真人出镜+AI 制作）",
      "speed": "1-2 周",
      "how": [
        "老板 IP：真人出镜讲产品与解决方案",
        "AI 做创意加工（卖点可视化）",
        "视频里直接放卖点和联系方式",
        "同城定向 + 评论区截流"
      ]
    }
  ],
  "profileDims": [
    "行业角色",
    "使用场景",
    "核心痛点",
    "替代方案（现在怎么解决的）",
    "购买出发点（什么触发行动）",
    "购买结果（想买到什么）"
  ],
  "allocation": [
    {
      "source": "公开搜索",
      "count": 30,
      "how": "搜索关键词下的求助帖、提问、需求帖"
    },
    {
      "source": "公开内容",
      "count": 25,
      "how": "同行内容评论区、目标客户发布的内容"
    },
    {
      "source": "行业交流",
      "count": 20,
      "how": "社群、线下活动、公开业务讨论"
    },
    {
      "source": "合作渠道",
      "count": 15,
      "how": "达人、机构、上下游伙伴推荐"
    },
    {
      "source": "竞品反馈",
      "count": 10,
      "how": "竞品用户群、评价区、吐槽帖"
    }
  ],
  "firstChannel": {
    "fourQuestions": [
      "人群匹配吗？（不过关就不用往下答，回去换产品/功能/价值）",
      "触达可行吗？",
      "验证成本多少？",
      "验证速度多快？"
    ],
    "fiveOnes": [
      "一个产品",
      "一个核心人群",
      "一个主要渠道",
      "一个承接动作"
    ],
    "verifyTarget": "有效沟通 10 次 → 真实试用 3 次（高比例）；10 沟通 1 试用也可接受",
    "aiPrompt": "我的产品是 ___，目标客户是 ___。请给出第一批 100 个潜在客户的寻找计划、可能出现的位置、寻找方向、筛选条件和记录字段，明确哪些是待验证假设。不要编造客户名单或市场数据。"
  },
  "cases": [
    {
      "product": "企业 AI 报表",
      "profile": "制造业管理者/生产负责人，痛点明确但未必知道 AI 能解决",
      "path": "行业人脉、项目对接、行业渠道主动获客",
      "reason": "长决策、强信任、客户集中；传统行业 AI 化程度低"
    },
    {
      "product": "AI 证件照",
      "profile": "求职者、考试报名用户，主动寻找工具",
      "path": "搜索获客，人群定向做准即可",
      "reason": "短决策、目标明确、直接搜索付费"
    },
    {
      "product": "知识动画",
      "profile": "不知道有这类工具的潜在用户",
      "path": "内容获客：先做 demo、发视频推到用户眼前",
      "reason": "用户无认知，需要内容教育"
    },
    {
      "product": "AI 自动剪辑",
      "profile": "每周直播 2-3 次的知识主播，切片成本高",
      "path": "搜索 + 内容",
      "reason": "有明确搜索意图且需要内容建立信任"
    }
  ],
  "contentTypes": [
    {
      "key": "traffic",
      "name": "流量型内容",
      "desc": "泛痛点、泛话题，铺量抢曝光（例：\"知识博主越来越累\"）",
      "stage": "做账号的起步阶段"
    },
    {
      "key": "trust",
      "name": "信任型内容",
      "desc": "展示真实过程，让用户确信你能解决问题（例：真实的直播高光提取过程）",
      "stage": "建立信任、培育线索"
    },
    {
      "key": "convert",
      "name": "转化型内容",
      "desc": "直接让人体验结果（例：上传回放体验自动剪辑），直接指向付费",
      "stage": "达人合作、临门一脚"
    }
  ],
  "lesson2": {
    "source": "第 2 课 · 2026-12-03 · 知乎知学堂第 43-44 节",
    "FOUR_TYPES": [
      {
        "name": "产品用户",
        "q": "谁会用这个产品",
        "note": "范围最宽；使用者与付费者常不同（K12：学生用、家长付）"
      },
      {
        "name": "流量用户",
        "q": "谁容易被你触达",
        "note": "极少上网或极难触达的人不能选作流量用户"
      },
      {
        "name": "付费客户",
        "q": "谁愿意花钱",
        "note": ""
      },
      {
        "name": "高价值客户",
        "q": "谁最值得优先服务",
        "note": "更愿意付费 + 更有付费能力 + 更好交付"
      }
    ],
    "SIX_ELEMENTS": [
      {
        "name": "谁",
        "q": "老板/运营/创业者/产品经理？"
      },
      {
        "name": "场景与时机",
        "q": "什么场景下、何时产生需求（新品测试、直播没人、成本上涨）？"
      },
      {
        "name": "具体痛点",
        "q": "不要空话：说\"主播成本高，无法覆盖更多直播间\"，不说\"我需要 AI 直播\""
      },
      {
        "name": "为什么现在",
        "q": "刚进新市场 / 准备扩大直播 / 竞争加剧？"
      },
      {
        "name": "去哪里找",
        "q": "小红书、知乎、社群、搜索、蓝账号？"
      },
      {
        "name": "用什么内容打动",
        "q": "\"三人团队如何完成东南亚直播测试\"，而不是\"AI 数字技术升级\""
      }
    ],
    "FIVE_STEPS": [
      {
        "n": 1,
        "name": "提出目标人群假设",
        "desc": "从产品出发列出所有可能买的人，建候选池；绝不能定\"所有电商商家\""
      },
      {
        "n": 2,
        "name": "七维模型拆解",
        "desc": "行业/角色/场景/痛点/意图/平台行为/决策阶段，把模糊人群变成具体人群包"
      },
      {
        "n": 3,
        "name": "六维打分定优先级",
        "desc": "\"谁服务谁、先服务谁\"，一票否决优先于综合分"
      },
      {
        "n": 4,
        "name": "市场调研验证",
        "desc": "人群不能靠脑补；公开需求 → 竞品 → 问卷 → 访谈"
      },
      {
        "n": 5,
        "name": "输出可执行人群包",
        "desc": "连接内容/搜索/截流/达人/投放动作：去哪找、搜什么词、看什么内容、什么触发购买"
      }
    ],
    "SEVEN_DIMS": [
      {
        "name": "行业",
        "q": "属于哪个行业/赛道？"
      },
      {
        "name": "角色",
        "q": "使用者、决策者、付费者、最痛的人是同一个人吗？To B 尤其要问清"
      },
      {
        "name": "场景",
        "q": "比\"你是谁\"更重要的是\"你现在遇到什么事\"；身份 + 具体场景最容易打"
      },
      {
        "name": "痛点",
        "q": "具体、可验证的痛，不是\"成本高效率低\"的空话"
      },
      {
        "name": "意图",
        "q": "想达成什么结果（降本、延长直播时间、管理更多直播间）？"
      },
      {
        "name": "平台行为",
        "q": "关注什么内容、泡什么社群、聚在哪里？"
      },
      {
        "name": "决策阶段",
        "q": "知道产品吗？比较方案还是已在测试？担心什么？"
      }
    ],
    "SIX_SCORES": [
      {
        "name": "痛点强度",
        "q": "现在是否急需解决"
      },
      {
        "name": "使用频率",
        "q": "问题是否经常发生"
      },
      {
        "name": "付费能力",
        "q": "有没有预算"
      },
      {
        "name": "触达难度",
        "q": "能否快速到达"
      },
      {
        "name": "替代方案",
        "q": "有没有更好的解决方式（一票否决项）"
      },
      {
        "name": "AI 接受程度",
        "q": "用户是否愿意让 AI 参与或替代当前流程（一票否决项）"
      }
    ],
    "VETO": [
      "AI 接受程度",
      "替代方案"
    ],
    "RESEARCH": [
      {
        "n": 1,
        "name": "公开需求调研",
        "how": "小红书搜索与评论、知乎问答、抖音评论区、行业社区、微信群、竞品讨论区；看抱怨、频繁问题、替代方案、不满点"
      },
      {
        "n": 2,
        "name": "竞品调研",
        "how": "看卖给谁、卖点、素材场景、用户喜欢/吐槽、为何购买/放弃；只看一点就看差评——吐槽才是差异化机会"
      },
      {
        "n": 3,
        "name": "问卷调查",
        "how": "前提：有可触达用户。别问\"会不会买\"；五板块：身份/现状痛点/需求强度/细分购买意愿与价格/联系方式"
      },
      {
        "n": 4,
        "name": "用户访谈",
        "how": "5-10 个接近核心用户深聊；问最近一次遇到问题、当时怎么解决、花多少钱、为何没用替代、看重什么；千万别太早介绍产品"
      }
    ],
    "DEMO_PACKS": [
      {
        "name": "A 产业带跨境老板",
        "identity": "义乌白牌小家电卖家、3-20 人团队负责人",
        "state": "有货有供应链，不知怎么卖海外",
        "focus": "TikTok Shop 增长、选品、爆款案例、降本增效",
        "trigger": "看到同行用 AI 降低直播成本",
        "contents": [
          "东南亚直播间每个月主播成本多少",
          "做 TikTok 店铺最贵的可能不是广告而是人工"
        ]
      },
      {
        "name": "B TikTok 运营负责人",
        "identity": "店铺运营/直播间增长运营",
        "state": "人效拉满、主播不稳定（培养 3-6 个月就跑）",
        "focus": "运营技巧、直播玩法、数据增长工具",
        "trigger": "发现数字人可补充低峰直播",
        "contents": [
          "为什么很多跨境卖家不是没有货，而是没有人播",
          "直播间停播的时间正好浪费你的流量"
        ]
      },
      {
        "name": "C 跨境创业新人",
        "identity": "想做 TikTok 店铺、无团队",
        "state": "想低成本试水",
        "focus": "一个人怎么做跨境电商、AI 创业工具、无货源玩法",
        "trigger": "看到一个人也能搭海外直播间",
        "contents": [
          "中国卖家如何低成本测试东南亚市场",
          "不会泰语也能做东南亚直播吗"
        ]
      }
    ]
  },
  "casesList": [
    {
      "id": "cs-01",
      "client": "某国货护肤品牌",
      "industry": "美妆个护",
      "title": "从 0 到 1 搭起 6 个账号矩阵，单月 GMV 破 1200 万",
      "period": "2026.03 - 2026.08",
      "platforms": [
        "抖音",
        "小红书"
      ],
      "challenge": "品牌有货无号，直播场观长期卡在 300 人以内，投流 ROI 只有 0.8。",
      "actions": [
        "先做人群切片：油皮学生党 / 敏感肌宝妈 / 成分党男性 三条定位线",
        "选题会固定每周二、周五两场，每次产出 30 条候选、筛出 8 条开拍",
        "短视频只负责拉精准人群，直播负责承接，投放分两步走",
        "爆款跑出后 24 小时内做三条同结构复制"
      ],
      "results": [
        {
          "k": "矩阵账号",
          "v": "6 个"
        },
        {
          "k": "月 GMV",
          "v": "1200 万"
        },
        {
          "k": "投流 ROI",
          "v": "3.6"
        },
        {
          "k": "爆款率",
          "v": "11.4%"
        }
      ],
      "quote": "选题会是我们的发动机，不是开会，是每天在筛子弹。"
    },
    {
      "id": "cs-02",
      "client": "区域连锁餐饮",
      "industry": "本地生活",
      "title": "30 家门店同城号矩阵，到店核销率提升到 41%",
      "period": "2026.05 - 2026.09",
      "platforms": [
        "抖音",
        "视频号"
      ],
      "challenge": "团购券卖得多、核销少，门店端抱怨\"来的都是薅羊毛的\"。",
      "actions": [
        "每个门店一个号，总部出选题模板，门店填本地素材",
        "内容只讲\"到店理由\"，不讲折扣",
        "挂载 POI，按 3 公里半径投放",
        "核销数据每周回传选题会，淘汰低核销选题"
      ],
      "results": [
        {
          "k": "门店矩阵",
          "v": "30 个"
        },
        {
          "k": "核销率",
          "v": "41%"
        },
        {
          "k": "客单价",
          "v": "+28%"
        },
        {
          "k": "投放成本",
          "v": "-34%"
        }
      ]
    },
    {
      "id": "cs-03",
      "client": "职业教育机构",
      "industry": "知识付费",
      "title": "单个 IP 账号 90 天涨粉 86 万，私域转化率 9.2%",
      "period": "2026.02 - 2026.05",
      "platforms": [
        "抖音",
        "视频号",
        "B站"
      ],
      "challenge": "讲师专业强但镜头感弱，内容自嗨，完播率不足 12%。",
      "actions": [
        "重塑人设：从\"老师\"改成\"陪你熬过去的人\"",
        "选题全部走\"争议对立 + 情绪共鸣\"双通道",
        "前 3 秒钩子统一模板，48 小时 A/B 测试",
        "评论区承接私域，路径压缩到两步"
      ],
      "results": [
        {
          "k": "涨粉",
          "v": "86 万"
        },
        {
          "k": "完播率",
          "v": "38%"
        },
        {
          "k": "私域转化",
          "v": "9.2%"
        },
        {
          "k": "单条最高播放",
          "v": "2100 万"
        }
      ]
    },
    {
      "id": "cs-04",
      "client": "新锐家居品牌",
      "industry": "家居家装",
      "title": "靠\"反常识\"系列吃下蓝海，自然流量占比 72%",
      "period": "2026.04 - 2026.09",
      "platforms": [
        "抖音",
        "小红书"
      ],
      "challenge": "家居赛道头部拥挤，跟拍同类内容完全跑不动。",
      "actions": [
        "选题会强制要求每条必须有一个\"反常识结论\"",
        "建立 200 条常识清单，逐条打碎重建",
        "固定栏目化，形成可预期的更新节奏",
        "投放只做放大，不救内容"
      ],
      "results": [
        {
          "k": "自然流量占比",
          "v": "72%"
        },
        {
          "k": "系列条数",
          "v": "48 条"
        },
        {
          "k": "最高单条",
          "v": "960 万"
        },
        {
          "k": "客单价",
          "v": "389 元"
        }
      ]
    },
    {
      "id": "cs-05",
      "client": "母婴用品品牌",
      "industry": "母婴亲子",
      "title": "押注\"新手爸爸\"人群，切出一条没人做的赛道",
      "period": "2026.06 - 2026.09",
      "platforms": [
        "抖音",
        "小红书"
      ],
      "challenge": "母婴内容几乎全部面向妈妈，红海且投放成本高。",
      "actions": [
        "选题会做人群空白扫描，定位 35+ 新手爸爸",
        "内容切口改为\"实操动作\"而非\"情绪安慰\"",
        "固定栏目《爸爸的 100 个第一次》",
        "社群承接爸爸人群，做高复购"
      ],
      "results": [
        {
          "k": "人群精准度",
          "v": "+61%"
        },
        {
          "k": "投放成本",
          "v": "-42%"
        },
        {
          "k": "复购率",
          "v": "33%"
        },
        {
          "k": "账号粉丝",
          "v": "52 万"
        }
      ]
    },
    {
      "id": "cs-06",
      "client": "3C 配件品牌",
      "industry": "3C数码",
      "title": "发布会窗口期打法：48 小时内抢完一波搜索红利",
      "period": "2026.07 - 2026.09",
      "platforms": [
        "B站",
        "抖音"
      ],
      "challenge": "发布会后内容同质化严重，晚发 6 小时就没有量。",
      "actions": [
        "建立发布会日历，提前备好 20 条模板稿",
        "现场速记 + 30 分钟成片流程",
        "参数翻译体 + 决策图双版本",
        "搜索关键词同步布局"
      ],
      "results": [
        {
          "k": "首发速度",
          "v": "38 分钟"
        },
        {
          "k": "搜索流量",
          "v": "+180%"
        },
        {
          "k": "单条播放",
          "v": "740 万"
        },
        {
          "k": "ROI",
          "v": "4.1"
        }
      ]
    },
    {
      "id": "cs-07",
      "client": "某职场知识付费品牌",
      "industry": "知识付费",
      "title": "知乎长尾回答矩阵：不砸广告也稳定进线索，并跑通平台分成",
      "period": "2026.04 - 2026.09",
      "platforms": [
        "知乎"
      ],
      "challenge": "短视频投放成本一路走高，线索成本从 42 元涨到 88 元，一停投就没量。",
      "actions": [
        "把 200 个真实用户提问整理成问题库，按搜索量与决策强度排序",
        "选题会增设知乎专场，每周固定产出 12 条长尾回答",
        "跑出数据的回答用知+ 加速，其余交给自然长尾",
        "好物卡与付费专栏并行，分成明细按月核对"
      ],
      "results": [
        {
          "k": "在库长尾回答",
          "v": "186 条"
        },
        {
          "k": "月长尾阅读",
          "v": "240 万"
        },
        {
          "k": "线索成本",
          "v": "-46%"
        },
        {
          "k": "月分成收益",
          "v": "¥8.6 万"
        }
      ],
      "quote": "知乎这条线不是投出来的，是一条回答一条回答攒出来的资产。"
    }
  ],
  "topics": [
    {
      "createdAt": "2026-09-25T01:00:00.000Z",
      "votes": 41,
      "views": 12800,
      "focus": true,
      "status": "approved",
      "id": "tp-trend-01",
      "angle": "trend",
      "platform": "抖音",
      "industry": "大健康",
      "title": "换季咳嗽高发期：一条\"家里常备药清单\"能不能做出百万播放",
      "hook": "别再一咳嗽就去医院排两小时队了，这 5 样东西你家药箱里大概率就有。",
      "outline": [
        "0-3s：门诊排队的实拍画面 + 一句\"你是不是也这样\"",
        "3-15s：逐条讲 5 样常备物，每样配一个使用误区",
        "15-30s：点名 3 个最容易被忽略的用药禁忌",
        "结尾：引导收藏，评论区置顶\"完整清单图\""
      ],
      "tags": [
        "换季",
        "健康科普",
        "清单体"
      ],
      "heat": 92,
      "competition": "high",
      "window": "24 小时",
      "windowHours": 24,
      "scores": {
        "spread": 92,
        "emotion": 74,
        "timing": 95,
        "diff": 58,
        "money": 66
      },
      "owner": "王策",
      "deadline": "2026-09-27T01:00:00.000Z",
      "note": "热榜已连涨 3 天，必须在今天 18:00 前出片。",
      "score": 80.4
    },
    {
      "createdAt": "2026-09-24T01:00:00.000Z",
      "votes": 33,
      "views": 9600,
      "focus": true,
      "status": "approved",
      "id": "tp-trend-02",
      "angle": "trend",
      "platform": "小红书",
      "industry": "服饰穿搭",
      "title": "早秋穿搭：把\"降温第一波\"做成系列，连更 7 天吃满搜索量",
      "hook": "气温一降，所有人的衣柜都慌了。这 7 套，闭眼抄。",
      "outline": [
        "封面：温度带 + 单品平铺图",
        "正文：7 套按温度从 25℃ 排到 12℃",
        "每套标注单品价位带与替代款",
        "评论区做\"你所在城市多少度\"互动"
      ],
      "tags": [
        "早秋",
        "通勤穿搭",
        "系列选题"
      ],
      "heat": 86,
      "competition": "high",
      "window": "7 天",
      "windowHours": 168,
      "scores": {
        "spread": 84,
        "emotion": 62,
        "timing": 88,
        "diff": 60,
        "money": 82
      },
      "owner": "林一",
      "deadline": "2026-09-28T01:00:00.000Z",
      "score": 75.5
    },
    {
      "createdAt": "2026-09-23T01:00:00.000Z",
      "votes": 18,
      "views": 4200,
      "focus": false,
      "status": "pending",
      "id": "tp-trend-03",
      "angle": "trend",
      "platform": "视频号",
      "industry": "本地生活",
      "title": "周末市集打卡：蹭本地文旅热度做同城流量",
      "hook": "本地人都不一定知道的 3 个周末市集，第 2 个我每周都去。",
      "outline": [
        "用定位贴纸挂同城流量池",
        "每个市集讲清：时间、停车、必吃摊位",
        "穿插一句方言提升亲切感",
        "结尾引导团购券"
      ],
      "tags": [
        "同城",
        "周末去哪",
        "本地探店"
      ],
      "heat": 78,
      "competition": "mid",
      "window": "72 小时",
      "windowHours": 72,
      "scores": {
        "spread": 76,
        "emotion": 68,
        "timing": 82,
        "diff": 70,
        "money": 78
      },
      "owner": "周叙",
      "deadline": "2026-09-27T01:00:00.000Z",
      "score": 74.5
    },
    {
      "createdAt": "2026-09-22T01:00:00.000Z",
      "votes": 27,
      "views": 7100,
      "focus": true,
      "status": "production",
      "id": "tp-trend-04",
      "angle": "trend",
      "platform": "B站",
      "industry": "3C数码",
      "title": "新机发布 48 小时内的\"参数翻译\"窗口期",
      "hook": "发布会所说的技术名词，翻译成人话只有三句。",
      "outline": [
        "发布会金句逐条拆解",
        "做一张\"值不值得换机\"决策图",
        "老机型用户分三档给建议",
        "置顶评论挂对比表"
      ],
      "tags": [
        "发布会",
        "数码评测",
        "翻译体"
      ],
      "heat": 88,
      "competition": "high",
      "window": "48 小时",
      "windowHours": 48,
      "scores": {
        "spread": 86,
        "emotion": 55,
        "timing": 92,
        "diff": 72,
        "money": 60
      },
      "owner": "陈默",
      "deadline": "2026-09-26T01:00:00.000Z",
      "score": 74.8
    },
    {
      "createdAt": "2026-09-21T01:00:00.000Z",
      "votes": 22,
      "views": 5300,
      "focus": false,
      "status": "approved",
      "id": "tp-trend-05",
      "angle": "trend",
      "platform": "抖音",
      "industry": "食品饮料",
      "title": "节气营销：把\"秋分\"做成固定栏目，一年白捡 24 次热点",
      "hook": "秋分这天，为什么老一辈一定要喝这碗汤？",
      "outline": [
        "建立节气日历模板，提前 7 天备稿",
        "节气习俗 + 时令食材 + 家常做法三段式",
        "固定开场白形成栏目记忆点",
        "挂时令食材团购链接"
      ],
      "tags": [
        "节气",
        "美食教程",
        "栏目化"
      ],
      "heat": 72,
      "competition": "low",
      "window": "24 小时",
      "windowHours": 24,
      "scores": {
        "spread": 70,
        "emotion": 66,
        "timing": 78,
        "diff": 80,
        "money": 74
      },
      "owner": "苏禾",
      "deadline": "2026-09-26T01:00:00.000Z",
      "score": 72.5
    },
    {
      "createdAt": "2026-09-25T01:00:00.000Z",
      "votes": 58,
      "views": 18400,
      "focus": true,
      "status": "approved",
      "id": "tp-emotion-01",
      "angle": "emotion",
      "platform": "抖音",
      "industry": "知识付费",
      "title": "\"下班后的两小时，决定了你是谁\"——职场人的夜间自我救赎",
      "hook": "你每天下班后刷手机的两小时，正在悄悄改写你三年后的样子。",
      "outline": [
        "0-3s：地铁末班车的空镜 + 旁白",
        "中段：讲三个普通人的下班后两小时",
        "反转：不是鸡血，是\"允许自己慢\"",
        "结尾：一句留白式金句引导转发"
      ],
      "tags": [
        "职场",
        "成长焦虑",
        "金句型"
      ],
      "heat": 90,
      "competition": "high",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 88,
        "emotion": 96,
        "timing": 60,
        "diff": 52,
        "money": 70
      },
      "owner": "王策",
      "deadline": "2026-09-29T01:00:00.000Z",
      "note": "本季度情绪类最高分，建议同时出图文版。",
      "score": 77.2
    },
    {
      "createdAt": "2026-09-24T01:00:00.000Z",
      "votes": 47,
      "views": 14200,
      "focus": true,
      "status": "approved",
      "id": "tp-emotion-02",
      "angle": "emotion",
      "platform": "小红书",
      "industry": "母婴亲子",
      "title": "\"我不是完美妈妈，但我足够好\"——反焦虑育儿内容",
      "hook": "今天我又对孩子发脾气了。但我决定不再为此道歉。",
      "outline": [
        "封面：手写体大字 + 真实凌乱的客厅",
        "正文：承认情绪失控的三分钟",
        "转折：孩子要的不是完美，是稳定的爱",
        "结尾：邀请评论区说出自己的\"不完美\""
      ],
      "tags": [
        "育儿",
        "反焦虑",
        "真实感"
      ],
      "heat": 84,
      "competition": "mid",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 80,
        "emotion": 94,
        "timing": 55,
        "diff": 74,
        "money": 62
      },
      "owner": "林一",
      "deadline": "2026-09-28T01:00:00.000Z",
      "score": 75.8
    },
    {
      "createdAt": "2026-09-23T01:00:00.000Z",
      "votes": 36,
      "views": 9800,
      "focus": false,
      "status": "pending",
      "id": "tp-emotion-03",
      "angle": "emotion",
      "platform": "视频号",
      "industry": "家居家装",
      "title": "独居第三年：我把 40 平出租屋住成了家",
      "hook": "房子是租的，但晚上七点那一盏灯是自己的。",
      "outline": [
        "改造前后同机位对比",
        "每一处改动都讲\"为什么\"而不是\"多少钱\"",
        "加入一段深夜独处空镜",
        "结尾：一句\"你也值得\""
      ],
      "tags": [
        "独居",
        "出租屋改造",
        "治愈"
      ],
      "heat": 82,
      "competition": "mid",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 78,
        "emotion": 90,
        "timing": 50,
        "diff": 72,
        "money": 68
      },
      "owner": "周叙",
      "deadline": "2026-09-30T01:00:00.000Z",
      "score": 73.5
    },
    {
      "createdAt": "2026-09-22T01:00:00.000Z",
      "votes": 44,
      "views": 12100,
      "focus": false,
      "status": "approved",
      "id": "tp-emotion-04",
      "angle": "emotion",
      "platform": "抖音",
      "industry": "大健康",
      "title": "\"第一次带爸爸去体检\"——中年人的家庭责任感",
      "hook": "他一辈子没做过体检，却总说\"我身体好得很\"。",
      "outline": [
        "跟拍式记录，减少摆拍",
        "医生一句专业提醒做信息增量",
        "结尾：给出\"父母体检清单\"可保存图",
        "引导收藏与转发给家人"
      ],
      "tags": [
        "亲情",
        "体检",
        "跟拍"
      ],
      "heat": 86,
      "competition": "mid",
      "window": "7 天",
      "windowHours": 168,
      "scores": {
        "spread": 82,
        "emotion": 92,
        "timing": 62,
        "diff": 68,
        "money": 64
      },
      "owner": "苏禾",
      "deadline": "2026-09-28T01:00:00.000Z",
      "score": 76.6
    },
    {
      "createdAt": "2026-09-21T01:00:00.000Z",
      "votes": 29,
      "views": 7600,
      "focus": false,
      "status": "pending",
      "id": "tp-emotion-05",
      "angle": "emotion",
      "platform": "快手",
      "industry": "食品饮料",
      "title": "凌晨四点的早餐摊：这座城市醒得最早的人",
      "hook": "凌晨四点，他们已经把热豆浆摆上了桌子。",
      "outline": [
        "纪实跟拍，全程无旁白前半段",
        "中段插入摊主一句原话",
        "结尾：把镜头留给排队的人",
        "不做煽情音乐，只留环境音"
      ],
      "tags": [
        "纪实",
        "烟火气",
        "正能量"
      ],
      "heat": 76,
      "competition": "low",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 72,
        "emotion": 88,
        "timing": 48,
        "diff": 82,
        "money": 46
      },
      "owner": "陈默",
      "deadline": "2026-10-01T01:00:00.000Z",
      "score": 70.1
    },
    {
      "createdAt": "2026-09-25T01:00:00.000Z",
      "votes": 81,
      "views": 21600,
      "focus": true,
      "status": "approved",
      "id": "tp-conflict-01",
      "angle": "conflict",
      "platform": "抖音",
      "industry": "知识付费",
      "title": "\"月薪五千该不该报两万的课\"——把评论区变成辩论场",
      "hook": "月薪五千报两万的课，是投资自己还是被割韭菜？",
      "outline": [
        "开场直接抛出对立结论",
        "分别陈述 A/B 两方最有力的论据",
        "不急着给答案，先问\"你觉得呢\"",
        "置顶评论给出可执行的折中方案"
      ],
      "tags": [
        "辩论体",
        "职业教育",
        "评论区运营"
      ],
      "heat": 94,
      "competition": "high",
      "window": "7 天",
      "windowHours": 168,
      "scores": {
        "spread": 95,
        "emotion": 84,
        "timing": 66,
        "diff": 70,
        "money": 88
      },
      "owner": "王策",
      "deadline": "2026-09-27T01:00:00.000Z",
      "note": "评论率模型预估 8.2%，是本轮重点押注选题。",
      "score": 82
    },
    {
      "createdAt": "2026-09-24T01:00:00.000Z",
      "votes": 39,
      "views": 11300,
      "focus": false,
      "status": "approved",
      "id": "tp-conflict-02",
      "angle": "conflict",
      "platform": "小红书",
      "industry": "美妆个护",
      "title": "\"贵妇面霜和平价面霜，差距到底在哪\"",
      "hook": "我把三千块和三百块的面霜，同时涂了 30 天。",
      "outline": [
        "左右脸对照实验，可视化过程",
        "讲清成分表上的真实差异",
        "结论明确站一边，制造讨论",
        "给出\"什么人该买贵的\"分人群建议"
      ],
      "tags": [
        "对比测评",
        "成分党",
        "消费决策"
      ],
      "heat": 88,
      "competition": "high",
      "window": "7 天",
      "windowHours": 168,
      "scores": {
        "spread": 86,
        "emotion": 72,
        "timing": 60,
        "diff": 76,
        "money": 90
      },
      "owner": "林一",
      "deadline": "2026-09-28T01:00:00.000Z",
      "score": 76.2
    },
    {
      "createdAt": "2026-09-23T01:00:00.000Z",
      "votes": 31,
      "views": 8900,
      "focus": false,
      "status": "pending",
      "id": "tp-conflict-03",
      "angle": "conflict",
      "platform": "B站",
      "industry": "3C数码",
      "title": "\"国产旗舰 vs 海外旗舰\"：不做和稀泥的横评",
      "hook": "这次我不打算两头都夸。",
      "outline": [
        "明确给出排行榜而不是并列",
        "每个结论配实测数据",
        "主动承认自己机型的短板",
        "结尾邀请反驳，承诺做续集"
      ],
      "tags": [
        "横评",
        "数码",
        "观点鲜明"
      ],
      "heat": 82,
      "competition": "mid",
      "window": "72 小时",
      "windowHours": 72,
      "scores": {
        "spread": 84,
        "emotion": 66,
        "timing": 74,
        "diff": 78,
        "money": 58
      },
      "owner": "陈默",
      "deadline": "2026-09-29T01:00:00.000Z",
      "score": 74
    },
    {
      "createdAt": "2026-09-22T01:00:00.000Z",
      "votes": 34,
      "views": 10200,
      "focus": false,
      "status": "pending",
      "id": "tp-conflict-04",
      "angle": "conflict",
      "platform": "视频号",
      "industry": "母婴亲子",
      "title": "\"该不该让老人带娃\"：把家庭矛盾做成安全话题",
      "hook": "让父母带娃，是省钱还是埋雷？",
      "outline": [
        "开场用真实家庭场景而非说教",
        "两代人的出发点各讲一遍",
        "给出\"分工清单\"这种可执行解法",
        "避免站队攻击，只谈方法"
      ],
      "tags": [
        "家庭关系",
        "带娃",
        "代际"
      ],
      "heat": 80,
      "competition": "mid",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 82,
        "emotion": 86,
        "timing": 52,
        "diff": 66,
        "money": 54
      },
      "owner": "苏禾",
      "deadline": "2026-09-30T01:00:00.000Z",
      "score": 71.8
    },
    {
      "createdAt": "2026-09-21T01:00:00.000Z",
      "votes": 51,
      "views": 15800,
      "focus": true,
      "status": "approved",
      "id": "tp-contrast-01",
      "angle": "contrast",
      "platform": "抖音",
      "industry": "家居家装",
      "title": "\"越勤快越乱\"：三个你以为在做家务其实在制造家务的习惯",
      "hook": "你每天收拾的这三件事，其实在让家里变得更乱。",
      "outline": [
        "开场直接否定观众常识",
        "每条给出\"为什么错 + 该怎么做\"",
        "用前后对比画面强化反转",
        "结尾抛出第四条留钩子"
      ],
      "tags": [
        "反常识",
        "家务",
        "生活技巧"
      ],
      "heat": 87,
      "competition": "low",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 84,
        "emotion": 64,
        "timing": 50,
        "diff": 92,
        "money": 62
      },
      "owner": "周叙",
      "deadline": "2026-09-28T01:00:00.000Z",
      "note": "差异化得分全场最高，蓝海赛道，建议系列化。",
      "score": 71.2
    },
    {
      "createdAt": "2026-09-25T01:00:00.000Z",
      "votes": 45,
      "views": 13400,
      "focus": false,
      "status": "approved",
      "id": "tp-contrast-02",
      "angle": "contrast",
      "platform": "小红书",
      "industry": "大健康",
      "title": "\"每天八杯水\"是错的？把常识打碎再重建",
      "hook": "被说了二十年的\"每天八杯水\",可能一直都错了。",
      "outline": [
        "先抛出大众认知",
        "引用研究结论与适用人群",
        "给出可执行的替代判断标准",
        "强调\"个体差异\"避免绝对化"
      ],
      "tags": [
        "科普",
        "反常识",
        "健康"
      ],
      "heat": 89,
      "competition": "high",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 88,
        "emotion": 60,
        "timing": 52,
        "diff": 86,
        "money": 56
      },
      "owner": "苏禾",
      "deadline": "2026-09-29T01:00:00.000Z",
      "score": 70.3
    },
    {
      "createdAt": "2026-09-24T01:00:00.000Z",
      "votes": 37,
      "views": 10500,
      "focus": false,
      "status": "pending",
      "id": "tp-contrast-03",
      "angle": "contrast",
      "platform": "抖音",
      "industry": "食品饮料",
      "title": "\"贵的食材不一定好吃\"：用盲测打脸价格偏见",
      "hook": "我把 9 块和 90 块的牛排煎给同一个人吃。",
      "outline": [
        "蒙眼盲测全程记录",
        "揭晓时制造表情反差",
        "讲清\"什么时候贵才有意义\"",
        "结尾引导\"你猜对了吗\""
      ],
      "tags": [
        "盲测",
        "反差",
        "美食"
      ],
      "heat": 84,
      "competition": "mid",
      "window": "7 天",
      "windowHours": 168,
      "scores": {
        "spread": 82,
        "emotion": 62,
        "timing": 58,
        "diff": 88,
        "money": 72
      },
      "owner": "陈默",
      "deadline": "2026-09-29T01:00:00.000Z",
      "score": 72.1
    },
    {
      "createdAt": "2026-09-23T01:00:00.000Z",
      "votes": 28,
      "views": 6900,
      "focus": false,
      "status": "pending",
      "id": "tp-contrast-04",
      "angle": "contrast",
      "platform": "B站",
      "industry": "知识付费",
      "title": "\"努力没用\"这句话，到底错在哪",
      "hook": "如果努力真的有用，为什么你还是停在原地？",
      "outline": [
        "拆解\"努力\"这个词的三层含义",
        "引入一个反直觉的模型",
        "用具体案例做推演",
        "结尾给出一周可执行的改动"
      ],
      "tags": [
        "认知",
        "思维模型",
        "长内容"
      ],
      "heat": 78,
      "competition": "mid",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 74,
        "emotion": 70,
        "timing": 46,
        "diff": 90,
        "money": 68
      },
      "owner": "王策",
      "deadline": "2026-10-01T01:00:00.000Z",
      "score": 69.2
    },
    {
      "createdAt": "2026-09-22T01:00:00.000Z",
      "votes": 26,
      "views": 7200,
      "focus": false,
      "status": "pending",
      "id": "tp-contrast-05",
      "angle": "contrast",
      "platform": "快手",
      "industry": "服饰穿搭",
      "title": "\"显瘦\"是个伪命题：换一个词，转化率翻倍",
      "hook": "别再说显瘦了，你要说的是\"比例\"。",
      "outline": [
        "开场否定行业通用话术",
        "用同一套衣服演示两种讲解",
        "给出 5 个替换词",
        "结尾挂搭配清单"
      ],
      "tags": [
        "话术",
        "穿搭",
        "转化"
      ],
      "heat": 75,
      "competition": "low",
      "window": "7 天",
      "windowHours": 168,
      "scores": {
        "spread": 72,
        "emotion": 58,
        "timing": 60,
        "diff": 88,
        "money": 84
      },
      "owner": "林一",
      "deadline": "2026-09-30T01:00:00.000Z",
      "score": 69.7
    },
    {
      "createdAt": "2026-09-21T01:00:00.000Z",
      "votes": 42,
      "views": 11600,
      "focus": true,
      "status": "approved",
      "id": "tp-audience-01",
      "angle": "audience",
      "platform": "抖音",
      "industry": "母婴亲子",
      "title": "锁定\"35+ 新手爸爸\"：一个没人认真做的人群",
      "hook": "第一次当爸爸的男人，其实比谁都慌。",
      "outline": [
        "人群画像：35+、初为人父、信息获取渠道少",
        "内容切口：实操动作而非情绪安慰",
        "固定栏目\"爸爸的 100 个第一次\"",
        "结尾引导加入社群"
      ],
      "tags": [
        "新手爸爸",
        "垂直人群",
        "栏目化"
      ],
      "heat": 70,
      "competition": "low",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 68,
        "emotion": 78,
        "timing": 48,
        "diff": 94,
        "money": 76
      },
      "owner": "苏禾",
      "deadline": "2026-10-02T01:00:00.000Z",
      "note": "蓝海人群，账号定位可直接押在这个切口上。",
      "score": 71.2
    },
    {
      "createdAt": "2026-09-25T01:00:00.000Z",
      "votes": 33,
      "views": 8900,
      "focus": false,
      "status": "pending",
      "id": "tp-audience-02",
      "angle": "audience",
      "platform": "小红书",
      "industry": "知识付费",
      "title": "\"在职考公人\"的深夜笔记：把备考做成陪伴型内容",
      "hook": "白天上班，晚上复习到十二点，这是第 137 天。",
      "outline": [
        "固定 POV 视角：书桌 + 台灯",
        "每天一个知识点 + 一句状态",
        "周末做复盘长文",
        "评论区做打卡机制"
      ],
      "tags": [
        "考公",
        "陪伴感",
        "打卡"
      ],
      "heat": 76,
      "competition": "mid",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 74,
        "emotion": 84,
        "timing": 52,
        "diff": 80,
        "money": 72
      },
      "owner": "王策",
      "deadline": "2026-10-01T01:00:00.000Z",
      "score": 72.8
    },
    {
      "createdAt": "2026-09-24T01:00:00.000Z",
      "votes": 30,
      "views": 8100,
      "focus": false,
      "status": "pending",
      "id": "tp-audience-03",
      "angle": "audience",
      "platform": "视频号",
      "industry": "大健康",
      "title": "\"银发族\"内容：把字号、语速、节奏全部重做一遍",
      "hook": "这条视频，我特意把字放大了三倍。",
      "outline": [
        "大字幕、慢语速、重复关键信息",
        "每集只讲一件事",
        "结尾口播提醒\"可以转给爸妈\"",
        "转发率是关键指标"
      ],
      "tags": [
        "银发",
        "适老化",
        "转发率"
      ],
      "heat": 72,
      "competition": "low",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 76,
        "emotion": 80,
        "timing": 46,
        "diff": 86,
        "money": 58
      },
      "owner": "周叙",
      "deadline": "2026-10-03T01:00:00.000Z",
      "score": 70.7
    },
    {
      "createdAt": "2026-09-23T01:00:00.000Z",
      "votes": 35,
      "views": 10700,
      "focus": false,
      "status": "approved",
      "id": "tp-audience-04",
      "angle": "audience",
      "platform": "抖音",
      "industry": "美妆个护",
      "title": "\"油皮学生党\"：预算一百块的全套方案",
      "hook": "一百块，油皮学生党能配齐一整套。",
      "outline": [
        "人群 + 预算双重限定，精准且好搜索",
        "逐个单品给价格与替代",
        "强调\"平价不等于将就\"",
        "挂低价组合链接"
      ],
      "tags": [
        "学生党",
        "油皮",
        "平价"
      ],
      "heat": 80,
      "competition": "high",
      "window": "7 天",
      "windowHours": 168,
      "scores": {
        "spread": 78,
        "emotion": 66,
        "timing": 62,
        "diff": 74,
        "money": 92
      },
      "owner": "林一",
      "deadline": "2026-09-28T01:00:00.000Z",
      "score": 72.6
    },
    {
      "createdAt": "2026-09-22T01:00:00.000Z",
      "votes": 24,
      "views": 6400,
      "focus": false,
      "status": "pending",
      "id": "tp-audience-05",
      "angle": "audience",
      "platform": "快手",
      "industry": "本地生活",
      "title": "\"小镇青年周末清单\"：下沉市场的消费升级",
      "hook": "县城的周末，早就不是你以为的样子了。",
      "outline": [
        "实地探店，突出真实价格",
        "对比\"以前 vs 现在\"",
        "用本地口音拉近距离",
        "挂载团购链接"
      ],
      "tags": [
        "下沉市场",
        "探店",
        "本地"
      ],
      "heat": 74,
      "competition": "low",
      "window": "7 天",
      "windowHours": 168,
      "scores": {
        "spread": 72,
        "emotion": 70,
        "timing": 58,
        "diff": 84,
        "money": 80
      },
      "owner": "陈默",
      "deadline": "2026-10-02T01:00:00.000Z",
      "score": 71.3
    },
    {
      "createdAt": "2026-09-21T01:00:00.000Z",
      "votes": 32,
      "views": 9200,
      "focus": false,
      "status": "approved",
      "id": "tp-scenario-01",
      "angle": "scenario",
      "platform": "抖音",
      "industry": "家居家装",
      "title": "\"通勤 15 分钟\"：把碎片时间做成固定栏目",
      "hook": "每天通勤的这 15 分钟，能干完这 4 件小事。",
      "outline": [
        "锁定场景：地铁 / 公交 / 自驾",
        "每期给 3-4 个可立刻执行的动作",
        "画面用第一视角",
        "结尾：\"明天通勤试试第 2 个\""
      ],
      "tags": [
        "通勤",
        "碎片时间",
        "栏目化"
      ],
      "heat": 78,
      "competition": "mid",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 76,
        "emotion": 68,
        "timing": 50,
        "diff": 82,
        "money": 66
      },
      "owner": "周叙",
      "deadline": "2026-09-30T01:00:00.000Z",
      "score": 68.7
    },
    {
      "createdAt": "2026-09-25T01:00:00.000Z",
      "votes": 38,
      "views": 11800,
      "focus": false,
      "status": "approved",
      "id": "tp-scenario-02",
      "angle": "scenario",
      "platform": "小红书",
      "industry": "食品饮料",
      "title": "\"十分钟晚餐\"：工作日厨房的极限挑战",
      "hook": "下班到家七点半，这顿饭我只用了十分钟。",
      "outline": [
        "固定计时器元素制造紧张感",
        "食材全部是常备款",
        "每一步都给时间节点",
        "评论区征集\"下一期想看几分钟\""
      ],
      "tags": [
        "快手菜",
        "晚餐",
        "效率"
      ],
      "heat": 85,
      "competition": "mid",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 80,
        "emotion": 62,
        "timing": 52,
        "diff": 78,
        "money": 82
      },
      "owner": "苏禾",
      "deadline": "2026-09-29T01:00:00.000Z",
      "score": 69.8
    },
    {
      "createdAt": "2026-09-24T01:00:00.000Z",
      "votes": 40,
      "views": 12400,
      "focus": false,
      "status": "pending",
      "id": "tp-scenario-03",
      "angle": "scenario",
      "platform": "视频号",
      "industry": "大健康",
      "title": "\"睡前五分钟\"：助眠内容的固定入口",
      "hook": "躺下以后脑子停不下来？这五分钟交给我。",
      "outline": [
        "固定柔和灯光与背景音",
        "呼吸引导 + 轻科普",
        "结尾不做任何引导，让人直接睡",
        "完播率是核心指标"
      ],
      "tags": [
        "助眠",
        "睡前",
        "固定时段"
      ],
      "heat": 82,
      "competition": "low",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 74,
        "emotion": 82,
        "timing": 48,
        "diff": 84,
        "money": 60
      },
      "owner": "周叙",
      "deadline": "2026-10-01T01:00:00.000Z",
      "score": 70.9
    },
    {
      "createdAt": "2026-09-23T01:00:00.000Z",
      "votes": 27,
      "views": 7300,
      "focus": false,
      "status": "pending",
      "id": "tp-scenario-04",
      "angle": "scenario",
      "platform": "抖音",
      "industry": "3C数码",
      "title": "\"发工资那天\"：把消费决策绑到具体日期",
      "hook": "工资到账的这一天，最该买的不是手机。",
      "outline": [
        "绑定每月固定日期做内容排期",
        "给出\"该花 vs 不该花\"清单",
        "用真实账单做背书",
        "结尾引导储蓄目标"
      ],
      "tags": [
        "发薪日",
        "消费决策",
        "排期"
      ],
      "heat": 76,
      "competition": "low",
      "window": "30 天",
      "windowHours": 720,
      "scores": {
        "spread": 72,
        "emotion": 72,
        "timing": 64,
        "diff": 86,
        "money": 88
      },
      "owner": "陈默",
      "deadline": "2026-10-04T01:00:00.000Z",
      "score": 74.1
    },
    {
      "createdAt": "2026-09-22T01:00:00.000Z",
      "votes": 49,
      "views": 13700,
      "focus": true,
      "status": "approved",
      "id": "tp-conversion-01",
      "angle": "conversion",
      "platform": "抖音",
      "industry": "美妆个护",
      "title": "从货品倒推选题：一支洗面奶的 12 个内容角度",
      "hook": "同一支洗面奶，我拍了 12 条，没有一条重复。",
      "outline": [
        "按痛点 / 成分 / 场景 / 人群四个方向拆",
        "每条对应一个明确的转化目标",
        "前 5 条负责拉新，后 7 条负责复购",
        "数据回流反哺下一轮选题"
      ],
      "tags": [
        "货品拆解",
        "矩阵选题",
        "ROI"
      ],
      "heat": 84,
      "competition": "mid",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 76,
        "emotion": 58,
        "timing": 50,
        "diff": 84,
        "money": 96
      },
      "owner": "林一",
      "deadline": "2026-09-28T01:00:00.000Z",
      "note": "客户主推单品，选题会定为本月 1 号项目。",
      "score": 69.5
    },
    {
      "createdAt": "2026-09-21T01:00:00.000Z",
      "votes": 36,
      "views": 10300,
      "focus": false,
      "status": "approved",
      "id": "tp-conversion-02",
      "angle": "conversion",
      "platform": "小红书",
      "industry": "本地生活",
      "title": "门店引流：把\"到店理由\"做成内容而不是广告",
      "hook": "我不卖券，我只告诉你这家店为什么值得跑一趟。",
      "outline": [
        "前 80% 内容纯价值，无推销",
        "后 20% 自然带出门店信息",
        "挂载 POI 与团购",
        "追踪到店核销率而非曝光"
      ],
      "tags": [
        "到店",
        "POI",
        "核销"
      ],
      "heat": 80,
      "competition": "mid",
      "window": "7 天",
      "windowHours": 168,
      "scores": {
        "spread": 74,
        "emotion": 60,
        "timing": 62,
        "diff": 78,
        "money": 94
      },
      "owner": "周叙",
      "deadline": "2026-09-29T01:00:00.000Z",
      "score": 70.7
    },
    {
      "createdAt": "2026-09-25T01:00:00.000Z",
      "votes": 31,
      "views": 8700,
      "focus": false,
      "status": "pending",
      "id": "tp-conversion-03",
      "angle": "conversion",
      "platform": "视频号",
      "industry": "知识付费",
      "title": "私域承接：一条视频如何把人稳稳接进社群",
      "hook": "视频里我留了一个钩子，进群的人第三天还在。",
      "outline": [
        "钩子设计：资料包 / 测评表 / 直播预告",
        "承接路径不超过三步",
        "社群首日内容提前备好",
        "以 7 日留存而非进群数考核"
      ],
      "tags": [
        "私域",
        "社群",
        "留存"
      ],
      "heat": 78,
      "competition": "low",
      "window": "常青",
      "windowHours": 720,
      "scores": {
        "spread": 70,
        "emotion": 62,
        "timing": 52,
        "diff": 82,
        "money": 92
      },
      "owner": "王策",
      "deadline": "2026-09-30T01:00:00.000Z",
      "score": 68.4
    },
    {
      "createdAt": "2026-09-24T01:00:00.000Z",
      "votes": 43,
      "views": 12900,
      "focus": true,
      "status": "approved",
      "id": "tp-conversion-04",
      "angle": "conversion",
      "platform": "抖音",
      "industry": "食品饮料",
      "title": "直播间选题：把短视频当成直播间的前菜",
      "hook": "这场直播，我先在小视频里把话讲一半。",
      "outline": [
        "短视频只讲结论的一半",
        "评论区引导预约直播",
        "直播中复用短视频素材",
        "复盘 GPM 与短视频引流占比"
      ],
      "tags": [
        "直播",
        "引流",
        "GPM"
      ],
      "heat": 86,
      "competition": "high",
      "window": "72 小时",
      "windowHours": 72,
      "scores": {
        "spread": 82,
        "emotion": 64,
        "timing": 76,
        "diff": 74,
        "money": 95
      },
      "owner": "苏禾",
      "deadline": "2026-09-27T01:00:00.000Z",
      "score": 76.4
    },
    {
      "createdAt": "2026-09-23T01:00:00.000Z",
      "votes": 25,
      "views": 6800,
      "focus": false,
      "status": "pending",
      "id": "tp-conversion-05",
      "angle": "conversion",
      "platform": "快手",
      "industry": "家居家装",
      "title": "低价引流款的内容打法：让\"便宜\"听起来是聪明",
      "hook": "不是因为它便宜，是因为你会买。",
      "outline": [
        "把价格锚点放在前面",
        "讲清\"为什么能做到这个价\"",
        "用对比而非自夸",
        "以客单价而非 GMV 考核"
      ],
      "tags": [
        "引流款",
        "价格锚点",
        "转化"
      ],
      "heat": 74,
      "competition": "mid",
      "window": "7 天",
      "windowHours": 168,
      "scores": {
        "spread": 70,
        "emotion": 56,
        "timing": 58,
        "diff": 80,
        "money": 90
      },
      "owner": "陈默",
      "deadline": "2026-10-01T01:00:00.000Z",
      "score": 67.6
    },
    {
      "createdAt": "2026-09-22T01:00:00.000Z",
      "votes": 26,
      "views": 8900,
      "focus": false,
      "status": "approved",
      "id": "tp-zhihu-01",
      "angle": "contrast",
      "platform": "知乎",
      "industry": "3C数码",
      "title": "五千块的笔记本真的够用吗：把参数党最不愿承认的三件事写成回答",
      "hook": "先说结论：大多数人买的不是性能，是安全感。",
      "outline": [
        "开头结论前置，直接给\"够用/不够用\"的判断线",
        "用三组真实使用场景推翻\"参数越高越好\"",
        "按预算分三档给机型建议，各档只推一款",
        "结尾引导收藏，并挂好物卡做 CPS"
      ],
      "tags": [
        "笔记本选购",
        "反常识",
        "决策型"
      ],
      "heat": 74,
      "competition": "mid",
      "window": "30 天",
      "windowHours": 720,
      "scores": {
        "spread": 66,
        "emotion": 58,
        "timing": 62,
        "diff": 88,
        "money": 84
      },
      "owner": "陈默",
      "deadline": "2026-10-03T01:00:00.000Z",
      "note": "知乎长尾选题：搜索量稳定，回答可挂好物卡走 CPS 分成。",
      "score": 68.3
    },
    {
      "createdAt": "2026-09-21T01:00:00.000Z",
      "votes": 21,
      "views": 7300,
      "focus": false,
      "status": "pending",
      "id": "tp-zhihu-02",
      "angle": "audience",
      "platform": "知乎",
      "industry": "知识付费",
      "title": "工作三年要不要考研：按人群给判断线，而不是给鸡汤",
      "hook": "这题没有标准答案，但有四条清晰的判断线。",
      "outline": [
        "开头点名四类人，让读者先对号入座",
        "每条判断线给一个可自行验证的算式",
        "讲清\"读了也白读\"的两种典型情况",
        "结尾引导评论区补充自己的情况"
      ],
      "tags": [
        "考研",
        "职场选择",
        "人群细分"
      ],
      "heat": 70,
      "competition": "low",
      "window": "90 天",
      "windowHours": 2160,
      "scores": {
        "spread": 62,
        "emotion": 74,
        "timing": 55,
        "diff": 86,
        "money": 72
      },
      "owner": "林一",
      "deadline": "2026-10-06T01:00:00.000Z",
      "score": 68.2
    },
    {
      "createdAt": "2026-09-25T01:00:00.000Z",
      "votes": 34,
      "views": 11600,
      "focus": true,
      "status": "approved",
      "id": "tp-zhihu-03",
      "angle": "conversion",
      "platform": "知乎",
      "industry": "家居家装",
      "title": "两千块把出租屋改造到位：带货型长回答怎么写",
      "hook": "按这个清单买，花不到两千，退租还能带走一半。",
      "outline": [
        "开头先给总价与改造前后对比图",
        "按空间分区列清单，每项标注价位与替代款",
        "单独讲\"哪些钱不能省\"建立信任",
        "每项挂商品卡，说明为什么选它"
      ],
      "tags": [
        "出租屋改造",
        "好物清单",
        "CPS 分成"
      ],
      "heat": 78,
      "competition": "mid",
      "window": "60 天",
      "windowHours": 1440,
      "scores": {
        "spread": 72,
        "emotion": 60,
        "timing": 58,
        "diff": 80,
        "money": 95
      },
      "owner": "苏禾",
      "deadline": "2026-09-29T01:00:00.000Z",
      "note": "带货型长尾回答，CPS 分成 + 创作分润双收益，本周优先出。",
      "score": 69.7
    },
    {
      "createdAt": "2026-09-24T01:00:00.000Z",
      "votes": 19,
      "views": 6100,
      "focus": false,
      "status": "pending",
      "id": "tp-zhihu-04",
      "angle": "scenario",
      "platform": "知乎",
      "industry": "大健康",
      "title": "体检报告上的箭头怎么看：收藏率最高的一类回答",
      "hook": "这 6 个指标异常，其实大多数不用慌。",
      "outline": [
        "开头点明适用人群与场景（拿到报告的那 10 分钟）",
        "逐个指标讲清：是什么、什么情况要就医",
        "给一张\"需要复查的判断表\"",
        "结尾提醒以医生诊断为准，规避合规风险"
      ],
      "tags": [
        "体检报告",
        "健康科普",
        "高收藏"
      ],
      "heat": 68,
      "competition": "low",
      "window": "180 天",
      "windowHours": 4320,
      "scores": {
        "spread": 64,
        "emotion": 72,
        "timing": 50,
        "diff": 82,
        "money": 68
      },
      "owner": "王策",
      "deadline": "2026-10-10T01:00:00.000Z",
      "note": "健康科普需走合规审核，结论必须落到\"以医生诊断为准\"。",
      "score": 66.3
    }
  ],
  "dashboard": {
    "updatedAt": "2026-09-26T04:38:18.883Z",
    "ads": {
      "date": "2026-09-26",
      "accounts": 42,
      "runningPlans": 128,
      "spendToday": 186400,
      "roi": 3.6,
      "cpa": 38.5,
      "gpm": 2680,
      "channels": [
        {
          "name": "巨量千川",
          "share": 34,
          "roi": 4.1,
          "note": "短视频 + 直播双场景"
        },
        {
          "name": "腾讯广告",
          "share": 20,
          "roi": 3.4,
          "note": "视频号与私域承接"
        },
        {
          "name": "小红书聚光",
          "share": 16,
          "roi": 3.2,
          "note": "种草与搜索收口"
        },
        {
          "name": "磁力引擎",
          "share": 10,
          "roi": 3,
          "note": "下沉市场主力"
        },
        {
          "name": "知乎（知+ / 芝士）",
          "share": 11,
          "roi": 2.9,
          "note": "长尾流量 + 平台分成"
        },
        {
          "name": "达人分销",
          "share": 9,
          "roi": 4.6,
          "note": "星图 / 蒲公英分发"
        }
      ],
      "topCreatives": [
        {
          "name": "反常识家务 · 15s 版",
          "roi": 5.4,
          "spend": 26300
        },
        {
          "name": "油皮学生党 · 清单体",
          "roi": 4.8,
          "spend": 19800
        },
        {
          "name": "新手爸爸 · 跟拍版",
          "roi": 4.5,
          "spend": 17200
        }
      ]
    },
    "ip": {
      "accounts": 320,
      "consultingClients": 86,
      "avgQuarterFans": "18.6 万",
      "renewalRate": "92%",
      "deliverables": [
        "IP 诊断报告",
        "定位与人设手册",
        "内容日历",
        "季度复盘会"
      ]
    }
  }
};
