import type { ArticleItem } from "./types.ts";
import { airports } from "./airports.ts";

function bySlug(slug: string) {
  return airports.find((a) => a.slug === slug)!;
}

function pairCompareArticle(opts: {
  slug: string;
  aSlug: string;
  bSlug: string;
  title: string;
  h1: string;
  description: string;
  quickAnswer: string;
  diffBody: string;
  choiceBody: string;
  faqQ: string;
  faqA: string;
}): ArticleItem {
  const a = bySlug(opts.aSlug);
  const b = bySlug(opts.bSlug);
  const pa = a.plans[0];
  const pb = b.plans[0];
  const perA = (pa.price / (pa.trafficGb / (pa.multiplier || 1))).toFixed(3);
  const perB = (pb.price / (pb.trafficGb / (pb.multiplier || 1))).toFixed(3);

  return {
    slug: opts.slug,
    title: opts.title,
    h1: opts.h1,
    description: opts.description,
    category: "品牌对比",
    publishedAt: "2026-11-30",
    updatedAt: "2026-12-02",
    readTime: "4 分钟",
    quickAnswer: opts.quickAnswer,
    toc: [
      { id: "specs", label: "一、基础公开参数对比" },
      { id: "diff", label: "二、线路架构与协议差异" },
      { id: "choice", label: "三、如何根据自身场景二选一" }
    ],
    sections: [
      {
        id: "specs",
        heading: "一、基础公开参数对比",
        paragraphs: [
          `根据本站统一档案库核对数据，${a.name} 起步方案「${pa.name}」为 ¥${pa.price}/${pa.billingCycleLabel}（${pa.trafficLabel}，折合约 ¥${perA}/GB，设备限制 ${a.deviceLimit}），线路定位为${a.lineType}。`,
          `相比之下，${b.name} 起步方案「${pb.name}」为 ¥${pb.price}/${pb.billingCycleLabel}（${pb.trafficLabel}，折合约 ¥${perB}/GB，设备限制 ${b.deviceLimit}），线路定位为${b.lineType}。`
        ],
        bullets: [
          `${a.name} 主要协议：${a.protocols.join(" / ")}${a.couponCode ? `（参考优惠码：${a.couponCode}）` : ""}`,
          `${b.name} 主要协议：${b.protocols.join(" / ")}${b.couponCode ? `（参考优惠码：${b.couponCode}）` : ""}`,
          "实测说明：两者本地晚高峰实测延迟与带宽均尚未在本站实测，建议均从最短周期入手"
        ]
      },
      {
        id: "diff",
        heading: "二、线路架构与协议差异",
        paragraphs: [opts.diffBody]
      },
      {
        id: "choice",
        heading: "三、如何根据自身场景二选一",
        paragraphs: [opts.choiceBody]
      }
    ],
    faqs: [{ q: opts.faqQ, a: opts.faqA }],
    sources: ["vpncloud.blog 统一机场资料库（2026-12-02 核对）"],
    relatedLinks: [
      { label: `${a.name} 独立资料评测`, path: `review/${a.slug}/index.html` },
      { label: `${b.name} 独立资料评测`, path: `review/${b.slug}/index.html` },
      { label: "打开多机场横向比较工具", path: "compare/index.html" }
    ]
  };
}

function makeSimpleArticle(opts: {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  readTime?: string;
  quickAnswer: string;
  s1h: string;
  s1p: string[];
  s1b?: string[];
  s2h: string;
  s2p: string[];
  s3h: string;
  s3p: string[];
  faqs: { q: string; a: string }[];
  relatedLinks: { label: string; path: string }[];
  sources?: string[];
}): ArticleItem {
  return {
    slug: opts.slug,
    title: opts.title,
    h1: opts.h1,
    description: opts.description,
    category: opts.category,
    publishedAt: "2026-11-29",
    updatedAt: "2026-12-02",
    readTime: opts.readTime || "5 分钟",
    quickAnswer: opts.quickAnswer,
    toc: [
      { id: "sec-1", label: opts.s1h },
      { id: "sec-2", label: opts.s2h },
      { id: "sec-3", label: opts.s3h }
    ],
    sections: [
      { id: "sec-1", heading: opts.s1h, paragraphs: opts.s1p, bullets: opts.s1b },
      { id: "sec-2", heading: opts.s2h, paragraphs: opts.s2p },
      { id: "sec-3", heading: opts.s3h, paragraphs: opts.s3p }
    ],
    faqs: opts.faqs,
    sources: opts.sources || ["vpncloud.blog 编辑部公开资料整理（2026-12）"],
    relatedLinks: opts.relatedLinks
  };
}

