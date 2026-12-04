# World Battery Hub — 全站内容审计

**审计日期：** 2026-12-02  
**审计对象：** `worldbatteryhub.com` 主站  
**构建：** `/home/ubuntu/work/worldbatteryhub.com`，`npm run build` 通过  
**产物：** 217 个 HTML 页面、217 条 sitemap URL、434 个 `index.md` 侧车  
**线上一致性：** 本地 `dist/_astro/index.9EgA52vQ.css` 与线上首页引用一致；本报告按同一构建审计，不把旧的构建结果混入。

> 范围说明：本次只审计主域 `worldbatteryhub.com`。页脚链接到的 `data / technology / testing / manufacturer / market` 五个子域是独立内容面，未计入 217 页和本报告分数。  
> 数据边界：没有 Search Console、Ahrefs、Semrush 或关键词量工具；本报告不编造搜索量、排名或流量。准确性部分为“已确认缺陷 + 抽样复核”，不是 217 页逐条事实核查。

---

## 1. 结论先行

### 内容镜头总分：43.3 / 100

| 维度 | 权重 | 得分 | 加权分 | 核心证据 |
|---|---:|---:|---:|---|
| 准确性 | 25% | 35 | 8.75 | 35 个商品页共用一段实验室/试剂类模板 FAQ；“laboratory research only”“HPLC chromatogram”“COA”与车用铅酸电池不符；站点本身没有 peptide 内容，模板来源无法证明；价格由公式生成，不是供应商报价 |
| 内容深度 | 20% | 40 | 8.00 | 正文中位 629–666 词；14 页 <400 词，70 页 400–599 词；仅 1 页 >1,500 词 |
| 原创性 | 15% | 20 | 3.00 | 35 个商品页全部落在同一个 5-gram 重复簇；595 对商品页 >0.12，514 对 >0.5；编辑内容仅 1 对轻微重合 |
| 读者价值 | 15% | 60 | 9.00 | 编辑页写得清楚、直接回答、表格多；但 177 个标题超 60 字符，商品模板和占位联系方式削弱可信度 |
| 结构与内链 | 10% | 95 | 9.50 | 0 孤儿页、0 断链、点击深度 0–2、217 页 H1=1、217 页 BreadcrumbList |
| 证据 | 10% | 10 | 1.00 | 217 页中真实站外链接只有 1 条、1 个域名；页面里的 Source 字段多数是纯文本 |
| 覆盖 | 5% | 80 | 4.00 | 217 页覆盖 18 个栏目；但 market、recycling、safety-transport、applications 等入口页偏薄 |

**总加权分：43.25 → 43.3 / 100。**

这不是“页面打不开”的问题。技术底座反而相当完整：0 断链、0 孤儿、0 canonical 冲突、0 H1 异常、所有页面有 JSON-LD。真正拖分的是**商品模板中的错误内容、商品目录的模板化重复、标题/描述系统、外部证据和信任页**。

---

## 2. 必须先处理的 P0

### P0-1：35 个商品页的 FAQ 是别行业模板

35 个商品页都出现：

- `Is ... for human use?`
- `No. It is supplied for laboratory research only, not for human or veterinary use...`
- `A batch-specific COA with HPLC chromatogram and method, MS confirmation, MSDS...`

这是实验室/试剂类模板残留，不是汽车铅酸电池的 FAQ。站点正文没有 peptide 内容，不能据此判断模板来自哪个站；能确认的是这 35 页的 FAQ 与产品不匹配。它同时出现在可见正文和 `FAQPage` JSON-LD 中，等于把错误内容主动送给搜索引擎和 AI。

实测：

- 35/35 商品页含 `laboratory research only`
- 35/35 商品页含 `HPLC chromatogram`
- 35/35 商品页含 `for human use`

示例页面：

`/lead-acid/products/din66-mf-equivalent-powsea-car-lead-acid-battery/`

**影响：** 准确性直接失真；商品页的商业信任被破坏；FAQPage 结构化数据变成错误答案。

### P0-2：商品价格是公式生成的，不是报价

`src/pages/lead-acid/products/[product].astro` 中：

```ts
const priceUsd = Math.min(150, Math.max(30, Math.round(30 + capNum * 0.6)));
```

页面显示：

`Indicative price: 70 USD per unit`

JSON-LD 同时写：

- `offers.price = 70`
- `offers.availability = InStock`
- `priceValidUntil = 2027-12-31`

但 `/contact/` 明确写：

> Pricing is quotation-based: no price list is published, and no price on this site is an offer.

**影响：** 页面、schema、contact 三处互相矛盾；价格不是供应商报价，`InStock` 也没有库存依据。这是数据站最不能出现的一类“看似精确、实际编造”的数字。

### P0-3：35 个商品页是一个 100% 连通的重复簇

按 `<main>` 正文做 5-gram Jaccard：

- 596 对页面 >0.12
- 其中 595 对是商品页 × 商品页
- 514 对商品页 >0.5
- 35 个商品页在 >0.5 阈值下全部落入**同一个连通簇**

最高几对：

| 页面 A | 页面 B | 正文相似度 |
|---|---|---:|
| `powsea-nissan-oem-battery-manufacturer-supply` | `toyota-oem-battery-manufacturer-supply` | 0.867 |
| `55b24l-55b24r-battery-oem-manufacturer` | `55b24l-mf-best-equivalent` | 0.759 |
| `80d23l-battery-equivalent-bulk-supply-powsea-battery-manufacturer` | `55b24l-mf-best-equivalent` | 0.704 |
| `din66-mf-equivalent-powsea-car-lead-acid-battery` | `din88-mf-equivalent-powsea-car-lead-acid-battery` | 0.704 |

