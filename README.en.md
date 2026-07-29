# ALM Banking Book Reporting System — Static Demo

> **Purpose**: A customer-facing demo of a bank Asset-Liability Management (ALM) reporting system, deployed as a static site for online access.  
> **Audience**: Customers, sales, prospects, anyone who wants to understand the capabilities of an ALM reporting system.  
> **How to read**: Section 1 for quick access; Section 2-3 for features and usage scenarios; Section 4 for local trials; Section 5 for technical details.  
> **中文版本**: [README.md](README.md)

---

## 📍 1. Access

| Version | URL | When to use |
|---------|-----|-------------|
| **Production** | `https://alm-report.leewen.work/` | Send this link to customers |
| **GitHub Pages** | `https://wen001-git.github.io/alm-report-demo/` | Backup URL |
| **Single-file demo** | `alm-report-demo.html` (local) | Double-click to open, no server needed |

This repo ships **two versions**:

| File | Size | When to use |
|------|------|-------------|
| `index.html` + `assets/` | 4.2 MB | GitHub Pages deployment (multi-file, code-split) |
| `alm-report-demo.html` | 4.0 MB (gzip 1.27 MB) | Single-file demo, customers double-click |

---

## 📸 Core Pages Preview

| Dashboard | Scenario Stress | IRRBB Exposure |
|---|---|---|
| ![Dashboard](docs/screenshots/01-dashboard.png) | ![Scenario Stress](docs/screenshots/02-scenario-stress.png) | ![IRRBB Exposure](docs/screenshots/03-irrbb-exposure.png) |

| EVE | Liquidity | Balance Sheet |
|---|---|---|
| ![EVE](docs/screenshots/04-eve.png) | ![Liquidity](docs/screenshots/05-liquidity.png) | ![Balance Sheet](docs/screenshots/06-balance-sheet.png) |

---

## 🎯 2. Feature List

The system is organized in three layers ("customer reports + backend config + test/validation") with **32 pages** in total.

### 📊 2.1 Report Pages (7 — for Bank Management + Risk Analysts)

| # | Route | Page | Core Function | Key Charts / Data |
|---|-------|------|---------------|------------------|
| 1 | `#/dashboard` | **Executive Dashboard** | One-screen overview of all bank risk exposures | 6 KPI cards (Total Assets / Liabilities / NII / ΔEVE / Max GAP / Duration Gap) + Repricing Gap chart + NII-EVE scatter + Liquidity Gap + Baseline-vs-Stress comparison table |
| 2 | `#/balance-sheet` | **Balance Sheet Structure** | Multi-dimensional structural breakdown | 6 tabs: Product / Currency / Branch / Maturity / Rate Type / Reference Rate, with pie + bar + table views |
| 3 | `#/interest-rate-risk` | **IRRBB Interest Rate Risk Exposure** | Repricing gap analysis | Gap bar + cumulative line + gap/total-asset ratio + 10 time-bucket detail table |
| 4 | `#/earnings` | **Earnings (NII) Analysis** | Net Interest Income sensitivity | 8-quarter NII trend + scenario bar + per-product scatter + core deposit β / prepayment rate display |
| 5 | `#/economic-value` | **Economic Value (EVE)** | Banking book market-value perspective | Asset vs Liability MV bar + EVE sensitivity + DV01 breakdown + 7-scenario detail |
| 6 | `#/liquidity` | **Liquidity Risk** | LCR + Liquidity gap | LCR scenario bar (baseline 148.5% / stress 135.2%) + liquidity gap + HQLA distribution pie |
| 7 | `#/scenario-stress` | **Scenario Stress Testing** | Multi-scenario linked analysis | 7 scenarios × 12 tenors heatmap + NII scenario compare + EVE scenario compare + combined stress result table (with LCR + rating) + dual yield curves |

### ⚙️ 2.2 Forward Rate Curves (2 — for Analysts + Implementers)

| # | Route | Page | Function |
|---|-------|------|----------|
| 8 | `#/forward-rate-curve` | **Forward Rate Curve (Standalone)** | Single-currency curve generation & analysis |
| 9 | `#/forward-rate-curve-v2` | **Forward Rate Curve V2** | Multi-currency comparison + scenario simulation |

