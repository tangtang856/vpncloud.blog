import type { GuideItem } from "./types.ts";

export const extraGuides: GuideItem[] = [
  {
    slug: "windows-v2rayn-setup",
    osName: "Windows",
    title: "Windows v2rayN 客户端详细安装与内核切换教程",
    h1: "Windows v2rayN 配置与内核管理教程",
    description: "手把手讲解 Windows 端 v2rayN 客户端下载、Xray/sing-box 核心切换、订阅导入以及绕过大陆路由配置。",
    clients: ["v2rayN", "Xray-core", "sing-box"],
    publishedAt: "2026-11-30",
    updatedAt: "2026-12-02",
    quickAnswer: "下载带内核的 v2rayN-With-Core 压缩包解压至非中文目录，在「订阅分组」添加机场通用订阅 URL 并更新，最后在底部状态栏开启「自动配置系统代理」与「绕过大陆」路由即可。",
    steps: [
      { title: "1. 下载完整版压缩包并解压", detail: "前往 GitHub 2dust/v2rayN Releases 页面下载包含完整核心的 `v2rayN-windows-64-SelfContained.zip` 或 `With-Core` 版本，解压到如 `D:\\Tools\\v2rayN` 的纯英文路径。" },
      { title: "2. 导入机场通用订阅链接", detail: "点击顶部菜单「订阅分组」→「订阅分组设置」→「添加」，粘贴机场后台的通用订阅地址，保存后点击「订阅分组」→「更新全部订阅（不通过代理）」。" },
      { title: "3. 选择或切换代理内核", detail: "如果机场包含 Hysteria 2 或 VLESS Reality 节点，可在节点列表确认 core 类型，或在「设置 → 参数设置 → Core 类型设置」中将默认内核切换为 Xray 或 sing-box。" },
      { title: "4. 配置路由与开启系统代理", detail: "在主界面底部将「路由」切换为「绕过大陆（Bypass mainland）」，并将「系统代理」设为「自动配置系统代理」。" }
    ],
    tips: [
      "若软件启动闪退，请确认系统已安装 .NET 8 Desktop Runtime 或直接使用 SelfContained 自包含版。",
      "批量测速可全选节点后按 Ctrl+R 执行「真连接延迟测试」，避免只看 TCP Ping 产生误判。"
    ],
    relatedGlossary: [
      { label: "Trojan / VLESS / Shadowsocks 协议解析", path: "glossary/trojan-vless-ss/index.html" },
      { label: "订阅链接导入与分流基础教程", path: "guides/subscription-setup/index.html" }
    ]
  },
  {
    slug: "windows-clash-tun-mode",
    osName: "Windows",
    title: "Windows Clash 虚拟网卡（TUN 模式）开启与游戏/客户端接管教程",
    h1: "Windows Clash Verge Rev 开启 TUN 虚拟网卡教程",
    description: "解决开启系统代理后 Discord、Steam、终端或游戏仍无法走代理的问题，详细演示服务模式安装与 TUN 接管。",
    clients: ["Clash Verge Rev", "Mihomo"],
    publishedAt: "2026-11-30",
    updatedAt: "2026-12-02",
    quickAnswer: "Windows 上只有安装并激活「服务模式（Service Mode）」后才能无权限报错地开启 TUN 模式。开启 TUN 后建议同步关闭「系统代理」，避免双重端口冲突。",
    steps: [
      { title: "1. 安装 Clash Verge 服务模式", detail: "打开 Clash Verge Rev 的「设置（Settings）」页面，找到「服务模式（Service Mode）」右侧的齿轮或安装按钮，点击 Install 并在 UAC 弹窗中点击允许。" },
      { title: "2. 启用虚拟网卡（TUN 模式）", detail: "确认服务模式状态变为绿色「Active」后，打开「TUN 模式」开关，此时系统网络适配器中会出现名为 Meta 的虚拟网卡。" },
      { title: "3. 调整堆栈与 DNS 配置", detail: "在 TUN 设置中将堆栈（Stack）默认保持为 `Mixed` 或 `System`，并确保配置内已启用 `dns.enable: true` 与 `fake-ip` 或 `redir-host` 解析。" },
      { title: "4. 验证终端与桌面软件连通性", detail: "打开 PowerShell 执行 `curl.exe -I https://www.google.com` 或直接启动 Discord，确认非浏览器流量已正常走分流规则。" }
    ],
    tips: [
      "同时开启 TUN 模式与国内网游加速器时容易发生路由抢占，玩国服游戏前建议暂时关闭 TUN。",
      "开启 TUN 模式后无需再同时开启 HTTP 系统代理，减少浏览器代理端口异常概率。"
    ],
    relatedGlossary: [
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" },
      { label: "Windows 客户端配置总览", path: "guides/windows/index.html" }
    ]
  },
  {
    slug: "windows-nekoray-setup",
    osName: "Windows",
    title: "Windows NekoRay / NekoBox 客户端配置与 sing-box 内核使用指南",
    h1: "Windows NekoBox 客户端配置教程",
    description: "介绍轻量开源多协议客户端 NekoBox for PC 的订阅管理、sing-box 内核开启与 TUN 分流操作步骤。",
    clients: ["NekoBox", "NekoRay", "sing-box"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "NekoBox 基于 sing-box 内核，对 VLESS Reality、Hysteria 2 与 TUIC 等新协议兼容极好；只需在「分组」导入机场订阅 URL，选中节点按回车激活并勾选「系统代理」或「VPN 模式」即可。",
    steps: [
      { title: "1. 获取与解压 NekoBox", detail: "从 GitHub 官方开源仓库下载 Windows 64 位压缩包，解压至纯英文目录后右键以常规权限或管理员权限（需 TUN 时）启动 `nekobox.exe`。" },
      { title: "2. 添加机场订阅分组", detail: "点击「首选项 → 分组 → 新建分组」，类型选择「订阅」，将机场面板的通用订阅 URL 填入，保存后点击「更新订阅」。" },
      { title: "3. 批量测试节点真连接", detail: "选中分组内所有节点，右键选择「当前分组 → 测试 → URL Test」，按延迟排序选择可用低延迟节点。" },
      { title: "4. 启用系统代理或 VPN（TUN）", detail: "顶部勾选「系统代理」即可让浏览器走代理；若需全局虚拟网卡接管，以管理员身份运行软件并勾选「VPN 模式」。" }
    ],
    tips: [
      "NekoBox 支持将单个节点导出为本地 SOCKS5 端口，方便爬虫或特定软件单独调用。",
      "若遇到部分机场仅提供 Clash YAML 订阅，可在 NekoBox 更新订阅时确认其是否支持自动解析，或向机场获取通用/sing-box 订阅。"
    ],
    relatedGlossary: [
      { label: "Trojan / VLESS / Shadowsocks 协议解析", path: "glossary/trojan-vless-ss/index.html" },
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  },
  {
    slug: "android-v2rayng-setup",
    osName: "Android",
    title: "Android v2rayNG 分应用代理与自定义路由规则设置教程",
    h1: "Android v2rayNG 进阶配置与分应用代理教程",
    description: "演示安卓手机使用 v2rayNG 导入机场订阅、开启绕过局域网与大陆、以及设置微信/银行 App 绕过代理的方法。",
    clients: ["v2rayNG"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "v2rayNG 是安卓端极省电的开源客户端。在「设置 → 分应用代理」勾选仅绕过国内银行与本地应用，并将路由模式设为「绕过局域网及中国大陆地址」，即可兼顾速度与续航。",
    steps: [
      { title: "1. 添加并更新机场订阅", detail: "打开 v2rayNG 左上角菜单 →「订阅分组设置」→ 右上角「+」，输入备注名称与机场通用订阅地址，返回主界面点击右上角「⋮」→「更新订阅」。" },
      { title: "2. 测试节点真实延迟", detail: "点击右上角「⋮」→「测试全部配置真连接」，等待测试完成后选取延时较低（非 -1）的节点点击选中。" },
      { title: "3. 设置中国大陆绕过路由", detail: "进入「设置 → 路由设置 → 预定义规则」，选择「绕过局域网及大陆」，确保国内网页与 App 不消耗机场流量。" },
      { title: "4. 配置分应用代理白名单", detail: "在「设置」中开启「分应用代理」，勾选「绕过模式」并勾选支付宝、手机银行及国内视频软件，避免金融风控或加载变慢。" }
    ],
    tips: [
      "新版 v2rayNG 已内置 Xray 核心，原生支持 VLESS Reality 与 Hysteria 2 节点。",
      "若手机切换 Wi-Fi 与 5G 后偶尔断网，可在设置中开启「启用本地 DNS」或手动关闭再重开右下角连接按钮。"
    ],
    relatedGlossary: [
      { label: "Android 客户端基础配置", path: "guides/android/index.html" },
      { label: "节点流量倍率（Multiplier）详解", path: "glossary/traffic-multiplier/index.html" }
    ]
  },
  {
    slug: "android-singbox-setup",
    osName: "Android",
    title: "Android sing-box 官方客户端配置导入与电池优化设置",
    h1: "Android sing-box 客户端配置指南",
    description: "讲解安卓平台使用官方 sing-box（SFA）导入机场 sing-box 订阅配置、切换出站节点组与防杀后台设置。",
    clients: ["sing-box for Android (SFA)"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "如果你的机场面板直接提供「sing-box 订阅链接」，在安卓端使用官方 sing-box（SFA）性能与内存占用极佳；导入时在 Profiles 选择 Remote 类型粘贴链接即可。",
    steps: [
      { title: "1. 安装官方 SFA 客户端", detail: "通过 Google Play 或 GitHub SagerNet/sing-box Releases 下载最新 Android APK 安装。" },
      { title: "2. 导入远程 Remote 订阅", detail: "切换到「Profiles」标签页点击「New Profile」，Type 选择「Remote」，填入机场提供的 sing-box 专属订阅 URL，并设置 Auto Update 间隔（如 1440 分钟）。" },
      { title: "3. 启动并切换节点分组", detail: "回到「Dashboard」选中刚才建立的 Profile，点击「Start」授权系统 VPN 连接；随后可在「Groups」标签页展开国家分组切换单节点。" },
      { title: "4. 关闭系统省电限制", detail: "在手机「应用管理 → sing-box → 耗电管理」设为允许后台高耗电/无限制，防止息屏断流。" }
    ],
    tips: [
      "sing-box 严格要求标准 JSON 配置文件，切勿直接将 Clash YAML 链接粘贴进 SFA。",
      "如机场暂未提供 sing-box 订阅，建议优先使用 Clash Meta for Android 或 v2rayNG。"
    ],
    relatedGlossary: [
      { label: "Trojan / VLESS / Shadowsocks 协议解析", path: "glossary/trojan-vless-ss/index.html" },
      { label: "订阅链接导入与分流基础教程", path: "guides/subscription-setup/index.html" }
    ]
  },
  {
    slug: "android-surfboard-setup",
    osName: "Android",
    title: "Android Surfboard 客户端规则托管与节点测速教程",
    h1: "Android Surfboard 代理客户端配置教程",
    description: "演示安卓端轻量级 Surge 兼容客户端 Surfboard 导入机场订阅、节点分组测速与自动分流设置。",
    clients: ["Surfboard"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "Surfboard 界面简洁且兼容 Surge 配置格式，非常适合喜欢干净 UI 的安卓用户；只需从机场复制 Surge 订阅链接导入「配置」即可使用。",
    steps: [
      { title: "1. 获取机场 Surge 订阅地址", detail: "登录机场面板，复制标注为 Surge（或通用托管）的订阅 URL。" },
      { title: "2. 从 URL 导入配置文件", detail: "打开 Surfboard，进入「配置」页面点击右下角「+」→「从 URL 导入」，粘贴链接等待下载完成。" },
      { title: "3. 启动连接并切换策略组", detail: "回到首页点击右下角启动按钮开启 VPN 隧道，随后在「代理」页面点击测速图标挑选延迟最低的节点。" },
      { title: "4. 检查出站模式为「规则模式」", detail: "确保顶栏或仪表盘的出站模式处于「规则模式（Rule-based）」，以保证国内网站直连高速访问。" }
    ],
    tips: [
      "若你的机场未提供 Surge 格式或包含 VLESS Reality 节点，Surfboard 可能不支持，此时请换用 Clash Meta 或 v2rayNG。"
    ],
    relatedGlossary: [
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  },
  {
    slug: "ios-stash-rule-setup",
    osName: "iOS",
    title: "iOS Stash 规则覆写、策略组切换与 iCloud 同步教程",
    h1: "iOS Stash 客户端进阶配置与规则覆写教程",
    description: "讲解苹果 iPhone/iPad 上 Stash 客户端导入 Clash 订阅、使用覆写（Override）锁定 ChatGPT 节点与开启 iCloud 同步。",
    clients: ["Stash"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "Stash 是 iOS 端原生兼容 Clash 配置文件的旗舰客户端。导入机场 Clash 订阅后，可以通过「覆写（Override）」功能在不破坏原订阅更新的前提下自定义 AI 分流规则。",
    steps: [
      { title: "1. 下载 Clash 订阅至 Stash", detail: "在机场面板点击复制 Clash 订阅链接，打开 Stash →「设置 → 配置文件 → 从 URL 下载」，等待解析完成并激活。" },
      { title: "2. 切换节点与运行模式", detail: "回到首页确认模式为「规则模式」，进入「策略组」点击测速图标，为香港日常组和 AI 专用组分别挑选稳定节点。" },
      { title: "3. 添加规则覆写（可选）", detail: "若希望强制让 `openai.com` 或 `claude.ai` 走指定美国节点，可在「覆写」中新建本地覆写规则并关联到当前配置文件。" },
      { title: "4. 开启后台保活与 按需连接", detail: "在「设置 → 按需连接」启用自动重连规则，可在切换到蜂窝网络或重启手机后自动恢复连接。" }
    ],
    tips: [
      "Stash 原生支持 Mihomo（Clash.Meta）的 VLESS Reality 与 Hysteria 2 协议。",
      "若你在 Mac 端也购买了 Stash for Mac，开启 iCloud 同步即可自动共享配置文件。"
    ],
    relatedGlossary: [
      { label: "iOS 客户端基础教程", path: "guides/ios/index.html" },
      { label: "原生 IP 与流媒体解锁原理解析", path: "glossary/native-ip-unlock/index.html" }
    ]
  },
  {
    slug: "ios-quantumult-x-setup",
    osName: "iOS",
    title: "iOS Quantumult X 分流规则与重写基础入门教程",
    h1: "iOS Quantumult X（圈 X）入门配置教程",
    description: "详细说明 iPhone 用户如何在 Quantumult X 中添加机场节点订阅（Resource）、配置基础分流策略并解决常见超时报错。",
    clients: ["Quantumult X"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "Quantumult X 导入机场需复制「Quantumult X 专属订阅」或通用资源链接，在底部风车图标进入「节点 → 引用（订阅）」粘贴并更新，同时保持底部主开关处于「规则分流」模式。",
    steps: [
      { title: "1. 复制 Quantumult X 订阅链接", detail: "在机场后台找到「Quantumult X 订阅」地址（注意不要直接复制 Clash YAML 链接）。" },
      { title: "2. 添加节点订阅资源", detail: "打开圈 X 点击右下角风车进入设置，找到「节点 → 引用（订阅）」点击右上角「+」，粘贴 URL 并在标签填写机场名称后点击保存更新。" },
      { title: "3. 开启分流模式与测试延迟", detail: "返回首页长按底部中间分流图标确认处于「规则分流（蓝色三叉图标）」，在节点列表中点击测速挑选节点。" },
      { title: "4. 打开右上角主开关连接", detail: "首次开启需允许添加 iOS VPN 配置并输入锁屏密码，随后即可按分流规则正常访问海外站点。" }
    ],
    tips: [
      "如果订阅导入后列表为空，多半是复制了 Clash YAML 格式而非节点 URI/QX 订阅，请检查机场面板按钮。",
      "圈 X 长期不更新部分新协议（如部分 VLESS Reality 参数），若遇节点不显示可改用 Shadowrocket 或 Stash。"
    ],
    relatedGlossary: [
      { label: "订阅链接导入与分流基础教程", path: "guides/subscription-setup/index.html" }
    ]
  },
  {
    slug: "ios-loon-setup",
    osName: "iOS",
    title: "iOS Loon 代理客户端订阅导入与插件分流教程",
    h1: "iOS Loon 客户端配置与插件管理教程",
    description: "介绍苹果 iOS 客户端 Loon 添加节点订阅、设置策略组图标与安装常用去广告/流媒体分流插件的完整步骤。",
    clients: ["Loon"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "Loon 既支持直接导入单条订阅链接，也支持通过一键配置 URL（Loon 托管配置）同时获取节点与分流规则；日常保持运行模式为「自动分流」即可。",
    steps: [
      { title: "1. 导入节点或托管配置", detail: "在机场面板复制 Loon 订阅链接（或通用节点订阅）。打开 Loon →「节点 → 节点订阅 → +」，粘贴订阅 URL 并点击更新。" },
      { title: "2. 确认分流规则已加载", detail: "进入「分流」页面检查是否包含国内直连（DIRECT）与海外代理（PROXY）规则；若仅有节点无规则，建议导入基础分流规则配置。" },
      { title: "3. 在首页开启 VPN 开关", detail: "回到「仪表盘」将运行模式选为「自动分流」，打开顶部连接开关并授予系统 VPN 权限。" },
      { title: "4. 节点测速与切换", detail: "点击「节点」或「策略组」右侧测速按钮，选取响应稳定的区域节点。" }
    ],
    tips: [
      "Loon 的插件机制（Plugin）功能强大，但只建议从可信开源仓库安装精简规则插件，避免引入不明脚本影响稳定性。"
    ],
    relatedGlossary: [
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  },
  {
    slug: "ios-singbox-setup",
    osName: "iOS",
    title: "iOS sing-box 客户端免费配置导入图文指南",
    h1: "iOS 免费开源客户端 sing-box（SFI）使用教程",
    description: "不想花钱买付费软件？演示如何在非国区 App Store 免费下载官方 sing-box for iOS 并导入机场 JSON 订阅。",
    clients: ["sing-box for iOS (SFI)"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "官方 sing-box（SFI）在海外 App Store 免费上架且完全开源无广告；只要你的机场面板提供「sing-box 订阅链接」，无需购买小火箭也能直接在 iPhone 上稳定使用。",
    steps: [
      { title: "1. 使用海外 Apple ID 免费下载 sing-box", detail: "在 App Store 切换为美区/港区等海外 Apple ID，搜索并下载官方 `sing-box VT`（SFI）。" },
      { title: "2. 复制机场 sing-box 订阅链接", detail: "登录机场用户后台，选择「复制 sing-box 订阅」（JSON 格式配置文件地址）。" },
      { title: "3. 创建 Remote Profile", detail: "打开 sing-box →「Profiles」→「New Profile」，Type 选「Remote」，填写名称和 URL 并保存。" },
      { title: "4. 启用连接并测试分组", detail: "回到首页打开「Enabled」开关允许系统添加 VPN 配置，随后可在「Groups」中自由切换香港、日本、美国等节点。" }
    ],
    tips: [
      "如果机场面板尚未提供 sing-box 格式链接，iOS 用户仍建议购买 Shadowrocket 以获得最广泛的通用兼容。"
    ],
    relatedGlossary: [
      { label: "iOS 客户端基础教程", path: "guides/ios/index.html" }
    ]
  },
  {
    slug: "macos-surge-setup",
    osName: "macOS",
    title: "macOS Surge 增强模式、网关模式与策略组配置指南",
    h1: "macOS Surge 桌面端配置与网关模式教程",
    description: "详解 Mac 上专业网络工具 Surge 导入托管配置、开启增强模式接管终端、以及作为局域网网关（Gateway）的设置方法。",
    clients: ["Surge for Mac"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "Surge for Mac 导入机场提供的 Surge 托管配置 URL 后，打开菜单栏「设置为系统代理」与「增强模式（Enhanced Mode）」即可无缝接管浏览器与命令行全部流量。",
    steps: [
      { title: "1. 从 URL 下载托管配置", detail: "点击顶部菜单栏 Surge 图标 →「配置 → 从 URL 下载配置」，粘贴机场提供的 Surge 订阅链接。" },
      { title: "2. 切换到「规则判定」出站模式", detail: "确保出站模式为「规则判定（Rule-based Proxy）」，让国内域名自动直连。" },
      { title: "3. 开启系统代理与增强模式", detail: "浏览器使用直接勾选「设置为系统代理」；若使用 Docker、终端 CLI 或虚拟机，再勾选「增强模式」并按提示授权 helper 工具。" },
      { title: "4. 局域网网关共享（可选）", detail: "在 Surge 网关设置开启 DHCP 或静态网关后，同一 Wi-Fi 下的 Apple TV 或游戏主机可直接将 Mac IP 设为网关实现加速。" }
    ],
    tips: [
      "Surge 需购买正版授权；若追求免费开源替代，Mac 端优先推荐 Clash Verge Rev。"
    ],
    relatedGlossary: [
      { label: "macOS 客户端基础教程", path: "guides/macos/index.html" }
    ]
  },
  {
    slug: "macos-stash-setup",
    osName: "macOS",
    title: "macOS Stash 客户端 Apple Silicon 原生运行与系统代理设置",
    h1: "macOS Stash 桌面客户端配置教程",
    description: "介绍 Apple Silicon（M1–M4）与 Intel Mac 使用 Stash for Mac 直接兼容 Clash 订阅、开启 TUN 与状态栏快捷切换的步骤。",
    clients: ["Stash for Mac"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "Stash for Mac 原生基于 SwiftUI 开发且完全兼容 Clash 配置文件，适合同时拥有 iPhone Stash 并希望跨设备无缝同步规则的苹果生态用户。",
    steps: [
      { title: "1. 导入机场 Clash 订阅", detail: "打开 Stash for Mac，在「配置文件」点击下载远程配置，粘贴机场的 Clash YAML 订阅 URL。" },
      { title: "2. 开启系统代理", detail: "在状态栏点击 Stash 图标，勾选「设置为系统代理」，Chrome 与 Safari 即可按规则访问海外网站。" },
      { title: "3. 开启虚拟网卡（TUN）接管终端", detail: "如需让终端 `git`、`brew` 或 `npm` 自动走代理，在设置中启用 TUN 模式并输入 Mac 开机密码授权。" },
      { title: "4. 调整策略组节点", detail: "打开面板「策略组」测试延迟，为默认出站与 AI 分流组选定低抖动节点。" }
    ],
    tips: [
      "注意区分系统代理与 TUN：日常仅开其一或按官方默认组合即可，遇到公司内网 VPN 时建议暂停代理。"
    ],
    relatedGlossary: [
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  },
  {
    slug: "macos-terminal-proxy",
    osName: "macOS",
    title: "macOS 终端 Terminal（Git / Homebrew / curl / npm）代理配置教程",
    h1: "macOS 终端命令行代理环境变量配置教程",
    description: "解决 Mac 浏览器可以翻墙但终端 `brew install`、`git clone`、`curl` 仍然连接超时的问题，提供快捷 alias 与端口设置。",
    clients: ["Clash Verge Rev", "Surge", "zsh"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "macOS 终端默认不继承 HTTP 系统代理。最简便的方法是在 `~/.zshrc` 中添加 `proxy` / `unproxy` 快捷函数指向 Clash 本地混合端口（默认 `7897` 或 `7890`），或者直接开启客户端 TUN 模式。",
    steps: [
      { title: "1. 查看本地代理监听端口", detail: "打开 Clash Verge Rev（默认混合端口常为 `7897` 或 `7890`）或 v2rayN，在「设置」确认 HTTP 与 SOCKS5 混合端口号。" },
      { title: "2. 临时在当前终端窗口生效", detail: "在 Clash 状态栏点击「复制环境变量」，或在终端执行：`export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897`。" },
      { title: "3. 写入 ~/.zshrc 永久快捷命令", detail: "在 `~/.zshrc` 添加 `alias proxy='export all_proxy=socks5://127.0.0.1:7897 https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897'` 与 `unproxy` 取消命令，执行 `source ~/.zshrc`。" },
      { title: "4. 验证终端出口连通性", detail: "运行 `curl -I https://www.google.com` 或 `brew update`，返回 `HTTP/2 200` 即说明命令行代理生效。" }
    ],
    tips: [
      "`ping` 命令使用 ICMP 协议，不走 HTTP/SOCKS 代理，测试代理通断请用 `curl` 而非 `ping`。",
      "若使用 `ssh git@github.com` 协议而非 HTTPS，需额外在 `~/.ssh/config` 配置 `ProxyCommand`。"
    ],
    relatedGlossary: [
      { label: "macOS 客户端基础教程", path: "guides/macos/index.html" }
    ]
  },
  {
    slug: "linux-clash-mihomo",
    osName: "Linux",
    title: "Linux 服务器与桌面端 Mihomo（Clash.Meta）命令行部署教程",
    h1: "Linux 系统部署 Mihomo（Clash.Meta）客户端教程",
    description: "讲解 Ubuntu / Debian / Arch Linux 桌面或无头服务器通过命令行安装 Mihomo 内核、拉取机场订阅并配置环境变量代理。",
    clients: ["Mihomo", "Clash Verge Rev (Linux)"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "Linux 桌面用户可直接安装 Clash Verge Rev 的 `.deb` / `.AppImage`；纯命令行服务器可下载 Mihomo 单文件二进制，配合 `curl` 拉取订阅 YAML 并用 `systemd` 托管运行。",
    steps: [
      { title: "1. 下载对应架构的 Mihomo 二进制", detail: "使用 `uname -m` 确认架构（x86_64 对应 amd64，aarch64 对应 arm64），从 MetaCubeX/mihomo Releases 下载并解压至 `/usr/local/bin/mihomo`，赋予 `chmod +x`。" },
      { title: "2. 下载机场订阅配置文件", detail: "创建配置目录 `/etc/mihomo`，执行 `curl -L -A \"Clash\" -o /etc/mihomo/config.yaml \"你的订阅URL\"` 获取标准配置。" },
      { title: "3. 测试启动与面板端口", detail: "运行 `mihomo -d /etc/mihomo` 验证无语法报错，确认本地 `7890` / `7897` 混合端口正常监听。" },
      { title: "4. 配置 systemd 服务与系统环境变量", detail: "创建 `/etc/systemd/system/mihomo.service` 开机自启，并在终端通过 `export http_proxy=http://127.0.0.1:7890 https_proxy=http://127.0.0.1:7890` 调用代理。" }
    ],
    tips: [
      "部分机场订阅服务端会根据 User-Agent 返回不同格式，Linux curl 下载订阅时务必加上 `-A \"Clash\"` 或 `-A \"clash-verge\"` 请求头。",
      "生产公网服务器切勿将代理端口直接绑定 `0.0.0.0` 且无认证，避免被公网扫描滥用。"
    ],
    relatedGlossary: [
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  },
  {
    slug: "linux-singbox-service",
    osName: "Linux",
    title: "Linux systemd 托管 sing-box 透明代理服务教程",
    h1: "Linux 下使用 systemd 运行 sing-box 客户端教程",
    description: "说明如何在 Debian / Ubuntu 环境中安装官方 sing-box、验证 JSON 配置文件并通过 systemd 稳定托管运行。",
    clients: ["sing-box"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "在 Debian/Ubuntu 可直接通过官方 DEB 包安装 sing-box，拉取机场的 sing-box JSON 订阅放到 `/etc/sing-box/config.json`，用 `sing-box check` 校验语法后通过 `systemctl enable --now sing-box` 后台托管。",
    steps: [
      { title: "1. 安装官方 sing-box 软件包", detail: "从 SagerNet/sing-box Releases 下载对应系统的 `.deb` 或 `.tar.gz` 安装，运行 `sing-box version` 确认安装成功。" },
      { title: "2. 写入并校验 config.json", detail: "将机场提供的 sing-box JSON 配置保存至 `/etc/sing-box/config.json`，执行 `sing-box check -c /etc/sing-box/config.json` 排查语法或过期字段。" },
      { title: "3. 启动并设为开机自启", detail: "执行 `sudo systemctl enable --now sing-box`，用 `journalctl -u sing-box -f` 查看实时连接日志。" },
      { title: "4. 验证代理连通性", detail: "通过配置文件内定义的本地入站端口（如 `127.0.0.1:2080` 或 TUN 接口）执行 `curl` 测试外部网页访问。" }
    ],
    tips: [
      "sing-box 版本迭代对配置 schema 校验较严格，若旧版本配置报错建议按日志提示升级字段或更新客户端核心。"
    ],
    relatedGlossary: [
      { label: "Trojan / VLESS / Shadowsocks 协议解析", path: "glossary/trojan-vless-ss/index.html" }
    ]
  },
  {
    slug: "openwrt-passwall-setup",
    osName: "OpenWrt 软路由",
    title: "OpenWrt 软路由 PassWall 插件机场订阅与分流配置教程",
    h1: "OpenWrt 软路由 PassWall 配置机场订阅教程",
    description: "手把手演示家用 OpenWrt 软路由或旁路由安装配置 PassWall、添加机场订阅、配置中国大陆白名单与自动切换。",
    clients: ["OpenWrt PassWall", "Xray", "sing-box"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "PassWall 适合路由器硬件性能中等的用户：在「节点订阅」添加机场通用订阅并更新后，在「基本设置」将 TCP/UDP 代理模式设为「大陆白名单（GFW/ChinaList）」并勾选总开关即可让全屋设备免装客户端上网。",
    steps: [
      { title: "1. 添加并更新机场节点订阅", detail: "登录 OpenWrt LuCI 后台进入「服务 → PassWall → 节点订阅」，点击「添加」，填入备注与机场通用订阅地址，保存后点击「手动订阅」。" },
      { title: "2. 开启规则自动更新", detail: "切换到「规则管理」标签页，手动更新一次 GFWList、GeoIP 与 Chnroute 规则列表，确保国内外分流库为最新。" },
      { title: "3. 选择主节点与设置分流模式", detail: "回到「基本设置」，在「TCP 节点」选择延迟稳定的节点，「TCP 默认代理模式」设为「大陆白名单」，DNS 分流保持默认远程 DoH/ChinaDNS-NG 组合。" },
      { title: "4. 勾选总开关并验证旁路由/主路由出口", detail: "勾选「主开关」点击「保存并应用」，在局域网电脑或手机测试国内测速（直连）与海外网页访问。" }
    ],
    tips: [
      "软路由 CPU 性能较弱（如老款 ARM 盒子）时，Trojan 或 Shadowsocks 的加解密开销低于部分重加密协议，同时避免全屋同时跑满 4K 测速。",
      "PassWall 的「故障转移」功能可配置备用节点，防止主节点临时波动导致全屋断外网。"
    ],
    relatedGlossary: [
      { label: "IEPL / IPLC 专线节点原理解析", path: "glossary/iepl-iplc/index.html" }
    ]
  },
  {
    slug: "openwrt-openclash-setup",
    osName: "OpenWrt 软路由",
    title: "OpenWrt 软路由 OpenClash Fake-IP 与 Redir-Host 模式配置指南",
    h1: "OpenWrt OpenClash 订阅导入与运行模式教程",
    description: "讲解路由器 OpenClash 插件导入机场 Clash 订阅、正确选择 Fake-IP 与 Redir-Host 模式以及解决国内 DNS 异常的方法。",
    clients: ["OpenClash", "Mihomo"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "OpenClash 直接使用机场的 Clash YAML 订阅。常规家庭环境推荐使用「Fake-IP（增强）模式」以获得极快域名响应；若内网有 NAS 反向代理或特殊客户端冲突，则改用「Redir-Host（兼容）模式」。",
    steps: [
      { title: "1. 切换或更新 Meta 内核", detail: "进入「服务 → OpenClash → 插件设置 → 版本更新」，确认已安装最新 Mihomo（Clash.Meta）内核以兼容 VLESS 与 Hysteria 2。" },
      { title: "2. 添加机场配置文件订阅", detail: "在「配置订阅」点击「添加」，填入机场 Clash 订阅链接，保存后点击「更新配置」触发下载。" },
      { title: "3. 选择运行模式与覆写 DNS", detail: "在「模式设置」选择「Fake-IP（增强）」或「Redir-Host」，并在「DNS 设置」开启本地 DNS 劫持与大陆域名直连分流。" },
      { title: "4. 启动 OpenClash 并打开控制面板", detail: "返回「运行状态」点击「启动 OpenClash」，进入内置 Yacd/Metacubexd 面板选取低延迟节点。" }
    ],
    tips: [
      "若作为旁路由接入，务必正确设置主路由网关与 DHCP 下发，并关闭不必要的 IPv6 DNS 泄露以避免国内网页抢跑或代理失效。"
    ],
    relatedGlossary: [
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  },
  {
    slug: "apple-tv-proxy-setup",
    osName: "Apple TV (tvOS)",
    title: "Apple TV（tvOS）利用 Surge / Stash / 旁路由看海外 4K 流媒体教程",
    h1: "Apple TV（tvOS）代理与 4K 流媒体观看教程",
    description: "介绍 Apple TV 观看 Netflix、Disney+ 与 YouTube 4K 的三种可行方案：tvOS 原生客户端（Stash/Surge/Shadowrocket）与旁路由网关方案。",
    clients: ["Stash for tvOS", "Shadowrocket for tvOS", "Surge for tvOS", "OpenWrt"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "tvOS 17 及以上系统已官方支持 VPN 框架：只需在 Apple TV 切换海外区 App Store 安装 Stash / Shadowrocket / Surge for tvOS（或使用家用旁路由设为网关），即可直接畅看 4K HDR 流媒体。",
    steps: [
      { title: "1. 升级 Apple TV 至 tvOS 17+ 系统", detail: "前往 Apple TV「设置 → 系统 → 软件更新」，确保系统版本支持原生 VPN 扩展。" },
      { title: "2. 安装 tvOS 客户端并同步配置", detail: "使用同区海外 Apple ID 在电视端 App Store 安装 Stash、Shadowrocket 或 Surge，通过手机扫码或 iCloud 自动同步机场订阅。" },
      { title: "3. 选择支持流媒体解锁的节点", detail: "在客户端策略组中选择明确支持 Netflix / Disney+ 解锁且带宽充足的香港、台湾、日本或新加坡节点。" },
      { title: "4. 备选：无客户端旁路由方案", detail: "如果不想在电视装软件，也可在 Apple TV 网络设置将「路由器（网关）」与「DNS」手动改为局域网内已部署 OpenClash/PassWall 的软路由 IP。" }
    ],
    tips: [
      "观看 Apple TV 4K HDR 码率较高（约 15–25 Mbps），建议优先选择 500–1000 Mbps 端口带宽且月流量 200GB 以上的机场套餐。"
    ],
    relatedGlossary: [
      { label: "原生 IP 与流媒体解锁原理解析", path: "glossary/native-ip-unlock/index.html" }
    ]
  },
  {
    slug: "gaming-console-proxy",
    osName: "游戏主机",
    title: "PS5 / Switch / Xbox 主机通过电脑共享代理或旁路由联机教程",
    h1: "PS5 / Switch / Xbox 游戏主机网络加速教程",
    description: "解决游戏主机无法直接安装 Clash/Shadowrocket 的问题，详解通过 Windows/Mac 开启允许局域网连接或软路由加速的设置。",
    clients: ["Clash Verge Rev", "OpenWrt PassWall", "OpenClash"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "最简单的方法是在同一 Wi-Fi 下的 Windows/Mac 上打开 Clash Verge Rev 的「允许局域网连接（Allow LAN）」，然后在 PS5/Switch 的 Wi-Fi 代理设置填入电脑内网 IP 和端口号（如 `7897`）；如需更低 NAT 延迟（UDP 联机），则推荐使用软路由开启 TUN/UDP 转发。",
    steps: [
      { title: "1. 开启电脑端「允许局域网连接」", detail: "打开 Clash Verge Rev「设置」，打开「允许局域网（Allow LAN）」开关，并记下电脑的局域网 IP（如 `192.168.1.50`）和混合端口（如 `7897`）。" },
      { title: "2. 在主机配置 HTTP 代理（适合下载与商店）", detail: "进入 PS5 或 Switch 网络高级设置，将「代理服务器」设为「使用」，填入电脑局域网 IP 与端口，即可大幅提升港服/日服商店下载速度。" },
      { title: "3. 联机对战建议改用软路由 UDP 转发", detail: "HTTP 代理通常只负责 TCP 网页与游戏下载，联机对局需要 UDP（NAT Type A/B）；此时建议通过 OpenWrt PassWall/OpenClash 开启 UDP 代理并选择低延迟 IPLC 专线节点（如日/港节点）。" },
      { title: "4. 放行电脑防火墙端口", detail: "若主机填写代理后连接超时，请检查 Windows Defender 防火墙是否拦截了 Clash 入站流量。" }
    ],
    tips: [
      "下载百 GB 级大型游戏时注意核对机场月流量上限，避免一夜把月套餐流量跑光。"
    ],
    relatedGlossary: [
      { label: "IEPL / IPLC 专线节点原理解析", path: "glossary/iepl-iplc/index.html" }
    ]
  },
  {
    slug: "git-ssh-proxy-setup",
    osName: "开发工具",
    title: "开发者 Git HTTPS 与 SSH 走代理加速 GitHub 拉取与推送教程",
    h1: "Git HTTPS 与 SSH 连接走代理加速 GitHub 教程",
    description: "详解程序员遇到 `git clone` 或 `git push` 连接 GitHub 超时时，如何分别为 HTTPS 与 `git@github.com` SSH 协议配置本地代理。",
    clients: ["Git", "OpenSSH", "Clash Verge Rev", "v2rayN"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "Git 默认不区分系统代理：`https://` 仓库使用 `git config --global http.https://github.com.proxy http://127.0.0.1:7897` 精准加速；`git@github.com` SSH 仓库则需要在 `~/.ssh/config` 中配置 `ProxyCommand`。",
    steps: [
      { title: "1. 仅针对 GitHub 配置 HTTPS 代理（推荐）", detail: "执行 `git config --global http.https://github.com.proxy http://127.0.0.1:7897`（端口号按客户端实际端口调整），这样不会影响公司内网 Gitee/GitLab 直连。" },
      { title: "2. 配置 SSH 走 SOCKS5/HTTP 代理", detail: "在 `~/.ssh/config` 添加：`Host github.com`、`Hostname ssh.github.com`、`Port 443`、`User git`，并在 Windows 使用 `ProxyCommand connect -S 127.0.0.1:7897 %h %p`（macOS/Linux 用 `nc -X 5 -x 127.0.0.1:7897 %h %p`）。" },
      { title: "3. 测试 SSH 握手", detail: "运行 `ssh -T git@github.com`，看到 `Hi username! You've successfully authenticated` 即配置成功。" },
      { title: "4. 取消全局 Git 代理方法", detail: "如需恢复直连，运行 `git config --global --unset http.https://github.com.proxy` 即可。" }
    ],
    tips: [
      "使用 `ssh.github.com` 的 443 端口穿透性优于默认 22 端口，配合 Clash 分流更稳。",
      "若客户端已开启 TUN 虚拟网卡模式且分流规则包含 GitHub，通常无需再手动配置上述步骤。"
    ],
    relatedGlossary: [
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  },
  {
    slug: "docker-proxy-config",
    osName: "开发工具",
    title: "Docker Desktop 与 Linux Docker Daemon 配置镜像拉取代理教程",
    h1: "Docker 拉取海外镜像配置代理完整教程",
    description: "解决 `docker pull` 拉取 Docker Hub、GHCR 或 GCR 镜像超时的问题，分别给出 Docker Desktop 界面设置与 Linux systemd daemon 配置。",
    clients: ["Docker Desktop", "Docker Engine (Linux)"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "Docker 拉取镜像是由后台 Docker Daemon 进程发起的，不会自动读取终端环境变量。Docker Desktop 可在 Settings → Resources → Proxies 直接填写 `http://127.0.0.1:7897`；Linux 服务器则需修改 `/etc/systemd/system/docker.service.d/http-proxy.conf`。",
    steps: [
      { title: "1. Windows / macOS Docker Desktop 设置", detail: "打开 Docker Desktop → Settings → Resources → Proxies → 打开 Manual proxy configuration，在 Web Server (HTTP/HTTPS) 填入 `http://127.0.0.1:7897` 并点击 Apply & restart。" },
      { title: "2. Linux Docker Engine Daemon 配置", detail: "创建 `/etc/systemd/system/docker.service.d/http-proxy.conf`，在 `[Service]` 下添加 `Environment=\"HTTP_PROXY=http://127.0.0.1:7890\" \"HTTPS_PROXY=http://127.0.0.1:7890\" \"NO_PROXY=localhost,127.0.0.1\"`。" },
      { title: "3. 重载 systemd 并重启 Docker", detail: "运行 `sudo systemctl daemon-reload && sudo systemctl restart docker`，用 `docker info | grep -i proxy` 验证生效。" },
      { title: "4. 构建容器时传入代理参数（可选）", detail: "在 `docker build` 内部安装海外包时，可通过 `--build-arg HTTPS_PROXY=http://host.docker.internal:7897` 让容器内临时访问宿主机代理（需客户端开启 Allow LAN）。" }
    ],
    tips: [
      "拉取大型镜像（数 GB）时建议留意机场剩余流量，国内镜像源或内网仓库地址记得写入 `NO_PROXY`。"
    ],
    relatedGlossary: [
      { label: "Linux 部署 Mihomo 教程", path: "guides/linux-clash-mihomo/index.html" }
    ]
  },
  {
    slug: "python-pip-conda-proxy",
    osName: "开发工具",
    title: "Python pip、uv、conda 与 HuggingFace 命令行代理配置教程",
    h1: "Python pip / uv / conda 与 HuggingFace 代理设置教程",
    description: "讲解 AI 与 Python 开发者如何为 pip、uv、conda 以及 HuggingFace Hub 下载模型权重配置稳定高速代理。",
    clients: ["pip", "uv", "conda", "huggingface-cli"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "Python 命令行工具（pip、uv、requests、huggingface_hub）统一遵循 `HTTPS_PROXY` 环境变量；临时执行只需在命令前加上代理或使用 `pip install --proxy http://127.0.0.1:7897 <pkg>`。",
    steps: [
      { title: "1. pip 单次使用代理参数", detail: "运行 `pip install --proxy http://127.0.0.1:7897 package_name`，简单且不污染全局配置。" },
      { title: "2. uv 与 huggingface-cli 走环境变量", detail: "在终端设置 `HTTPS_PROXY=http://127.0.0.1:7897`（PowerShell 用 `$env:HTTPS_PROXY=\"http://127.0.0.1:7897\"`），随后运行 `uv pip install` 或 `huggingface-cli download`。" },
      { title: "3. conda 配置 .condarc 代理", detail: "在用户目录 `.condarc` 文件内添加 `proxy_servers:` 下的 `http` 和 `https` 代理地址。" },
      { title: "4. 排查 SSL 证书校验异常", detail: "若 Python requests 报 `ProxyError` 或 SSL 错误，确认代理地址写为 `http://127.0.0.1:端口` 而非误写为 `https://127.0.0.1:端口`。" }
    ],
    tips: [
      "下载数十 GB 的开源大模型权重极耗流量，可先核对国内镜像或选用机场大流量月付套餐（如 300GB–500GB 档位）。"
    ],
    relatedGlossary: [
      { label: "macOS 终端代理配置教程", path: "guides/macos-terminal-proxy/index.html" }
    ]
  },
  {
    slug: "nodejs-npm-pnpm-proxy",
    osName: "开发工具",
    title: "Node.js npm / pnpm / yarn 包管理器配置 HTTP/SOCKS 代理教程",
    h1: "Node.js npm / pnpm / yarn 命令行代理配置教程",
    description: "解决前端与 Node.js 开发拉取海外依赖包、`npx` 下载模板或 Electron 二进制文件失败的代理配置方法。",
    clients: ["npm", "pnpm", "yarn"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "执行 `npm config set proxy http://127.0.0.1:7897` 与 `npm config set https-proxy http://127.0.0.1:7897` 即可让 npm 与 pnpm 读取本地 HTTP 代理；Electron / Playwright 等额外二进制下载则需设置终端 `HTTPS_PROXY` 环境变量。",
    steps: [
      { title: "1. 配置 npm / pnpm 代理地址", detail: "运行 `npm config set proxy http://127.0.0.1:7897` 与 `npm config set https-proxy http://127.0.0.1:7897`（pnpm 同样支持 `pnpm config set`）。" },
      { title: "2. Node 20+ 原生 fetch / 额外下载脚本", detail: "安装 Playwright、Puppeteer、Electron 或 Sharp 等需要从 GitHub Releases 拉取二进制的包时，需在当前终端同步导出 `HTTPS_PROXY=http://127.0.0.1:7897`。" },
      { title: "3. 验证与清理代理配置", detail: "当切换回国内镜像源或关闭代理客户端时，务必执行 `npm config delete proxy` 和 `npm config delete https-proxy`，防止报错 ECONNREFUSED。" }
    ],
    tips: [
      "不要同时混用国内镜像源与海外代理导致证书或缓存错乱，建议按需二选一。"
    ],
    relatedGlossary: [
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  },
  {
    slug: "clash-custom-rules-override",
    osName: "规则进阶",
    title: "Clash Verge Rev 自定义规则覆写（YAML/JS）指定 AI 固定节点教程",
    h1: "Clash Verge Rev 自定义规则覆写固定 AI 节点教程",
    description: "教你通过 Clash Verge Rev 全局扩展脚本或覆写规则，把 ChatGPT、Claude 与 Gemini 强制锁定在指定的美国或日本低风控节点。",
    clients: ["Clash Verge Rev", "Mihomo"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "在 Clash Verge Rev 无需每次更新订阅后手工改 YAML：只需在「订阅 → 全局扩展覆写脚本（Merge/Script）」插入几行规则前置（`prepend-rules`），即可永久将 OpenAI 与 Anthropic 域名锁定至美国/日本策略组。",
    steps: [
      { title: "1. 确认订阅内置策略组名称", detail: "进入「代理」页面查看机场订阅内现有的策略组名称（例如 `🤖 AI专用` 或 `🇺🇸 美国节点`）。" },
      { title: "2. 打开 Clash Verge 全局扩展配置", detail: "进入「订阅」页面，找到右侧的「全局扩展配置（Merge）」或针对单条订阅右键「编辑规则」。" },
      { title: "3. 写入前置规则 prepend-rules", detail: "添加 `DOMAIN-SUFFIX,openai.com,🇺🇸 美国节点`、`DOMAIN-SUFFIX,chatgpt.com,🇺🇸 美国节点`、`DOMAIN-SUFFIX,anthropic.com,🇺🇸 美国节点`、`DOMAIN-SUFFIX,claude.ai,🇺🇸 美国节点`。" },
      { title: "4. 重新应用配置并验证分流日志", detail: "刷新当前订阅激活覆写，在「日志（Logs）」或「连接（Connections）」页面确认访问 ChatGPT 与 Claude 时命中了指定策略组而非香港节点。" }
    ],
    tips: [
      "切记规则名称必须与机场订阅中的策略组名字一字不差（含 Emoji），否则会导致配置校验失败。"
    ],
    relatedGlossary: [
      { label: "原生 IP 与流媒体解锁原理解析", path: "glossary/native-ip-unlock/index.html" },
      { label: "AI 服务适用机场推荐", path: "recommend/ai/index.html" }
    ]
  },
  {
    slug: "dns-leak-check-fix",
    osName: "安全防泄露",
    title: "代理环境下 DNS 泄露检测与 Fake-IP / DoH 安全防泄露设置教程",
    h1: "代理环境下 DNS 泄露检测与防泄露配置教程",
    description: "解释什么是 DNS 泄露、为什么会导致流媒体与 AI 解锁失败，并演示如何在浏览器与 Clash/v2ray 客户端正确关闭冲突设置。",
    clients: ["Clash Verge Rev", "Chrome", "Edge", "Shadowrocket"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    quickAnswer: "出现 DNS 泄露往往有两个原因：一是代理配置文件未启用内置 DNS（或浏览器强行开启了自带 DoH 抢跑本地解析），二是国内分流规则误将海外域名送入本地 ISP DNS。确保浏览器关闭「使用安全 DNS」并让客户端启用 Fake-IP 或远程 DoH 即可修复。",
    steps: [
      { title: "1. 检测当前是否存在 DNS 泄露", detail: "在开启规则分流代理的情况下访问公开 DNS 泄露检测站点（如 browserleaks.com/dns），观察海外域名解析结果中是否出现国内本地运营商 DNS IP。" },
      { title: "2. 关闭浏览器的内置安全 DNS（DoH）", detail: "打开 Chrome / Edge「设置 → 隐私和安全 → 安全」，关闭「使用安全 DNS」，避免浏览器绕过 Clash/Shadowrocket 自行解析域名。" },
      { title: "3. 检查客户端 DNS 与 Fake-IP 配置", detail: "在 Clash Verge Rev 确认配置文件启用了 `dns.enable: true` 与 `enhanced-mode: fake-ip`，让海外域名在远程节点侧完成解析。" },
      { title: "4. 禁用浏览器的异步 DNS 与 WebRTC 暴露（按需）", detail: "隐私要求较高的用户可配合浏览器插件或系统网络策略防止内网真实 IP 通过 WebRTC 暴露。" }
    ],
    tips: [
      "在「规则（Rule）」模式下，国内网站本就应该由国内 DNS 解析以保证 CDN 最近节点访问，只需关注海外被代理域名不发生本地泄露即可。"
    ],
    relatedGlossary: [
      { label: "Clash 分流规则与 TUN 模式详解", path: "glossary/clash-rules-tun/index.html" }
    ]
  }
];
