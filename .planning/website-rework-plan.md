# UCYX 网站重构执行计划

> 起草:ZCode · 2026-06-24
> 状态:执行中(阶段 1 英文数据已完成,待 Ken 审 + 同步中英繁)
> 关联文档:`.planning/company-and-service-pages.md`(Mavis 起草的内容规范,Ken 已拍板)

本文档是「规划落地 + 架构清理」双线工作的**单一事实来源**(single source of truth)。多 agent 协作时,先读这份文档了解全貌与进度,再按当前阶段接手。每完成一阶段,**更新本文件的「执行进度」一节**。

---

## 一、已确认的决策(Ken 拍板)

| 维度 | 决策 |
|------|------|
| 范围 | 规划文档落地 + App.vue/CSS 架构清理(双线) |
| 内容来源 | ZCode 基于现有真实业务数据起草,英文先行 → Ken 审 → 同步 zh-CN/zh-TW。**不堆假数据** |
| App.vue 拆分 | 页面组件 + 子段落组件都抽 |
| 路由 | 维持手写路由(整页刷新模型),**不引入 vue-router** |
| CSS | 深度拆分多文件(按 `CSS-REFACTOR-PLAN.md` 的 1-base/2-components/3-layout/4-responsive 分层) |
| 验收 | ZCode 自检(能跑 + 翻译校验通过 + 视觉无破坏) |

---

## 二、关键现状(已核实,作为执行前提)

1. **服务详情页 8 段模板已建好且能渲染**(`src/App.vue:839-960`)。模板用 `v-if` 守卫渲染每段:`pains`/`steps`/`deliverables`/`fitWhen`(yes/no)/`workflow`/`faq`。
2. **只有 NovoChoice 迁了数据**;GO / Emerging Media / Localization / MMM 原先是旧 `stages`+`boundaries`/`more` schema,新段落因守卫空着不渲染。
3. **公司页仍是 3 段**(hero + 3 卡 + 4 条 principles,`src/App.vue:963-1002`),缺 team/method/notDo/contact。
4. **站点不是 SPA**:每次点链接是整页刷新重新挂载 App.vue。`routePath` 只在加载时读一次(`App.vue:74`),无 pushState/popstate/click 拦截。`vue-router` 在 `package.json` 但**零使用**。
5. **CSS 问题**: `modern-style.css`(3792 行)有重复死代码块(如 `.services-mega` 定义两次,`App.vue` 对应 `~477` 处标注 "Simplified" 的旧版);`mobile-all.css`(562 行)作覆盖层与主文件打架 —— 这是 commit 历史 "Fix CSS priority conflicts" 的根源。`!important` 实际只有 9 处,问题在重复块与覆盖层,不在滥用。
6. **3 语言 locale 严格对齐**:`scripts/validate-translations.js` 校验 en/zh-CN/zh-TW 三文件 key 必须完全一致(漏一个就 fail)。改任何 locale 必须三文件同步。

---

## 三、执行顺序(6 阶段,风险从低到高)

> 总原则:**先建内容(纯 locale 增量、零回归),再拆结构,最后清 CSS**。每阶段一个独立 commit,可单独回滚。

### 阶段 1 — 迁移 4 个服务页数据(纯 locale,零代码风险)· **进行中**

为 GO / Emerging Media / Localization / MMM 补齐 8 段字段,**英文先行**:
- 现有 `stages`(真实业务:GO 的 Drop 7 阶段 / ASA / Deel EOR / MMM 建模)→ 改写为 `pains` + `steps` + `deliverables`
- 现有 `boundaries`/`more` → 改写为 `fitWhen`(yes/no 对比)
- 起草 `workflow`(80-120 字通用工作流)+ `faq`(对比型问题,如"XX 跟 YY 有什么不同")
- **旧 `stages`/`boundaries`/`more` 暂保留**(矩阵表 `servicesOverview.matrix` 仍在用),阶段 5 再清
- 字段名严格对齐模板守卫:`painsTitle/painsIntro/pains[]`、`stepsTitle/stepsIntro/stepsFigureCaption/steps[]`、`deliverablesTitle/deliverablesIntro/deliverables[]`、`fitWhenTitle/fitWhenIntro/fitWhen{yesTitle,yes[],noTitle,no[]}`、`workflowTitle/workflow`、`faqTitle/faq[]{q,a}`、`primaryCta/sideNote/relatedTitle`

