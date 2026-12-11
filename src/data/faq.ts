export type FaqCategory =
  | 'A. 机场基础知识'
  | 'B. 机场推荐与选择'
  | 'C. 机场套餐与价格'
  | 'D. 机场节点与线路'
  | 'E. VPN与机场区别'
  | 'F. Clash与客户端'
  | 'G. 机场订阅'
  | 'H. 机场连接问题'
  | 'I. 流量与倍率'
  | 'J. 退款与购买注意事项'
  | 'K. 网络隐私与安全';

export const FAQ_CATEGORIES: FaqCategory[] = [
  'A. 机场基础知识',
  'B. 机场推荐与选择',
  'C. 机场套餐与价格',
  'D. 机场节点与线路',
  'E. VPN与机场区别',
  'F. Clash与客户端',
  'G. 机场订阅',
  'H. 机场连接问题',
  'I. 流量与倍率',
  'J. 退款与购买注意事项',
  'K. 网络隐私与安全',
];

export interface GlobalFAQ {
  category: FaqCategory;
  q: string;
  a: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export const GLOBAL_FAQS: GlobalFAQ[] = [
  // A. 机场基础知识 (4)
  {
    category: 'A. 机场基础知识',
    q: '什么是“机场”？为什么跨境代理服务会被叫做机场？',
    a: '在中文技术社区中，“机场”指的是提供 Shadowsocks、Trojan、VMess、VLESS、Hysteria2 等代理节点订阅的服务商。这一称呼源于早期 Shadowsocks 客户端标志性的纸飞机图标——提供大量“纸飞机节点”起降的服务平台自然被大家戏称为“机场”。如今它已成为跨平台订阅式代理服务的通用代称。',
    relatedHref: '/articles/what-is-airport-vs-vpn/',
    relatedLabel: '阅读《什么是机场？机场服务与 VPN 的区别》',
  },
  {
    category: 'A. 机场基础知识',
    q: '机场节点、订阅链接和客户端三者之间是什么关系？',
    a: '可以把“机场节点”理解为分布在海外各地区的网络中转服务器，“订阅链接”是包含全部节点地址、加密方式与端口信息的自动更新清单，而“客户端”（如 Clash Verge Rev、Shadowrocket）则是装在电脑或手机上的执行程序。你只需把订阅链接导入客户端，客户端就会自动拉取并管理全部节点。',
    relatedHref: '/articles/airport-subscription-guide/',
    relatedLabel: '查看《机场订阅链接获取与使用全流程》',
  },
  {
    category: 'A. 机场基础知识',
    q: '机场推荐和梯子推荐有什么区别？',
    a: '“梯子”是面向大众的泛称，既包含传统商业 VPN，也包含订阅式机场和自建代理；而“机场推荐”特指采用标准化订阅链接、配合第三方通用客户端实现国内外规则分流的节点服务。对于日常需要同时访问国内外网站的中文用户，机场通常比传统全局 VPN 更省心灵活。',
    relatedHref: '/articles/ladder-airport-selection-guide/',
    relatedLabel: '阅读《梯子推荐：2026–2027 机场服务选择指南》',
  },
  {
    category: 'A. 机场基础知识',
    q: '自己买海外 VPS 搭节点好，还是直接使用现成机场好？',
    a: '自建 VPS 适合具备 Linux 运维基础、只需要单一固定 IP 的技术爱好者，但直连公网线路在晚高峰容易出现国际出口拥塞与 IP 被封风险。成熟机场通过集中采购 IPLC/IEPL 专线或多线 BGP 中转分摊带宽成本，同时提供多地区冗余节点，对绝大多数办公、科研与日常用户更具性价比。',
    relatedHref: '/lines/',
    relatedLabel: '进入机场线路知识百科',
  },

  // B. 机场推荐与选择 (4)
  {
    category: 'B. 机场推荐与选择',
    q: '新手第一次选机场，最应该先看哪几个硬指标？',
    a: '建议按四个先后顺序筛选：第一看跨境线路架构（优先 IPLC、IEPL 专线或成熟 BGP 中转，避开无说明的廉价直连）；第二看流量倍率是否透明（全节点 1x 倍率最省心）；第三看协议与客户端兼容度（至少支持 Clash Verge Rev / Shadowrocket）；第四看是否提供低门槛月付供本地试测。',
    relatedHref: '/articles/best-airport-guide-2027/',
    relatedLabel: '阅读《2027 好用机场推荐与筛选框架》',
  },
  {
    category: 'B. 机场推荐与选择',
    q: '机场节点数量越多就代表速度越快、越稳定吗？',
    a: '并非如此。节点数量只能说明地区覆盖广度和备选余地，真正决定使用体验的是跨境段传输质量、单节点带宽冗余以及服务商对用户超售比例的控制。如果一条全线 IPLC 专线配备 100–200 个健康节点，其晚高峰体验往往远优于 400 个严重拥挤的普通直连节点。',
    relatedHref: '/articles/stable-airport-guide/',
    relatedLabel: '阅读《稳定机场推荐：线路与体验判断方法》',
  },
  {
    category: 'B. 机场推荐与选择',
    q: '为什么机场优选将边缘节点（EdgeNova）设为全站唯一主推品牌？',
    a: '边缘节点（EdgeNova）在架构均衡度与套餐灵活性上较为全面：全线 IPLC 专线、200+ 全球节点、全节点统一 1x 流量倍率且不限制同时在线设备数，同时覆盖 ¥22/月标准月付、¥89/年限时年付和 ¥168/200GB 一次性不限时流量包，能够覆盖从新手到主力办公的常见场景。同时我们也完整收录其余 11 家品牌供中立对比。',
    relatedHref: '/brands/edgenova/',
    relatedLabel: '查看边缘节点完整品牌档案',
  },
  {
    category: 'B. 机场推荐与选择',
    q: '多台设备（电脑、手机、平板、路由器）同时使用怎么选机场？',
    a: '优先选择明确标注“不限同时在线设备数”或支持家庭多端并发的品牌，例如边缘节点、极连云、光年梯、速界、快狸与大佬云。同时注意不要把个人订阅分享给陌生人或公开贴到社交平台，避免因异常高频多地并发触发风控重置。',
    relatedHref: '/compare/',
    relatedLabel: '在对比工具中筛选设备支持规则',
  },

  // C. 机场套餐与价格 (4)
  {
    category: 'C. 机场套餐与价格',
    q: '初次购买机场，选择月付还是直接买年付更划算？',
    a: '首次接触任何新品牌都强烈建议从月付起步。国内电信、联通、移动在不同省份与城市的国际出口路由存在差异，先花 ¥15–¥25 买一个月在早中晚高峰实测常用节点和 AI/流媒体表现，确认顺手后再决定是否转为季付或年付，可以把试错成本降到最低。',
    relatedHref: '/articles/monthly-vs-annual-plans/',
    relatedLabel: '阅读《机场月付和年付怎么选择》',
  },
  {
    category: 'C. 机场套餐与价格',
    q: '一次性不限时流量包适合哪类人群？会按月清零吗？',
    a: '一次性不限时流量包（例如边缘节点 ¥168/200GB 或极连云 ¥399/600GB）的核心特点是流量用完为止、不按月重置，特别适合每月流量消耗低于 20GB 的轻度资料查阅用户，或者已经有一条主力月付机场、希望配置第二条应急备用线路的人群。',
    relatedHref: '/articles/onetime-unlimited-time-plans-guide/',
    relatedLabel: '阅读《机场一次性不限时流量包怎么选》',
  },
  {
    category: 'C. 机场套餐与价格',
    q: '市面上标价“几块钱不限流量”的超低价机场靠谱吗？',
    a: '需要高度警惕。跨境专线与优质 BGP 带宽成本客观存在，极低价却宣称“不限流/千兆专线”的套餐往往依赖极高比例超售、普通易拥堵直连线路，或者通过极短周期引流后迅速停服。更理性的做法是选择定价透明、月付在 ¥15–¥25 合理区间的正规档位。',
    relatedHref: '/articles/cheap-airport-comparison/',
    relatedLabel: '阅读《便宜机场推荐：月付成本对比》',
  },
  {
    category: 'C. 机场套餐与价格',
    q: '限时年付套餐（如 ¥89/年）算不算可以按月 7 元多付款？',
    a: '不是。限时年付属于一次性按年结算的特定周期套餐，只是折算后月均成本较低，下单时仍需一次性支付全年费用，且每月重置额度通常低于标准月付档。购买前请务必在官网商店页确认计费周期与每月重置流量规则。',
    relatedHref: '/value-airports/',
    relatedLabel: '进入高性价比机场推荐专题',
  },

  // D. 机场节点与线路 (4)
  {
    category: 'D. 机场节点与线路',
    q: 'IPLC 专线和 IEPL 专线有什么核心区别？',
    a: 'IPLC（国际私用出租线路）与 IEPL（国际以太网专线）都属于点对点跨境内网通道，绕过拥挤的公网国际出口。IPLC 源于传统 SDH 电信体系，IEPL 基于现代以太网架构、带宽调度更灵活。对终端用户来说，两者在晚高峰抗丢包与低抖动上均显著优于普通公网直连。',
    relatedHref: '/articles/iepl-vs-iplc-difference/',
    relatedLabel: '深度阅读《IEPL 与 IPLC 专线区别》',
  },
  {
    category: 'D. 机场节点与线路',
    q: 'BGP 三网优化中转机场适合什么预算和使用场景？',
    a: 'BGP 中转通过在境内部署接入电信、联通、移动三网的智能入口机房，再经由优化链路转发至海外落地节点。它在控制套餐单价方面优势明显（如 ¥15/月起步档），非常适合预算敏感型用户、新手入门及常规办公查阅。',
    relatedHref: '/articles/bgp-transit-airport-explained/',
    relatedLabel: '阅读《BGP 中转机场原理解析》',
  },
  {
    category: 'D. 机场节点与线路',
    q: '香港、日本、新加坡、美国和台湾节点分别适合什么用途？',
    a: '香港与台湾节点物理距离最近，适合日常网页浏览、开发拉取代码和低延迟办公；日本与新加坡节点在亚太延迟与 AI/流媒体兼容性之间最为均衡，是主力常用地区；美国节点覆盖最广，适合访问限定美区的 AI 工具、海外学术库与流媒体片源。',
    relatedHref: '/articles/node-regions-selection-guide/',
    relatedLabel: '阅读《机场节点地区怎么选择》',
  },
  {
    category: 'D. 机场节点与线路',
    q: '使用 ChatGPT、Claude 或 Gemini 应该如何挑选节点？',
    a: '主流海外 AI 服务对香港 IP 通常存在地区限制，使用香港节点容易直接报错或触发账号风控。建议在客户端分流规则中为 OpenAI / Anthropic / Google Gemini 单独建立策略组，固定指向美国、日本或新加坡等支持地区的稳定节点，并尽量减少短时间内跨国频繁切换 IP。',
    relatedHref: '/articles/ai-tools-network-node-guide/',
    relatedLabel: '查看《AI 工具网络节点选择攻略》',
  },

  // E. VPN与机场区别 (4)
  {
    category: 'E. VPN与机场区别',
    q: '传统商业 VPN 和机场在原理和使用体验上有什么本质不同？',
    a: '传统商业 VPN 多基于 OpenVPN、WireGuard 或 IKEv2 协议，通常提供品牌专属一键客户端，但默认全局加密转发且容易在跨境公网受干扰；现代机场采用 Shadowsocks、Trojan、VLESS、Hysteria2 等轻量协议，通过通用客户端实现毫秒级国内外规则分流，访问国内 App 不绕路且晚高峰专线更稳。',
    relatedHref: '/articles/vpn-vs-airport-recommendations/',
    relatedLabel: '阅读《VPN 推荐与机场推荐有什么区别》',
  },
  {
    category: 'E. VPN与机场区别',
    q: '为什么很多海外知名大牌 VPN 在国内反而不如专线机场稳定？',
    a: '国际知名 VPN 的主要市场在欧美本地隐私保护与公共 Wi-Fi 加密，其服务器大多走普通国际公网直连，既没有针对国内电信/联通/移动做 BGP 中转优化，也很少采购高成本的 IPLC/IEPL 跨境专线，因此在国内晚高峰或特殊网络波动期更容易断连。',
    relatedHref: '/vpn-airports/',
    relatedLabel: '进入 VPN 机场专题页',
  },
  {
    category: 'E. VPN与机场区别',
    q: '机场的“规则分流模式”比传统 VPN 的全局模式好在哪里？',
    a: '开启规则模式（Rule）后，国内常见网站、微信、网银和本地视频会直接走本地宽带，不消耗机场套餐流量也不会变慢；只有访问海外学术、开发文档、AI 工具或海外流媒体时才自动走代理节点，既节省流量又大幅提升日常流畅度。',
    relatedHref: '/clash-airports/',
    relatedLabel: '查看 Clash 机场与规则分流专题',
  },
  {
    category: 'E. VPN与机场区别',
    q: '传统 VPN 的一键 App 和机场第三方客户端哪个上手更难？',
    a: '传统 VPN 下载登录即可点连接，确实少了一步复制订阅链接的操作；但现代机场客户端（如 Clash Verge Rev、Shadowrocket、FlClash）也已高度图形化，首次只需复制订阅链接粘贴导入（耗时约 2 分钟），后续日常使用同样是一键开关。',
    relatedHref: '/clash-tutorials/',
    relatedLabel: '查看 3 分钟图文客户端教程',
  },

  // F. Clash与客户端 (4)
  {
    category: 'F. Clash与客户端',
    q: '2026–2027 年 Windows 和 macOS 分别推荐哪款 Clash 客户端？',
    a: '原版 Clash for Windows 与 ClashX 已停止维护。当前 Windows 与 macOS 均首选持续活跃更新、基于 Mihomo（Clash.Meta）内核的 Clash Verge Rev；偏好极简轻量的 Windows 用户也可选择 v2rayN，进阶多协议用户则可关注 FlClash 或 sing-box 图形前端。',
    relatedHref: '/articles/windows-clash-verge-rev-guide/',
    relatedLabel: '阅读《Windows Clash Verge Rev 导入教程》',
  },
  {
    category: 'F. Clash与客户端',
    q: 'iPhone / iPad（iOS）怎么配置机场？一定要用 Shadowrocket 吗？',
    a: 'iOS 端最普及、兼容性最广的客户端是 Shadowrocket（俗称小火箭），支持 Shadowsocks、Trojan、VMess、VLESS、Hysteria2 等几乎所有主流协议，一次买断即可长期使用。此外，偏好 Clash YAML 规则体系的进阶用户也可以考虑 Stash。',
    relatedHref: '/articles/iphone-shadowrocket-guide/',
    relatedLabel: '阅读《iPhone Shadowrocket 小火箭教程》',
  },
  {
    category: 'F. Clash与客户端',
    q: 'Mihomo 内核和 sing-box 内核有什么区别？普通用户怎么选？',
    a: 'Mihomo（原 Clash.Meta）完全延续了 Clash 的 YAML 配置与策略组生态，绝大多数机场原生提供 Clash 订阅，开箱即用；sing-box 是新一代高性能跨平台代理内核，内存占用更低、对现代协议支持极快。普通用户优先选 Mihomo 系客户端，重度多端折腾或路由器用户可体验 sing-box。',
    relatedHref: '/articles/mihomo-airport-setup-guide/',
    relatedLabel: '阅读《Mihomo 内核与客户端配置指南》',
  },
  {
    category: 'F. Clash与客户端',
    q: '客户端里的“系统代理”和“TUN 虚拟网卡模式”有什么区别？',
    a: '“系统代理”仅接管遵循操作系统代理设置的软件（如 Chrome、Edge 等浏览器），部分命令行终端、游戏客户端或桌面 App 不会走代理；开启“TUN 模式”会在系统底层接管全部网络流量，让终端（Git、npm、Python）、桌面端 AI 工具与联机软件都能正常通过规则分流。',
    relatedHref: '/articles/macos-airport-client-guide/',
    relatedLabel: '查看桌面客户端增强模式教程',
  },

  // G. 机场订阅 (4)
  {
    category: 'G. 机场订阅',
    q: '机场订阅链接怎么获取？不同客户端要复制不同的链接吗？',
    a: '购买套餐后登录机场官网用户面板，通常在“仪表盘”或“我的订阅”区域即可找到“一键导入”或“复制订阅链接”。现代机场大多采用通用自适应订阅，客户端拉取时会自动识别 User-Agent 并下发对应格式（Clash YAML / Shadowrocket / Base64 / sing-box）。',
    relatedHref: '/articles/airport-subscription-guide/',
    relatedLabel: '阅读《机场订阅链接获取与管理指南》',
  },
  {
    category: 'G. 机场订阅',
    q: '订阅链接需要多久更新一次？设置自动更新好不好？',
    a: '机场会不定期维护、扩容节点或更换中转入口域名，建议在客户端中开启每 12 小时或 24 小时自动更新一次订阅。如果在某天突然发现大部分节点同时超时，第一时间手动点击“更新订阅”往往就能拉取到最新可用节点。',
    relatedHref: '/articles/airport-subscription-expired-fix/',
    relatedLabel: '查看《机场订阅失效与重置恢复指南》',
  },
  {
    category: 'G. 机场订阅',
    q: 'Clash 提示订阅更新失败（超时 / 403 / 证书错误）怎么办？',
    a: '按顺序检查四点：1）确认操作系统时间已开启自动网络同步；2）检查是否不小心开启了“仅通过代理更新订阅”而当前代理已断开；3）登录官网核对套餐是否到期、流量是否耗尽或订阅域名是否更新；4）尝试在客户端配置设置中切换更新方式或重启客户端。',
    relatedHref: '/articles/clash-subscription-update-failed/',
    relatedLabel: '阅读《Clash 订阅更新失败 8 步排障》',
  },
  {
    category: 'G. 机场订阅',
    q: '怀疑订阅链接不小心泄露给别人了怎么办？',
    a: '请立即登录机场官网用户中心，找到“重置订阅信息 / Reset Subscription”按钮。重置后旧的订阅链接会立刻作废，别人将无法再消耗你的流量；随后你只需把新生成的订阅链接重新导入自己的各个设备即可。',
    relatedHref: '/articles/airport-security-risk-checklist/',
    relatedLabel: '阅读《机场订阅安全与隐私保护指南》',
  },

  // H. 机场连接问题 (4)
  {
    category: 'H. 机场连接问题',
    q: '客户端显示已连接，但浏览器完全打不开海外网页怎么办？',
    a: '先确认是否已勾选开启“系统代理”或“TUN 模式”，再检查浏览器是否安装了冲突的代理插件（如旧的 SwitchyOmega 规则未关闭）。其次尝试在客户端节点列表中手动切换另一个地区节点并测试真实 URL 连通性，排除单个节点维护的可能。',
    relatedHref: '/articles/airport-connection-troubleshooting/',
    relatedLabel: '阅读《机场节点连接失败完整排查法》',
  },
  {
    category: 'H. 机场连接问题',
    q: '为什么白天速度很快，一到晚上 20:00–23:00 就卡顿？',
    a: '晚高峰期间居民宽带国际出口流量激增，普通直连线路和部分中转入口容易出现丢包与排队拥塞。短期可通过切换同地区冷门负载较低的节点、避开热门香港主节点改用日本或新加坡节点缓解；长期若追求晚高峰稳定，建议优先选择全线 IPLC 或 IEPL 专线机场。',
    relatedHref: '/articles/peak-hours-slow-speed-causes/',
    relatedLabel: '阅读《机场晚高峰速度慢的常见原因》',
  },
  {
    category: 'H. 机场连接问题',
    q: '测延迟显示数字很高，或者全部节点显示 Timeout 超时怎么排查？',
    a: '全部节点同时 Timeout 通常有四个常见原因：系统时间与标准时间偏差超过 60 秒（导致 VMess/Trojan 校验失败）、本地宽带或路由器防火墙拦截、套餐已到期或流量归零、以及订阅长期未更新导致入口 IP 过期。逐一核对即可快速定位。',
    relatedHref: '/articles/high-latency-troubleshooting/',
    relatedLabel: '阅读《机场节点延迟高排查指南》',
  },
  {
    category: 'H. 机场连接问题',
    q: '手机从 Wi-Fi 切换到 4G/5G 时经常断流，需要怎么优化？',
    a: '移动网络切换会导致现有 TCP 连接失效，部分客户端需要短暂重连。建议保持客户端为最新版本，在设置中开启“网络切换自动重连”或优先使用基于 UDP/QUIC 恢复更快的协议（如支持 Hysteria2 的节点），也可参考针对移动端切换优化的线路方案。',
    relatedHref: '/articles/android-airport-setup-guide/',
    relatedLabel: '查看移动端客户端优化配置',
  },

  // I. 流量与倍率 (4)
  {
    category: 'I. 流量与倍率',
    q: '机场倍率是什么意思？1x、2x、0.5x 分别怎么扣流量？',
    a: '倍率是套餐流量结算系数：1x 倍率下实际使用 1GB 扣除 1GB；2x 倍率节点使用 1GB 会扣除 2GB（常见于昂贵的冷门专线或高成本落地）；0.5x 低倍率节点则使用 1GB 仅扣除 0.5GB。选机场时优先核对常用主力节点是否为 1x 倍率。',
    relatedHref: '/articles/airport-traffic-multiplier-explained/',
    relatedLabel: '阅读《机场 1x 倍率与流量计算详解》',
  },
  {
    category: 'I. 流量与倍率',
    q: '普通人日常办公、刷网页、看视频，每个月大概需要多少 GB 流量？',
    a: '仅查资料、收发邮件、使用文字类 AI 工具通常每月 20–50GB 足够；如果每天观看 1–2 小时 1080P YouTube 或 Netflix，建议准备 100–150GB/月；若经常看 4K 视频、同步海外网盘或多人共享，则建议直接评估 200–500GB/月档位。',
    relatedHref: '/articles/traffic-consumption-cost-analysis/',
    relatedLabel: '阅读《机场流量消耗与套餐成本分析》',
  },
  {
    category: 'I. 流量与倍率',
    q: '感觉套餐流量掉得特别快，可能是什么原因导致的？',
    a: '最常见的五大元凶包括：1）不小心把客户端切成了“全局模式（Global）”，导致国内视频和系统更新全走了代理流量；2）误连了 2x/3x 高倍率节点；3）后台网盘（OneDrive、iCloud、Google Drive）或 BT/PT 下载工具走了代理；4）YouTube 默认自动播放 4K 画质；5）订阅链接外泄被他人盗用。',
    relatedHref: '/articles/traffic-not-enough-solutions/',
    relatedLabel: '阅读《机场套餐流量不够与偷跑排查》',
  },
  {
    category: 'I. 流量与倍率',
    q: '月付套餐月底没用完的流量会结转到下个月吗？',
    a: '绝大多数月付周期套餐采用“按购买日每 30 天（或每月 1 日）重置配额”的规则，当月剩余流量不会累计到下个月。如果你的用量波动极大，可以搭配一个一次性不限时流量包作为补充，避免长期为用不完的月度配额买单。',
    relatedHref: '/articles/onetime-unlimited-time-plans-guide/',
    relatedLabel: '对比月付重置与一次性不限时流量包',
  },

  // J. 退款与购买注意事项 (4)
  {
    category: 'J. 退款与购买注意事项',
    q: '机场套餐付款前最应该核对哪几项信息？',
    a: '付款前务必完成四项核对：1）核对计费周期（区分月付、年付、一次性不限时，避免把年付当月付）；2）核对流量重置规则与节点倍率说明；3）核对支持协议是否匹配你手头的客户端版本；4）核对服务条款中的设备并发数与退款说明，首次购买优先月付小额试错。',
    relatedHref: '/articles/airport-refund-buying-guide/',
    relatedLabel: '阅读《机场购买注意事项与付款前核对清单》',
  },
  {
    category: 'J. 退款与购买注意事项',
    q: '买完机场发现本地连不上或不好用，通常能申请退款吗？',
    a: '行业内绝大多数机场属于即时交付的虚拟带宽资源服务，官网条款通常不提供无理由退款，少数品牌仅在未使用流量且符合特定小时内才支持工单审核。因此“先买最低门槛月付测试，绝不在未体验前直接买多年套餐”是最稳妥的资金保护原则。',
    relatedHref: '/articles/airport-refund-buying-guide/',
    relatedLabel: '查看机场退款规则与避坑指南',
  },
  {
    category: 'J. 退款与购买注意事项',
    q: '遇到套餐未到账或节点大面积异常时，应该怎么联系机场客服？',
    a: '正规机场均在官网用户面板内置了“提交工单（Ticket）”系统，部分品牌还提供官方 Telegram 频道或通知群查看维护公告。提交工单时附上订单号、使用的客户端名称和报错截图，通常能更快获得准确回复，切勿轻信非官方渠道的陌生私信。',
    relatedHref: '/articles/airport-refund-buying-guide/',
    relatedLabel: '查看工单反馈与售后核对建议',
  },
  {
    category: 'J. 退款与购买注意事项',
    q: '网上看到的各种机场优惠码都能直接用吗？',
    a: '不一定。许多第三方页面列出的优惠码可能早已过期或仅限特定年付档位。机场优选坚持不在未经官网实时验证的情况下随意展示过时优惠码，建议你在官网结算页以实时显示的最终应付金额为准。',
    relatedHref: '/about/',
    relatedLabel: '了解机场优选资料核验标准',
  },

  // K. 网络隐私与安全 (4)
  {
    category: 'K. 网络隐私与安全',
    q: '注册机场账号时，在密码和邮箱安全上有什么建议？',
    a: '强烈建议使用专门的独立邮箱与密码管理器生成的随机高强度密码，绝不要把你的常用主邮箱密码、网银密码或主力社交账号密码复用到机场站点。特别是当个别站点入口为 HTTP 协议（如本库已明确提示的榴莲云入口）时，更必须严格做到独立密码隔离。',
    relatedHref: '/articles/airport-security-risk-checklist/',
    relatedLabel: '阅读《机场服务风险识别与隐私安全指南》',
  },
  {
    category: 'K. 网络隐私与安全',
    q: '使用机场代理时，访问 HTTPS 网站的内容会被机场看到吗？',
    a: '现代网站普遍启用了端到端 HTTPS/TLS 加密，代理服务器通常只能看到你连接的目标域名（SNI）与流量大小，无法直接解密你在 HTTPS 页面内输入的账号密码或聊天正文。但为了更高的隐私安全，仍应避免在未加密的 HTTP 网站提交敏感信息，并优先选择支持现代加密协议的客户端。',
    relatedHref: '/articles/airport-security-risk-checklist/',
    relatedLabel: '深入了解代理链路隐私边界',
  },
  {
    category: 'K. 网络隐私与安全',
    q: '从哪里下载 Clash Verge Rev、v2rayN 或 sing-box 才安全？',
    a: '务必只从对应开源项目的官方 GitHub Releases 页面或官方应用商店（如 iOS App Store）下载客户端，切勿在搜索引擎广告位或不明中文下载站下载所谓“破解版”“汉化集成版”安装包，以防夹带木马或恶意劫持插件。',
    relatedHref: '/clash-tutorials/',
    relatedLabel: '查看客户端安全获取与配置教程',
  },
  {
    category: 'K. 网络隐私与安全',
    q: '如何降低遇到机场突然停服或线路波动的风险？',
    a: '有三个务实习惯：第一，尽量避免一次性预付 2–3 年超长周期大额费用；第二，对远程办公或高频学习用户，采用“1 条主力月付专线（如边缘节点）+ 1 个一次性不限时备用流量包”的双线组合；第三，定期收藏官网最新防失联发布页或更新通知渠道。',
    relatedHref: '/articles/airport-security-risk-checklist/',
    relatedLabel: '查看完整风险防范清单',
  },
];
