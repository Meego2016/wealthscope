# WealthScope · 个人资产全景

> 纯本地运行的个人资产管理工具 · 网页版 + Electron 桌面版 · 数据本地持久化
>
> Fully local personal finance dashboard · Web + Electron desktop · Data stays on your machine

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

---

## 简介 / Overview

**中文**

WealthScope 是一个注重隐私的本地个人资产管理工具。它以「资产 — 负债 — 现金流 — 目标 — 交易」五个维度构建个人财务全景，所有数据都存储在用户本机，不依赖任何云端服务，也不需要注册账号。

项目提供两种使用方式：

- **网页版**：通过轻量本地 Node 服务运行，浏览器访问
- **桌面版**：基于 Electron 打包，双击即可运行，带独立窗口

两种形态共享同一套数据读写逻辑，支持自动保存、表单草稿恢复、JSON 备份导入导出。数据文件落在本地磁盘，重启浏览器或应用都不会丢失。

**English**

WealthScope is a privacy-focused, fully local personal asset management tool. It builds a complete picture of your finances across five dimensions — assets, liabilities, cash flow, goals, and transactions — with all data stored on your machine, no cloud service, and no account required.

It is available in two forms:

- **Web app**: runs via a lightweight local Node server and opens in your browser
- **Desktop app**: packaged with Electron — just double-click to launch in its own window

Both forms share the same data layer, with auto-save, form draft recovery, and JSON backup import/export. Data is written to disk, so it survives browser or app restarts.

---

## 功能 / Features

| 中文 | English |
|------|---------|
| 资产 / 负债分类管理，按类别聚合统计 | Asset & liability management with category-based aggregation |
| 现金流月度记录与趋势图表 | Monthly cash flow tracking with trend charts |
| 财务目标进度追踪 | Financial goal progress tracking |
| 交易流水记录 | Transaction history logging |
| 净资产、资产负债率等关键指标可视化 | Visualization of key metrics: net worth, debt ratio, etc. |
| 自动保存 + 表单草稿恢复，数据落盘不丢失 | Auto-save and draft recovery with on-disk persistence |
| JSON 备份导入 / 导出 | JSON backup import & export |
| 网页版 + 桌面版双形态，数据互通 | Web and desktop editions with shared data |

---

## 快速开始 / Quick Start

### 环境要求 / Requirements

- Node.js 18+ （桌面版打包需 64 位 Windows）
- 无需数据库、无需联网账号

### 网页版 / Web App

```bash
# 安装依赖（仅首次，或使用 npm run web 无需依赖）
npm install

# 启动本地服务
npm run web
# 或直接：node server.js

# 浏览器打开
# http://localhost:4173
```

> 网页版通过 `http://` 访问，不要直接双击 `index.html`（`file://` 下无法调用本地数据接口）。

### 桌面版（开发运行）/ Desktop App (Development)

```bash
npm install
npm start
```

### 桌面版（打包）/ Desktop App (Build)

```bash
# 生成 NSIS 安装包：dist/WealthScope-Setup-1.0.0.exe
npm run dist

# 生成免安装目录版：dist/win-unpacked/WealthScope.exe
npm run dist:dir
```

项目自带 `.npmrc` 配置了国内镜像（npm、Electron、electron-builder 二进制），在国内网络下也能顺利完成安装与打包。

---

## 数据存储 / Data Storage

所有数据保存在本机磁盘，不上传云端：

| 数据 / Data | 网页版路径 / Web path | 桌面版路径 / Desktop path |
|-------------|----------------------|--------------------------|
| 主数据 / Main data | `./wealthscope-data.json` | `%APPDATA%/wealthscope-desktop/wealthscope-data.json` |
| 草稿 / Drafts | `./wealthscope-draft.json` | `%APPDATA%/wealthscope-desktop/wealthscope-draft.json` |

浏览器 `localStorage` 仅作即时回退，真正的持久化由磁盘文件完成。每次保存会同时写入两处，重启浏览器或应用后从磁盘恢复。

页面右上角提供「导出备份 / 导入备份」，可在网页版与桌面版之间迁移数据。

---

## 技术特点 / Tech Highlights

- **零依赖后端**：Node 内置 `http` 模块提供静态服务与数据 API，无 Express 等框架
- **数据双写**：localStorage 即时回退 + 磁盘文件持久化，兼顾响应速度与可靠性
- **端口隔离**：桌面版内嵌服务使用系统随机端口，与网页版 4173 端口互不冲突
- **表单草稿**：输入防抖写入，关闭或刷新后自动恢复，提交后清除
- **国内镜像**：`.npmrc` 固化 npm / Electron / electron-builder 镜像地址，便于重新打包
- **单实例锁**：桌面版通过 Electron 单实例锁避免重复打开

---

## 项目结构 / Project Structure

```
.
├── index.html               # 前端单页应用（网页版与桌面版共用）
├── server.js                # 本地服务：静态文件 + /api/data、/api/draft
├── main.js                  # Electron 主进程（桌面版入口）
├── package.json             # 依赖、脚本与打包配置
├── .npmrc                   # 国内镜像配置
├── .gitignore
├── wealthscope-data.json    # 示例数据（首启动种子）
└── wealthscope-draft.json   # 草稿种子文件
```

---

## 截图 / Screenshots

> 待补充 / To be added

- 总览面板 / Dashboard
- 我的资产 / Assets
- 现金流 / Cash Flow
- 财务目标 / Goals

---

## 许可 / License

MIT