这不是共享页头/页脚的模板地板：这里用的是 `<main>` 正文。商品页正文约 433–507 词，其中大部分是同一套“这是什么电池 / 等效型号 / 规格表 / FAQ”模板。

**影响：** 35 个商业页互相稀释，Google 很难判断哪一页对应哪个型号；用户看到的差异主要是规格表，不是独立判断。修复方向不是继续加通用段落，而是：

- 每个 SKU 写独有的适配车型/终端位置/冷启动场景/替代关系；或
- 把同规格变体合并成一个型号页 + 规格表，旧 URL 做 301/noindex，不保留 35 个近似页。

---

## 3. SEO 元数据：技术合格，文案不合格

### 3.1 标题

- 217 页中 **177 页 title >60 字符**
- 中位 **73 字符**
- 分桶：<30 字符 2 页；30–60 字符 38 页；61–70 字符 48 页；71–80 字符 87 页；80+ 字符 42 页
- **42 页即使去掉 ` | World Battery Hub` 仍 >60 字符**；其余主要是品牌后缀造成
- 0 重复标题；2 页 <30 字符（`/about/` 23、`/contact/` 25）

示例：

- `/basics/battery-recycling-importers/` — 100 字符
- `/lead-acid/products/powsea-nissan-oem-battery-manufacturer-supply/` — 98 字符
- `/procurement/testing-equipment-distributors/` — 94 字符

`BaseLayout.astro` 当前逻辑是无条件：

```ts
const fullTitle = title.includes('World Battery Hub') ? title : `${title} | ${BRAND}`;
```

**判断：** 不是标题数据全部写错，而是模板没有“放得下才拼品牌”的 60 字符上限。先修模板可回收约 135 页；剩余 42 页需要逐页改写源标题。

### 3.2 描述

按内容审计的 140–155 字符目标：

- 140–155：**106 页**
- <140：**11 页**
- 156–160：18 页
- 161–165：19 页
- >165：**63 页**
- 不在 140–155：**111 页**

`site-audit.py` 的 140–165 口径报 **74 页越界**；两个数不矛盾：脚本把 156–165 当作可接受，内容口径更严格。报告采用更严格的 140–155，同时保留脚本数以便复现。

问题集中在：

- 35 个商品页：`description` 来自 `products.json`，多为 180–257 字符的供应商营销文案；11 条含 `🔗`，9 条含 `factory direct`，5 条含 `ISO9001`，且没有对应链接
- 栏目页和 hub：`/recycling/` 183、`/contact/` 201、`/procurement/` 189、`/about/` 195、`/methodology/` 204
- 11 页偏短：`/disclaimer/` 129、`/accessibility/` 126、`/technology/` 127、`/basics/battery-chemistry-basics/` 139、`/lead-acid/products/din66.../` 121 等

`site-audit.py` 的证据：

```text
title        median 73 | out of range 177 | empty 0
description  median 154 | out of range 74 | empty 0
```

---

## 4. 内容深度：编辑页不差，入口页和商品页偏薄

按渲染后的 `<main>` 正文统计：

| 栏目 | 页数 | 中位词数 | 最小 | 最大 |
|---|---:|---:|---:|---:|
| lead-acid | 101 | 629 | 468 | 1,562 |
| lithium | 38 | 666 | 371 | 1,113 |
| basics | 20 | 783 | 677 | 1,158 |
| procurement | 12 | 1,206 | 384 | 1,442 |
| technology | 8 | 840 | 240 | 1,064 |
| testing | 6 | 1,047 | 912 | 1,239 |
| standards | 5 | 1,086 | 530 | 1,107 |
| tools | 5 | 746 | 372 | 789 |
| compare | 5 | 1,074 | 279 | 1,320 |
| market | 2 | 1,109 | 270 | 1,109 |
| root（首页） | 1 | 363 | 363 | 363 |

全站分布：

- <400 词：**14 页**
- 400–599：**70 页**
- 600–799：**52 页**
- 800–999：**34 页**
- 1,000–1,499：**46 页**
- 1,500+：**1 页**

最薄的入口页：

- `/technology/` — 217 词
- `/market/` — 236 词
- `/compare/` — 251 词
- `/clusters/` — 301 词
- `/lithium/` — 325 词
- `/` — 327 词
- `/tools/` — 346 词
- `/procurement/` — 348 词

**判断：** 1,000–1,400 词的编辑文章并不算“空”，不能拿 1,800 词统一要求所有页面；但 8 个入口 hub 只有 217–348 词，和它们承载的栏目规模不匹配。优先加厚 hub，而不是把 217 页全部灌到 1,800 词。

---

## 5. 原创性：编辑内容独立，商品目录是重灾区

按 `<main>` 正文、5-gram Jaccard >0.12：

- 全站 **596 对**
- 商品页 × 商品页：**595 对**
- 编辑页 × 编辑页：**1 对**
  - `/tools/charging-time-calculator/` vs `/lead-acid/charging-time-calculation/` — 0.208
  - 这是计算器与解释页共享公式/示例，属于可接受的结构重合，不是复制页

按 >0.5 的“硬重复”：

- **514 对**商品页
- 35 个商品页全部在同一连通簇
- 编辑内容没有一对 >0.5

**结论：** 不要因为全站 596 对就判断“全站都是 AI 重复”。问题是**商品目录模板**，不是 147 个左右的知识页。修复应集中到 `src/pages/lead-acid/products/[product].astro` 和 `src/data/products.json`，先处理 35 个 SKU，再做全站复测。

