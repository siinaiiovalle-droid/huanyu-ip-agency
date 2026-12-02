# 壹号引擎 NO.1 ENGINE · 做第一的 IP 与流量投放公司 · 官网

**愿景：成为 IP 与流量投放领域公认的第一。** 三条硬指标：服务的 IP 数量第一、投放 ROI 稳定性第一、客户续约率第一。

公司主营业务有两条：

1. **IP 建立与咨询** —— IP 诊断、定位咨询、内容策略、变现路径设计、长期顾问陪跑、代运营落地
2. **专业流量投放** —— 信息流 / 搜索 / 直播 / 达人分销，以 ROI、CPA、GPM、核销率结算
3. **知乎渠道** —— 长尾流量 + 平台分成双收益：长尾回答吃搜索流量，知+ 做内容分发加速，
   收益来自创作分润、付费内容分成、好物 CPS 与商单任务（分成比例以平台当期规则为准）

**选题会**是站内长期运营的一个**内容栏目**（每日一场，七角度 + 五维打分），服务内容生产环节，
不是公司的主营业务，只作为特色栏目存在。

> 零第三方依赖，仅需 Node.js 18+，无需 `npm install`。

## 启动

```bash
npm start        # 默认 http://localhost:3100
PORT=8080 npm start
```

## 页面

| 路径 | 定位 | 说明 |
| --- | --- | --- |
| `/` | 首页 | 两大事业群、IP 咨询产品线、投放能力、选题会栏目入口、案例 |
| `/ip.html` | **主业务** | IP 建立与咨询：诊断 / 定位 / 内容策略 / 变现路径 / 长期顾问 / 代运营 |
| `/ads.html` | **主业务** | 专业流量投放：渠道矩阵、五类投放服务、计费模式、投放流程 |
| `/topics.html` | **栏目** | 选题会：KPI 板、焦点位、七角度筛选、全库列表、详情抽屉、投票 |
| `/services.html` | 总览 | 业务矩阵：两条主线 + 一个栏目，含全量服务清单表 |
| `/cases.html` | 案例 | 六大行业真实打法与结果指标 |
| `/about.html` | 关于 | 公司介绍、团队、原则、预约咨询 |
| `/admin.html` | 后台 | 选题库管理（密码默认 `growth888`，可用 `ADMIN_PASSWORD` 覆盖） |

## 业务结构

```
壹号引擎
├── IP 事业群（建立 + 咨询）
│   ├── IP 诊断          《IP 诊断报告》· 1 周
│   ├── 定位咨询          《定位与人设手册》· 3-4 周
│   ├── 内容策略          《季度内容日历》· 4 周
│   ├── 变现路径设计      《变现路径方案 + 测算》· 2 周
│   ├── 长期顾问          月度 / 年度陪跑 · 续约率 92%
│   └── 代运营落地        30 条/月 起
├── 流量事业群（投放 + 分销）
│   ├── 信息流投放        巨量千川 / 腾讯广告 / 小红书聚光 / 磁力引擎
│   ├── 搜索卡位          品牌词 + 品类词 + 竞品词
│   ├── 直播投放          以 GPM 而非场观考核
│   ├── 达人分销          星图 / 蒲公英 / 花火 CPS
│   └── 素材工厂          每条内容 3-5 个投放版本，48 小时出 A/B 结论
└── 内容支撑（栏目）
    └── 选题会           七角度 + 五维加权 → 爆款指数 → 焦点位
```

## 选题会栏目模型

**七个选题角度**：🔥热点势能、💗情绪共鸣、⚔️争议对立、🔄认知反差、👥人群细分、🎬场景刚需、💰变现导向

**爆款指数**（服务端加权计算，0-100）：

```
传播势能×30% + 情绪强度×25% + 时效窗口×20% + 差异化×15% + 变现价值×10%
```

≥88 S 级 · ≥82 A 级 · ≥76 B 级；指数 ≥84 或窗口 ≤24 小时进入**焦点位**，当天必出片。

## 命令

```bash
npm run seed     # 重置选题库（33 条）+ 案例库（6 个）+ 战报
npm start        # 启服务
npm run brief    # 每日选题简报 → scripts/data/brief.json
npm run test:api # 接口冒烟自检（47 项）
```

## 接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/dashboard` | 首页战报：投流数据 + IP 战绩 + 选题会统计 |
| GET | `/api/angles` | 七个选题角度定义 |
| GET | `/api/topics` | 选题库，支持 `angle` `platform` `industry` `status` `focus=1` `q` `sort` `limit` |
| GET | `/api/topics/board` | 选题会看板：焦点位 + 爆款榜 + 各角度统计 |
| GET | `/api/topics/:id` | 选题详情 |
| POST | `/api/topics/:id/vote` | 投票（`{delta:'down'}` 可撤票） |
| GET | `/api/cases` | 案例库，支持 `industry` |
| POST | `/api/admin/login` | 后台登录，返回 token |
| POST/PUT/DELETE | `/api/admin/topics[/:id]` | 选题增删改（需 Bearer token） |

## 目录结构

```
├── server.js              零依赖 HTTP 服务（静态托管 + 全部 API）
├── data/
│   ├── topics.json        选题库
│   ├── cases.json         案例库
│   └── dashboard.json     战报数据
├── public/
│   ├── index.html  ip.html  ads.html  services.html  topics.html  cases.html  about.html  admin.html
│   ├── css/style.css
│   └── js/{app,home,topics,cases,admin}.js
└── scripts/
    ├── seed.js            种子数据
    ├── daily-brief.js     每日选题简报
    └── test-api.js        接口自检
```
