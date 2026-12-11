# 02｜博客矩阵 Site DNA 与模板重合度审计

扫描日期：2026-12-11  
说明：本报告不以配色不同作为“独立设计”依据，而是对比真实路由树（`src/pages`）、组件文件名（`src/components`）、首页 Title/H1 定位与品牌模块结构。

## 1. 高度相似站点结构对（Top 20，按路由与组件 Jaccard 重合度排序）

| 站点 A | 站点 B | 路由结构重合度 | 组件命名重合度 | 审计判定 |
| --- | --- | --- | --- | --- |
| jichanghot.blog | jichangt.my | 0.556 | 0.136 | **高结构重合（D类模板重复）** |
| jichangai.blog | jichanghot.blog | 0.486 | 0.143 | **高结构重合（D类模板重复）** |
| jichangfan.blog | jichanghot.blog | 0.304 | 0.25 | 中度架构相似 |
| jichangai.blog | jichangfan.blog | 0.352 | 0.2 | 中度架构相似 |
| 2027jichangtuijian.blog | vpnjiasu.mom | 0.34 | 0.2 | 中度架构相似 |
| 好机场 | 机场博客 | 0.375 | 0.158 | 中度架构相似 |
| jichangai.blog | jichangt.my | 0.41 | 0.095 | **高结构重合（D类模板重复）** |
| jichangai.blog | tizipro.top | 0.25 | 0.25 | 中度架构相似 |
| fanqiangjichang.cc | Nicejichang.click | 0.417 | 0.074 | **高结构重合（D类模板重复）** |
| jichanghot.blog | Nicejichang.click | 0.394 | 0.093 | 中度架构相似 |
| jichanghot.blog | vpnjiasu.mom | 0.261 | 0.222 | 中度架构相似 |
| fanqiangjichang.cc | jiedianlab.cc | 0.371 | 0.107 | 中度架构相似 |
| fanqiangjichang.cc | jichangssr | 0.447 | 0.023 | **高结构重合（D类模板重复）** |
| jichangmax.cc | Nicejichang.click | 0.325 | 0.138 | 中度架构相似 |
| jichangvalue.blog | jiedianlab.cc | 0.275 | 0.182 | 中度架构相似 |
| fanqiangjichang.cc | jichanghot.blog | 0.306 | 0.143 | 中度架构相似 |
| jichangjiasu.homes | Nicejichang.click | 0.361 | 0.088 | 中度架构相似 |
| fanqiangjichang.cc | jichangmax.cc | 0.35 | 0.093 | 中度架构相似 |
| jichanghot.blog | vpnrank.blog | 0.382 | 0.056 | 中度架构相似 |
| jichanghot.blog | jichangjiasu.homes | 0.406 | 0.031 | **高结构重合（D类模板重复）** |

## 2. 关键模板同质化集群（实证发现）

1. **高重合集群 #1（`jichanghot.blog` / `jichangt.my` / `jichangai.blog` / `jichangfan.blog`）**：
   - `jichanghot.blog <-> jichangt.my` 路由重合度达 **0.556**；`jichangai.blog <-> jichanghot.blog` 达 **0.486**；`jichangai.blog <-> jichangt.my` 达 **0.410**。
   - 这些站点普遍共享相似的首页排行榜 + 品牌卡 + 专题目录骨架，仅靠配色与文案差异区隔，存在明显的模板同质化风险。
2. **高重合集群 #2（`fanqiangjichang.cc` / `jichangssr` / `Nicejichang.click` / `jiedianlab.cc`）**：
   - `fanqiangjichang.cc <-> jichangssr` 路由重合度 **0.447**；`fanqiangjichang.cc <-> Nicejichang.click` 达 **0.417**；均采用相似的 12 家统一目录 + 品牌评测页 + 方案对比架构。
3. **`jichangvalue.blog` 独立性评估**：
   - `jichangvalue.blog` 采用全宽自然山湖晨雾沉浸式 Hero + 杂志风暖白/森林绿视觉 + 边缘节点唯一主推（无二三主推）+ 44 问 11 分类 FAQ + 交互式 7 维筛选对比工具，与其余站点组件重合度低于 0.20，视觉与组件独立性较好；但其**信息架构大类（榜单+品牌库+线路+Clash教程+FAQ）**仍与 `2027jichangtuijian.blog`、`jichang-tuijian.co` 存在战略定位重叠，需通过关键词所有权清晰切分。

## 3. 全部 27 个站点 Site DNA 速览