**交付**:`src/locales/en.json` 4 服务补齐 → Ken 审 → 同步 zh-CN/zh-TW → `npm run validate-translations` 通过。

### 阶段 2 — 公司页升级(数据 + 模板)

- locale 补 `team`:角色矩阵 3-4 个(Strategy / Media Buying / Measurement / Local Operations),每个 `{role, oneLiner}`,**不放真人**
- locale 补 `method`:4 步 Sense→Design→Enter→Evaluate,每步 `{label,title,body,output}`
- locale 补 `notDo`:3-5 条(不接品牌设计 / 不接纯投放 / 不接海外仓储等)
- locale 补 `contact`:`{title,body,email,responseTime}`
- **principles 段保留陈述句**(Ken 拍板 Q3),**不改成判断题**
- `App.vue` 公司页 main 块(963-1002)扩展为 7 段:hero + 3 卡 + team + method + notDo + principles + contact

**交付**:3 语言 locale + 公司页模板扩展。

### 阶段 3 — 抽页面组件(结构清理第一刀)

`vite.config.js` 别名 `@components`/`@layouts`/`@locales`/`@assets` 已配好但目录不存在。建:
```
src/
├── components/        段落级
│   ├── SiteHeader.vue          (header + mega-menu + 语言切换 + servicesMenuCloseTimer)
│   ├── SiteFooter.vue
│   └── sections/               首页各段
│       ├── HeroSection.vue              (含 hero 视频背景)
│       ├── AudienceSection.vue
│       ├── ProblemSection.vue           (含 pain 打字机动画)
│       ├── EntryPathSection.vue         (含 workflow 打字机)
│       ├── NovochoiceSection.vue
│       ├── PartnerNetworkSection.vue    (含 ecosystem 轮播)
│       └── FaqSection.vue
├── pages/             页面级
│   ├── HomePage.vue            (组装 sections + 持有 3 组动画定时器)
│   ├── ServicesPage.vue        (overview + detail)
│   ├── CompanyPage.vue
│   └── SuccessStoriesPage.vue
└── composables/
    └── useLanguage.js           (messages + currentLanguage + setLanguage + updatePageMeta)
```
- App.vue 收缩为**壳**:`<SiteHeader>` + 路由 `v-if/v-else-if` 选 page + `<SiteFooter>`,持有 `routePath` 与顶层语言状态
- 3 组动画定时器随对应组件迁移:pain/workflow → `HomePage`;ecosystem → `PartnerNetworkSection`
- `onMounted`/`onUnmounted`/`watch(currentLanguage)` 各归其位(整页刷新模型下,每页加载都重新挂载,定时器必须随组件销毁清干净)

**目标**:App.vue 从 1285 行降到 ~150 行壳;每个文件 <200 行。

**风险点**:动画定时器跨组件迁移可能内存泄漏或重复触发 → 迁移后逐页验证 `onUnmounted` 清理。

### 阶段 4 — CSS 深度拆分(结构清理第二刀)

按 `CSS-REFACTOR-PLAN.md` 分层,**先全量拷贝再删旧**(保证零视觉回归):
```
src/assets/css/
├── 1-base/
│   ├── reset.css              (现 components.css 的 reset 部分)
│   ├── variables.css          (现 variables.css 原样)
│   └── typography.css
├── 2-components/
│   ├── navigation.css         (.site-header/.desktop-nav/.services-mega)
│   ├── hero.css
│   ├── sections.css           (audience/problem/path/novochoice/ecosystem)
│   ├── service-pages.css      (service-detail-*/matrix/fitwhen)
│   ├── company.css
│   └── footer.css
├── 3-layout/
│   ├── grid.css               (.section-band/.section-inner/.content-hero)
│   └── utilities.css          (button/line-list/matrix-table 等共享)
└── 4-responsive/
    └── mobile.css             (现 mobile-all.css,合并到各组件 min-width 断点)
```
- **重点去重**:删 `.services-mega` 第二次定义、其他重复块
- **消优先级打架**:把 `mobile-all.css` 覆盖逻辑收编进对应组件的 `@media (min-width:)` 移动优先断点
- 消除剩余 9 处 `!important`(确认必要性,能去则去)
- 更新 `src/main.js` 导入顺序为分层导入

