import { Airport, LAST_UPDATED, Plan, SITE_DOMAIN } from "../src/data/airports.ts";

export interface PageMeta {
  relPath: string; // e.g. "index.html" or "recommend/budget/index.html"
  canonicalPath: string; // e.g. "/" or "/recommend/budget/"
  title: string;
  description: string;
  keywords?: string;
  robots?: string;
  ogType?: "website" | "article";
  navActive?: "home" | "recommend" | "ranking" | "review" | "compare" | "guides" | "blog";
  breadcrumbs?: { label: string; target?: string }[];
  schemas?: Record<string, unknown>[];
  extraScripts?: string[];
  updatedAt?: string;
}

export function esc(text: unknown): string {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Computes relative prefix from a page's relPath to the site root.
 * "index.html" -> "."
 * "compare/index.html" -> ".."
 * "recommend/budget/index.html" -> "../.."
 */
export function getBasePrefix(relPath: string): string {
  const parts = relPath.split("/").filter(Boolean);
  const depth = Math.max(0, parts.length - 1);
  if (depth === 0) return ".";
  return Array(depth).fill("..").join("/");
}

export function toRel(base: string, targetFromRoot: string): string {
  const clean = targetFromRoot.replace(/^\/+/, "");
  return base === "." ? clean : `${base}/${clean}`;
}

export function calcEffectivePerGb(plan: Plan): number | null {
  if (!plan.verified || !plan.price || !plan.trafficGb) return null;
  const effectiveGb = plan.trafficGb / (plan.multiplier || 1);
  if (effectiveGb <= 0) return null;
  return plan.price / effectiveGb;
}

export function formatStatusBadge(status: Airport["testStatus"]): string {
  if (status === "tested") return `<span class="badge badge-green">已实测核验</span>`;
  if (status === "official-data") return `<span class="badge badge-blue">公开参考资料</span>`;
  return `<span class="badge badge-warn">尚未核实</span>`;
}

export function renderAirportCard(airport: Airport, base: string): string {
  const firstPlan = airport.plans[0];
  const priceMain = airport.startingPrice ? `¥${airport.startingPrice}` : "尚未核实";
  const trafficText = firstPlan ? esc(firstPlan.trafficLabel) : "尚未核实";
  const perGb = firstPlan ? calcEffectivePerGb(firstPlan) : null;
  const perGbText = perGb !== null ? `¥${perGb.toFixed(3)}/GB` : "尚未核实";
  const couponBtn = airport.couponCode
    ? `<button type="button" class="coupon-pill" data-copy-coupon="${esc(airport.couponCode)}" title="点击复制优惠码">码: ${esc(airport.couponCode)}</button>`
    : "";

  return `
<article class="airport-spotlight-card" data-tags="${esc(airport.categories.join(","))}">
  <div class="airport-card-top">
    <div>
      <div class="badge-row">
        ${formatStatusBadge(airport.testStatus)}
        <span class="badge">${esc(airport.lineType)}</span>
        ${couponBtn}
      </div>
      <h3><a href="${toRel(base, `review/${airport.slug}/index.html`)}">${esc(airport.name)}</a></h3>
    </div>
    <div class="price-tag">
      <strong>${priceMain}</strong>
      <span>${esc(airport.startingCycleLabel)}</span>
    </div>
  </div>
  <p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">${esc(airport.description)}</p>
  <div class="metrics-strip">
    <div><span>基础流量</span><strong>${trafficText}</strong></div>
    <div><span>参考单价</span><strong>${perGbText}</strong></div>
    <div><span>并发/协议</span><strong>${esc(airport.protocols[0] || "—")} · ${esc(airport.deviceLimit)}</strong></div>
  </div>
  <div class="inline-notes">
    <div><strong>亮点：</strong>${esc(airport.advantages[0] || "尚未核实")}</div>
    <div><strong>注意：</strong>${esc(airport.disadvantages[0] || "尚未核实")}</div>
  </div>
  <div class="card-foot">
    <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
      <a class="btn btn-primary btn-sm" href="${esc(airport.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达官网</a>
      <a class="btn btn-secondary btn-sm" href="${toRel(base, `review/${airport.slug}/index.html`)}">深度评测</a>
    </div>
    <a class="btn btn-secondary btn-sm" href="${toRel(base, `airport/${airport.slug}/index.html`)}">资料档案</a>
  </div>
</article>`.trim();
}

export function renderPageShell(meta: PageMeta, bodyHtml: string): string {
  const base = getBasePrefix(meta.relPath);
  const canonicalUrl = `${SITE_DOMAIN}${meta.canonicalPath}`;
  const robots = meta.robots || "index, follow";
  const ogType = meta.ogType || "website";
  const ogImage = `${SITE_DOMAIN}/assets/og-cover.svg`;

  const navItems: { key: PageMeta["navActive"]; label: string; target: string }[] = [
    { key: "home", label: "首页", target: "index.html" },
    { key: "recommend", label: "机场推荐", target: "recommend/index.html" },
    { key: "ranking", label: "机场排行", target: "ranking/index.html" },
    { key: "review", label: "机场评测", target: "review/index.html" },
    { key: "compare", label: "机场对比", target: "compare/index.html" },
    { key: "guides", label: "使用教程", target: "guides/index.html" },
    { key: "blog", label: "博客文章", target: "blog/index.html" }
  ];

  const navHtml = navItems
    .map((item) => {
      const current = meta.navActive === item.key ? ' aria-current="page"' : "";
      return `<a href="${toRel(base, item.target)}"${current}>${esc(item.label)}</a>`;
    })
    .join("");

  const breadcrumbHtml = meta.breadcrumbs && meta.breadcrumbs.length
    ? `<nav class="breadcrumb" aria-label="面包屑导航"><div class="container"><ol>${meta.breadcrumbs
        .map((b, i) => {
          const isLast = i === meta.breadcrumbs!.length - 1;
          if (isLast || !b.target) return `<li aria-current="page">${esc(b.label)}</li>`;
          return `<li><a href="${toRel(base, b.target)}">${esc(b.label)}</a></li>`;
        })
        .join("")}</ol></div></nav>`
    : "";

  const schemaBlocks = (meta.schemas || [])
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join("\n  ");

  const extraScripts = (meta.extraScripts || [])
    .map((src) => `<script src="${toRel(base, src)}"></script>`)
    .join("\n  ");

  return `<!DOCTYPE html>
<html lang="zh-CN" data-base="${esc(base)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(meta.title)}</title>
  <meta name="description" content="${esc(meta.description)}">
  ${meta.keywords ? `<meta name="keywords" content="${esc(meta.keywords)}">` : ""}
  <meta name="robots" content="${esc(robots)}">
  <link rel="canonical" href="${esc(canonicalUrl)}">
  <link rel="icon" type="image/svg+xml" href="${toRel(base, "assets/favicon.svg")}">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:site_name" content="vpncloud.blog">
  <meta property="og:locale" content="zh_CN">
  <meta property="og:title" content="${esc(meta.title)}">
  <meta property="og:description" content="${esc(meta.description)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(meta.title)}">
  <meta name="twitter:description" content="${esc(meta.description)}">
  <meta name="twitter:image" content="${esc(ogImage)}">
  <link rel="stylesheet" href="${toRel(base, "css/style.css")}">
  ${schemaBlocks}
</head>
<body>
  <div class="top-strip">
    <div class="container top-strip-inner">
      <span><strong>vpncloud.blog</strong> · 2026 中文机场评测、每 GB 透明计算与全平台客户端教程</span>
      <span>更新日期：${esc(meta.updatedAt || LAST_UPDATED)} · 14 家品牌 · 30 篇教程 · 100 篇文章</span>
    </div>
  </div>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-logo" href="${toRel(base, "index.html")}">
        <span class="brand-mark" aria-hidden="true">VC</span>
        <span>vpncloud.blog</span>
        <span class="brand-tag">数据核验站</span>
      </a>
      <nav class="main-nav" aria-label="主导航">
        ${navHtml}
      </nav>
      <div class="header-actions">
        <button type="button" class="btn-contact-pill" data-open-contact aria-label="联络我们">
          <span class="contact-dot" aria-hidden="true"></span>
          <span>联络我们</span>
        </button>
        <button type="button" class="btn-search-pill" data-open-search aria-label="站内搜索">
          <span>搜索全站</span>
          <span class="kbd-hint">Ctrl+K</span>
        </button>
        <button type="button" id="mobile-menu-toggle" class="btn-icon mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="展开导航菜单">
          <span>菜单</span>
        </button>
      </div>
    </div>
    <nav id="mobile-drawer" class="mobile-drawer" aria-label="移动端导航">
      ${navHtml}
      <button type="button" class="btn-contact-pill" style="margin-top:0.55rem;width:100%;justify-content:center;" data-open-contact>联络我们（Gmail / Telegram）</button>
    </nav>
  </header>

  <nav class="subnav-strip" aria-label="快捷导航">
    <div class="container subnav-strip-inner">
      ${[
        { label: "综合榜", target: "ranking/overall/index.html" },
        { label: "性价比榜", target: "ranking/value/index.html" },
        { label: "低预算榜", target: "ranking/budget/index.html" },
        { label: "稳定性榜", target: "ranking/stable/index.html" },
        { label: "AI 机场推荐", target: "recommend/ai/index.html" },
        { label: "流媒体推荐", target: "recommend/streaming/index.html" },
        { label: "新手入门", target: "recommend/beginner/index.html" },
        { label: "横向对比", target: "compare/index.html" },
        { label: "14 家评测", target: "review/index.html" },
        { label: "30 篇教程", target: "guides/index.html" },
        { label: "100 篇文章", target: "blog/index.html" },
        { label: "知识百科", target: "glossary/index.html" }
      ]
        .map((it) => {
          const active = meta.relPath === it.target ? " is-active" : "";
          return `<a class="subnav-pill${active}" href="${toRel(base, it.target)}">${esc(it.label)}</a>`;
        })
        .join("")}
    </div>
  </nav>

  ${breadcrumbHtml}

  <main>
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h3>vpncloud.blog</h3>
          <p style="font-size:0.86rem;line-height:1.6;margin:0;color:#94a3b8;">专注中文机场推荐、VPN 节点资料整理、透明单价计算与多平台客户端配置教程。坚持客观核验与明确披露未核实信息。</p>
        </div>
        <div>
          <h3>核心栏目</h3>
          <ul>
            <li><a href="${toRel(base, "index.html")}">网站首页</a></li>
            <li><a href="${toRel(base, "recommend/index.html")}">机场推荐专题</a></li>
            <li><a href="${toRel(base, "ranking/index.html")}">多维排行榜</a></li>
            <li><a href="${toRel(base, "airport/index.html")}">机场资料库</a></li>
            <li><a href="${toRel(base, "review/index.html")}">独立资料评测</a></li>
            <li><a href="${toRel(base, "compare/index.html")}">机场横向对比</a></li>
          </ul>
        </div>
        <div>
          <h3>教程与百科</h3>
          <ul>
            <li><a href="${toRel(base, "guides/windows/index.html")}">Windows 教程</a></li>
            <li><a href="${toRel(base, "guides/android/index.html")}">Android 教程</a></li>
            <li><a href="${toRel(base, "guides/ios/index.html")}">iOS 教程</a></li>
            <li><a href="${toRel(base, "guides/macos/index.html")}">macOS 教程</a></li>
            <li><a href="${toRel(base, "glossary/index.html")}">知识百科词条</a></li>
            <li><a href="${toRel(base, "blog/index.html")}">选购指南文章</a></li>
          </ul>
        </div>
        <div>
          <h3>站点规范与政策</h3>
          <ul>
            <li><a href="${toRel(base, "editorial-policy/index.html")}">编辑政策与核验标准</a></li>
            <li><a href="${toRel(base, "about/index.html")}">关于我们</a></li>
            <li><a href="${toRel(base, "contact/index.html")}">联系方式与纠错</a></li>
            <li><a href="${toRel(base, "privacy-policy/index.html")}">隐私政策</a></li>
            <li><a href="${toRel(base, "disclaimer/index.html")}">免责声明</a></li>
            <li><a href="${toRel(base, "sitemap-index.xml")}">站点地图 (Sitemap)</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 vpncloud.blog · 资料核验更新：${esc(meta.updatedAt || LAST_UPDATED)}</span>
        <span>本站仅做公开技术资料整理与网络工具科普，不提供任何代理节点售卖服务。</span>
      </div>
    </div>
  </footer>

  <div id="search-modal" class="search-backdrop" role="dialog" aria-modal="true" aria-labelledby="search-modal-title">
    <div class="search-dialog">
      <div class="search-head">
        <label id="search-modal-title" for="site-search-input" class="sr-only">搜索本站机场、评测、教程与百科</label>
        <input id="site-search-input" type="search" placeholder="搜索机场名称、性价比排行、Clash 教程或术语（Esc 关闭）" autocomplete="off">
        <button type="button" id="site-search-close" class="btn btn-secondary btn-sm">关闭</button>
      </div>
      <div id="site-search-results" class="search-results"></div>
    </div>
  </div>

  <div id="contact-modal" class="search-backdrop" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
    <div class="contact-dialog">
      <div class="contact-modal-head">
        <div>
          <h2 id="contact-modal-title">联络我们 · 官方对接与资料勘误</h2>
          <p>如需反馈机场套餐价格变动、链接勘误或咨询合规商务合作，欢迎通过以下官方渠道直连维护团队。</p>
        </div>
        <button type="button" id="contact-modal-close" class="btn btn-ghost-dark btn-sm">关闭</button>
      </div>
      <div class="contact-modal-body">
        <div class="contact-channel-grid">
          <div class="contact-channel-card">
            <span class="contact-channel-label">Gmail 官方邮箱</span>
            <div class="contact-channel-value">xintangtang888@gmail.com</div>
            <p style="margin:0;font-size:0.82rem;color:var(--text-secondary);">适合发送详细商务合作方案、品牌档案勘误表与正式授权函件。</p>
            <div class="contact-channel-actions">
              <a class="btn btn-primary btn-sm" href="mailto:xintangtang888@gmail.com">发送 Gmail 邮件</a>
              <button type="button" class="btn btn-secondary btn-sm" data-copy-text="xintangtang888@gmail.com">复制邮箱</button>
            </div>
          </div>
          <div class="contact-channel-card">
            <span class="contact-channel-label">Telegram 即时联络</span>
            <div class="contact-channel-value">@xintangtang</div>
            <p style="margin:0;font-size:0.82rem;color:var(--text-secondary);">适合快速同步入口域名更新、限时优惠码通知与即时沟通。</p>
            <div class="contact-channel-actions">
              <a class="btn btn-teal btn-sm" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer nofollow">打开 Telegram</a>
              <button type="button" class="btn btn-secondary btn-sm" data-copy-text="@xintangtang">复制账号</button>
            </div>
          </div>
        </div>
        <div class="contact-policy-note">
          <strong>回复时效与合作原则：</strong>邮件与 Telegram 消息通常于 24 小时内处理回复。本站坚持客观核验原则，不接受以隐藏风险或虚构测速跑分为条件的推广合作。
          <a href="${toRel(base, "contact/index.html")}" style="font-weight:700;margin-left:0.35rem;">查看完整联系页面 →</a>
        </div>
      </div>
    </div>
  </div>

  <button type="button" id="back-to-top" class="back-to-top" aria-label="返回页面顶部">↑ 顶部</button>
  <div id="copy-toast" class="copy-toast" role="status" aria-live="polite"></div>
  <script src="${toRel(base, "js/search-index.js")}"></script>
  <script src="${toRel(base, "js/main.js")}"></script>
  ${extraScripts}
</body>
</html>
`;
}

export function renderPagerNav(opts: {
  prevLabel: string;
  prevTitle: string;
  prevMeta?: string;
  prevHref: string;
  nextLabel: string;
  nextTitle: string;
  nextMeta?: string;
  nextHref: string;
  hubLabel: string;
  hubHref: string;
}): string {
  return `
<nav class="pager-nav" aria-label="上一篇与下一篇导航">
  <a class="pager-card" href="${esc(opts.prevHref)}">
    <span class="pager-label">← ${esc(opts.prevLabel)}</span>
    <span class="pager-title">${esc(opts.prevTitle)}</span>
    ${opts.prevMeta ? `<span class="pager-meta">${esc(opts.prevMeta)}</span>` : ""}
  </a>
  <a class="pager-card pager-card--next" href="${esc(opts.nextHref)}">
    <span class="pager-label">${esc(opts.nextLabel)} →</span>
    <span class="pager-title">${esc(opts.nextTitle)}</span>
    ${opts.nextMeta ? `<span class="pager-meta">${esc(opts.nextMeta)}</span>` : ""}
  </a>
  <div class="pager-hub-link">
    <a href="${esc(opts.hubHref)}">${esc(opts.hubLabel)}</a>
  </div>
</nav>`.trim();
}

export function breadcrumbSchema(items: { name: string; url?: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {})
    }))
  };
}
