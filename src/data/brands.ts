export interface BrandPlan {
  name: string;
  traffic: string;
  monthly: string;
  quarterly: string;
  semiannual: string;
  annual: string;
  onetime: string;
  note: string;
}

export interface BrandFAQ {
  q: string;
  a: string;
}

export interface BrandProfile {
  order: number;
  slug: string;
  name: string;
  enName: string;
  featured: boolean;
  logo: string;
  tagline: string;
  summary: string;
  positioning: string;
  lineType: string;
  lineCategory: 'IPLC' | 'IEPL' | 'BGP' | 'HYBRID';
  lineDetail: string;
  monthlyPriceMin: number;
  monthlyPriceText: string;
  monthlyTrafficText: string;
  annualPriceText: string;
  onetimePriceText: string;
  multiplier: string;
  multiplierFilter: '1x' | 'official';
  nodeCountText: string;
  nodeRegions: string[];
  nodeRegionsSummary: string;
  protocols: string[];
  clients: string[];
  platforms: string[];
  deviceLimit: string;
  aiCompatibility: string;
  streamingCompatibility: string;
  refundPolicy: string;
  useCases: string[];
  highlights: string[];
  cautions: string[];
  planAdvice: string;
  plans: BrandPlan[];
  faqs: BrandFAQ[];
  entryUrl: string;
  entryStatus: 'active' | 'http_only' | 'malformed';
  entryNote?: string;
}