export const articlesPart1: ArticleItem[] = [
  // === Cluster 1 (10 new articles) ===
  makeSimpleArticle({
    slug: "avoid-fake-speedtest-traps",
    title: "如何识别机场虚假测速截图与刷榜套路（2026 避坑）",
    h1: "如何识别机场虚假测速截图与刷榜套路",
    description: "拆解网传满格 1000Mbps 测速图与榜单软文的常见漏洞，教你从机房路由、峰值时间与真实周期验证节点质量。",
    category: "选购避坑",
    quickAnswer: "真正有参考价值的测速必须注明测试时段（是否为 20:30–22:30 晚高峰）、本地宽带运营商（电信/联通/移动）与单线程/多线程口径；凡是不标注测试条件、清一色满速且诱导直接买年付的推广图，都应保持高度警惕。",
    s1h: "一、为什么网传测速图经常与实际体验不符",
    s1p: [
      "很多推广文章展示的“500Mbps–1000Mbps 跑满测速图”，往往是在凌晨 3 点、本地千兆宽带或海外服务器同机房内网回环测试出的结果，无法反映国内家用宽带晚高峰跨网拥堵时的真实表现。",
      "此外，多线程测速（Speedtest 8–16 线程）能把单线程卡顿的线路拉出漂亮的峰值数字，但日常打开网页与加载小文件看重的是单线程响应与首包延迟（TTFB）。"
    ],
    s1b: [
      "未标注测试时间段与本地运营商的跑分参考价值很低",
      "不同城市（一线骨干节点 vs 三四线省份出口）路由差异显著",
      "部分软文将“商家后台端口上限”直接宣传成“用户实测下载速度”"
    ],
    s2h: "二、看清“全绿评分”与联盟返佣榜单",
    s2p: [
      "任何宣称“全平台 100% 在线、9.9 分零丢包、永不被封”的评测几乎都是营销话术。代理网络受国际出口波动和机房维护影响，即便优质专线也会偶尔出现个别地区入口波动。"
    ],
    s3h: "三、普通用户的低成本验证方法",
    s3p: [
      "最靠谱的方法永远是用月付或低门槛方案自测：下单前先看是否有透明月付（如 ¥8–¥25 档位），购买一个月并在自己家和公司网络下的晚高峰连续使用两周，再决定是否长期续费。"
    ],
    faqs: [
      { q: "为什么同一家机场朋友用很快我用却很慢？", a: "本地宽带运营商（电信/联通/移动）以及省份路由出口不同，对同一批国内中转入口的链路质量完全不同。" }
    ],
    relatedLinks: [
      { label: "新手如何选择靠谱机场与 VPN 节点", path: "blog/how-to-choose-airport-2026/index.html" },
      { label: "编辑政策与核验标准", path: "editorial-policy/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "annual-vs-monthly-risk-analysis",
    title: "为什么新手买机场不建议直接年付：风险与止损计算",
    h1: "为什么新手买机场不建议直接年付",
    description: "从现金流风险、节点退化概率与本地网络适配三个角度，定量对比年付折扣与月付试错的隐性成本。",
    category: "选购策略",
    quickAnswer: "虽然年付折算单价往往比月付便宜 30%–50%，但机场属于无长期合约担保的动态服务；一旦遭遇跑路、域名长期失联或本地运营商路由变更，年付剩余月份几乎无法退款，因此首次购买强烈建议从月付起步。",
    s1h: "一、算清“便宜几十元”背后的本金风险",
    s1p: [
      "假设某机场月付 ¥16、年付折算 ¥8/月（一次预付 ¥96）。看似一年省下 ¥96，但如果你在第 2 个月发现本地宽带晚高峰丢包，或商家在第 4 个月停服，剩余资金很难追回。",
      "相反，先付 1 个月 ¥16 验证稳定性，确认匹配自己的电脑和手机网络环境后，再考虑季度续费或分批充值，最大试错损失被锁定在一顿快餐的成本内。"
    ],
    s2h: "二、什么情况下才适合考虑季付或年付",
    s2p: [
      "只有满足以下三个条件才建议适当拉长周期：1）已亲自按月使用同一家服务至少 2–3 个月；2）同时备有另一家不限时按量机场防失联；3）年付总金额处于你完全能承受损失的范围内。"
    ],
    s3h: "三、低门槛月付替代思路",
    s3p: [
      "当前市场上有大量月付仅需 ¥4.9–¥20 的方案（例如飞V、微风网络 Breezenet、飞猫云畅享月付等），完全不需要为了省几元而承担一年的预付风险。"
    ],
    faqs: [
      { q: "已经买了年付发现不好用怎么办？", a: "先排查是否客户端规则或本地 DNS 设置有误，尝试切换不同地区节点与协议；若确认路由不匹配，可将其留作低优先级备用线路。" }
    ],
    relatedLinks: [
      { label: "2026 低预算机场排行榜", path: "ranking/budget/index.html" },
      { label: "包月套餐与按量不限时流量包怎么选", path: "blog/monthly-vs-payg-plans/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "backup-airport-strategy",
    title: "如何用低成本不限时流量包搭建防失联双机场方案",
    h1: "防失联双机场方案：主力专线 + 备用不限时搭配指南",
    description: "解释为什么单一机场无法做到 100% 永不波动，并演示如何用 Clash 策略组低成本组合主力专线与按量备用节点。",
    category: "进阶配置",
    quickAnswer: "成熟用户的标准做法是「1 个主力月付/季付专线机场 + 1 个低门槛不限时按量机场（如飞V不限时海量版 ¥29/200GB）」。平时 100% 走主力，一旦主力域名维护或线路割接，10 秒即可切至备用。",
    s1h: "一、为什么单机场用户最怕临时失联",
    s1p: [
      "当主机场因为上游机房维护、重要时期网络波动或订阅域名更换而临时中断时，如果你只有这一个代理出口，你甚至无法访问 GitHub 或 Telegram 频道去查看最新公告和更新订阅。"
    ],
    s2h: "二、理想的“气囊”备用机场应具备什么特征",
    s2p: [
      "备用机场最看重的不是多高的峰值速度，而是「流量不按月清零」与「与主力机场采用不同上游线路架构」。",
      "例如主力选择了 IEPL/IPLC 纯专线，备用就可以配置一个 ¥29 / 200GB 不限时的优化中转包，放在客户端的第二个配置文件里，平时不打开不扣流量。"
    ],
    s3h: "三、如何在 Clash / Shadowrocket 管理双订阅",
    s3p: [
      "在 Clash Verge Rev 或 Shadowrocket 中分别添加主订阅与备用订阅，只需保持平时激活主订阅即可；遇突发断流时，在「订阅/配置」列表一键切换到备用配置即可立刻恢复外网访问。"
    ],
    faqs: [
      { q: "可以把两家订阅合并到同一个配置文件自动故障转移吗？", a: "可以，利用 Mihomo 的 `proxy-providers` 结合 `fallback` 策略组即可实现，但对新手而言保存两个独立配置文件手动切换更不容易混淆流量消耗。" }
    ],
    relatedLinks: [
      { label: "稳定性优先机场推荐", path: "recommend/stable/index.html" },
      { label: "订阅链接导入与分流基础教程", path: "guides/subscription-setup/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "multi-device-sharing-guide",
    title: "家庭与工作室多设备共用一个机场账号的注意事项",
    h1: "多设备共用机场账号与并发限制注意事项",
    description: "解释机场“同时在线设备数”和“IP 并发数”的统计机制，避免家庭成员或同事共用一个账号时被后台风控封号。",
    category: "使用规范",
    quickAnswer: "机场后台限制的「设备并发数（如 4 台、6 台或 8 台）」通常指同一时间发起连接的客户端或出口 IP 数量。超过上限轻则新设备被踢下线，重则触发共享审计导致订阅被暂时封禁。",
    s1h: "一、设备数是怎么被后台统计的",
    s1p: [
      "在同一个家庭 Wi-Fi 下，你的手机、电脑、平板共享同一个公网 IP，但部分机场面板会通过客户端连接指纹或并发连接数来估算设备量；如果你把订阅链接发给不同城市的朋友，后台会立刻监测到多个异地宽带 IP 同时拉取订阅并连接节点。"
    ],
    s2h: "二、高频多端用户的合规选型建议",
    s2p: [
      "如果你本人就拥有手机、平板、办公笔记本、台式机加软路由，建议直接挑选明确标注支持 6–8 台设备并发的套餐（如隐形人主力版、浪网 WaveNet、微风网络进阶版、飞猫云畅享版等）。",
      "如果全家多个终端在同一个家里使用，把代理部署在 OpenWrt 软路由上只算作 1 个路由器前端出口，比每台设备各自连更节省并发名额。"
    ],
    s3h: "三、切勿把个人订阅分享到公开网络",
    s3p: [
      "订阅链接内置了你的身份 Token，一旦被人转贴到论坛或群聊，不仅瞬间耗光月流量，还会直接触发账号异常封禁。"
    ],
    faqs: [
      { q: "我在电脑和手机各登录了一个客户端算几台？", a: "如果同时开启运行算 2 台；如果只开一台使用、另一台完全关闭软件，通常只占 1 个并发名额。" }
    ],
    relatedLinks: [
      { label: "支持 6–8 台设备并发的机场对比", path: "blog/multi-device-6-to-8-airports/index.html" },
      { label: "OpenWrt PassWall 软路由教程", path: "guides/openwrt-passwall-setup/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "airport-domain-lost-recovery",
    title: "机场官网打不开或订阅更新失败时如何安全找回入口",
    h1: "机场官网失联与订阅更新失败的安全排查方法",
    description: "遇到常用机场网址打不开时，教你在不误入高仿钓鱼网站的前提下，通过发布页、邮件或代理更新找回官方最新入口。",
    category: "使用维护",
    quickAnswer: "官网打不开首先不要在搜索引擎盲目搜品牌名（搜索结果前排常充斥山寨钓鱼站）。正确做法是：1）先挂上已有节点或备用节点测试是否仅为本地 DNS 污染；2）查看注册邮箱历史邮件或官方备用导航发布页。",
    s1h: "一、区分“官网被屏蔽”还是“商家真失联”",
    s1p: [
      "绝大多数情况并非机场跑路，而是原官网域名在国内网络被 DNS 污染或阻断，导致直连打不开但客户端现有节点依然能正常上网。此时只需打开客户端代理再访问官网，或使用「通过代理更新订阅」即可。"
    ],
    s2h: "二、安全找回入口的 3 个正规途径",
    s2p: [
      "第一，注册机场后第一时间把官方提供的「防失联永久发布页」或官方通知频道加入浏览器书签；第二，查看注册时收到的确认邮件发件域名；第三，切勿在非官方论坛随便点击来历不明的“新入口跳转链接”。"
    ],
    s3h: "三、养成保留本地配置备份的习惯",
    s3p: [
      "当客户端还能正常连网但只是“更新订阅失败”时，千万不要先删除旧配置文件，否则会立刻彻底断网。应先保留旧节点连网查清最新订阅域名后再替换。"
    ],
    faqs: [
      { q: "为什么浏览器开着代理也打不开机场官网？", a: "检查规则模式下该机场域名是否误匹配了直连（DIRECT）规则，可临时切换为全局（Global）模式打开官网后再改回规则模式。" }
    ],
    relatedLinks: [
      { label: "如何识别高仿山寨钓鱼机场网站", path: "blog/phishing-clone-airport-sites/index.html" },
      { label: "订阅链接更新失败报错解决方法", path: "blog/airport-subscription-download-fail/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "free-vpn-security-risks",
    title: "免费 VPN 与免费公益节点的隐私及安全隐患分析",
    h1: "免费 VPN 与公益节点的隐私及安全隐患",
    description: "深入分析来历不明的免费梯子、破解版 VPN App 和公开免费节点订阅在流量监听、广告劫持与账号风控方面的真实风险。",
    category: "安全隐私",
    quickAnswer: "带宽与跨国服务器都有刚性硬件成本，长期无门槛免费的未知 VPN 往往通过植入广告 SDK、劫持 HTTP 流量、收集浏览指纹甚至把你的手机变成住宅代理出口节点来盈利，严重威胁账号与隐私安全。",
    s1h: "一、免费 App 与破解版客户端的四大风险",
    s1p: [
      "在来历不明的网站下载所谓的“永久免费破解版 VPN”，极易被植入静默后台挖矿、恶意广告弹窗甚至窃取本地剪贴板（加密货币钱包地址或验证码）的代码。",
      "即便应用商店能下载的免费商业 VPN，也常因千万人共用极少数免费 IP 导致 Cloudflare 无限验证以及 ChatGPT/PayPal 账号连坐风控。"
    ],
    s2h: "二、公开论坛“每日免费分享节点”能用吗",
    s2p: [
      "对于未启用端到端 TLS 验证或配置了明文传输的未知公益节点，流量经过中间节点时可能面临日志审计风险。临时应急查阅公开新闻尚可，但切勿在连接未知免费节点时登录网银、企业后台或核心邮箱。"
    ],
    s3h: "三、更安全的低成本替代方式",
    s3p: [
      "配合开源纯净客户端（如 Clash Verge Rev、v2rayNG、sing-box），搭配 ¥4.9–¥8 级别的透明付费低预算套餐，每月几元即可彻底避开流氓软件与未知免费节点陷阱。"
    ],
    faqs: [
      { q: "既然有 HTTPS 加密，节点提供方还能看到我访问了什么吗？", a: "HTTPS 保护了网页传输正文内容，但节点服务器依然能看到你解析与连接的域名（SNI/DNS 请求）及连接时间。" }
    ],
    relatedLinks: [
      { label: "低预算与按量计费机场推荐", path: "recommend/budget/index.html" },
      { label: "如何通过 GitHub 校验开源客户端真伪", path: "blog/open-source-clients-verification/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "self-hosted-vps-vs-airport",
    title: "自建 VPS 节点与购买商业机场哪个更划算、更稳定",
    h1: "自建 VPS 节点 vs 购买机场：成本与稳定性对比",
    description: "对比自己租海外云服务器（VPS）搭建 Xray/Trojan 与直接购买成品机场在硬件成本、线路质量、IP 风险和维护精力上的差异。",
    category: "选购对比",
    quickAnswer: "对 90% 的普通用户和开发者而言，直接购买成熟机场性价比与晚高峰速度远高于低价自建 VPS：一台普通 5 美元/月（约 ¥36）的海外直连 VPS 没有专线优化，晚高峰丢包严重且 IP 被阻断风险高；只有当你追求独立纯净单人 IP 且具备 Linux 运维能力时才适合自建。",
    s1h: "一、成本与带宽路由差距",
    s1p: [
      "普通 $4–$6/月的海外直连 VPS 走公网普通国际出口，晚高峰常出现高延迟与卡顿；若要购买电信 CN2 GIA 或三网优化的高端 VPS，月费往往高达 ¥80–¥200 且流量仅有几百 GB，远贵于同等预算的 IPLC/IEPL 专线机场。"
    ],
    s2h: "二、自建 VPS 的唯一核心优势",
    s2p: [
      "自建的最大优势是「IP 独享」。如果你运营对 IP 连坐极度敏感的海外跨境业务或需要高纯净度原生独立 IP，自己租用低风险住宅/商宽 VPS 配合 VLESS Reality 搭建能够完全掌控使用人数。"
    ],
    s3h: "三、混合组合方案",
    s3p: [
      "不少技术玩家采用“机场主力看视频查资料 + 1 台低价独立 VPS 落地做专属出口”的方式兼顾速度与纯净度。"
    ],
    faqs: [
      { q: "自建单台 VPS 会不会因为只有一个地区节点不够用？", a: "是的。成品机场一次订阅就涵盖港、日、新、台、美、欧、韩等多地区，遇到某个国家流媒体或 AI 限制时可随时切换，自建单机则受限于机房所在地。" }
    ],
    relatedLinks: [
      { label: "高端 IEPL/IPLC 专线机场推荐", path: "recommend/premium/index.html" },
      { label: "Linux 部署 Mihomo 命令行教程", path: "guides/linux-clash-mihomo/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "airport-overselling-signs",
    title: "如何判断一个机场是否严重超售：晚高峰卡顿特征排查",
    h1: "如何识别机场严重超售与晚高峰带宽不足",
    description: "教你区分本地宽带限制与机场服务器超售，列举超售机场在 20:00–23:00 晚高峰期出现的典型现象。",
    category: "选购避坑",
    quickAnswer: "机场严重超售的典型信号是：凌晨或工作日白天能轻松跑满几百 Mbps，但一到每晚 20:30–22:30 全线所有地区节点（包括香港和美国）同时掉速至 1–5 Mbps 且网页频繁 Timeout。",
    s1h: "一、什么是机场超售（Overselling）",
    s1p: [
      "由于多数用户不会同时满载下载，商家按一定冗余比例售卖总流量属正常商业逻辑；但部分极低价机场将 1Gbps 出口卖给数千名重度用户，导致晚高峰入口机与专线带宽彻底挤爆。"
    ],
    s2h: "二、先排除本地网络自身问题",
    s2p: [
      "判断超售前先做两步对照：1）用手机 5G 热点连接同一机场节点对比家里宽带（排除小区宽带晚高峰跨省限速）；2）分别测试同一机场的冷门节点（如新加坡、欧洲）和热门香港节点，如果只有某一条线路故障通常是单机维护。"
    ],
    s3h: "三、遇到严重超售怎么应对",
    s3p: [
      "这也是为什么一直强调只买月付或先小额体验。发现明显无法满足自己晚高峰需求时，到期不再续费并切换到真实专线架构或带宽冗余更充裕的服务即可。"
    ],
    faqs: [
      { q: "是不是标称千兆端口的机场就一定不卡？", a: "不是。千兆端口（1000 Mbps）只是单机网卡上限或套餐限速值，实际体验取决于高峰期多少人共享这条总带宽。" }
    ],
    relatedLinks: [
      { label: "什么是晚高峰 QoS 拥堵与丢包", path: "blog/evening-peak-qos-congestion/index.html" },
      { label: "稳定性维度机场参考榜", path: "ranking/stable/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "how-to-read-airport-plans",
    title: "看懂机场套餐参数：端口速率、设备限制、重置日与倍率",
    h1: "看懂机场套餐页面参数：避开文字游戏",
    description: "逐项拆解机场购买页面的常见参数术语：月度流量、账单重置日、端口速率上限、设备并发数与节点倍率。",
    category: "入门基础",
    quickAnswer: "下单前务必核对 4 个容易被忽略的细节：1）流量是按自然月 1 号重置还是按购买日每 30 天重置；2）设备限制指在线终端还是 IP 数；3）热门专线节点是否扣 1.5x/2x 倍率；4）端口速率限制是 300Mbps 还是 1000Mbps。",
    s1h: "一、端口速率（300M / 500M / 1000M）够用吗",
    s1p: [
      "日常 4K YouTube 播放大约只需要 25–40 Mbps 持续带宽，所以 300 Mbps 对绝大多数单人看视频、办公、AI 对话已经绰绰有余；500–1000 Mbps 主要体现为下载大文件、拉取 Docker 镜像或多人多设备同时高清观影的并发余裕。"
    ],
    s2h: "二、流量重置规则差异",
    s2p: [
      "有的机场在每月固定日期（或购买日每隔 30 天）清零并重新发放月度流量；而不限时流量包（如飞V不限时海量版）则是永久累计用完为止，两者购买前看清说明即可。"
    ],
    s3h: "三、倍率与实得流量",
    s3p: [
      "如遇部分冷门或高成本线路标注 2x 倍率，相当于 100GB 标称流量实际只能下载 50GB；目前多数标准月付主推节点为 1x 基准倍率。"
    ],
    faqs: [
      { q: "本月没用完的月付流量可以结转到下个月吗？", a: "常规包月套餐到期自动重置不清零累计是不存在的（均会清零重置）；只有不限时按量流量包才支持永久跨月留存。" }
    ],
    relatedLinks: [
      { label: "节点流量倍率详解", path: "glossary/traffic-multiplier/index.html" },
      { label: "2026 性价比机场排行榜", path: "ranking/value/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "student-budget-airport-guide",
    title: "学生党与轻度检索人群如何在 ¥10–¥20 预算内选梯子",
    h1: "学生党与轻度用户 ¥10–¥20 预算梯子选购指南",
    description: "针对高校科研查文献、偶尔使用 ChatGPT 与 GitHub 的轻度低预算群体，梳理高性价比入门套餐选择方法。",
    category: "选购策略",
    quickAnswer: "学生党与轻度科研查资料用户，不需要追求昂贵的高端千兆大流量专线。¥4.9–¥16 档位的入门月付（如飞V ¥4.9/100GB、微风网络 ¥8/200GB、飞猫云或萤火虫标准档）或者 ¥29 不限时包都完全足够覆盖学习需求。",
    s1h: "一、先盘点自己每月真实的流量消耗",
    s1p: [
      "仅用于 Google Scholar 检索论文、看 GitHub 文档和文字版 AI 对话，一个月真实消耗往往不到 15–30GB；只有经常刷 1080p/4K 视频才需要 100GB 以上月配额。"
    ],
    s2h: "二、校园网环境下的特别注意事项",
    s2p: [
      "高校校园网对部分常规端口和 UDP 协议存在严格防火墙拦截，因此建议优先选择支持 Trojan 或 VLESS（基于标准 443/TLS 端口伪装）的机场套餐，校园网穿过率往往更好。"
    ],
    s3h: "三、分流省流量技巧",
    s3p: [
      "校内知网、图书馆资源及国内视频网站一定要通过客户端的 Rule（规则）模式直连，避免白白扣除机场流量配额。"
    ],
    faqs: [
      { q: "校园网连上代理后提示认证页面打不开怎么办？", a: "先完全关闭代理软件，在浏览器完成校园网登录认证后再重新打开代理客户端。" }
    ],
    relatedLinks: [
      { label: "低预算与按量计费机场推荐", path: "recommend/budget/index.html" },
      { label: "科研访问 Google Scholar 与 arXiv 指南", path: "blog/academic-research-google-scholar/index.html" }
    ]
  }),

  // === Cluster 2 (15 brand/tier comparisons from real 14-brand database) ===
  pairCompareArticle({
    slug: "breezenet-vs-feimaoyun",
    aSlug: "breezenet",
    bSlug: "feimaoyun",
    title: "微风网络 Breezenet 与飞猫云对比：低预算大流量月付怎么选 | vpncloud.blog",
    h1: "微风网络 Breezenet 与飞猫云对比解析",
    description: "从月付门槛、每 GB 单价、协议支持与节点地区覆盖四个方面，详细对比微风网络 Breezenet 与飞猫云。",
    quickAnswer: "纯看月付超低门槛与单价，微风网络 Breezenet 入门版（¥8/200GB，约 ¥0.040/GB）更具优势；如果需要韩国节点或偏好年付折算低价（约 ¥7/月）与双线冗余，则可考察飞猫云。",
    diffBody: "微风网络 Breezenet 主打 IEPL/IPLC 专线网络与 VLESS 先进协议，进阶版 ¥18 可给到 500GB 千兆端口；飞猫云结合 IEPL/IPLC 与优质中转，畅享月付 ¥16 给到 350GB 且额外包含韩国首尔地区节点。",
    choiceBody: "如果你只打算按月续费、希望 ¥10 以内获得 200GB 流量且客户端支持 VLESS（如 Clash Verge Rev/Shadowrocket），优先选微风网络 Breezenet；如果有韩服游戏/韩区流媒体需求或 350GB 畅享月付需求，飞猫云非常合适。",
    faqQ: "两家都有优惠码可以使用吗？",
    faqA: "是的。公开归档显示微风网络参考优惠码为 weifeng90，飞猫云参考优惠码为 flycat888，具体实时折扣以各自官网结算页为准。"
  }),
  pairCompareArticle({
    slug: "breezenet-vs-feiv",
    aSlug: "breezenet",
    bSlug: "feiv",
    title: "微风网络 Breezenet 与飞V对比：¥8/200GB 与 ¥4.9/100GB 差异解析 | vpncloud.blog",
    h1: "微风网络 Breezenet 与飞V对比",
    description: "对比微风网络 Breezenet 与飞V的起步价格、端口带宽、Trojan/VLESS 协议及不限时流量包适用差异。",
    quickAnswer: "需要极低月付（¥4.9）或永久不清零的不限时流量包作防失联备用，选飞V；作为日常主力需要更高端口带宽（500–1000 Mbps）与 200GB–500GB 大流量，选微风网络 Breezenet。",
    diffBody: "飞V采用优化中转路线与轻量 Trojan 协议，最大特色在于 ¥4.9 月付入门与 ¥29/200GB 不限时流量包；微风网络 Breezenet 则定位 IEPL/IPLC 专线与 VLESS 协议，在端口带宽与大流量单价上更面向日常主力。",
    choiceBody: "两者其实非常互补：不少用户会将微风网络作为低成本主力订阅，同时备一个飞V不限时流量包作为应急气囊。",
    faqQ: "旧设备客户端不支持 VLESS 怎么办？",
    faqA: "飞V使用兼容性极广的 Trojan 协议，老旧客户端也能直接连；使用微风网络建议将客户端升级到支持 Mihomo 或 sing-box 内核的新版本。"
  }),
  pairCompareArticle({
    slug: "yinxingren-vs-flashleap",
    aSlug: "yinxingren",
    bSlug: "flashleap",
    title: "隐形人与闪跃 FlashLeap 对比：¥24 档位 IEPL 与 IPLC 纯专线怎么选 | vpncloud.blog",
    h1: "隐形人与闪跃 FlashLeap 对比解析",
    description: "同为 ¥24 月付起步的高端纯专线机场，全面对比隐形人与闪跃 FlashLeap 的设备并发数、地区覆盖与定位差异。",
    quickAnswer: "两家同为 ¥24/月起步的纯专线定位：隐形人设备并发数更高（5–8 台）且覆盖韩国节点，偏重 AI 与多设备办公；闪跃 FlashLeap 入门版流量略多（150GB vs 144GB）且主打电竞级低延迟。",
    diffBody: "隐形人采用 IEPL 纯专线架构，入门 ¥24/144GB 支持 5 台设备，主力 ¥48/350GB 支持高达 8 台设备；闪跃 FlashLeap 采用 IPLC 纯专线骨干，入门 ¥24/150GB 支持 4 台设备，进阶 ¥46/360GB 支持 6 台设备。",
    choiceBody: "设备超过 5 台或需要韩国节点与 AI 原生双 ISP 落地定位，选隐形人更省心；如果设备在 4 台以内、注重外服联机游戏与 4K 流媒体，可优先试水闪跃 FlashLeap。",
    faqQ: "两家机场都有优惠码吗？",
    faqA: "有。公开参考档案记录隐形人优惠码为 yxr888，闪跃 FlashLeap 优惠码为 shanyue。"
  }),
  pairCompareArticle({
    slug: "lingmao-vs-laddercloud",
    aSlug: "lingmao",
    bSlug: "laddercloud",
    title: "灵猫与梯子云 LadderCloud 对比：¥25 档位专线与高流量定位解析 | vpncloud.blog",
    h1: "灵猫与梯子云 LadderCloud 对比",
    description: "对比同为 ¥25 月付起步的灵猫与梯子云 LadderCloud 在专线比例、流量上限与适用人群上的区别。",
    quickAnswer: "灵猫起步 ¥25 给 150GB 真实 IPLC 专线且侧重原生 IP 流媒体/AI 解锁；梯子云 LadderCloud 起步 ¥25 给 125GB 优化中转与专线结合，优势在于高阶提供最高 500GB 重度弹性配额。",
    diffBody: "两者入门同价（¥25）且高阶同价（¥48/350GB/1000M/6台设备），主要差异在入门流量（灵猫 150GB vs 梯子云 125GB）与产品侧重点（灵猫突出全节点原生解锁，梯子云突出高带宽大文件与 500GB 弹性升级）。",
    choiceBody: "日常月用量在 150GB 左右且重视原生流媒体与 AI 解锁，选灵猫；有更高重度大流量需求或大文件拉取需求，可考察梯子云 LadderCloud。",
    faqQ: "两家的设备限制一样吗？",
    faqA: "一致，公开参数均标注入门版支持 4 台设备，高阶 350GB 版支持 6 台设备并发。"
  }),
  pairCompareArticle({
    slug: "muguang-vs-kuajiecloud",
    aSlug: "muguang",
    bSlug: "kuajiecloud",
    title: "暮光网络与跨界对比：同为 ¥20 起步，VLESS 与 Shadowsocks 怎么选 | vpncloud.blog",
    h1: "暮光网络与跨界对比解析",
    description: "比较暮光网络与跨界两款同为 ¥20/120GB 起步的专线机场在传输协议、进阶端口带宽与续航表现上的区别。",
    quickAnswer: "两家起步参数完全一致（¥20/月 · 120GB · 500M · 4台设备），核心区别在协议与进阶版配置：暮光网络采用 VLESS 协议（进阶 ¥38/300GB/800M）；跨界采用轻量 Shadowsocks（旗舰 ¥42/320GB/1000M）。",
    diffBody: "Shadowsocks 协议计算开销极小，在手机端长时间挂后台更加省电且兼容各类老旧路由插件；VLESS 则属于新一代抗检测传输协议，在复杂网络穿透上具备现代协议特性。",
    choiceBody: "如果你看重手机端省电、老设备全兼容或进阶千兆端口，选择跨界；如果使用现代 Clash Verge Rev / Stash 且偏好 VLESS 协议，选择暮光网络。",
    faqQ: "为什么两家入门单价都是约 ¥0.167/GB？",
    faqA: "因为两家起步月付均为 ¥20 / 120GB（20 ÷ 120 = 0.1667），在专线入门市场属于非常接近的定价梯队。"
  }),
  pairCompareArticle({
    slug: "wuyou-vs-lingdongcloud",
    aSlug: "wuyou",
    bSlug: "lingdongcloud",
    title: "无忧与灵动云对比：IPLC 基础专线 vs Trojan 均衡中转 | vpncloud.blog",
    h1: "无忧与灵动云对比解析",
    description: "从定价、线路性质、协议（SS/V2Ray vs Trojan）及适用场景对比无忧与灵动云。",
    quickAnswer: "无忧（¥19/100GB）主打真实 IPLC 专线与 SS/V2Ray 多协议且有优惠码 wuyou666；灵动云（¥20/100GB）主打清晰透明的 Trojan 协议优化加速线路。",
    diffBody: "两家在流量（100GB/260GB）、端口（400M/800M）与设备并发（4台/6台）阶梯上高度接近。无忧在底层线路标注为 IPLC 专线链路，价格低 1 元；灵动云则专注于 Trojan 协议在高校/企业严格防火墙下的伪装防封稳定性。",
    choiceBody: "重视 IPLC 专线架构与优惠码折扣选无忧；校园网或公司网络对 HTTPS/TLS 伪装更敏感、偏好纯粹 Trojan 协议可选灵动云。",
    faqQ: "灵动云适合追求极低促销价的用户吗？",
    faqA: "灵动云公开特点是配置透明无套路，但平时促销折扣活动相对较少。"
  }),
  pairCompareArticle({
    slug: "quanqiuyun-vs-muguang",
    aSlug: "quanqiuyun",
    bSlug: "muguang",
    title: "全球云与暮光网络对比：双协议中转与专线月付差异 | vpncloud.blog",
    h1: "全球云与暮光网络对比",
    description: "同为 ¥20 起步（120GB）与 ¥38 进阶（300GB），分析全球云（VLESS+Trojan 中转）与暮光网络（VLESS 专线）的差异。",
    quickAnswer: "两者套餐价格与流量配额（¥20/120GB 与 ¥38/300GB）完全对齐。主要区别在于全球云支持 VLESS+Trojan 双协议且有优惠码 tt88，采用优化中转架构；暮光网络专注于 VLESS 专线节点架构。",
    diffBody: "优化中转架构的理论延迟通常比纯内网专线高 15–20ms 左右，但胜在多协议切换灵活；当一种协议在某运营商宽带下偶发限速时，全球云用户可在客户端内立刻从 VLESS 切到 Trojan。",
    choiceBody: "追求协议双保险和优惠码折扣可选全球云；追求更低专线理论延迟且客户端完全适配 VLESS，优先暮光网络。",
    faqQ: "20ms 左右的理论延迟差距在看视频时能感觉到吗？",
    faqA: "看 4K 视频与日常浏览几乎感知不到差异，主要仅在对毫秒级反应敏感的实时外服对战游戏中有细微区别。"
  }),
  pairCompareArticle({
    slug: "wavenet-vs-yinxingren",
    aSlug: "wavenet",
    bSlug: "yinxingren",
    title: "浪网 WaveNet 与隐形人对比：8 设备高并发进阶方案怎么选 | vpncloud.blog",
    h1: "浪网 WaveNet 与隐形人对比解析",
    description: "对比两款均支持高达 8 台设备并发的进阶机场——浪网 WaveNet 与隐形人的费用门槛、自研客户端与 IEPL 专线差异。",
    quickAnswer: "两家旗舰档均支持 8 台设备千兆并发：隐形人起步门槛更低（¥24/144GB 且入门即支持 5 台，IEPL 纯专线覆盖韩国）；浪网 WaveNet 起步 ¥30/150GB，特色在于自研客户端优化线路与 VLESS 协议。",
    diffBody: "浪网 WaveNet 面向不想花时间研究第三方复杂客户端、希望开箱体验自研线路抗干扰优化的进阶与工作用户；隐形人则以 IEPL 纯专线骨干、7 大核心区域及优惠码 yxr888 为核心卖点。",
    choiceBody: "习惯使用开源 Clash/Shadowrocket 自行配置分流且重视韩国节点与较低起步价，选隐形人；偏好自研优化线路与 VLESS 进阶体验，可看浪网 WaveNet。",
    faqQ: "8 台设备并发对个人用户有必要吗？",
    faqA: "如果拥有手机、备用机、平板、办公本、家中台式机及电视盒子等多终端，8 台上限能有效避免频繁踢下线。"
  }),
  pairCompareArticle({
    slug: "firefly-vs-feimaoyun",
    aSlug: "firefly",
    bSlug: "feimaoyun",
    title: "萤火虫（Firefly）与飞猫云对比：¥16 标准月付与年付折算比较 | vpncloud.blog",
    h1: "萤火虫（Firefly）与飞猫云对比",
    description: "对比同为 ¥16 月付标准档且均提供低价年付折算的萤火虫（Firefly）与飞猫云，看清流量配额与协议差距。",
    quickAnswer: "在相同的 ¥16 月付标准价位下，飞猫云提供 350GB/月（800M/6台）且含韩国节点，流量配额比萤火虫（160GB/月 · 600M/5台）多出两倍以上；萤火虫则明确采用 VLESS 单一现代协议。",
    diffBody: "年付维度上，飞猫云折算约 ¥7/月给 150GB/月，萤火虫折算约 ¥8/月给 60GB/月。但无论哪一家，仍建议先购入 ¥16 月付版测试本地宽带匹配度后再决定长期续费。",
    choiceBody: "需要大流量和韩区资源选飞猫云更划算；仅需轻中度流量且偏好纯粹 VLESS 节点列表可选萤火虫（Firefly）。",
    faqQ: "两家对应的优惠码分别是什么？",
    faqA: "参考档案显示飞猫云优惠码为 flycat888，萤火虫优惠码为 firefly。"
  }),
  makeSimpleArticle({
    slug: "under-20-cny-airports-compare",
    title: "¥20 以内起步的 9 家机场参数全横向比较（2026 汇总）",
    h1: "¥20 以内起步的 9 家机场参数全横向对比",
    description: "梳理微风网络、飞V、飞猫云、萤火虫、无忧、暮光网络、跨界、灵动云、全球云共 9 家 ¥20 以内起步机场的公开参数。",
    category: "预算选型",
    quickAnswer: "在 ¥20 以内起步的 9 家机场中：¥10 以内纯月付看飞V（¥4.9）和微风网络（¥8）；¥16–¥19 均衡选飞猫云、萤火虫、无忧；¥20 整档位则集中了暮光、跨界、灵动云与全球云。",
    s1h: "一、¥10 以内与 ¥16–¥19 档位对比",
    s1p: [
      "飞V ¥4.9/100GB 是全场最低月付门槛，微风网络 Breezenet ¥8/200GB 则是全场月付每 GB 成本最低之一（约 ¥0.040/GB）；飞猫云 ¥16 给足 350GB，无忧 ¥19 切入 IPLC 专线。"
    ],
    s2h: "二、¥20 档位四家怎么区分",
    s2p: [
      "暮光网络（VLESS 专线）、跨界（SS 全专线）、全球云（VLESS+Trojan 中转）均为 ¥20/120GB/500M；灵动云为 ¥20/100GB/400M Trojan。选择关键在于你设备更偏爱哪种协议和线路架构。"
    ],
    s3h: "三、如何用对比工具同屏勾选",
    s3p: [
      "你可以前往本站横向比较工具，一次勾选其中任意 4 家直接并排核对协议、流量和优惠码。"
    ],
    faqs: [
      { q: "为什么不把更便宜的年付折算放进 ¥10 以内月付档？", a: "因为年付需要一次性预付全年资金，现金风险与按月支付完全不同，本站坚持严格分开口径。" }
    ],
    relatedLinks: [
      { label: "2026 低预算机场排行榜", path: "ranking/budget/index.html" },
      { label: "打开多机场横向比较工具", path: "compare/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "20-to-30-cny-dedicated-airports",
    title: "¥20–¥30 档位专线与进阶机场选型对比（2026）",
    h1: "¥20–¥30 档位专线与进阶机场选型指南",
    description: "解析隐形人、闪跃 FlashLeap、灵猫、梯子云 LadderCloud 与浪网 WaveNet 五款 ¥24–¥30 起步中高阶机场差异。",
    category: "专线选型",
    quickAnswer: "¥24–¥30 区间属于中高端专线与进阶主力梯队：注重游戏低延迟看闪跃（¥24/150GB），看重 5–8 台设备与韩国节点选隐形人（¥24/144GB），重视原生 IP 看灵猫（¥25/150GB），需 500GB 大容量看梯子云（¥25），偏好自研优化客户端选浪网（¥30）。",
    s1h: "一、¥24–¥25 档位核心差异",
    s1p: [
      "这四家全部带有专线或专线结合属性，主要差异不在价格（仅差 ¥1），而在「单设备数限制」和「流量/地区侧重点」。隐形人入门即给 5 台设备，其余三家入门为 4 台。"
    ],
    s2h: "二、进阶版（¥46–¥58）横向看点",
    s2p: [
      "到了 ¥46–¥58 高阶档，闪跃给到 360GB、隐形人与灵猫及梯子云给到 350GB（梯子云另有 500GB 方案）、浪网给到 360GB 并开放 8 台并发，端口普遍开放至 1000 Mbps。"
    ],
    s3h: "三、选型建议",
    s3p: [
      "预算到 ¥25/月左右时，强烈建议配合飞V不限时做备用，保证工作不断线。"
    ],
    faqs: [
      { q: "这一档位还需要先月付吗？", a: "是的，这五家全部支持月付起步，先测试一个月再决定是否继续最稳妥。" }
    ],
    relatedLinks: [
      { label: "高端 IEPL/IPLC 专线推荐", path: "recommend/premium/index.html" },
      { label: "稳定性维度机场参考榜", path: "ranking/stable/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "high-traffic-300gb-plans-compare",
    title: "每月需要 300GB–500GB 大流量看剧应该选哪几家套餐",
    h1: "300GB–500GB 大流量月付机场套餐盘点",
    description: "针对 4K 视频、YouTube 与云盘/模型拉取重度用户，汇总 14 家机场中提供 300GB 至 500GB 的高流量月付档位。",
    category: "大流量选型",
    quickAnswer: "追求极致大流量低价看微风网络 Breezenet 进阶版（¥18/500GB）与飞猫云畅享月付（¥16/350GB）；要求中转大流量可看暮光（¥38/300GB）、全球云（¥38/300GB）；要求纯专线 350GB+ 则选闪跃（¥46/360GB）、隐形人（¥48/350GB）与梯子云（最高 500GB）。",
    s1h: "一、为什么看 4K 视频必须盯紧 300GB 以上档",
    s1p: [
      "一部 2 小时的 4K HDR 电影约消耗 15–20GB 流量；如果每天刷 2 小时高清海外视频加上云同步与开发拉包，100GB 基础包很容易在半个月内耗尽。"
    ],
    s2h: "二、经济型大流量 vs 专线型大流量",
    s2p: [
      "微风网络 ¥18 给到 500GB、飞猫云 ¥16 给到 350GB，属于高性价比代表；如果同时有多台电视盒子或全屋共享且对高峰缓冲零容忍，可考虑 ¥42–¥58 区间的一线千兆专线高阶包。"
    ],
    s3h: "三、搭配 Rule 分流防止国内流量误扣",
    s3p: [
      "大流量用户更要检查客户端分流模式，切勿误开全局（Global）模式看国内长视频。"
    ],
    faqs: [
      { q: "14 家机场里单月流量上限最高是多少？", a: "在公开核对档案中，微风网络 Breezenet 进阶版与梯子云 LadderCloud 均提供最高 500GB/月级别的方案。" }
    ],
    relatedLinks: [
      { label: "2026 性价比机场排行榜", path: "ranking/value/index.html" },
      { label: "看一场 Netflix 4K 会消耗多少流量", path: "blog/netflix-4k-bandwidth-traffic-calc/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "multi-device-6-to-8-airports",
    title: "支持 6–8 台设备并发的多端机场套餐整理",
    h1: "支持 6–8 台设备并发的多端机场推荐清单",
    description: "汇总 14 家机场中提供 6 台至 8 台设备同时在线的套餐档位，适合多设备个人与小团队共享。",
    category: "多设备选型",
    quickAnswer: "在 14 家机场中，支持最高 **8 台设备并发**的是隐形人（主力版 ¥48）与浪网 WaveNet（旗舰版 ¥58）；支持 **6 台设备并发**的包括微风网络进阶版（¥18）、飞猫云畅享版（¥16）、无忧进阶（¥36）、暮光进阶（¥38）、全球云海量（¥38）、灵动云畅享（¥36）、跨界旗舰（¥42）、闪跃进阶（¥46）、灵猫旗舰（¥48）与梯子云海量（¥48）。",
    s1h: "一、性价比最高的 6 设备方案",
    s1p: [
      "如果你需要 6 台设备在线但预算有限，飞猫云畅享月付（¥16/350GB/6台）与微风网络进阶版（¥18/500GB/6台）是目前门槛最低的 6 并发选择。"
    ],
    s2h: "二、重度 8 设备方案",
    s2p: [
      "隐形人主力版与浪网 WaveNet 旗舰版均明确支持 8 台设备及 1000 Mbps 端口，适合拥有手机、平板、多台电脑及工作站的极客。"
    ],
    s3h: "三、软路由用户怎么算设备",
    s3p: [
      "若你在家使用软路由统一代理全屋设备，建议了解「路由器代理 vs 终端客户端」的路由方式差异。"
    ],
    faqs: [
      { q: "多设备并发数包含路由器吗？", a: "软路由本身对机场而言算 1 个前端设备出口，但总流量消耗是所有连接路由器设备之和。" }
    ],
    relatedLinks: [
      { label: "家庭与工作室多设备共用注意事项", path: "blog/multi-device-sharing-guide/index.html" },
      { label: "软路由全局 vs 单独客户端对比", path: "blog/router-proxy-vs-device-client/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "vless-protocol-airports-guide",
    title: "支持 VLESS 协议的机场盘点与客户端适配建议（2026）",
    h1: "支持 VLESS 协议的机场盘点与客户端选择",
    description: "汇总明确提供 VLESS 协议的微风网络、暮光网络、萤火虫、浪网 WaveNet 与全球云，并列出对应兼容客户端版本要求。",
    category: "协议选型",
    quickAnswer: "在 14 家档案中，明确主推或支持 VLESS 协议的包括微风网络 Breezenet、暮光网络、萤火虫（Firefly）、浪网 WaveNet 与全球云（VLESS+Trojan 双协议）。使用前请确认客户端内核基于 Mihomo（Clash.Meta）、Xray 或 sing-box。",
    s1h: "一、为什么旧客户端导入 VLESS 会报错或看不到节点",
    s1p: [
      "早期已停止维护的原版 Clash for Windows 或老版本 ClashX 并不支持 VLESS 与 Reality 协议，导入含 VLESS 节点的配置时会跳过节点甚至提示配置文件错误。"
    ],
    s2h: "二、各平台推荐兼容客户端",
    s2p: [
      "Windows / macOS 使用 Clash Verge Rev 或 v2rayN；Android 使用 Clash Meta for Android 或 v2rayNG；iOS 使用最新版 Shadowrocket、Stash 或免费官方 sing-box。"
    ],
    s3h: "三、双协议机场的退路价值",
    s3p: [
      "如果设备里还有一台无法升级的旧设备，选择同时提供 Trojan 或 Shadowsocks 的品牌（如全球云或无忧）会更省心。"
    ],
    faqs: [
      { q: "VLESS 相比 Trojan 一定更快吗？", a: "在同样专线和机器带宽下，两者性能感知差距极小；速度核心依然由中转/专线路由决定。" }
    ],
    relatedLinks: [
      { label: "VLESS 与 Reality 协议原理解析", path: "blog/vless-reality-protocol-guide/index.html" },
      { label: "Windows Clash Verge Rev 教程", path: "guides/windows/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "coupon-codes-usage-guide",
    title: "机场专属优惠码汇总与下单核销注意事项（2026）",
    h1: "7 家机场专属优惠码整理与下单使用提示",
    description: "汇总微风网络、飞猫云、萤火虫、无忧、闪跃、隐形人与全球云的公开参考优惠码，并说明续费是否适用。",
    category: "省钱指南",
    quickAnswer: "目前档案中有 7 家品牌附带公开参考优惠码：微风网络 `weifeng90`、飞猫云 `flycat888`、萤火虫 `firefly`、无忧 `wuyou666`、闪跃 `shanyue`、隐形人 `yxr888`、全球云 `tt88`。下单结算前在优惠券输入框验证实时抵扣金额即可。",
    s1h: "一、优惠码使用通用步骤",
    s1p: [
      "通过正版官网注册登录并选定目标套餐后，在结算确认页面的「优惠码 / Promo Code」输入框填入对应字母数字代码，点击「验证」，确认总价扣减后再付款。"
    ],
    s2h: "二、首购折扣与循环折扣的区别",
    s2p: [
      "部分机场优惠码仅限新用户首次购买首月/首单生效，部分则支持循环续费折扣；同时节日促销期间部分特惠套餐可能不允许叠加优惠码，均以官方结算页实时提示为准。"
    ],
    s3h: "三、切勿为了用优惠码强买大周期",
    s3p: [
      "即使优惠码打折力度较高，首次体验仍建议优先用在月付套餐上，确认线路匹配后再决定下个月续费。"
    ],
    faqs: [
      { q: "输入优惠码提示无效或已过期怎么办？", a: "机场优惠活动具有时效性，如遇失效可直接查看官网当月公告栏是否发布了新的节日活动码。" }
    ],
    relatedLinks: [
      { label: "2026 性价比机场排行榜", path: "ranking/value/index.html" },
      { label: "机场资料档案库", path: "airport/index.html" }
    ]
  }),

  // === Cluster 3 (12 AI & productivity articles) ===
  makeSimpleArticle({
    slug: "claude-account-ban-prevention",
    title: "使用 Claude 时如何挑选节点以降低风控封号概率",
    h1: "使用 Anthropic Claude 如何选节点防风控",
    description: "分析 Claude 账号触发 Disabled / 封号的网络层诱因，给出地区锁定、IP 稳定性与浏览器环境隔离建议。",
    category: "AI 专题",
    quickAnswer: "Claude 对机房 IP 滥用与地理位置跳变的风控比 ChatGPT 更严格：务必避开香港节点，锁定单一美国、日本或新加坡低拥挤度节点，切忌在客户端使用 `url-test` 自动测速频繁切换跨国出口。",
    s1h: "一、为什么用自动测速分组最容易触发 Claude 封控",
    s1p: [
      "许多机场订阅默认的「自动选择」分组每隔几分钟测速后就会把出口从日本跳到新加坡再跳到美国。对后端安全系统而言，同一账号几分钟内跨洲际登录是高危异常行为。"
    ],
    s2h: "二、正确的节点配置原则",
    s2p: [
      "在 Clash/Shadowrocket 为 Claude 单独指定一条固定且支持 AI 解锁的美国或日本节点（非自动测速组），并避免使用数百人共享的极低价免费节点。"
    ],
    s3h: "三、搭配自定义规则锁定",
    s3p: [
      "通过 Clash Verge Rev 全局扩展覆写，把 `anthropic.com` 与 `claude.ai` 永久绑定到固定节点策略组，既不影响日常用香港节点看视频，又能保障 Claude IP 稳定。"
    ],
    faqs: [
      { q: "Claude 支持台湾或新加坡节点吗？", a: "支持区域以 Anthropic 官方当前公布的支持国家列表为准，一般美国、日本、新加坡、英国/欧洲均可正常访问，香港与澳门不在支持列表内。" }
    ],
    relatedLinks: [
      { label: "AI 服务适用机场推荐", path: "recommend/ai/index.html" },
      { label: "Clash 覆写固定 AI 节点教程", path: "guides/clash-custom-rules-override/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "openai-sora-codex-network-guide",
    title: "访问 ChatGPT、Sora 与 OpenAI API 的网络节点要求",
    h1: "访问 ChatGPT、Sora 与 OpenAI API 的节点配置要点",
    description: "总结网页端 ChatGPT、视频生成 Sora 与本地调用 OpenAI API 时对节点地区、WebRTC 与终端代理的要求。",
    category: "AI 专题",
    quickAnswer: "网页端 ChatGPT 要求非受限地区（美/日/新/欧等）且 IP 未被 Cloudflare 拉黑；视频与语音交互（Sora / 实时语音）额外要求较低丢包率与稳定带宽；本地脚本调 API 则必须同时配置终端环境变量或 TUN 模式。",
    s1h: "一、网页端登录与降智问题排查",
    s1p: [
      "如果发现 ChatGPT 登录正常但回复极慢或被强行降级、频繁弹出验证，说明当前出口 IP 已被高并发污染，建议切换到冷门一点的美西或日本原生节点，或改用支持双 ISP 原生落地的专线机场。"
    ],
    s2h: "二、本地开发调用 API 超时",
    s2p: [
      "很多开发者开了系统代理浏览器能开 ChatGPT，但 Python/Node 调用 `api.openai.com` 报 Connection Timeout。这是因为脚本默认不走系统 HTTP 代理，需要开启 TUN 模式或传入 `HTTPS_PROXY`。"
    ],
    s3h: "三、实时语音与视频流对线路的要求",
    s3p: [
      "实时语音和高清视频预览对网络抖动（Jitter）较敏感，IPLC/IEPL 专线在晚高峰通常会比普通公网中转更连贯。"
    ],
    faqs: [
      { q: "日本节点和美国节点用 ChatGPT 哪个更好？", a: "日本节点延迟低（响应更快），美国节点地区服务最全（部分新功能首发仅限美区），两者均是主力优选。" }
    ],
    relatedLinks: [
      { label: "使用 ChatGPT 与 Claude 节点要求", path: "blog/ai-chatgpt-claude-nodes-guide/index.html" },
      { label: "Python pip/uv 与脚本代理教程", path: "guides/python-pip-conda-proxy/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "gemini-ai-studio-region-nodes",
    title: "Google Gemini 与 AI Studio 可用国家地区与节点分流建议",
    h1: "Google Gemini 与 AI Studio 节点地区与分流配置",
    description: "解决访问 Gemini 或 Google AI Studio 提示“您所在的国家/地区不受支持”的节点归属地与 Google 账号关联问题。",
    category: "AI 专题",
    quickAnswer: "Gemini 与 AI Studio 均屏蔽中国香港 IP。如已切换至美国、日本或新加坡节点依然提示地区受限，往往是你的 Google 账号归属地被判定为非支持区，或规则中 `googleapis.com` 仍错误走在了香港节点。",
    s1h: "一、完整分流所有 Google AI 相关域名",
    s1p: [
      "不少旧规则集只把 `gemini.google.com` 分流到美国，却把 `generativelanguage.googleapis.com` 或 `aistudio.google.com` 留在了默认香港分组，导致请求发出地不一致而报错。"
    ],
    s2h: "二、浏览器清理与无痕窗口测试",
    s2p: [
      "切换机场节点地区后，建议在浏览器新建无痕窗口重新打开测试，排除旧区域 Cookie 缓存干扰。"
    ],
    s3h: "三、推荐节点地区",
    s3p: [
      "建议将全部 Google AI 相关域名统一指向美国、日本或新加坡固定节点。"
    ],
    faqs: [
      { q: "用台湾节点可以打开 Gemini 吗？", a: "台湾通常在支持列表内，但部分台湾广播 IP 可能被 Google 识别为香港或异常地区，遇到报错优先切美/日。" }
    ],
    relatedLinks: [
      { label: "AI 服务适用机场推荐", path: "recommend/ai/index.html" },
      { label: "DNS 泄露检测与修复教程", path: "guides/dns-leak-check-fix/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "cursor-windsurf-ide-proxy",
    title: "AI 编程 IDE（Cursor / Windsurf / Copilot）代理稳定配置要点",
    h1: "Cursor / Windsurf / Copilot 等 AI IDE 代理配置指南",
    description: "解决 AI 代码编辑器自动补全卡顿、对话断流或登录回调失败的问题，给出 TUN 模式与 HTTP/2 兼容性建议。",
    category: "AI 专题",
    quickAnswer: "Cursor 与 Windsurf 等基于 Electron/VS Code 的 AI IDE 对流式长连接和 HTTP/2 极敏感，建议开启客户端 **TUN 虚拟网卡模式**，并在 IDE 设置中保持 `http.proxySupport` 默认或设为 `on`，同时避免使用高丢包节点。",
    s1h: "一、为什么代码补全经常转圈或报 Connection Failed",
    s1p: [
      "AI IDE 在编辑过程中会高频向云端发送上下文补全请求，一旦遇到晚高峰丢包或 HTTP 代理池不支持长连接，就会频繁报连接重置错误。"
    ],
    s2h: "二、开启 TUN 模式接管底层网络",
    s2p: [
      "在 Windows/macOS 上为 Clash Verge Rev 开启 TUN 模式，能让 IDE 内部的语言服务器（LSP）、终端插件与扩展市场同时稳定走指定分流节点。"
    ],
    s3h: "三、节点地区与协议选择",
    s3p: [
      "优先选用日本、新加坡或美西低抖动专线节点（避免香港导致内部调用受限 API 报错），协议优先 VLESS 或 Trojan。"
    ],
    faqs: [
      { q: "在 Cursor 设置里手动填了 `http.proxy` 还是报错怎么办？", a: "可尝试关闭 IDE 内的 `http.proxyStrictSSL` 或清空手动代理改用 Clash TUN 模式全局接管。" }
    ],
    relatedLinks: [
      { label: "Windows Clash 开启 TUN 模式教程", path: "guides/windows-clash-tun-mode/index.html" },
      { label: "Git HTTPS 与 SSH 代理教程", path: "guides/git-ssh-proxy-setup/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "perplexity-grok-nodes-guide",
    title: "Perplexity 与 Grok 海外 AI 搜索对节点纯净度的要求",
    h1: "Perplexity 与 Grok 对 VPN 节点纯净度要求解析",
    description: "分析 Perplexity 弹出 Cloudflare 盾牌及 X/Grok 账号访问异常背后的 IP 信誉问题及应对方案。",
    category: "AI 专题",
    quickAnswer: "Perplexity 全站依托 Cloudflare 强风控保护，若节点出口 IP 被大量自动化爬虫滥用，会频繁弹出 Turnstile 验证；切换至人数较少的中高端专线或冷门地区干净节点即可显著缓解。",
    s1h: "一、为什么有的节点打开 Perplexity 秒进，有的却一直转圈验证",
    s1p: [
      "区别不在带宽大小，而在当前节点出口 IP 的信誉分（IP Reputation）。百人千人共享的廉价热门节点容易被安全防火墙标记为高风险数据中心流量。"
    ],
    s2h: "二、应对 Cloudflare 拦截的实用办法",
    s2p: [
      "1）手动切换到同一机场内的日本、台湾或欧洲冷门节点（往往比热门美西/新加坡节点干净）；2）启用客户端内置防 DNS 泄露，避免 IP 与 DNS 地区不匹配。"
    ],
    s3h: "三、搭配高质量专线节点",
    s3p: [
      "带有双 ISP 原生落地定位的机场套餐在应对这类风控时通常表现更从容。"
    ],
    faqs: [
      { q: "为什么用美国节点看 YouTube 很快但 Perplexity 拦截？", a: "流媒体看重带宽，AI 与搜索风控看重 IP 纯净度，两者并非同一评价指标。" }
    ],
    relatedLinks: [
      { label: "原生 IP 与流媒体解锁词条", path: "glossary/native-ip-unlock/index.html" },
      { label: "AI 网站频繁人机验证排查", path: "blog/cloudflare-turnstile-captcha-loop/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "cloudflare-turnstile-captcha-loop",
    title: "访问 AI 网站频繁出现人机验证循环的节点原因与解决",
    h1: "访问海外网站频繁触发人机验证（Captcha）的原因与缓解",
    description: "解释 Cloudflare Turnstile 验证打转或无法通过的网络原因，提供节点切换、IPv6 关闭与浏览器检查方案。",
    category: "AI 专题",
    quickAnswer: "人机验证死循环通常源于：1）当前出口 IP 信誉过低；2）浏览器代理与系统 IPv6 双栈混跑导致同一会话 IPv4/IPv6 来回变化；3）拦截脚本误杀验证资源。尝试切换冷门干净节点并关闭客户端或系统的冗余 IPv6 往往能立竿见影。",
    s1h: "一、双栈 IPv4/IPv6 导致会话指纹分裂",
    s1p: [
      "部分宽带开启了本地 IPv6，但机场节点未妥善接管或本身不支持 IPv6 分流，导致网页请求一会走本地 IPv6、一会走代理 IPv4，安全系统会立即判定为异常攻击。"
    ],
    s2h: "二、广告屏蔽插件误伤验证脚本",
    s2p: [
      "过激的去广告规则可能拦截 Turnstile 验证域名。排查时可临时关闭广告过滤规则或用无痕模式测试。"
    ],
    s3h: "三、切换更干净的落地出口",
    s3p: [
      "避开拥挤的公共免费线路和热门共享入口，换用欧洲、日本或美西干净节点。"
    ],
    faqs: [
      { q: "改系统时间也会影响人机验证吗？", a: "会的，系统时间偏差过大会导致验证令牌校验直接失败。" }
    ],
    relatedLinks: [
      { label: "开启 IPv6 后代理异常排查", path: "blog/ip-v4-vs-ipv6-proxy-nodes/index.html" },
      { label: "DNS 泄露检测与修复教程", path: "guides/dns-leak-check-fix/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "chatgpt-hk-node-blocked-fix",
    title: "为什么用香港节点打不开 ChatGPT？一键规则分流方案",
    h1: "香港节点打不开 ChatGPT 的原因与自动分流方案",
    description: "说明 OpenAI 地区封锁政策下香港节点被拒的原因，并给出不需要来回手动切换节点的 Clash 分流办法。",
    category: "AI 专题",
    quickAnswer: "OpenAI 官方未向中国香港地区开放服务，所以无论香港节点多快多贵都会被拦截。最佳做法是日常网页走香港保持低延迟，同时在客户端启用 AI 分流策略组让 OpenAI 自动走日本、新加坡或美国节点。",
    s1h: "一、手动切来切去的痛点",
    s1p: [
      "如果每次用 ChatGPT 都要把全局代理切到美国，刷完 AI 再切回香港看视频，不仅操作繁琐，还容易导致正在登录的其他应用 IP 跳变。"
    ],
    s2h: "二、现代机场订阅内置的分流组",
    s2p: [
      "目前绝大多数主流机场的 Clash 订阅已内置 `🤖 OpenAI / AI` 独立策略组，你只需在该组里选定一个美国或日本节点，主分组依然可以放心停留在香港。"
    ],
    s3h: "三、如果订阅里没有 AI 分组怎么办",
    s3p: [
      "可以参考本站 Clash Verge Rev 覆写教程，用 4 行前置规则自己建一个永久 AI 分流规则。"
    ],
    faqs: [
      { q: "香港节点不能开 ChatGPT，那台湾节点可以吗？", a: "台湾在支持范围内，但相比之下日本、新加坡与美国节点在各大机场的数量和稳定度通常更充足。" }
    ],
    relatedLinks: [
      { label: "Clash 自定义覆写固定 AI 节点教程", path: "guides/clash-custom-rules-override/index.html" },
      { label: "香港节点优缺点全面解析", path: "blog/hong-kong-nodes-pros-cons/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "ai-api-terminal-proxy-fix",
    title: "本地脚本调用海外大模型 API 超时或 SSL 报错排查",
    h1: "Python / Node 脚本调用海外 AI API 代理报错排查",
    description: "解决使用 OpenAI SDK、Anthropic SDK 或 LangChain 时遇到的 ProxyError、SSLEOFError 与连接超时问题。",
    category: "AI 专题",
    quickAnswer: "脚本调 API 常见错误两大根源：1）使用了不支持的 `https://127.0.0.1` 代理前缀（本地代理应写 `http://127.0.0.1:端口`）；2）使用了带 `socks5://` 协议但未安装 `socksio`/`pysocks` 依赖的 Python 环境。",
    s1h: "一、看清 HTTP 代理与 HTTPS 目标的区别",
    s1p: [
      "本地 Clash 或 v2rayN 监听的是明文 HTTP/SOCKS 端口，因此 `HTTPS_PROXY` 变量的值必须以 `http://127.0.0.1:7897` 开头，而不是 `https://127.0.0.1:7897`，否则客户端会尝试与本地端口做 TLS 握手从而触发 `SSLEOFError`。"
    ],
    s2h: "二、Python httpx / requests 的 SOCKS 依赖坑",
    s2p: [
      "若环境变量里只设置了 `all_proxy=socks5://...`，部分版本的 `httpx`（OpenAI 官方库底层）会报错要求安装 `httpx[socks]`。最省事的做法是明确提供 `HTTP_PROXY` 和 `HTTPS_PROXY` 走 `http://` 本地混合端口。"
    ],
    s3h: "三、更省心的 TUN 全局方案",
    s3p: [
      "在开发机直接开启 Clash Verge Rev TUN 模式，可以彻底省去各种语言 SDK 各自解析代理环境变量的兼容差异。"
    ],
    faqs: [
      { q: "为什么终端 `curl` 能通，Python 脚本却超时？", a: "检查是否在 IDE 内部调试终端启动脚本，部分 IDE 终端未继承系统全局环境，需在代码或运行配置内显式传入代理。" }
    ],
    relatedLinks: [
      { label: "Python pip/uv 与脚本代理教程", path: "guides/python-pip-conda-proxy/index.html" },
      { label: "Node.js npm/pnpm 代理教程", path: "guides/nodejs-npm-pnpm-proxy/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "midjourney-discord-proxy-guide",
    title: "Discord 与 Midjourney 高频加载图片时的节点带宽选择",
    h1: "Discord 与 Midjourney 节点带宽与稳定性选购指南",
    description: "分析使用 Discord 语音、频道图片预览及 Midjourney 频繁刷新高清大图时，对机场端口带宽和流量的要求。",
    category: "AI 专题",
    quickAnswer: "Discord 语音通话与 Midjourney 四宫格高清图预览要求同时兼顾低延迟（UDP/WebSocket）和 500 Mbps 以上充裕带宽；同时建议选择月流量 150GB 以上套餐，避免刷图太快耗尽配额。",
    s1h: "一、为什么 Discord 语音总断或图片转圈",
    s1p: [
      "Discord 语音依赖稳定的 UDP 或 WebRTC 连接，如果只开了浏览器 HTTP 系统代理，桌面版 Discord 语音通道经常无法连通，必须在客户端启用 **TUN 模式**。"
    ],
    s2h: "二、适合的地区与线路",
    s2p: [
      "美西节点距离 Discord 核心服务器更近，香港/日本节点则能减少国内出海延迟；IPLC/IEPL 专线在晚高峰看高清图片流时加载更干脆。"
    ],
    s3h: "三、推荐配置门槛",
    s3p: [
      "建议端口在 500 Mbps 以上、月流量 150GB 以上，例如微风网络、飞猫云、隐形人或闪跃的常规及进阶档位。"
    ],
    faqs: [
      { q: "Discord 网页版能用但桌面客户端一直转圈怎么办？", a: "在 Clash Verge Rev 安装服务模式并开启 TUN 虚拟网卡模式即可接管桌面客户端。" }
    ],
    relatedLinks: [
      { label: "Windows Clash 开启 TUN 模式教程", path: "guides/windows-clash-tun-mode/index.html" },
      { label: "AI 服务适用机场推荐", path: "recommend/ai/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "academic-research-google-scholar",
    title: "科研与高校用户访问 Google Scholar、arXiv 与 IEEE 节点指南",
    h1: "科研用户访问 Google Scholar 与海外学术库节点指南",
    description: "解决高校科研人员检索 Google Scholar（谷歌学术）频繁出现验证码或 PDF 文献下载缓慢的问题。",
    category: "生产力专题",
    quickAnswer: "Google Scholar 对共享机房 IP 的批量抓取极其敏感。科研用户应避开过度拥挤的免费/低价共享节点，优先选用支持欧洲/日本/美国清洁出口的专线机场，并开启校内资源直连分流。",
    s1h: "一、为什么谷歌学术比普通 Google 搜索更容易弹验证码",
    s1p: [
      "大量爬虫与文献批量工具常通过公共代理抓取学术数据，导致热门美国节点 IP 在 Scholar 上被临时限流。切换至欧洲（德国/英国）或冷门日本节点往往能迅速恢复直出。"
    ],
    s2h: "二、校园网内网论文库不要走代理",
    s2p: [
      "高校内部购买了 IEEE、Springer、ScienceDirect 或知网的校内 IP 权限时，如果误走海外代理反而会失去校园网免费下载全文权限，务必保持 `Rule` 分流模式并把校内认证域名设在直连列表。"
    ],
    s3h: "三、预算与流量建议",
    s3p: [
      "纯查文献每月消耗流量通常在 20–60GB 之间，选择轻中度经济套餐或按量不限时即可。"
    ],
    faqs: [
      { q: "在学校用了代理后 IEEE 要求我付费下载 PDF 怎么办？", a: "将客户端切换为 Rule 模式并确认 IEEE/Springer 域名在直连规则中，通过校园网 IP 直接认证下载。" }
    ],
    relatedLinks: [
      { label: "学生党 ¥10–¥20 预算选梯子指南", path: "blog/student-budget-airport-guide/index.html" },
      { label: "欧洲德国/英国节点适用场景", path: "blog/europe-de-uk-nodes-guide/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "remote-work-zoom-slack-nodes",
    title: "远程办公使用 Slack、Notion、Figma 与 Zoom 的低抖动线路选择",
    h1: "远程办公（Slack / Notion / Figma / Zoom）节点选购要点",
    description: "针对跨国远程团队与设计师，分析实时协作软件与高清视频会议对线路抖动（Jitter）和丢包率的要求。",
    category: "生产力专题",
    quickAnswer: "远程办公与常规看剧不同，视频会议和 Figma 多人画布实时同步无法依靠本地“预先缓冲”，哪怕 2% 的晚高峰丢包都会导致语音卡顿断续，因此优先选择 IPLC/IEPL 专线架构与高稳定性机场，并配备按量备用。",
    s1h: "一、视频会议与协同白板的底层网络需求",
    s1p: [
      "Zoom、Google Meet 与 Teams 对双向小包传输和低 Jitter（抖动）极其敏感；Notion 与 Figma 在打开大型协同文档时需要维持稳定的 WebSocket 长连接。"
    ],
    s2h: "二、客户端与分流建议",
    s2p: [
      "桌面端会议软件强烈建议开启 **TUN 模式** 接管 UDP 媒体流；如果不希望国内团队会议走代理绕远，可在分流中让国内通信域名直连。"
    ],
    s3h: "三、办公人群推荐档位",
    s3p: [
      "工作刚需建议考察 ¥19–¥30 以上的专线主力（如无忧、暮光、跨界、隐形人、灵猫、浪网等），同时预备飞V不限时流量包防断会。"
    ],
    faqs: [
      { q: "Zoom 开会卡顿一定是机场问题吗？", a: "也有可能是 Wi-Fi 信道干扰或上传带宽不足（居家宽带上传通常仅 30–50Mbps），开重要会议建议插网线并关闭家里大流量下载。" }
    ],
    relatedLinks: [
      { label: "稳定性优先机场推荐", path: "recommend/stable/index.html" },
      { label: "高端 IEPL/IPLC 专线机场推荐", path: "recommend/premium/index.html" }
    ]
  }),
  makeSimpleArticle({
    slug: "cross-border-github-dev-guide",
    title: "程序员高频访问 GitHub、npm 与海外文档的稳定代理方案",
    h1: "程序员高频访问 GitHub 与海外开发生态代理配置指南",
    description: "整合 Git、Docker、npm、pip 与 IDE 的完整代理工作流，帮开发者彻底告别克隆超时和依赖下载失败。",
    category: "生产力专题",
    quickAnswer: "开发者在日常编码中最省心的组合是「Clash Verge Rev / Stash 开启 TUN 模式 + Git 针对 GitHub 精准代理 + 100GB 以上稳健月付机场」。这样终端命令行、IDE、Docker 和浏览器全部一套规则搞定。",
    s1h: "一、为什么开发者不能只靠浏览器扩展插件",
    s1p: [
      "浏览器代理插件（如 SwitchyOmega）只作用于浏览器自身，终端里的 `git clone`、`docker pull`、`cargo build` 和 `npm install` 完全无法受益，因此必须使用系统级桌面代理客户端。"
    ],
    s2h: "二、避开国内镜像源缓存滞后问题",
    s2p: [
      "第三方镜像源偶尔存在同步延迟或被污染风险，拥有稳定高速代理后，直接连接官方 GitHub Releases、PyPI 与 npmjs 拉取最新版源码和依赖更加安全可靠。"
    ],
    s3h: "三、开发者专属教程入口",
    s3p: [
      "本站教程中心已为 Git、Docker、Python pip/uv/conda 及 Node.js npm/pnpm 分别整理了可直接复制的命令行配置步骤。"
    ],
    faqs: [
      { q: "拉取 GitHub 大仓库很耗机场流量吗？", a: "普通源码仓库仅几 MB 到几十 MB，但拉取大型 Docker 镜像或 AI 模型权重可能达数 GB，留意套餐剩余流量即可。" }
    ],
    relatedLinks: [
      { label: "Git HTTPS 与 SSH 代理教程", path: "guides/git-ssh-proxy-setup/index.html" },
      { label: "Docker 拉取海外镜像代理教程", path: "guides/docker-proxy-config/index.html" }
    ]
  })
];