### 🔧 2.3 IRRBB Backend Config (12 — for Implementers)

#### Legacy IRRBB Phase 3 (3 pages)

| # | Route | Page | Function |
|---|-------|------|----------|
| 10 | `#/irrbb/scenarios` | Scenario Management | Create / edit / delete rate shock scenarios |
| 11 | `#/irrbb/curves` | Curve Comparison | Multi-currency zero-curve visualization |
| 12 | `#/irrbb/calc` | Calculation Execution | Trigger full IRRBB calculation pipeline |

#### IRRBB V2 Backend (9 pages)

| # | Route | Page | Function |
|---|-------|------|----------|
| 13 | `#/irrbb-v2/scenarios` | Scenario Mgmt V2 | Basel 6 standard + CBIRC 3 scenario config |
| 14 | `#/irrbb-v2/curves` | Curve Comparison V2 | HKD HIBOR / CNY Govt / SOFR multi-curve |
| 15 | `#/irrbb-v2/calc` | Calculation Execution V2 | Multi-stage pipeline monitoring |
| 16 | `#/irrbb-v2/nii` | NII Analysis V2 | Multi-scenario NII sensitivity deep dive |
| 17 | `#/irrbb-v2/eve` | EVE Analysis V2 | Multi-scenario EVE sensitivity deep dive |
| 18 | `#/irrbb-v2/bs-change` | BS Change Scenario | Balance sheet change impact on EVE |
| 19 | `#/irrbb-v2/combined` | Combined Scenario | Multi-factor combined stress test |
| 20 | `#/irrbb-v2/assumptions` | Assumption Management | Core deposit β / prepayment / customer behavior |
| 21 | `#/irrbb-v2/models` | Forecast Model Management | Rate forecast model params + calibration |

### 📈 2.4 Zero-Curve Management (8 — for Implementers)

| # | Route | Page | Function |
|---|-------|------|----------|
| 22 | `#/zero-curve/view` | Curve View | Read-only curve details |
| 23 | `#/zero-curve/edit` | Curve Edit | Add / remove / modify zero-rate points |
| 24 | `#/zero-curve/approval` | Approval Management | Curve version approval workflow |
| 25 | `#/zero-curve/audit-log` | Audit Log | Change history tracking |
| 26 | `#/zero-curve/generate` | Curve Generation | Auto-calibrate & generate curves |
| 27 | `#/zero-curve/settings` | System Settings | Data source, currency, reference rate config |
| 28 | `#/zero-curve/schedule` | Daily Automation | Scheduled task management |
| 29 | `#/zero-curve/sync` | Murex Integration | External system data sync |

### 🧪 2.5 Test Pages (3 — for Developers)

| # | Route | Page | Function |
|---|-------|------|----------|
| 30 | `#/data-test` | Data Foundation Test | Tool table / dimension data validation |
| 31 | `#/cf-engine-test` | Cash Flow Engine Test | Cashflow recalculation white-box test |
| 32 | `#/irrbb-calc-test` | IRRBB Calculation Verification | 5-tool reference portfolio full pipeline test |

---

## 👥 3. User Scenarios

Three roles with **recommended page paths** for each.

### 👔 3.1 Role A: Bank Management (CIO, CRO, CFO)

**Goal**: See core risk metrics first thing Monday morning, decide whether intervention is needed.

**Recommended path**:

1. **`/#/dashboard` (Executive Dashboard)** — Must see
   - Check whether 6 KPIs are within limits
   - Watch ΔEVE and max GAP trends
   - Review baseline-vs-stress comparison

2. **`/#/scenario-stress` (Scenario Stress Testing)** — Must see
   - Review Basel 6 standard scenario results
   - Check combined rating (✓ Normal / ⚠ Watch)

3. **`/#/liquidity` (Liquidity Risk)** — Watch
   - LCR ≥ 100%?
   - 30-day net outflow under control?

4. **Key action**: Decide whether to adjust asset allocation / launch hedging.

**Frequency**: Weekly (Monday meetings + ad-hoc on material events).

---

### 📊 3.2 Role B: Risk Analyst / ALM Team

