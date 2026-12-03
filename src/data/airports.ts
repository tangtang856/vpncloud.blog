export interface Plan {
  name: string;
  price: number;
  currency: string;
  billingCycle: "monthly" | "quarterly" | "annual" | "payg";
  billingCycleLabel: string;
  trafficGb: number;
  trafficLabel: string;
  multiplier: number;
  speedLimit?: string;
  deviceLimit?: string;
  note?: string;
  verified: boolean;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  description: string;
  officialUrl?: string;
  affiliateUrl: string;
  couponCode?: string;
  startingPrice: number;
  startingCycleLabel: string;
  currency: string;
  lineType: string;
  plans: Plan[];
  protocols: string[];
  regions: string[];
  deviceLimit: string;
  aiSupport: string[];
  streamingSupport: string[];
  advantages: string[];
  disadvantages: string[];
  suitableFor: string[];
  categories: ("budget" | "premium" | "beginner" | "stable" | "ai" | "streaming")[];
  sources: string[];
  lastVerified: string;
  testStatus: "tested" | "official-data" | "unverified";
  unverifiedNotes: string[];
}

export const SITE_DOMAIN = "https://vpncloud.blog";
export const LAST_UPDATED = "2026-12-02";

export const airports: Airport[] = [
  {
    "id": "breezenet",
    "name": "微风网络 Breezenet",
    "slug": "breezenet",
    "description": "提供 ¥8/月起 200GB 大流量与 IEPL/IPLC 专线架构的高性价比机场，全面支持 VLESS 协议与专属优惠码，兼顾入门价格与专线配置。",
    "officialUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "affiliateUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "couponCode": "weifeng90",
    "startingPrice": 8,
    "startingCycleLabel": "月付起步",
    "currency": "CNY",
    "lineType": "IEPL / IPLC 专线网络",
    "plans": [
      {
        "name": "微风入门版",
        "price": 8,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 200,
        "trafficLabel": "200 GB / 月",
        "multiplier": 1,
        "speedLimit": "500 Mbps",
        "deviceLimit": "4台设备",
        "note": "¥8/月起，200GB 大流量，专属优惠码 weifeng90",
        "verified": true
      },
      {
        "name": "微风进阶版",
        "price": 18,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 500,
        "trafficLabel": "500 GB / 月",
        "multiplier": 1,
        "speedLimit": "1000 Mbps",
        "deviceLimit": "6台设备",
        "note": "IEPL/IPLC 高速专线，千兆端口与原生解锁定位",
        "verified": true
      }
    ],
    "protocols": [
      "VLESS"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国",
      "欧洲（德国/英国）"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude（参考资料提及支持双 ISP 原生解锁）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "TikTok",
      "Bilibili 港澳台"
    ],
    "advantages": [
      "¥8/月即享 200GB 流量（折合约 ¥0.040/GB），月付单价竞争力极强",
      "采用 IEPL/IPLC 专线架构与现代 VLESS 协议",
      "提供专属优惠码 weifeng90，进阶版 ¥18 可达 500GB/月"
    ],
    "disadvantages": [
      "入门版在特大促销期热门节点可能出现高并发竞争",
      "仅支持 VLESS 等较新协议，需确保本地 Clash Verge Rev / Shadowrocket 为新版",
      "本站尚未执行本地实测跑分"
    ],
    "suitableFor": [
      "追求低月付预算同时需要大流量（200GB–500GB）的用户",
      "需要高频访问 AI 工具与 4K 流媒体的高性价比用户",
      "习惯使用 Clash Verge Rev、sing-box 或新版 Shadowrocket 的新手与进阶用户"
    ],
    "categories": [
      "budget",
      "beginner",
      "ai",
      "streaming"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本地实测晚高峰吞吐速率与 Ping 值：尚未核实",
      "优惠码 weifeng90 的实时折扣比例与有效期：尚未核实"
    ]
  },
  {
    "id": "muguang",
    "name": "暮光网络",
    "slug": "muguang",
    "description": "采用专线节点网络架构与 VLESS 协议的中高端机场，基础月付 ¥20 提供 120GB 流量，进阶月付 ¥38 提供 300GB 大配额。",
    "officialUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "affiliateUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "startingPrice": 20,
    "startingCycleLabel": "月付起步",
    "currency": "CNY",
    "lineType": "专线节点网络架构",
    "plans": [
      {
        "name": "专线基础月付",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 120,
        "trafficLabel": "120 GB / 月",
        "multiplier": 1,
        "speedLimit": "500 Mbps",
        "deviceLimit": "4台设备",
        "note": "¥20/月起，120GB/月专线节点",
        "verified": true
      },
      {
        "name": "海量进阶月付",
        "price": 38,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 300,
        "trafficLabel": "300 GB / 月",
        "multiplier": 1,
        "speedLimit": "800 Mbps",
        "deviceLimit": "6台设备",
        "note": "大流量支持，满足多设备并发",
        "verified": true
      }
    ],
    "protocols": [
      "VLESS"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国",
      "欧洲（德国/英国）"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+"
    ],
    "advantages": [
      "专线网络架构定位清晰，120GB 起步流量满足日常看视频与办公",
      "全面支持 VLESS 安全传输协议",
      "进阶版 ¥38/300GB（折合约 ¥0.127/GB）在大流量专线中较均衡"
    ],
    "disadvantages": [
      "设备并发上限限定在 4–6 台",
      "无免费试用通道，首次需购买月付体验",
      "本站尚未执行本地实测跑分"
    ],
    "suitableFor": [
      "注重晚高峰平稳度、每天稳定观看海外视频与办公的用户",
      "需要 VLESS 现代协议与中等大流量的个人用户"
    ],
    "categories": [
      "stable",
      "streaming",
      "ai"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本地实测速率与延迟：尚未核实"
    ]
  },
  {
    "id": "feimaoyun",
    "name": "飞猫云",
    "slug": "feimaoyun",
    "description": "结合 IEPL/IPLC 专线与优质中转线路的高性价比机场，提供年付折算约 ¥7/月（150GB/月）与畅享月付 ¥16/月（350GB）双路线选择。",
    "officialUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "affiliateUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "couponCode": "flycat888",
    "startingPrice": 16,
    "startingCycleLabel": "月付 ¥16 起（年付折算约 ¥7/月）",
    "currency": "CNY",
    "lineType": "IEPL / IPLC + 优质中转",
    "plans": [
      {
        "name": "畅享月付版",
        "price": 16,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 350,
        "trafficLabel": "350 GB / 月",
        "multiplier": 1,
        "speedLimit": "800 Mbps",
        "deviceLimit": "6台设备",
        "note": "双线冗余入口智能调度，支持优惠码 flycat888",
        "verified": true
      },
      {
        "name": "特惠年付折算",
        "price": 84,
        "currency": "CNY",
        "billingCycle": "annual",
        "billingCycleLabel": "年付",
        "trafficGb": 1800,
        "trafficLabel": "150 GB/月 × 12 月（年共 1800 GB）",
        "multiplier": 1,
        "speedLimit": "400 Mbps",
        "deviceLimit": "4台设备",
        "note": "年付折算约 ¥7/月，支持优惠码 flycat888",
        "verified": true
      }
    ],
    "protocols": [
      "Shadowsocks / VLESS / Trojan（以实时订阅列表为准）"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国",
      "欧洲（德国/英国）",
      "韩国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude（美/日/新节点参考支持）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "韩区流媒体"
    ],
    "advantages": [
      "年付折算仅约 ¥7/月（150GB/月），月付畅享版也仅 ¥16/月给足 350GB",
      "包含韩国节点在内的亚洲与欧美主流地区覆盖完整",
      "支持一键订阅配置与专属优惠码 flycat888"
    ],
    "disadvantages": [
      "冷门小众国家节点相对较少",
      "特惠低价需要按年预付（建议新手先月付验证再考虑年付）",
      "本站尚未完成本地实测跑分"
    ],
    "suitableFor": [
      "重视韩区/日区游戏或常规流媒体的性价比用户",
      "需要每月 350GB 左右大流量且支持 6 台设备的家庭或个人多端用户"
    ],
    "categories": [
      "budget",
      "beginner",
      "streaming"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "年付实时折扣总价（是否随活动微调）以官网结算页为准",
      "晚高峰本地三网实测表现：尚未核实"
    ]
  },
  {
    "id": "wuyou",
    "name": "无忧",
    "slug": "wuyou",
    "description": "主打真实 IPLC 专线链路的均衡型机场，¥19/月起步提供 100GB 流量，支持 Shadowsocks 与 V2Ray 多协议及优惠码 wuyou666。",
    "officialUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "affiliateUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "couponCode": "wuyou666",
    "startingPrice": 19,
    "startingCycleLabel": "月付起步",
    "currency": "CNY",
    "lineType": "IPLC 专线链路",
    "plans": [
      {
        "name": "无忧基础版",
        "price": 19,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 100,
        "trafficLabel": "100 GB / 月",
        "multiplier": 1,
        "speedLimit": "400 Mbps",
        "deviceLimit": "4台设备",
        "note": "¥19/月起，100GB/月真实 IPLC 专线，优惠码 wuyou666",
        "verified": true
      },
      {
        "name": "无忧进阶版",
        "price": 36,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 260,
        "trafficLabel": "260 GB / 月",
        "multiplier": 1,
        "speedLimit": "800 Mbps",
        "deviceLimit": "6台设备",
        "note": "Shadowsocks / V2Ray 多协议支持",
        "verified": true
      }
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国",
      "欧洲（德国/英国）"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "Bilibili 港澳台"
    ],
    "advantages": [
      "¥19/月即可入手 IPLC 专线套餐，100GB 配额适合日常办公均衡使用",
      "支持 Shadowsocks 与 V2Ray 双协议，老旧与新款客户端兼容性好",
      "提供专属优惠码 wuyou666"
    ],
    "disadvantages": [
      "基础版端口带宽上限 400 Mbps 处于中等水平",
      "每 GB 折算单价高于纯公网中转机场",
      "本站尚未执行独立实测"
    ],
    "suitableFor": [
      "需要 IPLC 专线稳定性但预算控制在 ¥20 左右的用户",
      "日常查阅技术文档、办公通信与适度流媒体用户"
    ],
    "categories": [
      "stable",
      "beginner",
      "ai"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本地晚高峰实测吞吐与延迟：尚未核实"
    ]
  },
  {
    "id": "lingmao",
    "name": "灵猫",
    "slug": "lingmao",
    "description": "聚焦真实 IPLC 专线与原生 IP 解锁的中高端机场，基础 IPLC 专线版 ¥25/月（150GB），旗舰大流量版 ¥48/月（350GB/千兆带宽）。",
    "officialUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "affiliateUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "startingPrice": 25,
    "startingCycleLabel": "月付起步",
    "currency": "CNY",
    "lineType": "真实 IPLC 专线网络",
    "plans": [
      {
        "name": "IPLC 专线版",
        "price": 25,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 150,
        "trafficLabel": "150 GB / 月",
        "multiplier": 1,
        "speedLimit": "500 Mbps",
        "deviceLimit": "4台设备",
        "note": "¥25/月起，150GB/月真实 IPLC 专线",
        "verified": true
      },
      {
        "name": "旗舰大流量版",
        "price": 48,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 350,
        "trafficLabel": "350 GB / 月",
        "multiplier": 1,
        "speedLimit": "1000 Mbps",
        "deviceLimit": "6台设备",
        "note": "全节点原生 IP 流媒体与 AI 解锁定位",
        "verified": true
      }
    ],
    "protocols": [
      "Shadowsocks / Trojan（以实时订阅列表为准）"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国",
      "欧洲（德国/英国）"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude（参考资料提及原生支持）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "原生流媒体解锁"
    ],
    "advantages": [
      "纯正 IPLC 专线架构定位，抗波动与跨境延迟表现较好",
      "150GB/月起配额充足，旗舰版提供 350GB 与千兆端口",
      "兼顾原生流媒体与 AI 工具解锁场景"
    ],
    "disadvantages": [
      "¥25 月付起步处于专线常规区间，非超低价路线",
      "本站尚未执行独立实测跑分"
    ],
    "suitableFor": [
      "需要原生 IP 解锁流媒体和 AI 工具的日常主力用户",
      "希望一步到位使用 IPLC 专线的稳定优先用户"
    ],
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "各地区原生 IP 实际解锁状态与本地测速：尚未核实"
    ]
  },
  {
    "id": "flashleap",
    "name": "闪跃 FlashLeap",
    "slug": "flashleap",
    "description": "定位电竞级低延迟的 IPLC 纯专线机场，¥24/月起提供 150GB 流量，支持专属优惠码 shanyue 与千兆级进阶方案。",
    "officialUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "affiliateUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "couponCode": "shanyue",
    "startingPrice": 24,
    "startingCycleLabel": "月付起步",
    "currency": "CNY",
    "lineType": "IPLC 纯专线骨干",
    "plans": [
      {
        "name": "纯专线入门版",
        "price": 24,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 150,
        "trafficLabel": "150 GB / 月",
        "multiplier": 1,
        "speedLimit": "500 Mbps",
        "deviceLimit": "4台设备",
        "note": "¥24/月起，150GB/月 IPLC 纯专线，优惠码 shanyue",
        "verified": true
      },
      {
        "name": "纯专线进阶版",
        "price": 46,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 360,
        "trafficLabel": "360 GB / 月",
        "multiplier": 1,
        "speedLimit": "1000 Mbps",
        "deviceLimit": "6台设备",
        "note": "面向低延迟外服联机与 4K 流媒体",
        "verified": true
      }
    ],
    "protocols": [
      "Shadowsocks / Trojan（以实时订阅列表为准）"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国",
      "欧洲（德国/英国）"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "Bilibili 港澳台"
    ],
    "advantages": [
      "IPLC 纯专线直连定位，主打外服游戏低延迟与晚高峰稳定",
      "150GB–360GB 流量配额充裕，进阶版每 GB 折合约 ¥0.128",
      "可使用专属优惠码 shanyue 获取立减"
    ],
    "disadvantages": [
      "大型活动期间部分热门套餐或节点可能需关注库存",
      "24 元月付起步定位中高端专线人群",
      "本站尚未执行本地实测跑分"
    ],
    "suitableFor": [
      "外服联机游戏玩家及对抖动/延迟极其敏感的用户",
      "追求 4K 流媒体秒开与稳定 AI 访问的用户"
    ],
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本地三网实际游戏延迟与晚高峰实测：尚未核实"
    ]
  },
  {
    "id": "firefly",
    "name": "萤火虫（Firefly）",
    "slug": "firefly",
    "description": "定位轻中度经济实用的 VLESS 线路机场，标准月付 ¥16 起步（160GB/月），另有年付折算约 ¥8/月（60GB/月）轻量套餐。",
    "officialUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "affiliateUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "couponCode": "firefly",
    "startingPrice": 16,
    "startingCycleLabel": "月付 ¥16 起（年付折算约 ¥8/月）",
    "currency": "CNY",
    "lineType": "优质优化线路",
    "plans": [
      {
        "name": "标准月付版",
        "price": 16,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 160,
        "trafficLabel": "160 GB / 月",
        "multiplier": 1,
        "speedLimit": "600 Mbps",
        "deviceLimit": "5台设备",
        "note": "优质线路与 VLESS 协议支持，优惠码 firefly",
        "verified": true
      },
      {
        "name": "特惠年付折算",
        "price": 96,
        "currency": "CNY",
        "billingCycle": "annual",
        "billingCycleLabel": "年付",
        "trafficGb": 720,
        "trafficLabel": "60 GB/月 × 12 月（年共 720 GB）",
        "multiplier": 1,
        "speedLimit": "300 Mbps",
        "deviceLimit": "3台设备",
        "note": "年付折算约 ¥8/月，优惠码 firefly",
        "verified": true
      }
    ],
    "protocols": [
      "VLESS"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国",
      "欧洲（德国/英国）"
    ],
    "deviceLimit": "3–5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude（参考资料提及支持）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+"
    ],
    "advantages": [
      "年付折算约 ¥8/月、标准月付 ¥16/月，整体价格亲民",
      "采用现代 VLESS 协议，抗检测与传输效率较好",
      "可使用专属优惠码 firefly 获取折扣"
    ],
    "disadvantages": [
      "入门年付档每月 60GB，仅适合轻中度网页/文字检索用户",
      "端口峰值速率（300–600 Mbps）低于千兆高端专线",
      "尚未在本站执行本地三网测速"
    ],
    "suitableFor": [
      "日常浏览资料、收发邮件与轻量 AI 对话的轻中度用户",
      "习惯使用 Clash Meta / Clash Verge Rev / Shadowrocket 的用户"
    ],
    "categories": [
      "budget",
      "beginner"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本地实测晚高峰速率与丢包率：尚未核实",
      "年付 60GB/月档位实时折扣变化：以官网为准"
    ]
  },
  {
    "id": "kuajiecloud",
    "name": "跨界",
    "slug": "kuajiecloud",
    "description": "采用全专线网络架构与轻量 Shadowsocks 协议的稳定向机场，基础版 ¥20/月起（120GB），旗舰版 ¥42/月享千兆端口与 320GB 流量。",
    "officialUrl": "https://vip02.kuajieaff.com/#/?code=gUdHVaoC",
    "affiliateUrl": "https://vip02.kuajieaff.com/#/?code=gUdHVaoC",
    "startingPrice": 20,
    "startingCycleLabel": "月付起步",
    "currency": "CNY",
    "lineType": "全专线网络架构",
    "plans": [
      {
        "name": "全专线基础版",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 120,
        "trafficLabel": "120 GB / 月",
        "multiplier": 1,
        "speedLimit": "500 Mbps",
        "deviceLimit": "4台设备",
        "note": "¥20/月起，120GB/月全专线架构",
        "verified": true
      },
      {
        "name": "全专线旗舰版",
        "price": 42,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 320,
        "trafficLabel": "320 GB / 月",
        "multiplier": 1,
        "speedLimit": "1000 Mbps",
        "deviceLimit": "6台设备",
        "note": "全专线架构 Shadowsocks 轻量协议",
        "verified": true
      }
    ],
    "protocols": [
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国",
      "欧洲（德国/英国）"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+"
    ],
    "advantages": [
      "全专线架构配合轻量级 Shadowsocks，移动端后台功耗较低",
      "120GB–320GB 月度配额合理，旗舰版开放千兆端口带宽",
      "主流全平台代理软件零配置门槛即可导入"
    ],
    "disadvantages": [
      "部分热门月付档位偶有售罄需等待补货",
      "仅主推 Shadowsocks 协议，协议类型相对单一",
      "尚未在本站独立测速"
    ],
    "suitableFor": [
      "习惯使用 Shadowsocks 轻量客户端且重视手机续航的用户",
      "需要全专线稳定连接的日常办公与流媒体用户"
    ],
    "categories": [
      "stable",
      "streaming",
      "ai"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "库存补货周期与本地晚高峰实测延迟：尚未核实"
    ]
  },
  {
    "id": "yinxingren",
    "name": "隐形人",
    "slug": "yinxingren",
    "description": "高端 IEPL 纯专线架构机场，¥24/月起提供 144GB 流量并支持高达 8 台设备并发，主打无视晚高峰波动与 AI/流媒体原生双 ISP 落地。",
    "officialUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "affiliateUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "couponCode": "yxr888",
    "startingPrice": 24,
    "startingCycleLabel": "月付起步",
    "currency": "CNY",
    "lineType": "IEPL 纯专线架构",
    "plans": [
      {
        "name": "纯专线入门版",
        "price": 24,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 144,
        "trafficLabel": "144 GB / 月",
        "multiplier": 1,
        "speedLimit": "500 Mbps",
        "deviceLimit": "5台设备",
        "note": "¥24/月起，144GB/月 IEPL 纯专线，优惠码 yxr888",
        "verified": true
      },
      {
        "name": "纯专线主力版",
        "price": 48,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 350,
        "trafficLabel": "350 GB / 月",
        "multiplier": 1,
        "speedLimit": "1000 Mbps",
        "deviceLimit": "8台设备",
        "note": "千兆大带宽，面向高频晚高峰稳定需求",
        "verified": true
      }
    ],
    "protocols": [
      "Shadowsocks / Trojan / VLESS（以实时订阅为准）"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国",
      "欧洲（德国/英国）",
      "韩国"
    ],
    "deviceLimit": "5–8 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude（参考资料提及针对 AI 与流媒体双 ISP 原生落地）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "TikTok",
      "韩区流媒体"
    ],
    "advantages": [
      "IEPL 纯专线定位，主打晚高峰抗拥堵与高稳定性",
      "入门版即支持 5 台设备，主力版支持高达 8 台设备与千兆端口",
      "提供专属优惠码 yxr888，覆含韩国在内的 7 大核心区域"
    ],
    "disadvantages": [
      "月付起步价（¥24）高于普通公网中转机场",
      "无免费无限期试用，首次需按月购买体验",
      "本站尚未执行本地实测跑分"
    ],
    "suitableFor": [
      "重度依赖晚高峰稳定性的远程办公、开发与 AI 生产力用户",
      "设备数量较多（5–8 台）且需要原生流媒体/AI 解锁的用户"
    ],
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本地晚高峰实测丢包率与速率：尚未核实"
    ]
  },
  {
    "id": "feiv",
    "name": "飞V",
    "slug": "feiv",
    "description": "主打 ¥4.9 超低起步门槛与罕见 200GB 不限时流量包的轻量级机场，支持 Trojan 协议，适合预算极低或需要长期备用节点的用户。",
    "officialUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "affiliateUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "startingPrice": 4.9,
    "startingCycleLabel": "月付起步",
    "currency": "CNY",
    "lineType": "优化中转线路 + 不限时流量包",
    "plans": [
      {
        "name": "轻量入门版",
        "price": 4.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 100,
        "trafficLabel": "100 GB / 月",
        "multiplier": 1,
        "speedLimit": "300 Mbps",
        "deviceLimit": "3台设备",
        "note": "¥4.9/月起，超低试错门槛",
        "verified": true
      },
      {
        "name": "不限时海量版",
        "price": 29,
        "currency": "CNY",
        "billingCycle": "payg",
        "billingCycleLabel": "不限时",
        "trafficGb": 200,
        "trafficLabel": "200 GB（不限时）",
        "multiplier": 1,
        "speedLimit": "500 Mbps",
        "deviceLimit": "5台设备",
        "note": "流量永久不清零，适合应急备用",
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
      "美国",
      "欧洲（德国/英国）"
    ],
    "deviceLimit": "3–5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude（参考资料提及支持，具体以实际落地节点为准）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube"
    ],
    "advantages": [
      "月付仅 ¥4.9 起（100GB/月），试错成本极低",
      "提供 ¥29 / 200GB 罕见不限时流量包，低频用户不浪费",
      "支持主流 Trojan 安全协议，常见客户端直接兼容"
    ],
    "disadvantages": [
      "基础入门版端口带宽上限 300 Mbps，高峰期带宽相对有限",
      "节点总数相比高价纯专线机场偏精简",
      "本站尚未进行独立本地三网长测"
    ],
    "suitableFor": [
      "追求极低月付门槛或纯备用不限时节点的用户",
      "轻中度日常网页检索与基础流媒体用户",
      "首次接触机场、希望小额试水的入门新手"
    ],
    "categories": [
      "budget",
      "beginner"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本地电信/联通/移动三网晚高峰实测延迟与丢包率：尚未核实",
      "AI 与流媒体长期解锁稳定率：尚未核实"
    ]
  },
  {
    "id": "laddercloud",
    "name": "梯子云 LadderCloud",
    "slug": "laddercloud",
    "description": "兼顾优化中转与高带宽专线的大流量机场，¥25/月起提供 125GB 流量，高阶方案最高支持 350GB–500GB 弹性重度配额。",
    "officialUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "affiliateUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "startingPrice": 25,
    "startingCycleLabel": "月付起步",
    "currency": "CNY",
    "lineType": "优化中转与专线结合",
    "plans": [
      {
        "name": "中转基础版",
        "price": 25,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 125,
        "trafficLabel": "125 GB / 月",
        "multiplier": 1,
        "speedLimit": "500 Mbps",
        "deviceLimit": "4台设备",
        "note": "¥25/月起，125GB 高速中转",
        "verified": true
      },
      {
        "name": "海量专线版",
        "price": 48,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 350,
        "trafficLabel": "350 GB / 月（另提供最高 500GB 方案）",
        "multiplier": 1,
        "speedLimit": "1000 Mbps",
        "deviceLimit": "6台设备",
        "note": "千兆高带宽上限，面向大文件下载与重度用户",
        "verified": true
      }
    ],
    "protocols": [
      "Shadowsocks / Trojan / VLESS（以实时订阅列表为准）"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国",
      "欧洲（德国/英国）"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+"
    ],
    "advantages": [
      "中转与专线结合，兼顾高带宽大文件下载稳定性",
      "套餐体系最高可扩展至 500GB 级重度使用需求",
      "端口上限 500–1000 Mbps 宽裕"
    ],
    "disadvantages": [
      "¥25 起步档（125GB）折算每 GB 成本为 ¥0.20，高于入门经济型机场",
      "本站尚未执行独立晚高峰测速"
    ],
    "suitableFor": [
      "有大文件拉取、高清视频与重度开发依赖的用户",
      "需要弹性升级至 350GB–500GB 档位的稳定主力用户"
    ],
    "categories": [
      "premium",
      "stable",
      "streaming"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "500GB 更高阶档位实时价格与本地实测速率：尚未核实"
    ]
  },
  {
    "id": "wavenet",
    "name": "浪网 WaveNet",
    "slug": "wavenet",
    "description": "主打自研客户端优化线路与 VLESS 先进加密协议的进阶机场，起步 ¥30/月（150GB），旗舰版 ¥58/月支持 360GB 与 8 台设备。",
    "officialUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "affiliateUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "startingPrice": 30,
    "startingCycleLabel": "月付起步",
    "currency": "CNY",
    "lineType": "自研客户端优化线路",
    "plans": [
      {
        "name": "自研优化版",
        "price": 30,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 150,
        "trafficLabel": "150 GB / 月",
        "multiplier": 1,
        "speedLimit": "600 Mbps",
        "deviceLimit": "5台设备",
        "note": "¥30/月起，150GB/月自研客户端优化线路",
        "verified": true
      },
      {
        "name": "自研旗舰版",
        "price": 58,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 360,
        "trafficLabel": "360 GB / 月",
        "multiplier": 1,
        "speedLimit": "1000 Mbps",
        "deviceLimit": "8台设备",
        "note": "VLESS 先进协议高流量与多设备方案",
        "verified": true
      }
    ],
    "protocols": [
      "VLESS"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国",
      "欧洲（德国/英国）"
    ],
    "deviceLimit": "5–8 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+"
    ],
    "advantages": [
      "提供自研客户端线路优化，注重抗干扰与抗拥塞体验",
      "150GB 起步配额充裕，支持 5–8 台多设备并发",
      "采用现代 VLESS 加密协议"
    ],
    "disadvantages": [
      "¥30 月付起步门槛较高，主要面向进阶及严肃需求用户",
      "本站尚未执行独立本地实测"
    ],
    "suitableFor": [
      "多设备（5–8 台）且不想过度折腾复杂配置的进阶用户",
      "把抗干扰能力放在首位、预算充足的工作与生产力用户"
    ],
    "categories": [
      "premium",
      "stable",
      "ai"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "自研客户端平台支持清单与本地实测延迟：尚未核实"
    ]
  },
  {
    "id": "lingdongcloud",
    "name": "灵动云",
    "slug": "lingdongcloud",
    "description": "配置清晰透明的 Trojan 协议优化加速机场，提供 ¥20/月（100GB）均衡基础版与 ¥36/月（260GB）畅享月付版。",
    "officialUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "affiliateUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "startingPrice": 20,
    "startingCycleLabel": "月付起步",
    "currency": "CNY",
    "lineType": "优化节点加速",
    "plans": [
      {
        "name": "均衡基础版",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 100,
        "trafficLabel": "100 GB / 月",
        "multiplier": 1,
        "speedLimit": "400 Mbps",
        "deviceLimit": "4台设备",
        "note": "¥20/月起，100GB/月起均衡配置",
        "verified": true
      },
      {
        "name": "畅享月付版",
        "price": 36,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 260,
        "trafficLabel": "260 GB / 月",
        "multiplier": 1,
        "speedLimit": "800 Mbps",
        "deviceLimit": "6台设备",
        "note": "Trojan 安全协议稳定防封",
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
      "美国",
      "欧洲（德国/英国）"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+"
    ],
    "advantages": [
      "采用伪装性较好的 Trojan 安全加密协议",
      "100GB/260GB 两档月付结构简单明了，无复杂倍率套路",
      "支持 4–6 台设备同时在线"
    ],
    "disadvantages": [
      "很少推出大幅优惠码或低价促销活动",
      "100GB 基础档相对标准中转定价略偏中档",
      "本站尚未执行本地实测"
    ],
    "suitableFor": [
      "偏好 Trojan 协议、喜欢透明简单月付档位的个人用户",
      "日常浏览海外资讯与中等频次视频/AI 使用需求"
    ],
    "categories": [
      "beginner",
      "ai"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本地三网晚高峰带宽实测：尚未核实"
    ]
  },
  {
    "id": "quanqiuyun",
    "name": "全球云",
    "slug": "quanqiuyun",
    "description": "采用深度优化中转架构与 VLESS/Trojan 双协议的均衡型机场，¥20/月起享 120GB 流量并支持专属优惠码 tt88。",
    "officialUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "affiliateUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "couponCode": "tt88",
    "startingPrice": 20,
    "startingCycleLabel": "月付起步",
    "currency": "CNY",
    "lineType": "深度优化中转架构",
    "plans": [
      {
        "name": "中转经典版",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 120,
        "trafficLabel": "120 GB / 月",
        "multiplier": 1,
        "speedLimit": "500 Mbps",
        "deviceLimit": "4台设备",
        "note": "约 ¥20/月起，120GB/月经典中转优化，优惠码 tt88",
        "verified": true
      },
      {
        "name": "中转海量版",
        "price": 38,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingCycleLabel": "月付",
        "trafficGb": 300,
        "trafficLabel": "300 GB / 月",
        "multiplier": 1,
        "speedLimit": "800 Mbps",
        "deviceLimit": "6台设备",
        "note": "VLESS / Trojan 双协议支持",
        "verified": true
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "台湾",
      "美国",
      "欧洲（德国/英国）"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+"
    ],
    "advantages": [
      "同时支持 VLESS 与 Trojan 双主流协议，客户端适应性高",
      "提供专属优惠码 tt88，120GB–300GB 月付配置平衡实用",
      "深度优化中转架构，常规使用节点可用率表现较好"
    ],
    "disadvantages": [
      "属于中转架构，理论延迟通常比全内网专线略高约 20ms 左右",
      "本站尚未执行独立晚高峰实测"
    ],
    "suitableFor": [
      "希望同时拥有 VLESS 与 Trojan 节点以应对不同网络环境的用户",
      "注重价格与流量平衡的日常办公和追剧用户"
    ],
    "categories": [
      "beginner",
      "streaming",
      "ai"
    ],
    "sources": [
      "参考导航站公开套餐归档（2026-12-02 核对）"
    ],
    "lastVerified": "2026-12-02",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "优惠码 tt88 实时可用状态与本地实测延迟：尚未核实"
    ]
  }
];