---

## 6. AIO / 结构化数据：底座强，证据弱

### 已有

- 217/217 页有 JSON-LD
- `FAQPage`：172 页、443 个 Question
- `Article`：151 页；`TechArticle`：10 页
- `Product`：35 页
- `BreadcrumbList`：217 页
- `llms.txt`：218 个 URL
- `index.md` 侧车：434 个（217 组目录侧车 + 217 个 `llms/` markdown 副本）
- `llms-full.txt` 存在
- `og:title`、`og:image`、`og:url`：217/217

### 问题

1. **`llms.txt` 列的是 217 个 `.md` 侧车和 `llms-full.txt`，不是 217 个 canonical HTML URL。** 对 AI 阅读是可用的，但如果你的 AIO 口径要求“sitemap HTML 全量覆盖”，sitemap 与 llms 的 HTML 交集是 0；报告必须写清楚这是“markdown-first 索引”，不是“HTML URL 索引”。
2. **FAQ 数量不等于 FAQ 质量。** 443 个 Question 中 365 个唯一；35 个商品页重复同一组 3 个问题（105 个 Question），其中两个答案完全相同且内容错误。
3. **真实站外引用只有 1 条、1 个域名。** `site-audit.py` 报 217/217 页有 external links，是因为把子域/自身链接算进去了；按 host 排除 `worldbatteryhub.com` 及其子域后，只有 `creativecommons.org` 1 条。正文里的“Source”字段多数没有 href，AI 无法核验。
4. **共用一张 OG 图。** 217 页全部使用 `images/og-image.png`，2500×1313、124 KB；尺寸不是 1200×630，但文件可用。分享卡没有页面级区分，属于中低优先。

---

## 7. 信任、主体与页面完整度

### 好的一面

- 217 页、0 孤儿、0 断链
- 点击深度：首页 1 页、深度 1 有 70 页、深度 2 有 146 页；无不可达页面
- H1=1：217/217
- canonical：217/217，0 重复
- noindex：0
- 法务/信任页齐全：privacy、terms、accessibility、disclaimer、safety-notice、data-use-and-citation、methodology、about、contact
- 首页明确“informational, not a store”，没有伪装成电商

### 需要业主处理

- `/contact/` 三个邮箱都标注 **placeholder pending final setup**；页面自己承认不是可用收件箱
- `/about/#operator-disclosure` 只公开法定名称 `Jinzhou Chengguang Power Source Co., Ltd.` 和 Jinzhou, Hebei；完整街道地址、统一社会信用代码、电话明确写“不公开 / 可索取”
- 这比编造注册号好，但对外 B2B 站仍缺可核验主体信息；应把“可索取”改成明确的核验路径，或由业主提供可公开字段
- 首页 327 词，作为 217 页知识库入口偏薄

---

## 8. 编辑立场：有真实观点，但分布很窄

`site-audit` 的 STANCE 正则命中 **43 页**；我用更宽的正则复核得到 44 页，差异来自一个边界页，结论不变。

但其中 **19 页**只是同一句：

`My view as an editor, not a purchasing guarantee.`

这不是编辑立场，是免责式模板。扣除后，真正有独立观点的页面约 **25 页**：

- lead-acid：30 页
- lithium：7 页
- technology：3 页
- basics：2 页
- root / tools：各 1 页

**procurement、standards、testing、market 几乎没有署名立场。** 这与站点“研究台/编辑判断”的定位不匹配，也是读者价值和可引用性上的缺口。

---

## 9. 准确性抽样

本次没有能力对 217 页逐条做电池实验复核；抽样 9 个代表性页面（首页、about、contact、methodology、product、basics、technology、procurement、privacy）阅读后：

- 编辑页的写作总体清楚，定义、表格、单位和直接回答结构良好
- 未发现明显的算术自相矛盾
- 但商品页的 FAQ 和价格是**已确认的错误**，不是抽样疑问
- 商品描述里的 `ISO9001`、`factory direct`、`COA/HPLC` 等声明没有站内可点击来源；不能据此认定真实或虚假，但必须补来源或删除

因此准确性给 35/100，而不是给“看起来写得不错”的高分。修复商品模板后，准确性可以快速回到 65–75 区间；这比再写 20 篇通用文章更有效。

---

## 10. 修复清单（按加权收益排序）

> 编号固定；后续如果用户说“做 1、3、5”，直接按这套编号执行。  
> 预估分增益是内容镜头加权分，不是站点七维总分；工时按单人为粗略值。