**Goal**: Deep-dive risk exposure, configure scenarios, validate models.

**Recommended path**:

1. **`/#/interest-rate-risk` (IRRBB Exposure)** — Must see
   - Analyze repricing gap distribution across tenors
   - Identify negative-gap buckets

2. **`/#/earnings` (NII) + `/#/economic-value` (EVE)** — Must see
   - Compare NII vs EVE perspectives
   - Review product-level NII contribution

3. **`/#/irrbb-v2/scenarios` (IRRBB V2 Scenario Mgmt)** — Configure
   - Edit rate shock templates (Baseline + 6 Basel + 3 CBIRC)
   - Define custom combined scenarios

4. **`/#/irrbb-v2/assumptions` (Assumption Mgmt)** — Configure
   - Adjust core deposit β (NMD model)
   - Set prepayment rate (CPR)

5. **`/#/zero-curve/view` + `/#/zero-curve/edit` (Zero Curve Mgmt)** — Maintain
   - Monitor curve data quality
   - Manually adjust zero points when needed

**Frequency**: Daily (continuous monitoring + config maintenance).

---

### 🛠 3.3 Role C: Implementer / System Maintainer

**Goal**: System deployment, parameter configuration, troubleshooting.

**Recommended path**:

1. **`/#/zero-curve/settings` (System Settings)** — Configure data sources, currencies, reference rates
2. **`/#/zero-curve/schedule` (Daily Automation)** — Configure scheduled tasks
3. **`/#/zero-curve/sync` (Murex Integration)** — Connect with upstream trading systems
4. **`/#/zero-curve/approval` + `/#/zero-curve/audit-log`** — Approval workflow + audit
5. **`/#/irrbb-calc-test` (IRRBB Calc Verification)** — White-box test before going live

**Frequency**: At deployment + monthly review + troubleshooting.

---

## 🚀 4. Quick Start

### 4.1 Online access (recommended)

Open **https://alm-report.leewen.work/** (after DNS propagation).

### 4.2 Local double-click (fastest)

Download `alm-report-demo.html`, **double-click** to open (4 MB single-file, no server needed).

### 4.3 Local HTTP server (for development)

```bash
cd /Users/Zhuanz/Claude/bank-alm-report-html
python3 -m http.server 8000
# Open http://localhost:8000 in browser
```

---

## 🛠 5. Tech Stack & Project Nature

### 5.1 Project nature

This repo is a **build artifact** (Vite dist/). Source code lives at:
- `/Users/Zhuanz/Claude/bank-alm-report/` (main repo, React + Vite + AntD + ECharts)

Build flow: source code → `pnpm build:static` → Vite output → copied to this repo.

### 5.2 Offline fallback mechanism

IRRBB backend + zero-curve pages originally depend on Vite dev-server middleware APIs (`/api/irrbb/*`, `/api/zero-curve/*`). **After static deployment these APIs are unavailable**, but fallback mechanisms keep read-only browsing working:

- **IRRBB V2 pages**: use `useIRRBBService` hook, automatically switch to `irrbbMockService` on fetch failure
- **Legacy IRRBB Phase 3 pages**: `STATIC_FALLBACK_MAP` in `apiFetch` (URL → mock method routing)
- **Zero Curve**: returns empty arrays on fetch failure, UI doesn't crash

**Result**: All 32 pages work for read-only browsing in static deployment (**write operations unavailable, read OK**).

### 5.3 Key source changes for static deployment

3 source-code modifications:

| File | Change | Reason |
|------|--------|--------|
| `apps/alm-report/src/main.tsx` | `BrowserRouter` → `HashRouter` | GitHub Pages subpath doesn't support SPA fallback |
| `apps/alm-report/vite.config.ts` | `base: './'` + temp enable `viteSingleFile()` for single-file build | Relative path adaptation |
| `apps/alm-report/src/locales/{zh-CN,en}/common.ts` + `index.html` | Brand placeholder → `Demo Bank` (default) | No specific bank hard-coded |

### 5.4 Rebuild

