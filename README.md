# ALM 经营分析报表 — 银行资产负债管理系统

> **目的**：银行资产负债管理（ALM, Asset-Liability Management）报告系统的客户演示版本，部署为静态页面供客户在线访问。  
> **目标读者**：客户、销售、潜在用户、任何想了解 ALM 报告系统能力的人。  
> **如何阅读**：第 1 节快速了解双版本部署；第 2-3 节查功能与使用场景；第 4 节本地试用；第 5 节看技术细节。  
> **English version**: [README.en.md](README.en.md)

---

## 📸 核心页面预览

| Dashboard | 情景压力测试 | IRRBB 利率风险 |
|---|---|---|
| ![Dashboard](docs/screenshots/01-dashboard.png) | ![Scenario Stress](docs/screenshots/02-scenario-stress.png) | ![IRRBB Exposure](docs/screenshots/03-irrbb-exposure.png) |

| EVE 经济价值 | 流动性风险 | 资产负债结构 |
|---|---|---|
| ![EVE](docs/screenshots/04-eve.png) | ![Liquidity](docs/screenshots/05-liquidity.png) | ![Balance Sheet](docs/screenshots/06-balance-sheet.png) |

---

## 📍 1. 访问入口

| 版本 | URL | 何时用 |
|------|-----|--------|
| **正式部署** | `https://alm-report.leewen.work/` | 给客户发这个链接 |
| **GitHub Pages** | `https://wen001-git.github.io/alm-report-demo/` | 备选 URL |
| **单文件 demo** | `alm-report-demo.html`（本地） | 双击即可打开，无需 server |

本仓库**同时包含**两个版本：

| 文件 | 大小 | 何时用 |
|------|------|--------|
| `index.html` + `assets/` | 4.2 MB | GitHub Pages 部署版本（多文件分片） |
| `alm-report-demo.html` | 4.0 MB（gzip 1.27 MB） | 单文件 demo，发给客户双击体验 |

---

## 🎯 2. 功能清单

系统按"客户报告 + 后台配置 + 测试验证"三层组织，共 **32 个页面**。

### 📊 2.1 报告型页面（7 个，给银行管理层 + 风险分析师看）

| # | 路由 | 页面 | 核心功能 | 关键图表 / 数据 |
|---|------|------|---------|---------------|
| 1 | `#/dashboard` | **经营总览 Dashboard** | 一屏看全银行风险敞口 | 6 KPI 卡（总资产/总负债/NII/ΔEVE/最大 GAP/Duration Gap）+ 重定价缺口图 + NII-EVE 散点图 + 流动性缺口图 + 基准 vs 压力对比表 |
| 2 | `#/balance-sheet` | **资产负债结构** | 多维度结构拆解 | 产品 / 币种 / 机构 / 期限 / 利率类型 / 基准利率 6 个 Tab 切换，饼图 + 柱状图 + 表格 |
| 3 | `#/interest-rate-risk` | **IRRBB 利率风险敞口** | 重定价缺口分析 | 缺口柱图 + 累计缺口折线 + 缺口/总资产比率 + 10 个时间桶明细表 |
| 4 | `#/earnings` | **收益分析 NII** | 净利息收入敏感性 | 8 季度 NII 趋势 + 情景对比柱图 + 按产品散点表 + 核心存款 β/提前还款率展示 |
| 5 | `#/economic-value` | **经济价值 EVE** | 银行账簿市值视角 | 资产 vs 负债市值柱图 + EVE 敏感性图 + DV01 拆解 + 7 个情景明细 |
| 6 | `#/liquidity` | **流动性风险** | LCR + 流动性缺口 | LCR 情景柱图（基线 148.5% / 压力 135.2%）+ 流动性缺口 + HQLA 分布饼图 |
| 7 | `#/scenario-stress` | **情景压力测试** | 多情景联动分析 | 7 情景 × 12 期限热力图 + NII 情景对比 + EVE 情景对比 + 综合压力结果表（含 LCR + 评级）+ 双收益率曲线 |

### ⚙️ 2.2 远期利率曲线（2 个，分析师 + 实施方看）

| # | 路由 | 页面 | 功能 |
|---|------|------|------|
| 8 | `#/forward-rate-curve` | **远期利率曲线（独立）** | 单一币种曲线生成与分析 |
| 9 | `#/forward-rate-curve-v2` | **远期利率曲线 V2** | 多币种对比 + 情景模拟 |

