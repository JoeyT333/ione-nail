<div align="center">

# 💅 IONE NAIL — Salon Membership System
### 美甲店会员管理系统

**A member stored-value card system for small nail & lash salons — one HTML file + a free cloud database, works on phone and desktop.**

**给美甲 / 美睫小店用的会员储值卡管理系统 · 一个网页文件 + 免费云数据库，手机电脑都能用**

[![Live Demo 在线体验](https://img.shields.io/badge/%E2%96%B6%20Live%20Demo-%E5%9C%A8%E7%BA%BF%E4%BD%93%E9%AA%8C-c0606f?style=for-the-badge)](https://ionenail.xyz/?demo)
&nbsp;
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FJoeyT333%2Fione-nail&env=SUPABASE_URL,SUPABASE_ANON_KEY&envDescription=Supabase%20Project%20URL%20and%20publishable%20(anon)%20key&envLink=https%3A%2F%2Fsupabase.com%2Fdashboard%2Fproject%2F_%2Fsettings%2Fapi&project-name=ione-nail&repository-name=ione-nail)

**No sign-up needed — open the demo and click around. 免登录，打开就能试。**

[English](#english) · [中文](#中文)

![Shop overview](screenshots/en-d-overview.jpg)

</div>

> Screenshots use fictional demo data. 截图中的会员、电话、作品均为虚构演示数据。

---

## English

### What it is

IONE NAIL started as a paper member card at a small nail salon. It moves top-ups, per-visit card deductions, member discounts, balances, receipts and a works gallery online. The owner and nail artists log in from any phone or computer, and every device stays in sync in real time.

- ▶️ **Live demo (no login)**: <https://ionenail.xyz/?demo> — a fictional shop with 8 members and months of records. Everything you change stays in your own browser; hit **Reset** to start over.
- 🌐 **Production**: <https://ionenail.xyz> is the salon's own instance (shop login required). Follow **Quick start** below to get your own copy in about 10 minutes.
- 🆓 **Free to run**: the front end is a single `index.html`; data lives in Supabase's free tier; host on Vercel or Tencent EdgeOne Pages for free.
- 🔀 **Chinese / English toggle**: the `EN / 中文` button in the header; the first visit follows the browser language.

### Features

- **Shop dashboard** — top-ups received, card spend, discounts given, visits, total stored balance, daily chart, top items, artist performance, top spenders, member analysis, full transaction log.
- **Members** — a digital version of the paper card, membership levels & discounts, top-ups (with top-up discounts and notes for bonus services), card deductions, notes.
- **Spend entry** — base item price + style-tag add-ons (e.g. "Cat-eye +50") with the member discount applied automatically; records the nail artist.
- **Receipts** — print, save as image, or export to PDF; attach photos of the finished nails.
- **Gallery** — filter works by tag, show list prices, a full-screen showcase mode for customers, option to hide customer info.
- **Payment QR** — upload your WeChat/Alipay QR and pop it up during a top-up.
- **Staff & permissions** — admins create staff logins in the app and grant per-feature permissions, enforced by Postgres row-level security.
- **Responsive** — desktop, iPhone, Android and WeChat's in-app browser.

### Screenshots

| Member card | Receipt (print / image / PDF) |
|---|---|
| ![Members](screenshots/en-d-members.jpg) | ![Receipt](screenshots/en-d-bill.jpg) |
| **Gallery** | |
| ![Gallery](screenshots/en-d-works.jpg) | |

Mobile:

<img src="screenshots/en-m-members.jpg" width="240">

### Quick start (one-click deploy, ~10 min)

1. **Create a free Supabase project** at <https://supabase.com>.
2. **Set up the database** — open [`supabase-setup.sql`](supabase-setup.sql), replace every `owner@example.com` with the owner's login email (lowercase), then paste it into *SQL Editor → New query → Run*. Optionally also run [`sql/04_demo_data.sql`](sql/04_demo_data.sql) to start with sample members.
3. **Create the owner login** — *Authentication → Users → Add user*, same email, tick *Auto Confirm*. (Staff logins are created later inside the app.)
4. **Deploy** — click [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FJoeyT333%2Fione-nail&env=SUPABASE_URL,SUPABASE_ANON_KEY&envDescription=Supabase%20Project%20URL%20and%20publishable%20(anon)%20key&envLink=https%3A%2F%2Fsupabase.com%2Fdashboard%2Fproject%2F_%2Fsettings%2Fapi&project-name=ione-nail&repository-name=ione-nail) and paste two values from *Project Settings → API*: `SUPABASE_URL` (Project URL) and `SUPABASE_ANON_KEY` (publishable / anon key). Never use the `service_role` key.
5. **Log in** with the owner email and set your logo, levels, price list and tag prices under *Shop → Shop settings*.

**Other ways to run it**

- **Manual / any static host** — edit the two values at the top of `config.js`, then upload the folder anywhere (or `python3 -m http.server` locally).
- **Mainland China** — import the repo into Tencent EdgeOne Pages and bind your own domain; `edge-functions/` proxies Supabase and the JS libraries through your domain (also set `UPSTREAM` in `edge-functions/sb/[[default]].js`).
- With no database configured, the app falls back to a single-device local mode.

---

## 中文

### 这是什么

IONE NAIL 从一张纸质「会员登记表」演变而来：把会员充值、每次消费扣卡、折扣、余额、账单、作品集都搬到网上，店主和美甲师在手机或电脑上登录就能用，多台设备实时同步。

- ▶️ **在线演示（免登录）**：<https://ionenail.xyz/?demo> —— 一家虚构的演示门店，8 位会员、几个月的充值消费记录，随便点、随便改；所有改动只保存在你自己的浏览器里，点「重置」恢复初始数据。
- 🌐 **正式站点**：<https://ionenail.xyz> 是 IONE NAIL 门店自己在用的系统（需要店铺账号）。想自己用？按下面「快速部署」约 10 分钟就有一套属于你的。
- 🆓 **零成本**：前端是一个 `index.html`，数据存在 Supabase 免费版；托管用 Vercel 或腾讯云 EdgeOne Pages 免费版。
- 🔀 **中英文一键切换**：右上角 `EN / 中文` 按钮，首次打开按浏览器语言自动选择。

### 功能

| 模块 | 说明 |
|---|---|
| **店铺** | 经营概览（充值实收、耗卡、折扣让利、到店人次、卡内总余额）、每日消费图、项目排行、美甲师业绩、消费排行、会员分析、全部流水 |
| **会员** | 会员登记表（还原纸质卡样式）、会员等级与折扣、充值（可设充值折扣、记录赠送项目）、消费扣卡、备注、复制记录 |
| **消费记账** | 项目基础价 + 款式标签加价（如「猫眼 +50」「贴钻 +40」）自动算原价，按会员折扣算实收；记录美甲师 |
| **账单** | 每笔消费生成账单：打印、保存为图片、导出 PDF；可拍照/上传作品照片附在账单上 |
| **作品集** | 作品照片按标签筛选、显示原价；「展示模式」给顾客看款式；可隐藏顾客信息 |
| **收款码** | 上传微信/支付宝收款码，充值时一键弹出给顾客扫码 |
| **员工权限** | 管理员在网页里直接创建员工账号、设置密码，按功能分配权限（消费、充值、删除、看电话、报表、设置…）；权限在数据库端强制执行 |
| **店铺设置** | Logo、店名、会员等级、项目价格表、款式标签价格 |
| **多端适配** | 电脑、iPhone、安卓、微信内置浏览器；手机端底部导航 |

### 截图

![店铺经营概览](screenshots/zh-d-overview.jpg)

| 会员登记表 | 消费记账（基础价 + 标签加价） |
|---|---|
| ![会员](screenshots/zh-d-members.jpg) | ![消费](screenshots/zh-d-consume.jpg) |
| **账单（打印 / 图片 / PDF）** | **作品集** |
| ![账单](screenshots/zh-d-bill.jpg) | ![作品集](screenshots/zh-d-works.jpg) |
| **店铺设置** | **员工权限** |
| ![设置](screenshots/zh-d-settings.jpg) | ![员工](screenshots/zh-d-users.jpg) |

手机端：

<p>
<img src="screenshots/zh-m-overview.jpg" width="240"> <img src="screenshots/zh-m-members.jpg" width="240"> <img src="screenshots/zh-m-bill.jpg" width="240">
</p>

### 快速部署（一键部署，约 10 分钟）

1. **注册 Supabase**（免费）：<https://supabase.com> → New project。
2. **建数据库**：打开 [`supabase-setup.sql`](supabase-setup.sql)，把里面所有 `owner@example.com` 换成店主的登录邮箱（小写），整段粘贴到 **SQL Editor → New query → Run**。想先看效果，可以再运行 [`sql/04_demo_data.sql`](sql/04_demo_data.sql) 导入虚构演示数据。
3. **建店主账号**：**Authentication → Users → Add user**，用同一个邮箱，勾选 Auto Confirm。员工账号之后在网页「店铺 → 员工权限」里建。
4. **一键部署**：点 [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FJoeyT333%2Fione-nail&env=SUPABASE_URL,SUPABASE_ANON_KEY&envDescription=Supabase%20Project%20URL%20and%20publishable%20(anon)%20key&envLink=https%3A%2F%2Fsupabase.com%2Fdashboard%2Fproject%2F_%2Fsettings%2Fapi&project-name=ione-nail&repository-name=ione-nail)，按提示填两个值（在 Supabase **Project Settings → API** 里复制）：`SUPABASE_URL` = Project URL，`SUPABASE_ANON_KEY` = publishable（anon）key。千万不要填 `service_role` key。
5. **登录**：用店主邮箱登录 →「店铺 → 店铺设置」里上传 Logo、设置会员等级、项目价格和标签价格，就可以开始录会员了。

**其他部署方式**

- **手动部署 / 任意静态托管**：直接改 `config.js` 顶部的两个值，把整个文件夹上传到任意静态网站托管；本地试用：`python3 -m http.server 8000`。
- **中国内地访问**：用腾讯云 EdgeOne Pages 导入 GitHub 仓库，加速区域选「全球（不含中国内地）」免备案，再绑定自己的域名（默认预览域名只有 3 小时有效）。`edge-functions/` 会自动部署：`/sb/` 中转 Supabase、`/lib/` 中转前端依赖；记得把 `edge-functions/sb/[[default]].js` 里的 `UPSTREAM` 也换成你的 Project URL。
- 没有配置数据库时，系统会自动进入「本机模式」，数据只保存在当前浏览器。

> publishable key 本来就是公开在网页里的，数据安全靠「登录 + 行级权限」。

### 关于微信里打开 / ICP 备案

服务器和域名都在海外时，**法律上不需要 ICP 备案**；但微信对未备案域名可能提示「非微信官方网页」或限制访问，这是微信自己的规则。解决办法：点右上角「…」→ 在浏览器打开，或把网址添加到手机主屏幕；想在微信里完全无提示，需要改用内地服务器并做 ICP 备案。

### 技术栈

纯原生 HTML/CSS/JS（无需打包）· [Supabase](https://supabase.com)（Postgres + Auth + Storage + Realtime）· [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) · Vercel / EdgeOne Pages

```
index.html            整个前端（界面 + 逻辑 + 中英文字典）
config.js             Supabase 地址与 key（Vercel 一键部署时由环境变量自动生成）
supabase-setup.sql    一键建库（建表 + 权限 + 员工账号函数）
sql/                  分步 SQL 与演示数据
demo/                 在线演示模式（/?demo，虚构数据存在浏览器本地）
scripts/              Vercel 构建脚本：用环境变量生成 config.js
edge-functions/       EdgeOne Pages 边缘函数（内地访问中转）
screenshots/          README 截图
```

---

## License

[MIT](LICENSE) — 免费使用、修改、商用。Free to use, modify and use commercially.
