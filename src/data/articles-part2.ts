import type { ArticleItem } from "./types.ts";

function buildArticle(opts: {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  quickAnswer: string;
  s1h: string;
  s1p: string[];
  s2h: string;
  s2p: string[];
  s3h: string;
  s3p: string[];
  faqQ: string;
  faqA: string;
  relatedLinks: { label: string; path: string }[];
}): ArticleItem {
  return {
    slug: opts.slug,
    title: opts.title,
    h1: opts.h1,
    description: opts.description,
    category: opts.category,
    publishedAt: "2026-11-30",
    updatedAt: "2026-12-02",
    readTime: "5 分钟",
    quickAnswer: opts.quickAnswer,
    toc: [
      { id: "s1", label: opts.s1h },
      { id: "s2", label: opts.s2h },
      { id: "s3", label: opts.s3h }
    ],
    sections: [
      { id: "s1", heading: opts.s1h, paragraphs: opts.s1p },
      { id: "s2", heading: opts.s2h, paragraphs: opts.s2p },
      { id: "s3", heading: opts.s3h, paragraphs: opts.s3p }
    ],
    faqs: [{ q: opts.faqQ, a: opts.faqA }],
    sources: ["vpncloud.blog 网络技术与流媒体公开资料整理（2026-12）"],
    relatedLinks: opts.relatedLinks
  };
}

