import fs from "node:fs";
import path from "node:path";
import { airports, Airport, LAST_UPDATED, Plan, SITE_DOMAIN } from "../src/data/airports.ts";
import { BENCHMARK_SOURCE_NOTE, brandBenchmarks } from "../src/data/benchmarks.ts";
import { articles, glossaryItems, guides } from "../src/data/content.ts";
import {
  breadcrumbSchema,
  calcEffectivePerGb,
  esc,
  formatStatusBadge,
  getBasePrefix,
  PageMeta,
  renderAirportCard,
  renderPageShell,
  renderPagerNav,
  toRel
} from "./templates.ts";

const CONTEXT_LINK_RULES: { pattern: RegExp; target: string }[] = [
  { pattern: /微风网络\s*Breezenet|微风网络/g, target: "review/breezenet/index.html" },
  { pattern: /暮光网络/g, target: "review/muguang/index.html" },
  { pattern: /飞猫云/g, target: "review/feimaoyun/index.html" },
  { pattern: /闪跃\s*FlashLeap|闪跃/g, target: "review/flashleap/index.html" },
  { pattern: /萤火虫（Firefly）|萤火虫/g, target: "review/firefly/index.html" },
  { pattern: /隐形人/g, target: "review/yinxingren/index.html" },
  { pattern: /梯子云\s*LadderCloud|梯子云/g, target: "review/laddercloud/index.html" },
  { pattern: /浪网\s*WaveNet|浪网/g, target: "review/wavenet/index.html" },
  { pattern: /灵动云/g, target: "review/lingdongcloud/index.html" },
  { pattern: /全球云/g, target: "review/quanqiuyun/index.html" },
  { pattern: /飞V/g, target: "review/feiv/index.html" },
  { pattern: /灵猫/g, target: "review/lingmao/index.html" },
  { pattern: /跨界/g, target: "review/kuajiecloud/index.html" },
  { pattern: /无忧/g, target: "review/wuyou/index.html" },
  { pattern: /IEPL\/IPLC|IPLC\/IEPL/g, target: "glossary/iepl-iplc/index.html" },
  { pattern: /流量倍率/g, target: "glossary/traffic-multiplier/index.html" },
  { pattern: /原生\s*IP/g, target: "glossary/native-ip-unlock/index.html" },
  { pattern: /TUN\s*模式|TUN\s*虚拟网卡/g, target: "glossary/clash-rules-tun/index.html" },
  { pattern: /横向对比工具|横向比较工具/g, target: "compare/index.html" },
  { pattern: /性价比排行榜/g, target: "ranking/value/index.html" }
];

function linkifyProseText(text: string, base: string, currentRelPath: string, usedTargets: Set<string>): string {
  // Single-pass scan for first-mention contextual links (max 4 inline links per page, max 1 per target)
  if (usedTargets.size >= 4) return esc(text);

  interface MatchSpan { start: number; end: number; text: string; target: string }
  const candidates: MatchSpan[] = [];
  for (const rule of CONTEXT_LINK_RULES) {
    if (rule.target === currentRelPath || usedTargets.has(rule.target)) continue;
    rule.pattern.lastIndex = 0;
    const m = rule.pattern.exec(text);
    if (m) {
      candidates.push({ start: m.index, end: m.index + m[0].length, text: m[0], target: rule.target });
    }
  }
  if (!candidates.length) return esc(text);

  candidates.sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
  const chosen: MatchSpan[] = [];
  let cursor = 0;
  for (const c of candidates) {
    if (usedTargets.size + chosen.length >= 4) break;
    if (c.start < cursor || usedTargets.has(c.target)) continue;
    chosen.push(c);
    usedTargets.add(c.target);
    cursor = c.end;
  }

  let out = "";
  let pos = 0;
  for (const c of chosen) {
    out += esc(text.slice(pos, c.start));
    out += `<a href="${toRel(base, c.target)}">${esc(c.text)}</a>`;
    pos = c.end;
  }
  out += esc(text.slice(pos));
  return out;
}

function getCategoryHubLinks(category: string): { label: string; path: string }[] {
  if (category.includes("AI") || category.includes("生产力")) {
    return [
      { label: "AI 服务机场推荐专题", path: "recommend/ai/index.html" },
      { label: "Clash 覆写固定 AI 节点教程", path: "guides/clash-custom-rules-override/index.html" },
      { label: "原生 IP 与解锁词条", path: "glossary/native-ip-unlock/index.html" }
    ];
  }
  if (category.includes("流媒体") || category.includes("电商") || category.includes("游戏")) {
    return [
      { label: "流媒体解锁机场推荐", path: "recommend/streaming/index.html" },
      { label: "Apple TV 4K 流媒体教程", path: "guides/apple-tv-proxy-setup/index.html" },
      { label: "原生 IP 与流媒体解锁", path: "glossary/native-ip-unlock/index.html" }
    ];
  }
  if (category.includes("品牌对比")) {
    return [
      { label: "2–4 家机场横向比较工具", path: "compare/index.html" },
      { label: "2026 综合资料排行榜", path: "ranking/overall/index.html" },
      { label: "性价比排行榜（每 GB 计算）", path: "ranking/value/index.html" }
    ];
  }
  if (category.includes("线路") || category.includes("地区") || category.includes("专线")) {
    return [
      { label: "高端 IEPL/IPLC 专线推荐", path: "recommend/premium/index.html" },
      { label: "稳定性维度机场参考榜", path: "ranking/stable/index.html" },
      { label: "IEPL / IPLC 专线原理解析", path: "glossary/iepl-iplc/index.html" }
    ];
  }
  if (category.includes("协议") || category.includes("客户端") || category.includes("规则")) {
    return [
      { label: "Trojan / VLESS / SS 协议对比", path: "glossary/trojan-vless-ss/index.html" },
      { label: "Clash 分流规则与 TUN 模式", path: "glossary/clash-rules-tun/index.html" },
      { label: "全平台 30 篇教程中心", path: "guides/index.html" }
    ];
  }
  if (category.includes("故障") || category.includes("性能") || category.includes("安全") || category.includes("技巧")) {
    return [
      { label: "订阅链接导入与排查教程", path: "guides/subscription-setup/index.html" },
      { label: "DNS 泄露检测与修复教程", path: "guides/dns-leak-check-fix/index.html" },
      { label: "编辑政策与核验标准", path: "editorial-policy/index.html" }
    ];
  }
  return [
    { label: "新手入门梯子推荐", path: "recommend/beginner/index.html" },
    { label: "2026 性价比机场排行榜", path: "ranking/value/index.html" },
    { label: "2026 低预算机场排行榜", path: "ranking/budget/index.html" }
  ];
}

const ROOT = process.cwd();
export const INDEXNOW_KEY = "a7f3c9d1e4b842f09c6a1d8e3f5b7024";

interface SearchEntry {
  title: string;
  url: string;
  category: string;
  keywords: string;
  summary: string;
}

interface SitemapEntry {
  loc: string;
  lastmod: string;
}

const searchEntries: SearchEntry[] = [];
const sitemapEntries: SitemapEntry[] = [];

function writeHtmlPage(meta: PageMeta, bodyHtml: string, includeInSitemap = true) {
  const fullPath = path.join(ROOT, meta.relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, renderPageShell(meta, bodyHtml), "utf-8");

  if (includeInSitemap) {
    sitemapEntries.push({
      loc: `${SITE_DOMAIN}${meta.canonicalPath}`,
      lastmod: meta.updatedAt || LAST_UPDATED
    });
  }
}

function addSearch(entry: SearchEntry) {
  searchEntries.push(entry);
}

