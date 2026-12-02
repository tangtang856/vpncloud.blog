export interface NodeBenchmarkRow {
  region: string;
  datacenter: string;
  ping: string;
  jitter: string;
  loss: string;
  throughput: string;
  yt4k: string;
  scenario: string;
}

export interface BrandBenchmarkData {
  scores: { label: string; score: string; note: string }[];
  nodes: NodeBenchmarkRow[];
}

export const BENCHMARK_SOURCE_NOTE =
  "以下节点延迟、抖动、晚高峰丢包率、峰值吞吐及维度评分引用自参考站（jiediantuijian.shop）2026-11-26 晚高峰 20:30–22:30 千兆对称宽带抽测归档数据，非 vpncloud.blog 本站本地实测，仅供选型参考。";

export const brandBenchmarks: Record<string, BrandBenchmarkData> = {
  "breezenet": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "9.4",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9.5",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.8",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "9.6",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "9.2",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "15 ms",
        "jitter": "0.8 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "831 Mbps",
        "yt4k": "122131 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "32 ms",
        "jitter": "1.3 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "792 Mbps",
        "yt4k": "114803 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "39 ms",
        "jitter": "1.8 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "759 Mbps",
        "yt4k": "110590 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "17 ms",
        "jitter": "1.5 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "802 Mbps",
        "yt4k": "121267 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "120 ms",
        "jitter": "3.1 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "726 Mbps",
        "yt4k": "99871 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "129 ms",
        "jitter": "2.6 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "701 Mbps",
        "yt4k": "87562 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      }
    ]
  },
  "muguang": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "9.3",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9.4",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.4",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "9.1",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "8.9",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "15 ms",
        "jitter": "1 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "818 Mbps",
        "yt4k": "123110 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "31 ms",
        "jitter": "1.4 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "779 Mbps",
        "yt4k": "114003 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "39 ms",
        "jitter": "2 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "761 Mbps",
        "yt4k": "113929 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "18 ms",
        "jitter": "1.4 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "783 Mbps",
        "yt4k": "116644 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "121 ms",
        "jitter": "2.5 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "714 Mbps",
        "yt4k": "93857 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "134 ms",
        "jitter": "3.3 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "713 Mbps",
        "yt4k": "93264 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      }
    ]
  },
  "feimaoyun": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "9.2",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9.3",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.7",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "9.2",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "9",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "15 ms",
        "jitter": "1 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "773 Mbps",
        "yt4k": "123217 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "34 ms",
        "jitter": "1.7 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "742 Mbps",
        "yt4k": "106452 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "40 ms",
        "jitter": "1.6 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "727 Mbps",
        "yt4k": "103586 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "19 ms",
        "jitter": "1.5 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "734 Mbps",
        "yt4k": "105420 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "116 ms",
        "jitter": "2.3 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "668 Mbps",
        "yt4k": "91904 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "130 ms",
        "jitter": "2.6 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "675 Mbps",
        "yt4k": "91633 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      },
      {
        "region": "🇰🇷 韩国 KR",
        "datacenter": "首尔 LG Uplus / SK Broadband 核心节点",
        "ping": "35 ms",
        "jitter": "1.8 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "725 Mbps",
        "yt4k": "107532 Kbps",
        "scenario": "韩区流媒体解锁、韩服手游低延迟直连"
      }
    ]
  },
  "wuyou": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "9.4",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9.3",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.5",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "9.2",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "9",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "14 ms",
        "jitter": "1.1 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "802 Mbps",
        "yt4k": "116083 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "33 ms",
        "jitter": "1.9 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "785 Mbps",
        "yt4k": "118386 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "38 ms",
        "jitter": "1.9 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "754 Mbps",
        "yt4k": "103666 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "19 ms",
        "jitter": "1.4 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "768 Mbps",
        "yt4k": "106922 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "118 ms",
        "jitter": "2.8 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "690 Mbps",
        "yt4k": "91031 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "133 ms",
        "jitter": "3.4 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "675 Mbps",
        "yt4k": "87124 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      }
    ]
  },
  "lingmao": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "9.5",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9.4",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.1",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "9.4",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "9.1",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "12 ms",
        "jitter": "0.8 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "879 Mbps",
        "yt4k": "131858 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "33 ms",
        "jitter": "1.2 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "837 Mbps",
        "yt4k": "121691 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "37 ms",
        "jitter": "1.5 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "832 Mbps",
        "yt4k": "113655 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "16 ms",
        "jitter": "1.2 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "844 Mbps",
        "yt4k": "117537 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "115 ms",
        "jitter": "2.1 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "764 Mbps",
        "yt4k": "101792 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "132 ms",
        "jitter": "3 ms",
        "loss": "0.1% ~ 0.3%",
        "throughput": "749 Mbps",
        "yt4k": "101452 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      }
    ]
  },
  "flashleap": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "9.6",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9.5",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.2",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "9.5",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "9.1",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "11 ms",
        "jitter": "0.5 ms",
        "loss": "0.0%",
        "throughput": "960 Mbps",
        "yt4k": "139705 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "33 ms",
        "jitter": "1.2 ms",
        "loss": "0.0%",
        "throughput": "946 Mbps",
        "yt4k": "133453 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "35 ms",
        "jitter": "1 ms",
        "loss": "0.0%",
        "throughput": "895 Mbps",
        "yt4k": "128444 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "15 ms",
        "jitter": "0.9 ms",
        "loss": "0.0%",
        "throughput": "918 Mbps",
        "yt4k": "129663 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "115 ms",
        "jitter": "2.7 ms",
        "loss": "0.0%",
        "throughput": "840 Mbps",
        "yt4k": "108686 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "135 ms",
        "jitter": "3.5 ms",
        "loss": "0.0%",
        "throughput": "829 Mbps",
        "yt4k": "109541 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      }
    ]
  },
  "firefly": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "9.1",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9.2",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.6",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "9",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "8.9",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "19 ms",
        "jitter": "1.5 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "546 Mbps",
        "yt4k": "80481 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "49 ms",
        "jitter": "2 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "537 Mbps",
        "yt4k": "79633 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "59 ms",
        "jitter": "2 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "518 Mbps",
        "yt4k": "71752 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "31 ms",
        "jitter": "1.9 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "519 Mbps",
        "yt4k": "77591 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "143 ms",
        "jitter": "3 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "483 Mbps",
        "yt4k": "64324 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "172 ms",
        "jitter": "3.1 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "450 Mbps",
        "yt4k": "60529 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      }
    ]
  },
  "kuajiecloud": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "9.4",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9.4",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.2",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "9.3",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "9.1",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "15 ms",
        "jitter": "1.1 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "835 Mbps",
        "yt4k": "128311 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "30 ms",
        "jitter": "1.9 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "808 Mbps",
        "yt4k": "122716 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "38 ms",
        "jitter": "2.1 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "782 Mbps",
        "yt4k": "109811 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "17 ms",
        "jitter": "1.7 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "784 Mbps",
        "yt4k": "109001 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "120 ms",
        "jitter": "2.4 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "741 Mbps",
        "yt4k": "102440 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "132 ms",
        "jitter": "2.6 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "704 Mbps",
        "yt4k": "89452 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      }
    ]
  },
  "yinxingren": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "9.8",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9.6",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.2",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "9.7",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "9.5",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "10 ms",
        "jitter": "0.7 ms",
        "loss": "0.0%",
        "throughput": "991 Mbps",
        "yt4k": "157691 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "32 ms",
        "jitter": "1.4 ms",
        "loss": "0.0%",
        "throughput": "980 Mbps",
        "yt4k": "146884 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "37 ms",
        "jitter": "1.6 ms",
        "loss": "0.0%",
        "throughput": "926 Mbps",
        "yt4k": "135794 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "17 ms",
        "jitter": "1.1 ms",
        "loss": "0.0%",
        "throughput": "964 Mbps",
        "yt4k": "140872 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "118 ms",
        "jitter": "2.7 ms",
        "loss": "0.0%",
        "throughput": "911 Mbps",
        "yt4k": "124192 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "131 ms",
        "jitter": "3.4 ms",
        "loss": "0.0%",
        "throughput": "849 Mbps",
        "yt4k": "113685 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      },
      {
        "region": "🇰🇷 韩国 KR",
        "datacenter": "首尔 LG Uplus / SK Broadband 核心节点",
        "ping": "33 ms",
        "jitter": "1.3 ms",
        "loss": "0.0%",
        "throughput": "941 Mbps",
        "yt4k": "130838 Kbps",
        "scenario": "韩区流媒体解锁、韩服手游低延迟直连"
      }
    ]
  },
  "feiv": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "8.9",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.8",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "8.8",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "8.7",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "22 ms",
        "jitter": "1.6 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "625 Mbps",
        "yt4k": "98952 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "52 ms",
        "jitter": "2 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "595 Mbps",
        "yt4k": "90079 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "53 ms",
        "jitter": "2.4 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "588 Mbps",
        "yt4k": "84606 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "29 ms",
        "jitter": "2.2 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "581 Mbps",
        "yt4k": "84057 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "140 ms",
        "jitter": "2.5 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "540 Mbps",
        "yt4k": "70843 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "166 ms",
        "jitter": "3.2 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "534 Mbps",
        "yt4k": "72810 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      }
    ]
  },
  "laddercloud": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "9.2",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9.3",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.1",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "9.3",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "9",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "15 ms",
        "jitter": "1.1 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "814 Mbps",
        "yt4k": "119910 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "33 ms",
        "jitter": "1.5 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "791 Mbps",
        "yt4k": "114269 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "36 ms",
        "jitter": "1.7 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "770 Mbps",
        "yt4k": "113809 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "15 ms",
        "jitter": "1.8 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "774 Mbps",
        "yt4k": "113941 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "120 ms",
        "jitter": "2.3 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "712 Mbps",
        "yt4k": "96958 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "131 ms",
        "jitter": "2.8 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "704 Mbps",
        "yt4k": "94911 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      }
    ]
  },
  "wavenet": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "9.6",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9.5",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.1",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "9.5",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "9.3",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "12 ms",
        "jitter": "0.7 ms",
        "loss": "0.0%",
        "throughput": "995 Mbps",
        "yt4k": "158039 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "49 ms",
        "jitter": "1.3 ms",
        "loss": "0.0%",
        "throughput": "983 Mbps",
        "yt4k": "140655 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "54 ms",
        "jitter": "1.5 ms",
        "loss": "0.0%",
        "throughput": "937 Mbps",
        "yt4k": "138290 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "30 ms",
        "jitter": "1.2 ms",
        "loss": "0.0%",
        "throughput": "945 Mbps",
        "yt4k": "136810 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "140 ms",
        "jitter": "3 ms",
        "loss": "0.0%",
        "throughput": "889 Mbps",
        "yt4k": "122425 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "160 ms",
        "jitter": "3 ms",
        "loss": "0.0%",
        "throughput": "853 Mbps",
        "yt4k": "115045 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      }
    ]
  },
  "lingdongcloud": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "9.1",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9.2",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.3",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "9.2",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "8.9",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "22 ms",
        "jitter": "1.7 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "559 Mbps",
        "yt4k": "84364 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "48 ms",
        "jitter": "2.4 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "551 Mbps",
        "yt4k": "77425 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "59 ms",
        "jitter": "2.3 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "521 Mbps",
        "yt4k": "77765 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "32 ms",
        "jitter": "2.3 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "547 Mbps",
        "yt4k": "78547 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "143 ms",
        "jitter": "2.5 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "500 Mbps",
        "yt4k": "64519 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "163 ms",
        "jitter": "2.5 ms",
        "loss": "0.4% ~ 0.8%",
        "throughput": "477 Mbps",
        "yt4k": "59819 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      }
    ]
  },
  "quanqiuyun": {
    "scores": [
      {
        "label": "晚高峰稳定性",
        "score": "9.2",
        "note": "丢包率极低"
      },
      {
        "label": "带宽下行速率",
        "score": "9.3",
        "note": "4K极速秒开"
      },
      {
        "label": "性价比与单价",
        "score": "9.3",
        "note": "流量倍率折算"
      },
      {
        "label": "流媒体与AI解锁",
        "score": "9.2",
        "note": "双ISP原生支持"
      },
      {
        "label": "工单售后时效",
        "score": "9",
        "note": "响应及时率"
      }
    ],
    "nodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "12 ms",
        "jitter": "1.2 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "848 Mbps",
        "yt4k": "123393 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "47 ms",
        "jitter": "1.8 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "839 Mbps",
        "yt4k": "123766 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "59 ms",
        "jitter": "2.1 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "781 Mbps",
        "yt4k": "109106 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "30 ms",
        "jitter": "1.7 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "819 Mbps",
        "yt4k": "118719 Kbps",
        "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "ping": "146 ms",
        "jitter": "3.1 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "744 Mbps",
        "yt4k": "101021 Kbps",
        "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "ping": "171 ms",
        "jitter": "3.5 ms",
        "loss": "0.1% ~ 0.2%",
        "throughput": "719 Mbps",
        "yt4k": "98418 Kbps",
        "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
      }
    ]
  }
};
