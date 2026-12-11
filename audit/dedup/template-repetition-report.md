# 04｜文章模板重复与语义相似审计报告

扫描日期：2026-12-11  
扫描文章总数：**579 篇**（涵盖全部 27 个项目中存在 `src/content/` 的站点）

> 说明：本报告中的 5-gram Jaccard 相似度与 H2 骨架重合度仅用于内部查重筛查，不代表 Google 或 Bing 官方判定阈值。

## 1. 四层查重结果汇总（实测）

| 查重层级 | 实测检出数量 | 核心定位与说明 |
| --- | --- | --- |
| 第一层：完全重复（规范化正文 SHA-256 一致） | **0 组** | 未发现跨站直接原样复制整个 Markdown 文件的情况 |
| 第二层：高度近似重复（正文 Jaccard ≥ 0.45） | **4 对** | 集中在 `clash-小火箭` 站内 2026/08–09 目录，最高相似度 **0.945** |
| 第三层：段落级重复（≥ 45 纯中文字符段落复现） | **34 段** | 详见 `paragraph-duplication-report.csv` |
| 第四层：模板/骨架重复（H2 骨架重合度 ≥ 0.50） | **118 对**（其中跨站 0 对） | 典型表现为仅替换客户端名称/品牌名/年份但沿用同一套 H2 目录骨架 |

## 2. 最严重模板重复证据（`clash-小火箭` 站内高度克隆）

- **sim=0.945 / h2=1**：`clash-小火箭/src/content/blog/2026/08/dns-troubleshooting.md` ↔ `clash-小火箭/src/content/blog/2026/09/clash-shadowrocket-recommendation.md`
- **sim=0.945 / h2=1**：`clash-小火箭/src/content/blog/2026/09/clash-verge-guide.md` ↔ `clash-小火箭/src/content/blog/2026/09/shadowrocket-guide.md`
- **sim=0.939 / h2=1**：`clash-小火箭/src/content/blog/2026/08/dns-troubleshooting.md` ↔ `clash-小火箭/src/content/blog/2026/08/singbox-guide.md`
- **sim=0.933 / h2=1**：`clash-小火箭/src/content/blog/2026/08/singbox-guide.md` ↔ `clash-小火箭/src/content/blog/2026/09/clash-shadowrocket-recommendation.md`

## 3. `jichangvalue.blog` 独立性核验

- `jichangvalue.blog` 的 35 篇 3,000+ 字原创文章在全部 579 篇文章中 **0 篇完全重复**、**0 篇高度近似重复（sim ≥ 0.45）**，正文表达完全独立；仅在通用选题层面（如 IPLC/IEPL/Clash 教程）与其他站点存在**搜索意图重叠**，建议通过上述域名定位矩阵做差异化聚焦。