export const articlesPart2: ArticleItem[] = [
  // === Cluster 4: Streaming, Social & Cross-border (12 articles) ===
  buildArticle({
    slug: "netflix-4k-bandwidth-traffic-calc",
    title: "看一场 Netflix 4K 电影会消耗多少机场流量？实算参考",
    h1: "观看 Netflix 与 YouTube 4K 的机场流量消耗测算",
    description: "按官方公开的 1080p 与 4K HDR 码率标准，算清每天追剧 1–2 小时每月需要多大机场流量套餐。",
    category: "流媒体指南",
    quickAnswer: "Netflix 官方标称 4K UHD 每小时约消耗 **7 GB** 流量，1080p 高清每小时约 **3 GB**。如果每天看 1 小时 4K 剧集，一个月大约需要 **210 GB**，建议直接选 200GB–350GB 以上的月付套餐。",
    s1h: "一、主流海外视频平台每小时参考流量",
    s1p: [
      "根据公开视频编码平均码率：YouTube 1080p60 每小时约 1.5–2.5 GB，4K HDR 每小时约 6–10 GB；Netflix 1080p 约 3 GB/小时，4K Dolby Vision 约 7 GB/小时。"
    ],
    s2h: "二、不同观影习惯对应的月流量档位",
    s2p: [
      "周末看几集 1080p 剧集（每月约 40–60GB），100GB–120GB 入门包足够；每天稳定刷 4K 视频或有 Apple TV 客厅观影需求，强烈建议挑选 200GB–500GB 套餐（如微风网络、飞猫云畅享版或专线 350GB 进阶版）。"
    ],
    s3h: "三、避开高倍率节点吞流量",
    s3p: [
      "观看 4K 前确认所用节点是否为 1x 基准倍率；如果误连 2x 或 3x 节点，看一场两小时电影就会扣除 30–40GB 套餐额度。"
    ],
    faqQ: "在手机小屏看 Netflix 需要开 4K 吗？",
    faqA: "手机屏幕尺寸下 1080p 清晰度已足够锐利，把播放画质设为中/高即可节省超过一半机场流量。"
    ,
    relatedLinks: [
      { label: "300GB–500GB 大流量机场套餐对比", path: "blog/high-traffic-300gb-plans-compare/index.html" },
      { label: "流媒体解锁机场推荐专题", path: "recommend/streaming/index.html" }
    ]
  }),
  buildArticle({
    slug: "netflix-self-vs-non-self-drama",
    title: "Netflix 自制剧与非自制剧解锁差异：原生 IP 与 DNS 解锁科普",
    h1: "Netflix 自制剧 vs 非自制剧解锁差异原理解析",
    description: "解释为什么有时只能搜到《怪奇物语》等 Netflix 原创剧却搜不到第三方版权电影，以及机场如何实现全解锁。",
    category: "流媒体指南",
    quickAnswer: "当 Netflix 检测出代理数据中心 IP 时，不会直接封号，而是仅展示拥有全球版权的 Netflix Originals（自制剧），隐藏第三方购买的区域版权剧集；只有使用原生住宅/双 ISP IP 或后端解锁 DNS 的节点才能看全库非自制剧。",
    s1h: "一、三种常见的 Netflix 解锁状态",
    s1p: [
      "1）完全屏蔽（罕见）；2）仅解锁自制剧（常见于普通机房未配置解锁的中转节点）；3）全解锁（可看各地完整版权剧与热门电影）。"
    ],
    s2h: "二、为什么港澳台与新加坡片库最受欢迎",
    s2p: [
      "香港、台湾与新加坡节点通常自带完整繁体/简体中文字幕比例最高；日本节点则拥有最丰富的动漫新番库。"
    ],
    s3h: "三、购买机场后如何自测",
    s3p: [
      "使用流媒体解锁测试网站或直接在 Netflix 搜索非自制经典电影（如《绝命毒师》或当地院线片），搜得到即可确认该节点解锁正常。"
    ],
    faqQ: "为什么同一家机场香港 1 号能看非自制剧，香港 2 号不行？",
    faqA: "因为不同落地机房 IP 或 DNS 解锁池会轮换维护，只需在同一地区分组切换另一条标注解锁的节点即可。"
    ,
    relatedLinks: [
      { label: "原生 IP 与流媒体解锁词条", path: "glossary/native-ip-unlock/index.html" },
      { label: "流媒体解锁机场推荐", path: "recommend/streaming/index.html" }
    ]
  }),
  buildArticle({
    slug: "disney-plus-hbo-region-guide",
    title: "Disney+、Max 与 Hulu 跨区片库节点地区选择指南",
    h1: "Disney+、Max（HBO）与 Hulu 节点地区选型指南",
    description: "梳理 Disney+、Max 与 Hulu 对不同国家节点 IP 的风控特点，帮助剧迷挑选正确的香港、新加坡、台湾或美国节点。",
    category: "流媒体指南",
    quickAnswer: "Disney+ 优先使用香港、台湾、新加坡节点（中文字幕齐全）；Max 与 Hulu 则高度依赖干净的美国或指定上线区节点，对普通机房 IP 拦截较为严格。",
    s1h: "一、Disney+ 地区差异",
    s1p: [
      "港台新地区 Disney+ 的 Star 频道片库丰富且字幕适配极佳；如果节点提示「Error Code 83」或无法进入首页，说明当前落地 IP 未解锁或触发设备地区校验。"
    ],
    s2h: "二、Max 与 Hulu 对美区 IP 要求更高",
    s2p: [
      "Hulu 几乎只开放美国与日本（独立版）且对常见 IDC 数据中心 IP 封锁较严，建议挑选标注支持双 ISP 原生落地的美国节点尝试。"
    ],
    s3h: "三、客户端规则锁定",
    s3p: [
      "在 Clash 分流组里把 `Disney+`、`HBO` 单独指定至对应已解锁的港/美节点，避免主节点切换影响正在追的剧。"
    ],
    faqQ: "Apple TV 上看 Disney+ 总是转圈怎么办？",
    faqA: "检查 DNS 是否发生泄露（关闭路由/设备多余本地 DNS），同时确保选择 500 Mbps 以上端口带宽的节点。"
    ,
    relatedLinks: [
      { label: "Apple TV 4K 流媒体代理教程", path: "guides/apple-tv-proxy-setup/index.html" },
      { label: "流媒体解锁机场推荐", path: "recommend/streaming/index.html" }
    ]
  }),
  buildArticle({
    slug: "youtube-premium-4k-buffering",
    title: "YouTube 4K 缓冲卡顿排查：线路带宽、QUIC 与 DNS 原因",
    h1: "YouTube 看 4K 视频总是转圈缓冲的 4 个排查原因",
    description: "明明节点测速延迟只有十几毫秒，为什么 YouTube 4K 依然降到 480p 或卡顿？拆解 QUIC/UDP、浏览器硬解与带宽原因。",
    category: "流媒体指南",
    quickAnswer: "YouTube 默认优先走基于 UDP 的 QUIC（HTTP/3）协议传输视频流；如果机场节点或本地防火墙对 UDP 限速丢包，就会导致 4K 缓冲卡顿。尝试在 Chrome `chrome://flags` 临时关闭 Experimental QUIC protocol，或换用支持稳健 UDP 的专线节点往往立刻改善。",
    s1h: "一、查看统计信息（Stats for nerds）里的 Connection Speed",
    s1p: [
      "在 YouTube 视频画面右键选择「详细统计信息」，观看 4K60fps 需要 `Connection Speed` 稳定在 25,000–40,000 Kbps 以上。若低于 10,000 Kbps，说明当前线路晚高峰带宽不足。"
    ],
    s2h: "二、QUIC UDP 协议受阻问题",
    s2p: [
      "不少国内宽带会对长连接大流量 UDP 进行 QoS 限速。如果在系统代理下关掉浏览器的 QUIC 强制走 TCP HTTPS，有时反而能跑出更高的持续吞吐。"
    ],
    s3h: "三、选择就近亚洲节点降低首屏缓冲",
    s3p: [
      "看 YouTube 并不需要挑美国节点，香港、台湾、日本与新加坡通常能就近命中 Google 亚洲边缘缓存节点，拖拽进度条响应更快。"
    ],
    faqQ: "为什么 YouTube Premium 会员在印度/土耳其节点买完后，日常看视频也要挂那些国家吗？",
    faqA: "不用。日常播放可以直接使用香港、日本或新加坡高速节点，无需长期留在低速冷门节点。"
    ,
    relatedLinks: [
      { label: "什么是晚高峰 QoS 拥堵与丢包", path: "blog/evening-peak-qos-congestion/index.html" },
      { label: "什么是节点流量倍率", path: "glossary/traffic-multiplier/index.html" }
    ]
  }),
  buildArticle({
    slug: "bilibili-hk-tw-unlock-guide",
    title: "Bilibili 港澳台限定番剧与巴哈姆特动画疯解锁节点选择",
    h1: "Bilibili 港澳台限定与动画疯解锁设置教程",
    description: "说明如何让 B 站主站保持国内直连高速观看，而仅针对港澳台限定番剧接口走香港/台湾解锁节点。",
    category: "流媒体指南",
    quickAnswer: "大多数 Clash 规则集自带「哔哩哔哩港澳台」独立分组：只需将该分组设为台湾或香港解锁节点，同时保持主规则「国内直连」，即可既不影响国内视频高速加载，又能正常观看港澳台限定番剧。",
    s1h: "一、台湾节点往往比香港节点更稳",
    s1p: [
      "巴哈姆特动画疯（ani.gamer.com.tw）仅限台湾本地原生 IP 访问，因此选一个支持台湾流媒体解锁的机场节点（如微风网络、飞猫云、隐形人、闪跃、灵猫等均包含台湾地区节点）可同时兼顾动画疯与 B 站港澳台。"
    ],
    s2h: "二、不要开启全局模式看 B 站",
    s2p: [
      "全局模式会把普通国内 UP 主视频流量全部绕道海外再回国内，不仅速度变慢还会白白消耗大量机场月流量。"
    ],
    s3h: "三、排查依然提示版权受限",
    s3p: [
      "如果选了台湾节点仍报错，请检查浏览器安全 DNS 是否关闭，以及机场该条台湾节点是否确实配置了当地流媒体解锁。"
    ],
    faqQ: "动画疯可以跳过广告吗？",
    faqA: "那是平台会员权益，与代理节点无关，稳定节点的意义在于让你通过台湾地区 IP 认证并流畅加载 1080p 视频流。"
    ,
    relatedLinks: [
      { label: "台湾节点（HiNet / Chief）作用解析", path: "blog/taiwan-nodes-hinet-chief/index.html" },
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  }),
  buildArticle({
    slug: "tiktok-shop-node-purity",
    title: "跨境电商运营 TikTok 对家宽/双 ISP 原生节点的要求",
    h1: "TikTok 运营与跨境直播对节点 IP 纯净度的要求",
    description: "解析 TikTok 零播放、黑屏与账号限流背后的 IP 归属与原生度原因，区分普通机场节点与专业静态住宅 IP 的边界。",
    category: "跨境电商",
    quickAnswer: "普通大众机场节点虽然能刷 TikTok 看视频（解锁双 ISP 落地），但因多人共用同一出口 IP，**只适合个人浏览娱乐或前期看市场**；若做正式 TikTok Shop 矩阵养号、挂车带货或跨境直播，仍需评估独享静态住宅 IP 与干净手机环境，切忌用共享机场直接重度起号。",
    s1h: "一、个人刷剧看 TikTok vs 商业起号的本质区别",
    s1p: [
      "机场节点追求的是多线程大带宽和多人共享性价比，即便配置了原生/双 ISP 落地，每天仍有几十上百位用户从同一个 IP 访问 TikTok；而商业风控会检测同一 IP 下的设备账号密度。"
    ],
    s2h: "二、手机端使用 TikTok 的基础防关联要点",
    s2p: [
      "拔掉国内运营商 SIM 卡或关闭定位权限、手机系统语言与时区匹配目标节点国家（如新加坡/美国/英国）、使用原生解锁节点避免 DNS 泄露。"
    ],
    s3h: "三、合理分配预算",
    s3p: [
      "日常选品、看竞品视频与使用海外电商后台查资料，选用稳定专线机场即可；核心店铺主号登录则建议独立固定 IP 环境。"
    ],
    faqQ: "为什么插着国内电话卡连机场打开 TikTok 还是黑屏无网络？",
    faqA: "早期或特定版本 TikTok 客户端会读取手机 SIM 卡 MCC 国家码并直接屏蔽，需配合拔卡或合规海外测试环境。"
    ,
    relatedLinks: [
      { label: "新加坡节点在东南亚电商中的作用", path: "blog/singapore-nodes-southeast-asia/index.html" },
      { label: "Amazon / Shopify 卖家防关联须知", path: "blog/cross-border-amazon-shopify-ip/index.html" }
    ]
  }),
  buildArticle({
    slug: "spotify-apple-music-region",
    title: "Spotify 与海外区 Apple Music 账号跨区听歌代理策略",
    h1: "Spotify 与海外区 Apple Music 代理与分流策略",
    description: "说明 Spotify 免费版 14 天地区漫游限制及付费家庭组对节点 IP 的要求，给出省流量的分流建议。",
    category: "流媒体指南",
    quickAnswer: "Spotify 付费会员（Individual/Family）在全球旅行均可直连或代理听歌，几乎不限制日常 IP 归属；只有 Spotify 免费版用户每 14 天必须使用账号注册地对应国家的节点登录一次以刷新漫游许可。",
    s1h: "一、Spotify 免费版「无法在海外使用超过 14 天」",
    s1p: [
      "如果你注册的是美区/港区/日区免费账号，客户端检测到非本地 IP 连续两周后会强制登出。此时只需打开机场连接一次账号所在国家节点重新登录即可恢复。"
    ],
    s2h: "二、Apple Music 无损音质下载流量估算",
    s2p: [
      "24-bit/192kHz 高解析度无损音频单曲可达 100MB 以上；在海外区 Apple Music 听歌建议先在 Wi-Fi 下缓存常听歌单，且通常大部分曲库直连 CDN 速度也很理想。"
    ],
    s3h: "三、家庭组验证地址提示",
    s3p: [
      "加入或创建跨区家庭组验证成员时，务必确保双方当时连接的节点处于同一目标国家。"
    ],
    faqQ: "Spotify 听歌需要一直开着 TUN 模式吗？",
    faqA: "不需要，在手机开启 Shadowrocket/Clash 规则分流或直连通常就能正常播放。"
    ,
    relatedLinks: [
      { label: "海外区 Apple ID 下载客户端安全提示", path: "blog/ios-us-apple-id-network-tips/index.html" },
      { label: "流媒体解锁机场推荐", path: "recommend/streaming/index.html" }
    ]
  }),
  buildArticle({
    slug: "twitch-kick-live-streaming",
    title: "观看 Twitch 1080p60 直播卡顿与低丢包线路选择",
    h1: "观看 Twitch / Kick 高清直播卡顿的线路优化指南",
    description: "直播流与点播视频最大的区别在于没有超前几十秒的缓冲余量，分析如何选节点与客户端配置看稳 1080p60。",
    category: "流媒体指南",
    quickAnswer: "看 Twitch 等实时海外直播对线路「连续 0 丢包稳定性」比峰值跑分更重要。建议选择亚洲就近节点（香港/日本/新加坡）或低抖动 IPLC/IEPL 专线，并在 Twitch 播放器设置中关闭低延迟模式（Low Latency）以换取更厚的安全缓冲。",
    s1h: "一、为什么点播 YouTube 流畅但 Twitch 直播一直卡",
    s1p: [
      "YouTube 点播可以预先缓存未来 30–60 秒的视频块，哪怕途中抖动 2 秒也不影响观看；而实时直播几乎没有预缓存空间，只要节点晚高峰出现瞬间丢包，画面就会立即转圈。"
    ],
    s2h: "二、播放器与客户端调优",
    s2p: [
      "点击 Twitch 视频右下角齿轮 → 高级 → 关闭「低延迟」，让播放器多缓存 3–5 秒容错；同时在机场客户端选择 IPLC/IEPL 专线节点而非高丢包的低价直连节点。"
    ],
    s3h: "三、聊天室弹幕 WebSocket 断连问题",
    s3p: [
      "如果画面流畅但右侧聊天室一直显示 Reconnecting，检查是否节点频繁切换或本地启用了冲突的浏览器广告过滤插件。"
    ],
    faqQ: "看 Twitch 挂台建议买多少流量套餐？",
    faqA: "1080p60 源码画质（约 6–8 Mbps）每小时约耗 3–3.5 GB；如果每天看 3 小时，每月预估需 300GB 左右配额。"
    ,
    relatedLinks: [
      { label: "稳定性维度机场参考榜", path: "ranking/stable/index.html" },
      { label: "300GB–500GB 大流量机场对比", path: "blog/high-traffic-300gb-plans-compare/index.html" }
    ]
  }),
  buildArticle({
    slug: "telegram-proxy-socks5-mtproto",
    title: "Telegram 客户端加载媒体慢？内置代理与 Clash 配合技巧",
    h1: "Telegram 加载图片视频缓慢的代理优化技巧",
    description: "解决 Telegram 电脑端和手机端文字能发但高清图片、视频下载只有几十 KB/s 的端口与规则分流问题。",
    category: "实用技巧",
    quickAnswer: "Telegram 桌面版有时即使开了系统代理，大文件下载依然缓慢或未走全速节点；最稳的做法是在 Telegram「Settings → Advanced → Connection type」手动添加本地客户端的 **SOCKS5 / HTTP 代理**（如 `127.0.0.1:7897`），或者开启 Clash TUN 模式。",
    s1h: "一、Telegram 桌面端显式填入本地代理",
    s1p: [
      "打开 Telegram Desktop → Settings → Advanced → Connection type → Use custom proxy，选择 SOCKS5（或 HTTP），Hostname 填 `127.0.0.1`，Port 填客户端本地混合端口（Clash 默认 `7897`/`7890`，v2rayN 默认 `10808`）。"
    ],
    s2h: "二、注意数据中心（DC）地理位置差异",
    s2p: [
      "国内/亚太注册的 Telegram 账号多分配在新加坡 DC5（对应香港/新加坡节点最快）；欧美号多分配在荷兰 DC4 或美国 DC1/DC2。如果发现加载慢，试试换连新加坡或美国节点往往有明显变化。"
    ],
    s3h: "三、警惕来历不明的公开 MTProto 代理",
    s3p: [
      "公开免费 MTProto 代理经常嵌入强推广告频道且稳定性极差，有成熟机场订阅时直接走本地 Clash/Shadowrocket 最安全高速。"
    ],
    faqQ: "手机版 Telegram 需要单独填本地代理吗？",
    faqA: "不需要。iOS/Android 开启 Shadowrocket 或 Clash Meta 后整个系统 VPN 隧道会自动接管 Telegram 全部流量。"
    ,
    relatedLinks: [
      { label: "Windows Clash 开启 TUN 模式教程", path: "guides/windows-clash-tun-mode/index.html" },
      { label: "新加坡节点适合哪些场景", path: "blog/singapore-nodes-southeast-asia/index.html" }
    ]
  }),
  buildArticle({
    slug: "cross-border-amazon-shopify-ip",
    title: "Amazon / Shopify 跨境卖家固定 IP 与防关联安全须知",
    h1: "Amazon / Shopify 卖家管理后台的 IP 安全边界须知",
    description: "提醒跨境电商卖家区分「普通查资料机场」与「店铺防关联静态环境」，切勿使用公共动态机场直接登录多店铺主后台。",
    category: "跨境电商",
    quickAnswer: "多账号运营 Amazon、eBay 或 PayPal 等高敏金融后台时，**绝对不要用多人共享、IP 随时变动的普通机场节点登录主店铺**。日常选品、看海外教程和用 ChatGPT 写文案可以用专线机场，而店铺后台登录必须使用独立指纹浏览器配固定静态住宅/紫鸟类独立环境。",
    s1h: "一、什么是电商平台账号关联风险",
    s1p: [
      "如果两位不同的亚马逊卖家凑巧连接了同一家机场的同一个美国落地节点登录卖家中心，平台风控极易判定两个店铺存在关联操作风险。"
    ],
    s2h: "二、机场在跨境工作流中的正确位置",
    s2p: [
      "用于竞品调研、Google 广告后台参考检索、AI 撰写 Listing 文案、查看海外社媒趋势以及日常开发对接。"
    ],
    s3h: "三、独立店铺环境补充建议",
    s3p: [
      "主店铺登录使用独享静态 IP 与隔离环境，并注意本地不要开着全局机场流量覆盖了独立代理设置。"
    ],
    faqQ: "仅打开亚马逊前台购物买东西，用普通机场有风险吗？",
    faqA: "普通买家购物影响较小，但结账绑卡时尽量保持固定国家节点不要在几分钟内横跨多个大洲。"
    ,
    relatedLinks: [
      { label: "TikTok 运营对节点纯净度要求", path: "blog/tiktok-shop-node-purity/index.html" },
      { label: "高端 IEPL/IPLC 专线机场推荐", path: "recommend/premium/index.html" }
    ]
  }),
  buildArticle({
    slug: "korea-japan-game-nodes-guide",
    title: "韩国与日本区域流媒体及低延迟游戏节点选购要点",
    h1: "韩区与日区流媒体、外服手游低延迟节点选购指南",
    description: "梳理 14 家机场中包含韩国（飞猫云、隐形人）与日本节点的产品分布，并说明客户端 UDP 转发开启方法。",
    category: "游戏与流媒体",
    quickAnswer: "日服游戏与动漫平台在所有 14 家机场均有覆盖；若明确需要**韩国首尔节点**解锁韩区流媒体或玩韩服游戏，档案中明确覆盖韩国地区的是**飞猫云**（¥16/350GB）与**隐形人**（¥24/144GB IEPL 纯专线）。",
    s1h: "一、为什么普通 HTTP 代理加速不了手游或联机游戏",
    s1p: [
      "绝大部分游戏数据包通过 UDP 协议通信，开启代理客户端时必须使用手机 VPN 模式或电脑 **TUN 虚拟网卡模式**，并在配置里确保节点支持 UDP 转发（`udp: true`）。"
    ],
    s2h: "二、日本节点 vs 韩国节点物理位置差异",
    s2p: [
      "对国内沿海地区而言，韩国首尔与日本东京都是极佳的东北亚近距离路由节点，IPLC 专线通常比绕道美西低 80–120ms。"
    ],
    s3h: "三、游戏防掉线重点指标",
    s3p: [
      "游戏最怕的不是平均延迟高 5ms，而是抖动（Jitter）与瞬间 1% 丢包；如预算允许，建议优先考察纯专线架构（如隐形人、闪跃 FlashLeap）。"
    ],
    faqQ: "可以用机场玩大型端游竞技对战吗？",
    faqA: "轻度外服联机和主机商店下载可用；如果是极度严苛的国内直连转外服 FPS 竞技游戏，专业游戏加速器针对单个游戏进程优化往往更省心。"
    ,
    relatedLinks: [
      { label: "PS5 / Switch / Xbox 主机代理教程", path: "guides/gaming-console-proxy/index.html" },
      { label: "隐形人独立资料评测", path: "review/yinxingren/index.html" }
    ]
  }),
  buildArticle({
    slug: "ios-us-apple-id-network-tips",
    title: "登录海外区 App Store 下载客户端时的网络与账号安全提示",
    h1: "海外区 Apple ID 下载 Shadowrocket/Stash 安全操作指南",
    description: "强调“仅在 App Store 登录、绝不登录系统 iCloud”的防锁机铁律，并说明下载完成后如何安全切回日常账号。",
    category: "安全隐私",
    quickAnswer: "iPhone 下载小火箭等代理工具时，**绝对不要在系统「设置」最顶部的 Apple ID（iCloud）登录他人账号**，只需打开「App Store」点击右上角头像退出商店并登录海外 ID；下载完成后立即切换回自己的日常国区 ID，已装软件可长期正常使用。",
    s1h: "一、为什么登录 iCloud 会面临严重安全风险",
    s1p: [
      "在系统设置登录他人共享的 Apple ID 一旦对方开启「查找我的 iPhone」远程锁定或修改密码，手机可能变成砖头且通讯录相册会双向同步泄露。"
    ],
    s2h: "二、自己注册独立美区 ID 是最优解",
    s2p: [
      "用全新邮箱自己注册一个免税区（如俄勒冈州）美区 Apple ID，开启双重认证并自行保管密码，再通过官方合规礼品卡充值购买 Shadowrocket 或免费下载官方 sing-box。"
    ],
    s3h: "三、更新应用时的小技巧",
    s3p: [
      "后续 App Store 提示更新 Shadowrocket 时只需临时切一下美区商店即可，不要删掉重装（重装会清空本地配置）。"
    ],
    faqQ: "换回自己的国区 Apple ID 后，已经下载的 Shadowrocket 还能用吗？",
    faqA: "可以正常长期使用，不会失效，只是跨区应用需要更新时才需再切回原购买商店账号。"
    ,
    relatedLinks: [
      { label: "iOS Shadowrocket 与 Stash 配置教程", path: "guides/ios/index.html" },
      { label: "iOS 免费 sing-box 客户端教程", path: "guides/ios-singbox-setup/index.html" }
    ]
  }),

  // === Cluster 5: ISP & Region Deep Dives (12 articles) ===
  buildArticle({
    slug: "china-telecom-cn2-gia-vs-163",
    title: "中国电信 163 骨干网、CN2 GT 与 CN2 GIA 路由科普",
    h1: "中国电信 163、CN2 GT 与 CN2 GIA 线路核心区别",
    description: "用通俗语言解释为什么电信宽带直连普通海外服务器晚高峰卡成幻灯片，以及机场专线如何绕开 163 拥堵。",
    category: "线路科普",
    quickAnswer: "中国电信民用宽带默认走 `202.97.*` 的 163 骨干网，国际出口带宽在晚高峰高度饱和；`59.43.*` 则是电信高优先级的 CN2 精品网（其中 GIA 双向走 59.43）。机场通过国内三网 BGP 入口接驳 IPLC/IEPL 专线，本质上就是让你避开公网 163 拥堵直接内网跨境。",
    s1h: "一、163 骨干网、CN2 GT 与 CN2 GIA 对比",
    s1p: [
      "163 骨干网（AS4134）承载全国绝大多数民用与普通商用宽带，便宜但晚高峰丢包高；CN2 GT 属于半程走 CN2；CN2 GIA（AS4809）全程高优先级 VIP 通道，但单机带宽成本极其昂贵。"
    ],
    s2h: "二、机场用户需要自己找 CN2 GIA 节点吗",
    s2p: [
      "很少有大众机场直接用单价高昂的 CN2 GIA 跑大流量，而是由国内三线优化入口（深圳/上海/广州 BGP）接入内网专线（IEPL/IPLC），对电信用户的晚高峰加速效果往往同样出色且价格亲民得多。"
    ],
    s3h: "三、电信用户的机场挑选建议",
    s3p: [
      "电信宽带晚高峰跨网丢包率通常高于联通，预算允许下更建议优先试水带有 IPLC/IEPL 专线属性的服务。"
    ],
    faqQ: "怎么看我的节点是不是直接走了国内中转入口？",
    faqA: "在客户端查看服务器域名解析后的节点入口 IP，若为国内深圳/上海/广州/北京数据中心 IP 即说明先接入了国内入口再跨境转发。"
    ,
    relatedLinks: [
      { label: "IEPL / IPLC 专线与公网中转对比", path: "blog/iepl-iplc-vs-relay/index.html" },
      { label: "国内多线 BGP 入口解析", path: "blog/bgp-anycast-entry-explained/index.html" }
    ]
  }),
  buildArticle({
    slug: "china-unicom-9929-4837-guide",
    title: "中国联通 AS4837 与 AS9929（CUII）出海线路特征解析",
    h1: "中国联通 AS4837 与 AS9929 出海特点与机场选型",
    description: "分析联通家庭宽带用户在使用海外直连与机场中转时的先天路由优势，以及 4837 与 9929 的定位区别。",
    category: "线路科普",
    quickAnswer: "中国联通普通民用出口 AS4837（169 骨干网）相比电信 163 往往国际负载更轻，对不少中转优化机场表现友好；而 AS9929（联通工业互联网 CUII）则定位类似于电信 CN2 GIA 的高端低负载通道。",
    s1h: "一、联通宽带用户选机场的优势",
    s1p: [
      "许多北方联通宽带用户在实测部分公网中转机场时（如飞猫云、全球云、微风网络等），往往能获得比同小区电信更低的晚高峰丢包率。"
    ],
    s2h: "二、AS4837 vs AS9929",
    s2p: [
      "AS4837 胜在量大实惠，AS9929 胜在极少拥堵。但对机场而言，只要国内中转入口机房自带联通直连 BGP 线路，即便是普通民用宽带也能跑出理想速率。"
    ],
    s3h: "三、建议试测步骤",
    s3p: [
      "联通用户可先从低预算中转或高性价比月付入手测试本地体验，如追求极端游戏零抖动再升级纯专线。"
    ],
    faqQ: "北方联通连香港节点延迟大概多少算正常？",
    faqA: "受地理物理光缆距离限制，北方连香港物理延迟通常比广东深圳高 20–35ms（约 35–55ms 属正常物理区间），并非线路质量差。"
    ,
    relatedLinks: [
      { label: "中国电信 163 与 CN2 科普", path: "blog/china-telecom-cn2-gia-vs-163/index.html" },
      { label: "微风网络 Breezenet 评测", path: "review/breezenet/index.html" }
    ]
  }),
  buildArticle({
    slug: "china-mobile-cmi-cmin2-guide",
    title: "中国移动 CMI 与 CMIN2 国际出口特点及机场选择建议",
    h1: "中国移动 CMI / CMIN2 宽带用户如何挑选机场",
    description: "讲解移动宽带“白天快、晚上部分方向 QOS、出省跨网绕路”的网络特点及对应协议/线路选型策略。",
    category: "线路科普",
    quickAnswer: "中国移动出口（CMI）连香港与新加坡亚太机房往往天生具有极佳路由（不少香港落地直接走移动直连优化），但移动内网对未加密或特征明显的直连端口偶尔存在局部 QOS，选择带国内移动 BGP 入口及 Trojan/VLESS TLS 伪装的机场体验更稳。",
    s1h: "一、移动宽带用户的“快乐区”与“坑区”",
    s1p: [
      "移动去香港、新加坡延迟常常令人惊喜，但若直接连无优化的美国小机房可能绕道欧洲甚至丢包严重；通过机场国内三线移动专属入口中转可以完全抹平跨网劣化。"
    ],
    s2h: "二、移动用户协议选择倾向",
    s2p: [
      "部分省份移动宽带对高并发 UDP（如某些早期 QUIC 流量）存在限速策略，遇到降速时可优先切换到基于标准 TCP TLS 伪装的 VLESS 或 Trojan 节点。"
    ],
    s3h: "三、移动大内网 IPv6 注意事项",
    s3p: [
      "移动手机 5G 与家庭宽带默认下发 IPv6，若客户端未妥善处理双栈分流可能引发访问变慢，遇到异常时建议关闭客户端无关 IPv6 探测。"
    ],
    faqQ: "移动宽带连日本节点为什么有时比香港慢很多？",
    faqA: "移动 CMI 部分路由去日本需要先绕经香港节点再出海，因此选国内中转进日本或选 IPLC 专线能明显降低绕路延迟。"
    ,
    relatedLinks: [
      { label: "开启 IPv6 后代理异常排查", path: "blog/ip-v4-vs-ipv6-proxy-nodes/index.html" },
      { label: "全球云 VLESS/Trojan 双协议评测", path: "review/quanqiuyun/index.html" }
    ]
  }),
  buildArticle({
    slug: "evening-peak-qos-congestion",
    title: "什么是晚高峰 20:00–23:00 跨网 QoS 拥堵与丢包？",
    h1: "晚高峰 20:00–23:00 网络 QoS 拥堵与丢包原理解析",
    description: "解释为什么很多机场上午飞快一到晚上 8 点半就卡顿，区分民用国际出口饱和、中转机限速与专线抗压能力。",
    category: "线路科普",
    quickAnswer: "每晚 20:00–23:00 是全国家庭宽带用网最高峰，跨省跨网带宽及民用国际出口会出现排队拥堵与运营商主动限速（QoS）。公网直连和中转若入口带宽不足会同步卡顿，而 IPLC/IEPL 专线因走运营商商用内网专线通道，受民用公网拥堵影响最小。",
    s1h: "一、带宽拥堵的三个物理瓶颈点",
    s1p: [
      "1）小区宽带接入层（汇聚网关）本身拥堵；2）国内某省电信跨网到另一省联通入口机的互联点（Peer）拥堵；3）数据从国内出口到海外服务器之间的公网海缆拥堵。"
    ],
    s2h: "二、如何判断是本地问题还是机场问题",
    s2p: [
      "晚上卡顿时，用手机关闭 Wi-Fi 改用 5G 流量连接同一个节点看视频测速：如果 5G 飞快而宽带卡死，说明瓶颈在你家小区宽带或本地宽带去机场入口的跨网路由；如果两者一起卡死，则属于机场自身晚高峰负载过高。"
    ],
    s3h: "三、缓解晚高峰卡顿的实用方法",
    s3p: [
      "切换机场提供的多运营商入口（如移动用户选移动入口、电信用户选电信入口），或错峰把大文件下载放在夜间自动执行。"
    ],
    faqQ: "为什么凌晨 2 点测速能跑 800M，晚上 9 点只有 20M？",
    faqA: "这就是典型的共享带宽晚高峰并发竞争现象，20M 在白天与深夜之间的落差恰恰是检验机场冗余度最真实的试金石。"
    ,
    relatedLinks: [
      { label: "如何判断机场是否严重超售", path: "blog/airport-overselling-signs/index.html" },
      { label: "稳定性维度机场参考榜", path: "ranking/stable/index.html" }
    ]
  }),
  buildArticle({
    slug: "hong-kong-nodes-pros-cons",
    title: "香港节点为什么延迟最低却不适合 AI？优缺点全面解析",
    h1: "香港 VPN 节点的优缺点与最佳适用场景",
    description: "全面分析香港节点物理距离近、延迟低、看视频快的特点，以及在 ChatGPT、Claude 与 Gemini 访问上的地区限制。",
    category: "地区节点",
    quickAnswer: "香港节点紧邻中国内地，物理延迟通常全区最低（南方甚至仅 10–25ms），是**日常网页搜索、GitHub 代码拉取、YouTube 4K、Netflix/Disney+ 繁中追剧与远程办公的首选主力**；但它被 OpenAI、Anthropic 和 Google Gemini 排除在支持地区外，因此 AI 流量必须分流至日/新/美节点。",
    s1h: "一、香港节点的核心优势",
    s1p: [
      "1）光缆距离近，网页打开几乎零顿挫感；2）Mega-i 等顶级枢纽带宽充裕且三网接入完善；3）流媒体对繁中字幕支持完善。"
    ],
    s2h: "二、香港节点的主要短板",
    s2p: [
      "不能直接访问 ChatGPT、Claude 与 Gemini；此外热门香港节点往往是全机场用户点击率最高的区域，高峰期负载通常也最重。"
    ],
    s3h: "三、最佳实践",
    s3p: [
      "日常主规则走香港（或自动测速香港组），同时把 AI 规则组单独固定到美国或日本节点。"
    ],
    faqQ: "香港节点打开 Google 搜索总是弹出验证码正常吗？",
    faqA: "热门共享香港节点偶有触发，只需切一条同机场内使用人数较少的香港备用节点或台湾/新加坡节点即可。"
    ,
    relatedLinks: [
      { label: "香港节点打不开 ChatGPT 一键分流方案", path: "blog/chatgpt-hk-node-blocked-fix/index.html" },
      { label: "日本节点特性与 AI/游戏适用场景", path: "blog/japan-tokyo-osaka-nodes-guide/index.html" }
    ]
  }),
  buildArticle({
    slug: "japan-tokyo-osaka-nodes-guide",
    title: "日本东京与大阪节点特性：游戏、流媒体与 AI 综合定位",
    h1: "日本节点（东京 / 大阪）特性与多场景使用指南",
    description: "分析日本节点为何被称为综合性能最均衡的地区节点之一：低延迟亚洲路线、日服游戏联机与完整 AI/动漫解锁。",
    category: "地区节点",
    quickAnswer: "日本（尤其是东京 Equinix 等机房）延迟仅略高于香港（全国普遍在 30–65ms 之间），但**全面支持 ChatGPT、Claude、Gemini、日区动漫流媒体及日服游戏联机**，是综合全能度最高的备用及 AI 主力节点。",
    s1h: "一、日本节点的全能优势",
    s1p: [
      "既能作为香港节点满载时的无缝替代，又能直接畅通访问所有主流海外 AI 大模型，同时对于《原神》亚服/日服游戏或 Niconico/日区 Netflix 动漫库具有不可替代性。"
    ],
    s2h: "二、东京与大阪节点差异",
    s2p: [
      "东京作为核心国际枢纽资源最密集、AI 解锁与流媒体库最丰富；大阪作为关西重要海缆登陆点，在华东地区部分运营商下直连表现同样优秀。"
    ],
    s3h: "三、用日本节点作 AI 主力的注意事项",
    s3p: [
      "部分服务若明确仅限美国地区首发测试（如极少数美区新工具），可再临时切美国节点，日常用日本节点响应速度往往比美国快 80–100ms。"
    ],
    faqQ: "日区节点看 Netflix 有中文字幕吗？",
    faqA: "日区主要是日语和英文字幕，少量全球热门剧自带中文；若追求完整中文字幕库建议切回香港、台湾或新加坡。"
    ,
    relatedLinks: [
      { label: "韩国与日本游戏节点选购要点", path: "blog/korea-japan-game-nodes-guide/index.html" },
      { label: "AI 服务适用机场推荐", path: "recommend/ai/index.html" }
    ]
  }),
  buildArticle({
    slug: "singapore-nodes-southeast-asia",
    title: "新加坡节点适合哪些场景？东南亚电商与低延迟备份",
    h1: "新加坡 VPN 节点特点与东南亚跨境业务应用",
    description: "解析新加坡节点在 TikTok 东南亚电商、Telegram DC5 加速、中文流媒体及 AI 解锁中的独特价值。",
    category: "地区节点",
    quickAnswer: "新加坡是东南亚互联网第一枢纽：1）全面支持 ChatGPT 与 Claude；2）覆盖大量东南亚本地流媒体且支持简中界面；3）是 Telegram 亚太 DC5 账号与 Shopee/TikTok 东南亚跨境电商的核心对应区域。",
    s1h: "一、为什么新加坡节点常常比香港更少拥挤",
    s1p: [
      "因为物理延迟比香港高约 20–30ms，大多数普通刷网页用户默认停留在香港，使得机场的新加坡节点往往负载更轻、IP 也相对更干净。"
    ],
    s2h: "二、东南亚跨境与移动宽带福利",
    s2p: [
      "中国移动用户以及广东/华南电信连接新加坡骨干机房往往非常稳健，同时适合运营新加坡、马来西亚、印尼区域的跨境站点。"
    ],
    s3h: "三、新加坡节点看中文流媒体",
    s3p: [
      "新加坡也是官方通用简体/繁体中文的重要地区，Netflix 与 Disney+ 在新加坡片库体验极佳。"
    ],
    faqQ: "新加坡节点打得开 Claude 吗？",
    faqA: "新加坡属于 Anthropic 官方支持国家，只要节点 IP 未被过度滥用即可正常访问。"
    ,
    relatedLinks: [
      { label: "Telegram 媒体加载慢优化技巧", path: "blog/telegram-proxy-socks5-mtproto/index.html" },
      { label: "TikTok 运营对节点纯净度要求", path: "blog/tiktok-shop-node-purity/index.html" }
    ]
  }),
  buildArticle({
    slug: "taiwan-nodes-hinet-chief",
    title: "台湾节点（HiNet / Chief）在繁中流媒体与低延迟中的作用",
    h1: "台湾节点（HiNet / 是方电讯）特点与流媒体优势",
    description: "讲解台湾节点为何深受繁中圈用户、动画疯爱好者与 Bilibili 港澳台用户喜爱，以及选购时需注意的地区风控。",
    category: "地区节点",
    quickAnswer: "台湾节点地理距离极近（东南沿海延迟仅比香港高几毫秒），是**巴哈姆特动画疯、Bilibili 港澳台限定番剧以及繁体中文 Netflix/Disney+ 片库**的唯一或核心选择；但部分台湾广播 IP 偶被谷歌/AI 误判，使用 AI 更推荐美/日/新。",
    s1h: "一、原生台湾家宽（HiNet）与机房节点",
    s1p: [
      "中华电信 HiNet 动态家宽 IP 与是方电讯（Chief Telecom）在繁中流媒体解锁率上极高，看动画疯与台区剧集几乎无阻。"
    ],
    s2h: "二、台区节点使用时的避坑细节",
    s2p: [
      "少数小机场的所谓台湾节点实际使用海外广播 IP，打开巴哈姆特动画疯可能提示非台湾区，因此有硬性需求请先月付验证。"
    ],
    s3h: "三、14 家档案覆盖情况",
    s3p: [
      "目前整理的 14 家机场公开资料中均明确包含台湾地区节点。"
    ],
    faqQ: "台湾节点适合玩台服游戏吗？",
    faqA: "非常适合，物理延迟低且直连台服游戏服务器路由极短，配合 TUN UDP 转发体验更好。"
    ,
    relatedLinks: [
      { label: "Bilibili 港澳台与动画疯解锁教程", path: "blog/bilibili-hk-tw-unlock-guide/index.html" },
      { label: "原生 IP 与流媒体解锁词条", path: "glossary/native-ip-unlock/index.html" }
    ]
  }),
  buildArticle({
    slug: "us-west-la-sj-nodes-guide",
    title: "美国西海岸（洛杉矶 / 圣何塞）节点：为何延迟高但 AI 最稳",
    h1: "美国西海岸节点（洛杉矶/圣何塞）为何是 AI 首选",
    description: "从跨太平洋海缆物理距离出发，解释为什么美国节点 120–160ms 延迟不可避免，却是 OpenAI、Claude 与美区业务最稳出口。",
    category: "地区节点",
    quickAnswer: "北京/上海到洛杉矶物理光缆直线跨度逾一万公里，光速传输决定双向往返延迟（RTT）物理下限就在 **115–150ms** 左右；但美国拥有最全的 AI 新功能首发权、美区 PayPal/Apple ID 合规性与庞大的本土原生 IP 资源，是 AI 与美区业务无可替代的刚需节点。",
    s1h: "一、不要用香港延迟标准苛求美国节点",
    s1p: [
      "有些新手看到美国节点延迟显示 130ms 就以为线路很差，实际上只要不丢包，130ms 对网页打开、ChatGPT 打字输出流和 4K 视频播放完全流畅。"
    ],
    s2h: "二、洛杉矶 vs 圣何塞 vs 美东纽约",
    s2p: [
      "美国西海岸（洛杉矶 One Wilshire、圣何塞）是国内跨太平洋海缆的直接登陆口，比绕道美国东海岸纽约（往往 200ms+）快出 60–80ms，因此机场美区节点主要集中于美西。"
    ],
    s3h: "三、美区适合业务总结",
    s3p: [
      "ChatGPT/Sora、Claude、美区 Apple ID 注册充值、美区 Hulu/Max 流媒体以及美国本地电商平台。"
    ],
    faqQ: "美西节点看 4K 视频会因为延迟 130ms 而卡顿吗？",
    faqA: "不会，视频流看重的是持续吞吐带宽和零丢包率，130ms 只会多出 0.1 秒的初始缓冲建立时间。"
    ,
    relatedLinks: [
      { label: "ChatGPT 与 Sora 节点要求", path: "blog/openai-sora-codex-network-guide/index.html" },
      { label: "Claude 节点防封控指南", path: "blog/claude-account-ban-prevention/index.html" }
    ]
  }),
  buildArticle({
    slug: "europe-de-uk-nodes-guide",
    title: "欧洲德国法兰克福与英国伦敦节点的冷门适用场景",
    h1: "欧洲节点（德国 / 英国）的四大实用价值",
    description: "很多用户买完机场从不点开欧洲分组，解析德国法兰克福与英国伦敦节点在学术检索、防风控与欧服业务中的妙用。",
    category: "地区节点",
    quickAnswer: "欧洲节点（德国法兰克福 / 英国伦敦）物理延迟约 130–175ms，虽不适合作为主力刷剧节点，但因同时在线人数极少，**IP 纯净度往往明显高于热门美/港节点**，非常适合 Google Scholar 查文献、避开 Cloudflare 人机验证及访问欧洲合规服务。",
    s1h: "一、为什么冷门节点 IP 反而更干净",
    s1p: [
      "90% 的机场用户集中使用香港、日本和美国节点，而欧洲节点平时占用率很低，极少被批量自动化工具刷爆信誉分。"
    ],
    s2h: "二、英国节点的特殊流媒体价值",
    s2p: [
      "英国伦敦节点适合解锁 BBC iPlayer、英区 Netflix 及部分欧洲体育赛事直播，同时支持主流 AI 工具。"
    ],
    s3h: "三、学术与欧洲外贸应用",
    s3p: [
      "访问欧洲大学数据库、GDPR 合规站点以及德/英亚马逊与跨境后台查资料时，使用当地节点最不易触发异地校验。"
    ],
    faqQ: "欧洲节点走德国还是英国延迟更低？",
    faqA: "国内走欧亚陆缆或绕美路由下，法兰克福（欧洲第一网络交换枢纽 DE-CIX）与伦敦物理延迟相近，都在 130–175ms 左右。"
    ,
    relatedLinks: [
      { label: "科研访问 Google Scholar 节点指南", path: "blog/academic-research-google-scholar/index.html" },
      { label: "AI 网站频繁人机验证排查", path: "blog/cloudflare-turnstile-captcha-loop/index.html" }
    ]
  }),
  buildArticle({
    slug: "korea-seoul-nodes-guide",
    title: "韩国首尔节点在韩服手游、韩剧与低延迟亚洲路由中的价值",
    h1: "韩国首尔节点特点与覆盖机场梳理",
    description: "介绍韩国首尔（LG U+ / SK Broadband）节点的低延迟优势，并梳理当前 14 家机场中覆盖韩国地区的选择。",
    category: "地区节点",
    quickAnswer: "韩国首尔与我国东北、华北及华东隔海相望，物理路由延迟与日本接近（约 30–50ms），是韩区流媒体（Wavve/TVING/韩区 Netflix）与韩服手游不可替代的区域；目前 14 家档案中**飞猫云**与**隐形人**明确覆盖韩国节点。",
    s1h: "一、韩国本地网络环境特点",
    s1p: [
      "韩国三大电信（KT、SK Broadband、LG U+）本土宽带与机房出口极快，但对海外流量常有严格区域版权限制，因此韩区流媒体或韩服游戏必须使用韩国本地节点。"
    ],
    s2h: "二、适合选用韩国节点的人群",
    s2p: [
      "韩剧与 K-Pop 直播粉丝、韩服端游/手游玩家、以及需要韩国电商（Coupang/Naver）检索的跨境从业者。"
    ],
    s3h: "三、与日本节点的协同",
    s3p: [
      "平时非韩区独占业务可走日本或香港以分担负载，需要韩区特定 IP 时再切至韩国节点。"
    ],
    faqQ: "韩国节点也能用来访问 ChatGPT 吗？",
    faqA: "可以，韩国在 OpenAI 与 Anthropic 支持地区之内，如果美国节点拥挤时也可作为低延迟替代之一。"
    ,
    relatedLinks: [
      { label: "韩区与日区流媒体及游戏节点指南", path: "blog/korea-japan-game-nodes-guide/index.html" },
      { label: "飞猫云独立资料评测", path: "review/feimaoyun/index.html" }
    ]
  }),
  buildArticle({
    slug: "bgp-anycast-entry-explained",
    title: "机场常说的国内多线 BGP 入口与动态热备是什么意思",
    h1: "科普：机场国内多线 BGP 入口与动态热备原理",
    description: "拆解机场介绍页常见的“三网 BGP 中转入口”、“智能动态热备调度”技术名词，看懂它们如何提高可用率。",
    category: "线路科普",
    quickAnswer: "多线 BGP 入口是指中转服务器同时接入中国电信、联通、移动三大运营商带宽并广播同一入口 IP（或域名智能分流），让你无论家里用哪家宽带都能就近高速连上中转机；动态热备则是在某条入口维护或被波动干扰时自动切换备用入口IP，减少用户手动断网折腾。",
    s1h: "一、为什么单线入口容易跨网卡死",
    s1p: [
      "早期小机场只租一台单线电信服务器做中转入口，结果移动和联通用户连上去跨网丢包严重；BGP 多线机房实现了三网各自直连最优路径。"
    ],
    s2h: "二、DNS 智能解析与负载均衡",
    s2p: [
      "部分机场订阅里只有一个节点域名，背后却挂载了电信、联通、移动三条入口 IP；你本地发起请求时，权威 DNS 会自动把你的运营商匹配到对应入口，并把故障入口临时摘除。"
    ],
    s3h: "三、动态热备不等于永不更新订阅",
    s3p: [
      "遇到节点大规模更换或端口调整时，依然需要定期在客户端更新一次订阅同步最新解析地址。"
    ],
    faqQ: "多线 BGP 入口一定比单线贵吗？",
    faqA: "是的，正规国内多线 BGP 机房带宽成本显著高于单线服务器，这也是为什么稳定机场通常具备一定合理定价底线的原因。"
    ,
    relatedLinks: [
      { label: "IEPL / IPLC 专线与公网中转对比", path: "blog/iepl-iplc-vs-relay/index.html" },
      { label: "全球云独立资料评测", path: "review/quanqiuyun/index.html" }
    ]
  }),

  // === Cluster 6: Protocols, Cores & Ecosystem (12 articles) ===
  buildArticle({
    slug: "trojan-protocol-tls-principle",
    title: "Trojan 协议如何通过 HTTPS/TLS 伪装实现抗检测传输",
    h1: "Trojan 代理协议核心原理与安全性解析",
    description: "通俗讲解 Trojan 协议如何借助标准 TLS 443 端口将代理流量伪装成普通 HTTPS 网页浏览，以及系统时间对其握手的影响。",
    category: "协议技术",
    quickAnswer: "Trojan 放弃了复杂的自定义加密套壳，直接工作在互联网最通用的 **HTTPS（TLS 443 端口）**之上：合法客户端通过头部密码验证后转发数据，未授权探测请求则被服务器当作普通 Web 网站直接返回正常网页，从而大幅降低协议特征识别风险。",
    s1h: "一、Trojan 的设计哲学",
    s1p: [
      "互联网每天有海量正常的加密 HTTPS 网页流量经过 443 端口，封锁 443 端口几乎不可行；Trojan 正是把自己彻底融进常规 HTTPS 握手与 TLS 加密流中。"
    ],
    s2h: "二、校园网与企业内网的高穿透性",
    s2p: [
      "因为只使用标准 TCP 443 端口，即便在封禁了非标准端口和 UDP 协议的严格高校/公司 Wi-Fi 环境下，Trojan 依然常能顺利连接。"
    ],
    s3h: "三、使用 Trojan 必须注意系统时间",
    s3p: [
      "TLS 证书校验严格依赖本地系统时间准确性，如果电脑主板电池没电导致时间慢了几小时，所有 Trojan 节点都会握手失败。"
    ],
    faqQ: "14 家机场里哪些明确支持 Trojan？",
    faqA: "飞V、灵动云与全球云公开明确支持 Trojan 协议，其它采用兼容订阅的专线机场亦广泛支持。"
    ,
    relatedLinks: [
      { label: "系统时间不准导致无法连接排查", path: "blog/system-time-sync-tls-error/index.html" },
      { label: "Trojan / VLESS / Shadowsocks 词条", path: "glossary/trojan-vless-ss/index.html" }
    ]
  }),
  buildArticle({
    slug: "vless-reality-protocol-guide",
    title: "VLESS 与 Reality 协议原理解析：为什么成为 2026 主流",
    h1: "VLESS 与 Reality 协议原理解析与客户端要求",
    description: "介绍 Xray-core 推出的轻量化无状态协议 VLESS 及其抗指纹探测搭档 Reality，并列出 2026 年支持 VLESS 的主流客户端。",
    category: "协议技术",
    quickAnswer: "VLESS 去除了早期 VMess 冗余的时间同步与重复加解密开销，将安全交给外层 TLS 或 **Reality** 传输；其中 Reality 甚至能让服务端无需自己购买域名和申请证书即可模拟大型合规网站的真实 TLS 指纹，抗主动探测能力极强。",
    s1h: "一、从 VMess 到 VLESS 的演进",
    s1p: [
      "早期 VMess 依赖严格时间窗口且存在二次加解密开销；VLESS 结构更加精简轻量，在手机和软路由等低功耗设备上的转发效率更高。"
    ],
    s2h: "二、为什么需要升级现代内核才能用 VLESS",
    s2p: [
      "只有基于 Mihomo（Clash.Meta）、Xray-core 或 sing-box 的客户端才能解析 VLESS 及 Reality 参数；如果你还在用几年前的 Clash for Windows 原版，建议尽快迁移到 Clash Verge Rev。"
    ],
    s3h: "三、支持 VLESS 的机场参考",
    s3p: [
      "当前档案中微风网络 Breezenet、暮光网络、萤火虫（Firefly）、浪网 WaveNet 与全球云均明确支持 VLESS 协议。"
    ],
    faqQ: "VLESS 需要像 VMess 一样担心电脑时间差 90 秒连不上吗？",
    faqA: "VLESS 协议本身不强依赖旧版 VMess 那种 90 秒时间戳校验，但若外层走了传统 TLS 证书仍需确保设备日期年份大致准确。"
    ,
    relatedLinks: [
      { label: "支持 VLESS 协议的机场盘点", path: "blog/vless-protocol-airports-guide/index.html" },
      { label: "Windows Clash Verge Rev 教程", path: "guides/windows/index.html" }
    ]
  }),
  buildArticle({
    slug: "hysteria2-quic-protocol-guide",
    title: "基于 QUIC 的 Hysteria 2 协议在高丢包宽带下的优势与局限",
    h1: "Hysteria 2（QUIC）协议优势与使用局限分析",
    description: "客观分析暴力加速协议 Hysteria 2 在高丢包弱网下的提速原理，以及遭遇运营商 UDP QoS 限速时的表现。",
    category: "协议技术",
    quickAnswer: "Hysteria 2 基于 UDP QUIC 与自定义拥塞控制（Brutal），在跨洋高延迟高丢包的劣质直连网络下往往能榨干本地带宽；但在国内严格限制大流量 UDP（QoS）的宽带环境下，有时反而会出现断流或限速，需要视本地运营商灵活切换。",
    s1h: "一、为什么 Hysteria 2 能跑出惊人速度",
    s1p: [
      "传统 TCP 一旦发生哪怕 2% 的丢包就会急剧缩减发送窗口，速度暴跌；Hysteria 2 基于 UDP 主动按预设带宽发包并快速重传，不因偶发丢包轻易降速。"
    ],
    s2h: "二、不容忽视的局限性：运营商 UDP QoS",
    s2p: [
      "部分省份家用宽带和校园网会对持续大流量的 UDP 端口进行限速甚至直接阻断（这也是为什么很多 IPLC 专线仍然稳健地采用 TCP Trojan/SS）。"
    ],
    s3h: "三、客户端支持情况",
    s3p: [
      "Clash Verge Rev（Mihomo 内核）、v2rayN（sing-box/Xray 核心）、Shadowrocket 与 NekoBox 均已良好支持 Hysteria 2。"
    ],
    faqQ: "我的机场既给 Trojan/VLESS 又给 Hysteria 2，优先用哪个？",
    faqA: "若当地宽带不限速 UDP，Hysteria 2 看大视频可能更快；若追求办公不断连和低功耗，TCP 系（Trojan/VLESS/SS）往往更稳。"
    ,
    relatedLinks: [
      { label: "NekoBox sing-box 客户端教程", path: "guides/windows-nekoray-setup/index.html" },
      { label: "YouTube 4K 缓冲与 QUIC 排查", path: "blog/youtube-premium-4k-buffering/index.html" }
    ]
  }),
  buildArticle({
    slug: "shadowsocks-2022-aead-guide",
    title: "Shadowsocks 与 SS-2022 加密演进及客户端省电特性",
    h1: "Shadowsocks 与 SS-2022 协议特点与应用场景",
    description: "介绍经典 Shadowsocks 在 IPLC 专线中的广泛生命力，以及新一代 Shadowsocks-2022 对重放攻击和加密效率的改进。",
    category: "协议技术",
    quickAnswer: "Shadowsocks（SS）加解密开销极低，在内网传输的 **IPLC/IEPL 专线机场**（如跨界、无忧等）中依然非常流行；而新版 **Shadowsocks-2022** 进一步修复了早期流加密的探测与重放弱点，在软路由与移动端均兼具轻量与安全。",
    s1h: "一、为什么专线机场依然偏爱 Shadowsocks",
    s1p: [
      "在 IPLC/IEPL 专线架构里，跨境段数据本身走的是运营商私有内网通道，不需要过度的 TLS 伪装开销；使用 SS 协议能把延迟压到最低，并显著降低手机和低配路由器的 CPU 发热。"
    ],
    s2h: "二、AEAD 与 SS-2022 升级点",
    s2p: [
      "主流机场早已淘汰不安全的旧式 RC4 加密，全面使用 `aes-128-gcm`、`chacha20-ietf-poly1305` 等 AEAD 算法及 `2022-blake3-*` 新标准。"
    ],
    s3h: "三、全平台零障碍兼容",
    s3p: [
      "几乎所有年代的桌面与移动端客户端都原生支持 Shadowsocks。"
    ],
    faqQ: "手机用 Shadowsocks 真的比 Trojan 省电吗？",
    faqA: "由于省去了外层连续 TLS 状态维护与握手，长期挂后台的 CPU 唤醒耗电通常略低一些。"
    ,
    relatedLinks: [
      { label: "跨界全专线 Shadowsocks 评测", path: "review/kuajiecloud/index.html" },
      { label: "无忧 IPLC 多协议评测", path: "review/wuyou/index.html" }
    ]
  }),
  buildArticle({
    slug: "mihomo-clash-meta-core-guide",
    title: "Clash 原版停更后，Mihomo（Clash.Meta）内核生态现状",
    h1: "Mihomo（Clash.Meta）内核与 2026 主流桌面客户端盘点",
    description: "梳理原版 Clash 归档停更后的开源接班人 Mihomo（原 Clash.Meta）内核，帮新手避开已过时或被恶意篡改的假安装包。",
    category: "客户端生态",
    quickAnswer: "原版 Clash for Windows / ClashX 已于早年正式停止维护归档；目前开源社区绝对主流的核心是 **Mihomo（原 Clash.Meta）**，对应的推荐桌面/移动界面壳分别为 **Clash Verge Rev**（Win/Mac/Linux）、**Clash Meta for Android**（安卓）与 **Stash**（iOS）。",
    s1h: "一、切勿继续搜索下载早已停更的老旧原版软件",
    s1p: [
      "在搜索引擎搜索“Clash 下载”经常会跳出伪装成官网的第三方带毒下载站；老版本原版内核不仅存在历史安全漏洞，也无法支持 VLESS Reality 与 Hysteria 2。"
    ],
    s2h: "二、Mihomo 内核的核心增强特性",
    s2p: [
      "完整支持 VLESS、Reality、Hysteria 2、TUIC、WireGuard 出站、更高效低内存占用的 `.mrs` 二进制规则集，以及内置防 DNS 泄露的增强模式。"
    ],
    s3h: "三、安全获取渠道",
    s3p: [
      "始终通过 GitHub 官方开源仓库 Releases 页面下载对应操作系统的最新安装包。"
    ],
    faqQ: "以前老版的 Clash YAML 订阅还能直接导入 Clash Verge Rev 吗？",
    faqA: "完全向下兼容，原 Clash 订阅链接可以直接无缝导入 Clash Verge Rev 使用。"
    ,
    relatedLinks: [
      { label: "通过 GitHub 校验开源客户端真伪", path: "blog/open-source-clients-verification/index.html" },
      { label: "Windows Clash Verge Rev 教程", path: "guides/windows/index.html" }
    ]
  }),
  buildArticle({
    slug: "sing-box-universal-core-guide",
    title: "下一代通用代理内核 sing-box 的架构优势与客户端盘点",
    h1: "下一代通用代理内核 sing-box 生态盘点",
    description: "介绍高性能通用代理平台 sing-box 的架构特性、官方免费全平台客户端（SFI/SFA/SFM）及常见第三方 GUI。",
    category: "客户端生态",
    quickAnswer: "sing-box 由知名开发者团队用 Go 打造，统一整合了 Shadowsocks、Trojan、VLESS、Hysteria 2、TUN 与 Rule-set 二进制规则；不仅被 v2rayN、NekoBox 等用作核心，官方还在 iOS、macOS 与 Android 免费上架了原生客户端（SFI/SFM/SFA）。",
    s1h: "一、sing-box 与 Mihomo 的定位差异",
    s1p: [
      "Mihomo 强在完全继承丰富的 Clash YAML 生态与一键机场订阅兼容性；sing-box 则强在极其干净统一的 JSON 配置模型、优异的移动端内存控制以及官方原生全平台免费 App。"
    ],
    s2h: "二、哪些机场可以直接用 sing-box 官方客户端",
    s2p: [
      "购买机场后查看面板是否提供「sing-box 订阅」链接；若暂无，仍可用 NekoBox 或 v2rayN 把通用节点订阅转换为 sing-box 内核运行。"
    ],
    s3h: "三、跨平台 GUI 客户端清单",
    s3p: [
      "Windows 推荐 NekoBox / v2rayN（切 sing-box 核心）；iOS 推荐官方免费 `sing-box VT`（SFI）；Android 推荐官方 `sing-box`（SFA）。"
    ],
    faqQ: "普通新手建议先用 Clash Verge Rev 还是 sing-box？",
    faqA: "新手首选 Clash Verge Rev，因为几乎 100% 中文机场都有开箱即用的 Clash 订阅；iOS 不想花钱买小火箭则可优先试官方免费 sing-box。"
    ,
    relatedLinks: [
      { label: "iOS 免费 sing-box 配置教程", path: "guides/ios-singbox-setup/index.html" },
      { label: "Android sing-box 配置教程", path: "guides/android-singbox-setup/index.html" }
    ]
  }),
  buildArticle({
    slug: "fake-ip-vs-redir-host",
    title: "Clash 中的 Fake-IP 与 Redir-Host 两种 DNS 解析模式对比",
    h1: "Fake-IP 与 Redir-Host 两种 DNS 运行模式深度对比",
    description: "用大白话讲清 Fake-IP（`198.18.0.x`）与 Redir-Host 在速度、局域网设备兼容、NAS 内网穿透及软路由上的区别。",
    category: "协议技术",
    quickAnswer: "在 Clash/OpenClash 中，**Fake-IP** 为域名直接秒发虚假保留 IP（`198.18.0.x`），省去本地等待远程 DNS 解析的耗时，网页响应极快且能彻底消除海外域名 DNS 泄露；**Redir-Host** 则先查真实 IP 再匹配规则，兼容性更好（适合运行内网 NAS 服务的极客），但首包略慢。",
    s1h: "一、Fake-IP 的工作流程与优势",
    s1p: [
      "开启 TUN + Fake-IP 时，浏览器访问 `google.com` 的瞬间，本地核心立刻返回 `198.18.0.x` 让连接马上建立，并把真实域名直接通过隧道发给远端节点解析。它能解决绝大多数 DNS 污染和泄露问题。"
    ],
    s2h: "二、为什么有人会遇到 Fake-IP 问题",
    s2p: [
      "如果你在终端运行 `ping google.com` 看到返回 `198.18.0.1` 延迟 `0.2ms`，那并不是真正连上谷歌了，而是命中了 Fake-IP 虚拟段；此外少数依赖真实本地 IP 的内网软件需要把域名加入 `fake-ip-filter` 过滤名单。"
    ],
    s3h: "三、普通用户的选用结论",
    s3p: [
      "日常电脑、手机与普通软路由直接跟随机场订阅默认的 Fake-IP 配置即可；只有遇到特定局域网或内网打洞软件异常时再排查 `fake-ip-filter` 或换用 Redir-Host。"
    ],
    faqQ: "用 Fake-IP 模式 ping 谷歌延迟只有 1ms 正常吗？",
    faqA: "完全正常，`198.18.0.x` 是本机虚拟网卡返回的假地址，真正测延迟请看客户端内部对节点的 URL-Test 或浏览器实际打开速度。"
    ,
    relatedLinks: [
      { label: "OpenWrt OpenClash 运行模式教程", path: "guides/openwrt-openclash-setup/index.html" },
      { label: "DNS 泄露检测与防泄露教程", path: "guides/dns-leak-check-fix/index.html" }
    ]
  }),
  buildArticle({
    slug: "system-proxy-vs-tun-mode",
    title: "系统代理（HTTP/SOCKS）与 TUN 虚拟网卡到底有什么区别",
    h1: "系统代理 vs TUN 虚拟网卡模式：原理与使用场景对比",
    description: "讲清浏览器、终端 CLI、Discord、Steam 与网游对系统代理和 TUN 模式的支持边界，避免无效折腾。",
    category: "客户端生态",
    quickAnswer: "**系统代理（System Proxy）**只是在操作系统登记了一个本地端口（仅支持 TCP，且只对主动遵循系统设置的应用生效，如浏览器）；**TUN 模式**则在系统底层创建虚拟网卡接管几乎所有程序的 TCP 与 UDP 流量，适合终端、游戏、桌面聊天和 AI IDE。",
    s1h: "一、什么情况只需要开「系统代理」",
    s1p: [
      "平时只在 Chrome/Edge/Safari 看网页、上 YouTube、用网页版 ChatGPT，开启系统代理资源占用最低、不需要管理员权限、也不会和公司内网驱动冲突。"
    ],
    s2h: "二、什么时候必须打开「TUN 模式」",
    s2p: [
      "当出现以下场景时必须切到 TUN：1）使用 Discord 语音或外服游戏 UDP 联机；2）终端 git/curl/docker/python 不认系统代理；3）UWP 应用或部分独立桌面端 AI 软件连不上网。"
    ],
    s3h: "三、注意不要混淆冲突",
    s3p: [
      "打开 TUN 模式后通常可以把「系统代理」开关关掉，减少局部环回流量折腾。"
    ],
    faqQ: "Windows 开 TUN 模式一定要点安装服务模式吗？",
    faqA: "是的，因为创建系统级虚拟网卡与修改全局路由表需要管理员/系统服务权限，不安装服务模式则需每次手动以管理员身份启动客户端。"
    ,
    relatedLinks: [
      { label: "Windows Clash 开启 TUN 模式教程", path: "guides/windows-clash-tun-mode/index.html" },
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  }),
  buildArticle({
    slug: "tls-fingerprint-utls-explained",
    title: "什么是 TLS 指纹（JA3/uTLS）？对节点抗干扰有什么影响",
    h1: "科普：TLS 指纹（JA3 / uTLS）对代理稳定性的作用",
    description: "用通俗方式解释什么是 JA3 TLS 握手指纹，以及为什么现代客户端会开启 uTLS 模拟 Chrome 浏览器指纹。",
    category: "协议技术",
    quickAnswer: "在 TLS 加密握手最初的明文 ClientHello 阶段，不同编程语言（如 Go 原生库 vs Chrome 浏览器）支持的加密套件与扩展排序顺序不同，这组特征被称为 **TLS 指纹（JA3）**。开启 **uTLS** 可让客户端伪装成常规 Chrome/Safari 浏览器握手特征，提高复杂网络下的抗识别能力。",
    s1h: "一、为什么全加密 HTTPS 还能被区分出程序类型",
    s1p: [
      "虽然加密传输开始后的正文谁也看不见，但握手第一包需要互相协商加密算法版本，程序库默认排列特征与真实浏览器存在差异。"
    ],
    s2h: "二、uTLS 指纹伪装如何工作",
    s2p: [
      "Xray、Mihomo 与 sing-box 集成 uTLS 后，在建立 Trojan 或 VLESS TLS 连接时直接按 Chrome 或 Firefox 的精确扩展模板发送握手包，混入海量真实浏览器流量之中。"
    ],
    s3h: "三、普通用户需要自己修改指纹参数吗",
    s3p: [
      "不需要，机场订阅下发时（`client-fingerprint: chrome`）通常已自动为你配置妥当。"
    ],
    faqQ: "指纹选 chrome 还是 random 更好？",
    faqA: "一般跟随机场默认或选用 `chrome` 最稳妥，因为 Chrome 在全网真实流量占比最高。"
    ,
    relatedLinks: [
      { label: "VLESS 与 Reality 协议原理解析", path: "blog/vless-reality-protocol-guide/index.html" },
      { label: "Trojan TLS 伪装原理", path: "blog/trojan-protocol-tls-principle/index.html" }
    ]
  }),
  buildArticle({
    slug: "geoip-geosite-mrs-rules",
    title: "规则集格式演进：GeoIP、Geosite 与高效 `.mrs` 二进制规则",
    h1: "Clash 分流规则集演进：GeoIP、Geosite 与 `.mrs` 格式解析",
    description: "解释为什么手机或软路由加载庞大分流规则有时内存飙升，以及 Mihomo 新一代 `.mrs` 二进制规则集带来的提速。",
    category: "客户端生态",
    quickAnswer: "传统纯文本 YAML 域名列表动辄数万行，在内存较小的软路由或手机上解析极慢且吃内存；Mihomo（Clash.Meta）与 sing-box 分别引入了编译后的二进制规则集（`.mrs` 与 `.srs`），读取耗时与内存占用降低数倍。",
    s1h: "一、GeoIP 与 Geosite 的作用分工",
    s1p: [
      "Geosite 负责按域名分类（如国内网站域名直接走直连，免去 DNS 查询前先判断归属）；GeoIP 则负责对无法匹配域名（如纯 IP 请求或 DNS 返回结果）按国家 IP 段兜底分流。"
    ],
    s2h: "二、为什么软件提示下载 `Country.mmdb` 或 `geosite.dat` 失败",
    s2p: [
      "客户端首次启动或定期更新分流库需要从 GitHub 拉取数据库，如果当前未连代理直连 GitHub 失败，就会导致部分网站分流失效；可使用规则提供商或客户端自带代理更新。"
    ],
    s3h: "三、保持默认规则更新频率即可",
    s3p: [
      "无需每天折腾手工写规则，每周或每月自动同步一次主流规则集已足以应对绝大多数国内外站点。"
    ],
    faqQ: "旧版 Clash 配置文件写的 `RULE-SET` 会报错吗？",
    faqA: "如果使用了新格式 `.mrs` 规则集，必须使用最新版 Clash Verge Rev / Mihomo 内核；老旧停止更新的客户端无法解析二进制规则。"
    ,
    relatedLinks: [
      { label: "Mihomo 内核生态现状", path: "blog/mihomo-clash-meta-core-guide/index.html" },
      { label: "Clash 自定义覆写固定 AI 节点教程", path: "guides/clash-custom-rules-override/index.html" }
    ]
  }),
  buildArticle({
    slug: "ip-v4-vs-ipv6-proxy-nodes",
    title: "开启 IPv6 后代理分流异常或变慢的原因与排查思路",
    h1: "开启本地 IPv6 后代理变慢、AI 报错或漏分流的排查指南",
    description: "解释家用宽带普及 IPv6 后为什么经常出现部分海外网站直连超时、ChatGPT 人机验证循环的问题，给出客户端调节建议。",
    category: "故障排查",
    quickAnswer: "大多数机场节点出口目前主要提供稳定 IPv4 支持，少数才开放双栈 IPv6；当你的本地宽带已获发公网 IPv6 且客户端配置未正确接管 IPv6 分流时，部分站点请求可能直接走本地 IPv6 逃逸或卡在双栈超时等待中。开启客户端的 IPv6 正确接管或关闭冗余 IPv6 监听即可解决。",
    s1h: "一、什么是 IPv6 漏分流与超时等待（Happy Eyeballs）",
    s1p: [
      "如果海外域名返回了 AAAA（IPv6）记录，但客户端规则只过滤了 IPv4 或机场落地节点本身不支持 IPv6 出站，每次连接都要先等几秒 IPv6 握手失败再回退 IPv4，表现为打开任何国外网页都莫名卡顿 2–3 秒。"
    ],
    s2h: "二、排查与处理办法",
    s2p: [
      "1）在 Clash Verge Rev 设置检查配置文件中的 `ipv6` 选项（多数情况下若节点不支持 IPv6，在 DNS 设置将 `ipv6: false` 反而是最快最稳的）；2）若需访问纯 IPv6 资源，再选择明确支持双栈的节点。"
    ],
    s3h: "三、软路由用户注意",
    s3p: [
      "在 OpenClash / PassWall 旁路由模式下，如不熟悉 IPv6 路由委派，关闭旁路由接口对海外流量的 IPv6 转发往往能立竿见影减少疑难杂症。"
    ],
    faqQ: "把客户端里的 `dns.ipv6` 设为 `false` 会影响我正常使用国内网银或校园网 IPv6 吗？",
    faqA: "如果是日常浏览器，影响极小；只有明确需要校内纯 IPv6 内网资源时才需要保留直连 IPv6。"
    ,
    relatedLinks: [
      { label: "OpenWrt OpenClash 配置教程", path: "guides/openwrt-openclash-setup/index.html" },
      { label: "AI 网站频繁人机验证排查", path: "blog/cloudflare-turnstile-captcha-loop/index.html" }
    ]
  }),
  buildArticle({
    slug: "subconverter-security-risks",
    title: "使用第三方在线订阅转换器的隐私泄露风险与安全替代方案",
    h1: "使用第三方在线订阅转换器的风险与安全替代方案",
    description: "警告不要把含个人 Token 的机场订阅随便粘贴进未知网站做转换，并介绍原厂订阅与本地自建 Subconverter 替代。",
    category: "安全隐私",
    quickAnswer: "**订阅链接等价于你的机场登录凭证与全额流量钱包**。把订阅链接粘贴到公网来历不明的“免费在线订阅转换”网站，后台运营方可直接记录并使用你的节点和流量。首选机场后台原厂多格式订阅；确需转换时，优先在本地电脑通过开源 Docker/二进制自建转换。",
    s1h: "一、为什么很多机场干脆自己内置了多格式订阅",
    s1p: [
      "如今主流机场面板已经直接提供 Clash、Shadowrocket、sing-box、Quantumult X 专属链接，95% 的用户根本不再需要经过第三方订阅转换器。"
    ],
    s2h: "二、如必须自定义规则怎么办",
    s2p: [
      "使用 Clash Verge Rev 内置的「扩展覆写脚本（Merge / Script）」或 Stash 的「Override」，规则全部在你自己本地电脑/手机合成，订阅 URL 永远不会离开你自己的设备。"
    ],
    s3h: "三、如果不小心在陌生转换站贴过订阅",
    s3p: [
      "立刻登录机场官网个人中心点击「重置订阅链接 / Reset Subscription」，旧链接会瞬间失效。"
    ],
    faqQ: "机场推荐页面自带的转换接口安全吗？",
    faqA: "机场官方自身后台提供的订阅导出功能属于服务端原厂行为，可正常使用；需要避开的是第三方来历不明的公开转换站。"
    ,
    relatedLinks: [
      { label: "订阅链接泄露防偷跑流量指南", path: "blog/subscription-token-leak-prevention/index.html" },
      { label: "Clash 自定义规则覆写教程", path: "guides/clash-custom-rules-override/index.html" }
    ]
  })
];