```bash
cd /Users/Zhuanz/Claude/bank-alm-report
pnpm install
pnpm build:packages

# Build multi-file (for GitHub Pages)
pnpm --filter alm-report build:static
rm -rf /Users/Zhuanz/Claude/bank-alm-report-html/assets
rm -f  /Users/Zhuanz/Claude/bank-alm-report-html/index.html
rm -f  /Users/Zhuanz/Claude/bank-alm-report-html/vite.svg
cp -R /Users/Zhuanz/Claude/bank-alm-report/apps/alm-report/dist/. \
      /Users/Zhuanz/Claude/bank-alm-report-html/

# Build single-file (for double-click demo)
# Temporarily edit vite.config.ts to add viteSingleFile() + assetsInlineLimit + cssCodeSplit
pnpm --filter alm-report build:static
cp /Users/Zhuanz/Claude/bank-alm-report/apps/alm-report/dist/index.html \
   /Users/Zhuanz/Claude/bank-alm-report-html/alm-report-demo.html
# Restore vite.config.ts to original

# Push to GitHub
cd /Users/Zhuanz/Claude/bank-alm-report-html
git add -A
git commit -m "update build"
git push origin main
# GitHub Actions auto-deploys to Pages
```

⚠️ Must use `build:static` (skip tsc), not `build`. The latter fails due to dev-server middleware plugin type errors.

---

## 🏷 6. Brand Name Replacement

Default is `Demo Bank`. To change in production, edit 3 source files + rebuild:

1. `apps/alm-report/src/locales/zh-CN/common.ts` — `bankName: 'Demo Bank'`
2. `apps/alm-report/src/locales/en/common.ts` — `bankName: 'Demo Bank'`
3. `apps/alm-report/index.html` — `<title>ALM 经营分析报表 - Demo Bank</title>`

---

## 🌐 7. Custom Domain Configuration

This project uses GitHub Pages + Alibaba Cloud DNS to serve `alm-report.leewen.work`.

### 7.1 GitHub Pages settings

Repo → Settings → Pages:
- **Source**: GitHub Actions (auto-deploy)
- **Custom domain**: `alm-report.leewen.work`
- **Enforce HTTPS**: enabled (auto-issued Let's Encrypt cert)

### 7.2 Alibaba Cloud DNS

Domain `leewen.work` → DNS settings → Add record:

| Host | Type | Value |
|------|------|-------|
| `alm-report` | `CNAME` | `wen001-git.github.io.` |

The trailing dot `.` is required (Alibaba Cloud adds it automatically).

### 7.3 DNS propagation

DNS global propagation takes **5-30 minutes**. Verify:

```bash
nslookup alm-report.leewen.work
# Expected output:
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

## ⚠️ 8. Disclaimer

- This is a **product demo**; all numbers are sample data
- Not investment advice or regulatory compliance reporting
- Full model & regulatory framework details are in-app under BCBS d368 / EBA GL/2018/06 / HKMA CR-1/12-C-1 / CBIRC

## 📞 9. Contact

- Provider: Leewen
- Email: [hello@leewen.work](mailto:hello@leewen.work)

---

## Changelog

| Date | Change |
|------|--------|
| 2026-07-28 | Initial: `pnpm build:static` artifact from the React project. Brand placeholder `{{BANK_NAME}}` → default `Demo Bank`. HashRouter + `base:'./'` for subpath deployment. |
| 2026-07-28 | Added single-file version `alm-report-demo.html` (4 MB, double-click open). `vite-plugin-singlefile` temp-enabled for build, then restored. |
| 2026-07-29 | README rewritten: full feature list (32 pages in 5 categories) + 3 user roles (Management / Analyst / Implementer) with recommended page paths + offline fallback explanation + custom-domain configuration guide. All bank-name references removed. |
| 2026-07-29 | Sidebar menu "IRRBB 利率风险（旧）" renamed to "IRRBB(旧)" to avoid text truncation. All menu items got HTML `title` attribute for hover-tooltip. |
| 2026-07-29 | Pushed to GitHub `git@github.com:wen001-git/alm-report-demo.git`, configured Custom domain `alm-report.leewen.work`, Alibaba Cloud DNS CNAME `alm-report → wen001-git.github.io`. |
| 2026-07-29 | Added English README (`README.en.md`) + 6 core page screenshots in `docs/screenshots/`. |