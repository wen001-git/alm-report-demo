# AGENTS.md — 跨 AI 协作交接

> 目的：让任意 AI 工具（Claude Code / Codex / 其他）一打开仓库就立刻知道这是什么、怎么改、当前状态、下一步要做什么。  
> 目标读者：换账号接手本项目的 AI 编程助手；以及快速恢复上下文的人类协作者。  
> 如何阅读：先扫 §1「一句话定位」+ §3「当前状态」+ §4「下一步 TODO」。

## 1. 一句话定位

**银行 ALM 报告的 GitHub Pages 部署产物**。本仓库**不包含源代码**，是 `bank-alm-report/apps/alm-report` Vite 构建的 `dist/` 输出，供 `leewen.work/alm-report` 静态部署。

## 2. 怎么重新构建

源代码仓库：`/Users/Zhuanz/Claude/bank-alm-report/`

```bash
cd /Users/Zhuanz/Claude/bank-alm-report
pnpm install
pnpm build:packages
pnpm --filter alm-report build:static

# 复制到本仓库
rm -rf /Users/Zhuanz/Claude/bank-alm-report-html/assets
rm -f  /Users/Zhuanz/Claude/bank-alm-report-html/index.html
cp -R /Users/Zhuanz/Claude/bank-alm-report/apps/alm-report/dist/. \
      /Users/Zhuanz/Claude/bank-alm-report-html/
```

⚠️ 必须是 `build:static`（跳过 tsc），不是 `build`。后者会因 dev server 中间件插件 (`irrbb-api-plugin` / `zero-curve-api-plugin`) 的类型错误而失败。

## 3. 当前状态（截至 2026-07-29）

- ✅ 原 React 项目的 `dist/` 已复制到本仓库
- ✅ Vite `base: './'` + HashRouter → 适配 GitHub Pages 子路径
- ✅ 品牌名 `CITIC Bank HK` 已替换为 `Demo Bank`（3 处：zh-CN/en common.ts + index.html）
- ✅ GitHub Actions 自动部署工作流已就绪（`.github/workflows/deploy.yml`）
- ✅ `CNAME` 文件配置为 `leewen.work/alm-report`
- ✅ **自动 fallback**：`useIRRBBService` 包装 `irrbbService`，fetch 失败时自动切到 `irrbbMockService` + 持久化到 localStorage
- ✅ **双版本**：多文件版（GitHub Pages 部署）+ 单文件版（双击即可打开，4 MB）
- ✅ Playwright 实测：30+ 页面在 HTTP server 和 `file://` 协议下都 0 错误 0 警告

### 已知遗留小问题

- 4 个 React Router v6 → v7 future-flag warning（与原项目一致，不影响运行）
- 包体 4.2 MB（多文件）/ 4.0 MB（单文件，gzip 1.27 MB）
- IRRBB V2 读写操作（新建/删除场景等）会调用真实 API，**只读浏览正常**

## 4. 下一步 TODO

按优先级：

- [ ] （**紧急**）用户确认 GitHub 仓库名后初始化 git 仓库 + 推 GitHub + 启用 GitHub Pages
- [ ] （用户）DNS 配 CNAME：把 `leewen.work` 的 `alm-report` 子路径 CNAME 到 GitHub Pages
- [ ] （建议）生产环境替换品牌名 `Demo Bank` 为真名（改 3 处，见 README §品牌名）
- [ ] （可选）删 `assets/` 下的 `.map` 文件可减少 ~1 MB；可加 postbuild 脚本
- [ ] （可选）若想首屏更快，可用 `vite-plugin-singlefile` 打成单文件 HTML

## 5. 硬约束（不能动的红线）

- **GitHub remote 必须 SSH**：`git@github.com:...`，不要 HTTPS（见 `~/.claude/CLAUDE.md`）
- **不要改源代码项目的 router**：`HashRouter` 是为了 GitHub Pages 部署而设的；如果改回 `BrowserRouter` 部署到子路径会 404
- **不要在源代码项目删 `build:static` 脚本**：原 `build` 命令因 dev server 中间件的类型错误会失败；`build:static` 是唯一可用的产物生成命令
- **不要把源代码也提交到本仓库**：本仓库只放构建产物；源代码在 `bank-alm-report/`