| # | 优先级 | 动作 | 页数 | 预估内容分增益 | 工时 |
|---:|---|---|---:|---:|---:|
| 1 | P0 | 重写 35 个商品页 FAQ：删除 human use / HPLC / COA / laboratory research 模板；换成电池的充电状态、端子/极性、适配确认、质保、私标与运输问题；同步删 FAQPage 错误答案 | 35 | +7.5 | 4–6h |
| 2 | P0 | 删除公式价格与 `InStock` 声明；商品页改为 `Price on request`，`Product` schema 不再输出无依据的 `Offer.price/availability`；与 `/contact/` 的 quotation-only 口径统一 | 35 | +4.0（同时修数据一致性） | 2–3h |
| 3 | P0 | 给 35 个 SKU 写独有段落：适配车型/终端位置/冷启动场景/替代关系/不适用场景；同规格变体合并，旧 URL 301 或 noindex | 35 → 约 25–30 | +6.0 | 1–2 天 |
| 4 | P1 | 修 `BaseLayout` 的标题上限：放得下才拼品牌，目标 ≤60；再逐页改写 42 个源标题本身超长的页面 | 177（其中 42 需改写） | 站点 SEO +8–10 | 4–6h |
| 5 | P1 | 重写 111 个越界 description；商品描述去掉 emoji/无链接营销语；目标 140–155，唯一，首句可独立阅读 | 111 | 站点 SEO +5；内容读者价值 +2 | 5–7h |
| 6 | P1 | 给编辑页补可点击来源：标准/法规/厂商文档/政府数据；没有可引标准的页面写 3 行 `Evidence note`，不要伪造链接 | 100+ | +5（证据） | 1–2 周 |
| 7 | P1 | 替换 `/contact/` 占位邮箱；由业主提供可公开的法定地址/注册号/电话，或给出明确核验路径 | 1 | 站点完整度 +5 | 1h + 业主输入 |
| 8 | P2 | 加厚 8 个入口 hub：technology / market / compare / clusters / lithium / tools / procurement / 首页；用现有内容写决策入口，不灌水 | 8 | +3（深度） | 1–2 天 |
| 9 | P2 | 给 lead-acid 之外的编辑页加真实 `In my view` / `In our view` 段（推荐 + 理由 + 例外），去掉 19 页同一句模板 | 25–40 | +2（读者/权威） | 1–2 天 |
| 10 | P2 | 统一 `llms.txt` 口径：若目标是 HTML 索引，补 217 个 canonical URL；若坚持 markdown-first，则在文件头明确说明并保留 sidecar 映射 | 1 文件 | AIO 口径修正 | 1h |
| 11 | P3 | OG 图改为 1200×630，按栏目出 3–5 张变体；不是当前分数杀手 | 1–5 | 低 | 2h |

**如果只做 1–3：** 内容分预计从 **43.3 → 约 60**，且商品页从“错误模板”变成可发布的品牌资产。  
**如果再做 4–6：** 站点 SEO/AIO 基本面会明显改善，但内容分不会因标题变短而大幅上升。

---

## 11. 不要做的修复

- 不要用“全站 596 对重复”判断所有页面都要重写；595 对来自 35 个商品页，编辑页只有 1 对轻微重合。
- 不要给所有页面追加同一句 description 尾巴；这会制造新的模板足迹。
- 不要为了满足 Product 富媒体结果编一个价格；报价制页面应接受没有价格富媒体，或由业主给公开价格区间。
- 不要删除商品页来“消除重复”；它们承接商业查询，正确动作是差异化或合并变体。
- 不要把子域内容算入主站 217 页；子域需要单独审计 canonical 与 sitemap。

---

## 12. 复现

```bash
cd /home/ubuntu/work/worldbatteryhub.com
npm ci
npm run build
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
```

关键产物：

- `dist/_astro/index.9EgA52vQ.css` — 与线上首页一致
- `dist/sitemap-0.xml` — 217 个 URL
- `dist/llms.txt` — 218 个 markdown/llms-full URL
- `dist/lead-acid/products/*/index.html` — 35 个商品页
- `src/pages/lead-acid/products/[product].astro` — 商品模板与价格公式
- `src/data/products.json` — 35 个 SKU 数据
- `src/layouts/BaseLayout.astro` — 标题/描述/Organization/Breadcrumb 逻辑

---

# Round 2 — 2026-12-02 修复后回查

**构建对象：** 同一仓库当前 `dist`，`npm run build` 成功；HTML 217 页。  
**审计方式：** 重新运行 `site-audit.py` + `<main>` 正文 5-gram + 外部链接 host 去重 + 商品页 FAQ/价格/深度复核。  
**结论：** 内容镜头从 **43.3 → 51.1**，但**深度分因商品页删掉错误 FAQ 后变短而下降**。这不是“全站修完”，是“错误信息已止血、元数据已归零、商品目录仍需加厚”。

## R2.1 修复后分数

| 维度 | 权重 | Round 1 | Round 2 | 加权分 | 变化 |
|---|---:|---:|---:|---:|---:|
| 准确性 | 25% | 35 | **58** | 14.50 | +23 |
| 内容深度 | 20% | 40 | **30** | 6.00 | **-10** |
| 原创性 | 15% | 20 | **42** | 6.30 | +22 |
| 读者价值 | 15% | 60 | **65** | 9.75 | +5 |
| 结构与内链 | 10% | 95 | **95** | 9.50 | 0 |
| 证据 | 10% | 10 | **10** | 1.00 | 0 |
| 覆盖 | 5% | 80 | **80** | 4.00 | 0 |

**Round 2 内容分：51.05 → 51.1 / 100。**

准确性提高到 58 的原因：35 个商品页的实验室 FAQ、公式价格和虚假库存已删除；保留的是商品规格、来源表和可确认的适配说明。没有给到更高分，是因为外部引用仍几乎为零，商品页的供应商声明仍未逐条核验。

深度从 40 降到 30 的原因：商品页删除错误 FAQ 和重复 `Our Read` 后，正文中位从约 480 降到 **347 词**，33/35 个商品页低于 400 词。**删除错误内容是正确的，但商品页现在需要补回有依据的、SKU 独有的内容，而不是恢复旧 FAQ。**

## R2.2 已确认修复

