# 03｜跨站关键词蚕食审计（Keyword Cannibalization）

扫描日期：2026-12-11  
审计样本：全部 27 个已扫描站点的 1984 个真实构建页面 Title + H1。

## 1. 15 个核心商业大词跨站争夺现状（实测）

| 核心关键词 | 正在争夺的独立站点数 | 命中页面总数 | 建议唯一主承接站（Primary Owner） | 冲突等级 |
| --- | --- | --- | --- | --- |
| 2026机场推荐 | **14 个站点** | 25 页 | `jichang-tuijian.co/` | **严重蚕食（C类）** |
| 2027机场推荐 | **2 个站点** | 79 页 | `2027jichangtuijian.blog/` | 中度重叠 |
| 机场推荐 | **25 个站点** | 428 页 | `jichangvalue.blog/` | **严重蚕食（C类）** |
| 机场推荐排行榜 | **10 个站点** | 18 页 | `jichangbangdan.blog/` | **严重蚕食（C类）** |
| 稳定机场推荐 | **11 个站点** | 17 页 | `jichangvalue.blog/stable-airports/` | **严重蚕食（C类）** |
| 好用机场推荐 | **3 个站点** | 6 页 | `jichanghot.blog/articles/easy-to-use-airport-guide/` | 中度重叠 |
| 梯子推荐 | **8 个站点** | 55 页 | `tizipro.top/` | 高度冲突（C类） |
| VPN推荐 | **5 个站点** | 20 页 | `vpnrank.blog/` | 高度冲突（C类） |
| VPN机场推荐 | **2 个站点** | 4 页 | `vpnjiasu.mom/` | 中度重叠 |
| Clash机场推荐 | **4 个站点** | 6 页 | `clashtizi-mom/` | 高度冲突（C类） |
| 机场节点推荐 | **2 个站点** | 17 页 | `jiedianlab.cc/` | 中度重叠 |
| IPLC机场推荐 | **3 个站点** | 4 页 | `jichangvalue.blog/articles/iplc-airport-explained/` | 中度重叠 |
| IEPL机场推荐 | **3 个站点** | 3 页 | `jiedianlab.cc/lines/iepl/` | 中度重叠 |
| 便宜机场推荐 | **9 个站点** | 13 页 | `patizi.blog/cheap-airports/` | 高度冲突（C类） |
| 机场套餐价格 | **10 个站点** | 15 页 | `jichangvalue.blog/compare/` | **严重蚕食（C类）** |

## 2. 核心发现

1. **「机场推荐」全矩阵失控式内耗**：27 个站点中有 **25 个站点、428 个页面** 在 Title/H1 中争夺「机场推荐」，大量站点首页几乎在做同一件事。
2. **「2026机场推荐」（14 站）、「稳定机场推荐」（11 站）、「机场推荐排行榜」（10 站）、「机场套餐价格」（10 站）、「便宜机场推荐」（9 站）** 均处于严重多站互搏状态。
3. **建议治理原则**：按域名语义强制分流角色——
   - `jichangvalue.blog`：主打「机场选购门户 + 套餐对比工具 + 深度品牌档案 + 3000 字百科指南」；
   - `2027jichangtuijian.blog`：聚焦「2027 年度时间词推荐」；
   - `jichangbangdan.blog`：聚焦「年度排行榜与榜单评分视角」；
   - `tizipro.top`：聚焦「梯子推荐与工具选型」；
   - `vpnrank.blog` / `vpnjiasu.mom`：聚焦「VPN 推荐 / VPN 评测」；
   - `clashtizi-mom` / `clashshop.net`：聚焦「Clash / Shadowrocket 客户端教程」；
   - `jiedianlab.cc`：聚焦「节点线路实验室与地区节点选型」。
