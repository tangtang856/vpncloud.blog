window.VPNCLOUD_AIRPORTS = [
  {
    "id": "flyingbird",
    "name": "飞鸟机场（FlyingBird）",
    "slug": "flyingbird",
    "description": "主打全 IPLC 专线接入的中高端稳定型机场，提供月付至年付多周期套餐，适合兼顾日常通勤、流媒体与低延迟需求的用户。",
    "officialUrl": "尚未核实（官方域名存在动态变更，建议核对官方公告）",
    "startingPrice": 15,
    "startingCycleLabel": "月付起步",
    "currency": "CNY",
    "lineType": "IPLC 专线为主",
    "plans": [
      {
        "name": "青铜套餐",
        "price": 15,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 100,
        "trafficLabel": "100 GB / 月",
        "multiplier": 1,
        "note": "年付参考折后约 ¥144 / 年",
        "verified": true
      },
      {
        "name": "白银套餐",
        "price": 30,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 200,
        "trafficLabel": "200 GB / 月",
        "multiplier": 1,
        "note": "年付参考折后约 ¥288 / 年",
        "verified": true
      },
      {
        "name": "黄金套餐",
        "price": 75,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 500,
        "trafficLabel": "500 GB / 月",
        "multiplier": 1,
        "note": "年付参考折后约 ¥720 / 年",
        "verified": true
      },
      {
        "name": "钻石套餐",
        "price": 150,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 1000,
        "trafficLabel": "1000 GB / 月",
        "multiplier": 1,
        "note": "年付参考折后约 ¥1440 / 年",
        "verified": true
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国"
    ],
    "deviceLimit": "尚未核实（不同套餐政策可能存在差异）",
    "aiSupport": [
      "ChatGPT（公开资料提及支持，具体节点可用性以实测为准）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+（公开资料提及支持解锁）"
    ],
    "advantages": [
      "公开资料显示全线采用 IPLC 专线，门槛低至 ¥15 / 月，支持月付试错",
      "支持 Shadowsocks 与 Trojan，主流 Clash / Shadowrocket 客户端通用",
      "套餐阶梯清晰（100G–1000G），适合轻度到重度不同流量需求"
    ],
    "disadvantages": [
      "当前尚未在本站完成独立本地三网晚高峰实测跑分",
      "官网入口域名偶有调整，需留意防钓鱼核验",
      "低档位 100GB 对高频 4K 流媒体用户可能略紧"
    ],
    "suitableFor": [
      "首次体验 IPLC 专线的新手用户",
      "希望先月付小额试错再决定是否续费的用户",
      "日常网页浏览、AI 工具与轻中度流媒体用户"
    ],
    "categories": [
      "beginner",
      "stable",
      "ai",
      "streaming"
    ],
    "sources": [
      "公开行业导航与评测资料汇编（2026-12 核对）",
      "FlyingBird 公开套餐档案参考"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本地电信/联通/移动晚高峰实测速度与延迟：尚未核实",
      "同时在线设备数量硬性上限：尚未核实",
      "最新官方实时镜像域名：尚未核实"
    ]
  },
  {
    "id": "wgetcloud",
    "name": "WgetCloud（原 GaCloud）",
    "slug": "wgetcloud",
    "description": "定位高端稳定性与办公体验的 BGP / 专线机场，支持按运营商动态匹配最优入口，提供自主客户端与多档专线服务。",
    "officialUrl": "尚未核实（请通过官方渠道确认最新可用入口）",
    "startingPrice": 69,
    "startingCycleLabel": "月付起步（参考区间 ¥69–¥79）",
    "currency": "CNY",
    "lineType": "BGP + 专线动态热备",
    "plans": [
      {
        "name": "基础专线服务（参考）",
        "price": 69,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 140,
        "trafficLabel": "140–160 GB / 月（参考）",
        "multiplier": 1,
        "note": "公开资料显示月付约 ¥69–¥79，季付约 ¥196–¥225",
        "verified": true
      },
      {
        "name": "优质专线服务（参考）",
        "price": 79,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 160,
        "trafficLabel": "160–180 GB / 月（参考）",
        "multiplier": 1,
        "note": "公开资料显示月付约 ¥79–¥89",
        "verified": true
      },
      {
        "name": "精品专线服务（参考）",
        "price": 99,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 200,
        "trafficLabel": "200 GB / 月（参考）",
        "multiplier": 1,
        "note": "年付参考约 ¥950 / 年（360G/月档位存在浮动）",
        "verified": true
      }
    ],
    "protocols": [
      "Trojan"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国"
    ],
    "deviceLimit": "尚未核实（以官网账户面板说明为准）",
    "aiSupport": [
      "ChatGPT",
      "Claude（公开资料提及适合生产力与 AI 访问）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+（公开资料提及支持常见流媒体）"
    ],
    "advantages": [
      "主打运营商分组与动态热备，防失联与办公稳定性口碑较高",
      "提供自研全平台客户端并兼容主流第三方软件，降低配置门槛",
      "无官方公开大群减少信息噪音，面向严肃办公与开发者场景"
    ],
    "disadvantages": [
      "起步月费明显高于入门级机场（约 ¥69 起），不适合低预算用户",
      "价格区间随成本偶有小幅上调，部分细节需登录面板确认",
      "本站尚未完成独立晚高峰吞吐测速"
    ],
    "suitableFor": [
      "远程办公、外贸与开发者等对稳定性要求高于价格的用户",
      "不想频繁折腾节点切换的长期主力订阅用户",
      "高频使用海外 AI 与开发文档服务的用户"
    ],
    "categories": [
      "premium",
      "stable",
      "ai"
    ],
    "sources": [
      "WgetCloud 公开介绍资料（2026-12 核对）",
      "第三方机场导航价格归档"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "实测峰值带宽与晚高峰丢包率：尚未核实",
      "同时在线客户端精确限制：尚未核实",
      "实时浮动定价（¥69 vs ¥79）以官网实时结算页为准"
    ]
  },
  {
    "id": "mojie",
    "name": "魔戒机场（MoJie）",
    "slug": "mojie",
    "description": "知名按量付费（不限时）点卡式机场，买完后无到期时间限制、用完为止，是低频用户与主力机场之外的常见备用选择。",
    "officialUrl": "尚未核实（常见历史域名常有变动，请核实最新可用入口）",
    "startingPrice": 14.9,
    "startingCycleLabel": "按量不限时起步",
    "currency": "CNY",
    "lineType": "公网中转（无倍率参考）",
    "plans": [
      {
        "name": "轻量按量包（参考）",
        "price": 14.9,
        "currency": "CNY",
        "billingCycle": "payg",
        "billingCycleLabel": "按量不限时",
        "trafficGb": 130,
        "trafficLabel": "130 GB（不限时）",
        "multiplier": 1,
        "note": "公开资料常见参考价 ¥14.9–¥19.9 / 130GB，不按月清零",
        "verified": true
      },
      {
        "name": "标准按量包（参考）",
        "price": 42,
        "currency": "CNY",
        "billingCycle": "payg",
        "billingCycleLabel": "按量不限时",
        "trafficGb": 420,
        "trafficLabel": "420 GB（不限时）",
        "multiplier": 1,
        "verified": true
      },
      {
        "name": "进阶按量包（参考）",
        "price": 69,
        "currency": "CNY",
        "billingCycle": "payg",
        "billingCycleLabel": "按量不限时",
        "trafficGb": 750,
        "trafficLabel": "750 GB（不限时）",
        "multiplier": 1,
        "verified": true
      },
      {
        "name": "高级按量包（参考）",
        "price": 138,
        "currency": "CNY",
        "billingCycle": "payg",
        "billingCycleLabel": "按量不限时",
        "trafficGb": 1660,
        "trafficLabel": "1660 GB（不限时）",
        "multiplier": 1,
        "verified": true
      }
    ],
    "protocols": [
      "Shadowsocks / Trojan（以实时订阅节点为准）"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾等常见地区"
    ],
    "deviceLimit": "公开资料提及合理范围内不限制同时在线设备数",
    "aiSupport": [
      "尚未核实（按量节点在 AI 风控上存在波动可能）"
    ],
    "streamingSupport": [
      "常见流媒体基础访问（具体剧集解锁以实时节点为准）"
    ],
    "advantages": [
      "纯按量计费且永不过期，低频使用不会每月浪费流量",
      "门槛低至约 ¥14.9 起，非常适合作为防失联备用节点",
      "公开资料显示全节点无额外倍率损耗，多设备共享较友好"
    ],
    "disadvantages": [
      "定位偏向经济与备用，晚高峰稳定性通常不及高价专线机场",
      "节点风控与纯净度（如对 AI 高敏感业务）尚未经本站独立长测",
      "域名变更较频繁，须注意识别仿冒站点"
    ],
    "suitableFor": [
      "每月仅需几 GB 至十余 GB 的轻度查资料用户",
      "已有主力机场、需要低成本备用“气囊”节点的用户",
      "多设备偶尔同时连接但不想按月付高价的用户"
    ],
    "categories": [
      "budget",
      "beginner"
    ],
    "sources": [
      "魔戒机场公开点卡方案整理（2026-12 核对）",
      "开源导航与评测参考资料"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "ChatGPT / Claude 节点 IP 拦截率：尚未核实",
      "晚高峰实测下载速率与稳定性：尚未核实",
      "大额旗舰流量包（3600GB–10TB）具体折扣浮动：以实时面板为准"
    ]
  },
  {
    "id": "hongxingyun",
    "name": "红杏云",
    "slug": "hongxingyun",
    "description": "主打高性价比公网隧道中转路线的包月与按量机场，主要采用 Trojan 与 Hysteria 2 协议，部分套餐附带 Emby 影视权益。",
    "officialUrl": "尚未核实（请核对最新官方发布页）",
    "startingPrice": 14.9,
    "startingCycleLabel": "月付起步（参考区间 ¥14.9–¥18）",
    "currency": "CNY",
    "lineType": "公网隧道 / 中转",
    "plans": [
      {
        "name": "轻量包月（参考）",
        "price": 14.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 200,
        "trafficLabel": "200 GB / 月",
        "multiplier": 1,
        "speedLimit": "300 Mbps（参考）",
        "note": "公开参考价 ¥14.9–¥18 / 月",
        "verified": true
      },
      {
        "name": "冲浪包月（参考）",
        "price": 29.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 500,
        "trafficLabel": "500 GB / 月",
        "multiplier": 1,
        "speedLimit": "500 Mbps（参考）",
        "note": "公开参考价 ¥29.9–¥38 / 月",
        "verified": true
      },
      {
        "name": "豪华包月",
        "price": 58,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 800,
        "trafficLabel": "800 GB / 月",
        "multiplier": 1,
        "speedLimit": "800 Mbps（参考）",
        "verified": true
      },
      {
        "name": "一次性按量付费",
        "price": 138,
        "currency": "CNY",
        "billingCycle": "payg",
        "billingCycleLabel": "按量不限时",
        "trafficGb": 1000,
        "trafficLabel": "1000 GB（用完即止）",
        "multiplier": 1,
        "verified": true
      }
    ],
    "protocols": [
      "Trojan",
      "Hysteria 2"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国"
    ],
    "deviceLimit": "尚未核实（不同档位可能有限制）",
    "aiSupport": [
      "尚未核实（建议先月付确认可用节点）"
    ],
    "streamingSupport": [
      "Netflix 等常见流媒体及部分套餐赠送 Emby 影视库"
    ],
    "advantages": [
      "单位流量价格竞争力突出，200GB/月入门套餐仅十余元",
      "支持 Hysteria 2 与 Trojan 协议，兼容 Clash Meta / Clash Verge Rev",
      "兼顾包月大流量与 1000GB 按量方案，选择灵活"
    ],
    "disadvantages": [
      "采用公网中转架构，特殊时期抗波动能力通常弱于纯 IPLC 专线",
      "不同参考渠道显示起步价在 ¥14.9–¥18 之间存在波动",
      "同名或近似名称站点较多，下单前须核对客户端订阅域名"
    ],
    "suitableFor": [
      "追求每月大流量低单价的高性价比用户",
      "喜欢观看 Emby 与常规海外流媒体的娱乐用户",
      "使用支持 Hysteria 2 现代客户端的进阶玩家"
    ],
    "categories": [
      "budget",
      "streaming",
      "beginner"
    ],
    "sources": [
      "红杏云公开套餐整理资料（2026-12 核对）",
      "主流机场导航站归档"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "各档位速率上限（300/500/800 Mbps）的实际晚高峰达成率：尚未核实",
      "Emby 权益当前是否包含在全部月付套餐：尚未核实",
      "实时价格波动区间：以官网结算页为准"
    ]
  },
  {
    "id": "tagss",
    "name": "TagSS（TAG VPN）",
    "slug": "tagss",
    "description": "以覆盖 90–100+ 冷门国家与原生/家宽节点著称的老牌 IEPL 专线机场，面向跨境业务、流媒体及多地区 IP 需求用户。",
    "officialUrl": "尚未核实（请核对最新官方镜像入口）",
    "startingPrice": 154,
    "startingCycleLabel": "特选轻量年付起步（季付主力约 ¥175）",
    "currency": "CNY",
    "lineType": "IEPL 专线 + 多国落地节点",
    "plans": [
      {
        "name": "Special 特选计划",
        "price": 154,
        "currency": "CNY",
        "billingCycle": "annual",
        "billingCycleLabel": "年付",
        "trafficGb": 200,
        "trafficLabel": "200 GB / 全年总流量（不按月重置）",
        "multiplier": 1,
        "note": "公开参考价 ¥154–¥162 / 年，支持 5 台设备",
        "verified": true
      },
      {
        "name": "Bronze 青铜计划",
        "price": 175,
        "currency": "CNY",
        "billingCycle": "quarterly",
        "billingCycleLabel": "季付",
        "trafficGb": 250,
        "trafficLabel": "250 GB / 月",
        "multiplier": 1,
        "note": "公开参考价 ¥175–¥185 / 季（折合约 ¥58–¥62 / 月），支持 10 台设备",
        "verified": true
      },
      {
        "name": "Silver 白银计划",
        "price": 109,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 500,
        "trafficLabel": "500 GB / 月",
        "multiplier": 1,
        "note": "公开参考价 ¥109–¥114 / 月，支持 10 台设备",
        "verified": true
      },
      {
        "name": "Gold 黄金计划",
        "price": 209,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 999,
        "trafficLabel": "999 GB / 月",
        "multiplier": 1,
        "note": "公开参考价 ¥209–¥219 / 月，支持 10 台设备",
        "verified": true
      }
    ],
    "protocols": [
      "Shadowsocks / Trojan（以订阅列表为准）"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "欧洲及 90+ 冷门国家/地区"
    ],
    "deviceLimit": "特选计划 5 台 / 常规主力计划 10 台 / 团队计划 30 台",
    "aiSupport": [
      "ChatGPT",
      "Claude（公开资料提及多国纯净与原生节点解锁较强）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "跨区流媒体（冷门地区覆盖丰富）"
    ],
    "advantages": [
      "节点地区覆盖极其广泛（90+ 国家与地区），适合跨境电商与特定区域解锁",
      "IEPL 专线配合原生/家宽落地资源，兼顾稳定性与 IP 纯净度",
      "明确标注设备在线数上限（5–30 台），适合多设备与团队"
    ],
    "disadvantages": [
      "常规主力周期门槛较高（Bronze 需季付起约 ¥175，Silver 月付约 ¥109）",
      "不适合仅需要港日新基础节点且预算有限的用户",
      "不同国家节点的实际倍率与实时可用率尚未在本站独立测速"
    ],
    "suitableFor": [
      "需要冷门国家 IP（如欧洲、南美、东南亚小众区）的跨境与社媒用户",
      "重视流媒体跨区解锁与 AI 高纯净度 IP 的用户",
      "多人/多设备团队日常主力使用"
    ],
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "sources": [
      "TagSS 公开套餐与节点特征资料（2026-12 核对）",
      "多方机场档案库交叉参考"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "90+ 冷门国家节点实时在线率与带宽：尚未核实",
      "部分高成本冷门节点是否存在倍率折算：尚未核实",
      "本地实测晚高峰延迟表现：尚未核实"
    ]
  }
];
