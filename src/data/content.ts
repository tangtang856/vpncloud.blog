export interface ArticleItem {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  quickAnswer: string;
  toc: { id: string; label: string }[];
  sections: { id: string; heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { q: string; a: string }[];
  sources: string[];
  relatedLinks: { label: string; path: string }[];
}

export interface GuideItem {
  slug: string;
  osName: string;
  title: string;
  h1: string;
  description: string;
  clients: string[];
  publishedAt: string;
  updatedAt: string;
  quickAnswer: string;
  steps: { title: string; detail: string }[];
  tips: string[];
  relatedGlossary: { label: string; path: string }[];
}

export interface GlossaryItem {
  slug: string;
  term: string;
  title: string;
  h1: string;
  description: string;
  updatedAt: string;
  shortDef: string;
  sections: { heading: string; body: string }[];
  relatedGuides: { label: string; path: string }[];
}

export const guides: GuideItem[] = [
  {
    slug: "windows",
    osName: "Windows",
    title: "Windows 机场使用教程：Clash Verge Rev 与 v2rayN 配置指南",
    h1: "Windows 电脑端代理客户端配置教程",
    description: "手把手演示 Windows 系统如何使用 Clash Verge Rev 与 v2rayN 导入机场订阅链接、开启系统代理与规则分流。",
    clients: ["Clash Verge Rev", "v2rayN"],
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-02",
    quickAnswer: "Windows 用户优先推荐 Clash Verge Rev（内核支持 Mihomo/Clash.Meta，兼容 Trojan、VLESS 与 Hysteria 2）；只需复制机场面板的订阅链接，在「订阅」页导入并开启「系统代理」即可上网。",
    steps: [
      { title: "1. 获取官方客户端安装包", detail: "前往 Clash Verge Rev 或 v2rayN 的 GitHub Releases 官方仓库下载 Windows x64 安装包（.exe），切勿从不明第三方下载站获取改包软件。" },
      { title: "2. 复制机场订阅链接", detail: "登录已购买的机场用户面板，找到「一键导入 Clash」或「复制 Clash 订阅地址」，将完整的 https:// 订阅 URL 复制到剪贴板。" },
      { title: "3. 导入配置并更新节点", detail: "打开 Clash Verge Rev，切换到左侧「订阅（Profiles）」页面，在输入框粘贴订阅链接并点击「导入」。导入成功后点击刷新图标，确认节点列表正常加载。" },
      { title: "4. 测速并选择合适节点", detail: "进入「代理（Proxies）」页面，保持分流模式为「规则（Rule）」，点击测速按钮查看延迟，优先选择延迟较低的香港、日本或新加坡节点。" },
      { title: "5. 开启系统代理或 TUN 模式", detail: "在「设置」中开启「系统代理（System Proxy）」。若游戏、终端 CLI 或部分桌面应用不走系统代理，可安装服务模式并开启「TUN 虚拟网卡模式」。" }
    ],
    tips: [
      "日常网页浏览建议使用「规则（Rule）」模式，这样国内网站直连不消耗机场流量，海外网站自动走代理。",
      "若开启系统代理后网页仍打不开，请检查系统时间是否准确（时差超过 3 分钟会导致 Trojan/TLS 握手失败）。",
      "退出软件前请确保关闭系统代理，或使用软件正常退出按钮，避免残留系统代理端口导致无法直连上网。"
    ],
    relatedGlossary: [
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" },
      { label: "订阅链接导入与分流基础教程", path: "guides/subscription-setup/index.html" }
    ]
  },
  {
    slug: "android",
    osName: "Android",
    title: "Android 安卓机场教程：Clash Meta 与 v2rayNG 导入步骤",
    h1: "Android 手机端代理客户端配置教程",
    description: "详细介绍安卓手机端使用 Clash Meta for Android 与 v2rayNG 导入 VPN 机场订阅、设置自动更新与电池白名单的方法。",
    clients: ["Clash Meta for Android", "v2rayNG"],
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-02",
    quickAnswer: "Android 设备建议安装 Clash Meta for Android（简称 CMFA）或 v2rayNG。安卓端导入订阅后，记得在系统电池管理中关闭后台限制，防止锁屏后代理服务被系统杀掉。",
    steps: [
      { title: "1. 下载并安装 APK", detail: "从 GitHub 官方开源发布页下载对应手机 CPU 架构（通常为 arm64-v8a）的 Clash Meta for Android 或 v2rayNG 安装包。" },
      { title: "2. 新增订阅配置", detail: "打开 Clash Meta，点击「配置」→ 右上角「+」→「从 URL 导入」，填入机场名称与订阅链接，建议将「自动更新间隔」设为 1440 分钟（每天一次）。" },
      { title: "3. 激活配置文件", detail: "保存配置后返回「配置」列表，点击刚刚导入的配置文件右侧单选框将其选中激活。" },
      { title: "4. 启动代理并测试节点", detail: "回到主界面点击顶部的「已停止」卡片切换为「运行中」，首次运行需同意 Android 系统创建 VPN 连接的弹窗权限，随后在「代理」页测试节点延迟。" },
      { title: "5. 配置应用分流（可选）", detail: "若希望国内银行或本地生活 App 完全不经过代理，可在设置中使用「访问控制模式（分应用代理）」勾选绕过或仅代理指定应用。" }
    ],
    tips: [
      "小米、华为、OPPO、vivo 等国产系统需在「电池与性能」中将客户端设为「无限制」，避免息屏断连。",
      "切换 Wi-Fi 与 5G 移动网络后如出现短暂断流，可在客户端内重新点击一次连接开关或测试延迟。"
    ],
    relatedGlossary: [
      { label: "Trojan / VLESS / Shadowsocks 协议解析", path: "glossary/trojan-vless-ss/index.html" },
      { label: "节点流量倍率计算说明", path: "glossary/traffic-multiplier/index.html" }
    ]
  },
  {
    slug: "ios",
    osName: "iOS",
    title: "iOS 机场使用教程：Shadowrocket 与 Stash 订阅配置",
    h1: "iOS iPhone/iPad 代理客户端配置教程",
    description: "说明 iOS 设备如何通过非国区 Apple ID 安装 Shadowrocket（小火箭）或 Stash，安全导入机场订阅与配置分流。",
    clients: ["Shadowrocket", "Stash", "Quantumult X"],
    publishedAt: "2026-11-29",
    updatedAt: "2026-12-02",
    quickAnswer: "中国区 App Store 已下架代理客户端，iOS 用户需使用非国区（如美区、港区）Apple ID 购买下载 Shadowrocket（约 $2.99）或 Stash，然后扫码或复制订阅链接导入。",
    steps: [
      { title: "1. 准备合规海外 Apple ID", detail: "在 App Store 退出当前国区账号（注意：切勿在系统「设置」的 iCloud 登录他人共享账号，仅在 App Store 商店内切换），登录自己注册的海外区 Apple ID。" },
      { title: "2. 购买并安装 Shadowrocket", detail: "搜索 Shadowrocket（俗称小火箭）或 Stash，完成购买下载后，建议第一时间切换回自己的日常 Apple ID。" },
      { title: "3. 添加机场订阅", detail: "复制机场提供的通用订阅或 Shadowrocket 专用订阅链接，打开 Shadowrocket 后通常会自动弹窗提示导入；也可点击右上角「+」，类型选择「Subscribe」，粘贴 URL 后保存。" },
      { title: "4. 开启连通性测试与连接", detail: "在首页点击「连通性测试」确认各地区节点延迟（数字为绿色毫秒值表示可用），选择目标节点并打开顶部连接开关。" },
      { title: "5. 确认全局路由为「配置」", detail: "确保首页「全局路由」设置为「配置（Config）」而非「代理」，这样才能实现国内直连、海外走代理的智能分流。" }
    ],
    tips: [
      "切勿使用来历不明的共享 Apple ID 登录手机主设置（iCloud），存在锁机隐私风险。",
      "若机场同时提供 Hysteria 2 或 VLESS 节点，请确保 Shadowrocket 已更新至较新版本以获得完整协议支持。"
    ],
    relatedGlossary: [
      { label: "原生 IP 与流媒体解锁原理解析", path: "glossary/native-ip-unlock/index.html" },
      { label: "订阅链接导入与分流基础教程", path: "guides/subscription-setup/index.html" }
    ]
  },
  {
    slug: "macos",
    osName: "macOS",
    title: "macOS 机场使用教程：Clash Verge Rev 与增强模式设置",
    h1: "macOS 苹果电脑代理客户端配置教程",
    description: "讲解 MacBook / iMac（Apple Silicon 与 Intel）使用 Clash Verge Rev 配置机场节点、终端代理与增强模式的完整步骤。",
    clients: ["Clash Verge Rev", "Surge", "Stash for Mac"],
    publishedAt: "2026-11-29",
    updatedAt: "2026-12-02",
    quickAnswer: "Mac 用户区分 Apple Silicon（aarch64/arm64）与 Intel（x64）芯片下载对应版本 Clash Verge Rev。导入订阅后开启「系统代理」，命令行开发者建议开启「增强模式（TUN）」或复制终端 export 命令。",
    steps: [
      { title: "1. 确认芯片架构并安装", detail: "点击左上角苹果图标「关于本机」，M1/M2/M3/M4 系列下载 arm64 版本 `.dmg`，老款 Intel Mac 下载 x64 版本，拖入「应用程序」文件夹。" },
      { title: "2. 解除首次打开安全提示", detail: "若首次启动提示无法验证开发者，前往「系统设置 → 隐私与安全性」点击「仍要打开」。" },
      { title: "3. 导入机场 Clash 订阅", detail: "在机场面板复制 Clash 订阅链接，打开 Clash Verge Rev 的「订阅」页粘贴并导入，确认右上角通知提示导入成功。" },
      { title: "4. 开启系统代理与开机自启", detail: "在设置中打开「系统代理」，浏览器即可正常访问海外网站。" },
      { title: "5. 配置终端 / 开发工具走代理", detail: "Git、Homebrew、curl 或 Node 包管理器默认可能不读取 macOS 系统代理，可在状态栏菜单点击「复制环境变量」粘贴到终端，或直接开启 TUN 模式接管全局流量。" }
    ],
    tips: [
      "开启 TUN 模式需要输入一次 Mac 开机密码以授予系统网络扩展/虚拟网卡权限。",
      "同时使用公司内网 VPN 时，建议关闭代理客户端的系统代理与 TUN，防止路由冲突。"
    ],
    relatedGlossary: [
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" },
      { label: "IEPL / IPLC 专线节点原理解析", path: "glossary/iepl-iplc/index.html" }
    ]
  },
  {
    slug: "subscription-setup",
    osName: "通用基础",
    title: "机场订阅链接使用教程：一键导入、节点更新与分流设置",
    h1: "机场订阅链接导入与分流基础教程",
    description: "一文讲清什么是机场订阅链接（Subscription URL）、不同客户端格式区别、如何安全重置订阅以及如何排查节点超时。",
    clients: ["Clash Verge Rev", "Shadowrocket", "v2rayN", "sing-box"],
    publishedAt: "2026-11-30",
    updatedAt: "2026-12-02",
    quickAnswer: "机场订阅链接是一串包含你专属认证 Token 的 HTTPS URL，客户端通过定期拉取该地址即可自动同步最新节点 IP 与端口，无需手动逐条输入服务器配置。",
    steps: [
      { title: "1. 区分订阅格式与通用链接", detail: "现代机场面板通常提供通用订阅、Clash 订阅与 sing-box 订阅。使用 Clash 系列客户端请复制 Clash 专属链接；Shadowrocket 可直接导入通用链接。" },
      { title: "2. 养成定期更新订阅的习惯", detail: "机场节点 IP 或中转入口偶尔会因维护或防火墙波动而调整，遇到全部节点突然超时，首先在客户端手动点击「更新订阅」。" },
      { title: "3. 保护订阅链接切勿外泄", detail: "订阅地址等价于你的账号密码与流量额度凭证，若怀疑链接泄露，应立即前往机场用户后台点击「重置订阅链接」。" },
      { title: "4. 合理使用规则分流与自动选择", detail: "保持客户端处于 Rule（规则）模式，避免在 Global（全局）模式下观看国内视频，从而节省大量有效流量。" }
    ],
    tips: [
      "如遇到「无法下载订阅」报错，可能是订阅域名被本地 DNS 污染，可尝试开启「使用代理更新订阅」或在机场官网查看最新备用订阅域名。",
      "部分机场在订阅链接中内置了分流规则，对 ChatGPT 与流媒体会自动分组，无需手工编写复杂规则。"
    ],
    relatedGlossary: [
      { label: "节点流量倍率（Multiplier）详解", path: "glossary/traffic-multiplier/index.html" },
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  }
];

export const articles: ArticleItem[] = [
  {
    slug: "how-to-choose-airport-2026",
    title: "2026 新手如何选择靠谱机场与 VPN 节点（避坑指南）",
    h1: "2026 新手如何选择靠谱机场与 VPN 节点",
    description: "从付款周期、线路类型、流量倍率、AI 解锁与备用方案五个维度，总结新手挑选中文机场与 VPN 节点的实用原则。",
    category: "选择指南",
    publishedAt: "2026-11-26",
    updatedAt: "2026-12-02",
    readTime: "6 分钟",
    quickAnswer: "新手选机场最核心的三条铁律：第一，首次购买只选月付或小额按量包，绝不盲目年付；第二，优先选择支持 Clash / Shadowrocket 等主流开源标准客户端的服务；第三，在主力之外准备一个低成本不限时按量备用节点。",
    toc: [
      { id: "rule-1", label: "一、为什么第一次必须选月付" },
      { id: "rule-2", label: "二、看清线路与真实流量成本" },
      { id: "rule-3", label: "三、警惕常见营销与跑路信号" },
      { id: "rule-4", label: "四、如何搭配主力与备用方案" }
    ],
    sections: [
      {
        id: "rule-1",
        heading: "一、为什么第一次必须选月付",
        paragraphs: [
          "代理机场属于高度动态的跨境网络服务，受国际出口带宽成本、运营团队稳定性以及合规环境影响，没有任何商家能保证长期零波动。",
          "哪怕是口碑良好的老牌机场，在不同地区（电信、联通、移动）与不同城市宽带下的晚高峰体验也差异明显。用 ¥15–¥30 购买一个月付或小额按量套餐亲自试用 2–4 周，是成本最低的验证方式。"
        ]
      },
      {
        id: "rule-2",
        heading: "二、看清线路与真实流量成本",
        paragraphs: [
          "对比价格时不能只看标称总流量，还要查看节点名称后面是否标注了 2x、3x 甚至 5x 的流量倍率。例如标称 200GB 但常用专线节点为 2x 倍率时，实际可用额度相当于 100GB。",
          "若你的核心需求是日常办公与高频连接稳定，IPLC / IEPL 专线通常优于纯公网直连；若仅用于偶尔查阅资料，按量付费（不限时）比每月清零更划算。"
        ],
        bullets: [
          "确认协议支持：Trojan、Shadowsocks、VLESS、Hysteria 2 为目前主流",
          "确认客户端兼容：尽量避免强制要求安装来历不明封闭软件的服务",
          "确认 AI 与流媒体需求：ChatGPT/Claude 对节点 IP 纯净度更敏感"
        ]
      },
      {
        id: "rule-3",
        heading: "三、警惕常见营销与跑路信号",
        paragraphs: [
          "在搜索引擎和社交平台看到「永久免费」、「9.9 元包年无限流量」、「全节点不限速百万兆」等宣传时，基本可以判定为过度营销或高风险引流站。",
          "跨国专线带宽与优质机房落地 IP 都有刚性硬件成本，定价明显违背带宽成本规律的服务往往伴随严重超售或短期跑路风险。"
        ]
      },
      {
        id: "rule-4",
        heading: "四、如何搭配主力与备用方案",
        paragraphs: [
          "成熟用户的常见做法是「1 个月付/季付主力 + 1 个不限时按量备用」。当主力机场遇到线路割接或域名更换时，可以立即切换到备用点卡应急。"
        ]
      }
    ],
    faqs: [
      { q: "新手预算有限，一个月大概要花多少钱？", a: "入门级月付机场普遍在 ¥15–¥30 / 月左右；如果每月用量极少，约 ¥15 的不限时按量包甚至可以用数月。" },
      { q: "机场速度慢一定是商家问题吗？", a: "不一定。本地宽带晚高峰 QOS 限速、Wi-Fi 干扰、客户端未更新订阅或误开了全局模式都会影响体验，建议先切换同机场的不同入口和地区节点排查。" }
    ],
    sources: [
      "vpncloud.blog 编辑部公开资料整理与行业选购框架",
      "主流代理客户端开源文档（Mihomo / sing-box）"
    ],
    relatedLinks: [
      { label: "新手入门梯子推荐专题", path: "recommend/beginner/index.html" },
      { label: "2026 性价比机场排行榜", path: "ranking/value/index.html" },
      { label: "机场横向对比工具", path: "compare/index.html" }
    ]
  },
  {
    slug: "airport-vs-traditional-vpn",
    title: "机场代理与传统商业 VPN 有什么区别？原理与适用场景解析",
    h1: "机场代理与传统商业 VPN 的核心区别",
    description: "深入对比中文代理机场（SS/Trojan/VLESS）与传统商业 VPN 的协议原理、分流能力、延迟表现与适用场景。",
    category: "选购对比",
    publishedAt: "2026-11-27",
    updatedAt: "2026-12-02",
    readTime: "5 分钟",
    quickAnswer: "传统商业 VPN 侧重全局加密隧道（如 WireGuard/OpenVPN），配置简单但国内跨境直连抗干扰弱、分流不够灵活；中文机场则采用面向复杂网络环境优化的代理协议（Trojan/VLESS/SS）配合 IPLC 中转与细粒度分流规则，速度和响应延迟往往更适合国内网络。",
    toc: [
      { id: "diff-protocol", label: "一、传输协议与伪装能力差异" },
      { id: "diff-routing", label: "二、国内直连与规则分流能力" },
      { id: "diff-cost", label: "三、计费方式与设备灵活性" }
    ],
    sections: [
      {
        id: "diff-protocol",
        heading: "一、传输协议与伪装能力差异",
        paragraphs: [
          "传统海外商业 VPN 常见使用 OpenVPN、IKEv2 或标准 WireGuard，其握手特征较为明显，在复杂跨境路由下容易出现断流或根本无法握手连接。",
          "机场服务普遍采用 Trojan（伪装为常规 HTTPS/TLS 流量）、VLESS Reality、Hysteria 2 等现代代理协议，并结合国内 BGP 入口中转或 IPLC 专线，能显著降低跨网丢包率。"
        ]
      },
      {
        id: "diff-routing",
        heading: "二、国内直连与规则分流能力",
        paragraphs: [
          "通过 Clash、Shadowrocket 等客户端导入机场订阅后，用户可以实现国内网站直连、国外网站代理、广告域名屏蔽以及特定服务（如 ChatGPT 固定走美国/日本节点）的自动化分流。",
          "多数传统 VPN 默认接管全局流量，虽然也有 Split Tunneling 功能，但在中文域名与 GeoIP 规则适配上往往不如机场生态细致。"
        ]
      },
      {
        id: "diff-cost",
        heading: "三、计费方式与设备灵活性",
        paragraphs: [
          "传统 VPN 常见按月/年订阅且限制同时在线设备数（如 5–10 台），按美元计价；机场主要按月流量包或按量点卡计费，价格门槛通常更灵活，但也更依赖用户自行管理订阅和客户端。"
        ]
      }
    ],
    faqs: [
      { q: "海外商业 VPN 就一定不如机场吗？", a: "如果人在海外需要安全连接公共 Wi-Fi 或追求独立审计的零日志隐私保护，成熟国际商业 VPN 更有优势；如果身处国内日常访问海外资料和 AI，机场的线路架构通常更高效。" }
    ],
    sources: ["网络协议公开技术文档与客户端分流机制整理"],
    relatedLinks: [
      { label: "Trojan / VLESS / Shadowsocks 协议对比", path: "glossary/trojan-vless-ss/index.html" },
      { label: "IEPL / IPLC 专线原理解析", path: "glossary/iepl-iplc/index.html" }
    ]
  },
  {
    slug: "iepl-iplc-vs-relay",
    title: "IEPL/IPLC 专线与公网中转机场有什么区别？怎么选",
    h1: "IEPL/IPLC 专线与公网中转线路对比",
    description: "用通俗语言解释直连、公网隧道中转、IPLC 与 IEPL 专线机场在路由路径、延迟稳定性、抗干扰能力和价格上的差异。",
    category: "线路科普",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-02",
    readTime: "6 分钟",
    quickAnswer: "公网中转先由国内服务器经加密隧道转发至海外落地，成本较低但在骨干网拥堵时仍会受公网波动影响；IPLC/IEPL 专线通过运营商内网点对点电路直达海外节点，不走拥堵公网，晚高峰稳定性与延迟表现明显更好，但带宽成本与售价更高。",
    toc: [
      { id: "direct", label: "一、直连线路：最基础的传输" },
      { id: "relay", label: "二、公网隧道中转：性价比主流" },
      { id: "dedicated", label: "三、IPLC / IEPL 专线：稳定优先之选" }
    ],
    sections: [
      {
        id: "direct",
        heading: "一、直连线路：最基础的传输",
        paragraphs: [
          "本地网络直接连接海外 VPS 服务器。特点是成本最低、常见于一元级或极低价机场，但晚高峰国际出口拥堵严重，丢包率高且容易出现端口被阻断的问题。"
        ]
      },
      {
        id: "relay",
        heading: "二、公网隧道中转：性价比主流",
        paragraphs: [
          "用户先连接位于国内深圳、上海、广州或北京等地的 BGP 入口服务器，再由入口机通过加密隧道转发给香港或海外落地服务器。它能有效避开本地运营商直连海外的劣质路由，在 ¥15–¥35/月区间提供不错的性价比。"
        ]
      },
      {
        id: "dedicated",
        heading: "三、IPLC / IEPL 专线：稳定优先之选",
        paragraphs: [
          "IPLC（国际私有租用线路）和 IEPL（国际以太网专线）属于运营商级别的跨境点对点传输通道，无需经过公网国际出口防火墙拥塞点，延迟更稳、抗高峰期抖动能力更强。代表品牌如隐形人、闪跃 FlashLeap、灵猫、微风网络 Breezenet 等专线方案均侧重这一路线。"
        ]
      }
    ],
    faqs: [
      { q: "所有标注专线的机场都是真专线吗？", a: "不一定。部分低价小机场存在用普通公网中转冒充专线的情况。判断时应结合价格合理性（纯专线带宽单价较高）以及高峰期路由稳定性综合评估。" }
    ],
    sources: ["跨境网络路由公开技术资料整理"],
    relatedLinks: [
      { label: "高端专线机场推荐专题", path: "recommend/premium/index.html" },
      { label: "IEPL 与 IPLC 百科词条", path: "glossary/iepl-iplc/index.html" }
    ]
  },
  {
    slug: "ai-chatgpt-claude-nodes-guide",
    title: "使用 ChatGPT 与 Claude 对 VPN 节点 IP 有什么要求？",
    h1: "使用 ChatGPT 与 Claude 对 VPN 节点的要求",
    description: "分析 OpenAI ChatGPT 与 Anthropic Claude 出现封号、验证循环或无法登录的 IP 原因，并给出节点选择与分流建议。",
    category: "AI 使用指南",
    publishedAt: "2026-11-30",
    updatedAt: "2026-12-02",
    readTime: "5 分钟",
    quickAnswer: "ChatGPT 和 Claude 对节点地区的合规性与 IP 纯净度非常敏感：第一，避开香港、俄罗斯等不支持地区的节点；第二，尽量使用独立或低滥用率、支持解锁的日本、新加坡、美国或台湾节点，并锁定单一固定节点避免频繁跨国切换。",
    toc: [
      { id: "region", label: "一、为什么香港节点无法直接打开 AI" },
      { id: "purity", label: "二、IP 纯净度与高频验证码问题" },
      { id: "split", label: "三、配置 Clash 专属 AI 规则分流" }
    ],
    sections: [
      {
        id: "region",
        heading: "一、为什么香港节点无法直接打开 AI",
        paragraphs: [
          "OpenAI 与 Anthropic 官方服务支持列表均不包含中国香港与澳门。即便香港节点速度最快、延迟最低，直接用香港 IP 访问也会遇到地区不支持提示。"
        ]
      },
      {
        id: "purity",
        heading: "二、IP 纯净度与高频验证码问题",
        paragraphs: [
          "廉价大流量机场往往有成千上万用户共享少数几个美国或日本落地 IP，一旦该 IP 触发高并发或自动化脚本风控，就会出现 Cloudflare 无限验证、ChatGPT 降智（仅回复基础模型）甚至 Claude 封号风险。",
          "因此使用重要付费 AI 账号时，建议优先挑选明确标注 AI 解锁或具备较高 IP 纯净度/冷门原生落地资源的节点。"
        ]
      },
      {
        id: "split",
        heading: "三、配置 Clash 专属 AI 规则分流",
        paragraphs: [
          "如果日常既想用香港节点刷视频低延迟，又不想 AI 报错，只需在 Clash 规则中将 OpenAI、Anthropic、Gemini 等分组单独指向固定的美国、新加坡或日本节点即可，无需频繁手动切换全局节点。"
        ]
      }
    ],
    faqs: [
      { q: "为什么用同一个机场节点，手机能用电脑却报错？", a: "常见原因包括浏览器缓存了旧的地区 Cookie、系统代理未接管桌面客户端流量，或电脑端使用了自动测速切换分组导致 IP 频繁跳变。建议清缓存并固定单节点。" }
    ],
    sources: ["OpenAI / Anthropic 公开地区政策及代理分流实践"],
    relatedLinks: [
      { label: "AI 服务（ChatGPT / Claude）机场推荐", path: "recommend/ai/index.html" },
      { label: "原生 IP 与流媒体解锁词条", path: "glossary/native-ip-unlock/index.html" }
    ]
  },
  {
    slug: "monthly-vs-payg-plans",
    title: "包月套餐与按量不限时流量包怎么选更划算？",
    h1: "包月套餐与按量不限时流量包对比选择",
    description: "通过真实用量测算模型，帮你判断应该买月付清零套餐，还是购买飞V等按量计费不限时流量包。",
    category: "省钱指南",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    readTime: "4 分钟",
    quickAnswer: "如果你每月稳定消耗超过 80–100GB（常看 YouTube/Netflix 或下载大文件），选择月付/季付包月套餐每 GB 成本更低；如果每月仅浏览网页、查资料或用 AI 消耗 10–30GB，选择如飞V不限时海量版等按量不限时流量包能避免“月底清零浪费”，实际花费反而更省。",
    toc: [
      { id: "calc", label: "一、月付清零 vs 按量不限时的成本账" },
      { id: "scene", label: "二、两类套餐的典型适用人群" },
      { id: "notice", label: "三、购买按量包的注意事项" }
    ],
    sections: [
      {
        id: "calc",
        heading: "一、月付清零 vs 按量不限时的成本账",
        paragraphs: [
          "假设选择飞V不限时海量版（¥29 提供 200GB 永不过期流量，折合约 ¥0.145/GB）。若你每月只用 15GB 查阅文档与 ChatGPT，这笔 ¥29 可以持续使用约 13 个月，月均成本仅 ¥2 出头。",
          "反之，如果你每天观看 4K 视频每月消耗 200GB 以上，微风网络 Breezenet 入门月付（¥8/200GB，折合约 ¥0.040/GB）或飞猫云畅享月付（¥16/350GB，折合约 ¥0.046/GB）明显比按量更划算。"
        ]
      },
      {
        id: "scene",
        heading: "二、两类套餐的典型适用人群",
        paragraphs: [
          "包月套餐适合主力重度用户、流媒体用户和家庭共享；按量不限时方案适合轻度办公用户、出差应急，以及作为主力专线之外的防失联“第二机场”。"
        ]
      },
      {
        id: "notice",
        heading: "三、购买按量包的注意事项",
        paragraphs: [
          "虽然按量包号称“不限时 / 永不过期”，但前提是机场平台自身持续运营。因此不建议一次性囤积过大面额（如数百元数 TB）的长期点卡，购买小额或中额包随用随充更稳妥。"
        ]
      }
    ],
    faqs: [
      { q: "按量包在排行榜里为什么不直接跟月付混排？", a: "因为包月含时间清零约束且通常包含更高的节点带宽优先级，而按量包跨周期消耗，两者计费模型不同。本站性价比榜已严格将月付、年付与按量包分栏计算。" }
    ],
    sources: ["vpncloud.blog 价格测算模型"],
    relatedLinks: [
      { label: "2026 性价比机场排行榜", path: "ranking/value/index.html" },
      { label: "飞V 独立资料评测", path: "review/feiv/index.html" }
    ]
  }
];

export const glossaryItems: GlossaryItem[] = [
  {
    slug: "iepl-iplc",
    term: "IEPL / IPLC 专线",
    title: "什么是 VPN 节点中的 IEPL 与 IPLC 专线？线路原理解析",
    h1: "IEPL / IPLC 专线节点原理解析",
    description: "通俗解释机场节点常见的 IPLC、IEPL、BGP 中转与直连线路含义，帮你识别真正影响晚高峰稳定性的底层原因。",
    updatedAt: "2026-12-02",
    shortDef: "IPLC（国际私有租用线路）与 IEPL（国际以太网专线）均指运营商提供的端到端跨境专用传输通道，数据经由国内入口直达海外出口，不直接暴露于拥堵的公网国际路由中。",
    sections: [
      {
        heading: "为什么普通直连晚高峰会变慢？",
        body: "普通家用宽带访问海外服务器需要经过公共互联网国际出口，在晚间 20:00–23:00 高峰期极易出现拥塞、高延迟和丢包。BGP 公网中转可优化前半段路由，但跨境段仍可能受公网环境波动影响。"
      },
      {
        heading: "IPLC 与 IEPL 的实际区别",
        body: "两者在最终用户体验上非常接近，均具备延迟低、晚高峰不降速、抗阻断能力强等优势。区别主要在于底层通信层协议（TDM 电路 vs 以太网帧），IEPL 通常成本效率与扩展性更佳，是目前中高端机场的主力专线方案。"
      }
    ],
    relatedGuides: [
      { label: "IEPL/IPLC 专线与公网中转对比文章", path: "blog/iepl-iplc-vs-relay/index.html" },
      { label: "高端专线机场推荐专题", path: "recommend/premium/index.html" }
    ]
  },
  {
    slug: "trojan-vless-ss",
    term: "Trojan / VLESS / Shadowsocks",
    title: "Trojan、VLESS 与 Shadowsocks 代理协议区别解析",
    h1: "常见代理协议：Trojan / VLESS / Shadowsocks 对比",
    description: "梳理机场最常使用的 Shadowsocks、Trojan、VLESS 与 Hysteria 2 协议原理、安全性与客户端兼容性。",
    updatedAt: "2026-12-02",
    shortDef: "这几种均为现代科学上网代理协议：Shadowsocks 轻量高效且普及度高；Trojan 将流量伪装为标准 HTTPS/TLS；VLESS 属于 Xray 新一代无状态轻量化协议；Hysteria 2 基于 QUIC 在高丢包环境下表现优异。",
    sections: [
      {
        heading: "普通用户需要纠结选哪个协议吗？",
        body: "不需要过度纠结单个协议名称。只要使用支持多协议的现代客户端（如 Clash Verge Rev、Shadowrocket、sing-box），且机场底层搭配了可靠的线路中转或专线，实际体验主要取决于机房带宽和入口质量。"
      },
      {
        heading: "客户端兼容性提示",
        body: "极老版本的 Clash 客户端不支持 VLESS Reality 和 Hysteria 2；若发现订阅导入后部分节点不显示，请升级到基于 Mihomo（Clash.Meta）内核的 Clash Verge Rev 或最新版 Shadowrocket。"
      }
    ],
    relatedGuides: [
      { label: "Windows 客户端配置教程", path: "guides/windows/index.html" },
      { label: "Android 客户端配置教程", path: "guides/android/index.html" }
    ]
  },
  {
    slug: "traffic-multiplier",
    term: "节点流量倍率（Multiplier）",
    title: "什么是机场节点流量倍率？如何计算实际可用流量",
    h1: "节点流量倍率（Multiplier）详解",
    description: "解释机场节点名称中常见的 0.5x、1x、2x、5x 倍率含义，以及如何在性价比对比中折算真实每 GB 成本。",
    updatedAt: "2026-12-02",
    shortDef: "流量倍率是指使用某个节点下载或上传 1GB 真实数据时，机场后台实际扣除的套餐流量额度。例如使用 2x 倍率节点消耗 1GB 流量，后台会扣除 2GB。",
    sections: [
      {
        heading: "为什么存在不同倍率的节点？",
        body: "高端 IPLC/IEPL 专线、高成本冷门国家节点（如非洲、南美或家宽住宅 IP）带宽采购价格高昂，商家会通过设置 2x–5x 倍率来平衡成本；部分冷门或中转节点则可能设为 1x 甚至 0.5x。"
      },
      {
        heading: "如何在性价比排行榜中计算",
        body: "计算真实单价时必须用：实际可用流量 = 标称流量 ÷ 常用节点倍率。本站性价比排行榜已将该折算公式作为核心口径。"
      }
    ],
    relatedGuides: [
      { label: "2026 性价比机场排行榜", path: "ranking/value/index.html" },
      { label: "包月与按量流量包选择指南", path: "blog/monthly-vs-payg-plans/index.html" }
    ]
  },
  {
    slug: "native-ip-unlock",
    term: "原生 IP 与流媒体解锁",
    title: "什么是原生 IP 与流媒体解锁？对 Netflix 与 AI 的影响",
    h1: "原生 IP 与流媒体解锁原理解析",
    description: "了解什么是原生 IP、广播 IP 与 DNS 解锁，以及它们如何影响 Netflix 非自制剧、Disney+ 和 ChatGPT/Claude 的访问。",
    updatedAt: "2026-12-02",
    shortDef: "原生 IP 是指 IP 注册归属地与实际机房所在国家一致的 IP；流媒体解锁则是通过原生 IP 或后端解锁技术，使 Netflix、Disney+、YouTube Premium 及 AI 平台允许该节点正常播放与登录。",
    sections: [
      {
        heading: "原生 IP 与 DNS 解锁有什么区别？",
        body: "原生家宽/本土 IP 本身信誉度高，不仅能看流媒体，也更受 ChatGPT、Claude 和 TikTok 欢迎；而常见机场多采用普通机房 IP 配合 DNS 分流解锁流媒体，看剧通常足够，但面对严苛 AI 风控时表现各异。"
      },
      {
        heading: "如何判断自己是否需要原生 IP",
        body: "如果你只是看 YouTube 和 Netflix 常见剧集，普通支持流媒体解锁的中转/专线机场即可满足；如果你运营海外社媒、跨境店铺或重度依赖 Claude 账号安全，建议优先考察具备原生或纯净落地的服务。"
      }
    ],
    relatedGuides: [
      { label: "流媒体解锁机场推荐专题", path: "recommend/streaming/index.html" },
      { label: "ChatGPT 与 Claude 节点要求", path: "blog/ai-chatgpt-claude-nodes-guide/index.html" }
    ]
  },
  {
    slug: "clash-rules-tun",
    term: "Clash 分流规则与 TUN 模式",
    title: "什么是 Clash 分流规则（Rule）与 TUN 虚拟网卡模式？",
    h1: "Clash 分流规则与 TUN 模式详解",
    description: "说明代理客户端中 Rule、Global、Direct 三种模式的区别，以及何时需要开启 TUN 虚拟网卡模式。",
    updatedAt: "2026-12-02",
    shortDef: "Clash 分流规则（Rule）按域名、IP 和地理库自动决定请求走直连还是代理；TUN 模式则在系统底层建立一张虚拟网卡，接管那些不遵循系统 HTTP 代理设置的应用流量。",
    sections: [
      {
        heading: "Rule、Global、Direct 怎么选",
        body: "95% 的日常场景应固定使用 Rule（规则模式），兼顾国内外访问速度与流量节省；仅在排查某个小众海外站点是否被漏分流时，临时切换 Global（全局）测试。"
      },
      {
        heading: "什么时候必须开 TUN 模式？",
        body: "当你在终端命令行运行 Git/npm/curl、使用某些桌面客户端软件（如 Discord、Steam 或海外开发 IDE）且开启系统代理仍无法连通时，打开 TUN 模式即可从系统网络层统一接管。"
      }
    ],
    relatedGuides: [
      { label: "Windows 客户端配置教程", path: "guides/windows/index.html" },
      { label: "macOS 客户端配置教程", path: "guides/macos/index.html" }
    ]
  }
];