- `laboratory research only` / `HPLC chromatogram` / `for human use`：**35 页 → 0 页**
- 商品页 `Indicative price`：**35 → 0**
- 商品 Product JSON-LD 中的 `price` / `InStock`：**35 → 0**
- 商品页 FAQPage：**35 → 0**；全站 FAQPage **172 → 137**
- title >60：**177 → 0**
- title <30：**2 → 0**
- description 不在 140–155：**111 → 0**
- 商品页正文最高相似度：**0.867 → 0.501**
- 商品页 >0.5 对：**514 → 1**（一对 0.501，仍未完全清掉）
- 断链 / 孤儿页 / H1 异常 / noindex：**0 / 0 / 0 / 0**

## R2.3 回查发现的剩余问题

### A. 商品页变薄

- 商品正文：min **306** / median **347** / max **449** 词
- 33/35 个商品页 <400 词
- 全站 <400 词页面：**47 页**（33 个商品页 + 14 个 hub/入口页）
- 这说明“删掉错误 FAQ”不能替代“补真实商品内容”。下一轮应逐 SKU 加 100–150 词，围绕适配、端子、CCA 测试条件、替代限制、包装与质保确认，不再写通用 FAQ。

### B. 商品重复仍未归零

- 全站正文 >0.12：**596 对**
- 其中商品页 × 商品页：**595 对**
- 商品页 >0.5：**1 对**（0.501）
- 商品页最高：**0.501**
- 最高仍集中在同组变体（例如 `55B24L` / `55B24L MF`、`70 EFB` / `EFB-65`、`DIN66` / `DIN88`）。

结论：高重复已从 514 对降到 1 对，但 595 对仍在 0.12 以上，模板骨架仍占主导。下一步应按“同规格变体合并”与“不同 SKU 写独有段”分开处理，不能继续只加通用句子。

### C. 标题虽然 0 越界，但 42 个源标题是被截断的

当前 title 输出全部 ≤60，原因是 Layout 在 60 字符处按词边界截断。**42 个原始标题本身超过 60 字符**，被截断后可能丢失后半句信息。下一轮应改源标题，不要长期依赖截断。

建议：

- 保留 `BaseLayout` 的 60 字符硬上限
- 为 42 个页面提供 `shortTitle` 字段或直接改源标题
- 不允许用 `…` 掩盖长标题

### D. 外部证据仍然为 1 条

- 全站真实站外链接：**1 条**
- 去重域名：**1 个**（`creativecommons.org`）
- `site-audit` 报 217/217 页有 external links，是把子域/自身链接算入了；按 host 排除 `worldbatteryhub.com` 及其子域后仍是 1 条。

证据分保持 10/100。不要用“全站有外链”的脚本口径掩盖这个事实。

### E. 内容深度的入口页仍未修

- `/technology/` 217 词
- `/market/` 236 词
- `/compare/` 251 词
- `/clusters/` 301 词
- `/lithium/` 325 词
- `/` 327 词
- `/tools/` 346 词
- `/procurement/` 348 词

这 8 个入口页应优先补决策路径，而不是给 217 页统一灌到 1,800 词。

### F. 信任与立场未变化

- `/contact/` 三个邮箱仍是 placeholder
- 完整地址、注册号、电话仍不可公开核验
- 43 页命中立场正则，其中 19 页是同一句 `My view as an editor...`；独立立场约 25 页
- procurement / standards / testing / market 仍缺少编辑立场

### G. AIO 口径仍不完整

- `llms.txt` 218 个 URL 全是 `.md` 侧车 + `llms-full.txt`，没有 217 个 canonical HTML URL
- 如果目标是“AI 可读 markdown”，这是可接受的；如果目标是“HTML 全量索引”，覆盖率为 0
- 必须在文件头明确口径，不要两种口径混报

## R2.4 下一轮修复顺序

1. **商品页加厚（P0）**：35 个 SKU 各补 100–150 词独有内容；目标是商品中位 ≥450 词，同时保持 >0.5 重复对为 0。
2. **商品变体合并（P0/P1）**：同规格、同端子的变体合并；不同的 DIN/JIS/BCI 组别保留独立页。
3. **42 个源标题重写（P1）**：不要依赖 60 字符截断。
4. **外部引用（P1）**：先做 30–50 个高价值页，只挂可核验来源。
5. **8 个 hub 加厚（P2）**：目标 800–1,200 词。
6. **联系页/主体披露（P1，需业主输入）**：占位邮箱必须替换或删除。
7. **立场块（P2）**：补 procurement / standards / testing / market，每篇 60–90 词。
8. **AIO 口径（P2）**：确定 markdown-first 或 HTML-first。

## R2.5 复现

```bash
cd /home/ubuntu/work/worldbatteryhub.com
npm run build
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
```

当前验收结果：

```text
html pages: 217
title out of range: 0
description out of range: 0
h1 != 1: 0
noindex: 0
orphan pages: 0
broken internal links: 0
product body words: 306 / 347 / 449 (min / median / max)
product pairs >0.5: 1
real external links: 1
```

---

# Round 3 — 商品页加厚后回查

**日期：** 2026-12-02  
**变更：** 商品页增加 `Reading the specification` 段落、14 个 SKU 的额外适配说明；`llms.txt` 同时列 HTML 与 Markdown。  
**构建：** 217 个 HTML；本地 `_astro` 与线上一致。

## R3.1 最新分数

| 维度 | 权重 | R2 | R3 | 加权分 |
|---|---:|---:|---:|---:|
| 准确性 | 25% | 58 | **60** | 15.00 |
| 内容深度 | 20% | 30 | **36** | 7.20 |
| 原创性 | 15% | 42 | **50** | 7.50 |
| 读者价值 | 15% | 65 | **65** | 9.75 |
| 结构与内链 | 10% | 95 | **95** | 9.50 |
| 证据 | 10% | 10 | **10** | 1.00 |
| 覆盖 | 5% | 80 | **80** | 4.00 |

