# Cloudflare Pages 部署与域名绑定指南

本项目采用**纯静态 HTML + 原生 CSS + 轻量 Vanilla JS** 架构，零前端重型打包器，支持直接部署到 **Cloudflare Pages**，也支持本地直接双击 `index.html`（`file://` 协议）离线预览。

---

## 一、本地构建与校验

在推送代码前运行完整静态构建与 QA 审计：

```bash
npm install
npm run build
```

执行说明：
- `npm run build` 会将完整静态网站产物（纯 HTML、CSS、JS、SVG 资源、Sitemap、Robots、IndexNow 密钥文件）输出至 `dist/` 目录，并自动对 `dist/` 执行内容校验、相对路径与断链检查、SEO 与 Schema 审计。

---

## 二、Cloudflare Pages 接入步骤（需人工登录 Cloudflare 操作）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 进入 **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
3. 授权并选择 GitHub 仓库：`tangtang856/vpncloud.blog`，分支选择 `main`。
4. 填写构建配置：
   - **Framework preset**：`None`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Node.js 环境变量（可选）**：`NODE_VERSION = 20`
5. 点击 **Save and Deploy**，等待部署完成（纯静态复制与校验通常在数秒至十余秒内完成）。

---

## 三、绑定正式域名 `vpncloud.blog`

1. 部署成功后，进入 Cloudflare Pages 项目的 **Custom domains** 标签页。
2. 点击 **Set up a custom domain**，输入 `vpncloud.blog`（如有需要可同时添加 `www.vpncloud.blog` 并设置 301 重定向至主域名 `https://vpncloud.blog`）。
3. 确认 Cloudflare DNS 中 `vpncloud.blog` 已正确配置指向 Pages，并开启 **Always Use HTTPS**（SSL/TLS 建议 Full/Strict）。

---

## 四、上线后必检清单

1. 访问 `https://vpncloud.blog/` 验证首页及各子目录页面样式、导航、搜索框和对比工具正常。
2. 访问 `https://vpncloud.blog/robots.txt` 与 `https://vpncloud.blog/sitemap-index.xml` 确认返回正常。
3. 访问 `https://vpncloud.blog/a7f3c9d1e4b842f09c6a1d8e3f5b7024.txt` 确认 IndexNow 密钥文件可公开读取。
4. 在 Cloudflare 安全设置中确认未启用会拦截搜索引擎爬虫的 JS 质询（如激进的 Bot Fight Mode / Under Attack Mode）。
