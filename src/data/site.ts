export const SITE = {
  name: '机场优选',
  enName: 'JichangValue',
  domain: 'jichangvalue.blog',
  url: 'https://jichangvalue.blog',
  slogan: '选对机场，让每一次连接更从容。',
  description:
    '机场优选（JichangValue）是专注于2026–2027机场推荐、梯子推荐、VPN推荐、好用机场、稳定机场、Clash机场及机场订阅知识的独立中文门户，收录12家机场品牌档案、线路架构科普、客户端教程与多维度对比工具。',
  locale: 'zh_CN',
  lang: 'zh-CN',
  updatedAt: '2026-12-10',
  ogImage: '/images/brand/og-cover.svg',
  logo: '/images/brand/logo-mark.svg',
};

export interface NavItem {
  label: string;
  href: string;
  desc?: string;
}

export interface NavGroup {
  label: string;
  href?: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: '选购',
    href: '/rankings/',
    items: [
      { label: '2027机场推荐', href: '/recommend/', desc: '年度综合精选与选购框架' },
      { label: '机场排行榜', href: '/rankings/', desc: '12家收录品牌完整参数榜单' },
      { label: '好用机场推荐', href: '/best-airports/', desc: '日常主力、办公与多端场景' },
      { label: '稳定机场推荐', href: '/stable-airports/', desc: '晚高峰低抖动与专线架构' },
      { label: '便宜机场推荐', href: '/cheap-airports/', desc: '低门槛月付试错与预算规划' },
      { label: '高性价比机场', href: '/value-airports/', desc: '不同预算档位与每 GB 成本拆解' },
      { label: 'VPN 机场推荐', href: '/vpn-airports/', desc: '传统 VPN 与现代协议机场对比' },
      { label: 'Clash 机场推荐', href: '/clash-airports/', desc: '适配 Verge Rev 与 Mihomo 内核' },
      { label: '月付机场', href: '/articles/monthly-vs-annual-plans/', desc: '月付试错与年付策略对比' },
      { label: '机场对比工具', href: '/compare/', desc: '多品牌参数实时并排比较' },
    ],
  },
  {
    label: '品牌',
    href: '/brands/',
    items: [
      { label: '全部机场品牌（12家）', href: '/brands/', desc: '统一数据库与独立评测档案' },
      { label: '边缘节点 EdgeNova', href: '/brands/edgenova/', desc: '全站主推 · 全线 IPLC 专线' },
      { label: '极连云 JiLianYun', href: '/brands/jilianyun/', desc: '全 IPLC + 多站 BGP · 1x 倍率' },
      { label: '光年梯 Lightyear', href: '/brands/lightyear/', desc: '全程 IPLC · VLESS/Hysteria2' },
      { label: '速界 SpeedWorld', href: '/brands/speedworld/', desc: 'IEPL 企业级专线 · 四周期公开' },
      { label: '快狸 KuaiLi', href: '/brands/kuaili/', desc: 'BGP 三网优化 · ¥15 起步' },
      { label: '可信云 Kosing Cloud', href: '/brands/kosing/', desc: '隐私优先 IEPL · VLESS/Trojan' },
      { label: '云界线 YunJieXian', href: '/brands/yunjiexian/', desc: 'IEPL 基础专线 · 轻量日常' },
      { label: '大佬云 DaLaoYun', href: '/brands/dalaoyun/', desc: '多线 IEPL + 多地 BGP · 180+ 节点' },
      { label: '环球梯 HuanQiuTi', href: '/brands/huanqiuti/', desc: 'BGP 中转 + IEPL · 新手轻办公' },
      { label: '闪电鼠 ShanDianShu', href: '/brands/shandianshu/', desc: 'IEPL 双入口冗余专线' },
      { label: '榴莲云 LiuLianYun', href: '/brands/liulianyun/', desc: 'IPLC/IEPL 组合专线 · 均衡地区' },
      { label: '神行加速 ShenXing', href: '/brands/shenxing/', desc: 'IEPL 智能选路 · 移动端切换优化' },
    ],
  },
  {
    label: '工具',
    href: '/clash-tutorials/',
    items: [
      { label: 'Clash Verge Rev', href: '/articles/windows-clash-verge-rev-guide/', desc: 'Windows 主流内核图形客户端' },
      { label: 'Mihomo 内核与配置', href: '/articles/mihomo-airport-setup-guide/', desc: '现代协议栈、覆写规则与订阅优化' },
      { label: 'Shadowrocket 小火箭', href: '/articles/iphone-shadowrocket-guide/', desc: 'iOS 订阅导入与规则配置' },
      { label: 'sing-box', href: '/articles/sing-box-subscription-guide/', desc: '跨平台新一代代理内核教程' },
      { label: 'v2rayN', href: '/articles/v2rayn-subscription-guide/', desc: 'Windows 轻量级订阅管理工具' },
      { label: '机场订阅教程', href: '/articles/airport-subscription-guide/', desc: '获取、导入与更新订阅完整步骤' },
    ],
  },
  {
    label: '学习',
    href: '/guides/',
    items: [
      { label: '机场是什么', href: '/articles/what-is-airport-vs-vpn/', desc: '机场服务与传统 VPN 原理差异' },
      { label: '机场线路知识', href: '/lines/', desc: 'IPLC、IEPL、BGP、CN2 GIA 百科' },
      { label: 'IPLC 与 IEPL', href: '/articles/iepl-vs-iplc-difference/', desc: '两类跨境专线架构深度辨析' },
      { label: 'BGP 中转', href: '/articles/bgp-transit-airport-explained/', desc: '三网多线接入与中转加速原理' },
      { label: '机场倍率', href: '/articles/airport-traffic-multiplier-explained/', desc: '1x 倍率与流量结算规则说明' },
      { label: '机场套餐选择', href: '/articles/traffic-consumption-cost-analysis/', desc: '月流量估算与套餐成本核算' },
      { label: '连接故障排查', href: '/articles/airport-connection-troubleshooting/', desc: '节点断连、晚高峰慢与延迟排查' },
    ],
  },
];

export const TOP_QUICK_LINKS: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '机场排行榜', href: '/rankings/' },
  { label: '机场品牌库', href: '/brands/' },
  { label: '机场对比', href: '/compare/' },
  { label: '线路百科', href: '/lines/' },
  { label: 'Clash教程', href: '/clash-tutorials/' },
  { label: 'FAQ', href: '/faq/' },
];

export const FOOTER_LEGAL_LINKS: NavItem[] = [
  { label: '关于我们', href: '/about/' },
  { label: '隐私政策', href: '/privacy/' },
  { label: '服务条款', href: '/terms/' },
  { label: '免责声明', href: '/disclaimer/' },
  { label: '内容纠错', href: '/corrections/' },
  { label: '更新记录', href: '/changelog/' },
  { label: 'HTML Sitemap', href: '/sitemap-html/' },
];
