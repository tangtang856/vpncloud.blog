import type { ArticleItem } from "./types.ts";

function buildGuideArticle(opts: {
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
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    readTime: "4 分钟",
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
    sources: ["vpncloud.blog 常见故障排查与安全实务文档（2026-12）"],
    relatedLinks: opts.relatedLinks
  };
}

export const articlesPart3: ArticleItem[] = [
  // === Cluster 7: Troubleshooting & Optimization (12 articles) ===
  buildGuideArticle({
    slug: "node-timeout-troubleshooting",
    title: "机场全部节点突然显示超时（Timeout）的 6 步排查法",
    h1: "机场所有节点突然全部超时（Timeout）的 6 步排查指南",
    description: "遇到节点测速全部红色超时先别慌，按流量余量、订阅更新、本地时间、系统代理与防火墙顺序 2 分钟精准定位原因。",
    category: "故障排查",
    quickAnswer: "全节点同时超时极少是所有机房同时损坏，90% 的原因集中在：1）订阅套餐已到期或本月流量耗尽；2）中转入口 IP 更换但客户端未更新订阅；3）电脑系统时间偏差过大；4）客户端混开了多层系统代理/杀毒软件拦截。",
    s1h: "一、先查订阅与余量，再更新节点列表",
    s1p: [
      "在客户端「订阅」页面检查到期日期和已用流量柱状图；若余额充足，先点击「更新订阅」拉取最新服务器入口。"
    ],
    s2h: "二、核查系统时间、网络代理冲突与手机热点对照",
    s2p: [
      "校对 Windows/Mac 系统时间（误差超过 3 分钟会导致 Trojan/TLS 全部失败）；用手机开 5G 热点连电脑测试，排查是否是家里路由器或公司防火墙阻断；同时确认浏览器没有额外启用冲突的扩展代理插件（如旧版 SwitchyOmega）。"
    ],
    s3h: "三、查看核心日志定位最后报错",
    s3p: [
      "打开 Clash Verge Rev「日志（Logs）」页面看具体红色报错关键字（如 `i/o timeout`、`tls handshake`、`context deadline exceeded`），必要时临时切换备用机场应急。"
    ],
    faqQ: "只有测速显示 Timeout，但其实网页能正常打开是怎么回事？",
    faqA: "如果客户端测速 URL 被当地防火墙临时拦截或设错了测速地址（默认多为 `gstatic.com/generate_204`），也会出现假超时，可换一个测速测试地址或直接用浏览器实测打开网页为准。"
    ,
    relatedLinks: [
      { label: "系统时间不准导致 TLS 连接失败", path: "blog/system-time-sync-tls-error/index.html" },
      { label: "更新订阅失败报错解决", path: "blog/airport-subscription-download-fail/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "system-time-sync-tls-error",
    title: "电脑时间不准导致 Trojan/VLESS 全部无法连接的原因与修复",
    h1: "系统时间误差导致代理全部连不上的原理与修复",
    description: "解释 TLS 证书有效期与旧协议时间戳校验机制，演示如何在 Windows 和 macOS 一键开启网络自动对时。",
    category: "故障排查",
    quickAnswer: "基于 TLS 加密（Trojan、VLESS+TLS、HTTPS 订阅拉取）以及早期 VMess 的连接，都会严格校对服务器与你电脑的 UTC 时间；如果电脑时钟快或慢超过 2–3 分钟（常见于双系统切换或主板 CMOS 没电），全站代理节点都会直接握手拒绝。",
    s1h: "一、为什么双系统用户最容易中招",
    s1p: [
      "在同一台电脑同时安装 Windows 和 Linux（或黑苹果）时，由于两者读取主板硬件时钟为本地时间还是 UTC 时间的逻辑不同，切回 Windows 时常会差整整 8 小时。"
    ],
    s2h: "二、Windows 与 macOS 快速修复步骤",
    s2p: [
      "Windows：右键任务栏右下角时间 →「调整日期和时间」→ 打开「自动设置时间」并点击「立即同步」。macOS：系统设置 → 通用 → 日期与时间 → 开启「自动设置日期与时间」。"
    ],
    s3h: "三、排查代理日志里的报错特征",
    s3p: [
      "若在日志中看到 `x509: certificate has expired or is not yet valid` 或大量 `bad handshake`，十有八九就是系统日期或时区错乱。"
    ],
    faqQ: "手机开启飞行模式重连后需要手动校时吗？",
    faqA: "手机只要开启了「自动设置日期与时间」，接入运营商网络或 Wi-Fi 后就会自动同步基站标准时间，极少发生偏差。"
    ,
    relatedLinks: [
      { label: "Trojan 协议 TLS 原理", path: "blog/trojan-protocol-tls-principle/index.html" },
      { label: "节点全部显示 Timeout 排查", path: "blog/node-timeout-troubleshooting/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "clash-proxy-leftover-no-internet",
    title: "强制退出代理软件后浏览器打不开任何网页怎么恢复",
    h1: "退出代理软件后国内网页也打不开？系统代理残留一键清理",
    description: "解决 Windows 电脑直接关机、任务管理器强杀 Clash/v2rayN 后留下 `127.0.0.1:7897` 死端口导致全网断网的问题。",
    category: "故障排查",
    quickAnswer: "这是因为客户端非正常退出时没来得及把 Windows 的「系统代理」开关复原，浏览器依然把所有请求发往已经关闭的 `127.0.0.1:7897` 本地端口。只需按 `Win + I` 打开设置 → 网络和 Internet → 代理 → 手动把「使用代理服务器」改为关即可一秒恢复。",
    s1h: "一、Windows 一键手动关闭残留代理",
    s1p: [
      "打开 Windows 设置 → 网络和 Internet → 代理 → 在「手动设置代理」处点击编辑，将「使用代理服务器」开关切换为关闭并保存。"
    ],
    s2h: "二、如何预防下次再发生断网",
    s2p: [
      "养成通过客户端界面开关先关闭「系统代理」，或右键系统托盘图标点击「退出（Quit）」的习惯；或者日常改用支持自清理服务模式的 TUN 模式运行。"
    ],
    s3h: "三、macOS 上如何检查",
    s3p: [
      "Mac 进入「系统设置 → 网络 → 当前 Wi-Fi 详情 → 代理」，确认里面的网页代理（HTTP）与安全网页代理（HTTPS）开关均未处于异常勾选状态。"
    ],
    faqQ: "为什么微信能发消息但 Chrome/Edge 提示 `ERR_PROXY_CONNECTION_FAILED`？",
    faqA: "这正是系统代理端口残留的典型报错（微信直连不受系统 HTTP 代理限制，浏览器则严格跟随系统代理端口）。"
    ,
    relatedLinks: [
      { label: "Windows 客户端基础配置教程", path: "guides/windows/index.html" },
      { label: "系统代理 vs TUN 模式对比", path: "blog/system-proxy-vs-tun-mode/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "airport-subscription-download-fail",
    title: "客户端点击更新订阅报错 Failed to fetch / 403 解决方法",
    h1: "更新机场订阅失败（超时 / 403 / SSL 错误）解决指南",
    description: "针对 Clash Verge Rev、v2rayN 与 Shadowrocket 点击更新订阅报错的不同状态码，给出对应排查方法。",
    category: "故障排查",
    quickAnswer: "更新订阅失败常见有三种情况：1）报超时/DNS 解析失败（直连拉取订阅域名被阻断）→ 开启「使用代理更新订阅」；2）报 `403` / `404` → 订阅 Token 已重置或过期，需去官网重新复制链接；3）报格式解析错 → 复制错了格式（如把 Clash 链接贴进仅支持通用格式的软件）。",
    s1h: "一、善用「通过代理更新订阅」",
    s1p: [
      "在 Clash Verge Rev 右键订阅选择「使用代理更新（Update with proxy）」，或者在 v2rayN 选择「更新全部订阅（通过代理）」，借助当前尚未断掉的老节点去机场后台拉取最新节点列表。"
    ],
    s2h: "二、确认链接格式与目标软件匹配",
    s2p: [
      "Clash / Stash / OpenClash 对应 Clash YAML 订阅；v2rayN / v2rayNG / Shadowrocket 可用通用订阅；官方 sing-box App 必须用 sing-box JSON 订阅。"
    ],
    s3h: "三、若旧节点已全挂且直连也更新不了",
    s3p: [
      "使用手机 5G 流量或备用不限时机场连上官网后台，重新复制最新备用域名订阅链接覆盖导入。"
    ],
    faqQ: "更新订阅提示 `Invalid YAML` 是怎么回事？",
    faqA: "通常是被当地网络劫持返回了一段 HTML 错误网页而不是 YAML 文本；可先通过浏览器打开或代理更新再验证。"
    ,
    relatedLinks: [
      { label: "机场官网打不开如何找回入口", path: "blog/airport-domain-lost-recovery/index.html" },
      { label: "机场订阅链接使用基础教程", path: "guides/subscription-setup/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "wifi-vs-5g-speed-difference",
    title: "同一节点手机 5G 很快但家里 Wi-Fi 很慢的局域网排查",
    h1: "为什么同一个机场节点手机 5G 很快，家里 Wi-Fi 却很慢",
    description: "排查家庭路由器 2.4GHz 信道干扰、光猫未改桥接、DNS 抢跑以及宽带跨运营商差异对代理速度的影响。",
    category: "性能优化",
    quickAnswer: "遇到 5G 飞快而 Wi-Fi 慢，核心原因要么是本地无线环境差（如连在拥挤的 2.4GHz 频段而非 5GHz），要么是家里宽带与手机流量分属不同运营商（例如手机用联通 5G、家里用移动宽带）导致对应入口路由表现不同。",
    s1h: "一、先排查局域网物理层",
    s1p: [
      "确认手机和电脑连接在路由器的 **5GHz Wi-Fi**（或插网线直连千兆口）；老旧 2.4GHz Wi-Fi 在高层住宅楼内受蓝牙、微波炉与邻居路由干扰严重，自身实际吞吐就可能低于 30 Mbps。"
    ],
    s2h: "二、跨运营商入口匹配技巧",
    s2p: [
      "部分机场会在节点名称标注入口运营商（或提供多个中转备选分组）。家里用电信、手机用移动时，各自在客户端选对应延迟最低、吞吐最稳的入口即可。"
    ],
    s3h: "三、路由器开启自带安全拦截的影响",
    s3p: [
      "个别家用路由器的“上网保护”或双层 NAT（光猫自带路由+子路由）也会拖慢高并发代理连接，建议光猫改桥接由主路由拨号。"
    ],
    faqQ: "千兆宽带连上 Wi-Fi 后手机代理最多跑两三百兆正常吗？",
    faqA: "正常，受限于手机 Wi-Fi 天线空间流、加密计算开销及跨境链路损耗，能稳定跑满 200–400 Mbps 已经足以秒开多路 4K 视频。"
    ,
    relatedLinks: [
      { label: "中国移动 CMI 宽带特征分析", path: "blog/china-mobile-cmi-cmin2-guide/index.html" },
      { label: "中国电信 163 与 CN2 科普", path: "blog/china-telecom-cn2-gia-vs-163/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "windows-uwp-loopback-fix",
    title: "Windows 微软商店与 UWP 应用开启代理后无法联网的解决",
    h1: "Windows 微软商店与 UWP 应用代理无法联网解决方案",
    description: "解释 Windows UWP 沙盒（Loopback 回环隔离）机制，并说明通过 UWP 回环解除工具或开启 TUN 模式彻底解决。",
    category: "故障排查",
    quickAnswer: "Windows 出于安全隔离策略，默认禁止 Microsoft Store、Mail、Xbox、OneNote 等 UWP 现代应用连接本地回环地址 `127.0.0.1`（即系统 HTTP 代理）。解决方法有两个：1）直接开启 Clash Verge Rev 的 **TUN 模式**；2）在 Clash 设置点击「UWP 工具」勾选解除回环限制。",
    s1h: "一、最省心的方案：直接开 TUN 模式",
    s1p: [
      "开启 TUN 虚拟网卡后，UWP 应用数据包直接经由虚拟网关网卡离开系统，根本不需要访问 `127.0.0.1` 端口，自然绕开沙盒隔离。"
    ],
    s2h: "二、传统系统代理下的 UWP Loopback 解除",
    s2p: [
      "如果不希望开启 TUN，可在 Clash Verge Rev 设置找到「打开 UWP 工具（EnableLoopback）」，勾选需要走代理的微软应用并点击 Save。"
    ],
    s3h: "三、排查 Microsoft Store 下载缓存在中国直连",
    s3p: [
      "部分微软应用商店安装包直连本地 CDN 反而比走海外代理更快，只有无法加载商店首页或登录账号时再开启代理。"
    ],
    faqQ: "解除 UWP 回环限制会有安全风险吗？",
    faqA: "只是允许你勾选的受信任系统/商店应用访问本机代理服务端口，是 Windows 官方提供给开发与代理工具的标准调试机制（`CheckNetIsolation`）。"
    ,
    relatedLinks: [
      { label: "Windows Clash 开启 TUN 模式教程", path: "guides/windows-clash-tun-mode/index.html" },
      { label: "系统代理 vs TUN 模式对比", path: "blog/system-proxy-vs-tun-mode/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "android-background-kill-fix",
    title: "安卓手机锁屏几分钟后科学上网自动断开的后台保活设置",
    h1: "Android 手机锁屏后代理自动断连的后台保活设置指南",
    description: "解决小米 HyperOS、华为鸿蒙、OPPO ColorOS 与 vivo OriginOS 后台省电强杀 Clash Meta / v2rayNG 的常见设置方法。",
    category: "故障排查",
    quickAnswer: "国产安卓 ROM 省电策略极激进，一旦息屏 3–5 分钟便会冻结未加白名单的 VPN 后台进程。请务必同时完成三步：1）多任务卡片下拉**锁定**客户端；2）应用耗电管理设为**无限制**；3）开启系统**允许自启动**。",
    s1h: "一、必做的三项系统授权",
    s1p: [
      "长按桌面的 Clash Meta 或 v2rayNG 图标 → 应用信息 → 省电策略设为「无限制」；权限管理开启「自启动」；打开最近任务视图将其卡片锁定（出现小锁图标）。"
    ],
    s2h: "二、检查“始终开启的 VPN”功能",
    s2p: [
      "在原生或类原生 Android 系统「设置 → 网络和互联网 → VPN」中点击对应客户端右侧齿轮，可按需开启「始终开启的 VPN」（注意：开启前确认节点本身稳定，否则节点挂了会导致无网）。"
    ],
    s3h: "三、省电与发热平衡",
    s3p: [
      "如果只是偶尔查资料，不必长期挂在后台，用完顺手关闭不仅省电也能延长续航。"
    ],
    faqQ: "小米手机设置完无限制还是偶尔被杀怎么办？",
    faqA: "检查小米手机「安全中心 → 电池 → 锁屏后清理内存」是否设为 10 分钟清理，将其改为「从不」即可。"
    ,
    relatedLinks: [
      { label: "Android Clash Meta 基础教程", path: "guides/android/index.html" },
      { label: "Android v2rayNG 进阶配置教程", path: "guides/android-v2rayng-setup/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "ios-battery-drain-proxy",
    title: "iPhone 开启小火箭或 Stash 后耗电加快的优化技巧",
    h1: "iPhone 使用 Shadowrocket / Stash 省电优化技巧",
    description: "分析 iOS 挂代理后台掉电加快的原因（规则体积过大、日志全开、节点频繁重连），给出 4 条立竿见影的省电设置。",
    category: "性能优化",
    quickAnswer: "iOS VPN 扩展（Network Extension）有严格的内存限额（约 50MB）与保活开销：关闭不必要的**网络日志记录与抓包统计**、精简过万行的冗余广告屏蔽规则、避免使用频繁断线重连的不稳定节点，能显著降低手机发热与耗电。",
    s1h: "一、关闭日志捕获与流量抓包",
    s1p: [
      "平时不用排查问题时，务必确认 Shadowrocket/Stash 的 HTTPS 解密（MITM）和详细请求日志处于关闭状态，持续记录数万条请求极其消耗电池与内存。"
    ],
    s2h: "二、减少无效并发连接与测速",
    s2p: [
      "不要将「按需连接」或 `url-test` 自动测速间隔设得过短（例如几十秒测一次）；建议测速间隔保持在 600 秒以上或采用手动固定优质节点。"
    ],
    s3h: "三、协议与信号影响",
    s3p: [
      "在手机蜂窝信号弱的地铁/电梯下挂代理重传数据最耗电；此外基于 Shadowsocks 或轻量 VLESS 的节点往往比高并发强重传模式略省电。"
    ],
    faqQ: "为什么 iPhone 电池统计里显示小火箭后台耗电占 20%？",
    faqA: "实际上通过系统 VPN 隧道发出的所有 App 流量（包括你看 YouTube、刷 X 的网络 I/O）在 iOS 统计口径里常会归并计入 VPN 扩展名下，并非客户端本身空转消耗。"
    ,
    relatedLinks: [
      { label: "iOS Shadowrocket 与 Stash 教程", path: "guides/ios/index.html" },
      { label: "iOS Stash 规则覆写教程", path: "guides/ios-stash-rule-setup/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "mtu-packet-fragmentation-fix",
    title: "网页图片加载不全或大文件断流？MTU 与分片排查指南",
    h1: "连上代理后网页只加载文字不显示图片？MTU 与连接排查",
    description: "分析 PPPoE 拨号、多层嵌套 VPN 或软路由环境下，数据包 MTU 过大导致 TLS 大包分片丢弃的现象与调整方法。",
    category: "故障排查",
    quickAnswer: "如果开启代理后能打开轻量纯文字页面，但稍微大一点的图片、CSS 样式表或文件下载卡死在 0%，且在开启 TUN 或嵌套公司 VPN 时高发，往往是**虚拟网卡 MTU 值过大导致数据包被中间路由静默丢弃**；在客户端 TUN 配置把 `mtu` 适当调低（如 `1400` 或 `1280`）常可解决。",
    s1h: "一、什么是 MTU 分片黑洞",
    s1p: [
      "标准以太网 MTU 是 1500 字节，经过家庭 PPPoE 宽带（减 8）和代理加密封装头之后，实际能安全通过的净载荷变小；若发送端强行禁止分片且链路未正确协商 MSS，大包就会在半路被丢掉。"
    ],
    s2h: "二、排查与修改建议",
    s2p: [
      "1）如果只在公司内网双 VPN 下遇到，优先关闭其中一方虚拟网卡改走纯系统 HTTP 代理；2）在 Clash/Mihomo `tun` 字段下尝试配置 `mtu: 1400` 或 `mtu: 1280` 测试。"
    ],
    s3h: "三、排除浏览器扩展干扰",
    s3p: [
      "有时并非 MTU，而是浏览器广告插件或 QUIC 冲突屏蔽了静态资源 CDN 域名，用无痕模式对照即可快速分辨。"
    ],
    faqQ: "一般家庭电脑没开软路由和双 VPN，需要自己手动改 MTU 吗？",
    faqA: "绝大多数普通用户不需要修改，客户端默认值已经适配主流宽带，只有遇到上述特定“小包通、大包卡死”症状时才需调整。"
    ,
    relatedLinks: [
      { label: "公司内网 VPN 与个人代理冲突解决", path: "blog/dual-vpn-company-intranet/index.html" },
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "webrtc-ip-leak-prevention",
    title: "什么是浏览器 WebRTC IP 泄露？如何在 Chrome/Firefox 禁用",
    h1: "浏览器 WebRTC IP 泄露原理解析与防范设置",
    description: "解释即便开了网页代理，浏览器 WebRTC P2P 接口仍可能暴露本地局域网或真实公网 IP 的原因及应对方法。",
    category: "安全隐私",
    quickAnswer: "WebRTC 允许浏览器直接建立点对点音视频通信，如果只使用了「系统 HTTP 代理」而非全局 TUN 模式，部分海外检测页面仍可通过 WebRTC UDP 探测获取你的本地内网或真实宽带出口 IP。开启客户端 **TUN 模式**或在 Firefox `about:config` 关闭 `media.peerconnection.enabled` 即可防护。",
    s1h: "一、为什么系统代理拦不住 WebRTC",
    s1p: [
      "浏览器系统 HTTP 代理主要接管常规 HTTP/HTTPS 网页请求，而 WebRTC 使用的是 STUN/TURN UDP 直连探测机制。"
    ],
    s2h: "二、三大主流防护手段",
    s2p: [
      "1）在电脑开启 Clash TUN 模式（在网络层接管 UDP）；2）Firefox 用户可在 `about:config` 将 `media.peerconnection.enabled` 设为 `false`；3）Chrome/Edge 用户可安装开源轻量扩展（如 WebRTC Control）或开启代理防泄漏选项。"
    ],
    s3h: "三、注意对在线会议软件的副作用",
    s3p: [
      "完全禁用浏览器 WebRTC 会导致网页版 Zoom/Google Meet/腾讯会议无法通话，需要开会时改用客户端或临时放行即可。"
    ],
    faqQ: "普通看 YouTube 或用 ChatGPT 需要禁用 WebRTC 吗？",
    faqA: "一般日常使用影响不大，但对伪装度与地区防关联要求极高的隐私或跨境场景建议做好隔离。"
    ,
    relatedLinks: [
      { label: "代理环境下 DNS 泄露检测与修复", path: "guides/dns-leak-check-fix/index.html" },
      { label: "系统代理 vs TUN 模式对比", path: "blog/system-proxy-vs-tun-mode/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "chrome-secure-dns-conflict",
    title: "浏览器自带「安全 DNS（DoH）」与 Clash 分流冲突排查",
    h1: "Chrome / Edge 内置「使用安全 DNS」与代理分流冲突解析",
    description: "说明为什么浏览器开启自带加密 DNS 后会导致国内站点变慢、海外解析绕远以及部分流媒体解锁失效。",
    category: "故障排查",
    quickAnswer: "Chrome 与 Edge 默认可能开启「使用安全 DNS（DoH）」，导致浏览器跳过系统与 Clash/Shadowrocket 自己直接去查海外或国内公共 DNS。在 Rule 分流模式下，建议在浏览器设置中**关闭「使用安全 DNS」**，把 DNS 解析权交回给代理客户端统一智能分流。",
    s1h: "一、冲突是如何发生的",
    s1p: [
      "Clash 的 Fake-IP 模式和精确国内域名 CDN 优化依赖代理核心拦截 DNS 请求；如果浏览器自己走了外部 DoH，它拿到的 IP 既可能绕远，也会在传给代理服务器时丧失域名上下文信息。"
    ],
    s2h: "二、关闭路径",
    s2p: [
      "打开 Chrome 或 Edge「设置 → 隐私和安全 → 安全」，向下滚动找到「使用安全 DNS（Use secure DNS）」，将其开关拨至关闭。"
    ],
    s3h: "三、关闭浏览器安全 DNS 安全吗",
    s3p: [
      "完全安全，因为海外域名的 DNS 请求最终由你的代理客户端通过加密代理隧道在远程或内置加密 DoH 完成解析，不会裸奔。"
    ],
    faqQ: "不开代理直接裸连国内宽带时，浏览器自带安全 DNS 有用吗？",
    faqA: "仅在未运行任何代理客户端的纯直连场景有一定防劫持作用；一旦日常使用 Clash/Shadowrocket，统一关闭浏览器自带 DoH 兼容性最好。"
    ,
    relatedLinks: [
      { label: "代理环境下 DNS 泄露检测与修复", path: "guides/dns-leak-check-fix/index.html" },
      { label: "Fake-IP 与 Redir-Host 模式对比", path: "blog/fake-ip-vs-redir-host/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "dual-vpn-company-intranet",
    title: "公司内网办公 VPN 与个人代理客户端同时使用的路由冲突解决",
    h1: "公司内网 VPN 与个人机场代理共存的路由冲突解决方案",
    description: "解决程序员和远程办公族在同时打开 EasyConnect / Cisco AnyConnect / WireGuard 与 Clash 时互相顶掉断网的问题。",
    category: "故障排查",
    quickAnswer: "两个同时试图接管全局路由表（TUN 虚拟网卡）的软件必然打架。最稳妥的共存办法是：**关闭个人机场客户端的 TUN 模式，只保留「系统代理」**，让公司 VPN 走虚拟网卡接管内网 IP 段，同时在 Clash 规则中把公司内网域名设为 `DIRECT` 直连。",
    s1h: "一、为什么两个 TUN 不能同时开",
    s1p: [
      "公司 VPN 客户端（如 AnyConnect、FortiClient、EasyConnect）与 Clash TUN 模式都会修改操作系统的 `0.0.0.0/0` 默认路由跃点数，后启动的一方会劫持另一方的出口导致内网彻底失联或外网彻底断开。"
    ],
    s2h: "二、零冲突标准操作流程",
    s2p: [
      "1）完全关闭个人代理客户端的 TUN 模式；2）先连接公司办公 VPN；3）打开个人代理客户端且仅开启「系统代理（HTTP/SOCKS）」，并在代理规则前置加入公司内网域名/IP 段走 `DIRECT`。"
    ],
    s3h: "三、更彻底的物理/软件隔离技巧",
    s3p: [
      "如果公司 VPN 严格禁止任何本地代理共存，可将公司内网工作环境放进独立浏览器配置或虚拟机/容器内隔离。"
    ],
    faqQ: "只在系统代理下用浏览器，怎么让内网 OA 系统不被代理？",
    faqA: "在 Clash Verge Rev 的设置「绕过列表（Bypass）」中添加公司内网域名后缀及 `10.0.0.0/8;172.16.0.0/12;192.168.0.0/16`。"
    ,
    relatedLinks: [
      { label: "系统代理 vs TUN 模式对比", path: "blog/system-proxy-vs-tun-mode/index.html" },
      { label: "MTU 与大包分片排查指南", path: "blog/mtu-packet-fragmentation-fix/index.html" }
    ]
  }),

  // === Cluster 8: Privacy, Security & Trends (10 articles) ===
  buildGuideArticle({
    slug: "airport-privacy-zero-logs-truth",
    title: "机场服务真的「零日志」吗？理解加密代理的隐私边界",
    h1: "机场服务「零日志」宣传的真相与客观隐私边界",
    description: "理性科普代理服务器在技术上能看到什么、看不到什么，帮读者建立正确的上网安全与 HTTPS 端到端加密认知。",
    category: "安全隐私",
    quickAnswer: "任何商业代理运营方都必须维护账号流量计费和设备并发审计，绝对物理零连接日志在技术上极少成立；但好消息是，**只要目标网站使用 HTTPS 加密，机场服务器只能看到你连接了哪个域名（SNI），无法解密你在网页内输入的密码、聊天正文与信用卡信息**。",
    s1h: "一、技术上代理端能看见什么，看不见什么",
    s1p: [
      "代理中转服务器能记录：你的账号、入口接入 IP、连接的请求时间与目的域名（及总流量字节数）。它无法窥探：HTTPS 传输层加密内部的 URL 具体路径、表单提交密码、账号登录态及正文内容。"
    ],
    s2h: "二、为什么依然要远离来历不明的免费软件",
    s2p: [
      "如果使用的是被篡改植入后门的闭源客户端软件，恶意程序是在你**本地设备加密之前**直接读取屏幕、剪贴板或注入伪造根证书进行中间人解密，危险度远大于节点本身。"
    ],
    s3h: "三、正确的安全习惯",
    s3p: [
      "坚持使用 GitHub 开源审计透明的客户端（Clash Verge Rev、v2rayNG、sing-box），浏览器始终确认地址栏有 HTTPS 小锁标志，不轻易安装陌生软件要求的系统根证书。"
    ],
    faqQ: "机场后台能看到我在 ChatGPT 里问了什么具体问题吗？",
    faqA: "不能。你与 OpenAI 服务器之间存在独立的 HTTPS/TLS 端到端加密，只要未在电脑安装恶意根证书，对话正文对机场是完全加密不可见的。"
    ,
    relatedLinks: [
      { label: "免费 VPN 与公益节点的隐私风险", path: "blog/free-vpn-security-risks/index.html" },
      { label: "如何通过 GitHub 校验开源客户端真伪", path: "blog/open-source-clients-verification/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "subscription-token-leak-prevention",
    title: "订阅链接泄露后别人能偷跑流量吗？如何安全管理订阅",
    h1: "机场订阅链接泄露的后果与安全防护指南",
    description: "说明订阅 URL 内置鉴权 Token 的工作机制，教你在怀疑泄露、换手机或二手出设备前正确重置与清理订阅。",
    category: "安全隐私",
    quickAnswer: "是的，**任何人拿到你的订阅 URL，就能直接把它导入自己的客户端并消耗你的全部剩余流量**（甚至用完你的并发设备数挤掉你）。务必妥善保管订阅链接，绝不在任何陌生网页或聊天群截图展示；一旦疑泄露，立刻在机场后台重置订阅。",
    s1h: "一、为什么截图分享配置时容易无意泄密",
    s1p: [
      "不少新手在论坛求助排查报错时，会把带有完整 `?token=xxxx` 参数的订阅链接或配置文件直接截图发出去，结果几分钟内流量就被脚本扫走清空。"
    ],
    s2h: "二、正确重置订阅的 3 个步骤",
    s2p: [
      "1）登录机场官网用户面板；2）找到「重置订阅信息 / Reset URL」按钮确认重置；3）复制新生成的订阅链接，同步更新自己名下的所有常用设备。"
    ],
    s3h: "三、出售旧电脑或二手手机前务必清理",
    s3p: [
      "转手旧设备前不仅要卸载代理 App，最好重装系统或手动彻底删除本地 Clash Profiles 目录里的残留 YAML 文件。"
    ],
    faqQ: "重置订阅链接会影响我套餐剩余的到期时间和流量吗？",
    faqA: "不会，重置只让旧的认证 Token 作废并换发一串新 URL，已购买的天数与剩余流量均原封不动保留。"
    ,
    relatedLinks: [
      { label: "第三方在线订阅转换器风险", path: "blog/subconverter-security-risks/index.html" },
      { label: "机场订阅链接基础使用教程", path: "guides/subscription-setup/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "phishing-clone-airport-sites",
    title: "如何识别高仿山寨钓鱼机场网站与假冒安装包",
    h1: "如何识别高仿钓鱼机场网站与假冒客户端下载站",
    description: "总结搜索引擎广告区常见的山寨机场套路与李鬼客户端下载陷阱，给出防骗核对清单。",
    category: "安全隐私",
    quickAnswer: "近年常见两大钓鱼骗局：1）搜索引擎竞价前排出现与知名机场同名的假冒网址，诱导充值后直接卷款消失；2）搜索引擎搜索 `Clash 下载` 出现高仿中文官网，提供捆绑远控木马的假客户端。防骗铁律是**收藏真实入口书签、软件仅从 GitHub Releases 原仓下载**。",
    s1h: "一、钓鱼机场站的常见破绽",
    s1p: [
      "页面粗制滥造且充斥“全场 1 元包年”等反常识诱饵；或客服引导去不明第三方聊天工具私下转账微信红包而不是官网系统自动化充值面板。"
    ],
    s2h: "二、假冒客户端下载站识别",
    s2p: [
      "正规开源项目（Clash Verge Rev、v2rayN、v2rayNG、sing-box、NekoBox）均以 GitHub Releases 作为唯一官方发布源，通常不会在国内外搜索引擎花重金购买中文竞价排名广告。"
    ],
    s3h: "三、使用本站核对入口的建议",
    s3p: [
      "本站各品牌卡片与档案均直接对接提供给你的对应直达链接，访问后建议同时将其官方永久发布页存入个人书签。"
    ],
    faqQ: "不小心点进了疑似山寨网站并且注册了同一套密码怎么办？",
    faqA: "如果该密码还在其他正规邮箱或金融网站使用，请立刻全部修改，并开启关键账号的二次验证（2FA）。"
    ,
    relatedLinks: [
      { label: "如何通过 GitHub 校验开源客户端", path: "blog/open-source-clients-verification/index.html" },
      { label: "机场官网打不开如何找回入口", path: "blog/airport-domain-lost-recovery/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "payment-safety-alipay-usdt",
    title: "购买机场套餐时的常见支付方式与隐私安全注意事项",
    h1: "机场购买支付方式与账单隐私安全建议",
    description: "客观分析支付宝、微信、第三方聚合码及 USDT 等常见购买方式的便利性与安全性，以及遇到支付掉单怎么处理。",
    category: "安全隐私",
    quickAnswer: "大多数中文机场提供第三方聚合支付通道（支持支付宝/微信扫码）以及部分加密货币（USDT）选项。购买时注意：**切勿相信要求直接向个人收款码私下转账的客服**；小额月付优先走官网自动结算页，支付后保留订单截图以防偶发掉单。",
    s1h: "一、为什么官网自动化充值界面偶尔跳转陌生商户名",
    s1p: [
      "第三方支付网关经常会轮换合规收单商户名称，只要是从正版官网后台点击「立即支付」弹出的聚合收银台，扫码支付后系统会自动在 1–3 分钟内自动开通套餐。"
    ],
    s2h: "二、遇到支付已扣款但套餐未到账（掉单）怎么办",
    s2p: [
      "不要反复重复付款！先等待 3–5 分钟刷新页面，并保留支付账单里的「商户订单号/交易单号」截屏，在官网后台提交工单联系客服手动补单。"
    ],
    s3h: "三、小额分批充值的安全底线",
    s3p: [
      "尽量在官网按月直接购买对应套餐，避免一次性在账户余额里充值大额备用金。"
    ],
    faqQ: "用信用卡直接填卡号给不知名小机场安全吗？",
    faqA: "不建议向小型未知名站点直接输入信用卡 CVV 信息，使用一次性扫码支付网关或合规虚拟卡/加密货币在信息隔离上更安全。"
    ,
    relatedLinks: [
      { label: "为什么新手买机场不建议直接年付", path: "blog/annual-vs-monthly-risk-analysis/index.html" },
      { label: "免责声明与服务边界", path: "disclaimer/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "open-source-clients-verification",
    title: "如何通过 GitHub Releases 校验代理客户端真伪与 SHA256",
    h1: "如何从 GitHub Releases 安全下载并校验代理客户端",
    description: "手把手演示辨认 GitHub 正版开源仓库、检查发布者身份及在 Windows/macOS 用一行命令核对 SHA256 哈希值。",
    category: "安全隐私",
    quickAnswer: "下载代理软件务必认准官方 GitHub 仓库（如 `clash-verge-rev/clash-verge-rev`、`2dust/v2rayN`、`2dust/v2rayNG`、`SagerNet/sing-box`）。在 Windows PowerShell 运行 `Get-FileHash <安装包> -Algorithm SHA256`（Mac 运行 `shasum -a 256 <安装包>`）并与官网 Release 页面提供的哈希比对一致，即可确保文件未被中途篡改。",
    s1h: "一、辨别真假 GitHub 仓库的三个细节",
    s1p: [
      "查看仓库 Star 数量（主流核心项目通常数千至数万 Star）、历史提交 Commit 连续性以及 Release 发布者签名，警惕刚刚注册、只有一个上传二进制文件的同名高仿山寨账号。"
    ],
    s2h: "二、为什么不要用中文网盘转发的“绿色优化版”",
    s2p: [
      "他人二次打包的“整合免配置版”不仅常常内置过时或被修改的订阅跳转脚本，还有被顺手植入木马的可能。"
    ],
    s3h: "三、常用开源项目对照核验表",
    s3p: [
      "桌面端 Clash Verge Rev、Windows v2rayN、Android v2rayNG、Android Clash Meta、跨平台 sing-box 均能在 GitHub 官方仓库直接获取。"
    ],
    faqQ: "Windows 下载完 `.exe` 弹出 Microsoft Defender SmartScreen 蓝屏拦截提示是中毒吗？",
    faqA: "开源免费桌面软件通常未购买昂贵的商业 EV 代码签名证书，新版本发布初期会被 Windows 提示「未知发布者」。只要你确认是从官方 GitHub Release 下载且 SHA256 一致，点「更多信息 → 仍要运行」即可。"
    ,
    relatedLinks: [
      { label: "Mihomo 内核生态现状", path: "blog/mihomo-clash-meta-core-guide/index.html" },
      { label: "Windows 客户端配置教程", path: "guides/windows/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "router-proxy-vs-device-client",
    title: "家里装软路由全局科学上网，还是在电脑手机单独装客户端好",
    h1: "软路由全屋代理 vs 终端独立客户端：怎么选更适合你",
    description: "客观比较 OpenWrt 软路由（PassWall/OpenClash）与单设备安装 Clash/Shadowrocket 在成本、维护难度与外出使用上的区别。",
    category: "架构选型",
    quickAnswer: "如果家里有 Apple TV、游戏主机（PS5/Switch）或智能电视需要翻墙，或者不想给每位家人手机逐个装客户端，部署一台 **OpenWrt 软路由/旁路由**最爽；但如果主要是个人电脑和手机通勤使用，直接在终端安装开源客户端配置更灵活、零硬件额外成本、出门 5G 照样能用。",
    s1h: "一、软路由方案的优缺点",
    s1p: [
      "优点：家里所有连上 Wi-Fi 的设备（包括无法装 App 的电视盒子与主机）免配置直接上网，节省机场设备并发名额。缺点：需要购买几十到数百元硬件、有一定网络折腾门槛，且全家断电重启或规则出错容易影响正常国内用网。"
    ],
    s2h: "二、纯终端客户端方案的优缺点",
    s2p: [
      "优点：零额外硬件成本、不干扰家里其他人的国内电视盒子与刷抖音速度、外出在咖啡厅和公司照样无缝使用。缺点：需要每台设备单独导入一次订阅并受限于套餐并发名额（如 4–8 台）。"
    ],
    s3h: "三、兼顾折中做法",
    s3p: [
      "多数技术家庭采用「旁路由模式」：主路由维持原厂极致稳健给全屋提供基础网络，只在电视盒子或需要科学上网的特定设备手动指向旁路由网关 IP。"
    ],
    faqQ: "软路由需要买很贵的 x86 工控机吗？",
    faqA: "日常 300–500Mbps 代理转发，百元级的 ARM 路由器或二手小盒子刷 OpenWrt 往往就能胜任，无需盲目追求昂贵高端工控机。"
    ,
    relatedLinks: [
      { label: "OpenWrt PassWall 插件配置教程", path: "guides/openwrt-passwall-setup/index.html" },
      { label: "OpenWrt OpenClash 运行模式教程", path: "guides/openwrt-openclash-setup/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "travel-hotel-public-wifi-safety",
    title: "出差住酒店与机场公共 Wi-Fi 下使用加密代理的注意事项",
    h1: "酒店与公共 Wi-Fi 环境下使用加密代理的注意事项",
    description: "讲解公共热点 Captive Portal 登录认证与代理冲突排查，以及在外网不信任 Wi-Fi 下的加密防护作用。",
    category: "实用技巧",
    quickAnswer: "住酒店或连高铁/机场公共 Wi-Fi 时，**必须先关闭手机或电脑的代理软件**，让浏览器顺利弹出手机验证码认证登录页（Captive Portal）；连上外网后，再打开机场客户端的加密连接，这样还能顺便保护你在公共热点的明文元数据不被局域网嗅探。",
    s1h: "一、为什么连着代理打不开酒店 Wi-Fi 登录验证页面",
    s1p: [
      "公共热点的强制认证页通常劫持 `http://captive.apple.com` 等内网 HTTP 跳转，开着代理客户端（尤其是 TUN 模式）会导致设备无法访问网关内网认证 IP。"
    ],
    s2h: "二、酒店网络屏蔽某些端口怎么办",
    s2p: [
      "部分商务酒店与会展中心 Wi-Fi 会封禁非常规 UDP 端口只放行 80 和 443。此时在机场切换至基于标准 443 端口的 Trojan 或 VLESS TLS 节点通常能立刻连上。"
    ],
    s3h: "三、防备多端同时占用设备限额",
    s3p: [
      "出差携带笔记本+手机+平板时，若购买的是 3–4 台设备基础版，记得检查家中未带走的电脑是否还在后台挂着占用名额。"
    ],
    faqQ: "出差连酒店 Wi-Fi 开代理安全吗？",
    faqA: "比裸连公共 Wi-Fi 更安全，因为从你设备到机场入口之间的流量全程处于加密隧道封装之下，可防止同一 Wi-Fi 下的局域网抓包。"
    ,
    relatedLinks: [
      { label: "Trojan TLS 443 伪装原理", path: "blog/trojan-protocol-tls-principle/index.html" },
      { label: "多设备共用机场注意事项", path: "blog/multi-device-sharing-guide/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "multi-line-load-balance-urltest",
    title: "Clash 的 `url-test` 自动测速与 `fallback` 故障转移策略怎么配",
    h1: "Clash 策略组解析：手动选点 vs `url-test` vs `fallback`",
    description: "讲清机场订阅里常见的「自动选择（url-test）」「故障转移（fallback）」和「负载均衡（load-balance）」分别适合什么场景。",
    category: "规则进阶",
    quickAnswer: "**使用 ChatGPT、Claude 或银行登录时，千万别用 `url-test` 和 `load-balance`**（IP 频繁切换易触发风控），务必用手动固定单一节点；而日常刷网页与看视频可以使用 `url-test` 或 `fallback` 来自动避开临时卡顿失效节点。",
    s1h: "一、三种自动策略组机制对比",
    s1p: [
      "1）`url-test`：每隔几分钟向测试地址发请求，自动切到延迟最低的那条线；2）`fallback`：按订阅排列顺序死盯第一条线，只有第一条完全连不通时才顺延切到第二条；3）`load-balance`：不同请求散列到多个节点并发，最易引发登录态异常。"
    ],
    s2h: "二、最稳健的组合方式",
    s2p: [
      "主代理分组设为 `fallback` 或手动固定一条当地最稳的香港/新加坡节点；AI 与流媒体策略组各自手动锁定唯一合规美国/日本节点。"
    ],
    s3h: "三、警惕过短的测速间隔",
    s3p: [
      "把自动测速 `interval` 设在 300–600 秒较为合理，过频测速既浪费手机电量又可能导致视频中途重新缓冲。"
    ],
    faqQ: "我为什么总是找不到自己手动选的节点生效，一会又跳回别的地区了？",
    faqA: "检查你是不是把主分组停在了「♻️ 自动选择（url-test）」上而只是顺手点开了下级地区节点；手动固定节点需切换选中对应节点本身。"
    ,
    relatedLinks: [
      { label: "Claude 节点防封控指南", path: "blog/claude-account-ban-prevention/index.html" },
      { label: "Clash 自定义规则覆写教程", path: "guides/clash-custom-rules-override/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "traffic-saving-rules-adblock",
    title: "如何配置广告与追踪域名拦截规则以节省机场月度流量",
    h1: "配置分流与广告拦截规则：如何省下 30% 以上机场流量",
    description: "分享 5 个实打实的省流量操作：Rule 分流、禁用全局下后台云同步、关闭浏览器自动预加载与适度拦截视频广告域名。",
    category: "性能优化",
    quickAnswer: "想节省月度流量不需要靠强行装几十万条笨重的第三方拦截库：只要保证**始终使用 Rule 规则模式**（国内视频与网盘直连）、关闭 OneDrive/iCloud/Steam 等大文件客户端在代理下的自动下载，就能轻松省下 30%–50% 的无效流量损耗。",
    s1h: "一、五大隐形“偷跑流量”大户",
    s1p: [
      "1）误开 Global 全局模式刷国内 B 站/抖音；2）Steam/Epic 在开启 TUN 模式下自动更新几十 GB 游戏补丁；3）Docker 拉取大型镜像；4）YouTube 挂在后台自动连续播放 4K 推荐；5）云盘在代理隧道内后台同步。"
    ],
    s2h: "二、客户端内置轻量广告拦截（REJECT）",
    s2p: [
      "主流机场订阅本身已包含一份轻量级广告与隐私追踪域名拦截分组，保持开启即可过滤掉海外网页大量自动加载的视频贴片广告。"
    ],
    s3h: "三、流量偏紧时的选型调整",
    s3p: [
      "如每月流量频繁不够，在 14 家档案中可优先查看微风网络进阶版（¥18/500GB）或飞猫云畅享月付（¥16/350GB）。"
    ],
    faqQ: "开着微信和 QQ 时如果误开了 TUN 模式，会扣很多机场流量吗？",
    faqA: "在 Rule 模式下国内软件走 DIRECT 直连不扣机场流量；只有误开 Global（全局）模式时才会全部绕道海外扣流量。"
    ,
    relatedLinks: [
      { label: "300GB–500GB 大流量套餐对比", path: "blog/high-traffic-300gb-plans-compare/index.html" },
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  }),
  buildGuideArticle({
    slug: "2026-proxy-industry-trends",
    title: "2026 年中文机场线路与协议演进趋势观察（客观总结）",
    h1: "2026 年中文机场线路架构与客户端协议演进观察",
    description: "客观盘点当前中文跨境代理生态在协议（VLESS/Hysteria2/SS-2022）、内核（Mihomo/sing-box）以及专线普及度上的实际变化。",
    category: "行业观察",
    quickAnswer: "截至 2026 年，中文机场生态呈现出三个明显事实：1）客户端内核已全面完成向 **Mihomo（Clash.Meta）与 sing-box** 的迁移；2）**VLESS、Trojan 与 IEPL/IPLC 专线**成为主流卖点，入门月付专线门槛已下探至 ¥8–¥25 区间；3）AI 工具（ChatGPT/Claude）与流媒体双 ISP 原生解锁成为与速度并重的核心选型指标。",
    s1h: "一、客户端与协议生态的标准化",
    s1p: [
      "早期复杂的 VMess + 混淆与停更的旧 Clash 客户端逐渐退出主流；VLESS、Trojan 与轻量 Shadowsocks 配合标准化订阅链接，让 Windows、macOS、iOS、Android 甚至 Apple TV（tvOS 17+）的配置门槛大幅降低。"
    ],
    s2h: "二、价格分层更加清晰",
    s2p: [
      "低预算人群有 ¥4.9–¥16 的经济月付及不限时流量包可选；对办公和延迟高度敏感的群体则集中在 ¥19–¥48 区间的纯 IPLC/IEPL 专线档位。"
    ],
    s3h: "三、保持理性选购原则不变",
    s3p: [
      "无论技术如何演进，坚持「不迷信虚假满分测速、首次只月付试错、主力之外备按量气囊」依然是最可靠的长期策略。"
    ],
    faqQ: "未来是否会有完全无需任何客户端的浏览器原生方案？",
    faqA: "操作系统网络底层与协议防探测决定了独立客户端（系统代理或 TUN 网卡）仍将在未来相当长时间内保持主力地位。"
    ,
    relatedLinks: [
      { label: "2026 综合资料排行榜", path: "ranking/overall/index.html" },
      { label: "机场横向参数比较工具", path: "compare/index.html" }
    ]
  })
];