### 🔧 2.3 IRRBB 后台配置（12 个，实施方用）

#### 老 IRRBB Phase 3（legacy，3 页）

| # | 路由 | 页面 | 功能 |
|---|------|------|------|
| 10 | `#/irrbb/scenarios` | 场景管理 | 新建 / 编辑 / 删除利率冲击情景 |
| 11 | `#/irrbb/curves` | 曲线对比 | 多币种零息曲线可视化 |
| 12 | `#/irrbb/calc` | 计算执行 | 触发 IRRBB 完整计算管道 |

#### IRRBB V2 后台（9 页）

| # | 路由 | 页面 | 功能 |
|---|------|------|------|
| 13 | `#/irrbb-v2/scenarios` | 情景管理 V2 | Basel 6 标准 + CBIRC 3 情景配置 |
| 14 | `#/irrbb-v2/curves` | 曲线对比 V2 | HKD HIBOR / CNY 国债 / SOFR 多曲线对比 |
| 15 | `#/irrbb-v2/calc` | 计算执行 V2 | 多阶段计算流水线监控 |
| 16 | `#/irrbb-v2/nii` | NII 分析 V2 | 多情景 NII 敏感性深度分析 |
| 17 | `#/irrbb-v2/eve` | EVE 分析 V2 | 多情景 EVE 敏感性深度分析 |
| 18 | `#/irrbb-v2/bs-change` | BS 变动情景 | 资产负债结构变动对 EVE 影响 |
| 19 | `#/irrbb-v2/combined` | 组合情景 | 多因子组合压力测试 |
| 20 | `#/irrbb-v2/assumptions` | 假设管理 | 核心存款 β / 提前还款率 / 客户行为 |
| 21 | `#/irrbb-v2/models` | 预测模型管理 | 利率预测模型参数 + 校准 |

### 📈 2.4 零息利率曲线管理（8 个，实施方用）

| # | 路由 | 页面 | 功能 |
|---|------|------|------|
| 22 | `#/zero-curve/view` | 曲线查看 | 只读浏览曲线详情 |
| 23 | `#/zero-curve/edit` | 曲线编辑 | 增删改零息点 |
| 24 | `#/zero-curve/approval` | 审批管理 | 曲线版本审批流 |
| 25 | `#/zero-curve/audit-log` | 审计日志 | 改动历史追踪 |
| 26 | `#/zero-curve/generate` | 曲线生成 | 自动校准生成曲线 |
| 27 | `#/zero-curve/settings` | 系统配置 | 数据源、币种、参考利率配置 |
| 28 | `#/zero-curve/schedule` | 每日自动化 | 定时任务调度 |
| 29 | `#/zero-curve/sync` | Murex 集成 | 与外部系统数据同步 |

### 🧪 2.5 测试页（3 个，开发用）

| # | 路由 | 页面 | 功能 |
|---|------|------|------|
| 30 | `#/data-test` | 数据基础测试 | 工具表 / 维度数据校验 |
| 31 | `#/cf-engine-test` | 现金流引擎测试 | 现金流重算白盒测试 |
| 32 | `#/irrbb-calc-test` | IRRBB 计算验证 | 5 工具参考组合完整计算管道验证 |

---

## 👥 3. 用户场景

按**角色 × 场景**说明。每个角色打开系统时，**应该先看哪几页**。

### 👔 3.1 角色 A：银行管理层 / 高管（CIO, CRO, CFO）

**目标**：周一早上第一眼看到核心风险指标，决定是否需要干预。

**推荐使用路径**：

1. **`/#/dashboard`（经营总览）** — 必看
   - 看 6 个 KPI 是否在限额内
   - 关注 ΔEVE 和最大 GAP 趋势
   - 看情景对比表，了解压力下的脆弱性

2. **`/#/scenario-stress`（情景压力测试）** — 必看
   - 关注 Basel 6 标准情景结果
   - 看综合评级（✓ 正常 / ⚠ 关注）

3. **`/#/liquidity`（流动性风险）** — 关注
   - 看 LCR 是否 ≥ 100%
   - 看 30 日净流出是否可控

4. **关键操作**：决策"是否需要调整资产配置 / 启动对冲"。

**使用频率**：每周 1-2 次（周一例会 + 重大事件时）。

---

### 📊 3.2 角色 B：风险分析师 / ALM 团队

