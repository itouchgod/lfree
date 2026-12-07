---
title: "Tab X 使用说明"
description: "从 Chrome 应用商店安装 Tab X，并了解如何整理打开的标签页。"
date: "2026-12-07"
category: "Tab X"
---

Tab X 是一个本地运行的 Chrome Manifest V3 扩展，会替换默认新标签页，提供 Apple 风格的标签分组、快捷入口、稍后再看、已归档页面、自适应主题和时间信息。

## 从 Chrome 应用商店安装

1. 用 Chrome 打开 [Tab X 商店页面](https://chromewebstore.google.com/detail/tab-x/mdpnfjjeclibnejfdcfnbclhdhjannac)。
2. 点击 **添加至 Chrome**，再确认 **添加扩展程序**。
3. 打开一个新标签页，即可使用 Tab X。

也可以在 [GitHub](https://github.com/itouchgod/tab-x) 查看源码。

## 重点说明

- **新标签页仪表盘** — 替换 Chrome 默认新标签页，形成 Apple 风格的本地工作区
- **干支时钟与英文时钟** — 展示干支时间、英文自然语言时钟和打开标签数量徽标
- **实时搜索联想** — 最多展示 8 条 Google 搜索建议，支持键盘和鼠标操作
- **标签分组** — 按主域名、首页类标签和 localhost 端口整理打开的标签
- **清理重复标签** — 找出重复打开的页面，一键关闭重复项
- **排序与展开** — 可按标签数量、域名 A-Z 或最近活跃排序，大分组默认显示前 8 个并可展开
- **常用站点** — 展示 Chrome Top sites、历史回退入口、手动快捷入口和拖拽保存入口
- **稍后再看与归档** — 关闭标签前可保存到本地清单，完成后进入 Archived 手风琴面板
- **自适应主题** — 跟随系统深色模式，并提供底部手动主题切换
- **跨设备同步记录** — 稍后再看和 Archived 使用 `chrome.storage.sync`
- **本地偏好存储** — 手动快捷入口、隐藏自动入口和排序偏好保存在 `chrome.storage.local`

## 数据与权限

Tab X 不运行 Tab X 服务器，也不需要应用账号、Node.js、npm 或数据库。

| 区域 | API / 存储 |
|------|------------|
| 新标签页替换 | Chrome Manifest V3 `chrome_url_overrides.newtab` |
| 打开标签分组、计数、聚焦与关闭 | `chrome.tabs`, `chrome.windows` |
| 打开标签数量徽标 | service worker 中的 `chrome.action` |
| 搜索框 | `chrome.search`，并带有 URL 回退和来自 `suggestqueries.google.com` 的实时联想 |
| 常用站点快捷入口 | `chrome.topSites`，并带有 `chrome.history` 回退 |
| 网站图标 | Chrome 扩展 `/_favicon/` API，并用首字母兜底 |
| 新标签页 favicon | 内置 Tab X Logo `icons/newtab-favicon.png` 资源 |
| 稍后再看 + Archived | `chrome.storage.sync` keys `savedForLater`, `archived`；写入前压缩为 `url`, `title`, `timestamp` |
| 旧版稍后再看迁移 | 旧 `chrome.storage.local` key `deferred` 会在首次运行时合并迁移到同步存储 |
| 手动快捷入口 | `chrome.storage.local` key `favoriteLinks` |
| 隐藏自动快捷入口 | `chrome.storage.local` key `hiddenTopSiteUrls` |
| 打开标签排序偏好 | `chrome.storage.local` key `openTabsSortMode` |
| 声音 | Web Audio API |
| 礼花动画 | DOM/CSS animation |

需要支持 Manifest V3 的 Google Chrome。

## 2.0.1 更新重点

- 输入至少 2 个字符后显示 Google 实时搜索联想，最多展示 8 条结果
- 支持方向键、Enter、Escape 以及鼠标选择搜索建议
- 新增 `suggestqueries.google.com` 主机权限；输入搜索框的文字会在键入时发送给 Google 联想服务
- 扩展图标和新标签页 favicon 更新为新的六边形立方体 Tab X Logo

## 2.0.0 更新重点

- 增加扩展工具栏徽标，显示真实打开标签数量，并用颜色表达标签负载
- 增加自适应深色模式和底部手动主题切换
- 增加 Homepages 分组，用于集中 Gmail、X、YouTube、LinkedIn、GitHub 等首页类标签
- localhost 分组会显示端口号，方便区分本地开发项目
- 大分组支持展开更多标签
- 优化稍后再看与 Archived 面板，使保存、归档、删除时更新更平滑
- 稍后再看和 Archived 记录改用 Chrome sync，并从旧版 local `deferred` key 一次性迁移
- 同步前会去掉重字段，只保留 `url`、`title` 和 `timestamp`