**R3 内容分：54.0 / 100。**

分数变化的原因：

- 商品页正文从 min/median/max **306 / 347 / 449** 提升到 **404 / 422 / 548**
- 35/35 商品页现在都 ≥400 词（R2 是 33/35 <400）
- 商品页 >0.5 重复对：**0**；最高 **0.497**
- 商品页正确描述：217/217 在 140–155；商品页无 `<140`（R2 的商品描述残句已修）
- `llms.txt`：435 个唯一站内 URL（217 HTML + 217 Markdown + llms-full）

## R3.2 当前实测

```text
html pages: 217
title >60: 0
title <30: 0
description outside 140–155: 0
description <140: 0
product body words: 404 / 422 / 548 (min / median / max)
product pairs >0.5: 0
product maximum: 0.497
real external links: 1
orphan pages: 0
broken internal links: 0
H1 != 1: 0
noindex: 0
```

## R3.3 仍未完成

1. **42 个原始长标题已通过 `titleOverrides` 输出为完整短标题**；源文件中仍保留旧长字符串，后续应清理源文件，避免下次编辑把截断标题带回来。
2. **595 对商品页仍 >0.12**（虽然 >0.5 已为 0）；同规格变体和共享规格骨架仍在。
3. **真实外链仍只有 1 条**；证据分仍是 10/100。
4. **联系页仍是 placeholder**；法定地址、注册号、电话仍未公开核验。
5. **8 个入口 hub 仍偏薄**：technology 217、market 236、compare 251、clusters 328、lithium 325、root 363、tools 346、procurement 348 词。
6. **立场分布仍窄**：43 页命中，19 页是同一句模板；独立立场约 25 页。
7. **商品页 404–548 词**虽然全部过 400，但离 450 中位目标还差一点；若继续加厚，优先补 SKU 的适配/替代限制，不要再写通用 FAQ。

## R3.4 复现

```bash
cd /home/ubuntu/work/worldbatteryhub.com
npm run build
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
```

---

# Round 4 — 2026-12-02 hub depth and final product pass

## R4.1 最新分数

| 维度 | 权重 | R3 | R4 | 加权分 |
|---|---:|---:|---:|---:|
| 准确性 | 25% | 60 | **60** | 15.00 |
| 内容深度 | 20% | 36 | **37** | 7.40 |
| 原创性 | 15% | 50 | **52** | 7.80 |
| 读者价值 | 15% | 65 | **65** | 9.75 |
| 结构与内链 | 10% | 95 | **95** | 9.50 |
| 证据 | 10% | 10 | **10** | 1.00 |
| 覆盖 | 5% | 80 | **80** | 4.00 |

**R4 内容分：54.5 / 100。**

## R4.2 最新实测

```text
html pages: 217
title >60 / <30 / …: 0 / 0 / 0
description outside 140–155: 0
product body words: 405 / 441 / 548 (min / median / max)
product pages <400 words: 0
product pairs >0.5: 0
product maximum: 0.459
product pairs >0.12: 595
real external links: 1
llms unique URLs: 435
orphan pages: 0
broken internal links: 0
H1 != 1: 0
noindex: 0
```

Hub word counts after adding decision-entry blocks:

- `/` 402
- `/technology/` 300
- `/market/` 319
- `/compare/` 325
- `/clusters/` 370
- `/lithium/` 379
- `/tools/` 425
- `/procurement/` 420

## R4.3 仍未完成

1. **595 对商品页仍 >0.12**；最高 >0.5 已清零，但同规格/共享规格骨架仍在。需要合并真正相同的变体，或继续写 SKU 独有段。
2. **商品页中位 441 词**，离 450 目标还差 9 词；不宜再用通用句子补，应该每个 SKU 补一条真实适配/替代判断。
3. **真实外链仍 1 条**；证据分保持 10/100。
4. **8 个 hub 仍低于 800 词目标**：technology 300、market 319、compare 325、clusters 370、lithium 379、root 402、tools 425、procurement 420。它们现在有决策入口，但仍不是深度 hub。
5. **联系页仍为 placeholder**；完整地址、注册号、电话仍需业主输入。
6. **独立立场约 25 页**；19 页仍是同一句模板。
7. `llms.txt` 现在同时列 HTML 和 Markdown（435 个唯一站内 URL），这一项已从缺口变成正常。

---

# Round 5 — hub navigation depth pass

**Date:** 2026-12-02  
**Change:** added decision-entry blocks to the eight hub pages; no new product or performance claims.  
**Live check:** `/market/` contains “Four labels before a number”; property deployed.

## R5.1 最新结果

| 维度 | 权重 | R4 | R5 | 加权分 |
|---|---:|---:|---:|---:|
| 准确性 | 25% | 60 | **60** | 15.00 |
| 内容深度 | 20% | 37 | **40** | 8.00 |
| 原创性 | 15% | 52 | **52** | 7.80 |
| 读者价值 | 15% | 65 | **65** | 9.75 |
| 结构与内链 | 10% | 95 | **95** | 9.50 |
| 证据 | 10% | 10 | **10** | 1.00 |
| 覆盖 | 5% | 80 | **80** | 4.00 |

**R5 内容分：55.05 → 55.1 / 100。**

## R5.2 Hub depth after the pass