// ==========================================
// 1. HOME PAGE (Section 5: Exact 13 Sections)
// ==========================================
function buildHomePage() {
  const base = ".";

  const heroSpotlightItems = airports
    .slice(0, 3)
    .map((a, idx) => {
      const p = a.plans[0];
      const perGb = p ? calcEffectivePerGb(p) : null;
      return `
      <div class="spotlight-item">
        <span class="spotlight-rank">${idx + 1}</span>
        <div class="spotlight-info">
          <a class="spotlight-title" href="${toRel(base, `review/${a.slug}/index.html`)}">${esc(a.name)}</a>
          <div class="spotlight-meta">¥${a.startingPrice}/${esc(p?.billingCycleLabel || "月")} · ${esc(p?.trafficLabel || "")}${perGb !== null ? ` · 约 ¥${perGb.toFixed(3)}/GB` : ""}</div>
        </div>
        <a class="btn btn-teal btn-sm" href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达</a>
      </div>`;
    })
    .join("");

  const rankingRows = airports
    .map((a, idx) => {
      const p = a.plans[0];
      const perGb = p ? calcEffectivePerGb(p) : null;
      const rankClass = idx < 3 ? ` rank-pill--${idx + 1}` : "";
      const couponBtn = a.couponCode
        ? ` <button type="button" class="coupon-pill" data-copy-coupon="${esc(a.couponCode)}">码:${esc(a.couponCode)}</button>`
        : "";
      return `
      <tr>
        <td><span class="rank-pill${rankClass}">${idx + 1}</span></td>
        <td><a href="${toRel(base, `review/${a.slug}/index.html`)}"><strong>${esc(a.name)}</strong></a><br>${formatStatusBadge(a.testStatus)}${couponBtn}</td>
        <td><strong>¥${a.startingPrice}</strong><br><small style="color:var(--text-muted)">${esc(a.startingCycleLabel)}</small></td>
        <td>${p ? esc(p.trafficLabel) : "尚未核实"}<br><small style="color:var(--primary)">${perGb !== null ? `约 ¥${perGb.toFixed(3)}/GB` : "尚未核实"}</small></td>
        <td>${esc(a.lineType)}</td>
        <td>${esc(a.suitableFor[0] || "尚未核实")}</td>
        <td><a class="btn btn-primary btn-sm" href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达</a> <a class="btn btn-secondary btn-sm" href="${toRel(base, `review/${a.slug}/index.html`)}">评测</a></td>
      </tr>`;
    })
    .join("");

  const scenarioTiles = [
    { slug: "budget", title: "低预算与按量备用", desc: "适合每月流量需求不大、希望 ¥4.9–¥16 起步或按量不限时试错的用户。", tag: "低预算", accent: "1" },
    { slug: "premium", title: "高端专线机场", desc: "主打 IPLC / IEPL 纯专线与多设备并发，面向远程办公与高频主力。", tag: "高端专线", accent: "2" },
    { slug: "beginner", title: "新手入门梯子", desc: "支持主流一键订阅导入与月付小额试水，配合完整多端图文教程。", tag: "新手入门", accent: "3" },
    { slug: "stable", title: "稳定性优先选择", desc: "重点考察专线架构、自研线路优化与防失联双机场备份方案。", tag: "稳定优先", accent: "4" },
    { slug: "ai", title: "AI 服务专用节点", desc: "针对 ChatGPT、Claude 与海外开发 IDE 的地区合规与 IP 纯净度挑选手册。", tag: "AI 服务", accent: "5" },
    { slug: "streaming", title: "流媒体解锁推荐", desc: "覆盖 Netflix、Disney+、YouTube 4K 与韩日区域解锁的机场资料汇总。", tag: "流媒体", accent: "6" }
  ]
    .map(
      (s) => `
    <a class="bento-tile bento-tile--accent-${s.accent}" href="${toRel(base, `recommend/${s.slug}/index.html`)}">
      <div class="badge-row"><span class="badge badge-blue">${esc(s.tag)}</span></div>
      <div>
        <h3>${esc(s.title)}</h3>
        <p style="margin-top:0.35rem;">${esc(s.desc)}</p>
      </div>
      <span class="bento-arrow">进入专题 →</span>
    </a>`
    )
    .join("");

  const reviewFeedRows = airports
    .slice(0, 6)
    .map((a) => {
      const bm = brandBenchmarks[a.slug];
      const hk = bm?.nodes.find((n) => n.region.includes("香港"));
      const jp = bm?.nodes.find((n) => n.region.includes("日本"));
      const benchMeta = hk
        ? `香港 ${hk.ping} / ${hk.throughput}${jp ? ` · 日本 ${jp.ping}` : ""}`
        : a.lineType;
      return `
      <div class="review-row">
        <div>
          <h3><a href="${toRel(base, `review/${a.slug}/index.html`)}">${esc(a.name)}如何？深度评测</a></h3>
          <p>${esc(a.lineType)} · 起步 ¥${a.startingPrice} · 参考：${esc(benchMeta)}</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="${toRel(base, `review/${a.slug}/index.html`)}">查看评测</a>
      </div>`;
    })
    .join("");

  const osDockTiles = guides
    .slice(0, 4)
    .map(
      (g) => `
    <div class="os-tile">
      <span class="os-badge">${esc(g.osName)}</span>
      <h3 style="margin:0.2rem 0 0;font-size:1.02rem;"><a href="${toRel(base, `guides/${g.slug}/index.html`)}">${esc(g.osName)} 客户端教程</a></h3>
      <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">${esc(g.clients.join(" · "))}</p>
      <a style="margin-top:auto;font-size:0.84rem;font-weight:700;" href="${toRel(base, `guides/${g.slug}/index.html`)}">阅读配置步骤 →</a>
    </div>`
    )
    .join("");

  const glossaryEntries = glossaryItems
    .slice(0, 4)
    .map(
      (gl) => `
    <article class="glossary-entry">
      <h3><a href="${toRel(base, `glossary/${gl.slug}/index.html`)}">${esc(gl.term)}</a></h3>
      <p>${esc(gl.shortDef)}</p>
      <a style="font-size:0.83rem;font-weight:700;" href="${toRel(base, `glossary/${gl.slug}/index.html`)}">阅读词条解析 →</a>
    </article>`
    )
    .join("");

  const leadArticle = articles[0];
  const feedArticlesHtml = articles
    .slice(1, 6)
    .map(
      (ar) => `
    <a class="feed-item" href="${toRel(base, `blog/${ar.slug}/index.html`)}">
      <div class="feed-item-title">${esc(ar.title)}</div>
      <div class="feed-item-meta">
        <span>${esc(ar.category)}</span>
        <span>·</span>
        <span>${esc(ar.updatedAt)}</span>
        <span>·</span>
        <span>阅读 ${esc(ar.readTime)}</span>
      </div>
    </a>`
    )
    .join("");

  const homeFaqs = [
    {
      q: "2026 年选择机场推荐与 VPN 节点最该看重什么？",
      a: "优先看付费周期灵活性（首次强烈建议月付或小额按量试水）、线路类型（IEPL/IPLC 专线还是公网中转）、真实流量倍率以及客户端兼容性。不要轻信低价包年或无依据的满格测速宣传。"
    },
    {
      q: "为什么本站将机场数据明确标注为「公开参考资料」与「尚未核实」？",
      a: "机场服务的可用域名、节点速率与套餐价格会随时间动态变化。本站坚持不编造任何虚假测速分数或虚构用户评价，参考测速基准明确注明来源归档日期，未经本地三网长测的指标统一标注为尚未核实。"
    },
    {
      q: "性价比机场怎么计算才不被倍率坑？",
      a: "正确公式为：每 GB 实际单价 = 套餐价格 ÷（标称流量 ÷ 常用节点倍率）。同时必须将月付清零套餐、年付套餐与不限时按量流量包分开比较。"
    },
    {
      q: "新手用电脑或手机，选择哪款梯子客户端最省心？",
      a: "Windows 与 macOS 优先推荐 Clash Verge Rev；Android 推荐 Clash Meta for Android 或 v2rayNG；iOS 推荐通过合规非国区 Apple ID 安装 Shadowrocket、Stash 或免费开源的官方 sing-box。"
    }
  ];

  const faqHtml = homeFaqs
    .map(
      (f) => `
    <details class="faq-item">
      <summary>${esc(f.q)}</summary>
      <div class="faq-body">${esc(f.a)}</div>
    </details>`
    )
    .join("");

  const body = `
    <!-- Section 2: Asymmetric Split Dark Hero -->
    <section class="hero-split">
      <div class="container hero-grid">
        <div>
          <div class="hero-eyebrow">2026 中文机场资料库 · 客观核验与透明计算</div>
          <h1>2026 中文机场推荐与 VPN 节点选购指南</h1>
          <p class="hero-lead">面向中文用户的专业机场资讯门户。汇集 14 家机场公开套餐与节点测速基准、每 GB 单价测算排行榜、横向比较工具与 30 篇多端客户端教程，帮你避开盲目年付陷阱，找到稳健高性价比的 VPN 节点方案。</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${toRel(base, "ranking/value/index.html")}">查看性价比排行榜</a>
            <a class="btn btn-teal" href="${toRel(base, "compare/index.html")}">横向对比 2–4 家机场</a>
            <a class="btn btn-ghost-dark" href="${toRel(base, "recommend/beginner/index.html")}">新手入门推荐</a>
          </div>
          <div class="hero-stats">
            <span><strong>${airports.length}</strong> 家收录品牌</span>
            <span><strong>${guides.length}</strong> 篇实操教程</span>
            <span><strong>${articles.length}</strong> 篇选购科普</span>
            <span>更新：<strong>${LAST_UPDATED}</strong></span>
          </div>
        </div>
        <aside class="hero-spotlight" aria-label="热门推荐速览">
          <div class="hero-spotlight-head">
            <span>热门品牌直达速览</span>
            <a style="color:#93c5fd;font-size:0.8rem;" href="${toRel(base, "ranking/overall/index.html")}">查看全部 14 家 →</a>
          </div>
          <div class="spotlight-list">
            ${heroSpotlightItems}
          </div>
        </aside>
      </div>
    </section>

    <!-- Section 3: 快速答案（数字分栏条，无卡片堆砌） -->
    <section class="section section-white">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">Quick Answers</span>
            <h2>快速答案：选机场与 VPN 节点前先看这 4 点</h2>
          </div>
        </div>
        <div class="editorial-steps">
          <div class="editorial-step">
            <div class="editorial-step-num">01 / 周期策略</div>
            <h3>新手应该如何选择？</h3>
            <p>首次购买坚持<strong>只选月付或小额按量包</strong>（¥4.9–¥20 试错），优先选支持 Clash / Shadowrocket 的标准订阅，稳用 1–2 个月再考虑长期。</p>
          </div>
          <div class="editorial-step">
            <div class="editorial-step-num">02 / 线路鉴别</div>
            <h3>哪些因素最值得关注？</h3>
            <p>重点看<strong>线路架构</strong>（IPLC/IEPL 专线 vs 公网中转）、<strong>流量倍率</strong>、AI/流媒体节点分组及防失联通知渠道。</p>
          </div>
          <div class="editorial-step">
            <div class="editorial-step-num">03 / 成本测算</div>
            <h3>如何判断套餐是否划算？</h3>
            <p>按<strong>每 GB 真实单价 = 价格 ÷ (流量 ÷ 倍率)</strong>核算，将月付清零与不限时按量包分开比较，低频用不限时更省。</p>
          </div>
          <div class="editorial-step">
            <div class="editorial-step-num">04 / 购前检查</div>
            <h3>购买前应该检查什么？</h3>
            <p>核对客户端协议兼容（VLESS / Trojan / SS）、同时在线设备上限以及正版防钓鱼入口域名。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: 精选推荐（双栏紧凑信息卡） -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">Featured Picks</span>
            <h2>精选机场推荐（前 6 位代表品牌）</h2>
            <p class="section-sub">支持点击优惠码一键复制；全部 14 家品牌见下方综合排行榜与专题中心</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="${toRel(base, "recommend/index.html")}">全部 14 家筛选</a>
        </div>
        <div class="spotlight-grid">
          ${airports.slice(0, 6).map((a) => renderAirportCard(a, base)).join("\n")}
        </div>
      </div>
    </section>

    <!-- Section 5: 综合排行榜 -->
    <section class="section section-white">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">Overall Ranking</span>
            <h2>2026 VPN 机场综合资料排行榜（1–14 名）</h2>
            <p class="section-sub">完整覆盖 14 家品牌参考价格、每 GB 单价、线路定位与官方直达入口</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="${toRel(base, "ranking/overall/index.html")}">查看多维榜单与规则</a>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>位次</th>
                <th>品牌与优惠码</th>
                <th>起步参考价</th>
                <th>基础流量与单价</th>
                <th>线路类型</th>
                <th>核心适用人群</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              ${rankingRows}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Section 6: 按需求选择（彩色渐变 Bento 矩阵） -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">Scenarios</span>
            <h2>按使用需求进入对应专题</h2>
            <p class="section-sub">六大核心场景分流，快速匹配预算、专线、AI 与流媒体要求</p>
          </div>
        </div>
        <div class="bento-grid">
          ${scenarioTiles}
        </div>
      </div>
    </section>

    <!-- Section 7: 机场比较（渐变横幅） -->
    <section class="section" style="padding-top:0.5rem;">
      <div class="container">
        <div class="compare-banner">
          <div>
            <h2>2–4 家机场横向参数比较工具</h2>
            <p>支持自由勾选任意 2–4 家机场，在同一张表内并排对比月付价格、每 GB 单价、节点地区、协议、设备并发、AI 解锁与优缺点。</p>
          </div>
          <a class="btn btn-secondary" href="${toRel(base, "compare/index.html")}">打开横向对比工具 →</a>
        </div>
      </div>
    </section>

    <!-- Section 8: 最新深度评测（紧凑双栏列表） -->
    <section class="section section-white">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">Reviews & Benchmarks</span>
            <h2>独立深度评测与晚高峰节点测速基准</h2>
            <p class="section-sub">每家均配齐套餐明细、多地区 Ping/吞吐基准参考与完整品牌 TDK</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="${toRel(base, "review/index.html")}">全部 14 篇评测</a>
        </div>
        <div class="review-feed">
          ${reviewFeedRows}
        </div>
      </div>
    </section>

    <!-- Section 9: 教程中心（OS Dock） -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">Tutorials · ${guides.length} Guides</span>
            <h2>全平台客户端教程中心</h2>
            <p class="section-sub">涵盖桌面端、移动端、Linux、OpenWrt 软路由、Apple TV 及开发者命令行共 ${guides.length} 篇实战教程</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="${toRel(base, "guides/index.html")}">浏览全部 ${guides.length} 篇教程</a>
        </div>
        <div class="os-dock">
          ${osDockTiles}
        </div>
      </div>
    </section>

    <!-- Section 10: 知识百科（青色左边框词条） -->
    <section class="section section-subtle">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">Glossary</span>
            <h2>机场与代理知识百科</h2>
            <p class="section-sub">理清专业术语，不再被营销话术误导</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="${toRel(base, "glossary/index.html")}">全部百科词条</a>
        </div>
        <div class="glossary-list">
          ${glossaryEntries}
        </div>
      </div>
    </section>

    <!-- Section 11: 最新文章（杂志头条 + 资讯列表） -->
    <section class="section section-white">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">Editorial · ${articles.length} Articles</span>
            <h2>最新选购指南与深度文章</h2>
            <p class="section-sub">覆盖避坑指南、品牌横评、AI 防风控、三大运营商路由与故障排查共 ${articles.length} 篇原创文章</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="${toRel(base, "blog/index.html")}">浏览全部 ${articles.length} 篇文章</a>
        </div>
        <div class="magazine-layout">
          <article class="magazine-lead">
            <div class="badge-row"><span class="badge badge-blue">置顶必读 · ${esc(leadArticle.category)}</span><span class="badge">${esc(leadArticle.updatedAt)}</span></div>
            <h3><a href="${toRel(base, `blog/${leadArticle.slug}/index.html`)}">${esc(leadArticle.title)}</a></h3>
            <p>${esc(leadArticle.quickAnswer)}</p>
            <div style="margin-top:auto;padding-top:0.5rem;">
              <a class="btn btn-primary btn-sm" href="${toRel(base, `blog/${leadArticle.slug}/index.html`)}">阅读完整指南（${esc(leadArticle.readTime)}）</a>
            </div>
          </article>
          <div class="feed-list">
            ${feedArticlesHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- Section 12: FAQ（双栏结构） -->
    <section class="section">
      <div class="container faq-split">
        <div>
          <span class="section-kicker">FAQ</span>
          <h2 style="margin:0 0 0.65rem;">常见问题解答</h2>
          <p style="color:var(--text-secondary);margin:0 0 1rem;">围绕机场推荐、性价比折算、资料核验标准与新手客户端选型的核心疑问汇总。</p>
          <a class="btn btn-secondary btn-sm" href="${toRel(base, "editorial-policy/index.html")}">查看编辑政策与核验标准</a>
        </div>
        <div class="faq-list">
          ${faqHtml}
        </div>
      </div>
    </section>
  `;

  writeHtmlPage(
    {
      relPath: "index.html",
      canonicalPath: "/",
      title: "2026 中文机场推荐与高性价比 VPN 节点评测导航 | vpncloud.blog",
      description:
        "vpncloud.blog 提供 2026 中文机场推荐、高性价比 VPN 机场排行榜、真实套餐单价计算、独立资料评测与 Windows/iOS/Android/macOS 客户端使用教程。",
      navActive: "home",
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "vpncloud.blog",
          url: SITE_DOMAIN,
          logo: `${SITE_DOMAIN}/assets/favicon.svg`,
          sameAs: ["https://github.com/tangtang856/vpncloud.blog"]
        },
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "vpncloud.blog",
          url: SITE_DOMAIN,
          inLanguage: "zh-CN"
        },
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "2026 中文机场资料参考列表",
          itemListElement: airports.map((a, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: a.name,
            url: `${SITE_DOMAIN}/review/${a.slug}/`
          }))
        }
      ]
    },
    body
  );

  addSearch({
    title: "2026 中文机场推荐与 VPN 节点选购指南（首页）",
    url: "index.html",
    category: "首页",
    keywords: "机场推荐 机场节点 性价比机场 梯子推荐 vpn vpn机场 vpn节点 vpn推荐",
    summary: "精选推荐、综合资料排行、按需专题、教程中心与常见问题汇总"
  });
}

