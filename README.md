# ALM 经营分析报表 — 静态部署

> **目的**：把银行 ALM (Asset-Liability Management) 报告应用部署为静态文件，供客户在线查看产品演示。  
> **目标读者**：客户 / 销售 / 任何人通过 `leewen.work/alm-report` 链接访问，或直接双击本地 HTML 文件。  
> **如何阅读**：本仓库是**构建产物**（Vite dist/）；源代码在 `/Users/Zhuanz/Claude/bank-alm-report/`。

## 📦 本仓库双版本结构

本仓库**同时**包含两个版本，按使用场景选：

| 文件 | 用途 | 大小 | 如何打开 |
|------|------|------|---------|
| **`alm-report-demo.html`** | 单文件 demo | 4.0 MB / gzip 1.27 MB | **直接双击** ✅（file:// 协议可工作） |
| **`index.html` + `assets/`** | GitHub Pages 部署 | 4.2 MB（多文件分片） | 需 HTTP server 或部署到 `leewen.work/alm-report/` |

**推荐用法**：
- 给客户/销售**发单文件 demo** → 让他们双击 `alm-report-demo.html` 体验（无需安装任何东西）
- **正式部署**用 `index.html` + `assets/` 到 GitHub Pages → 享受首屏压缩 + 按需加载

## 🎯 项目性质

内容来自原 React 项目（`bank-alm-report/apps/alm-report/`）的构建产物：

- 30+ 个页面（Dashboard / Balance Sheet / IRRBB / NII / EVE / Liquidity / Scenario Stress / IRRBB V2 后台 / 远期利率曲线 / 零息利率曲线 / 3 个测试页）
- 与原 React 开发版 1:1 还原
- 品牌名已从 `CITIC Bank HK` 替换为 `Demo Bank`

## 🛠 如何重新构建

源代码仓库：`/Users/Zhuanz/Claude/bank-alm-report/`

### 构建多文件版本（GitHub Pages 部署用）

```bash
cd /Users/Zhuanz/Claude/bank-alm-report
pnpm install
pnpm build:packages
pnpm --filter alm-report build:static

# 复制到本仓库
rm -rf /Users/Zhuanz/Claude/bank-alm-report-html/assets
rm -f  /Users/Zhuanz/Claude/bank-alm-report-html/index.html
rm -f  /Users/Zhuanz/Claude/bank-alm-report-html/vite.svg
cp -R /Users/Zhuanz/Claude/bank-alm-report/apps/alm-report/dist/. \
      /Users/Zhuanz/Claude/bank-alm-report-html/
```

⚠️ 必须是 `build:static`（跳过 tsc），不是 `build`。后者会因 dev server 中间件插件 (`irrbb-api-plugin` / `zero-curve-api-plugin`) 的类型错误而失败。

### 构建单文件版本（demo 双击用）

```bash
cd /Users/Zhuanz/Claude/bank-alm-report
# 临时改 vite.config.ts 加入 viteSingleFile() 插件
# 或用 NODE_ENV 切换 (推荐扩展 build 脚本)

pnpm --filter alm-report build:singlefile

# 复制到本仓库
cp /Users/Zhuanz/Claude/bank-alm-report/apps/alm-report/dist/index.html \
   /Users/Zhuanz/Claude/bank-alm-report-html/alm-report-demo.html
```

## 🚀 部署

部署由 GitHub Actions 自动完成（`.github/workflows/deploy.yml`）：

- 推送到 `main` 分支 → 自动部署到 `gh-pages` 分支
- 域名（`leewen.work/alm-report`）通过 `CNAME` 文件配置

## 🏷 品牌名

默认值是 `Demo Bank`。

**生产环境更换品牌名**（改 3 处源代码 + 重新构建）：
1. `apps/alm-report/src/locales/zh-CN/common.ts` — `bankName: 'Demo Bank'`
2. `apps/alm-report/src/locales/en/common.ts` — `bankName: 'Demo Bank'`
3. `apps/alm-report/index.html` — `<title>ALM 经营分析报表 - Demo Bank</title>`

## ⚠️ 免责声明

本页为产品演示，所有数字均为示例数据，不构成任何投资建议或监管合规报告。

完整模型与监管口径见应用内「方法论」相关内容（BCBS d368 / EBA GL/2018/06 / HKMA CR-1/12-C-1 / CBIRC）。

## 📞 联系方式

- 技术提供方：Leewen
- Email: [hello@leewen.work](mailto:hello@leewen.work)

---

## 变更记录

| 日期 | 变更内容 |
|------|---------|
| 2026-07-28 | 初始创建：原 React 项目 `pnpm build:static` 产物。Brand 替换 `CITIC Bank HK` → `Demo Bank`。HashRouter + base:'./' 适配子路径。 |
| 2026-07-28 | 新增单文件版本 `alm-report-demo.html`（4 MB，可双击打开）。`vite-plugin-singlefile` 临时启用构建，复制后恢复多文件配置。 |