| 站点目录 | 域名 | 首页 Title（截取） | 主要色值样本 | 规模 |
| --- | --- | --- | --- | --- |
| 2027jichangtuijian.blog | https://2027jichangtuijian.blog | 2027机场推荐排行榜｜2026–2027高速稳定机场与高性价比套餐指南 | #070c16, #0a1120, #101a2e, #121e34 | 30页 / 36文 |
| jichang-tuijian.co | https://jichang-tuijian.co | 2026机场推荐｜机场推荐排行榜：稳定机场、便宜机场、高速机场怎么选（1 | #f2f7f5, #ffffff, #102724, #526763 | 22页 / 0文 |
| jichangvalue.blog | https://jichangvalue.blog | 2027机场推荐排行榜｜好用机场、稳定机场与VPN机场指南 - 机场优选 | #f8faf8, #ffffff, #eef4f0, #f6f3ec | 29页 / 35文 |
| patizi.blog | https://patizi.blog | 2026梯子推荐与机场推荐｜12家机场品牌对比与套餐指南 - 爬梯子 | #f6f7f1, #e4e8df, #edf0e8, #e8efe6 | 40页 / 43文 |
| clash-小火箭 | — | 机场推荐 - Clash-Shadowrocket | — | 14页 / 26文 |
| clashshop.net | https://clashshop.net | Clash 机场推荐：2026 便宜稳定与高性价比订阅 | ClashS | #18201d, #59635f, #f7f8f5, #dce1dd | 27页 / 5文 |
| clashtizi-mom | https://clashtizi.mom | Clash梯子｜2026梯子推荐、机场推荐、Clash机场与客户端教程 | #fcfbf7, #a7d4bc, #ffffff, #232a31 | 26页 / 62文 |
| fanqiangjichang.cc | https://fanqiangjichang.cc | 2026年12月机场推荐与排行榜：12家机场品牌评测、套餐价格对比与选购 | #f7f6f2, #ffffff, #25272b, #d97736 | 26页 / 13文 |
| gaosuvpn.org | https://gaosuvpn.org | 2026 VPN 推荐与机场推荐排行榜 - 高速、稳定、便宜好用机场评测 | #ffffff, #f8f9fb, #f1f3f6, #e4e8ee | 33页 / 6文 |
| jichangai.blog | https://jichangai.blog | AI机场推荐与梯子排行榜 - 爱(AI)机场 | #ffffff, #252b46, #f8f9fc, #fafbfd | 34页 / 21文 |
| jichangbangdan.blog | https://jichangbangdan.blog | 机场榜单 - 2026机场推荐、翻墙机场排行榜与IPLC/IEPL套餐价 | #0f4c81, #0c3d68, #0284c7, #e0f2fe | 14页 / 23文 |
| jichangfan.blog | https://patizi.blog | 机场翻｜2026机场推荐、排行榜与12家品牌深度评测 - 机场翻 | #ffffff, #fafbfd, #f4f7fa, #eff5ff | 39页 / 90文 |
| jichanghot.blog | https://jichanghot.blog | 2026机场推荐与机场推荐榜：高速稳定便宜性价比梯子VPN推荐｜热门机场 | #7d2610, #23201b, #f3ece2, #faf7f2 | 21页 / 10文 |
| jichangjiasu.homes | https://jichangjiasu.homes | 2026机场推荐与排行榜：机场评测、套餐价格与选购指南 - 机速研究所 | #ffffff, #0b2538, #154d69, #1d7088 | 24页 / 12文 |
| jichangmax.cc | https://jichangmax.cc | 2026机场推荐与机场排行榜｜品牌评测、套餐价格比较与选购指南 - 机场 | #f7f6f3, #ffffff, #f1efe9, #202124 | 28页 / 36文 |
| jichangssr | https://jichangssr.vip | 机场推荐与机场排行榜 - 稳定机场、靠谱机场及深度评测 | 机场SSR | #7e5e35 | 29页 / 0文 |
| jichangt.my | https://jichangt.my | 2026 机场推荐与稳定梯子榜单（12月更新） | 机场梯 JICHAN | #7f6532, #f8f8f5, #fcfbf8, #f1f1ec | 21页 / 48文 |
| jiedianlab.cc | https://jiedianlab.cc | 节点兰博｜2026–2027 机场节点推荐、节点推荐、梯子节点与 VPN | #f7f9fc, #ffffff, #f1f5f9, #f8fafc | 22页 / 0文 |
| Nicejichang.click | https://nicejichang.click | 2026机场推荐与排行榜：12家机场评测、套餐价格对比｜Nice 机场 | #2563eb, #1e293b, #ffffff, #7dd3fc | 25页 / 8文 |
| tizipro.top | https://tizipro.top | 2026–2027梯子推荐排行榜：稳定高速、高性价比机场与VPN节点指南 | #f8fafc, #f1f5f9, #ffffff, #0f172a | 46页 / 45文 |
| v2raytizi.com | https://v2raytizi.com | 2026机场推荐排行榜与梯子选购指南｜V2Ray机场推荐榜和梯子选购（持 | #f6f8fb, #0b1220, #5e6b7d, #dfe5ec | 14页 / 18文 |
| vpnjiasu.mom | https://vpnjiasu.mom | 2026机场推荐与VPN推荐指南：梯子推荐、机场排行榜及套餐价格对比 - | #6b4914, #ffffff, #1e4064, #ce9a4a | 37页 / 10文 |
| vpnrank.blog | https://vpnrank.blog | 2026–2027 VPN推荐榜：VPN推荐、机场推荐与梯子推荐12家品 | #fafbfc, #ffffff, #f4f7fb, #f0f7ff | 26页 / 24文 |
| 博客 | — | 2026稳定机场推荐与稳定翻墙机场排行榜：晚高峰稳定IPLC专线机场与4 | — | 0页 / 0文 |
| 好机场 | https://haojichang.net | 2026年稳定好用机场推荐：最新高性价比翻墙梯子排行榜，小白如何选择靠谱 | #effbff, #dff7ff, #b8edfb, #32c7e4 | 18页 / 20文 |
| 机场博客 | https://jichangjiance.net | 2026机场推荐排行榜：稳定、高速、性价比机场节点实测 | #ffffff, #1e293b | 26页 / 16文 |
| 评机场 | https://pingjichang.com | 好机场｜稳定机场推荐与节点测评 | #18202b, #111c2e, #17243a, #1769e0 | 16页 / 1文 |
