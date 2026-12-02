'use strict';
/**
 * 选题会种子数据：
 *   - 七大选题角度（热点势能 / 情绪共鸣 / 争议对立 / 认知反差 / 人群细分 / 场景刚需 / 变现导向）
 *   - 爆款指数 = 传播势能×0.3 + 情绪强度×0.25 + 时效窗口×0.2 + 差异化×0.15 + 变现价值×0.1
 * 运行：npm run seed
 */
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const NOW = new Date('2026-09-26T09:00:00+08:00');

function day(offset) {
  const d = new Date(NOW.getTime() + offset * 86400000);
  return d.toISOString();
}

const raw = [
  /* ================= 热点势能 trend ================= */
  {
    id: 'tp-trend-01', angle: 'trend', platform: '抖音', industry: '大健康',
    title: '换季咳嗽高发期：一条"家里常备药清单"能不能做出百万播放',
    hook: '别再一咳嗽就去医院排两小时队了，这 5 样东西你家药箱里大概率就有。',
    outline: ['0-3s：门诊排队的实拍画面 + 一句"你是不是也这样"', '3-15s：逐条讲 5 样常备物，每样配一个使用误区', '15-30s：点名 3 个最容易被忽略的用药禁忌', '结尾：引导收藏，评论区置顶"完整清单图"'],
    tags: ['换季', '健康科普', '清单体'], heat: 92, competition: 'high', window: '24 小时', windowHours: 24,
    scores: { spread: 92, emotion: 74, timing: 95, diff: 58, money: 66 },
    owner: '王策', deadline: day(1), status: 'approved', focus: true, votes: 41, views: 12800,
    note: '热榜已连涨 3 天，必须在今天 18:00 前出片。'
  },
  {
    id: 'tp-trend-02', angle: 'trend', platform: '小红书', industry: '服饰穿搭',
    title: '早秋穿搭：把"降温第一波"做成系列，连更 7 天吃满搜索量',
    hook: '气温一降，所有人的衣柜都慌了。这 7 套，闭眼抄。',
    outline: ['封面：温度带 + 单品平铺图', '正文：7 套按温度从 25℃ 排到 12℃', '每套标注单品价位带与替代款', '评论区做"你所在城市多少度"互动'],
    tags: ['早秋', '通勤穿搭', '系列选题'], heat: 86, competition: 'high', window: '7 天', windowHours: 168,
    scores: { spread: 84, emotion: 62, timing: 88, diff: 60, money: 82 },
    owner: '林一', deadline: day(2), status: 'approved', focus: true, votes: 33, views: 9600
  },
  {
    id: 'tp-trend-03', angle: 'trend', platform: '视频号', industry: '本地生活',
    title: '周末市集打卡：蹭本地文旅热度做同城流量',
    hook: '本地人都不一定知道的 3 个周末市集，第 2 个我每周都去。',
    outline: ['用定位贴纸挂同城流量池', '每个市集讲清：时间、停车、必吃摊位', '穿插一句方言提升亲切感', '结尾引导团购券'],
    tags: ['同城', '周末去哪', '本地探店'], heat: 78, competition: 'mid', window: '72 小时', windowHours: 72,
    scores: { spread: 76, emotion: 68, timing: 82, diff: 70, money: 78 },
    owner: '周叙', deadline: day(1), status: 'pending', focus: false, votes: 18, views: 4200
  },
  {
    id: 'tp-trend-04', angle: 'trend', platform: 'B站', industry: '3C数码',
    title: '新机发布 48 小时内的"参数翻译"窗口期',
    hook: '发布会所说的技术名词，翻译成人话只有三句。',
    outline: ['发布会金句逐条拆解', '做一张"值不值得换机"决策图', '老机型用户分三档给建议', '置顶评论挂对比表'],
    tags: ['发布会', '数码评测', '翻译体'], heat: 88, competition: 'high', window: '48 小时', windowHours: 48,
    scores: { spread: 86, emotion: 55, timing: 92, diff: 72, money: 60 },
    owner: '陈默', deadline: day(0), status: 'production', focus: true, votes: 27, views: 7100
  },
  {
    id: 'tp-trend-05', angle: 'trend', platform: '抖音', industry: '食品饮料',
    title: '节气营销：把"秋分"做成固定栏目，一年白捡 24 次热点',
    hook: '秋分这天，为什么老一辈一定要喝这碗汤？',
    outline: ['建立节气日历模板，提前 7 天备稿', '节气习俗 + 时令食材 + 家常做法三段式', '固定开场白形成栏目记忆点', '挂时令食材团购链接'],
    tags: ['节气', '美食教程', '栏目化'], heat: 72, competition: 'low', window: '24 小时', windowHours: 24,
    scores: { spread: 70, emotion: 66, timing: 78, diff: 80, money: 74 },
    owner: '苏禾', deadline: day(0), status: 'approved', focus: false, votes: 22, views: 5300
  },

  /* ================= 情绪共鸣 emotion ================= */
  {
    id: 'tp-emotion-01', angle: 'emotion', platform: '抖音', industry: '知识付费',
    title: '"下班后的两小时，决定了你是谁"——职场人的夜间自我救赎',
    hook: '你每天下班后刷手机的两小时，正在悄悄改写你三年后的样子。',
    outline: ['0-3s：地铁末班车的空镜 + 旁白', '中段：讲三个普通人的下班后两小时', '反转：不是鸡血，是"允许自己慢"', '结尾：一句留白式金句引导转发'],
    tags: ['职场', '成长焦虑', '金句型'], heat: 90, competition: 'high', window: '常青', windowHours: 720,
    scores: { spread: 88, emotion: 96, timing: 60, diff: 52, money: 70 },
    owner: '王策', deadline: day(3), status: 'approved', focus: true, votes: 58, views: 18400,
    note: '本季度情绪类最高分，建议同时出图文版。'
  },
  {
    id: 'tp-emotion-02', angle: 'emotion', platform: '小红书', industry: '母婴亲子',
    title: '"我不是完美妈妈，但我足够好"——反焦虑育儿内容',
    hook: '今天我又对孩子发脾气了。但我决定不再为此道歉。',
    outline: ['封面：手写体大字 + 真实凌乱的客厅', '正文：承认情绪失控的三分钟', '转折：孩子要的不是完美，是稳定的爱', '结尾：邀请评论区说出自己的"不完美"'],
    tags: ['育儿', '反焦虑', '真实感'], heat: 84, competition: 'mid', window: '常青', windowHours: 720,
    scores: { spread: 80, emotion: 94, timing: 55, diff: 74, money: 62 },
    owner: '林一', deadline: day(2), status: 'approved', focus: true, votes: 47, views: 14200
  },
  {
    id: 'tp-emotion-03', angle: 'emotion', platform: '视频号', industry: '家居家装',
    title: '独居第三年：我把 40 平出租屋住成了家',
    hook: '房子是租的，但晚上七点那一盏灯是自己的。',
    outline: ['改造前后同机位对比', '每一处改动都讲"为什么"而不是"多少钱"', '加入一段深夜独处空镜', '结尾：一句"你也值得"'],
    tags: ['独居', '出租屋改造', '治愈'], heat: 82, competition: 'mid', window: '常青', windowHours: 720,
    scores: { spread: 78, emotion: 90, timing: 50, diff: 72, money: 68 },
    owner: '周叙', deadline: day(4), status: 'pending', focus: false, votes: 36, views: 9800
  },
  {
    id: 'tp-emotion-04', angle: 'emotion', platform: '抖音', industry: '大健康',
    title: '"第一次带爸爸去体检"——中年人的家庭责任感',
    hook: '他一辈子没做过体检，却总说"我身体好得很"。',
    outline: ['跟拍式记录，减少摆拍', '医生一句专业提醒做信息增量', '结尾：给出"父母体检清单"可保存图', '引导收藏与转发给家人'],
    tags: ['亲情', '体检', '跟拍'], heat: 86, competition: 'mid', window: '7 天', windowHours: 168,
    scores: { spread: 82, emotion: 92, timing: 62, diff: 68, money: 64 },
    owner: '苏禾', deadline: day(2), status: 'approved', focus: false, votes: 44, views: 12100
  },
  {
    id: 'tp-emotion-05', angle: 'emotion', platform: '快手', industry: '食品饮料',
    title: '凌晨四点的早餐摊：这座城市醒得最早的人',
    hook: '凌晨四点，他们已经把热豆浆摆上了桌子。',
    outline: ['纪实跟拍，全程无旁白前半段', '中段插入摊主一句原话', '结尾：把镜头留给排队的人', '不做煽情音乐，只留环境音'],
    tags: ['纪实', '烟火气', '正能量'], heat: 76, competition: 'low', window: '常青', windowHours: 720,
    scores: { spread: 72, emotion: 88, timing: 48, diff: 82, money: 46 },
    owner: '陈默', deadline: day(5), status: 'pending', focus: false, votes: 29, views: 7600
  },

  /* ================= 争议对立 conflict ================= */
  {
    id: 'tp-conflict-01', angle: 'conflict', platform: '抖音', industry: '知识付费',
    title: '"月薪五千该不该报两万的课"——把评论区变成辩论场',
    hook: '月薪五千报两万的课，是投资自己还是被割韭菜？',
    outline: ['开场直接抛出对立结论', '分别陈述 A/B 两方最有力的论据', '不急着给答案，先问"你觉得呢"', '置顶评论给出可执行的折中方案'],
    tags: ['辩论体', '职业教育', '评论区运营'], heat: 94, competition: 'high', window: '7 天', windowHours: 168,
    scores: { spread: 95, emotion: 84, timing: 66, diff: 70, money: 88 },
    owner: '王策', deadline: day(1), status: 'approved', focus: true, votes: 63, views: 21600,
    note: '评论率模型预估 8.2%，是本轮重点押注选题。'
  },
  {
    id: 'tp-conflict-02', angle: 'conflict', platform: '小红书', industry: '美妆个护',
    title: '"贵妇面霜和平价面霜，差距到底在哪"',
    hook: '我把三千块和三百块的面霜，同时涂了 30 天。',
    outline: ['左右脸对照实验，可视化过程', '讲清成分表上的真实差异', '结论明确站一边，制造讨论', '给出"什么人该买贵的"分人群建议'],
    tags: ['对比测评', '成分党', '消费决策'], heat: 88, competition: 'high', window: '7 天', windowHours: 168,
    scores: { spread: 86, emotion: 72, timing: 60, diff: 76, money: 90 },
    owner: '林一', deadline: day(2), status: 'approved', focus: false, votes: 39, views: 11300
  },
  {
    id: 'tp-conflict-03', angle: 'conflict', platform: 'B站', industry: '3C数码',
    title: '"国产旗舰 vs 海外旗舰"：不做和稀泥的横评',
    hook: '这次我不打算两头都夸。',
    outline: ['明确给出排行榜而不是并列', '每个结论配实测数据', '主动承认自己机型的短板', '结尾邀请反驳，承诺做续集'],
    tags: ['横评', '数码', '观点鲜明'], heat: 82, competition: 'mid', window: '72 小时', windowHours: 72,
    scores: { spread: 84, emotion: 66, timing: 74, diff: 78, money: 58 },
    owner: '陈默', deadline: day(3), status: 'pending', focus: false, votes: 31, views: 8900
  },
  {
    id: 'tp-conflict-04', angle: 'conflict', platform: '视频号', industry: '母婴亲子',
    title: '"该不该让老人带娃"：把家庭矛盾做成安全话题',
    hook: '让父母带娃，是省钱还是埋雷？',
    outline: ['开场用真实家庭场景而非说教', '两代人的出发点各讲一遍', '给出"分工清单"这种可执行解法', '避免站队攻击，只谈方法'],
    tags: ['家庭关系', '带娃', '代际'], heat: 80, competition: 'mid', window: '常青', windowHours: 720,
    scores: { spread: 82, emotion: 86, timing: 52, diff: 66, money: 54 },
    owner: '苏禾', deadline: day(4), status: 'pending', focus: false, votes: 34, views: 10200
  },

  /* ================= 认知反差 contrast ================= */
  {
    id: 'tp-contrast-01', angle: 'contrast', platform: '抖音', industry: '家居家装',
    title: '"越勤快越乱"：三个你以为在做家务其实在制造家务的习惯',
    hook: '你每天收拾的这三件事，其实在让家里变得更乱。',
    outline: ['开场直接否定观众常识', '每条给出"为什么错 + 该怎么做"', '用前后对比画面强化反转', '结尾抛出第四条留钩子'],
    tags: ['反常识', '家务', '生活技巧'], heat: 87, competition: 'low', window: '常青', windowHours: 720,
    scores: { spread: 84, emotion: 64, timing: 50, diff: 92, money: 62 },
    owner: '周叙', deadline: day(2), status: 'approved', focus: true, votes: 51, views: 15800,
    note: '差异化得分全场最高，蓝海赛道，建议系列化。'
  },
  {
    id: 'tp-contrast-02', angle: 'contrast', platform: '小红书', industry: '大健康',
    title: '"每天八杯水"是错的？把常识打碎再重建',
    hook: '被说了二十年的"每天八杯水",可能一直都错了。',
    outline: ['先抛出大众认知', '引用研究结论与适用人群', '给出可执行的替代判断标准', '强调"个体差异"避免绝对化'],
    tags: ['科普', '反常识', '健康'], heat: 89, competition: 'high', window: '常青', windowHours: 720,
    scores: { spread: 88, emotion: 60, timing: 52, diff: 86, money: 56 },
    owner: '苏禾', deadline: day(3), status: 'approved', focus: false, votes: 45, views: 13400
  },
  {
    id: 'tp-contrast-03', angle: 'contrast', platform: '抖音', industry: '食品饮料',
    title: '"贵的食材不一定好吃"：用盲测打脸价格偏见',
    hook: '我把 9 块和 90 块的牛排煎给同一个人吃。',
    outline: ['蒙眼盲测全程记录', '揭晓时制造表情反差', '讲清"什么时候贵才有意义"', '结尾引导"你猜对了吗"'],
    tags: ['盲测', '反差', '美食'], heat: 84, competition: 'mid', window: '7 天', windowHours: 168,
    scores: { spread: 82, emotion: 62, timing: 58, diff: 88, money: 72 },
    owner: '陈默', deadline: day(3), status: 'pending', focus: false, votes: 37, views: 10500
  },
  {
    id: 'tp-contrast-04', angle: 'contrast', platform: 'B站', industry: '知识付费',
    title: '"努力没用"这句话，到底错在哪',
    hook: '如果努力真的有用，为什么你还是停在原地？',
    outline: ['拆解"努力"这个词的三层含义', '引入一个反直觉的模型', '用具体案例做推演', '结尾给出一周可执行的改动'],
    tags: ['认知', '思维模型', '长内容'], heat: 78, competition: 'mid', window: '常青', windowHours: 720,
    scores: { spread: 74, emotion: 70, timing: 46, diff: 90, money: 68 },
    owner: '王策', deadline: day(5), status: 'pending', focus: false, votes: 28, views: 6900
  },
  {
    id: 'tp-contrast-05', angle: 'contrast', platform: '快手', industry: '服饰穿搭',
    title: '"显瘦"是个伪命题：换一个词，转化率翻倍',
    hook: '别再说显瘦了，你要说的是"比例"。',
    outline: ['开场否定行业通用话术', '用同一套衣服演示两种讲解', '给出 5 个替换词', '结尾挂搭配清单'],
    tags: ['话术', '穿搭', '转化'], heat: 75, competition: 'low', window: '7 天', windowHours: 168,
    scores: { spread: 72, emotion: 58, timing: 60, diff: 88, money: 84 },
    owner: '林一', deadline: day(4), status: 'pending', focus: false, votes: 26, views: 7200
  },

  /* ================= 人群细分 audience ================= */
  {
    id: 'tp-audience-01', angle: 'audience', platform: '抖音', industry: '母婴亲子',
    title: '锁定"35+ 新手爸爸"：一个没人认真做的人群',
    hook: '第一次当爸爸的男人，其实比谁都慌。',
    outline: ['人群画像：35+、初为人父、信息获取渠道少', '内容切口：实操动作而非情绪安慰', '固定栏目"爸爸的 100 个第一次"', '结尾引导加入社群'],
    tags: ['新手爸爸', '垂直人群', '栏目化'], heat: 70, competition: 'low', window: '常青', windowHours: 720,
    scores: { spread: 68, emotion: 78, timing: 48, diff: 94, money: 76 },
    owner: '苏禾', deadline: day(6), status: 'approved', focus: true, votes: 42, views: 11600,
    note: '蓝海人群，账号定位可直接押在这个切口上。'
  },
  {
    id: 'tp-audience-02', angle: 'audience', platform: '小红书', industry: '知识付费',
    title: '"在职考公人"的深夜笔记：把备考做成陪伴型内容',
    hook: '白天上班，晚上复习到十二点，这是第 137 天。',
    outline: ['固定 POV 视角：书桌 + 台灯', '每天一个知识点 + 一句状态', '周末做复盘长文', '评论区做打卡机制'],
    tags: ['考公', '陪伴感', '打卡'], heat: 76, competition: 'mid', window: '常青', windowHours: 720,
    scores: { spread: 74, emotion: 84, timing: 52, diff: 80, money: 72 },
    owner: '王策', deadline: day(5), status: 'pending', focus: false, votes: 33, views: 8900
  },
  {
    id: 'tp-audience-03', angle: 'audience', platform: '视频号', industry: '大健康',
    title: '"银发族"内容：把字号、语速、节奏全部重做一遍',
    hook: '这条视频，我特意把字放大了三倍。',
    outline: ['大字幕、慢语速、重复关键信息', '每集只讲一件事', '结尾口播提醒"可以转给爸妈"', '转发率是关键指标'],
    tags: ['银发', '适老化', '转发率'], heat: 72, competition: 'low', window: '常青', windowHours: 720,
    scores: { spread: 76, emotion: 80, timing: 46, diff: 86, money: 58 },
    owner: '周叙', deadline: day(7), status: 'pending', focus: false, votes: 30, views: 8100
  },
  {
    id: 'tp-audience-04', angle: 'audience', platform: '抖音', industry: '美妆个护',
    title: '"油皮学生党"：预算一百块的全套方案',
    hook: '一百块，油皮学生党能配齐一整套。',
    outline: ['人群 + 预算双重限定，精准且好搜索', '逐个单品给价格与替代', '强调"平价不等于将就"', '挂低价组合链接'],
    tags: ['学生党', '油皮', '平价'], heat: 80, competition: 'high', window: '7 天', windowHours: 168,
    scores: { spread: 78, emotion: 66, timing: 62, diff: 74, money: 92 },
    owner: '林一', deadline: day(2), status: 'approved', focus: false, votes: 35, views: 10700
  },
  {
    id: 'tp-audience-05', angle: 'audience', platform: '快手', industry: '本地生活',
    title: '"小镇青年周末清单"：下沉市场的消费升级',
    hook: '县城的周末，早就不是你以为的样子了。',
    outline: ['实地探店，突出真实价格', '对比"以前 vs 现在"', '用本地口音拉近距离', '挂载团购链接'],
    tags: ['下沉市场', '探店', '本地'], heat: 74, competition: 'low', window: '7 天', windowHours: 168,
    scores: { spread: 72, emotion: 70, timing: 58, diff: 84, money: 80 },
    owner: '陈默', deadline: day(6), status: 'pending', focus: false, votes: 24, views: 6400
  },

  /* ================= 场景刚需 scenario ================= */
  {
    id: 'tp-scenario-01', angle: 'scenario', platform: '抖音', industry: '家居家装',
    title: '"通勤 15 分钟"：把碎片时间做成固定栏目',
    hook: '每天通勤的这 15 分钟，能干完这 4 件小事。',
    outline: ['锁定场景：地铁 / 公交 / 自驾', '每期给 3-4 个可立刻执行的动作', '画面用第一视角', '结尾："明天通勤试试第 2 个"'],
    tags: ['通勤', '碎片时间', '栏目化'], heat: 78, competition: 'mid', window: '常青', windowHours: 720,
    scores: { spread: 76, emotion: 68, timing: 50, diff: 82, money: 66 },
    owner: '周叙', deadline: day(4), status: 'approved', focus: false, votes: 32, views: 9200
  },
  {
    id: 'tp-scenario-02', angle: 'scenario', platform: '小红书', industry: '食品饮料',
    title: '"十分钟晚餐"：工作日厨房的极限挑战',
    hook: '下班到家七点半，这顿饭我只用了十分钟。',
    outline: ['固定计时器元素制造紧张感', '食材全部是常备款', '每一步都给时间节点', '评论区征集"下一期想看几分钟"'],
    tags: ['快手菜', '晚餐', '效率'], heat: 85, competition: 'mid', window: '常青', windowHours: 720,
    scores: { spread: 80, emotion: 62, timing: 52, diff: 78, money: 82 },
    owner: '苏禾', deadline: day(3), status: 'approved', focus: false, votes: 38, views: 11800
  },
  {
    id: 'tp-scenario-03', angle: 'scenario', platform: '视频号', industry: '大健康',
    title: '"睡前五分钟"：助眠内容的固定入口',
    hook: '躺下以后脑子停不下来？这五分钟交给我。',
    outline: ['固定柔和灯光与背景音', '呼吸引导 + 轻科普', '结尾不做任何引导，让人直接睡', '完播率是核心指标'],
    tags: ['助眠', '睡前', '固定时段'], heat: 82, competition: 'low', window: '常青', windowHours: 720,
    scores: { spread: 74, emotion: 82, timing: 48, diff: 84, money: 60 },
    owner: '周叙', deadline: day(5), status: 'pending', focus: false, votes: 40, views: 12400
  },
  {
    id: 'tp-scenario-04', angle: 'scenario', platform: '抖音', industry: '3C数码',
    title: '"发工资那天"：把消费决策绑到具体日期',
    hook: '工资到账的这一天，最该买的不是手机。',
    outline: ['绑定每月固定日期做内容排期', '给出"该花 vs 不该花"清单', '用真实账单做背书', '结尾引导储蓄目标'],
    tags: ['发薪日', '消费决策', '排期'], heat: 76, competition: 'low', window: '30 天', windowHours: 720,
    scores: { spread: 72, emotion: 72, timing: 64, diff: 86, money: 88 },
    owner: '陈默', deadline: day(8), status: 'pending', focus: false, votes: 27, views: 7300
  },

  /* ================= 变现导向 conversion ================= */
  {
    id: 'tp-conversion-01', angle: 'conversion', platform: '抖音', industry: '美妆个护',
    title: '从货品倒推选题：一支洗面奶的 12 个内容角度',
    hook: '同一支洗面奶，我拍了 12 条，没有一条重复。',
    outline: ['按痛点 / 成分 / 场景 / 人群四个方向拆', '每条对应一个明确的转化目标', '前 5 条负责拉新，后 7 条负责复购', '数据回流反哺下一轮选题'],
    tags: ['货品拆解', '矩阵选题', 'ROI'], heat: 84, competition: 'mid', window: '常青', windowHours: 720,
    scores: { spread: 76, emotion: 58, timing: 50, diff: 84, money: 96 },
    owner: '林一', deadline: day(2), status: 'approved', focus: true, votes: 49, views: 13700,
    note: '客户主推单品，选题会定为本月 1 号项目。'
  },
  {
    id: 'tp-conversion-02', angle: 'conversion', platform: '小红书', industry: '本地生活',
    title: '门店引流：把"到店理由"做成内容而不是广告',
    hook: '我不卖券，我只告诉你这家店为什么值得跑一趟。',
    outline: ['前 80% 内容纯价值，无推销', '后 20% 自然带出门店信息', '挂载 POI 与团购', '追踪到店核销率而非曝光'],
    tags: ['到店', 'POI', '核销'], heat: 80, competition: 'mid', window: '7 天', windowHours: 168,
    scores: { spread: 74, emotion: 60, timing: 62, diff: 78, money: 94 },
    owner: '周叙', deadline: day(3), status: 'approved', focus: false, votes: 36, views: 10300
  },
  {
    id: 'tp-conversion-03', angle: 'conversion', platform: '视频号', industry: '知识付费',
    title: '私域承接：一条视频如何把人稳稳接进社群',
    hook: '视频里我留了一个钩子，进群的人第三天还在。',
    outline: ['钩子设计：资料包 / 测评表 / 直播预告', '承接路径不超过三步', '社群首日内容提前备好', '以 7 日留存而非进群数考核'],
    tags: ['私域', '社群', '留存'], heat: 78, competition: 'low', window: '常青', windowHours: 720,
    scores: { spread: 70, emotion: 62, timing: 52, diff: 82, money: 92 },
    owner: '王策', deadline: day(4), status: 'pending', focus: false, votes: 31, views: 8700
  },
  {
    id: 'tp-conversion-04', angle: 'conversion', platform: '抖音', industry: '食品饮料',
    title: '直播间选题：把短视频当成直播间的前菜',
    hook: '这场直播，我先在小视频里把话讲一半。',
    outline: ['短视频只讲结论的一半', '评论区引导预约直播', '直播中复用短视频素材', '复盘 GPM 与短视频引流占比'],
    tags: ['直播', '引流', 'GPM'], heat: 86, competition: 'high', window: '72 小时', windowHours: 72,
    scores: { spread: 82, emotion: 64, timing: 76, diff: 74, money: 95 },
    owner: '苏禾', deadline: day(1), status: 'approved', focus: true, votes: 43, views: 12900
  },
  {
    id: 'tp-conversion-05', angle: 'conversion', platform: '快手', industry: '家居家装',
    title: '低价引流款的内容打法：让"便宜"听起来是聪明',
    hook: '不是因为它便宜，是因为你会买。',
    outline: ['把价格锚点放在前面', '讲清"为什么能做到这个价"', '用对比而非自夸', '以客单价而非 GMV 考核'],
    tags: ['引流款', '价格锚点', '转化'], heat: 74, competition: 'mid', window: '7 天', windowHours: 168,
    scores: { spread: 70, emotion: 56, timing: 58, diff: 80, money: 90 },
    owner: '陈默', deadline: day(5), status: 'pending', focus: false, votes: 25, views: 6800
  },

  /* ================= 知乎 zhihu（长尾流量 + 平台分成） ================= */
  {
    id: 'tp-zhihu-01', angle: 'contrast', platform: '知乎', industry: '3C数码',
    title: '五千块的笔记本真的够用吗：把参数党最不愿承认的三件事写成回答',
    hook: '先说结论：大多数人买的不是性能，是安全感。',
    outline: ['开头结论前置，直接给"够用/不够用"的判断线', '用三组真实使用场景推翻"参数越高越好"', '按预算分三档给机型建议，各档只推一款', '结尾引导收藏，并挂好物卡做 CPS'],
    tags: ['笔记本选购', '反常识', '决策型'], heat: 74, competition: 'mid', window: '30 天', windowHours: 720,
    scores: { spread: 66, emotion: 58, timing: 62, diff: 88, money: 84 },
    owner: '陈默', deadline: day(7), status: 'approved', focus: false, votes: 26, views: 8900,
    note: '知乎长尾选题：搜索量稳定，回答可挂好物卡走 CPS 分成。'
  },
  {
    id: 'tp-zhihu-02', angle: 'audience', platform: '知乎', industry: '知识付费',
    title: '工作三年要不要考研：按人群给判断线，而不是给鸡汤',
    hook: '这题没有标准答案，但有四条清晰的判断线。',
    outline: ['开头点名四类人，让读者先对号入座', '每条判断线给一个可自行验证的算式', '讲清"读了也白读"的两种典型情况', '结尾引导评论区补充自己的情况'],
    tags: ['考研', '职场选择', '人群细分'], heat: 70, competition: 'low', window: '90 天', windowHours: 2160,
    scores: { spread: 62, emotion: 74, timing: 55, diff: 86, money: 72 },
    owner: '林一', deadline: day(10), status: 'pending', focus: false, votes: 21, views: 7300
  },
  {
    id: 'tp-zhihu-03', angle: 'conversion', platform: '知乎', industry: '家居家装',
    title: '两千块把出租屋改造到位：带货型长回答怎么写',
    hook: '按这个清单买，花不到两千，退租还能带走一半。',
    outline: ['开头先给总价与改造前后对比图', '按空间分区列清单，每项标注价位与替代款', '单独讲"哪些钱不能省"建立信任', '每项挂商品卡，说明为什么选它'],
    tags: ['出租屋改造', '好物清单', 'CPS 分成'], heat: 78, competition: 'mid', window: '60 天', windowHours: 1440,
    scores: { spread: 72, emotion: 60, timing: 58, diff: 80, money: 95 },
    owner: '苏禾', deadline: day(3), status: 'approved', focus: true, votes: 34, views: 11600,
    note: '带货型长尾回答，CPS 分成 + 创作分润双收益，本周优先出。'
  },
  {
    id: 'tp-zhihu-04', angle: 'scenario', platform: '知乎', industry: '大健康',
    title: '体检报告上的箭头怎么看：收藏率最高的一类回答',
    hook: '这 6 个指标异常，其实大多数不用慌。',
    outline: ['开头点明适用人群与场景（拿到报告的那 10 分钟）', '逐个指标讲清：是什么、什么情况要就医', '给一张"需要复查的判断表"', '结尾提醒以医生诊断为准，规避合规风险'],
    tags: ['体检报告', '健康科普', '高收藏'], heat: 68, competition: 'low', window: '180 天', windowHours: 4320,
    scores: { spread: 64, emotion: 72, timing: 50, diff: 82, money: 68 },
    owner: '王策', deadline: day(14), status: 'pending', focus: false, votes: 19, views: 6100,
    note: '健康科普需走合规审核，结论必须落到"以医生诊断为准"。'
  }
];

