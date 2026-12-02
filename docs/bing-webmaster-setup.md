# Bing Webmaster Tools 与 IndexNow 完整操作指南

本文档说明 `vpncloud.blog` 正式部署上线后，如何在 **Bing Webmaster Tools（必应站长工具）** 完成站点验证、Sitemap 提交、IndexNow 检验与日常索引排查。

> **需要人工登录/授权的步骤提示**：以下涉及必应站长后台与域名 DNS 控制面板的操作，均需网站管理员亲自登录账号授权完成，无法在本地代码阶段自动代劳。

---

## 一、站点验证（需人工操作）

1. 访问 [Bing Webmaster Tools](https://www.bing.com/webmasters) 并使用你的 Microsoft / Google / GitHub 账号登录。
2. 点击 **Add a site（添加站点）**，输入正式域名：
   - `https://vpncloud.blog`
3. 选择以下任一方式完成所有权验证（推荐 DNS TXT 或 Cloudflare 自动授权）：
   - **方式 A（推荐）：Cloudflare 域名自动验证 / DNS TXT 记录**：登录 Cloudflare DNS 控制台，添加 Bing 提供的 `TXT` 验证记录后返回点击 Verify。
   - **方式 B：HTML Meta 标签或 XML 文件**：如使用 `BingSiteAuth.xml`，将其放入项目根目录并提交推送部署后点击验证。

---

## 二、提交 Sitemap

1. 在 Bing Webmaster Tools 左侧菜单进入 **Sitemaps（站点地图）**。
2. 点击 **Submit sitemap（提交站点地图）**，填入：
   - `https://vpncloud.blog/sitemap-index.xml`
3. 提交后可在列表中查看状态（待抓取 / 成功）以及已发现 URL 数量（第一阶段共 49 个可索引页面，`404.html` 已自动排除）。

---

## 三、IndexNow 配置与验证

本项目已在站点根目录部署 IndexNow 密钥文件：

- 密钥：`a7f3c9d1e4b842f09c6a1d8e3f5b7024`
- 线上密钥验证地址：`https://vpncloud.blog/a7f3c9d1e4b842f09c6a1d8e3f5b7024.txt`

### 上线后检查步骤：

1. 在浏览器访问 `https://vpncloud.blog/a7f3c9d1e4b842f09c6a1d8e3f5b7024.txt`，确认返回纯文本 `a7f3c9d1e4b842f09c6a1d8e3f5b7024`（HTTP 200）。
2. 本地执行密钥检查：
   ```bash
   npm run indexnow -- --check-key
   ```
3. 仅在有**新增或更新页面**发布上线后，再提交对应 URL（严禁每次构建无差别提交全站）：
   ```bash
   # 提交单个新发布/更新 URL
   npm run indexnow -- --url https://vpncloud.blog/recommend/budget/

   # 仅提交 Git 最近一次变更涉及的页面
   npm run indexnow -- --changed
   ```
4. **重要声明**：IndexNow 接口返回 `HTTP 200` 或 `HTTP 202` 仅代表必应服务器已成功接收推送通知，**不代表页面已被必应立刻收录或获得排名**。

---

## 四、URL Inspection（网址检查）

1. 在左侧菜单点击 **URL Inspection**。
2. 输入核心落地页（例如 `https://vpncloud.blog/`、`https://vpncloud.blog/ranking/value/`）点击 **Inspect**。
3. 使用 **Live URL** 检查必应爬虫是否能正常抓取静态 HTML、Canonical 标签、Meta Description 与 Schema JSON-LD，确认未误触发 Cloudflare 防火墙拦截（WAF/Bot Fight Mode）。

---

## 五、Search Performance（搜索表现）

- 上线 1–2 周后在 **Search Performance** 面板观察主攻关键词（`机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`、`vpn机场` 等）的曝光量（Impressions）、点击量（Clicks）与平均排名变化，据此微调标题与内链。

---

## 六、Index Coverage 与 Crawl Issues（索引覆盖与抓取问题）

1. 定期查看 **Site Explorer** 与 **Index Coverage**，检查是否有被排除为 `Duplicate` 或 `Blocked by robots.txt` 的页面。
2. 查看 **Crawl Issues**（抓取异常），重点排查是否有 5xx、404 或重定向链过长问题，并结合 `npm run qa` 在本地提前拦截失效链接。
