# 09｜精简可复用指令管理体系设计（减少 80%+ Prompt 长度）

为了彻底消除每次向 Antigravity 发送 4,000–6,000 字重复总指令的低效与规则冲突，建议将矩阵指令拆分为 **6 个轻量持久化资产文件**（平时只需维护在仓库或矩阵根目录，**每次对话只发第 6 份 `05_TASK_BRIEF.md`**）：

## 1. 六层文件分工

| 文件名 | 存放层级 | 职责边界 | 更新频率 |
| --- | --- | --- | --- |
| `00_GLOBAL_ENGINEERING_RULES.md` | 全矩阵共享（1 份） | 仅保存通用工程基线：Astro 5/TS、Pagefind、XML/HTML Sitemap（含 lastmod）、Robots、JSON-LD 规范、WebP/LCP、10 视口验收、禁止未经授权 Git/部署 | 极低（半年修订一次） |
| `01_SITE_DNA.md` | 单站独有（每站 1 份） | 该站专属定位、目标受众、唯一主推/排序规则、视觉色系与布局结构、固定 URL 规范、商业披露边界 | 建站定型后几乎不变 |
| `02_KEYWORD_OWNERSHIP.csv` | 全矩阵+单站视图 | 锁定该站唯一负责的核心词与长尾词，明确**禁止抢占矩阵内其他站点的 Primary 词** | 新增专题时微调 |
| `03_CONTENT_REGISTRY.csv` | 单站独有 | 记录已发布文章 URL、字数、搜索意图、更新时间，防止重复写同一选题 | 每次发新文自动脚本更新 |
| `04_PROVIDER_DATA.json` | 全矩阵共享事实源 | 仅存经核验的 12 家品牌客观事实（价格、流量、协议、Logo、核验后入口链接、待核验标记），**不含文案** | 品牌调价时同步一次 |
| `05_TASK_BRIEF.md` | **每次对话仅发这份（200–400 字）** | 只写：1）本轮新增目标；2）修改范围；3）验收标准；4）本轮禁止项；并声明「遵循本项目 `00`–`04` 规范文件」 | 每次任务临时编写 |

## 2. 以后给 Antigravity 下指令的标准精简模板（约 150 字即可替代 5,000 字）

```markdown
任务目标：为 jichangvalue.blog 新增 3 篇路由器（OpenClash / ShellCrash / PassWall）配置指南。
规则引用：严格遵循本仓库 00_GLOBAL_ENGINEERING_RULES.md、01_SITE_DNA.md、02_KEYWORD_OWNERSHIP.csv 与 04_PROVIDER_DATA.json。
范围与验收：仅新增 3 篇 3000+ 字原创文章并接入 /clash-tutorials/，通过 astro check、build、Pagefind 与 375px/1440px 实测。
禁止项：不修改已有文章与 URL，不执行 Git 提交与部署。
```