const cases = [
  {
    id: 'cs-01', client: '某国货护肤品牌', industry: '美妆个护', title: '从 0 到 1 搭起 6 个账号矩阵，单月 GMV 破 1200 万',
    period: '2026.03 - 2026.08', platforms: ['抖音', '小红书'],
    challenge: '品牌有货无号，直播场观长期卡在 300 人以内，投流 ROI 只有 0.8。',
    actions: ['先做人群切片：油皮学生党 / 敏感肌宝妈 / 成分党男性 三条定位线', '选题会固定每周二、周五两场，每次产出 30 条候选、筛出 8 条开拍', '短视频只负责拉精准人群，直播负责承接，投放分两步走', '爆款跑出后 24 小时内做三条同结构复制'],
    results: [{ k: '矩阵账号', v: '6 个' }, { k: '月 GMV', v: '1200 万' }, { k: '投流 ROI', v: '3.6' }, { k: '爆款率', v: '11.4%' }],
    quote: '选题会是我们的发动机，不是开会，是每天在筛子弹。'
  },
  {
    id: 'cs-02', client: '区域连锁餐饮', industry: '本地生活', title: '30 家门店同城号矩阵，到店核销率提升到 41%',
    period: '2026.05 - 2026.09', platforms: ['抖音', '视频号'],
    challenge: '团购券卖得多、核销少，门店端抱怨"来的都是薅羊毛的"。',
    actions: ['每个门店一个号，总部出选题模板，门店填本地素材', '内容只讲"到店理由"，不讲折扣', '挂载 POI，按 3 公里半径投放', '核销数据每周回传选题会，淘汰低核销选题'],
    results: [{ k: '门店矩阵', v: '30 个' }, { k: '核销率', v: '41%' }, { k: '客单价', v: '+28%' }, { k: '投放成本', v: '-34%' }]
  },
  {
    id: 'cs-03', client: '职业教育机构', industry: '知识付费', title: '单个 IP 账号 90 天涨粉 86 万，私域转化率 9.2%',
    period: '2026.02 - 2026.05', platforms: ['抖音', '视频号', 'B站'],
    challenge: '讲师专业强但镜头感弱，内容自嗨，完播率不足 12%。',
    actions: ['重塑人设：从"老师"改成"陪你熬过去的人"', '选题全部走"争议对立 + 情绪共鸣"双通道', '前 3 秒钩子统一模板，48 小时 A/B 测试', '评论区承接私域，路径压缩到两步'],
    results: [{ k: '涨粉', v: '86 万' }, { k: '完播率', v: '38%' }, { k: '私域转化', v: '9.2%' }, { k: '单条最高播放', v: '2100 万' }]
  },
  {
    id: 'cs-04', client: '新锐家居品牌', industry: '家居家装', title: '靠"反常识"系列吃下蓝海，自然流量占比 72%',
    period: '2026.04 - 2026.09', platforms: ['抖音', '小红书'],
    challenge: '家居赛道头部拥挤，跟拍同类内容完全跑不动。',
    actions: ['选题会强制要求每条必须有一个"反常识结论"', '建立 200 条常识清单，逐条打碎重建', '固定栏目化，形成可预期的更新节奏', '投放只做放大，不救内容'],
    results: [{ k: '自然流量占比', v: '72%' }, { k: '系列条数', v: '48 条' }, { k: '最高单条', v: '960 万' }, { k: '客单价', v: '389 元' }]
  },
  {
    id: 'cs-05', client: '母婴用品品牌', industry: '母婴亲子', title: '押注"新手爸爸"人群，切出一条没人做的赛道',
    period: '2026.06 - 2026.09', platforms: ['抖音', '小红书'],
    challenge: '母婴内容几乎全部面向妈妈，红海且投放成本高。',
    actions: ['选题会做人群空白扫描，定位 35+ 新手爸爸', '内容切口改为"实操动作"而非"情绪安慰"', '固定栏目《爸爸的 100 个第一次》', '社群承接爸爸人群，做高复购'],
    results: [{ k: '人群精准度', v: '+61%' }, { k: '投放成本', v: '-42%' }, { k: '复购率', v: '33%' }, { k: '账号粉丝', v: '52 万' }]
  },
  {
    id: 'cs-06', client: '3C 配件品牌', industry: '3C数码', title: '发布会窗口期打法：48 小时内抢完一波搜索红利',
    period: '2026.07 - 2026.09', platforms: ['B站', '抖音'],
    challenge: '发布会后内容同质化严重，晚发 6 小时就没有量。',
    actions: ['建立发布会日历，提前备好 20 条模板稿', '现场速记 + 30 分钟成片流程', '参数翻译体 + 决策图双版本', '搜索关键词同步布局'],
    results: [{ k: '首发速度', v: '38 分钟' }, { k: '搜索流量', v: '+180%' }, { k: '单条播放', v: '740 万' }, { k: 'ROI', v: '4.1' }]
  },
  {
    id: 'cs-07', client: '某职场知识付费品牌', industry: '知识付费',
    title: '知乎长尾回答矩阵：不砸广告也稳定进线索，并跑通平台分成',
    period: '2026.04 - 2026.09', platforms: ['知乎'],
    challenge: '短视频投放成本一路走高，线索成本从 42 元涨到 88 元，一停投就没量。',
    actions: ['把 200 个真实用户提问整理成问题库，按搜索量与决策强度排序', '选题会增设知乎专场，每周固定产出 12 条长尾回答', '跑出数据的回答用知+ 加速，其余交给自然长尾', '好物卡与付费专栏并行，分成明细按月核对'],
    results: [{ k: '在库长尾回答', v: '186 条' }, { k: '月长尾阅读', v: '240 万' }, { k: '线索成本', v: '-46%' }, { k: '月分成收益', v: '¥8.6 万' }],
    quote: '知乎这条线不是投出来的，是一条回答一条回答攒出来的资产。'
  }
];