export const BRANDS: BrandProfile[] = [
  {
    order: 1,
    slug: 'edgenova',
    name: '边缘节点',
    enName: 'EdgeNova',
    featured: true,
    logo: '/images/brands/edgenova-logo.webp',
    tagline: '全线 IPLC 跨境专线 · 200+ 全球节点 · 全节点 1x 流量倍率 · 不限同时在线设备',
    summary:
      '边缘节点（EdgeNova）采用全线 IPLC 专线架构，覆盖 200+ 全球主流地区节点，全系节点统一按 1x 倍率计费且不限制同时在线设备数。套餐体系同时涵盖标准月付（¥22/月起，120GB）、限时年付（¥89/年）以及不限时一次性流量包（¥168/200GB），适配日常办公、4K 流媒体与 AI 工具访问等多类需求。',
    positioning: '全站主推 · 综合均衡与全线 IPLC 专线代表',
    lineType: '全线 IPLC 专线',
    lineCategory: 'IPLC',
    lineDetail:
      '全线采用 IPLC 国际私用出租线路进行跨境传输，晚高峰时段保持低抖动连接特性，全系节点不设置高倍率扣流，适合作为长期主力订阅使用。',
    monthlyPriceMin: 22,
    monthlyPriceText: '¥22/月起',
    monthlyTrafficText: '120 GB/月起',
    annualPriceText: '¥89/年（限时年付）',
    onetimePriceText: '¥168 / 200GB（不限时）',
    multiplier: '全节点 1x 倍率',
    multiplierFilter: '1x',
    nodeCountText: '200+ 全球节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '台湾', '欧美多国'],
    nodeRegionsSummary: '覆盖香港、日本、新加坡、美国、台湾及欧美等 200+ 全球节点（完整列表以官网实时面板为准）',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '不限同时在线设备数',
    aiCompatibility: '支持访问 ChatGPT 等主流 AI 服务（使用 AI 工具建议优先选择美、日、新节点，避开受限地区）',
    streamingCompatibility: '支持 Netflix、Disney+、YouTube 等主流高清流媒体播放',
    refundPolicy: '具体售后与退款规则以官网服务条款为准，首次使用建议先按月付体验',
    useCases: ['长期主力办公', 'ChatGPT / AI 工具', '4K 高清流媒体', '多设备家庭共享', '备用不限时流量'],
    highlights: [
      '全线 IPLC 专线架构，全节点统一 1x 流量倍率，流量核算透明直观。',
      '覆盖 200+ 全球节点，不限制同时在线设备数量，多端切换更从容。',
      '同时提供 ¥22/月标准月付、¥89/年限时年付以及 ¥168/200GB 不限时一次性流量包，覆盖从轻度备用到主力高频的不同节奏。',
      '主流协议（V2Ray / Trojan / Shadowsocks）完整支持，开箱适配 Clash Verge Rev、Mihomo、Shadowrocket 与 v2rayN。',
    ],
    cautions: [
      '限时年付 ¥89/年 为按年计费的特定周期档位，下单前请在官网核对每月重置额度与有效期说明。',
      '使用 ChatGPT、Claude 或 Gemini 时，请在客户端规则分流中将 AI 域名指向美国、日本或新加坡节点。',
      '首次购买建议先确认本地宽带运营商（电信/联通/移动）与常用节点延迟匹配度。',
    ],
    planAdvice:
      '如果你需要一条长期稳定的主力线路，建议从「极界·标准套餐（120GB/月，¥22）」起步；如果平时用量极轻或仅作应急备用，可考虑「限时年付套餐（¥89/年）」或「不限时流量套餐（¥168/200GB）」。',
    plans: [
      {
        name: '极界·标准套餐',
        traffic: '120 GB / 月',
        monthly: '¥22',
        quarterly: '以官网为准',
        semiannual: '以官网为准',
        annual: '以官网为准',
        onetime: '—',
        note: '全线 IPLC，1x 倍率，不限设备',
      },
      {
        name: '限时年付套餐',
        traffic: '以官网实时标注为准',
        monthly: '—',
        quarterly: '—',
        semiannual: '—',
        annual: '¥89 / 年',
        onetime: '—',
        note: '年付周期计费，适合轻量长期用户',
      },
      {
        name: '不限时流量套餐',
        traffic: '200 GB（不按月重置）',
        monthly: '—',
        quarterly: '—',
        semiannual: '—',
        annual: '—',
        onetime: '¥168',
        note: '一次性买断流量，用完为止，适合低频备用',
      },
    ],
    faqs: [
      {
        q: '边缘节点（EdgeNova）支持哪些主流客户端？',
        a: '支持 Clash Verge Rev、Mihomo、FlClash、Shadowrocket（小火箭）及 v2rayN 等主流跨平台客户端，覆盖 Windows、macOS、iOS 与 Android。',
      },
      {
        q: '边缘节点的 1x 倍率是什么意思？',
        a: '1x 倍率意味着你实际消耗 1GB 流量，账户就扣除 1GB 配额，不会在热门节点或晚高峰时段出现双倍或三倍扣流。',
      },
      {
        q: '不限时流量套餐和月付套餐怎么选？',
        a: '如果你每月稳定消耗 60GB 以上流量，月付标准档更划算；如果你只是偶尔查阅资料或作为第二条应急备用线，¥168/200GB 的不限时流量包无需担心月底清零。',
      },
    ],
    entryUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
    entryStatus: 'active',
  },
  {
    order: 2,
    slug: 'jilianyun',
    name: '极连云',
    enName: 'JiLianYun',
    featured: false,
    logo: '/images/brands/jilianyun-logo.webp',
    tagline: '全 IPLC 专线 + 多站 BGP 中转 · 100GB–1TB 全梯度大流量 · 1x 倍率',
    summary:
      '极连云（JiLianYun）结合全 IPLC 专线与多站 BGP 中转架构，提供 150+ 全球节点、1x 倍率与不限设备数支持。套餐覆盖从 100GB/月（¥18）到 1TB/月（¥122）以及 600GB 不限时流量包（¥399），档位划分清晰，适合对大流量有明确梯度的用户。',
    positioning: '全梯度大流量与 IPLC + BGP 混合架构',
    lineType: '全 IPLC 专线 + 多站 BGP 中转',
    lineCategory: 'HYBRID',
    lineDetail: '采用全 IPLC 跨境专线搭配多地 BGP 中转入口，兼顾三网接入均衡性与晚高峰吞吐能力。',
    monthlyPriceMin: 18,
    monthlyPriceText: '¥18/月起',
    monthlyTrafficText: '100 GB/月起',
    annualPriceText: '¥96/年（体验档） / ¥172.8/年起',
    onetimePriceText: '¥399 / 600GB（不限时）',
    multiplier: '1x 倍率',
    multiplierFilter: '1x',
    nodeCountText: '150+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '台湾'],
    nodeRegionsSummary: '覆盖 150+ 全球主流地区节点（完整地区以官网实时面板为准）',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'Stash', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '不限同时在线客户端数',
    aiCompatibility: '支持主流地区节点访问常见 AI 工具',
    streamingCompatibility: '适合日常办公与 4K 流媒体观看',
    refundPolicy: '以官网实时售后条款为准，建议先选择月付基础档验证',
    useCases: ['大流量影音下载', '多端共享办公', '长期稳定主力', '大额不限时备用'],
    highlights: [
      '套餐流量梯度极其完整，从 100GB、200GB、500GB 到 1TB/月均有明确标价。',
      '全节点 1x 倍率且不限制同时使用客户端数量，适合多终端用户。',
      '同时提供 60GB/月轻量年付（¥96/年）与 600GB 一次性不限时大包（¥399）。',
    ],
    cautions: [
      '季付、半年付具体折算价格请以官网商店页实时显示为准。',
      '一次性 600GB 套餐总价较高，建议先通过月付验证本地网络表现再决定。',
    ],
    planAdvice:
      '常规办公用户可从 100GB/月（¥18）或 200GB/月（¥32）入手；重度 4K 观影或多人共享设备可直接评估 500GB/月（¥61）档位。',
    plans: [
      { name: '极连云·基础套餐', traffic: '100 GB / 月', monthly: '¥18', quarterly: '以官网为准', semiannual: '以官网为准', annual: '¥172.8', onetime: '—', note: '1x 倍率，日常入门主力' },
      { name: '极连云·进阶套餐', traffic: '200 GB / 月', monthly: '¥32', quarterly: '以官网为准', semiannual: '以官网为准', annual: '¥307.2', onetime: '—', note: '日常办公与 4K 流媒体' },
      { name: '极连云·旗舰套餐', traffic: '500 GB / 月', monthly: '¥61', quarterly: '以官网为准', semiannual: '以官网为准', annual: '¥585.6', onetime: '—', note: '大流量高性价比档位' },
      { name: '极连云·尊享套餐', traffic: '1.0 TB / 月', monthly: '¥122', quarterly: '以官网为准', semiannual: '以官网为准', annual: '¥1171.2', onetime: '—', note: '重度多端共享与影音下载' },
      { name: '限时年付体验档', traffic: '60 GB / 月', monthly: '—', quarterly: '—', semiannual: '—', annual: '¥96', onetime: '—', note: '轻量年付方案' },
      { name: '极连云·不限时套餐', traffic: '600 GB 不限时', monthly: '—', quarterly: '—', semiannual: '—', annual: '—', onetime: '¥399', note: '一次性大额按量包' },
    ],
    faqs: [
      { q: '极连云是否限制设备数量？', a: '公开资料显示不限制同时使用客户端数量，适合电脑、手机与平板多终端协同使用。' },
      { q: '极连云的 1TB 套餐适合什么人群？', a: '适合频繁观看 4K/8K 视频、大文件云端同步或多台设备长期在线的重度流量需求用户。' },
    ],
    entryUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    entryStatus: 'active',
  },
  {
    order: 3,
    slug: 'lightyear',
    name: '光年梯',
    enName: 'Lightyear',
    featured: false,
    logo: '/images/brands/lightyear-logo.webp',
    tagline: '全程 IPLC 物理专线 · VLESS / Hysteria2 现代协议 · 可选独享专线',
    summary:
      '光年梯（Lightyear）采用全程 IPLC 物理专线，并全面支持 VLESS、Trojan 与 Hysteria2 等现代代理协议。全系 120+ 节点统一 1x 倍率且不限设备数，起步月付 ¥18（110GB/月），同时针对高要求用户提供独享私人专线选项。',
    positioning: '现代协议栈（VLESS/Hysteria2）与全程 IPLC 物理专线',
    lineType: '全程 IPLC 物理专线',
    lineCategory: 'IPLC',
    lineDetail: '采用全程 IPLC 物理专线，除常规共享档位外，亦提供 500GB/月 独享私人专线方案。',
    monthlyPriceMin: 18,
    monthlyPriceText: '¥18/月起',
    monthlyTrafficText: '110 GB/月起',
    annualPriceText: '¥89/年（50GB/月） / ¥172.8/年起',
    onetimePriceText: '以官网实时上架为准',
    multiplier: '1x 倍率',
    multiplierFilter: '1x',
    nodeCountText: '120+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '台湾'],
    nodeRegionsSummary: '120+ 全球主流地区节点（完整地区列表以官网为准）',
    protocols: ['VLESS', 'Trojan', 'Hysteria2'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'sing-box', 'Hiddify'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '不限同时在线设备数',
    aiCompatibility: '主流美、日、新节点支持日常 AI 工具连接',
    streamingCompatibility: '支持高清与 4K 主流流媒体播放',
    refundPolicy: '以官网服务条款为准，建议先月付核验客户端兼容性',
    useCases: ['现代协议爱好者', 'sing-box / Mihomo 用户', '高流量办公', '独享专线需求'],
    highlights: [
      '协议栈现代化，支持 VLESS、Trojan 与 Hysteria2，契合 Mihomo 与 sing-box 新一代内核。',
      '全程 IPLC 物理专线，120+ 节点统一 1x 倍率且不限设备数。',
      '提供从 ¥18（110GB）到 ¥130（900GB）的多档月付，以及 ¥89/年（50GB/月）轻量年付。',
    ],
    cautions: [
      '使用 VLESS / Hysteria2 协议时，请确保客户端为较新版本（如 Clash Verge Rev、Mihomo、sing-box 或新版 Shadowrocket）。',
      '独享私人专线档位单价较高，普通个人用户选择常规档位即可。',
    ],
    planAdvice:
      '习惯使用 Mihomo、FlClash 或 sing-box 的用户可优先考察入门版（110GB/月，¥18）或晋级版（220GB/月，¥34）。',
    plans: [
      { name: '光年梯 入门版', traffic: '110 GB / 月', monthly: '¥18', quarterly: '—', semiannual: '—', annual: '¥172.8', onetime: '—', note: '1x 倍率，现代协议支持' },
      { name: '光年梯 晋级版', traffic: '220 GB / 月', monthly: '¥34', quarterly: '—', semiannual: '—', annual: '¥326.4', onetime: '—', note: '中度办公与流媒体' },
      { name: '光年梯 专业版', traffic: '450 GB / 月', monthly: '¥68', quarterly: '—', semiannual: '—', annual: '¥652.8', onetime: '—', note: '高流量办公与 4K 影音' },
      { name: '光年梯 至尊版', traffic: '900 GB / 月', monthly: '¥130', quarterly: '—', semiannual: '—', annual: '¥1248', onetime: '—', note: '重度多端流量档' },
      { name: '年付限时套餐', traffic: '50 GB / 月', monthly: '—', quarterly: '—', semiannual: '—', annual: '¥89', onetime: '—', note: '每 30 天按购买日重置' },
      { name: '独享私人专线节点', traffic: '500 GB / 月', monthly: '¥680', quarterly: '—', semiannual: '—', annual: '—', onetime: '—', note: '私人专线独享带宽' },
    ],
    faqs: [
      { q: '老版本 Clash for Windows 能用光年梯吗？', a: '由于包含 VLESS 和 Hysteria2 协议，建议使用仍在维护的 Clash Verge Rev、Mihomo、FlClash 或 sing-box，避免老旧内核无法识别节点。' },
    ],
    entryUrl: 'https://gnt001.gntvipaff.cc/#/?code==5bgItxnH',
    entryStatus: 'active',
  },
  {
    order: 4,
    slug: 'speedworld',
    name: '速界',
    enName: 'SpeedWorld',
    featured: false,
    logo: '/images/brands/speedworld-logo.webp',
    tagline: 'IEPL 企业级专线 · 跨服游戏与主机场景优化 · 四周期定价公开透明',
    summary:
      '速界（SpeedWorld）采用 IEPL 企业级专线架构，覆盖 160+ 亚太与欧美节点，不限同时在线设备并兼顾路由器及主机（PS/Xbox）场景。月付、季付、半年付、年付四个周期价格公开完整，起步极速版 150GB/月（¥25）。',
    positioning: 'IEPL 企业级专线与跨服游戏/主机多端优化',
    lineType: 'IEPL 企业级专线',
    lineCategory: 'IEPL',
    lineDetail: 'IEPL 国际以太网专线传输，面向低丢包跨服联机、4K/8K 流媒体与路由器全屋加速场景。',
    monthlyPriceMin: 25,
    monthlyPriceText: '¥25/月起',
    monthlyTrafficText: '150 GB/月起',
    annualPriceText: '¥255/年起',
    onetimePriceText: '以官网实时上架为准',
    multiplier: '以官网节点实时标注为准',
    multiplierFilter: 'official',
    nodeCountText: '160+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '欧洲'],
    nodeRegionsSummary: '160+ 亚太与欧美主流节点（完整列表以官网为准）',
    protocols: ['V2Ray', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android', 'Router'],
    deviceLimit: '不限同时在线设备数（含路由器/主机）',
    aiCompatibility: '支持主流地区节点访问 ChatGPT / Claude',
    streamingCompatibility: '支持 4K/8K 主流流媒体播放',
    refundPolicy: '无公开无理由退款条款，建议先按月付测试',
    useCases: ['跨服联机与主机加速', '路由器全屋配置', '4K/8K 影音', '中大流量团队办公'],
    highlights: [
      '月付、季付、半年付、年付四周期价格全部公开透明，方便做长期预算核算。',
      '支持 Windows、macOS、移动端及路由器/PS/Xbox 等多场景终端，不限同时在线设备数。',
      '起步档即提供 150GB/月，最高可达 1200GB/月，满足高吞吐使用。',
    ],
    cautions: [
      '起步月付门槛为 ¥25，对于仅需 30–50GB 轻度流量的用户而言配额可能偏大。',
      '具体节点的流量倍率请以官网节点列表实时标注为准。',
    ],
    planAdvice:
      '适合有主机游戏联机、软路由透明代理或每月 150GB 以上流量需求的用户，建议先试用极速版（¥25/月）。',
    plans: [
      { name: '极速版', traffic: '150 GB / 月', monthly: '¥25', quarterly: '¥71', semiannual: '¥135', annual: '¥255', onetime: '—', note: '不限设备，IEPL 专线' },
      { name: '超速版', traffic: '300 GB / 月', monthly: '¥50', quarterly: '¥142', semiannual: '¥270', annual: '¥510', onetime: '—', note: '4K/8K 影音与多端办公' },
      { name: '光速版', traffic: '600 GB / 月', monthly: '¥100', quarterly: '¥285', semiannual: '¥540', annual: '¥1020', onetime: '—', note: '大流量高吞吐档位' },
      { name: '跃迁版', traffic: '1200 GB / 月', monthly: '¥200', quarterly: '¥570', semiannual: '—', annual: '¥2040', onetime: '—', note: '重度流量与团队共享' },
    ],
    faqs: [
      { q: '速界支持在软路由上配置吗？', a: '支持，通过 OpenClash、ShellCrash 或 sing-box 等路由器插件导入订阅即可覆盖局域网内多台终端与游戏主机。' },
    ],
    entryUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    entryStatus: 'active',
  },
  {
    order: 5,
    slug: 'kuaili',
    name: '快狸',
    enName: 'KuaiLi',
    featured: false,
    logo: '/images/brands/kuaili-logo.webp',
    tagline: 'BGP 三网优化中转 + 专线备份 · ¥15 低门槛月付 · 不限设备数',
    summary:
      '快狸（KuaiLi）采用 BGP 三网优化中转并配备专线冗余备份，提供 140+ 节点且不限同时在线设备数。起步「月猩小包」50GB/月仅 ¥15，另有 100GB（¥22）、250GB（¥35）与 500GB（¥95）多档月付，非常适合新手低成本试错与轻量日常使用。',
    positioning: '低门槛月付试错与 BGP 三网优化中转',
    lineType: 'BGP 三网优化中转 + 专线备份',
    lineCategory: 'BGP',
    lineDetail: '以三网 BGP 优化中转为主、专线为冗余备份，在接入均衡度与月付单价之间取得良好平衡。',
    monthlyPriceMin: 15,
    monthlyPriceText: '¥15/月起',
    monthlyTrafficText: '50 GB/月起',
    annualPriceText: '以官网为准',
    onetimePriceText: '以官网上架为准',
    multiplier: '以官网节点实时标注为准',
    multiplierFilter: 'official',
    nodeCountText: '140+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国'],
    nodeRegionsSummary: '140+ 节点，涵盖美国、日本、新加坡等主流地区（以官网实时面板为准）',
    protocols: ['V2Ray', 'Shadowsocks'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '不限同时在线设备数',
    aiCompatibility: '支持美/日/新节点接入 ChatGPT 与 Claude',
    streamingCompatibility: '支持主流流媒体解锁',
    refundPolicy: '无公开无理由退款条款，建议先购买 ¥15 月猩小包测试',
    useCases: ['新手首次体验', '预算敏感型用户', '日常查资料与 AI 查询', '多设备轻量在线'],
    highlights: [
      '¥15/月（50GB）极低起步价，大幅降低初次尝试机场的决策门槛。',
      '250GB/月标准档仅 ¥35，单位流量成本在同类品牌中具备一定优势。',
      '不限制同时在线设备数，兼容主流 V2Ray / Shadowsocks 客户端。',
    ],
    cautions: [
      'BGP 中转在极端晚高峰时段的抗拥塞能力通常略逊于全线纯专线，对延迟极度敏感的用户建议先月付实测。',
      '部分节点倍率以官网实时面板为准，使用前可查看节点名称后缀。',
    ],
    planAdvice:
      '预算有限或首次配置客户端的新手，直接选择 ¥15/月「月猩小包」试水；确认好用后再升级 ¥35/月「灵狸标准版（250GB）」。',
    plans: [
      { name: '月猩小包', traffic: '50 GB / 月', monthly: '¥15', quarterly: '以官网为准', semiannual: '以官网为准', annual: '以官网为准', onetime: '以官网为准', note: '低预算新手入门档' },
      { name: '小狸基础版', traffic: '100 GB / 月', monthly: '¥22', quarterly: '以官网为准', semiannual: '以官网为准', annual: '以官网为准', onetime: '—', note: '日常办公与 AI 查询' },
      { name: '灵狸标准版', traffic: '250 GB / 月', monthly: '¥35', quarterly: '以官网为准', semiannual: '以官网为准', annual: '以官网为准', onetime: '—', note: '性价比中大流量主力档' },
      { name: '夜狸强化版', traffic: '500 GB / 月', monthly: '¥95', quarterly: '以官网为准', semiannual: '以官网为准', annual: '以官网为准', onetime: '—', note: '高频高清影音档' },
    ],
    faqs: [
      { q: '快狸 ¥15 套餐够用一个月吗？', a: '如果主要用于网页浏览、查文献、收发邮件和文字类 AI 对话，50GB 通常足够；若经常观看 4K 视频则建议选择 100GB 或 250GB 档位。' },
    ],
    entryUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    entryStatus: 'active',
  },
  {
    order: 6,
    slug: 'kosing',
    name: '可信云',
    enName: 'Kosing Cloud',
    featured: false,
    logo: '/images/brands/kosing-logo.webp',
    tagline: '隐私优先 IEPL 专线 · VLESS / Trojan 现代协议 · ¥15 低门槛月付',
    summary:
      '可信云（Kosing Cloud）定位注重连接隐私的 IEPL 专线机场，全面采用 VLESS 与 Trojan 现代加密协议，提供 110+ 主流地区节点。明确月付 ¥15 起（60GB/月），并设有 150GB（¥25）、300GB（¥50）、600GB（¥100）及 ¥96/年轻量年付档。',
    positioning: '隐私优先 IEPL 专线与现代加密协议',
    lineType: 'IEPL 专线',
    lineCategory: 'IEPL',
    lineDetail: '采用 IEPL 跨境专线结合 VLESS / Trojan 传输，兼顾连接隐私防护与晚高峰稳定性。',
    monthlyPriceMin: 15,
    monthlyPriceText: '¥15/月起',
    monthlyTrafficText: '60 GB/月起',
    annualPriceText: '¥96/年（60GB/月）',
    onetimePriceText: '以官网实时上架为准',
    multiplier: '以官网节点实时标注为准',
    multiplierFilter: 'official',
    nodeCountText: '110+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国'],
    nodeRegionsSummary: '110+ 节点，覆盖美、日、新、港等主流地区（完整列表以官网为准）',
    protocols: ['VLESS', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台支持（并发数以官网条款为准）',
    aiCompatibility: '支持常见美/日/新节点访问 AI 服务',
    streamingCompatibility: '支持常见流媒体解锁',
    refundPolicy: '无公开无理由退款条款，强调无日志政策与隐私保护',
    useCases: ['隐私敏感型用户', '低门槛体验 IEPL', '日常办公与 AI 访问', '轻度年付用户'],
    highlights: [
      '¥15/月即可体验 60GB IEPL 专线，同时提供 ¥96/年轻量年付选项。',
      '聚焦 VLESS 与 Trojan 现代协议，无历史老旧协议包袱。',
      '强调无日志与高强度加密传输定位，契合隐私敏感型用户需求。',
    ],
    cautions: [
      '请确认所使用客户端已升级至支持 VLESS 协议的较新版本。',
      '具体同时在线设备限制请在下单前查阅官网服务说明。',
    ],
    planAdvice:
      '想以较低成本体验 IEPL 专线和 VLESS 协议的用户，可先入手 ¥15/月小流量包（60GB）或 ¥25/月基础版（150GB）。',
    plans: [
      { name: '月付小流量包', traffic: '60 GB / 月', monthly: '¥15', quarterly: '—', semiannual: '—', annual: '¥96', onetime: '—', note: '低门槛 IEPL 入门档' },
      { name: '基础版', traffic: '150 GB / 月', monthly: '¥25', quarterly: '—', semiannual: '—', annual: '以官网为准', onetime: '—', note: '日常办公与 AI 访问' },
      { name: '标准版', traffic: '300 GB / 月', monthly: '¥50', quarterly: '—', semiannual: '—', annual: '以官网为准', onetime: '—', note: '中高流量主力档' },
      { name: '专业版', traffic: '600 GB / 月', monthly: '¥100', quarterly: '—', semiannual: '—', annual: '以官网为准', onetime: '—', note: '大流量专业档' },
    ],
    faqs: [
      { q: '可信云支持哪些协议？', a: '支持 VLESS 与 Trojan 两种现代加密代理协议，兼容 Clash Verge Rev、Mihomo、Shadowrocket 与 v2rayN。' },
    ],
    entryUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    entryStatus: 'active',
  },
  {
    order: 7,
    slug: 'yunjiexian',
    name: '云界线',
    enName: 'YunJieXian',
    featured: false,
    logo: '/images/brands/yunjiexian-logo.webp',
    tagline: 'IEPL 基础专线 · 120+ 主流节点 · 轻量日常与备用线定位',
    summary:
      '云界线（YunJieXian）提供 IEPL 基础专线与 120+ 全球主流节点，支持 Shadowsocks 与 Trojan 通用协议，明确月付原价 ¥22 起，定位于轻量日常浏览、基础 AI 访问及第二条备用专线。',
    positioning: '轻量日常浏览与备用 IEPL 专线',
    lineType: 'IEPL 基础专线',
    lineCategory: 'IEPL',
    lineDetail: '面向轻量日常与备用场景的 IEPL 基础专线架构，通用订阅格式兼容绝大多数主流客户端。',
    monthlyPriceMin: 22,
    monthlyPriceText: '¥22/月起',
    monthlyTrafficText: '以官网实时档位为准',
    annualPriceText: '以官网为准',
    onetimePriceText: '以官网实时上架为准',
    multiplier: '以官网节点实时标注为准',
    multiplierFilter: 'official',
    nodeCountText: '120+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国'],
    nodeRegionsSummary: '120+ 节点，含美国、日本、新加坡等主流地区',
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台支持（并发数以官网为准）',
    aiCompatibility: '支持美/日/新节点访问 AI 工具',
    streamingCompatibility: '支持主流流媒体基础解锁',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    useCases: ['轻量日常浏览', '第二条备用专线', '多平台基础兼容'],
    highlights: [
      '采用 Shadowsocks / Trojan 通用协议，几乎所有新旧客户端均可顺畅导入。',
      'IEPL 基础专线覆盖 120+ 节点，满足主流地区的常规访问。',
    ],
    cautions: [
      '当前收录的官网入口地址存在格式异常，机场优选暂未开放外部直达按钮，待核验无误后更新。',
      '各档位精确月流量配额与长周期价格需以官网实时商店页为准。',
    ],
    planAdvice:
      '建议待官方入口核验更新后，登录商店页确认各档位实时流量配额，再按月付小额评估是否作为备用线。',
    plans: [
      { name: 'IEPL 基础方案', traffic: '以官网实时档位为准', monthly: '¥22起', quarterly: '以官网为准', semiannual: '以官网为准', annual: '以官网为准', onetime: '—', note: '具体流量配额以官网商店页为准' },
    ],
    faqs: [
      { q: '为什么云界线页面暂时没有直达注册按钮？', a: '我们在链接核验阶段发现原始提供的入口地址存在协议格式异常，本着严谨原则暂不开放未核验跳转，待官方提供有效地址后立即补充。' },
    ],
    entryUrl: 'https\\:/youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    entryStatus: 'malformed',
    entryNote: '原始入口地址存在格式异常（https\\:/），暂不开放错误跳转链接，待核验后更新。',
  },
  {
    order: 8,
    slug: 'dalaoyun',
    name: '大佬云',
    enName: 'DaLaoYun',
    featured: false,
    logo: '/images/brands/dalaoyun-logo.webp',
    tagline: '多线 IEPL 专线 + 多地 BGP · 180+ 全球节点 · 家庭与多终端共享',
    summary:
      '大佬云（DaLaoYun）采用多线 IEPL 专线与多地 BGP 节点融合架构，提供 180+ 全球节点，支持家庭及多终端并发共享使用。明确月付 ¥23 起，兼顾 4K 流媒体负载与多设备同时在线场景。',
    positioning: '180+ 丰富节点与多终端家庭并发共享',
    lineType: '多线 IEPL 专线 + 多地 BGP',
    lineCategory: 'HYBRID',
    lineDetail: '多地 BGP 入口搭配多线 IEPL 跨境传输，旨在分摊并发负载并适配多终端共享。',
    monthlyPriceMin: 23,
    monthlyPriceText: '¥23/月起',
    monthlyTrafficText: '以官网实时档位为准',
    annualPriceText: '以官网为准',
    onetimePriceText: '以官网实时上架为准',
    multiplier: '以官网节点实时标注为准',
    multiplierFilter: 'official',
    nodeCountText: '180+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '台湾', '欧美多国'],
    nodeRegionsSummary: '180+ 全球主流节点（完整地区列表以官网为准）',
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '支持多终端同时在线（家庭多端共享）',
    aiCompatibility: '适合 AI 工具与多终端并发访问',
    streamingCompatibility: '支持主流 4K 流媒体与家庭多端共享',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    useCases: ['家庭多设备共享', '丰富节点地区选择', '4K 流媒体并发', '日常 AI 工具'],
    highlights: [
      '拥有 180+ 全球节点，在 12 家收录品牌中节点规模位居前列。',
      '多线 IEPL + 多地 BGP 融合架构，针对多终端并发与 4K 影音场景优化。',
    ],
    cautions: [
      '各套餐档位的精确月流量配额及长周期价格需登录官网商店页实时核对。',
    ],
    planAdvice:
      '如果家中手机、平板、电脑、电视盒子需要同时在线，且偏爱较多节点选择，可先通过月付档位考察大佬云。',
    plans: [
      { name: '多线 IEPL 起步档', traffic: '以官网实时档位为准', monthly: '¥23起', quarterly: '以官网为准', semiannual: '以官网为准', annual: '以官网为准', onetime: '—', note: '支持多终端共享，具体档位以官网为准' },
    ],
    faqs: [
      { q: '大佬云的节点数量有什么优势？', a: '180+ 全球节点提供了更丰富的地区与负载均衡冗余，在单一节点波动时更容易切换到同地区备用节点。' },
    ],
    entryUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    entryStatus: 'active',
  },
  {
    order: 9,
    slug: 'huanqiuti',
    name: '环球梯',
    enName: 'HuanQiuTi',
    featured: false,
    logo: '/images/brands/huanqiuti-logo.webp',
    tagline: 'BGP 中转 + IEPL 专线 · 100+ 热门地区节点 · 新手与轻办公友好',
    summary:
      '环球梯（HuanQiuTi）采用 BGP 中转结合 IEPL 专线架构，覆盖 100+ 主流热门地区节点，配置门槛低，适合首次接触机场订阅的新手以及以查阅资料、轻办公为主的用户，明确月付 ¥22 起。',
    positioning: '务实入门与轻办公热门节点覆盖',
    lineType: 'BGP 中转 + IEPL 专线',
    lineCategory: 'HYBRID',
    lineDetail: 'BGP 三网中转与 IEPL 专线组合，聚焦常见港、日、新、美热门节点，导入简单。',
    monthlyPriceMin: 22,
    monthlyPriceText: '¥22/月起',
    monthlyTrafficText: '以官网实时档位为准',
    annualPriceText: '以官网为准',
    onetimePriceText: '以官网实时上架为准',
    multiplier: '以官网节点实时标注为准',
    multiplierFilter: 'official',
    nodeCountText: '100+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国'],
    nodeRegionsSummary: '100+ 主流热门地区节点（冷门小众国家覆盖相对较少）',
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    aiCompatibility: '支持轻办公与日常 AI 查询',
    streamingCompatibility: '支持日常高清视频播放',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    useCases: ['首次使用机场的新手', '轻办公与海外文献查阅', '主流热门地区日常浏览'],
    highlights: [
      '聚焦高频热门地区节点，节点列表简洁，减少新手挑选节点的困惑。',
      '通用 Shadowsocks / Trojan 协议，全平台客户端导入顺畅。',
    ],
    cautions: [
      '冷门小众国家节点较少，如有特定南美、中东或小众欧洲国家 IP 需求请先核实官网节点清单。',
    ],
    planAdvice:
      '如果你只需要港、日、新、美等常用地区进行轻办公与网页检索，环球梯的入门门槛较为友好。',
    plans: [
      { name: 'BGP+IEPL 入门档', traffic: '以官网实时档位为准', monthly: '¥22起', quarterly: '以官网为准', semiannual: '以官网为准', annual: '以官网为准', onetime: '—', note: '具体流量配额以官网商店页为准' },
    ],
    faqs: [
      { q: '环球梯适合需要冷门国家节点的用户吗？', a: '环球梯主打主流热门地区节点，若有特定冷门国家需求，建议先确认节点列表或考察节点覆盖更广的品牌。' },
    ],
    entryUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    entryStatus: 'active',
  },
  {
    order: 10,
    slug: 'shandianshu',
    name: '闪电鼠',
    enName: 'ShanDianShu',
    featured: false,
    logo: '/images/brands/shandianshu-logo.webp',
    tagline: 'IEPL 双入口冗余专线 · 110+ 节点 · 降低单点入口波动风险',
    summary:
      '闪电鼠（ShanDianShu）主打 IEPL 双入口冗余专线架构，在单入口检修或区域性波动时可通过备用入口保持连接连续性。覆盖 110+ 主流地区节点，明确月付 ¥22 起，适合重视连接冗余与 4K 流畅播放的用户。',
    positioning: 'IEPL 双入口冗余容灾专线',
    lineType: 'IEPL 双入口专线',
    lineCategory: 'IEPL',
    lineDetail: '采用双入口 IEPL 专线冗余设计，减少单一中转入口异常对日常办公与观影的中断影响。',
    monthlyPriceMin: 22,
    monthlyPriceText: '¥22/月起',
    monthlyTrafficText: '以官网实时档位为准',
    annualPriceText: '以官网为准',
    onetimePriceText: '以官网实时上架为准',
    multiplier: '以官网节点实时标注为准',
    multiplierFilter: 'official',
    nodeCountText: '110+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国'],
    nodeRegionsSummary: '110+ 主流热门地区节点（完整列表以官网为准）',
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    aiCompatibility: '支持日常办公与 AI 工具连接',
    streamingCompatibility: '支持 4K 高清流媒体稳定播放',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    useCases: ['远程办公防断线', '关注入口冗余容灾', '4K 高清流媒体播放'],
    highlights: [
      'IEPL 双入口冗余架构，在单一入口出现维护或拥塞时具备更好的切换弹性。',
      '支持全平台主流客户端，涵盖 110+ 热门地区节点。',
    ],
    cautions: [
      '详细各档流量配额与并发设备数以官网实时商店页为准。',
    ],
    planAdvice:
      '对于在线会议、远程开发等不希望因单入口检修而中断工作的用户，可先按月付实测闪电鼠的双入口表现。',
    plans: [
      { name: 'IEPL 双入口主线档', traffic: '以官网实时档位为准', monthly: '¥22起', quarterly: '以官网为准', semiannual: '以官网为准', annual: '以官网为准', onetime: '—', note: '双入口冗余专线，具体流量以官网为准' },
    ],
    faqs: [
      { q: '什么是双入口冗余专线？', a: '指机场在境内配置了不止一个接入入口，当其中一个入口线路检修或出现区域波动时，用户可切换至另一入口继续通过专线出境。' },
    ],
    entryUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    entryStatus: 'active',
  },
  {
    order: 11,
    slug: 'liulianyun',
    name: '榴莲云',
    enName: 'LiuLianYun',
    featured: false,
    logo: '/images/brands/liulianyun-logo.webp',
    tagline: 'IPLC / IEPL 组合专线 · 120+ 地区均衡节点 · 侧重高清流媒体',
    summary:
      '榴莲云（LiuLianYun）结合 IPLC 与 IEPL 专线资源，提供 120+ 地区分布均衡的节点，侧重高清流媒体观看与常规日常浏览，明确月付 ¥24 起。',
    positioning: 'IPLC/IEPL 组合专线与均衡地区流媒体体验',
    lineType: 'IPLC / IEPL 组合专线',
    lineCategory: 'HYBRID',
    lineDetail: '融合 IPLC 与 IEPL 两类跨境专线，主流地区分布相对均衡，适配日常浏览与高清视频。',
    monthlyPriceMin: 24,
    monthlyPriceText: '¥24/月起',
    monthlyTrafficText: '以官网实时档位为准',
    annualPriceText: '以官网为准',
    onetimePriceText: '以官网实时上架为准',
    multiplier: '以官网节点实时标注为准',
    multiplierFilter: 'official',
    nodeCountText: '120+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国'],
    nodeRegionsSummary: '120+ 均衡分布节点（含美国、日本、新加坡、香港等主流地区）',
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    aiCompatibility: '支持常见美/日/新节点接入 AI 工具',
    streamingCompatibility: '节点地区均衡，适合高清流媒体播放',
    refundPolicy: '无公开无理由退款条款；提示当前官方入口为 HTTP 协议，注册时请使用独立随机密码',
    useCases: ['高清流媒体观影', '亚太与北美均衡覆盖', '日常网页与资料检索'],
    highlights: [
      '同时整合 IPLC 与 IEPL 专线资源，120+ 节点在主流地区分布均衡。',
      '通用 Shadowsocks / Trojan 协议，跨平台导入便捷。',
    ],
    cautions: [
      '特别提醒：当前收录的官网入口为 HTTP 协议链接，请勿在未加密页面复用你的常用主密码，建议使用独立邮箱与随机密码。',
      '各档位流量配额请以官网商店页实时说明为准。',
    ],
    planAdvice:
      '适合以流媒体观影和常规海外浏览为主的用户，注册时注意采用独立密码策略并先按月付体验。',
    plans: [
      { name: 'IPLC/IEPL 组合档', traffic: '以官网实时档位为准', monthly: '¥24起', quarterly: '以官网为准', semiannual: '以官网为准', annual: '以官网为准', onetime: '—', note: 'IPLC/IEPL 组合专线，具体配额以官网为准' },
    ],
    faqs: [
      { q: '为什么榴莲云入口提示为 HTTP 协议？', a: '项目严格保留官网原始提供的 HTTP 入口协议，未擅自更改为未经验证的 HTTPS 地址；访问与注册时建议做好独立密码隔离。' },
    ],
    entryUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    entryStatus: 'http_only',
    entryNote: '此入口为 HTTP 协议，注册时请使用独立随机密码。',
  },
  {
    order: 12,
    slug: 'shenxing',
    name: '神行加速',
    enName: 'ShenXing',
    featured: false,
    logo: '/images/brands/shenxing-logo.webp',
    tagline: 'IEPL 智能选路专线 · 移动端蜂窝/Wi-Fi 切换优化 · 100+ 节点',
    summary:
      '神行加速（ShenXing）采用 IEPL 智能选路专线，针对手机 4G/5G 蜂窝网络与 Wi-Fi 频繁切换的移动场景进行连接优化，覆盖 100+ 主流地区节点，明确月付 ¥23 起，适合以移动端为主力设备的用户。',
    positioning: '移动端多网络切换优化与 IEPL 智能选路',
    lineType: 'IEPL 智能选路专线',
    lineCategory: 'IEPL',
    lineDetail: '基于 IEPL 专线结合智能选路策略，减少通勤及外出时蜂窝网络与 Wi-Fi 切换造成的断流卡顿。',
    monthlyPriceMin: 23,
    monthlyPriceText: '¥23/月起',
    monthlyTrafficText: '以官网实时档位为准',
    annualPriceText: '以官网为准',
    onetimePriceText: '以官网实时上架为准',
    multiplier: '以官网节点实时标注为准',
    multiplierFilter: 'official',
    nodeCountText: '100+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国'],
    nodeRegionsSummary: '100+ 主流热门地区节点（冷门地区覆盖相对有限）',
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '手机、平板与桌面全平台支持（并发数以官网为准）',
    aiCompatibility: '支持移动端与桌面端 AI 应用连接',
    streamingCompatibility: '支持移动端高清流媒体播放',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    useCases: ['通勤移动办公', '手机/平板主力使用', '4G/5G 与 Wi-Fi 频繁切换'],
    highlights: [
      '聚焦移动端网络切换体验，适合经常外出或高频使用手机客户端的用户。',
      '支持 Shadowrocket、FlClash 等移动端常用工具，全平台通用。',
    ],
    cautions: [
      '冷门国家覆盖相对有限，更适合以港、日、新、美为主的日常移动使用。',
    ],
    planAdvice:
      '如果你日常 70% 以上的使用场景在 iPhone、Android 手机或 iPad 上，且经常在公司、地铁与家庭网络间切换，值得纳入月付试测清单。',
    plans: [
      { name: 'IEPL 智能选路档', traffic: '以官网实时档位为准', monthly: '¥23起', quarterly: '以官网为准', semiannual: '以官网为准', annual: '以官网为准', onetime: '—', note: '移动端切换优化，具体配额以官网为准' },
    ],
    faqs: [
      { q: '神行加速只能在手机上用吗？', a: '不是，它同样支持 Windows 与 macOS 桌面客户端，只是在路由策略上额外侧重移动端多网络环境的切换平滑度。' },
    ],
    entryUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    entryStatus: 'active',
  },
];

export const FEATURED_BRAND = BRANDS[0];
export const DIRECTORY_BRANDS = BRANDS.slice(1);

export function getBrandBySlug(slug: string): BrandProfile | undefined {
  return BRANDS.find((b) => b.slug === slug);
}