**目标**：深度分析风险敞口、配置情景、验证模型。

**推荐使用路径**：

1. **`/#/interest-rate-risk`（IRRBB 敞口）** — 必看
   - 分析重定价缺口的期限分布
   - 看哪些时间桶有负 GAP

2. **`/#/earnings`（收益分析 NII）** + **`/#/economic-value`（EVE）** — 必看
   - 对比 NII vs EVE 视角的差异
   - 查看产品级 NII 贡献

3. **`/#/irrbb-v2/scenarios`（IRRBB V2 情景管理）** — 配置
   - 编辑利率冲击模板（基线 + 6 Basel + 3 CBIRC）
   - 自定义组合情景

4. **`/#/irrbb-v2/assumptions`（假设管理）** — 配置
   - 调整核心存款 β（NMD 模型）
   - 设置提前还款率（CPR）

5. **`/#/zero-curve/view` + `/#/zero-curve/edit`（零息曲线管理）** — 维护
   - 监控曲线数据质量
   - 必要时手动调整零息点

**使用频率**：每天（持续监控 + 配置维护）。

---

### 🛠 3.3 角色 C：实施方 / 系统维护

**目标**：系统部署、参数配置、问题诊断。

**推荐使用路径**：

1. **`/#/zero-curve/settings`（系统配置）** — 配置数据源、币种、参考利率
2. **`/#/zero-curve/schedule`（每日自动化）** — 配置定时任务
3. **`/#/zero-curve/sync`（Murex 集成）** — 与上游交易系统对接
4. **`/#/zero-curve/approval` + `/#/zero-curve/audit-log`** — 审批流配置 + 审计
5. **`/#/irrbb-calc-test`（IRRBB 计算验证）** — 上线前白盒验证

**使用频率**：部署时 + 月度审查 + 问题诊断。

---

## 🚀 4. 快速开始

### 4.1 在线访问（推荐）

直接打开 **https://alm-report.leewen.work/**（DNS 生效后）。

### 4.2 本地双击（最快）

下载 `alm-report-demo.html`，**双击** 即可打开（4 MB 单文件，无需 server）。

### 4.3 本地 HTTP server（用于开发）