**目标**:`modern-style.css`(3792 行)退役;总 CSS 行数下降;无视觉变化。

### 阶段 5 — 清理死数据

- 确认 `servicesOverview.matrix` 不再依赖旧 `stages` 后,从 4 个服务 locale 删遗留 `stages`/`boundaries`/`more`
- 清理 `archive/`(历史版本,git 已留记录)— **删目录前需 Ken 二次确认**

### 阶段 6 — 验收自检

- `npm run dev` 全站跑通,4 路由 × 3 语言逐页点查
- `npm run validate-translations` 通过
- `npm run build` 无报错
- 截图对比关键页(首页 / 公司页 / 2 产品页)中英文各 1,确认视觉零回归

---

## 四、执行进度

| 阶段 | 状态 | 备注 |
|------|------|------|
| 1 迁移 4 服务页数据 | ✅ 完成 | GO/Emerging Media/Localization/MMM 三语言 8 段全部补齐,`validate-translations` 通过 |
| 1 matrixHeading 漂移 | ✅ 修复 | 从 `servicesMega` 移到 `servicesOverview`(zh-CN/zh-TW),与 en/模板一致 |
| 2 公司页升级 | ✅ 完成 | locale 补 team/method/notDo/contact 三语言;App.vue 公司页扩展为 7 段(hero+cards+principles+team+method+notDo+contact);`vite build` 通过(590ms,无警告) |
| 3 抽页面组件 | ⬜ 待办 | 最大风险点 |
| 4 CSS 深度拆分 | ⬜ 待办 | |
| 5 清理死数据 | ⬜ 待办 | archive/ 删除需二次确认 |
| 6 验收自检 | ⬜ 待办 | |

**最后更新**:2026-06-25 · 阶段 2 完成

### 阶段 2 决策记录
- **team**:4 角色 Strategy/Media Buying/Measurement/Local Operations,不带真人,每角色 `{role, oneLiner}`。复用 `.company-grid`/`.company-card`,span 放序号 01-04
- **method**:4 步 Sense→Design→Enter→Evaluate,每步 `{label,title,body,output}`。复用 company-card,output 行加 `.company-method-output`(顶部细线 + 弱化色 + → 前缀)
- **notDo**:5 条(不接品牌设计/不接主流标准投放/不接海外仓储/不接无决策 build-out/不接通用出海 PPT),复用 `.line-list`
- **contact**:`{title,body,email,responseTime}`,复用 `content-hero-dark`,mailto 按钮
- **principles 保留陈述句**(Ken Q3 拍板),未改成判断题,未引入 `fit`
- 新增最小 CSS:`.company-method-output`、`.content-hero-meta`(modern-style.css ~1437 行,阶段 4 会整合)

---

## 五、环境与验证备忘

- **dev/build 命令**:`npm run dev`(端口 3001)/ `npm run build` / `npm run validate-translations`
- **node 环境**:`.nvmrc` 指定 node 22。当前默认 shell 的 PATH **未加载 nvm**,需先 `nvm use` 或走 nvm 激活后的 shell。若 agent 跑 `npm` 报 `command not found`,先 `source nvm` 的初始化脚本。
- **build 验证留待环境就绪**:阶段 1 的 en 改动尚未跑 build,因当前 shell 无 npm。template 守卫已人工核对与字段名一致。

---

## 六、风险与回滚

- 每阶段独立 commit,任一阶段出问题 `git revert` 单步回滚
- 阶段 1-2(内容)纯 locale 增量,零代码风险
- 阶段 3(拆组件)最大风险:动画定时器跨组件迁移 → 逐页验证 `onUnmounted`
- 阶段 4(CSS)中等风险:靠"先全量拷贝再删旧"保证可逐 selector 比对

---

## 七、待 Ken 决策的卡点

1. **阶段 1 英文草稿审核**(尤其 GO 的 Drop 7 阶段拆分、公司页角色清单准确性)— 审完才同步中英繁
2. **阶段 5 删 `archive/` 前二次确认**
