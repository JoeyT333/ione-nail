<div align="center">

# 💅 IONE NAIL 会员管理系统

**给美甲 / 美睫小店用的会员储值卡管理系统 · 一个网页文件 + 免费云数据库，手机电脑都能用**

**A member stored-value card system for small nail & lash salons — one HTML file + a free cloud database, works on phone and desktop.**

[中文](#中文) · [English](#english) · 在线使用 Live：**[ionenail.xyz](https://ionenail.xyz)**

![店铺经营概览](screenshots/zh-d-overview.jpg)

</div>

> 截图中的会员、电话、作品均为虚构演示数据。Screenshots use fictional demo data.

---

## 中文

### 这是什么

IONE NAIL 从一张纸质「会员登记表」演变而来：把会员充值、每次消费扣卡、折扣、余额、账单、作品集都搬到网上，店主和美甲师在手机或电脑上登录就能用，多台设备实时同步。

- 🌐 **在线地址**：<https://ionenail.xyz>
  - 这是 IONE NAIL 门店自己在用的系统，需要店铺账号登录。想自己用？按下面「自己部署」几分钟就能有一套属于你的。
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

英文界面截图见下方 [English](#english) 部分。

### 自己部署（约 10 分钟）

**1. 下载代码**

点右上角 **Code → Download ZIP**，或：

```bash
git clone https://github.com/<你的用户名>/<仓库名>.git
```

**2. 创建 Supabase 数据库（免费）**

1. 注册 <https://supabase.com> → New project。
2. 打开 **SQL Editor**，依次粘贴运行：
   - `sql/01_schema.sql` — 建表、开启实时同步、创建存作品照片的私有存储桶 `works`
   - `sql/02_rls.sql` — 权限规则。**运行前先把里面的 `owner@example.com` 换成店主的登录邮箱（小写）**
   - `sql/03_staff.sql` — 让管理员能在网页里创建 / 重置 / 删除员工账号
   - `sql/04_demo_data.sql` —（可选）导入虚构演示数据：8 位会员、充值/消费记录、价格表，先体验再录真实会员
3. **Authentication → Users → Add user**：用上面那个店主邮箱建一个账号（勾选 Auto Confirm）。之后员工账号都可以在网页「店铺 → 员工权限」里建。
4. **Project Settings → API**：复制 Project URL 和 publishable(anon) key。

**3. 填配置**

编辑 `config.js`，把里面的 Supabase 地址（`DIRECT`）和 publishable key 换成你自己项目的。如果用 EdgeOne，也把 `edge-functions/sb/[[default]].js` 里的 `UPSTREAM` 换成你的 Project URL。

> publishable key 本来就是公开在网页里的，数据安全靠「登录 + 行级权限」。千万不要把 `service_role` key 写进代码。

**4. 上线（任选一个）**

- **Vercel**（海外访问快）：把仓库导入 <https://vercel.com>，Framework 选 Other，直接 Deploy。
- **腾讯云 EdgeOne Pages**（中国内地访问）：在 EdgeOne → Pages 导入 GitHub 仓库，加速区域选「全球（不含中国内地）」即可免备案；然后绑定一个自己的域名（默认预览域名只有 3 小时有效）。`edge-functions/` 会自动部署：`/sb/` 中转 Supabase，`/lib/` 中转前端依赖，避免内地访问不稳定。
- **本地试用**：`python3 -m http.server 8000`，打开 <http://localhost:8000>。

**5. 登录** 用店主邮箱登录 → 「店铺 → 店铺设置」里上传 Logo、设置会员等级、项目价格和标签价格，就可以开始录会员了。

### 关于微信里打开 / ICP 备案

服务器和域名都在海外时，**法律上不需要 ICP 备案**；但微信对未备案域名可能提示「非微信官方网页」或限制访问，这是微信自己的规则。解决办法：点右上角「…」→ 在浏览器打开，或把网址添加到手机主屏幕；想在微信里完全无提示，需要改用内地服务器并做 ICP 备案。

### 技术栈

纯原生 HTML/CSS/JS（无构建步骤）· [Supabase](https://supabase.com)（Postgres + Auth + Storage + Realtime）· [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) · Vercel / EdgeOne Pages

```
index.html            整个前端（界面 + 逻辑 + 中英文字典）
config.js             Supabase 地址与 key
sql/                  数据库建表、权限、员工账号函数、演示数据
edge-functions/       EdgeOne Pages 边缘函数（内地访问中转）
screenshots/          README 截图
```

---

## English

### What it is

IONE NAIL started as a paper member card at a small nail salon. It moves top-ups, per-visit card deductions, member discounts, balances, receipts and a works gallery online. The owner and nail artists log in from any phone or computer, and every device stays in sync in real time.

- 🌐 **Live**: <https://ionenail.xyz>
  - That's the salon's own production instance and needs a shop login. Follow **Self-hosting** below to run your own copy in a few minutes.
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
| **Shop overview** | **Gallery** |
| ![Overview](screenshots/en-d-overview.jpg) | ![Gallery](screenshots/en-d-works.jpg) |

Mobile:

<img src="screenshots/en-m-members.jpg" width="240">

### Self-hosting

1. **Get the code** — *Code → Download ZIP* or `git clone`.
2. **Create a Supabase project** (free) and run in the SQL Editor, in order:
   `sql/01_schema.sql`, `sql/02_rls.sql` (**replace `owner@example.com` with the owner's login email first**), `sql/03_staff.sql`, and optionally `sql/04_demo_data.sql` (fictional sample members and transactions to try things out).
   Then add the owner under *Authentication → Users → Add user* (Auto Confirm). (The private `works` storage bucket for photos is created by `01_schema.sql`.)
3. **Configure** — replace the Supabase URL (`DIRECT`) and publishable (anon) key in `config.js` with your own project's (and into `UPSTREAM` in `edge-functions/sb/[[default]].js` if you use EdgeOne). Never put the `service_role` key in the code.
4. **Deploy** — import the repo into Vercel (framework: Other), or into Tencent EdgeOne Pages for mainland-China access (the `edge-functions/` proxy Supabase and the JS libraries through your own domain). Or just run `python3 -m http.server` locally.
5. **Log in** as the owner and set up your logo, levels, price list and tag prices under *Shop → Shop settings*.

---

## License

[MIT](LICENSE) — 免费使用、修改、商用。Free to use, modify and use commercially.