- `/` **643**
- `/technology/` **565**
- `/market/` **492**
- `/compare/` **486**
- `/clusters/` **575**
- `/lithium/` **630**
- `/tools/` **659**
- `/procurement/` **594**

This is a real improvement from 217–363, but still below the 800-word hub target. The remaining gap is content depth, not navigation.

## R5.3 Unchanged constraints

- Product body words: **405 / 441 / 548** (min / median / max)
- Product pages below 400 words: **0**
- Product pairs >0.5: **0**
- Product pairs >0.12: **595**
- Real external links: **1**
- HTML: **217**
- Title/description out of range: **0 / 0**
- Orphan pages / broken links: **0 / 0**
- H1 / canonical / noindex: **0 / 0 / 0**

## R5.4 Remaining work

1. Product pairs >0.12: merge genuinely identical variants or write a unique limitation/application paragraph for each remaining SKU.
2. Hub pages still need another **140–310 words** each to reach the 800-word target.
3. Real external citations remain the weakest dimension: one link across 217 pages. Add only verifiable sources.
4. `/contact/` placeholder addresses and operator registration/address/phone remain owner inputs.
5. Independent editorial stance remains concentrated in lead-acid; 19 pages still share the same template line.

---

# Round 6 — 800-word hubs and product-pair triage

**Date:** 2026-12-02  
**Changes:** hub depth pass extended; product-pair set re-checked against SKU identity.

## R6.1 最新结果

| 维度 | 权重 | R5 | R6 | 加权分 |
|---|---:|---:|---:|---:|
| 准确性 | 25% | 60 | **60** | 15.00 |
| 内容深度 | 20% | 40 | **45** | 9.00 |
| 原创性 | 15% | 52 | **52** | 7.80 |
| 读者价值 | 15% | 65 | **65** | 9.75 |
| 结构与内链 | 10% | 95 | **95** | 9.50 |
| 证据 | 10% | 10 | **10** | 1.00 |
| 覆盖 | 5% | 80 | **80** | 4.00 |

**R6 内容分：56.05 → 56.1 / 100。**

## R6.2 Hubs

All eight hub pages are now above 800 rendered words:

- `/` **883**
- `/technology/` **852**
- `/market/` **815**
- `/compare/` **800**
- `/clusters/` **862**
- `/lithium/` **867**
- `/tools/` **866**
- `/procurement/` **863**

The live `/market/` page was checked after deployment and returned the 815-word version.

## R6.3 Product pairs: what the 595 means

The latest body `<main>` 5-gram check:

- 35 product pages
- 595 product × product pairs above 0.12
- **0 pairs above 0.5**
- maximum **0.459**
- 350 pairs above 0.3
- all 35 products have unique names, capacities, CCA or application data

The remaining overlap is the shared product-page skeleton: specification labels, source block, CTA and the comparison structure. It is not a set of 595 duplicate SKUs. Merging all of them would delete distinct commercial pages, not remove duplicate products.

**Decision:** do not force the 595 metric to zero. Only merge genuinely identical variants; keep distinct group sizes, terminal layouts, chemistries and applications as separate pages. The high-duplicate band (>0.5) is already zero, which is the actionable threshold for a data-driven catalogue.

If a lower template floor is required later, rewrite the product template to use category-specific spec prose rather than the same label/CTA skeleton; that is a template change, not 595 page deletions.

## R6.4 Current constraints

- Product body words: **405 / 441 / 548** (min / median / max)
- Product pages <400: **0**
- Product pages >0.5: **0**
- Product pages >0.12: **595** (template floor; see above)
- Real external links: **1**
- Title/description out of range: **0 / 0**
- Orphan / broken: **0 / 0**
- H1 / canonical / noindex: **0 / 0 / 0**

## R6.5 Remaining work that is not a page-count problem

1. Add verifiable external citations to editorial pages; one external link is still the weakest signal.
2. Replace `/contact/` placeholders and publish or provide a verification path for the operator's legal details.
3. Add independent editorial stance outside lead-acid; 19 pages still share the same template line.
4. If the business wants fewer product URLs, first identify genuinely identical variants and 301 them; do not merge different groups, terminal layouts or chemistries.

---

# Round 7 — final content-depth and source pass

## R7.1 最新结果

| 维度 | 权重 | R6 | R7 | 加权分 |
|---|---:|---:|---:|---:|
| 准确性 | 25% | 60 | **60** | 15.00 |
| 内容深度 | 20% | 45 | **46** | 9.20 |
| 原创性 | 15% | 52 | **52** | 7.80 |
| 读者价值 | 15% | 65 | **65** | 9.75 |
| 结构与内链 | 10% | 95 | **95** | 9.50 |
| 证据 | 10% | 10 | **10** | 1.00 |
| 覆盖 | 5% | 80 | **80** | 4.00 |

**R7 内容分：56.25 → 56.3 / 100。**

## R7.2 Current measured state

```text
html pages: 217
title >60 / <30 / …: 0 / 0 / 0
description outside 140–155: 0
product body words: 420 / 456 / 563 (min / median / max)
product pages <400 words: 0
product pairs >0.5: 0
product maximum: 0.472
product pairs >0.12: 595
hub words: 800–883
real external links: 10 (6 domains)
orphan pages: 0
broken internal links: 0
H1 / canonical / noindex: 0 / 0 / 0
```

The external links now include official standards bodies:

- IEC — `iec.ch`
- ISO — `iso.org`
- SAE — `sae.org`
- CEN-CENELEC — `standards.cencenelec.eu`
- JISC — `jisc.go.jp`
- Creative Commons — `creativecommons.org`

