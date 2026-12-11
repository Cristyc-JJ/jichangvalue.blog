# 00｜博客矩阵扫描资产清单（Project Inventory）

扫描日期：2026-12-11  
扫描模式：**第一阶段只读审计（未修改任何原网站文件）**

## 1. 扫描总览（实测数据）

- **实际发现并参与扫描的博客项目总数**：**27 个**（位于 `Desktop/` 及 `Desktop/总博客/`）
- **18 个指定优先目标域名覆盖情况**：**已找到并扫描 8 个**，**缺失未扫描 10 个**（严格按规范标注未扫描，不计入已完成）
- **额外发现的矩阵内真实博客目录**：**19 个**（全部纳入跨站查重）
- **发现的集中指令/规划文档**：**8 份**（位于 `C:\Users\Administrator\Desktop\md\`）
- **累计扫描 Markdown/MDX 文章**：**579 篇**
- **累计扫描构建后 HTML 页面**：**1984 页**
- **累计提取 FAQ 问答条目**：**4028 条**
- **包含 12 家机场品牌数据的项目数**：**23 个**

## 2. 18 个优先扫描目标域名盘点（含缺失清单）

| 目标域名 | 扫描状态 | 实际本地路径 |
| --- | --- | --- |
| jichangvalue.blog | 已扫描 | Desktop/jichangvalue.blog |
| 2027jichangtuijian.blog | 已扫描 | Desktop/2027jichangtuijian.blog |
| tizipro.top | 已扫描 | Desktop/总博客/tizipro.top |
| vpnrank.blog | 已扫描 | Desktop/总博客/vpnrank.blog |
| jiedianlab.cc | 已扫描 | Desktop/总博客/jiedianlab.cc |
| jichangqingdan.blog | **未找到 / 未扫描** | 不在当前可访问磁盘目录 |
| jcdy.blog | **未找到 / 未扫描** | 不在当前可访问磁盘目录 |
| jichangsho.blog | **未找到 / 未扫描** | 不在当前可访问磁盘目录 |
| jichangriji.cc | **未找到 / 未扫描** | 不在当前可访问磁盘目录 |
| jichang-k.blog | **未找到 / 未扫描** | 不在当前可访问磁盘目录 |
| jichangfan.blog | 已扫描 | Desktop/总博客/jichangfan.blog |
| jichangmax.cc | 已扫描 | Desktop/总博客/jichangmax.cc |
| clashtizi.mom | 已扫描 | Desktop/总博客/clashtizi-mom |
| jichango.homes | **未找到 / 未扫描** | 不在当前可访问磁盘目录 |
| jichangj.homes | **未找到 / 未扫描** | 不在当前可访问磁盘目录 |
| tizishouce.blog | **未找到 / 未扫描** | 不在当前可访问磁盘目录 |
| jichangyanjiusuo.blog | **未找到 / 未扫描** | 不在当前可访问磁盘目录 |
| fanqiangruanjian.my | **未找到 / 未扫描** | 不在当前可访问磁盘目录 |

> **待导入/待授权的 10 个缺失项目**：`jichangqingdan.blog`、`jcdy.blog`、`jichangsho.blog`、`jichangriji.cc`、`jichang-k.blog`、`jichango.homes`、`jichangj.homes`、`tizishouce.blog`、`jichangyanjiusuo.blog`、`fanqiangruanjian.my`。上述 10 个项目当前不在本地磁盘可访问目录中，未纳入本轮查重统计。

## 3. 全部 27 个已扫描项目明细

| 项目目录名 | 所在位置 | 配置域名 (`site`) | `src/pages` 文件数 | `dist` HTML 扫描数 | Markdown 文章数 | 12 品牌命中数 |
| --- | --- | --- | --- | --- | --- | --- |
| 2027jichangtuijian.blog | Desktop | https://2027jichangtuijian.blog | 30 | 75 | 36 | 12/12 |
| jichang-tuijian.co | Desktop | https://jichang-tuijian.co | 22 | 101 | 0 | 12/12 |
| jichangvalue.blog | Desktop | https://jichangvalue.blog | 29 | 72 | 35 | 12/12 |
| patizi.blog | Desktop | https://patizi.blog | 40 | 95 | 43 | 12/12 |
| clash-小火箭 | Desktop/总博客 | 未声明 | 14 | 97 | 26 | 0/12 |
| clashshop.net | Desktop/总博客 | https://clashshop.net | 27 | 48 | 5 | 0/12 |
| clashtizi-mom | Desktop/总博客 | https://clashtizi.mom | 26 | 97 | 62 | 12/12 |
| fanqiangjichang.cc | Desktop/总博客 | https://fanqiangjichang.cc | 26 | 50 | 13 | 12/12 |
| gaosuvpn.org | Desktop/总博客 | https://gaosuvpn.org | 33 | 122 | 6 | 12/12 |
| jichangai.blog | Desktop/总博客 | https://jichangai.blog | 34 | 115 | 21 | 12/12 |
| jichangbangdan.blog | Desktop/总博客 | https://jichangbangdan.blog | 14 | 44 | 23 | 12/12 |
| jichangfan.blog | Desktop/总博客 | https://patizi.blog | 39 | 133 | 90 | 12/12 |
| jichanghot.blog | Desktop/总博客 | https://jichanghot.blog | 21 | 39 | 10 | 12/12 |
| jichangjiasu.homes | Desktop/总博客 | https://jichangjiasu.homes | 24 | 53 | 12 | 12/12 |
| jichangmax.cc | Desktop/总博客 | https://jichangmax.cc | 28 | 80 | 36 | 12/12 |
| jichangssr | Desktop/总博客 | https://jichangssr.vip | 29 | 105 | 0 | 12/12 |
| jichangt.my | Desktop/总博客 | https://jichangt.my | 21 | 62 | 48 | 12/12 |
| jiedianlab.cc | Desktop/总博客 | https://jiedianlab.cc | 22 | 56 | 0 | 12/12 |
| Nicejichang.click | Desktop/总博客 | https://nicejichang.click | 25 | 40 | 8 | 12/12 |
| tizipro.top | Desktop/总博客 | https://tizipro.top | 46 | 99 | 45 | 12/12 |
| v2raytizi.com | Desktop/总博客 | https://v2raytizi.com | 14 | 30 | 18 | 0/12 |
| vpnjiasu.mom | Desktop/总博客 | https://vpnjiasu.mom | 37 | 51 | 10 | 12/12 |
| vpnrank.blog | Desktop/总博客 | https://vpnrank.blog | 26 | 65 | 24 | 12/12 |
| 博客 | Desktop/总博客 | 未声明 | 0 | 0 | 0 | 0/12 |
| 好机场 | Desktop/总博客 | https://haojichang.net | 18 | 87 | 20 | 0/12 |
| 机场博客 | Desktop/总博客 | https://jichangjiance.net | 26 | 150 | 16 | 12/12 |
| 评机场 | Desktop/总博客 | https://pingjichang.com | 16 | 42 | 1 | 12/12 |