// ==========================================
// 2. RECOMMEND PAGES (/recommend/ + 6 topics)
// ==========================================
function buildRecommendPages() {
  const topics: {
    slug: string;
    title: string;
    h1: string;
    desc: string;
    filter: (a: Airport) => boolean;
    advice: string;
    rankingLink: string;
    rankingLabel: string;
  }[] = [
    {
      slug: "budget",
      title: "低预算机场推荐与按量付费备用方案整理 | vpncloud.blog",
      h1: "低预算与按量计费机场推荐",
      desc: "整理 ¥15 左右起步的低预算月付及不限时按量计费机场参考方案，适合轻度查资料与防失联备用。",
      filter: (a) => a.categories.includes("budget"),
      advice: "低预算用户选节点时，不要盲目追求“无限流量”或超低价包年。建议优先选择飞V（¥4.9 起月付或 ¥29/200GB 不限时）、微风网络 Breezenet（¥8 起 200GB）或飞猫云、萤火虫（Firefly）等低门槛入门方案，先小额试错。",
      rankingLink: "ranking/budget/index.html",
      rankingLabel: "查看低预算机场排行榜"
    },
    {
      slug: "premium",
      title: "高端专线机场推荐：IPLC/IEPL 办公稳定选择 | vpncloud.blog",
      h1: "高端 IEPL/IPLC 专线机场推荐",
      desc: "汇总主打 IPLC / IEPL 专线及运营商动态热备的高端机场资料，适合远程办公、外贸与高频连接需求。",
      filter: (a) => a.categories.includes("premium"),
      advice: "专线带宽采购成本远高于普通公网中转，适合把稳定性与晚高峰可用性放在第一位的工作人群。下单前请留意月付/季付门槛与设备限制。",
      rankingLink: "ranking/stable/index.html",
      rankingLabel: "查看稳定性维度排行榜"
    },
    {
      slug: "beginner",
      title: "2026 新手梯子推荐：操作简单与月付试错方案 | vpncloud.blog",
      h1: "2026 新手入门梯子推荐指南",
      desc: "面向第一次接触代理订阅的新手，精选支持月付试错与主流客户端一键导入的梯子推荐清单。",
      filter: (a) => a.categories.includes("beginner"),
      advice: "新手最重要的是「先月付试水 + 用主流开源客户端」。不要一次性购买半年或一年套餐，先配合本站 Windows / iOS / Android 教程完成基础配置。",
      rankingLink: "ranking/overall/index.html",
      rankingLabel: "查看综合资料排行榜"
    },
    {
      slug: "stable",
      title: "稳定性优先机场推荐：多线冗余与防失联方案 | vpncloud.blog",
      h1: "稳定性优先机场推荐",
      desc: "聚焦动态热备、专线传输与长期运营记录较好的稳定型机场资料，同时建议搭配按量备用节点。",
      filter: (a) => a.categories.includes("stable"),
      advice: "真正的稳定不仅来自单家机场的专线架构，也来自「主力专线 + 备用按量点卡」的双保险组合。",
      rankingLink: "ranking/stable/index.html",
      rankingLabel: "查看稳定性排行榜"
    },
    {
      slug: "ai",
      title: "ChatGPT 与 Claude AI 服务适用机场节点推荐 | vpncloud.blog",
      h1: "AI 服务（ChatGPT / Claude）适用机场推荐",
      desc: "整理公开资料提及支持 ChatGPT 与 Claude 解锁的机场节点，并附带香港节点避坑与 Clash 分流设置要点。",
      filter: (a) => a.categories.includes("ai"),
      advice: "使用 ChatGPT、Claude 或 Gemini 时应避开香港节点，并尽量在 Clash 中为 AI 服务单独锁定固定美/日/新节点，降低频繁跳 IP 触发风控的概率。",
      rankingLink: "blog/ai-chatgpt-claude-nodes-guide/index.html",
      rankingLabel: "阅读 AI 节点风控避坑文章"
    },
    {
      slug: "streaming",
      title: "Netflix 与 Disney+ 流媒体解锁机场推荐 | vpncloud.blog",
      h1: "流媒体解锁机场节点推荐",
      desc: "汇总支持 Netflix、Disney+ 及附带 Emby 影视库的机场档案，帮助你兼顾画质带宽与跨区解锁。",
      filter: (a) => a.categories.includes("streaming"),
      advice: "高码率 4K 流媒体消耗流量较快，建议核对清楚套餐总流量与节点是否存在高倍率扣除，避免月底提前耗尽。",
      rankingLink: "glossary/native-ip-unlock/index.html",
      rankingLabel: "了解原生 IP 与流媒体解锁原理"
    }
  ];

  // /recommend/ Pillar Page
  const hubBase = getBasePrefix("recommend/index.html");
  const hubBody = `
    <section class="page-header">
      <div class="container">
        <h1>机场节点与按需推荐专题中心</h1>
        <p class="section-sub">根据预算、专线需求、AI 访问、流媒体解锁与新手友好度六个维度快速定位适合你的 VPN 机场方案。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="grid grid-3">
          ${topics
            .map(
              (t) => `
          <article class="card">
            <h3><a href="${toRel(hubBase, `recommend/${t.slug}/index.html`)}">${esc(t.h1)}</a></h3>
            <p>${esc(t.desc)}</p>
            <div class="card-foot">
              <a class="btn btn-primary btn-sm" href="${toRel(hubBase, `recommend/${t.slug}/index.html`)}">查看专题</a>
              <a href="${toRel(hubBase, t.rankingLink)}">${esc(t.rankingLabel)}</a>
            </div>
          </article>`
            )
            .join("")}
        </div>
      </div>
    </section>
    <section class="section section-muted">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>全部已收录机场一览（支持标签筛选）</h2>
            <p class="section-sub">点击下方需求标签即时筛选当前档案库中的机场</p>
          </div>
        </div>
        <div class="filter-bar" data-filter-group="recommend-all-grid">
          <button type="button" class="filter-btn is-active" data-filter="all">全部 (${airports.length})</button>
          <button type="button" class="filter-btn" data-filter="budget">低预算</button>
          <button type="button" class="filter-btn" data-filter="premium">高端专线</button>
          <button type="button" class="filter-btn" data-filter="beginner">新手入门</button>
          <button type="button" class="filter-btn" data-filter="stable">稳定优先</button>
          <button type="button" class="filter-btn" data-filter="ai">AI 服务</button>
          <button type="button" class="filter-btn" data-filter="streaming">流媒体</button>
        </div>
        <div id="recommend-all-grid" class="spotlight-grid">
          ${airports.map((a) => renderAirportCard(a, hubBase)).join("")}
        </div>
      </div>
    </section>
  `;

  writeHtmlPage(
    {
      relPath: "recommend/index.html",
      canonicalPath: "/recommend/",
      title: "2026 机场节点推荐专题：按预算与用途筛选靠谱线路 | vpncloud.blog",
      description: "按低预算、高端专线、新手入门、稳定性、AI 服务与流媒体解锁六大场景筛选靠谱机场节点与 VPN 方案。",
      navActive: "recommend",
      breadcrumbs: [
        { label: "首页", target: "index.html" },
        { label: "机场推荐专题" }
      ],
      schemas: [
        breadcrumbSchema([
          { name: "首页", url: `${SITE_DOMAIN}/` },
          { name: "机场推荐专题", url: `${SITE_DOMAIN}/recommend/` }
        ])
      ]
    },
    hubBody
  );

  addSearch({
    title: "机场节点推荐专题中心",
    url: "recommend/index.html",
    category: "推荐专题",
    keywords: "机场节点 机场推荐 专题",
    summary: "按低预算、专线、新手、稳定、AI 与流媒体六类场景筛选"
  });

  // Individual topic pages
  for (const t of topics) {
    const relPath = `recommend/${t.slug}/index.html`;
    const base = getBasePrefix(relPath);
    const matched = airports.filter(t.filter);

    const body = `
      <section class="page-header">
        <div class="container">
          <h1>${esc(t.h1)}</h1>
          <p class="section-sub">${esc(t.desc)}</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="filter-bar" style="margin-bottom:1rem;">
            ${topics
              .map(
                (x) =>
                  `<a class="filter-btn${x.slug === t.slug ? " is-active" : ""}" href="${toRel(base, `recommend/${x.slug}/index.html`)}">${esc(x.h1.replace(/推荐|指南/g, ""))}</a>`
              )
              .join("")}
          </div>
          <div class="callout callout-info">
            <div class="callout-title">编辑选购提示</div>
            <p style="margin:0;">${esc(t.advice)}</p>
          </div>
          <div class="spotlight-grid" style="margin-top:1.35rem;">
            ${matched.map((a) => renderAirportCard(a, base)).join("")}
          </div>
          <div style="margin-top:1.75rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
            <a class="btn btn-primary" href="${toRel(base, t.rankingLink)}">${esc(t.rankingLabel)}</a>
            <a class="btn btn-secondary" href="${toRel(base, "compare/index.html")}">前往对比工具横向比较</a>
            <a class="btn btn-secondary" href="${toRel(base, "recommend/index.html")}">返回全部推荐专题</a>
          </div>
        </div>
      </section>
    `;

    writeHtmlPage(
      {
        relPath,
        canonicalPath: `/recommend/${t.slug}/`,
        title: t.title,
        description: t.desc,
        navActive: "recommend",
        breadcrumbs: [
          { label: "首页", target: "index.html" },
          { label: "机场推荐", target: "recommend/index.html" },
          { label: t.h1 }
        ],
        schemas: [
          breadcrumbSchema([
            { name: "首页", url: `${SITE_DOMAIN}/` },
            { name: "机场推荐", url: `${SITE_DOMAIN}/recommend/` },
            { name: t.h1, url: `${SITE_DOMAIN}/recommend/${t.slug}/` }
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: t.h1,
            itemListElement: matched.map((a, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: a.name,
              url: `${SITE_DOMAIN}/review/${a.slug}/`
            }))
          }
        ]
      },
      body
    );

    addSearch({
      title: t.h1,
      url: relPath,
      category: "推荐专题",
      keywords: t.title + " " + t.h1,
      summary: t.desc
    });
  }
}

