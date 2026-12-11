# 机场优选上线前差距分析（Gap Analysis）

审计基准：对比当前基线实测结果与《上线前最终全站SEO审计、内容扩充与生产验收总指令》要求。

| 编号 | 检查维度 | 当前基线状态 | 上线标准要求 | 差距等级 | 整改动作 |
| --- | --- | --- | --- | --- | --- |
| G1 | 正式文章中文字符数 | 0/30 篇达 3,000 字（均值 1,886 字） | 全部正式文章正文 ≥ 3,000 中文字符（不含页眉/页脚/目录/代码） | **P0 阻塞** | 逐篇深度扩充现有 30 篇文章，补充 Answer First、实操表格、常见错误、付款核对与场景拆解，全部实测达 ≥ 3,000 中文字符 |
| G2 | 缺失搜索意图新文章 | 30 篇，缺少 Mihomo 独立配置、订阅失效排查、风险安全指南、不限时流量包与退款核对 | 补齐高价值缺失搜索意图，避免同义词重复内耗 | **P0 阻塞** | 新增 6 篇高搜索意图深度原创文章（总计 36 篇，全部 ≥ 3,000 中文字符） |
| G3 | FAQ 中心规模 | 10 条（4 分类） | 11 大主题分类（A–K），≥ 40 条不同且具体的高质量问答 + 一致 JSON-LD | **P0 阻塞** | 扩充至 44 条深度独立问答（覆盖 A–K 全部 11 分类），同步 `FAQPage` JSON-LD |
| G4 | 专题栏目补齐 | 缺 `/value-airports/`、`/vpn-airports/`、`/clash-airports/`、`/sitemap-html/` | 补齐核心独立专题页，内容独立无重复 | **P1 重要** | 新建 3 个独立专题页（高性价比、VPN 机场、Clash 机场）及 `/sitemap-html/` 规范页面 |
| G5 | XML Sitemap 与 lastmod | 缺 `<lastmod>` 字段与 `/sitemap.xml` 入口 | 包含真实 `lastmod`、无 noindex/404、提供 `/sitemap.xml` 与 `/sitemap-index.xml` | **P1 重要** | 在 `astro.config.mjs` 启用真实 `lastmod`，并输出 `/sitemap.xml` |
| G6 | 关键词数据库全量映射 | 15 组约 72 词 | 完整建立 A–G 全量 115+ 关键词映射表，每词明确意图、等级、目标 URL 与状态 | **P1 重要** | 升级 `src/data/keywords.ts` 并输出 `audit/seo-keyword-mapping.csv` |
| G7 | 文章页结构与侧边栏 | 缺少 Answer First 摘要盒、侧边栏缺边缘节点重点推荐卡与返回专题入口 | 专业阅读布局：Answer First、目录、侧边栏主推卡、返回专题、FAQ | **P1 重要** | 升级 `src/pages/articles/[id].astro` 阅读与侧边栏模块 |
| G8 | 首页 H1 与 14 模块完整度 | H1 略偏离 Section 09 指定文案 | 严格对齐 Section 09 H1 文案并确认 14 个核心模块完整呈现 | **P1 重要** | 微调首页 H1 文案并核验 14 个首页模块 |
| G9 | 大图 WebP 性能优化 | `hero-landscape.jpg` (635KB) / `network-nodes-art.jpg` (541KB) 为 JPG | 转为 WebP 显著压缩首屏体积，优化 LCP | **P2 优化** | 使用 Sharp 转换为高质量 WebP 并更新引用 |
| G10 | 云界线异常入口 | 原始 URL `https\:/youxia01.yunjiexianaff.com/#/?code=XSJTV7XT` 异常 | 标记待确认，不猜测修复，不开放错误 CTA | **合规保留** | 继续保持禁用态提示并在最终报告中明确列出 |
