export interface KeywordMapping {
  cluster: string;
  targetUrl: string;
  targetPage: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
}

export const KEYWORD_MATRIX: KeywordMapping[] = [
  {
    cluster: '核心门户与年度榜单',
    targetUrl: '/',
    targetPage: '首页（机场优选门户）',
    primaryKeyword: '2026–2027机场推荐',
    secondaryKeywords: ['2026机场推荐', '2027机场推荐', '机场推荐', '最新机场推荐', '机场推荐哪个比较好'],
  },
  {
    cluster: '年度排行榜专题',
    targetUrl: '/rankings/',
    targetPage: '2026–2027 机场推荐排行榜',
    primaryKeyword: '机场推荐排行榜',
    secondaryKeywords: ['2026最新机场推荐排行榜', '12家机场品牌排名', '机场套餐价格比较'],
  },
  {
    cluster: '综合选购专题',
    targetUrl: '/recommend/',
    targetPage: '2027 机场推荐与选购总览',
    primaryKeyword: '2027机场推荐',
    secondaryKeywords: ['适合新手的机场推荐', '机场服务商怎么判断', '机场购买注意事项'],
  },
  {
    cluster: '好用机场专题',
    targetUrl: '/best-airports/',
    targetPage: '好用机场推荐专题',
    primaryKeyword: '好用机场',
    secondaryKeywords: ['好用机场推荐', '2027年好用机场推荐', '稳定好用的机场有哪些', '多设备机场推荐'],
  },
  {
    cluster: '稳定机场专题',
    targetUrl: '/stable-airports/',
    targetPage: '稳定机场推荐专题',
    primaryKeyword: '稳定机场',
    secondaryKeywords: ['稳定机场推荐', '高速机场推荐', '专线机场推荐', '机场线路稳定性如何判断'],
  },
  {
    cluster: '便宜与高性价比专题',
    targetUrl: '/cheap-airports/',
    targetPage: '便宜机场与月付推荐专题',
    primaryKeyword: '便宜机场推荐',
    secondaryKeywords: ['便宜稳定机场推荐', '月付机场推荐', '高性价比机场', '高性价比机场怎么选择'],
  },
  {
    cluster: '品牌数据库与对比',
    targetUrl: '/compare/',
    targetPage: '机场多维度对比工具',
    primaryKeyword: '机场套餐价格比较',
    secondaryKeywords: ['机场流量套餐怎么选', '机场年付套餐怎么选择', '机场节点数量越多越好吗'],
  },
  {
    cluster: 'VPN 与梯子意图',
    targetUrl: '/articles/vpn-vs-airport-recommendations/',
    targetPage: 'VPN 推荐与机场推荐有什么区别',
    primaryKeyword: 'VPN机场推荐',
    secondaryKeywords: ['VPN推荐', 'VPN推荐2027', 'VPN梯子推荐', '机场VPN哪个好', '稳定VPN机场推荐', '高速VPN机场推荐', 'VPN机场节点', 'VPN机场套餐', 'VPN订阅教程'],
  },
  {
    cluster: '梯子选购意图',
    targetUrl: '/articles/ladder-airport-selection-guide/',
    targetPage: '梯子推荐：2026–2027 机场服务选择指南',
    primaryKeyword: '梯子推荐',
    secondaryKeywords: ['梯子机场推荐', '梯子推荐和机场推荐有什么区别'],
  },
  {
    cluster: '线路架构百科',
    targetUrl: '/lines/',
    targetPage: '机场线路知识中心',
    primaryKeyword: '机场线路架构比较',
    secondaryKeywords: ['IPLC机场推荐', 'IEPL机场推荐', 'BGP机场推荐', 'CN2 GIA机场线路'],
  },
  {
    cluster: '节点地区词簇',
    targetUrl: '/articles/node-regions-selection-guide/',
    targetPage: '机场节点地区怎么选择',
    primaryKeyword: '机场节点推荐',
    secondaryKeywords: ['机场节点推荐2027', '香港机场节点推荐', '日本机场节点推荐', '新加坡机场节点推荐', '美国机场节点推荐', '台湾机场节点推荐'],
  },
  {
    cluster: '倍率与成本词簇',
    targetUrl: '/articles/airport-traffic-multiplier-explained/',
    targetPage: '机场倍率是什么意思？1x 倍率如何计算',
    primaryKeyword: '机场1x倍率是什么意思',
    secondaryKeywords: ['机场倍率和流量消耗', '机场流量套餐怎么选'],
  },
  {
    cluster: 'Clash 与客户端词簇',
    targetUrl: '/clash-tutorials/',
    targetPage: 'Clash 与全平台客户端教程中心',
    primaryKeyword: 'Clash机场推荐',
    secondaryKeywords: ['Clash机场', 'Clash机场订阅', 'Clash Verge Rev机场', 'Mihomo机场', 'Clash订阅链接', 'Clash节点导入', 'Clash机场节点', 'Clash Verge Rev配置机场', 'Clash机场使用教程'],
  },
  {
    cluster: '全平台订阅与小火箭',
    targetUrl: '/articles/iphone-shadowrocket-guide/',
    targetPage: 'iPhone Shadowrocket 机场订阅教程',
    primaryKeyword: 'Shadowrocket机场订阅',
    secondaryKeywords: ['小火箭机场推荐', 'iPhone机场订阅教程', '机场订阅导入教程', '机场订阅链接更新'],
  },
  {
    cluster: 'AI 与流媒体场景词簇',
    targetUrl: '/articles/ai-tools-network-node-guide/',
    targetPage: 'AI 工具使用时如何选择网络节点',
    primaryKeyword: 'AI工具机场推荐',
    secondaryKeywords: ['ChatGPT机场节点推荐', 'Claude机场节点使用指南', 'Gemini机场网络选择', 'Netflix机场节点选择', 'YouTube机场节点选择', '流媒体机场线路'],
  },
];