/* 战报：投流实时数据 + IP 事业群战绩（演示数据） */
const dashboard = {
  ads: {
    date: '2026-09-26',
    accounts: 42,
    runningPlans: 128,
    spendToday: 186400,
    roi: 3.6,
    cpa: 38.5,
    gpm: 2680,
    channels: [
      { name: '巨量千川', share: 34, roi: 4.1, note: '短视频 + 直播双场景' },
      { name: '腾讯广告', share: 20, roi: 3.4, note: '视频号与私域承接' },
      { name: '小红书聚光', share: 16, roi: 3.2, note: '种草与搜索收口' },
      { name: '磁力引擎', share: 10, roi: 3.0, note: '下沉市场主力' },
      { name: '知乎（知+ / 芝士）', share: 11, roi: 2.9, note: '长尾流量 + 平台分成' },
      { name: '达人分销', share: 9, roi: 4.6, note: '星图 / 蒲公英分发' }
    ],
    topCreatives: [
      { name: '反常识家务 · 15s 版', roi: 5.4, spend: 26300 },
      { name: '油皮学生党 · 清单体', roi: 4.8, spend: 19800 },
      { name: '新手爸爸 · 跟拍版', roi: 4.5, spend: 17200 }
    ]
  },
  ip: {
    accounts: 320,
    consultingClients: 86,
    avgQuarterFans: '18.6 万',
    renewalRate: '92%',
    deliverables: ['IP 诊断报告', '定位与人设手册', '内容日历', '季度复盘会']
  }
};

function main() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const now = new Date().toISOString();
  const items = raw.map((t, i) => Object.assign({
    createdAt: day(-1 - (i % 5)),
    votes: 0, views: 0, focus: false, status: 'pending'
  }, t));
  fs.writeFileSync(path.join(DATA_DIR, 'topics.json'), JSON.stringify({ updatedAt: now, items }, null, 2), 'utf8');
  fs.writeFileSync(path.join(DATA_DIR, 'cases.json'), JSON.stringify({ updatedAt: now, items: cases }, null, 2), 'utf8');
  fs.writeFileSync(path.join(DATA_DIR, 'dashboard.json'), JSON.stringify({ updatedAt: now, ads: dashboard.ads, ip: dashboard.ip }, null, 2), 'utf8');
  console.log(`[seed] 选题 ${items.length} 条 · 案例 ${cases.length} 个 · 战报 1 份 已写入 data/`);
}

main();