## 6. 文件地图

```
bank-alm-report-html/
├── index.html              ← 多文件入口（base: './'，用于 GitHub Pages 部署）
├── assets/                 ← 66 个 chunked JS / CSS / map（多文件版）
├── vite.svg                ← favicon
├── alm-report-demo.html    ← 单文件 demo（4 MB，可直接双击打开）
├── CNAME                   ← leewen.work/alm-report
├── .github/workflows/
│   └── deploy.yml          ← 自动部署到 gh-pages
├── AGENTS.md               ← 本文件
└── README.md               ← 构建 + 部署说明
```

源代码：`/Users/Zhuanz/Claude/bank-alm-report/apps/alm-report/`

## 7. 关键实现备忘

- **品牌名替换**：见 README §品牌名。3 处改完后需 `build:static` + 复制。
- **Hash 路由**：原项目用 `BrowserRouter`，已改为 `HashRouter`（路径变为 `/#/scenario-stress` 而非 `/scenario-stress`）
- **Vite base**：原 `base: '/'` 已改为 `base: './'`，使构建产物可用相对路径
- **自动 fallback（核心）**：`useIRRBBService` 用 `Proxy` 包装 `irrbbService`，fetch 抛 TypeError（CORS/网络）时自动切到 `irrbbMockService`。`apiFetch` 在 `irrbbService.ts` 和 `zeroCurveApiService.ts` 都加了 try/catch 标记网络错误。dev 模式正常工作，static 模式首次失败后自动切走。
- **单文件构建**：临时改 `vite.config.ts` 加 `viteSingleFile()` 插件 + `cssCodeSplit: false` + `assetsInlineLimit: 100000000`，build 后恢复原配置
- **后端 API**：原项目 dev server 通过 `irrbb-api-plugin` / `zero-curve-api-plugin` 提供 `/api/*` 路由；静态部署后这些 API 不可用，但通过 fallback 切到 mock 数据，只读浏览正常

## 8. 与原项目的关系

| 项 | 原 React 项目 (`bank-alm-report/apps/alm-report`) | 本仓库 (`bank-alm-report-html`) |
|---|---|---|
| 性质 | 源代码 + dev server | 构建产物 |
| 部署 | localhost:3000 | GitHub Pages |
| 路由 | BrowserRouter | HashRouter（适配子路径） |
| 品牌 | CITIC Bank HK | Demo Bank |
| 中间件 API | dev server 模式可用 | 不可用（只读 OK） |
| 大小 | 源码 + node_modules ~500 MB | dist 4.2 MB |

**这是 1:1 还原原项目 30+ 页面，不是重新设计**。

---

## 变更记录

| 日期 | 变更内容 |
|------|---------|
| 2026-07-28 | 初始创建：原 React 项目 `pnpm build:static` 产物部署。改动 5 处源代码（`HashRouter`、3 处品牌名、`vite.config.ts` `base: './'`、`package.json` `build:static` 脚本）。AGENTS.md 与 README 写明重新构建流程。 |
| 2026-07-29 | 新增 IRRBB V2 后台 + 3 测试页的离线 fallback。改动 3 处源代码：`useIRRBBService` 加 Proxy 自动切到 mock；`irrbbService.ts` + `zeroCurveApiService.ts` 的 `apiFetch` 加网络错误标记。新增单文件 `alm-report-demo.html`（4 MB，可双击）。 |
| 2026-07-29 | 给老 IRRBB Phase 3 页面（`ScenarioManagement` / `CurveVisualization` / `CalcExecution`）加 fallback。这三个页面**直接 import `irrbbService`** 不走 hook，所以 `apiFetch` 内部加了 `STATIC_FALLBACK_MAP`（URL → mock 方法映射表），TypeError 或 404 时自动走 mock。`zeroCurveApiService` 也加 404/TypeError fallback 返回空数组（UI 不崩）。`STATIC_FALLBACK_MAP` 路由覆盖 scenarios / curves / calc / nii / eve / assumptions / forecast-models 7 类 API。 |
