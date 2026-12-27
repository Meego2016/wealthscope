# WealthScope · 个人资产全景

> 纯本地运行的个人资产管理工具 · 网页版 + Electron 桌面版 + Android / iOS 移动端 · 数据本地持久化
>
> Fully local personal finance dashboard · Web + Electron desktop + Android / iOS mobile · Data stays on your machine

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) · [![Version](https://img.shields.io/badge/version-1.1.6-blue.svg)](package.json) · [在线试用 / Live Demo](https://meego2016.github.io/wealthscope/)

---

## 为什么选 WealthScope / Why WealthScope

**中文**

- **纯本地、零账号**：不上传云端、不联网、不用注册，财务数据只留在你的电脑里
- **重启不丢数据**：写入磁盘文件，浏览器或应用重启后自动恢复，告别数据丢失
- **多端形态、数据本地**：网页版、桌面版、Android / iOS 原生版与 iPhone 主屏幕 PWA，数据始终留在本地，可通过 JSON 备份互传
- **五维财务全景**：资产、负债、现金流、目标、交易一体呈现，净资产走势精确到天
- **表单草稿自动恢复**：填一半关掉再打开，内容还在
- **中英双语 + 多货币单位 + 国内镜像**：设置中一键切换中文 / English 与 8 种货币显示单位，打包走国内镜像，网络再差也能构建

**English**

- **Fully local, no account**: nothing is uploaded, no network, no sign-up — your financial data stays on your computer
- **Survives restarts**: data is written to disk and restored automatically after a browser or app restart
- **Multiple forms, local data**: web app, Electron desktop, Android / iOS native apps, and iPhone home-screen PWA — data stays local and transfers via JSON backup
- **Five-dimension overview**: assets, liabilities, cash flow, goals and transactions, with daily net worth trend
- **Draft recovery**: pick up right where you left off, even after closing a form
- **Bilingual UI, currency units & China mirrors**: switch between Chinese, English and 8 display currency units in Settings; domestic build mirrors for reliable packaging

---

## 简介 / Overview

WealthScope 是一个注重隐私的本地个人资产管理工具。它以「资产 — 负债 — 现金流 — 目标 — 交易」五个维度构建个人财务全景，所有数据都存储在用户本机，不依赖任何云端服务，也不需要注册账号。

项目提供多种使用方式：

- **网页版**：通过轻量本地 Node 服务运行，浏览器访问
- **桌面版**：基于 Electron 打包，双击即可运行，带独立窗口
- **移动端**：基于 Capacitor 的 Android / iOS 原生应用，数据保存在设备本地
- **iPhone 主屏幕 PWA**：通过 GitHub Pages 在线打开并「添加到主屏幕」，无需安装或开发者账号

各形态共享同一套前端与交互逻辑，支持自动保存、表单草稿恢复、JSON 备份导入导出；数据只落在本地磁盘或设备存储，重启不会丢失。首次启动不预置任何数据，会先显示一个可跳过的简短教程。

> **English**: WealthScope is a privacy-focused, fully local personal asset management tool. It builds a complete picture of your finances across five dimensions — assets, liabilities, cash flow, goals, and transactions — with all data stored on your machine, no cloud service, and no account required. Available as a web app, an Electron desktop app, Capacitor-based Android/iOS apps, and an iPhone home-screen PWA, all sharing the same frontend with auto-save, draft recovery, and JSON backup import/export. First launch starts with an empty dataset and a skippable tutorial.

---

## 功能 / Features

| 中文 | English |
|------|---------|
| 资产 / 负债分类管理，按类别聚合统计 | Asset & liability management with category-based aggregation |
| 现金流月度记录与趋势图表 | Monthly cash flow tracking with trend charts |
| 财务目标进度追踪（可增删改名称 / 金额 / 图标 / 颜色） | Financial goals with full edit/delete (name, amount, icon, color) |
| 交易流水记录，金额计入总资产与月度收支 | Transaction history reflected in total assets and monthly cash flow |
| 净资产走势图（按天颗粒度，1天 / 1周 / 1月 / 3月 / 6月 / 今年至今 / 1年 / 2年区间切换，悬停查看具体日期）与资产负债率等指标 | Daily-granularity net worth trend with 1D / 1W / 1M / 3M / 6M / YTD / 1Y / 2Y ranges, exact-date tooltips, debt ratio and more |
| 中英双语界面与 8 种货币显示单位，设置中切换并随数据保存（仅更换符号与标签，不换算汇率） | Chinese / English interface and 8 display currency units, switchable in Settings and saved with data (display symbol only, no FX conversion) |
| 自动保存 + 表单草稿恢复，数据落盘不丢失 | Auto-save and draft recovery with on-disk persistence |
| JSON 备份导入 / 导出 | JSON backup import & export |
| 网页版 + 桌面版 + Android / iOS + PWA，备份可跨平台迁移 | Web, desktop, Android/iOS and PWA editions with JSON backup migration |

---

## 快速开始 / Quick Start

### 环境要求 / Requirements

- Node.js 18+（桌面版打包需 64 位 Windows；Capacitor 移动端需 Node.js 20+）
- Android 编译需 JDK 21 + Android SDK 35；iOS 编译需 macOS + Xcode + CocoaPods
- 无需数据库、无需联网账号

### 网页版 / Web App

```bash
npm install
npm run web        # 或 node server.js
# 浏览器打开 http://localhost:4173
```

> 网页版通过 `http://` 访问，不要直接双击 `index.html`（`file://` 下无法调用本地数据接口）。

### 桌面版（开发运行）/ Desktop App (Development)

```bash
npm install
npm start
```

### 桌面版（打包）/ Desktop App (Build)

```bash
npm run dist       # NSIS 安装包（Windows）
npm run dist:dir   # 免安装目录版（Windows）
npm run dist:mac   # DMG 安装包（需在 macOS 上执行）
npm run dist:linux # AppImage 安装包（Linux）
```

项目自带 `.npmrc` 配置了国内镜像（npm、Electron、electron-builder 二进制），在国内网络下也能顺利完成安装与打包。每次发布请递增 `package.json` 中的 `version`，避免新旧产物同名覆盖。

### 移动端（Android / iOS）

基于 Capacitor 复用同一套前端，数据保存在设备本地（`@capacitor/preferences`），不依赖 Node 服务：

```bash
npm run mobile:build   # 生成 www/ 与图标，并同步到 android/、ios/
npm run android:apk    # 编译 Android Debug APK（需 JDK 21 + Android SDK 35）
npm run android:open   # 用 Android Studio 打开
npm run ios:open       # 用 Xcode 打开（需 macOS + CocoaPods）
```

Android SDK 路径写入 `android/local.properties`（不入库）；Gradle Wrapper 已指向腾讯云镜像。iOS 原生工程 `ios/` 已在 Windows 上生成，最终编译 `.ipa` 必须在 macOS + Xcode 上执行 `pod install` 后归档。

### iPhone 快速试用 / Try on iPhone（PWA）

GitHub Pages 已部署上线：**https://meego2016.github.io/wealthscope/**

1. 用 **iPhone Safari** 打开上面的网址
2. 点「分享」→「添加到主屏幕」→「添加」
3. 从主屏幕打开 WealthScope 图标，即可全屏运行

无需 Mac 或 Apple 开发者账号。静态托管下自动切换为浏览器本地存储（`localStorage`），数据留在本机，可通过「导出/导入备份」与网页版 / 桌面版 / 原生 App 迁移。

> **English**: Mobile apps are built with Capacitor from the same web frontend and store data locally on the device (`@capacitor/preferences`). Run `npm run mobile:build`, then `npm run android:apk` for Android or `npm run ios:open` on macOS for iOS. For a quick iPhone trial without a Mac or developer account, open https://meego2016.github.io/wealthscope/ in Safari and choose Share → Add to Home Screen.

---

## 数据存储 / Data Storage

所有数据保存在本机磁盘，不上传云端：

| 数据 / Data | 网页版路径 / Web path | 桌面版路径 / Desktop path | 移动端路径 / Mobile |
|-------------|----------------------|--------------------------|---------------------|
| 主数据 / Main data | `./wealthscope-data.json` | `%APPDATA%/wealthscope-desktop/wealthscope-data.json` | 原生 App：`wealthscope_data`；PWA：`localStorage` |
| 草稿 / Drafts | `./wealthscope-draft.json` | `%APPDATA%/wealthscope-desktop/wealthscope-draft.json` | 原生 App：`wealthscope_draft`；PWA：`localStorage` |

网页版与桌面版以 `localStorage` 即时回退 + 磁盘文件双写持久化；原生移动端写入设备本地存储；GitHub Pages PWA 静态托管下使用浏览器 `localStorage`。各形态数据相互独立，页面右上角提供「导出备份 / 导入备份」，可跨平台迁移数据。

---

## 技术特点 / Tech Highlights

- **零依赖后端**：Node 内置 `http` 模块提供静态服务与数据 API，无 Express 等框架
- **数据双写**：localStorage 即时回退 + 磁盘文件持久化，兼顾响应速度与可靠性
- **端口隔离**：桌面版内嵌服务使用系统随机端口，与网页版 4173 端口互不冲突
- **表单草稿**：输入防抖写入，关闭或刷新后自动恢复，提交后清除
- **按天净资产走势**：以当前净资产为锚点，结合月度收支与交易日期逐日反推，悬停显示具体日期
- **平台自适应存储**：Node 服务 `/api/data`、Capacitor Preferences、静态托管 `localStorage` 三层自动切换
- **国内镜像**：`.npmrc` 固化 npm / Electron / electron-builder 镜像地址，Gradle Wrapper 指向腾讯云镜像
- **单实例锁**：桌面版通过 Electron 单实例锁避免重复打开

---

## 项目结构 / Project Structure

```
.
├── index.html               # 前端单页应用（网页版、桌面版与移动端共用）
├── icon.png                 # PWA / 主屏幕图标
├── manifest.json            # PWA 清单
├── server.js                # 本地服务：静态文件 + /api/data、/api/draft
├── main.js                  # Electron 主进程（桌面版入口）
├── capacitor.config.json    # Capacitor 配置（appId / appName / webDir）
├── mobile/                  # 移动端 Web 产物构建与图标生成脚本
├── android/                 # Android 原生工程（Capacitor）
├── ios/                     # iOS 原生工程（Capacitor）
├── package.json             # 依赖、脚本与打包配置
├── .npmrc                   # 国内镜像配置
├── .gitignore
├── wealthscope-data.json    # 空数据（首启动无示例数据）
└── wealthscope-draft.json   # 草稿种子文件
```

---

## 截图 / Screenshots

### 总览面板 / Dashboard

净资产按天走势、资产配置环形图与核心指标一览。

![总览面板 / Dashboard](docs/screenshots/dashboard.png)

### 我的资产 / Assets

资产结构占比、资产负债概览与全部账户持仓明细。

![我的资产 / Assets](docs/screenshots/assets.png)

### 现金流 / Cash Flow

月度收支趋势、本月汇总与最近交易记录。

![现金流 / Cash Flow](docs/screenshots/cashflow.png)

### 财务目标 / Goals

目标金额、完成进度与剩余差额追踪。

![财务目标 / Goals](docs/screenshots/goals.png)

### 移动端 / Mobile

iPhone 主屏幕 PWA / 原生移动端视图，顶部栏与卡片自适应窄屏。

![移动端 / Mobile](docs/screenshots/mobile.png)

---

## 许可 / License

MIT