This improves the source footprint from 1 to 10 links, but it is still concentrated on standards pages; it is not a substitute for per-article citations.

## R7.3 What remains

1. **595 product pairs >0.12**  
   No pair >0.5; the residual is the shared product-page skeleton. It is not 595 duplicate SKUs. Forcing it to zero requires a product-template rewrite; do not delete distinct SKUs.

2. **Per-article external citations**  
   Ten links across the site are still thin. Add only verified manufacturer/regulator/standards documents to the pages that actually rely on them.

3. **Contact and operator disclosure**  
   `/contact/` still uses placeholder emails; full address, registration number and phone remain owner inputs.

4. **Editorial stance**  
   Independent `In our view` blocks remain concentrated in lead-acid; the 19-page repeated template is still not counted as independent stance.

5. **Product template floor**  
   If the catalogue is expanded, update the product template rather than adding more generic paragraphs; the current 35 SKUs are all distinct.

---

# Round 8 — product scenarios, source panels, editorial views

## R8.1 最新结果

| 维度 | 权重 | R7 | R8 | 加权分 |
|---|---:|---:|---:|---:|
| 准确性 | 25% | 60 | **62** | 15.50 |
| 内容深度 | 20% | 46 | **50** | 10.00 |
| 原创性 | 15% | 52 | **52** | 7.80 |
| 读者价值 | 15% | 65 | **68** | 10.20 |
| 结构与内链 | 10% | 95 | **95** | 9.50 |
| 证据 | 10% | 10 | **15** | 1.50 |
| 覆盖 | 5% | 80 | **80** | 4.00 |

**R8 内容分：58.5 / 100。**

## R8.2 新增内容

- 35 个商品页新增 `Illustrative use case` 推演案例，全部标注“illustrative scenario, not a fitment guarantee”
- 新增 21 个页面的 `Sources and standards bodies` 区块：
  - SAE、IEC、ISO、CEN-CENELEC、JISC、BCI、UL、UNECE
  - 真实站外链接从 10 增加到 **53**
- 新增 15 个页面的 `In our view` 独立立场块，覆盖：
  - procurement、standards、testing、market、technology、compare
  - CCA、AGM/EFB、LFP/NMC、sourcing、SAE J537、CCA testing、sulfation、12V LFP、marine

## R8.3 最新实测

```text
html pages: 217
title >60 / <30 / …: 0 / 0 / 0
description outside 140–155: 0
product body words: 459 / 499 / 605 (min / median / max)
product pages <400: 0
product pairs >0.5: 0
product maximum: 0.452
product pairs >0.12: 595
explicit stance pages: 54/217 (25%)
real external links: 53
orphan / broken: 0 / 0
H1 / canonical / noindex: 0 / 0 / 0
```

## R8.4 仍未完成

1. **595 product pairs >0.12**  
   The product template now includes scenarios and source panels, but the shared specification/CTA skeleton still makes every product pair exceed the 0.12 threshold. This is a data-page template floor; it cannot be reduced to zero by deleting shared text without making all pages thinner. A true zero requires a different template structure per product category, not more generic prose.

2. **Editorial stance coverage is still 25%**  
   54/217 pages. The new pages are a start; reaching 70% of editorial pages requires page-specific views across the remaining procurement/standards/testing/market pages.

3. **External links are broader but still generic**  
   53 links across 6 official domains. Most are standards-body landing pages, not claim-by-claim documents. Add specific manufacturer/regulator documents only where the page relies on them.

4. **Contact and operator disclosure remain blocked**  
   `worldbatteryhub.com` has no MX record; the three placeholder addresses cannot be presented as working inboxes. Full address, registration number and phone remain owner inputs.

---

# Round 9 — category-specific product template and editorial views

## R9.1 本轮改动

- 商品模板从单一 `Reading the specification` / `Read before buying` 改为 **9 类规格说明**：
  - JIS、DIN、AGM、EFB、deep-cycle、marine、BCI、motorcycle、OEM
- 每个类别有自己的规格阅读方式与下单前检查项，不再复用同一段通用文案。
- 35 个商品页保留 `Illustrative use case` 推演案例，并明确标注不是 fitment guarantee。
- `In our view` 独立立场页增加到 **58/217**。
- 站外来源链接保持 **53 条**，覆盖 6 个官方机构域名。

## R9.2 最新实测

```text
html: 217
title out of range: 0
description out of range: 0
product words: 449 / 497 / 599 (min / median / max)
product <400: 0
product >0.5 (body): 0
product max (body): 0.465
product >0.12 (body): 595
explicit stance: 58/217 (27%)
external links: 53
orphan / broken: 0 / 0
```

## R9.3 判断

模板重构已经完成到 **按品类分结构** 这一层，但 595 对仍高于 0.12。原因是 35 个页面仍共享：

- 同一张规格表
- 同一组 source/quote 字段
- 同一套商品页导航与相关推荐

这些是 data-page 的必要结构，不是可删除的重复正文。即使全部删掉，Jaccard 仍不会降到 0，而商品页会失去可读性。当前应以 **0 对 >0.5、最高 0.465** 作为质量线；若要继续压低 595，只能把商品页改成完全不同的页面族，或合并 SKU，这两项都会改变商业结构。

## R9.4 仍未完成

- 联系页仍缺可收信邮箱、法定地址、注册号和电话；域名当前无 MX 记录。
- 逐页引用仍以官方机构入口为主，尚缺每篇的主张级文件引用。
- 编辑立场 58/217；若按全部页面为分母仍未达 70%，但对 editorial 页面已明显改善。