```bash
cd /Users/Zhuanz/Claude/bank-alm-report-html
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

---

## 🛠 5. 技术栈与项目性质

### 5.1 项目性质

本仓库是**构建产物**（Vite dist/），源代码在：
- `/Users/Zhuanz/Claude/bank-alm-report/`（主仓库，React + Vite + AntD + ECharts）

构建流程：源代码 → `pnpm build:static` → Vite 输出 → 复制到本仓库。

### 5.2 离线 fallback 机制

IRRBB 后台 + 零息曲线页原本依赖 Vite dev server 中间件 API（`/api/irrbb/*`, `/api/zero-curve/*`）。**静态部署后这些 API 不可用**，但通过 fallback 机制保证只读浏览正常：

- **IRRBB V2 页面**：用 `useIRRBBService` hook，自动检测 fetch 失败后切到 `irrbbMockService`
- **老 IRRBB Phase 3 页面**：在 `apiFetch` 内加了 `STATIC_FALLBACK_MAP`（URL → mock 方法映射表）
- **零息曲线**：fetch 失败时返回空数组，UI 不崩溃

**结果**：所有 32 个页面在静态部署下都可正常浏览（**读写操作不可用**，只读 OK）。

### 5.3 静态部署的关键改动

源代码项目的 3 处修改（适配静态部署）：

| 文件 | 改动 | 原因 |
|------|------|------|
| `apps/alm-report/src/main.tsx` | `BrowserRouter` → `HashRouter` | GitHub Pages 子路径不支持 SPA fallback |
| `apps/alm-report/vite.config.ts` | `base: './'` + 临时启用 `viteSingleFile()` 构建单文件 | 相对路径适配 |
| `apps/alm-report/src/locales/{zh-CN,en}/common.ts` + `index.html` | 品牌名改为 `Demo Bank`（占位符） | 不固化具体银行名 |

### 5.4 重新构建

```bash
cd /Users/Zhuanz/Claude/bank-alm-report
pnpm install
pnpm build:packages

# 构建多文件版（GitHub Pages 部署用）
pnpm --filter alm-report build:static
rm -rf /Users/Zhuanz/Claude/bank-alm-report-html/assets
rm -f  /Users/Zhuanz/Claude/bank-alm-report-html/index.html
rm -f  /Users/Zhuanz/Claude/bank-alm-report-html/vite.svg
cp -R /Users/Zhuanz/Claude/bank-alm-report/apps/alm-report/dist/. \
      /Users/Zhuanz/Claude/bank-alm-report-html/

# 构建单文件版（demo 双击用）
# 临时改 vite.config.ts 加入 viteSingleFile() + assetsInlineLimit + cssCodeSplit
pnpm --filter alm-report build:static
cp /Users/Zhuanz/Claude/bank-alm-report/apps/alm-report/dist/index.html \
   /Users/Zhuanz/Claude/bank-alm-report-html/alm-report-demo.html
# 恢复 vite.config.ts 原配置

# 推送 GitHub
cd /Users/Zhuanz/Claude/bank-alm-report-html
git add -A
git commit -m "update build"
git push origin main
# GitHub Actions 自动部署到 Pages
```

⚠️ 必须是 `build:static`（跳过 tsc），不是 `build`。后者因 dev server 中间件插件的类型错误而失败。

---

## 🏷 6. 品牌名替换

默认 `Demo Bank`。**生产环境更换**改 3 处源代码 + 重新构建：

1. `apps/alm-report/src/locales/zh-CN/common.ts` — `bankName: 'Demo Bank'`
2. `apps/alm-report/src/locales/en/common.ts` — `bankName: 'Demo Bank'`
3. `apps/alm-report/index.html` — `<title>ALM 经营分析报表 - Demo Bank</title>`

---

## 🌐 7. 自定义域名配置

本项目通过 GitHub Pages + 阿里云 DNS 配置 `alm-report.leewen.work`。

### 7.1 GitHub Pages 设置

仓库 → Settings → Pages：
- **Source**: GitHub Actions（自动部署）
- **Custom domain**: `alm-report.leewen.work`
- **Enforce HTTPS**: 启用（自动签发 Let's Encrypt 证书）

### 7.2 阿里云 DNS 配置

域名 `leewen.work` → DNS 设置 → 添加记录：

| 主机记录 | 记录类型 | 记录值 |
|---------|---------|--------|
| `alm-report` | `CNAME` | `wen001-git.github.io.` |

末尾的点 `.` 必须有（阿里云会自动加）。

### 7.3 DNS 传播时间

DNS 全球传播需要 **5-30 分钟**。验证：

```bash
nslookup alm-report.leewen.work
# 预期输出：
# Server:    8.8.8.8
# Address:   8.8.8.8#53
# 
# Non-authoritative answer:
# alm-report.leewen.work    canonical name = wen001-git.github.io.
# Name:   wen001-git.github.io
# Address: 185.199.108.153
# ...
```

---

## ⚠️ 8. 免责声明

- 本页为**产品演示**，所有数字均为示例数据
- 不构成任何投资建议或监管合规报告
- 完整模型与监管口径见应用内 BCBS d368 / EBA GL/2018/06 / HKMA CR-1/12-C-1 / CBIRC 相关内容

## 📞 9. 联系方式

- 技术提供方：Leewen
- Email: [hello@leewen.work](mailto:hello@leewen.work)

---

## 变更记录

| 日期 | 变更内容 |
|------|---------|
| 2026-07-28 | 初始创建：原 React 项目 `pnpm build:static` 产物。品牌名占位符 `{{BANK_NAME}}` → 默认 `Demo Bank`。HashRouter + base:'./' 适配子路径。 |
| 2026-07-28 | 新增单文件版本 `alm-report-demo.html`（4 MB，可双击打开）。`vite-plugin-singlefile` 临时启用构建，复制后恢复多文件配置。 |
| 2026-07-29 | README 重写：加入完整功能清单（32 个页面按 5 类分组）+ 3 个用户角色使用场景（管理层 / 分析师 / 实施方）+ 静态部署 fallback 机制说明 + 自定义域名配置指南。去掉所有银行名称提及。 |
| 2026-07-29 | 侧边栏菜单"IRRBB 利率风险（旧）"改名为"IRRBB(旧)"，避免文字截断。所有菜单项加 HTML `title` 属性，hover 显示完整文字。 |
| 2026-07-29 | 推送到 GitHub `git@github.com:wen001-git/alm-report-demo.git`，配置 Custom domain `alm-report.leewen.work`，阿里云 DNS CNAME `alm-report → wen001-git.github.io`。 |