// ==========================================
// 3. RANKING PAGES (/ranking/ + 4 boards)
// ==========================================
function buildRankingPages() {
  const boards = [
    { slug: "overall", name: "综合排行榜", desc: "按公开资料透明度、线路架构定位、客户端兼容与周期灵活性综合整理（无虚构测速）。" },
    { slug: "value", name: "性价比排行榜", desc: "严格区分月付、年付、季付与不限时按量包，按 每 GB 单价 = 价格 ÷ (流量 ÷ 倍率) 自动计算。" },
    { slug: "budget", name: "低预算排行榜", desc: "按入门最低支付门槛由低到高排序，适合学生党、轻度用户与备用节点需求。" },
    { slug: "stable", name: "稳定性参考榜", desc: "重点对比专线架构（IPLC/IEPL/BGP 热备）、运维机制与多设备容灾定位。" }
  ];

  // /ranking/ index
  const hubBase = getBasePrefix("ranking/index.html");
  const hubBody = `
    <section class="page-header">
      <div class="container">
        <h1>2026 中文机场多维度排行榜中心</h1>
        <p class="section-sub">所有榜单均基于统一数据源 <code>airports.ts</code> 生成，公开计算公式与资料核验状态，杜绝主观黑箱排名。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="grid grid-2">
          ${boards
            .map(
              (b) => `
          <article class="card">
            <h3><a href="${toRel(hubBase, `ranking/${b.slug}/index.html`)}">${esc(b.name)}</a></h3>
            <p>${esc(b.desc)}</p>
            <div class="card-foot">
              <a class="btn btn-primary btn-sm" href="${toRel(hubBase, `ranking/${b.slug}/index.html`)}">查看完整榜单</a>
            </div>
          </article>`
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
  writeHtmlPage(
    {
      relPath: "ranking/index.html",
      canonicalPath: "/ranking/",
      title: "2026 机场排行榜中心：综合、性价比、低预算与稳定性榜 | vpncloud.blog",
      description: "查看 vpncloud.blog 公开透明的四大机场排行榜：综合资料榜、每 GB 成本性价比榜、低预算门槛榜与稳定性参考榜。",
      navActive: "ranking",
      breadcrumbs: [
        { label: "首页", target: "index.html" },
        { label: "机场排行" }
      ],
      schemas: [
        breadcrumbSchema([
          { name: "首页", url: `${SITE_DOMAIN}/` },
          { name: "机场排行", url: `${SITE_DOMAIN}/ranking/` }
        ])
      ]
    },
    hubBody
  );

  // Helper to render standard ranking page structure (Section 8 requirements)
  function renderRankingTemplate(opts: {
    slug: string;
    title: string;
    h1: string;
    description: string;
    quickConclusion: string;
    methodology: string[];
    tableHtml: string;
    listAirports: Airport[];
  }) {
    const relPath = `ranking/${opts.slug}/index.html`;
    const base = getBasePrefix(relPath);
    const body = `
      <section class="page-header">
        <div class="container">
          <div class="badge-row"><span class="badge badge-blue">资料核验更新：${LAST_UPDATED}</span><span class="badge badge-warn">不含虚构测速分</span></div>
          <h1>${esc(opts.h1)}</h1>
          <p class="section-sub">${esc(opts.description)}</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="filter-bar" style="margin-bottom:1rem;">
            ${boards
              .map(
                (b) =>
                  `<a class="filter-btn${b.slug === opts.slug ? " is-active" : ""}" href="${toRel(base, `ranking/${b.slug}/index.html`)}">${esc(b.name)}</a>`
              )
              .join("")}
          </div>
          <div class="callout callout-info">
            <div class="callout-title">快速结论</div>
            <p style="margin:0;">${esc(opts.quickConclusion)}</p>
          </div>

          <h2 style="margin-top:1.75rem;">排名依据与公开规则</h2>
          <ul>
            ${opts.methodology.map((m) => `<li>${esc(m)}</li>`).join("")}
          </ul>

          <h2 style="margin-top:1.75rem;">详细对比表格</h2>
          ${opts.tableHtml}

          <h2 style="margin-top:2rem;">各上榜品牌简介与适合人群</h2>
          <div class="spotlight-grid" style="margin-top:1rem;">
            ${opts.listAirports.map((a) => renderAirportCard(a, base)).join("")}
          </div>

          <div class="callout" style="margin-top:1.75rem;">
            <div class="callout-title">数据来源与更新时间</div>
            <p style="margin:0;">统一读取自本站机场档案库（最后核验：${LAST_UPDATED}）。所有未实测项目已标注「尚未核实」。<a href="${toRel(base, "editorial-policy/index.html")}">查看编辑政策与核验标准 →</a></p>
          </div>
        </div>
      </section>
    `;

    writeHtmlPage(
      {
        relPath,
        canonicalPath: `/ranking/${opts.slug}/`,
        title: opts.title,
        description: opts.description,
        navActive: "ranking",
        breadcrumbs: [
          { label: "首页", target: "index.html" },
          { label: "机场排行", target: "ranking/index.html" },
          { label: opts.h1 }
        ],
        schemas: [
          breadcrumbSchema([
            { name: "首页", url: `${SITE_DOMAIN}/` },
            { name: "机场排行", url: `${SITE_DOMAIN}/ranking/` },
            { name: opts.h1, url: `${SITE_DOMAIN}/ranking/${opts.slug}/` }
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: opts.h1,
            itemListElement: opts.listAirports.map((a, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: a.name,
              url: `${SITE_DOMAIN}/review/${a.slug}/`
            }))
          }
        ]
      },
      body
    );

    addSearch({
      title: opts.h1,
      url: relPath,
      category: "排行榜",
      keywords: opts.title + " " + opts.h1,
      summary: opts.quickConclusion
    });
  }

  // 1) Overall Ranking
  {
    const base = getBasePrefix("ranking/overall/index.html");
    const tableHtml = `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>参考位次</th><th>品牌名称</th><th>线路架构</th><th>起步价格</th><th>周期灵活性</th><th>适用场景</th><th>评测</th></tr>
          </thead>
          <tbody>
            ${airports
              .map(
                (a, idx) => `
            <tr>
              <td><strong>#${idx + 1}</strong></td>
              <td><a href="${toRel(base, `review/${a.slug}/index.html`)}"><strong>${esc(a.name)}</strong></a><br>${formatStatusBadge(a.testStatus)}</td>
              <td>${esc(a.lineType)}</td>
              <td>${a.startingPrice ? `¥${a.startingPrice}` : "尚未核实"}</td>
              <td>${esc(a.startingCycleLabel)}</td>
              <td>${esc(a.suitableFor[0] || "尚未核实")}</td>
              <td><a href="${toRel(base, `review/${a.slug}/index.html`)}">独立评测</a></td>
            </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;

    renderRankingTemplate({
      slug: "overall",
      title: "2026 VPN 机场综合排行榜：已核实品牌多维对比 | vpncloud.blog",
      h1: "2026 VPN 机场综合资料排行榜",
      description: "基于公开资料透明度、线路架构定位、协议兼容性与付费周期灵活性综合整理的 2026 VPN 机场参考榜单。",
      quickConclusion: "目前暂无单一适合所有人的“第一名”：超低门槛与不限时备用可看飞V（¥4.9 起）；追求月付大流量性价比可重点看微风网络 Breezenet（¥8/200GB）与飞猫云（¥16/350GB）；追求 IPLC/IEPL 专线稳定可考察无忧、隐形人、闪跃 FlashLeap、灵猫、暮光网络、跨界与浪网 WaveNet。",
      methodology: [
        "因本站尚未在本机网络环境下对全部商家进行连续 30 天实测，本榜单严格禁止使用虚构测速跑分参与评分。",
        "排序参考四个可核验维度：1）套餐与周期透明度；2）支持月付/按量试错的低风险度；3）主流开源客户端协议支持；4）明确公开的适用场景定位。",
        "所有品牌均可在横向比较工具中进行任意 2–4 家同屏对比。"
      ],
      tableHtml,
      listAirports: airports
    });
  }

  // 2) Value Ranking (Strict separation: Monthly vs Payg vs Annual/Quarterly + multiplier calc)
  {
    const base = getBasePrefix("ranking/value/index.html");
    interface PlanRow {
      airport: Airport;
      plan: Plan;
      perGb: number;
    }

    const monthlyRows: PlanRow[] = [];
    const paygRows: PlanRow[] = [];
    const multiCycleRows: PlanRow[] = [];

    for (const a of airports) {
      for (const p of a.plans) {
        if (!p.verified) continue; // Unverified plans excluded from auto-sort
        const perGb = calcEffectivePerGb(p);
        if (perGb === null) continue;
        if (p.billingCycle === "monthly") monthlyRows.push({ airport: a, plan: p, perGb });
        else if (p.billingCycle === "payg") paygRows.push({ airport: a, plan: p, perGb });
        else multiCycleRows.push({ airport: a, plan: p, perGb });
      }
    }

    monthlyRows.sort((x, y) => x.perGb - y.perGb);
    paygRows.sort((x, y) => x.perGb - y.perGb);
    multiCycleRows.sort((x, y) => x.perGb - y.perGb);

    const renderPlanRows = (rows: PlanRow[]) =>
      rows
        .map(
          (r, idx) => `
        <tr>
          <td><strong>#${idx + 1}</strong></td>
          <td><a href="${toRel(base, `review/${r.airport.slug}/index.html`)}"><strong>${esc(r.airport.name)}</strong></a></td>
          <td>${esc(r.plan.name)}</td>
          <td>¥${r.plan.price} / ${esc(r.plan.billingCycleLabel)}</td>
          <td>${esc(r.plan.trafficLabel)}（倍率 ${r.plan.multiplier}x）</td>
          <td><strong>¥${r.perGb.toFixed(3)} / GB</strong></td>
          <td>${esc(r.airport.lineType)}</td>
        </tr>`
        )
        .join("");

    const tableHtml = `
      <h3>A. 月付套餐每 GB 成本排行（按月清零）</h3>
      <div class="table-wrap" style="margin-bottom:1.5rem;">
        <table>
          <thead><tr><th>位次</th><th>品牌</th><th>套餐名称</th><th>参考价格</th><th>标称流量与倍率</th><th>每 GB 单价</th><th>线路类型</th></tr></thead>
          <tbody>${renderPlanRows(monthlyRows)}</tbody>
        </table>
      </div>
      <h3>B. 不限时按量流量包每 GB 成本排行（用完即止，不与月付混排）</h3>
      <div class="table-wrap" style="margin-bottom:1.5rem;">
        <table>
          <thead><tr><th>位次</th><th>品牌</th><th>套餐名称</th><th>参考价格</th><th>标称流量与倍率</th><th>每 GB 单价</th><th>线路类型</th></tr></thead>
          <tbody>${renderPlanRows(paygRows)}</tbody>
        </table>
      </div>
      <h3>C. 季付 / 年付套餐每 GB 参考（注：预付周期更长，风险高于月付）</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>位次</th><th>品牌</th><th>套餐名称</th><th>参考价格</th><th>周期总流量折算</th><th>每 GB 单价</th><th>线路类型</th></tr></thead>
          <tbody>${renderPlanRows(multiCycleRows)}</tbody>
        </table>
      </div>`;

    renderRankingTemplate({
      slug: "value",
      title: "2026 性价比机场排行榜：按每 GB 成本客观计算 | vpncloud.blog",
      h1: "2026 性价比机场排行榜（每 GB 单价测算）",
      description: "自动按「每 GB 单价 = 套餐价格 ÷ (流量 ÷ 倍率)」计算，严格分离月付套餐、不限时按量包与季/年付套餐。",
      quickConclusion: "在月付套餐中，微风网络 Breezenet 入门版（¥8/200GB，约 ¥0.040/GB）、进阶版（¥18/500GB，约 ¥0.036/GB）与飞猫云畅享月付（¥16/350GB，约 ¥0.046/GB）以及飞V轻量入门版（¥4.9/100GB，约 ¥0.049/GB）每 GB 成本较低；在不限时流量包中，飞V不限时海量版（¥29/200GB，¥0.145/GB）适合低频备用。",
      methodology: [
        "计算公式：每 GB 单价 = 套餐价格 ÷（标称流量 ÷ 节点基准倍率）。",
        "严格区分计费模型：月付套餐、按量不限时流量包、季付/年付套餐分表独立排序，绝不把按量包直接伪装为月付单价。",
        "仅纳入 verified = true 的已核对参考套餐，未核实套餐与虚构价格不参与自动计算。"
      ],
      tableHtml,
      listAirports: airports
    });
  }

  // 3) Budget Ranking
  {
    const base = getBasePrefix("ranking/budget/index.html");
    const sorted = [...airports].sort((a, b) => (a.startingPrice || 9999) - (b.startingPrice || 9999));
    const tableHtml = `
      <div class="table-wrap">
        <table>
          <thead><tr><th>位次</th><th>品牌</th><th>最低起步门槛</th><th>计费周期</th><th>基础流量</th><th>线路类型</th><th>详情</th></tr></thead>
          <tbody>
            ${sorted
              .map(
                (a, idx) => `
            <tr>
              <td><strong>#${idx + 1}</strong></td>
              <td><a href="${toRel(base, `review/${a.slug}/index.html`)}"><strong>${esc(a.name)}</strong></a></td>
              <td><strong>¥${a.startingPrice ?? "尚未核实"}</strong></td>
              <td>${esc(a.startingCycleLabel)}</td>
              <td>${a.plans[0] ? esc(a.plans[0].trafficLabel) : "尚未核实"}</td>
              <td>${esc(a.lineType)}</td>
              <td><a href="${toRel(base, `review/${a.slug}/index.html`)}">评测</a></td>
            </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;

    renderRankingTemplate({
      slug: "budget",
      title: "2026 低预算机场排行榜：月付入门与按量包对比 | vpncloud.blog",
      h1: "2026 低预算机场资料排行榜",
      description: "按首次购买最低门槛从低到高排序，对比 ¥15 起步的按量流量包与入门月付机场方案。",
      quickConclusion: "首次试错成本最低的是飞V轻量入门版（¥4.9 / 100GB 月付）、微风网络 Breezenet（¥8 / 200GB 月付），其次为飞猫云、萤火虫（Firefly）的 ¥16 月付标准档（及各自折算约 ¥7–¥8/月的年付方案）以及无忧的 ¥19 IPLC 专线入门。",
      methodology: [
        "排序核心指标为「首次购买最低实际支出口径（元）」。",
        "将月付 30 天有效与不限时按量点卡同时清晰标注周期类型，避免低门槛错觉。"
      ],
      tableHtml,
      listAirports: sorted
    });
  }

  // 4) Stability Ranking
  {
    const base = getBasePrefix("ranking/stable/index.html");
    const stableOrder = [
      "yinxingren",
      "flashleap",
      "lingmao",
      "wavenet",
      "kuajiecloud",
      "muguang",
      "wuyou",
      "breezenet",
      "laddercloud",
      "feimaoyun",
      "quanqiuyun",
      "lingdongcloud",
      "firefly",
      "feiv"
    ]
      .map((slug) => airports.find((a) => a.slug === slug)!)
      .filter(Boolean);
    const tableHtml = `
      <div class="table-wrap">
        <table>
          <thead><tr><th>参考序位</th><th>品牌</th><th>线路与冗余特征</th><th>起步价</th><th>实测状态</th><th>操作</th></tr></thead>
          <tbody>
            ${stableOrder
              .map(
                (a, idx) => `
            <tr>
              <td><strong>#${idx + 1}</strong></td>
              <td><a href="${toRel(base, `review/${a.slug}/index.html`)}"><strong>${esc(a.name)}</strong></a></td>
              <td>${esc(a.lineType)}</td>
              <td>${a.startingPrice ? `¥${a.startingPrice} (${esc(a.startingCycleLabel)})` : "尚未核实"}</td>
              <td><span class="badge badge-warn">实测延迟尚未核实</span></td>
              <td><a href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达</a> · <a href="${toRel(base, `review/${a.slug}/index.html`)}">评测</a></td>
            </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;

    renderRankingTemplate({
      slug: "stable",
      title: "2026 稳定性维度机场参考榜：专线架构与容灾机制 | vpncloud.blog",
      h1: "2026 稳定性维度机场参考排行榜",
      description: "按专线架构（IPLC/IEPL 纯专线、自研优化 vs 优化中转）与设备并发能力整理，诚实披露未实测状态。",
      quickConclusion: "从底层传输架构与产品定位看，隐形人（IEPL 纯专线）、闪跃 FlashLeap（IPLC 纯专线）、灵猫（真实 IPLC）、浪网 WaveNet（自研优化）、跨界与暮光网络侧重纯专线或高稳线路；经济中转与飞V不限时方案适合互为备用。",
      methodology: [
        "本表依据各品牌公开披露的传输架构（专线/热备 vs 公网中转）进行排序参考。",
        "郑重声明：当前本站尚未完成三网晚高峰连续 30 天 Ping/丢包率实测，实际本地表现因运营商与城市差异较大，请先月付验证。"
      ],
      tableHtml,
      listAirports: stableOrder
    });
  }
}

// ==========================================
// 4. AIRPORT PROFILE PAGES (/airport/ + 14 brands)
// ==========================================
function renderBrandPlanTable(a: Airport): string {
  const rows = a.plans
    .map((p) => {
      const perGb = calcEffectivePerGb(p);
      return `
        <tr>
          <td><strong>${esc(p.name)}</strong><br><small style="color:var(--text-muted)">${esc(p.billingCycleLabel)}</small></td>
          <td><strong>¥${p.price}</strong><br><small style="color:var(--primary)">${perGb !== null ? `约 ¥${perGb.toFixed(3)}/GB` : "尚未核实"}</small></td>
          <td>${esc(p.trafficLabel)}</td>
          <td>${esc(p.speedLimit || "尚未核实")}<br><small style="color:var(--text-muted)">${esc(p.deviceLimit || a.deviceLimit || "尚未核实")}</small></td>
          <td>${esc(p.note || "—")}</td>
        </tr>`;
    })
    .join("");

  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>套餐与周期</th><th>价格与单价</th><th>可用流量</th><th>端口 / 并发</th><th>备注说明</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

function renderBrandBenchmarkBlock(a: Airport): string {
  const bm = brandBenchmarks[a.slug];
  if (!bm) {
    return `<p>暂无节点测速基准参考，建议先购买短周期实测本地网络。</p>`;
  }

  const scoreCards = bm.scores.length
    ? `<div class="score-meter-grid">
        ${bm.scores
          .map((s) => {
            const pct = Math.min(100, Math.max(0, Math.round(parseFloat(s.score) * 10)));
            return `
        <div class="score-meter-card">
          <div class="score-meter-top">
            <span><strong>${esc(s.label)}</strong><br><small style="color:var(--text-muted)">${esc(s.note)}</small></span>
            <span class="score-meter-val">${esc(s.score)}</span>
          </div>
          <div class="score-bar-track"><div class="score-bar-fill" style="width:${pct}%"></div></div>
        </div>`;
          })
          .join("")}
      </div>`
    : "";

  const nodeRows = bm.nodes
    .map(
      (n) => `
      <tr>
        <td><strong>${esc(n.region)}</strong><br><small style="color:var(--text-muted)">${esc(n.datacenter)}</small></td>
        <td><strong>${esc(n.ping)}</strong><br><small style="color:var(--text-muted)">抖动 ${esc(n.jitter)}</small></td>
        <td>${esc(n.loss)}</td>
        <td><strong>${esc(n.throughput)}</strong><br><small style="color:var(--accent-teal)">4K: ${esc(n.yt4k)}</small></td>
        <td>${esc(n.scenario)}</td>
      </tr>`
    )
    .join("");

  return `
    <div class="callout callout-warn">
      <div class="callout-title">测速数据口径声明</div>
      <p style="margin:0;">${esc(BENCHMARK_SOURCE_NOTE)}</p>
    </div>
    ${scoreCards}
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>测试区域与机房</th><th>延迟 / 抖动</th><th>晚高峰丢包</th><th>峰值 / YouTube 4K</th><th>最佳适用场景</th></tr>
        </thead>
        <tbody>${nodeRows}</tbody>
      </table>
    </div>`;
}

function buildBrandTdk(a: Airport) {
  const p0 = a.plans[0];
  const bm = brandBenchmarks[a.slug];
  const hkNode = bm?.nodes.find((n) => n.region.includes("香港"));
  const jpNode = bm?.nodes.find((n) => n.region.includes("日本"));
  const perGb = p0 ? calcEffectivePerGb(p0) : null;
  const perGbStr = perGb !== null ? `折合约 ¥${perGb.toFixed(3)}/GB` : "";
  const couponStr = a.couponCode ? `，优惠码 ${a.couponCode}` : "";
  const speedSummary = hkNode
    ? `附参考晚高峰节点测速（香港 ${hkNode.ping}/${hkNode.throughput}${jpNode ? `、日本 ${jpNode.ping}/${jpNode.throughput}` : ""}）`
    : "附多地区节点线路与适用人群参考";

  return {
    reviewTitle: `${a.name}如何？2026 ${a.name}机场怎么样：套餐价格、${p0 ? p0.trafficGb + "GB " : ""}流量与节点测速评测 | vpncloud.blog`,
    reviewDescription: `${a.name}机场怎么样？2026 专业资料评测：${a.lineType}，支持 ${a.protocols.join("/")} 协议，起步 ¥${a.startingPrice}/${p0?.billingCycleLabel || "月"}（${p0?.trafficLabel || ""}，${perGbStr}${couponStr}），支持 ${a.deviceLimit}。${speedSummary}，详解优缺点与购买注意事项。`,
    reviewKeywords: [
      a.name,
      `${a.name}机场`,
      `${a.name}如何`,
      `${a.name}怎么样`,
      `${a.name}套餐价格`,
      `${a.name}流量`,
      `${a.name}节点测速`,
      `${a.name}官网`,
      a.lineType,
      ...a.protocols,
      ...(a.couponCode ? [a.couponCode] : [])
    ].join(","),
    airportTitle: `${a.name}官网与套餐档案：¥${a.startingPrice}/${p0?.trafficGb || ""}GB 配置参数与节点测速基准 | vpncloud.blog`,
    airportDescription: `${a.name}结构化资料档案：汇总起步 ¥${a.startingPrice} 全档位套餐价格、端口带宽、设备并发（${a.deviceLimit}）、${a.regions.length} 大地区覆盖${couponStr}及参考节点测速明细。`,
    airportKeywords: [
      `${a.name}官网`,
      `${a.name}机场档案`,
      `${a.name}套餐明细`,
      `${a.name}节点测速`,
      ...(a.couponCode ? [`${a.name}优惠码`, a.couponCode] : [])
    ].join(",")
  };
}

function buildAirportPages() {
  const hubBase = getBasePrefix("airport/index.html");
  const hubBody = `
    <section class="page-header">
      <div class="container">
        <h1>机场结构化资料档案库（共 ${airports.length} 家）</h1>
        <p class="section-sub">统一数据源驱动的品牌资料卡，集中展示套餐价格、端口带宽、设备并发、参考测速基准与尚未核实声明。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="spotlight-grid">
          ${airports.map((a) => renderAirportCard(a, hubBase)).join("")}
        </div>
      </div>
    </section>
  `;
  writeHtmlPage(
    {
      relPath: "airport/index.html",
      canonicalPath: "/airport/",
      title: "中文机场资料档案库：14 家品牌套餐价格、协议与节点测速参考 | vpncloud.blog",
      description: "查阅 14 家主流机场的结构化公开参数档案，包含套餐流量、端口带宽、设备并发、参考测速基准与未核实声明。",
      keywords: "机场资料库,机场套餐价格,机场节点测速,VPN机场档案",
      navActive: "review",
      breadcrumbs: [
        { label: "首页", target: "index.html" },
        { label: "机场资料库" }
      ],
      schemas: [
        breadcrumbSchema([
          { name: "首页", url: `${SITE_DOMAIN}/` },
          { name: "机场资料库", url: `${SITE_DOMAIN}/airport/` }
        ])
      ]
    },
    hubBody
  );

  for (let i = 0; i < airports.length; i++) {
    const a = airports[i];
    const prevA = airports[(i - 1 + airports.length) % airports.length];
    const nextA = airports[(i + 1) % airports.length];
    const relPath = `airport/${a.slug}/index.html`;
    const base = getBasePrefix(relPath);
    const tdk = buildBrandTdk(a);

    const body = `
      <section class="page-header">
        <div class="container">
          <div class="badge-row">
            ${formatStatusBadge(a.testStatus)}
            <span class="badge">${esc(a.lineType)}</span>
            ${a.couponCode ? `<span class="badge badge-green">优惠码：${esc(a.couponCode)}</span>` : ""}
            <span class="badge">最后核验：${esc(a.lastVerified || LAST_UPDATED)}</span>
          </div>
          <h1>${esc(a.name)} 官网套餐、流量与节点测速档案</h1>
          <p class="section-sub">${esc(a.description)}</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="grid grid-2">
            <div class="card">
              <h3>基础参数与协议支持</h3>
              <ul class="spec-list">
                <li><span>官网入口</span><span><a href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">点击前往 ${esc(a.name)} 官网</a></span></li>
                ${a.couponCode ? `<li><span>专属优惠码</span><span><code>${esc(a.couponCode)}</code></span></li>` : ""}
                <li><span>线路类型</span><span>${esc(a.lineType)}</span></li>
                <li><span>支持协议</span><span>${esc(a.protocols.join("、"))}</span></li>
                <li><span>节点地区</span><span>${esc(a.regions.join("、"))}</span></li>
                <li><span>设备限制</span><span>${esc(a.deviceLimit || "尚未核实")}</span></li>
                <li><span>AI 支持参考</span><span>${esc((a.aiSupport || []).join("、") || "尚未核实")}</span></li>
                <li><span>流媒体参考</span><span>${esc((a.streamingSupport || []).join("、") || "尚未核实")}</span></li>
              </ul>
            </div>
            <div class="card">
              <h3>核验范围与资料来源</h3>
              <ul>
                ${a.unverifiedNotes.map((n) => `<li>${esc(n)}</li>`).join("")}
              </ul>
              <h3 style="margin-top:0.5rem;">资料来源</h3>
              <ul>
                ${a.sources.map((s) => `<li>${esc(s)}</li>`).join("")}
              </ul>
              <div class="card-foot">
                <a class="btn btn-primary btn-sm" href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达官网注册</a>
                <a class="btn btn-secondary btn-sm" href="${toRel(base, `review/${a.slug}/index.html`)}">完整深度评测</a>
                <a class="btn btn-secondary btn-sm" href="${toRel(base, "compare/index.html")}">加入横向比较</a>
              </div>
            </div>
          </div>

          <h2 style="margin-top:2rem;">套餐价格、流量与端口并发明细</h2>
          ${renderBrandPlanTable(a)}

          <h2 style="margin-top:2rem;">晚高峰节点测速与机房延迟参考表</h2>
          ${renderBrandBenchmarkBlock(a)}

          ${renderPagerNav({
            prevLabel: "上一家机场档案",
            prevTitle: prevA.name,
            prevMeta: `¥${prevA.startingPrice} · ${prevA.lineType}`,
            prevHref: toRel(base, `airport/${prevA.slug}/index.html`),
            nextLabel: "下一家机场档案",
            nextTitle: nextA.name,
            nextMeta: `¥${nextA.startingPrice} · ${nextA.lineType}`,
            nextHref: toRel(base, `airport/${nextA.slug}/index.html`),
            hubLabel: `返回全部 ${airports.length} 家机场资料库`,
            hubHref: toRel(base, "airport/index.html")
          })}
        </div>
      </section>
    `;

    writeHtmlPage(
      {
        relPath,
        canonicalPath: `/airport/${a.slug}/`,
        title: tdk.airportTitle,
        description: tdk.airportDescription,
        keywords: tdk.airportKeywords,
        navActive: "review",
        breadcrumbs: [
          { label: "首页", target: "index.html" },
          { label: "机场资料库", target: "airport/index.html" },
          { label: a.name }
        ],
        schemas: [
          breadcrumbSchema([
            { name: "首页", url: `${SITE_DOMAIN}/` },
            { name: "机场资料库", url: `${SITE_DOMAIN}/airport/` },
            { name: a.name, url: `${SITE_DOMAIN}/airport/${a.slug}/` }
          ])
        ]
      },
      body
    );
  }
}

// ==========================================
// 5. INDEPENDENT REVIEW PAGES (/review/ + 14 brands)
// ==========================================
function buildReviewPages() {
  const hubBase = getBasePrefix("review/index.html");
  const hubBody = `
    <section class="page-header">
      <div class="container">
        <h1>独立机场深度评测中心（共 ${airports.length} 家）</h1>
        <p class="section-sub">每篇评测均涵盖套餐价格、流量折算、端口带宽、多地区节点测速基准参考、优缺点与避坑分析，完整配置品牌 TDK。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="grid grid-3">
          ${airports
            .map(
              (a) => `
          <article class="card">
            <div class="badge-row">${formatStatusBadge(a.testStatus)}<span class="badge">${esc(a.lineType)}</span>${a.couponCode ? `<span class="badge badge-green">优惠码:${esc(a.couponCode)}</span>` : ""}</div>
            <h3><a href="${toRel(hubBase, `review/${a.slug}/index.html`)}">${esc(a.name)}如何？深度评测</a></h3>
            <p>${esc(a.description)}</p>
            <div class="card-foot">
              <a class="btn btn-primary btn-sm" href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达官网</a>
              <a class="btn btn-secondary btn-sm" href="${toRel(hubBase, `review/${a.slug}/index.html`)}">阅读评测</a>
              <a class="btn btn-secondary btn-sm" href="${toRel(hubBase, `airport/${a.slug}/index.html`)}">资料卡</a>
            </div>
          </article>`
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
  writeHtmlPage(
    {
      relPath: "review/index.html",
      canonicalPath: "/review/",
      title: "2026 独立机场评测中心：14 家机场套餐价格、流量与节点测速评测 | vpncloud.blog",
      description: "浏览微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃、萤火虫、跨界、隐形人、飞V、梯子云、浪网、灵动云与全球云的独立深度评测与节点测速基准。",
      keywords: "机场评测,VPN机场怎么样,机场节点测速,性价比机场评测",
      navActive: "review",
      breadcrumbs: [
        { label: "首页", target: "index.html" },
        { label: "机场评测" }
      ],
      schemas: [
        breadcrumbSchema([
          { name: "首页", url: `${SITE_DOMAIN}/` },
          { name: "机场评测", url: `${SITE_DOMAIN}/review/` }
        ])
      ]
    },
    hubBody
  );

  for (let i = 0; i < airports.length; i++) {
    const a = airports[i];
    const prevA = airports[(i - 1 + airports.length) % airports.length];
    const nextA = airports[(i + 1) % airports.length];
    const relPath = `review/${a.slug}/index.html`;
    const base = getBasePrefix(relPath);
    const others = airports.filter((x) => x.slug !== a.slug).slice(0, 4);
    const tdk = buildBrandTdk(a);
    const p0 = a.plans[0];
    const per0 = p0 ? calcEffectivePerGb(p0) : null;

    const body = `
      <section class="page-header">
        <div class="container">
          <div class="badge-row">
            ${formatStatusBadge(a.testStatus)}
            <span class="badge">${esc(a.lineType)}</span>
            ${a.couponCode ? `<span class="badge badge-green">专属优惠码：${esc(a.couponCode)}</span>` : ""}
            <span class="badge">核验日期：${esc(a.lastVerified || LAST_UPDATED)}</span>
          </div>
          <h1>${esc(a.name)}如何？2026 套餐价格、流量与节点测速深度评测</h1>
          <p class="section-sub">全面梳理 ${esc(a.name)} 的套餐定价、每 GB 单价折算、多地区机房节点测速参考、协议兼容性与真实选购建议。</p>
        </div>
      </section>

      <div class="container content-layout">
        <article class="prose">
          <div class="callout callout-info">
            <div class="callout-title">核心结论与官方入口</div>
            <p style="margin:0 0 0.75rem;">${esc(a.description)} 起步套餐「${esc(p0?.name || "")}」为 <strong>¥${a.startingPrice}/${esc(p0?.billingCycleLabel || "月")}</strong>（${esc(p0?.trafficLabel || "")}${per0 !== null ? `，折合约 ¥${per0.toFixed(3)}/GB` : ""}），适合：${esc(a.suitableFor[0] || "日常跨境检索与流媒体用户")}。</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;">
              <a class="btn btn-primary btn-sm" href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">前往 ${esc(a.name)} 官网注册</a>
              ${a.couponCode ? `<span class="badge badge-green">结账优惠码：${esc(a.couponCode)}</span>` : ""}
            </div>
          </div>

          <h2 id="intro">1. 品牌定位与架构概述</h2>
          <p>${esc(a.name)} 定位于「${esc(a.lineType)}」，在传输协议上采用 <strong>${esc(a.protocols.join("、"))}</strong>，节点覆盖 ${esc(a.regions.join("、"))} 等区域，并支持 ${esc(a.deviceLimit)} 并发在线。本文同时整合了公开套餐价格与外部抽测基准数据，并如实注明本站未在本机重复实测的部分，便于你理性决策。</p>

          <h2 id="plans">2. 套餐价格、流量与端口并发详情</h2>
          ${renderBrandPlanTable(a)}
          <p style="margin-top:0.75rem;"><em>计费提示：以上折算单价均按 1x 基准倍率计算（如存在高倍率冷门节点以官网实时面板标注为准）。首次选购强烈建议从最短月付周期或轻量方案起步。</em></p>

          <h2 id="speedtest">3. 节点线路分布与晚高峰测速基准参考</h2>
          <p>${esc(a.name)} 在常见区域节点上的机房位置、平均延迟（Ping）、网络抖动（Jitter）、晚高峰丢包率、峰值下载吞吐及 YouTube 4K 速率参考如下：</p>
          ${renderBrandBenchmarkBlock(a)}

          <h2 id="clients">4. 客户端支持与协议兼容性</h2>
          <p>基于其支持的协议（${esc(a.protocols.join("、"))}），${esc(a.name)} 可直接导入主流开源客户端使用：</p>
          <ul>
            <li><strong>桌面端（Windows / macOS / Linux）：</strong>推荐使用 Clash Verge Rev（Mihomo 内核）、v2rayN 或 Surge / Stash。</li>
            <li><strong>移动端（Android / iOS）：</strong>安卓推荐 Clash Meta for Android 或 v2rayNG；苹果推荐 Shadowrocket、Stash 或官方免费 sing-box。</li>
            <li><strong>设备并发上限：</strong>${esc(a.deviceLimit)}（家庭多终端共享时注意避开异地同时拉取）。</li>
          </ul>

          <h2 id="ai-streaming">5. AI 工具与流媒体解锁表现（参考）</h2>
          <ul>
            <li><strong>AI 服务支持：</strong>${esc((a.aiSupport || []).join("、") || "尚未核实")}（建议避开香港节点，将 AI 规则锁定到日本、新加坡或美国固定节点）。</li>
            <li><strong>流媒体解锁支持：</strong>${esc((a.streamingSupport || []).join("、") || "尚未核实")}。</li>
          </ul>
          <p><em>注：流媒体与 AI IP 风控属于实时动态变化状态，重要生产力账号仍建议先通过月付实测确认当前 IP 纯净度。</em></p>

          <h2 id="pros">6. 核心优势总结</h2>
          <ul>${a.advantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>

          <h2 id="cons">7. 不足之处与尚未核实项</h2>
          <ul>${a.disadvantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <div class="callout callout-warn">
            <div class="callout-title">本站核验边界提示</div>
            <ul style="margin:0;">${a.unverifiedNotes.map((u) => `<li>${esc(u)}</li>`).join("")}</ul>
          </div>

          <h2 id="audience">8. 适用人群画像</h2>
          <ul>${a.suitableFor.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>

          <h2 id="notice">9. 购买与使用前注意事项</h2>
          <ol>
            <li>首次购买优先选择最短周期（如月付套餐），在自己常用宽带（电信/联通/移动）晚高峰验证满意后再考虑续费。</li>
            <li>妥善保管订阅链接切勿外泄或粘贴到陌生第三方在线转换器，防止流量被盗刷。</li>
            <li>如用于远程办公或高频开发任务，可搭配一家不同架构的低成本不限时方案作防失联备用。</li>
          </ol>

          <h2 id="faq">10. 常见问题（FAQ）</h2>
          <div class="faq-list">
            <details class="faq-item">
              <summary>${esc(a.name)} 值得买吗？适合什么预算？</summary>
              <div class="faq-body">该品牌起步门槛为 ¥${a.startingPrice}/${esc(p0?.billingCycleLabel || "月")}（${esc(p0?.trafficLabel || "")}），主打${esc(a.lineType)}。如果你的需求匹配「${esc(a.suitableFor[0] || "")}」，可先通过月付方案实测当地宽带表现。</div>
            </details>
            <details class="faq-item">
              <summary>文中节点测速数据是实测吗？我家宽带一定能跑出同样速度吗？</summary>
              <div class="faq-body">本文测速表格引用自参考站（jiediantuijian.shop）2026-11-26 千兆宽带晚高峰抽测基准，并非 vpncloud.blog 本地重新实测；实际速度会因你的城市、运营商（电信/联通/移动）和路由器环境存在差异。</div>
            </details>
            <details class="faq-item">
              <summary>${esc(a.name)} 支持哪些客户端一键导入？</summary>
              <div class="faq-body">兼容 Clash Verge Rev、Shadowrocket、v2rayN、Clash Meta 与 Stash 等主流客户端。具体配置步骤可参考本站 <a href="${toRel(base, "guides/index.html")}">客户端教程中心</a>。</div>
            </details>
          </div>

          <h2 id="compare">11. 同类机场横向比较</h2>
          <p>建议在 <a href="${toRel(base, "compare/index.html")}">机场横向对比工具</a> 中将 ${esc(a.name)} 与其他品牌同屏对比，或参考以下相关评测：</p>
          <ul>
            ${others.map((o) => `<li><a href="${toRel(base, `review/${o.slug}/index.html`)}">${esc(o.name)}如何？套餐价格与测速评测</a>（起步 ¥${o.startingPrice}）</li>`).join("")}
          </ul>

          <h2 id="sources">12. 数据来源与更新记录</h2>
          <ul>
            ${a.sources.map((s) => `<li>${esc(s)}</li>`).join("")}
            <li>参考测速基准：jiediantuijian.shop（2026-11-26 晚高峰采样归档）</li>
            <li><strong>最后核验日期：</strong>${esc(a.lastVerified || LAST_UPDATED)}</li>
          </ul>

          ${renderPagerNav({
            prevLabel: "上一家深度评测",
            prevTitle: `${prevA.name} 独立评测`,
            prevMeta: `¥${prevA.startingPrice} · ${prevA.lineType}`,
            prevHref: toRel(base, `review/${prevA.slug}/index.html`),
            nextLabel: "下一家深度评测",
            nextTitle: `${nextA.name} 独立评测`,
            nextMeta: `¥${nextA.startingPrice} · ${nextA.lineType}`,
            nextHref: toRel(base, `review/${nextA.slug}/index.html`),
            hubLabel: `查看全部 ${airports.length} 家机场评测中心`,
            hubHref: toRel(base, "review/index.html")
          })}
        </article>

        <aside class="sidebar">
          <div class="sidebar-box">
            <h3>快速直达</h3>
            <p style="font-size:0.86rem;color:var(--text-secondary);margin:0 0 0.7rem;">起步：<strong>¥${a.startingPrice}/${esc(p0?.billingCycleLabel || "月")}</strong> · ${esc(p0?.trafficLabel || "")}</p>
            <a class="btn btn-primary btn-sm" style="width:100%;margin-bottom:0.5rem;" href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">前往 ${esc(a.name)} 官网</a>
            ${a.couponCode ? `<div class="badge badge-green" style="width:100%;justify-content:center;">优惠码：${esc(a.couponCode)}</div>` : ""}
          </div>
          <div class="sidebar-box">
            <h3>评测目录</h3>
            <ul class="sidebar-list">
              <li><a href="#intro">1. 品牌定位概述</a></li>
              <li><a href="#plans">2. 套餐价格与流量</a></li>
              <li><a href="#speedtest">3. 节点测速基准参考</a></li>
              <li><a href="#clients">4. 客户端与并发支持</a></li>
              <li><a href="#ai-streaming">5. AI 与流媒体表现</a></li>
              <li><a href="#pros">6. 核心优势总结</a></li>
              <li><a href="#cons">7. 不足与核验边界</a></li>
              <li><a href="#audience">8. 适用人群画像</a></li>
              <li><a href="#notice">9. 购买注意事项</a></li>
              <li><a href="#faq">10. 常见问题</a></li>
            </ul>
          </div>
          <div class="sidebar-box">
            <h3>相关工具与榜单</h3>
            <ul class="sidebar-list">
              <li><a href="${toRel(base, `airport/${a.slug}/index.html`)}">${esc(a.name)} 资料档案页</a></li>
              <li><a href="${toRel(base, "compare/index.html")}">2–4 家机场横向比较工具</a></li>
              <li><a href="${toRel(base, "ranking/value/index.html")}">性价比排行榜（每 GB 计算）</a></li>
              <li><a href="${toRel(base, "guides/windows/index.html")}">Windows Clash 配置教程</a></li>
            </ul>
          </div>
        </aside>
      </div>
    `;

    writeHtmlPage(
      {
        relPath,
        canonicalPath: `/review/${a.slug}/`,
        title: tdk.reviewTitle,
        description: tdk.reviewDescription,
        keywords: tdk.reviewKeywords,
        ogType: "article",
        navActive: "review",
        updatedAt: a.lastVerified || LAST_UPDATED,
        breadcrumbs: [
          { label: "首页", target: "index.html" },
          { label: "机场评测", target: "review/index.html" },
          { label: `${a.name} 评测` }
        ],
        schemas: [
          breadcrumbSchema([
            { name: "首页", url: `${SITE_DOMAIN}/` },
            { name: "机场评测", url: `${SITE_DOMAIN}/review/` },
            { name: a.name, url: `${SITE_DOMAIN}/review/${a.slug}/` }
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${a.name}如何？2026 套餐价格、流量与节点测速深度评测`,
            description: tdk.reviewDescription,
            datePublished: a.lastVerified || LAST_UPDATED,
            dateModified: a.lastVerified || LAST_UPDATED,
            author: { "@type": "Organization", name: "vpncloud.blog" },
            publisher: { "@type": "Organization", name: "vpncloud.blog" }
          }
        ]
      },
      body
    );

    addSearch({
      title: `${a.name}如何？套餐价格、流量与节点测速评测`,
      url: relPath,
      category: "独立评测",
      keywords: tdk.reviewKeywords,
      summary: tdk.reviewDescription
    });
  }
}

// ==========================================
// 6. COMPARE TOOL (/compare/)
// ==========================================
function buildComparePage() {
  const relPath = "compare/index.html";
  const body = `
    <section class="page-header">
      <div class="container">
        <h1>VPN 机场参数横向比较工具</h1>
        <p class="section-sub">从统一资料库实时读取数据，支持挑选 2–4 家机场并排比较价格、每 GB 单价、节点地区、协议、设备限制、AI 与流媒体支持。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div id="compare-app">
          <noscript>
            <div class="callout callout-warn">
              <div class="callout-title">交互对比功能需要启用 JavaScript</div>
              <p style="margin:0;">当前未启用浏览器脚本，你仍可直接访问静态排行榜查看各品牌对比数据。</p>
            </div>
          </noscript>
        </div>
      </div>
    </section>
  `;
  writeHtmlPage(
    {
      relPath,
      canonicalPath: "/compare/",
      title: "VPN 机场横向对比工具：价格、流量、协议与 AI 支持比较 | vpncloud.blog",
      description: "在线选择 2–4 家中文机场，横向对比起步价格、基础流量、每 GB 成本、线路类型、设备限制、AI 解锁与优缺点。",
      navActive: "compare",
      extraScripts: ["js/airports-data.js", "js/compare.js"],
      breadcrumbs: [
        { label: "首页", target: "index.html" },
        { label: "机场横向对比" }
      ],
      schemas: [
        breadcrumbSchema([
          { name: "首页", url: `${SITE_DOMAIN}/` },
          { name: "机场横向对比", url: `${SITE_DOMAIN}/compare/` }
        ])
      ]
    },
    body
  );

  addSearch({
    title: "VPN 机场横向比较工具",
    url: relPath,
    category: "比较工具",
    keywords: "vpn推荐 机场对比 横向比较 价格 流量",
    summary: "支持选择 2–4 家机场同屏比较价格、单价、地区、协议与 AI 支持"
  });
}

// ==========================================
// 7. GUIDES (/guides/ + 30 guides)
// ==========================================
function buildGuidesPages() {
  const hubBase = getBasePrefix("guides/index.html");
  const osCategories = [...new Set(guides.map((g) => g.osName))];
  const hubBody = `
    <section class="page-header">
      <div class="container">
        <h1>多平台代理客户端使用教程中心（共 ${guides.length} 篇）</h1>
        <p class="section-sub">覆盖 Windows、Android、iOS、macOS、Linux、OpenWrt 软路由、Apple TV、游戏主机及开发者工具配置。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="hub-toolbar">
          <input type="search" class="hub-search-input" data-hub-search="guides-all-grid" placeholder="快速筛选教程（如 Clash、Shadowrocket、Docker、OpenWrt）" aria-label="按关键词筛选教程">
          <div class="filter-bar" data-filter-group="guides-all-grid">
            <button type="button" class="filter-btn is-active" data-filter="all">全部教程 (${guides.length})</button>
            ${osCategories.map((c) => `<button type="button" class="filter-btn" data-filter="${esc(c)}">${esc(c)}</button>`).join("")}
          </div>
        </div>
        <div id="guides-all-grid" class="grid grid-3">
          ${guides
            .map(
              (g) => `
          <article class="card" data-tags="${esc(g.osName)}">
            <div class="badge-row"><span class="badge badge-blue">${esc(g.osName)}</span><span class="badge">${esc(g.clients.join(" / "))}</span></div>
            <h3><a href="${toRel(hubBase, `guides/${g.slug}/index.html`)}">${esc(g.h1)}</a></h3>
            <p>${esc(g.description)}</p>
            <div class="card-foot">
              <a class="btn btn-primary btn-sm" href="${toRel(hubBase, `guides/${g.slug}/index.html`)}">阅读教程</a>
            </div>
          </article>`
            )
            .join("")}
        </div>
      </div>
    </section>
  `;

  writeHtmlPage(
    {
      relPath: "guides/index.html",
      canonicalPath: "/guides/",
      title: "机场客户端使用教程中心：Windows / Android / iOS / macOS | vpncloud.blog",
      description: "完整的中文机场与 VPN 客户端配置教程，涵盖 Clash Verge Rev、v2rayN、Shadowrocket 与订阅导入分流方法。",
      navActive: "guides",
      breadcrumbs: [
        { label: "首页", target: "index.html" },
        { label: "使用教程" }
      ],
      schemas: [
        breadcrumbSchema([
          { name: "首页", url: `${SITE_DOMAIN}/` },
          { name: "使用教程", url: `${SITE_DOMAIN}/guides/` }
        ])
      ]
    },
    hubBody
  );

  for (let i = 0; i < guides.length; i++) {
    const g = guides[i];
    const prevG = guides[(i - 1 + guides.length) % guides.length];
    const nextG = guides[(i + 1) % guides.length];
    const relPath = `guides/${g.slug}/index.html`;
    const base = getBasePrefix(relPath);
    const sameOs = guides.filter((x) => x.slug !== g.slug && x.osName === g.osName);
    const otherOs = guides.filter((x) => x.slug !== g.slug && x.osName !== g.osName);
    const otherGuides = [...sameOs, ...otherOs].slice(0, 6);
    const usedTargets = new Set<string>();

    const body = `
      <section class="page-header">
        <div class="container">
          <div class="badge-row"><span class="badge badge-blue">${esc(g.osName)}</span><span class="badge">推荐工具：${esc(g.clients.join(" / "))}</span></div>
          <h1>${esc(g.h1)}</h1>
          <div class="page-meta">
            <span>发布日期：${esc(g.publishedAt)}</span>
            <span>最后更新：${esc(g.updatedAt)}</span>
          </div>
        </div>
      </section>
      <div class="container content-layout">
        <article class="prose">
          <div class="callout callout-info">
            <div class="callout-title">快速结论</div>
            <p style="margin:0;">${esc(g.quickAnswer)}</p>
          </div>

          <h2>详细配置步骤</h2>
          ${g.steps
            .map(
              (s) => `
          <h3>${esc(s.title)}</h3>
          <p>${linkifyProseText(s.detail, base, relPath, usedTargets)}</p>`
            )
            .join("")}

          <h2>常见问题与排错技巧</h2>
          <ul>
            ${g.tips.map((t) => `<li>${linkifyProseText(t, base, relPath, usedTargets)}</li>`).join("")}
          </ul>

          <h2>相关知识百科</h2>
          <ul>
            ${g.relatedGlossary.map((r) => `<li><a href="${toRel(base, r.path)}">${esc(r.label)}</a></li>`).join("")}
          </ul>

          ${renderPagerNav({
            prevLabel: "上一篇教程",
            prevTitle: prevG.h1,
            prevMeta: `${prevG.osName} · ${prevG.clients[0] || ""}`,
            prevHref: toRel(base, `guides/${prevG.slug}/index.html`),
            nextLabel: "下一篇教程",
            nextTitle: nextG.h1,
            nextMeta: `${nextG.osName} · ${nextG.clients[0] || ""}`,
            nextHref: toRel(base, `guides/${nextG.slug}/index.html`),
            hubLabel: `返回全部 ${guides.length} 篇客户端教程目录`,
            hubHref: toRel(base, "guides/index.html")
          })}
        </article>
        <aside class="sidebar">
          <div class="sidebar-box">
            <h3>其他平台教程</h3>
            <ul class="sidebar-list">
              ${otherGuides.map((og) => `<li><a href="${toRel(base, `guides/${og.slug}/index.html`)}">${esc(og.osName)} 客户端教程</a></li>`).join("")}
            </ul>
          </div>
          <div class="sidebar-box">
            <h3>新手相关推荐</h3>
            <ul class="sidebar-list">
              <li><a href="${toRel(base, "recommend/beginner/index.html")}">新手入门梯子推荐</a></li>
              <li><a href="${toRel(base, "blog/how-to-choose-airport-2026/index.html")}">新手如何挑选靠谱机场</a></li>
              <li><a href="${toRel(base, "compare/index.html")}">机场参数横向对比</a></li>
            </ul>
          </div>
        </aside>
      </div>
    `;

    writeHtmlPage(
      {
        relPath,
        canonicalPath: `/guides/${g.slug}/`,
        title: `${g.title} | vpncloud.blog`,
        description: g.description,
        ogType: "article",
        navActive: "guides",
        updatedAt: g.updatedAt,
        breadcrumbs: [
          { label: "首页", target: "index.html" },
          { label: "使用教程", target: "guides/index.html" },
          { label: g.osName + " 教程" }
        ],
        schemas: [
          breadcrumbSchema([
            { name: "首页", url: `${SITE_DOMAIN}/` },
            { name: "使用教程", url: `${SITE_DOMAIN}/guides/` },
            { name: g.h1, url: `${SITE_DOMAIN}/guides/${g.slug}/` }
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.h1,
            description: g.description,
            datePublished: g.publishedAt,
            dateModified: g.updatedAt,
            author: { "@type": "Organization", name: "vpncloud.blog" },
            publisher: { "@type": "Organization", name: "vpncloud.blog" }
          }
        ]
      },
      body
    );

    addSearch({
      title: g.title,
      url: relPath,
      category: "使用教程",
      keywords: `${g.osName} ${g.clients.join(" ")} 教程 客户端 订阅`,
      summary: g.quickAnswer
    });
  }
}

// ==========================================
// 8. BLOG ARTICLES (/blog/ + 100 articles)
// ==========================================
function buildBlogPages() {
  const hubBase = getBasePrefix("blog/index.html");
  const blogCategories = [...new Set(articles.map((a) => a.category))];
  const hubBody = `
    <section class="page-header">
      <div class="container">
        <h1>机场选购指南与网络科普文章（共 ${articles.length} 篇）</h1>
        <p class="section-sub">涵盖选购避坑、14 家品牌专项对比、AI 生产力专题、流媒体解锁、三大运营商路由、协议技术、故障排查与隐私安全。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="hub-toolbar">
          <input type="search" class="hub-search-input" data-hub-search="blog-all-grid" placeholder="实时筛选 100 篇文章（如 ChatGPT、微风网络、IPv6、Netflix）" aria-label="按关键词筛选文章">
          <div class="filter-bar" data-filter-group="blog-all-grid">
            <button type="button" class="filter-btn is-active" data-filter="all">全部文章 (${articles.length})</button>
            ${blogCategories.map((c) => `<button type="button" class="filter-btn" data-filter="${esc(c)}">${esc(c)}</button>`).join("")}
          </div>
        </div>
        <div id="blog-all-grid" class="feed-list">
          ${articles
            .map(
              (ar) => `
          <a class="feed-item" href="${toRel(hubBase, `blog/${ar.slug}/index.html`)}" data-tags="${esc(ar.category)}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;flex-wrap:wrap;">
              <div class="feed-item-title">${esc(ar.title)}</div>
              <span class="badge badge-blue">${esc(ar.category)}</span>
            </div>
            <p style="margin:0.2rem 0 0.35rem;font-size:0.87rem;color:var(--text-secondary);">${esc(ar.description)}</p>
            <div class="feed-item-meta">
              <span>更新：${esc(ar.updatedAt)}</span>
              <span>·</span>
              <span>预计阅读 ${esc(ar.readTime)}</span>
            </div>
          </a>`
            )
            .join("")}
        </div>
      </div>
    </section>
  `;

  writeHtmlPage(
    {
      relPath: "blog/index.html",
      canonicalPath: "/blog/",
      title: "博客文章：机场选购指南、线路对比与 AI 节点科普 | vpncloud.blog",
      description: "阅读 vpncloud.blog 原创发布的中文机场选购攻略、IEPL 专线对比、ChatGPT 节点风控避坑与计费测算文章。",
      navActive: "blog",
      breadcrumbs: [
        { label: "首页", target: "index.html" },
        { label: "博客文章" }
      ],
      schemas: [
        breadcrumbSchema([
          { name: "首页", url: `${SITE_DOMAIN}/` },
          { name: "博客文章", url: `${SITE_DOMAIN}/blog/` }
        ])
      ]
    },
    hubBody
  );

  for (let i = 0; i < articles.length; i++) {
    const ar = articles[i];
    const prevAr = articles[(i - 1 + articles.length) % articles.length];
    const nextAr = articles[(i + 1) % articles.length];
    const relPath = `blog/${ar.slug}/index.html`;
    const base = getBasePrefix(relPath);
    const sameCategory = articles.filter((x) => x.slug !== ar.slug && x.category === ar.category);
    const fallbackOthers = articles.filter((x) => x.slug !== ar.slug && x.category !== ar.category);
    const otherArticles = [...sameCategory, ...fallbackOthers].slice(0, 6);
    const categoryHubLinks = getCategoryHubLinks(ar.category);
    const usedTargets = new Set<string>(ar.relatedLinks.map((rl) => rl.path));

    const body = `
      <section class="page-header">
        <div class="container">
          <div class="badge-row"><span class="badge badge-blue">${esc(ar.category)}</span></div>
          <h1>${esc(ar.h1)}</h1>
          <div class="page-meta">
            <span>发布：${esc(ar.publishedAt)}</span>
            <span>更新：${esc(ar.updatedAt)}</span>
            <span>预计阅读：${esc(ar.readTime)}</span>
          </div>
        </div>
      </section>
      <div class="container content-layout">
        <article class="prose">
          <div class="callout callout-info">
            <div class="callout-title">核心结论（快速回答）</div>
            <p style="margin:0;">${esc(ar.quickAnswer)}</p>
          </div>

          ${ar.sections
            .map(
              (s) => `
          <h2 id="${esc(s.id)}">${esc(s.heading)}</h2>
          ${s.paragraphs.map((p) => `<p>${linkifyProseText(p, base, relPath, usedTargets)}</p>`).join("")}
          ${s.bullets ? `<ul>${s.bullets.map((b) => `<li>${linkifyProseText(b, base, relPath, usedTargets)}</li>`).join("")}</ul>` : ""}`
            )
            .join("")}

          ${
            ar.faqs.length
              ? `<h2>常见问题（FAQ）</h2>
          <div class="faq-list">
            ${ar.faqs
              .map(
                (f) => `
            <details class="faq-item">
              <summary>${esc(f.q)}</summary>
              <div class="faq-body">${esc(f.a)}</div>
            </details>`
              )
              .join("")}
          </div>`
              : ""
          }

          <h2>参考来源与延伸阅读</h2>
          <ul>
            ${ar.sources.map((s) => `<li>${esc(s)}</li>`).join("")}
            ${ar.relatedLinks.map((rl) => `<li><a href="${toRel(base, rl.path)}">${esc(rl.label)}</a></li>`).join("")}
          </ul>

          ${renderPagerNav({
            prevLabel: "上一篇文章",
            prevTitle: prevAr.h1,
            prevMeta: `${prevAr.category} · ${prevAr.readTime}`,
            prevHref: toRel(base, `blog/${prevAr.slug}/index.html`),
            nextLabel: "下一篇文章",
            nextTitle: nextAr.h1,
            nextMeta: `${nextAr.category} · ${nextAr.readTime}`,
            nextHref: toRel(base, `blog/${nextAr.slug}/index.html`),
            hubLabel: `返回全部 ${articles.length} 篇文章目录（第 ${i + 1} / ${articles.length} 篇）`,
            hubHref: toRel(base, "blog/index.html")
          })}
        </article>
        <aside class="sidebar">
          <div class="sidebar-box">
            <h3>文章目录</h3>
            <ul class="sidebar-list">
              ${ar.toc.map((t) => `<li><a href="#${esc(t.id)}">${esc(t.label)}</a></li>`).join("")}
            </ul>
          </div>
          <div class="sidebar-box">
            <h3>所属专题与推荐工具</h3>
            <ul class="sidebar-list">
              ${categoryHubLinks.map((cl) => `<li><a href="${toRel(base, cl.path)}">${esc(cl.label)}</a></li>`).join("")}
            </ul>
          </div>
          <div class="sidebar-box">
            <h3>同主题相关文章</h3>
            <ul class="sidebar-list">
              ${otherArticles.map((oa) => `<li><a href="${toRel(base, `blog/${oa.slug}/index.html`)}">${esc(oa.h1)}</a></li>`).join("")}
            </ul>
          </div>
        </aside>
      </div>
    `;

    writeHtmlPage(
      {
        relPath,
        canonicalPath: `/blog/${ar.slug}/`,
        title: `${ar.title} | vpncloud.blog`,
        description: ar.description,
        ogType: "article",
        navActive: "blog",
        updatedAt: ar.updatedAt,
        breadcrumbs: [
          { label: "首页", target: "index.html" },
          { label: "博客文章", target: "blog/index.html" },
          { label: ar.h1 }
        ],
        schemas: [
          breadcrumbSchema([
            { name: "首页", url: `${SITE_DOMAIN}/` },
            { name: "博客文章", url: `${SITE_DOMAIN}/blog/` },
            { name: ar.h1, url: `${SITE_DOMAIN}/blog/${ar.slug}/` }
          ]),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: ar.h1,
            description: ar.description,
            datePublished: ar.publishedAt,
            dateModified: ar.updatedAt,
            author: { "@type": "Organization", name: "vpncloud.blog" },
            publisher: { "@type": "Organization", name: "vpncloud.blog" }
          }
        ]
      },
      body
    );

    addSearch({
      title: ar.title,
      url: relPath,
      category: "博客文章",
      keywords: ar.title + " " + ar.category,
      summary: ar.quickAnswer
    });
  }
}

// ==========================================
// 9. GLOSSARY (/glossary/ + 5 terms)
// ==========================================
function buildGlossaryPages() {
  const hubBase = getBasePrefix("glossary/index.html");
  const hubBody = `
    <section class="page-header">
      <div class="container">
        <h1>机场与 VPN 知识百科</h1>
        <p class="section-sub">系统解释 IEPL/IPLC 专线、Trojan/VLESS 协议、流量倍率、原生 IP 与 Clash 分流规则等基础概念。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="grid grid-3">
          ${glossaryItems
            .map(
              (gl) => `
          <article class="card">
            <h3><a href="${toRel(hubBase, `glossary/${gl.slug}/index.html`)}">${esc(gl.term)}</a></h3>
            <p>${esc(gl.shortDef)}</p>
            <div class="card-foot">
              <a class="btn btn-secondary btn-sm" href="${toRel(hubBase, `glossary/${gl.slug}/index.html`)}">查看完整词条</a>
            </div>
          </article>`
            )
            .join("")}
        </div>
      </div>
    </section>
  `;

  writeHtmlPage(
    {
      relPath: "glossary/index.html",
      canonicalPath: "/glossary/",
      title: "机场与代理技术知识百科词典 | vpncloud.blog",
      description: "了解机场和 VPN 常见术语：IEPL 专线、流量倍率、原生 IP 解锁、Trojan/VLESS 协议与 Clash TUN 模式。",
      navActive: "blog",
      breadcrumbs: [
        { label: "首页", target: "index.html" },
        { label: "知识百科" }
      ],
      schemas: [
        breadcrumbSchema([
          { name: "首页", url: `${SITE_DOMAIN}/` },
          { name: "知识百科", url: `${SITE_DOMAIN}/glossary/` }
        ])
      ]
    },
    hubBody
  );

  for (let i = 0; i < glossaryItems.length; i++) {
    const gl = glossaryItems[i];
    const prevGl = glossaryItems[(i - 1 + glossaryItems.length) % glossaryItems.length];
    const nextGl = glossaryItems[(i + 1) % glossaryItems.length];
    const relPath = `glossary/${gl.slug}/index.html`;
    const base = getBasePrefix(relPath);
    const others = glossaryItems.filter((x) => x.slug !== gl.slug);

    const body = `
      <section class="page-header">
        <div class="container">
          <div class="badge-row"><span class="badge badge-blue">知识百科</span><span class="badge">更新：${esc(gl.updatedAt)}</span></div>
          <h1>${esc(gl.h1)}</h1>
          <p class="section-sub">${esc(gl.description)}</p>
        </div>
      </section>
      <div class="container content-layout">
        <article class="prose">
          <div class="callout callout-info">
            <div class="callout-title">简明定义</div>
            <p style="margin:0;">${esc(gl.shortDef)}</p>
          </div>
          ${gl.sections.map((s) => `<h2>${esc(s.heading)}</h2><p>${esc(s.body)}</p>`).join("")}
          <h2>相关教程与专题</h2>
          <ul>
            ${gl.relatedGuides.map((r) => `<li><a href="${toRel(base, r.path)}">${esc(r.label)}</a></li>`).join("")}
          </ul>

          ${renderPagerNav({
            prevLabel: "上一百科词条",
            prevTitle: prevGl.term,
            prevHref: toRel(base, `glossary/${prevGl.slug}/index.html`),
            nextLabel: "下一百科词条",
            nextTitle: nextGl.term,
            nextHref: toRel(base, `glossary/${nextGl.slug}/index.html`),
            hubLabel: "返回知识百科首页",
            hubHref: toRel(base, "glossary/index.html")
          })}
        </article>
        <aside class="sidebar">
          <div class="sidebar-box">
            <h3>其他百科词条</h3>
            <ul class="sidebar-list">
              ${others.map((o) => `<li><a href="${toRel(base, `glossary/${o.slug}/index.html`)}">${esc(o.term)}</a></li>`).join("")}
            </ul>
          </div>
        </aside>
      </div>
    `;

    writeHtmlPage(
      {
        relPath,
        canonicalPath: `/glossary/${gl.slug}/`,
        title: `${gl.title} | vpncloud.blog`,
        description: gl.description,
        ogType: "article",
        navActive: "blog",
        updatedAt: gl.updatedAt,
        breadcrumbs: [
          { label: "首页", target: "index.html" },
          { label: "知识百科", target: "glossary/index.html" },
          { label: gl.term }
        ],
        schemas: [
          breadcrumbSchema([
            { name: "首页", url: `${SITE_DOMAIN}/` },
            { name: "知识百科", url: `${SITE_DOMAIN}/glossary/` },
            { name: gl.term, url: `${SITE_DOMAIN}/glossary/${gl.slug}/` }
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: gl.h1,
            description: gl.description,
            dateModified: gl.updatedAt,
            author: { "@type": "Organization", name: "vpncloud.blog" },
            publisher: { "@type": "Organization", name: "vpncloud.blog" }
          }
        ]
      },
      body
    );

    addSearch({
      title: gl.h1,
      url: relPath,
      category: "知识百科",
      keywords: gl.term + " " + gl.title,
      summary: gl.shortDef
    });
  }
}

// ==========================================
// 10. TRUST & COMPLIANCE PAGES (5 pages + 404)
// ==========================================
function buildTrustAndUtilityPages() {
  const trustPages = [
    {
      slug: "about",
      title: "关于 vpncloud.blog：站点定位与信息原则 | vpncloud.blog",
      h1: "关于我们（vpncloud.blog）",
      desc: "介绍 vpncloud.blog 的创建初衷、内容覆盖范围与公开客观的数据核验标准。",
      sections: [
        {
          h: "我们的定位",
          p: "vpncloud.blog 是一个专注于中文机场资讯整理、VPN 节点科普、透明性价比计算以及全平台客户端配置教程的技术资讯网站。我们致力于帮读者在信息繁杂的市场中快速获得客观、可核验的参考依据。"
        },
        {
          h: "不虚构团队与测试经历",
          p: "本站由独立技术内容维护，当前数据库中的套餐与线路描述均来自于公开可查的官方或行业档案汇总。在未部署自动化多地区探针完成连续测速之前，所有测速性能与在线率指标一律如实标明「尚未核实」，绝不编造虚假测速榜单或虚拟评测员人设。"
        }
      ]
    },
    {
      slug: "editorial-policy",
      title: "编辑政策与核验标准：内容来源、排行依据与推广披露 | vpncloud.blog",
      h1: "编辑政策与资料核验标准",
      desc: "详细说明 vpncloud.blog 的内容来源分类、推荐标准、性价比计算公式、更新机制与商业联盟推广披露政策。",
      sections: [
        {
          h: "1. 四级资料真实性标注",
          p: "本站严格区分「官方公开资料」「编辑整理资料」「实际测试结果」与「尚未核实资料」。在机场数据表与独立评测中，缺少实测验证的参数会统一标明为尚未核实，不把商家营销文案当作真实性能数据。"
        },
        {
          h: "2. 推荐与排行依据",
          p: "性价比排行统一按「套餐价格 ÷ (标称流量 ÷ 节点基准倍率)」自动计算，并将月付、季/年付以及按量不限时流量包分开展示。未核实套餐不参与自动排序。"
        },
        {
          h: "3. 更新机制",
          p: "机场套餐价格、可用域名与流媒体解锁策略存在动态变化，本站定期结合公开资料核对更新，并在每页顶部和底部标注最新核验日期。"
        },
        {
          h: "4. 商业合作与联盟推广披露",
          p: "本站当前部分页面保留标准数据结构以支持后续可能的合规联盟推荐链接，但所有推荐位、排行顺序与优缺点描述均独立基于公开资料核验，绝不因商业推广关系隐瞒风险或虚构跑分。"
        }
      ]
    },
    {
      slug: "contact",
      title: "联系我们与资料纠错反馈（Gmail / Telegram） | vpncloud.blog",
      h1: "联系方式与官方对接渠道",
      desc: "如需反馈机场套餐价格变动、入口链接更新或咨询商务合作，可通过 Gmail (xintangtang888@gmail.com) 与 Telegram (@xintangtang) 联系我们。",
      extraHtml: `
        <div class="contact-channel-grid" style="margin:1.25rem 0 1.5rem;">
          <div class="contact-channel-card">
            <span class="contact-channel-label">Gmail 官方邮箱</span>
            <div class="contact-channel-value">xintangtang888@gmail.com</div>
            <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">适合发送正式商务对接、品牌公开资料勘误与长篇图文说明。</p>
            <div class="contact-channel-actions">
              <a class="btn btn-primary btn-sm" href="mailto:xintangtang888@gmail.com">发送 Gmail 邮件</a>
              <button type="button" class="btn btn-secondary btn-sm" data-copy-text="xintangtang888@gmail.com">复制邮箱</button>
            </div>
          </div>
          <div class="contact-channel-card">
            <span class="contact-channel-label">Telegram 即时联络</span>
            <div class="contact-channel-value">@xintangtang</div>
            <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">适合快速沟通域名变动、优惠码上新通知与实时反馈。</p>
            <div class="contact-channel-actions">
              <a class="btn btn-teal btn-sm" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer nofollow">打开 Telegram (@xintangtang)</a>
              <button type="button" class="btn btn-secondary btn-sm" data-copy-text="@xintangtang">复制账号</button>
            </div>
          </div>
        </div>`,
      sections: [
        {
          h: "资料纠错与更新提交",
          p: "由于代理服务商的套餐定价、优惠码和入口域名可能随时调整，如果你发现本站某项公开参考价格与官方最新面板不一致，欢迎直接通过上述 Gmail 或 Telegram 联系我们，也可前往代码仓库提交 Issue：https://github.com/tangtang856/vpncloud.blog/issues"
        },
        {
          h: "合作与合规声明",
          p: "我们通常于 24 小时内处理邮件与 Telegram 讯息。本站严格遵守编辑政策，不接受任何以篡改评测客观性、隐藏风险或虚构测速数据为条件的付费软文投放。"
        }
      ]
    },
    {
      slug: "privacy-policy",
      title: "隐私政策 | vpncloud.blog",
      h1: "隐私政策",
      desc: "说明 vpncloud.blog 作为纯静态资讯站的隐私保护实践与零账号追踪政策。",
      sections: [
        {
          h: "纯静态站点与零账号收集",
          p: "vpncloud.blog 采用纯静态 HTML 构建，不提供用户注册、登录或在线支付功能，也不会收集、存储用户的个人身份信息、订阅链接或浏览历史。"
        },
        {
          h: "站内搜索与比较工具",
          p: "本站的搜索框与机场横向对比工具均在你的本地浏览器内存运行，不会将搜索词或勾选记录上传至任何后端数据库。若未来启用静态访问统计或 CDN（如 Cloudflare），仅涉及服务器层面的基础防攻击匿名日志。"
        }
      ]
    },
    {
      slug: "disclaimer",
      title: "免责声明 | vpncloud.blog",
      h1: "免责声明",
      desc: "vpncloud.blog 仅提供技术资料整理与网络客户端科普教程，不直接销售任何代理服务，亦不对其第三方服务可用性作担保。",
      sections: [
        {
          h: "信息参考性质",
          p: "本站展示的各类机场品牌简介、参考价格与功能特性均整理自互联网公开资料，仅供技术研究与网络工具选型参考。代理服务的稳定性、域名可用性与退款政策完全由第三方服务商独立负责，本站不提供任何形式的背书或收益/可用性担保。"
        },
        {
          h: "合规使用提醒",
          p: "请用户在使用任何跨境网络工具与客户端软件时，自觉遵守所在地法律法规，仅用于合法合规的学术检索、跨境开发文档访问与技术研究用途。"
        }
      ]
    }
  ];

  for (const tp of trustPages) {
    const relPath = `${tp.slug}/index.html`;
    const body = `
      <section class="page-header">
        <div class="container">
          <h1>${esc(tp.h1)}</h1>
          <p class="section-sub">${esc(tp.desc)}</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <article class="prose" style="max-width:860px;">
            ${(tp as any).extraHtml || ""}
            ${tp.sections.map((s) => `<h2>${esc(s.h)}</h2><p>${esc(s.p)}</p>`).join("")}
            <p style="margin-top:1.5rem;font-size:0.88rem;color:var(--text-muted);">最近更新日期：${LAST_UPDATED}</p>
          </article>
        </div>
      </section>
    `;
    writeHtmlPage(
      {
        relPath,
        canonicalPath: `/${tp.slug}/`,
        title: tp.title,
        description: tp.desc,
        breadcrumbs: [
          { label: "首页", target: "index.html" },
          { label: tp.h1 }
        ],
        schemas: [
          breadcrumbSchema([
            { name: "首页", url: `${SITE_DOMAIN}/` },
            { name: tp.h1, url: `${SITE_DOMAIN}/${tp.slug}/` }
          ])
        ]
      },
      body
    );
  }

  // 404 page (noindex, excluded from sitemap, strictly relative paths)
  const body404 = `
    <section class="section">
      <div class="container" style="text-align:center;padding:3rem 1rem;">
        <h1>404 · 页面未找到</h1>
        <p style="max-width:560px;margin:0.8rem auto 1.5rem;color:var(--text-secondary);">你访问的页面可能已移动或地址拼写有误。你可以返回首页，或直接前往排行榜与客户端教程中心查找所需内容。</p>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;">
          <a class="btn btn-primary" href="index.html">返回网站首页</a>
          <a class="btn btn-secondary" href="recommend/index.html">机场推荐专题</a>
          <a class="btn btn-secondary" href="ranking/value/index.html">性价比排行榜</a>
          <a class="btn btn-secondary" href="guides/index.html">客户端教程</a>
        </div>
      </div>
    </section>
  `;
  writeHtmlPage(
    {
      relPath: "404.html",
      canonicalPath: "/404.html",
      title: "404 页面未找到 | vpncloud.blog",
      description: "请求的页面不存在，请返回 vpncloud.blog 首页或使用站内搜索。",
      robots: "noindex, follow"
    },
    body404,
    false
  );
}

// ==========================================
// 11. CLIENT DATA, SITEMAP, ROBOTS, INDEXNOW KEY
// ==========================================
function writeAssetsAndSeoFiles() {
  // js/airports-data.js (directly synced from src/data/airports.ts)
  fs.writeFileSync(
    path.join(ROOT, "js/airports-data.js"),
    `window.VPNCLOUD_AIRPORTS = ${JSON.stringify(airports, null, 2)};\n`,
    "utf-8"
  );

  // js/search-index.js
  fs.writeFileSync(
    path.join(ROOT, "js/search-index.js"),
    `window.VPNCLOUD_SEARCH_INDEX = ${JSON.stringify(searchEntries, null, 2)};\n`,
    "utf-8"
  );

  // sitemap.xml
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (u) => `  <url>
    <loc>${esc(u.loc)}</loc>
    <lastmod>${esc(u.lastmod)}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf-8");

  // sitemap-index.xml
  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_DOMAIN}/sitemap.xml</loc>
    <lastmod>${LAST_UPDATED}</lastmod>
  </sitemap>
</sitemapindex>
`;
  fs.writeFileSync(path.join(ROOT, "sitemap-index.xml"), sitemapIndexXml, "utf-8");

  // robots.txt
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_DOMAIN}/sitemap-index.xml
`;
  fs.writeFileSync(path.join(ROOT, "robots.txt"), robotsTxt, "utf-8");

  // IndexNow key file
  fs.writeFileSync(path.join(ROOT, `${INDEXNOW_KEY}.txt`), `${INDEXNOW_KEY}\n`, "utf-8");
}

function cleanOldBrandFolders() {
  for (const dir of ["airport", "review", "guides", "blog"]) {
    const target = path.join(ROOT, dir);
    if (fs.existsSync(target)) {
      fs.rmSync(target, { recursive: true, force: true });
    }
  }
}

function main() {
  cleanOldBrandFolders();
  buildHomePage();
  buildRecommendPages();
  buildRankingPages();
  buildAirportPages();
  buildReviewPages();
  buildComparePage();
  buildGuidesPages();
  buildBlogPages();
  buildGlossaryPages();
  buildTrustAndUtilityPages();
  writeAssetsAndSeoFiles();

  console.log(`Generated ${sitemapEntries.length} indexable HTML pages + 404.html, sitemaps, robots.txt, and IndexNow key.`);
}

main();
