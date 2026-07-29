import{r as y,V as Ee,h as Ne,u as oe,j as e,T as _,S as z,e as he,y as N,ab as U,bn as Se,c as ne,ar as Te,Q as M,ai as se,F as ue,a1 as ye,as as _e,aa as Fe,aY as ke,aN as Be,E as Pe,a as Le,aw as b,al as fe,R as A,C as g,B as ce,a$ as Oe,aK as Ye,a2 as be,g as te,am as Ue,bs as Ge,bt as He,at as Y,f as T,an as ze,bu as ge,bv as ve,bi as We,bw as Ve,a0 as qe,aJ as Ze,a_ as Ke,aD as Qe,P as Je,aC as Xe,ad as et,ae as tt,ah as rt,af as nt,ag as st}from"./index-D__YDxIC.js";import{z as ot}from"./zeroCurve-CCuGdiZM.js";import"./index-C09I51zt.js";import"./index-CNjcGbE5.js";import{u as xe,d as at,a as Ce,b as Ae,c as lt,g as it,e as dt,f as ct,I as ut}from"./mockIndexRateFixing-WdjbiYlo.js";import{S as ht}from"./index-DRlqvzn3.js";import{u as xt}from"./curveScheduleStore-BoOH_L1x.js";import{C as pt,I as mt}from"./forwardRate-LQLWmeI5.js";import{D as yt}from"./DataSourceToggle-avUFFtEY.js";import"./xlsx-CKN5doRT.js";import"./index-BI9Gyob3.js";import"./TableOutlined-DUQsKJJU.js";import"./CloudServerOutlined-CodfW4RM.js";var ft={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M632 888H392c-4.4 0-8 3.6-8 8v32c0 17.7 14.3 32 32 32h192c17.7 0 32-14.3 32-32v-32c0-4.4-3.6-8-8-8zM512 64c-181.1 0-328 146.9-328 328 0 121.4 66 227.4 164 284.1V792c0 17.7 14.3 32 32 32h264c17.7 0 32-14.3 32-32V676.1c98-56.7 164-162.7 164-284.1 0-181.1-146.9-328-328-328zm127.9 549.8L604 634.6V752H420V634.6l-35.9-20.8C305.4 568.3 256 484.5 256 392c0-141.4 114.6-256 256-256s256 114.6 256 256c0 92.5-49.4 176.3-128.1 221.8z"}}]},name:"bulb",theme:"outlined"},jt=function(t,f){return y.createElement(Ee,Ne({},t,{ref:f,icon:ft}))},gt=y.forwardRef(jt);const{Text:W}=he,{Panel:Re}=Te;function Ie({title:o,formula:t,description:f}){return e.jsxs("div",{className:"bg-gray-50 p-4 rounded-lg mb-4 border-l-4 border-blue-500",children:[e.jsx(W,{strong:!0,className:"text-blue-600",children:o}),e.jsx("pre",{className:"bg-white p-3 rounded mt-2 overflow-x-auto text-sm font-mono",children:t}),e.jsx(W,{type:"secondary",className:"text-xs",children:f})]})}function F({title:o,tooltip:t}){return e.jsxs(z,{size:4,children:[e.jsx("span",{children:o}),e.jsx(N,{title:e.jsx("pre",{style:{margin:0,fontSize:12,fontFamily:"Monaco, Consolas, monospace",whiteSpace:"pre-wrap"},children:t}),overlayStyle:{maxWidth:450},overlayInnerStyle:{maxHeight:400,overflowY:"auto"},placement:"top",children:e.jsx(U,{style:{color:"#1890ff",cursor:"help"}})})]})}function vt(){const{language:o}=oe(),t=o==="zh",{bootstrapSteps:f,interpolationPoints:n,selectedTenors:p,dayCountConvention:u}=xe(),{showFormulas:i,setShowFormulas:m,setSelectedStep:v}=at(),h=y.useMemo(()=>({step:t?`计算顺序

剥离法按期限从短到长依次计算：
1. 先计算短期限的零息利率
2. 用已知的短期零息利率推导长期零息利率
3. 每一步只有一个未知量`:`Calculation Order

Bootstrapping proceeds from shortest to longest tenor:
1. Calculate short-term zero rates first
2. Use known short-term rates to derive longer-term rates
3. Each step has only one unknown`,tenor:t?`期限标识

数据来源：市场利率数据表
格式说明：
  • 1D = 1天 (隔夜)
  • 1W = 1周 (7天)
  • 1M = 1个月 (30天)
  • 3M = 3个月 (90天)
  • 1Y = 1年 (365天)
  • 2Y = 2年 (730天)`:`Tenor Identifier

Data Source: Market rate data table
Format:
  • 1D = 1 day (overnight)
  • 1W = 1 week (7 days)
  • 1M = 1 month (30 days)
  • 3M = 3 months (90 days)
  • 1Y = 1 year (365 days)
  • 2Y = 2 years (730 days)`,type:t?`利率类型

数据来源：市场利率数据表 (rate_type 字段)

类型说明：
• DEPOSIT (绿色): 货币市场利率
  - 直接作为零息利率使用
  - 例如：SHIBOR、LIBOR

• BOND (蓝色): 债券收益率
  - <1年：视为零息债券
  - ≥1年：使用剥离法

• SWAP (橙色): 利率互换
  - 使用剥离法
  - 按付息频率累加`:`Rate Type

Data Source: Market rate table (rate_type field)

Types:
• DEPOSIT (green): Money market rates
  - Used directly as zero rates
  - e.g., SHIBOR, LIBOR

• BOND (blue): Bond yields
  - <1Y: Treated as zero-coupon
  - ≥1Y: Bootstrapped

• SWAP (orange): Interest rate swaps
  - Bootstrapped
  - Accumulated by payment frequency`,days:t?`实际天数

数据来源：根据期限计算
计算方式：tenor_days = 期限对应的实际天数

用于年化计算：
  t = tenor_days / ${u==="ACT/360"?"360":"365"}

当前计息基准：${u}`:`Actual Days

Data Source: Calculated from tenor
Calculation: tenor_days = actual days for the tenor

Used for annualization:
  t = tenor_days / ${u==="ACT/360"?"360":"365"}

Current day count basis: ${u}`,quotedRate:t?`市场报价

数据来源：市场利率数据表 (quoted_rate 字段)

说明：
• 这是市场上观察到的原始报价
• 单位：百分比 (%)
• 不同类型的报价含义不同：
  - DEPOSIT: 货币市场利率
  - BOND: 债券到期收益率 (YTM)
  - SWAP: 互换固定端利率`:`Market Quote

Data Source: Market rate table (quoted_rate field)

Notes:
• This is the raw market-observed rate
• Unit: percentage (%)
• Different types have different meanings:
  - DEPOSIT: Money market rate
  - BOND: Yield to maturity (YTM)
  - SWAP: Swap fixed leg rate`,zeroRate:t?`零息利率

计算逻辑：
根据利率类型采用不同公式：

1. DEPOSIT / 短期BOND (<1年):
   零息利率 = 市场报价
   (直接使用，无需转换)

2. BOND (≥1年):
   使用剥离法推导：
   100 = C×DF₁ + C×DF₂ + ... + (100+C)×DFₙ
   解出 DFₙ，再反推 zₙ

3. SWAP:
   类似BOND，按付息频率处理

点击每行的 ⓘ 查看具体计算过程`:`Zero Rate

Calculation Logic:
Different formulas based on rate type:

1. DEPOSIT / Short BOND (<1Y):
   Zero Rate = Market Quote
   (Used directly, no conversion)

2. BOND (≥1Y):
   Derived via bootstrapping:
   100 = C×DF₁ + C×DF₂ + ... + (100+C)×DFₙ
   Solve for DFₙ, then derive zₙ

3. SWAP:
   Similar to BOND, by payment frequency

Click ⓘ on each row for calculation details`,discountFactor:t?`贴现因子

计算公式：
DF = 1 / (1 + z)^t

其中：
  DF = 贴现因子
  z = 零息利率 (小数形式)
  t = 年化期限 = 天数 / ${u==="ACT/360"?"360":"365"}

用途：
• 将未来现金流折算为现值
• 用于债券定价和衍生品估值

点击每行的 ⓘ 查看具体计算过程`:`Discount Factor

Formula:
DF = 1 / (1 + z)^t

Where:
  DF = Discount Factor
  z = Zero rate (decimal)
  t = Year fraction = Days / ${u==="ACT/360"?"360":"365"}

Usage:
• Discount future cash flows to present value
• Used in bond pricing and derivatives valuation

Click ⓘ on each row for calculation details`,source:t?`数据来源

说明：
• 空白：自动选择的唯一可用利率
• 手动选择：用户从多个重复期限中选择

当同一期限存在多个利率指数时，
系统会提示用户手动选择使用哪个`:`Data Source

Notes:
• Blank: Auto-selected single available rate
• Selected: User chose from duplicate tenors

When multiple rate indices exist for the same tenor,
the system prompts user to select which one to use`}),[t,u]),s=y.useMemo(()=>[{title:e.jsx(F,{title:t?"步骤":"Step",tooltip:h.step}),dataIndex:"step",key:"step",width:80,align:"center",render:a=>e.jsx(_,{color:"blue",children:a})},{title:e.jsx(F,{title:t?"期限":"Tenor",tooltip:h.tenor}),dataIndex:"tenor",key:"tenor",width:100},{title:e.jsx(F,{title:t?"类型":"Type",tooltip:h.type}),dataIndex:"rate_type",key:"rate_type",width:100,render:a=>e.jsx(_,{color:a==="DEPOSIT"?"green":a==="BOND"?"blue":"orange",children:a})},{title:e.jsx(F,{title:t?"天数":"Days",tooltip:h.days}),dataIndex:"tenor_days",key:"tenor_days",width:100,align:"right"},{title:e.jsx(F,{title:t?"市场报价 (%)":"Quoted Rate (%)",tooltip:h.quotedRate}),dataIndex:"quoted_rate",key:"quoted_rate",width:140,align:"right",render:a=>a.toFixed(4)},{title:e.jsx(F,{title:t?"零息利率 (%)":"Zero Rate (%)",tooltip:h.zeroRate}),dataIndex:"zero_rate",key:"zero_rate",width:150,align:"right",render:(a,C)=>e.jsxs(z,{size:4,children:[e.jsx(W,{strong:!0,style:{color:"#52c41a"},children:a.toFixed(4)}),e.jsx(N,{title:e.jsx("pre",{style:{margin:0,fontSize:12,fontFamily:"Monaco, Consolas, monospace",whiteSpace:"pre-wrap"},children:C.zero_rate_formula}),overlayStyle:{maxWidth:450},overlayInnerStyle:{maxHeight:400,overflowY:"auto"},placement:"left",children:e.jsx(U,{style:{color:"#1890ff",cursor:"help"}})})]})},{title:e.jsx(F,{title:t?"贴现因子":"Discount Factor",tooltip:h.discountFactor}),dataIndex:"discount_factor",key:"discount_factor",width:150,align:"right",render:(a,C)=>e.jsxs(z,{size:4,children:[e.jsx("span",{children:a.toFixed(6)}),e.jsx(N,{title:e.jsx("pre",{style:{margin:0,fontSize:12,fontFamily:"Monaco, Consolas, monospace",whiteSpace:"pre-wrap"},children:C.formula_description}),overlayStyle:{maxWidth:450},overlayInnerStyle:{maxHeight:400,overflowY:"auto"},placement:"left",children:e.jsx(U,{style:{color:"#1890ff",cursor:"help"}})})]})},{title:e.jsx(F,{title:t?"来源":"Source",tooltip:h.source}),key:"source",width:120,align:"center",render:(a,C)=>p.includes(C.tenor_days)?e.jsx(N,{title:t?"此利率是从多个重复期限中手动选择的":"This rate was manually selected from duplicate tenors",children:e.jsx(_,{color:"purple",icon:e.jsx(Se,{}),children:t?"手动选择":"Selected"})}):null}],[t,p,h]),c=y.useMemo(()=>({offsetDays:t?`偏移天数

从基准日期（As-of Date）开始的天数偏移量
用于确定每个插值点的目标日期

计算：目标日期 = 基准日期 + 偏移天数`:`Offset Days

Days offset from the base date (As-of Date)
Used to determine target date for each interpolation point

Calculation: Target Date = As-of Date + Offset Days`,targetDate:t?`目标日期

插值点对应的实际日期
= As-of Date + 偏移天数`:`Target Date

Actual date for the interpolation point
= As-of Date + Offset Days`,zeroRate:t?`零息利率

对数线性插值计算结果

公式：
1. y₁ = z₁ × t₁, y₂ = z₂ × t₂
2. yₜ = y₁ + (y₂-y₁)/(t₂-t₁) × (t-t₁)
3. zₜ = yₜ / t

其中 t₁, t₂ 为相邻市场点的年化期限`:`Zero Rate

Result from log-linear interpolation

Formula:
1. y₁ = z₁ × t₁, y₂ = z₂ × t₂
2. yₜ = y₁ + (y₂-y₁)/(t₂-t₁) × (t-t₁)
3. zₜ = yₜ / t

Where t₁, t₂ are year fractions of adjacent market points`,yValue:t?`y = z × t

对数线性插值的中间变量
= 零息利率 × 年化期限

这个值在相邻市场点之间线性插值
保证了贴现因子的连续性`:`y = z × t

Intermediate variable for log-linear interpolation
= Zero Rate × Year Fraction

This value is linearly interpolated between market points
Ensures continuity of discount factors`,dataType:t?`数据类型

• 市场点 (绿色)：来自实际市场数据
• 插值点 (灰色)：通过插值计算得出`:`Data Type

• Market (green): From actual market data
• Interpolated (gray): Calculated via interpolation`}),[t]),d=y.useMemo(()=>[{title:e.jsx(F,{title:t?"偏移天数":"Offset Days",tooltip:c.offsetDays}),dataIndex:"offset_days",key:"offset_days",width:120,align:"right"},{title:e.jsx(F,{title:t?"目标日期":"Target Date",tooltip:c.targetDate}),dataIndex:"target_date",key:"target_date",width:140},{title:e.jsx(F,{title:t?"零息利率 (%)":"Zero Rate (%)",tooltip:c.zeroRate}),dataIndex:"zero_rate",key:"zero_rate",width:140,align:"right",render:a=>a.toFixed(4)},{title:e.jsx(F,{title:"y = z × t",tooltip:c.yValue}),dataIndex:"y_value",key:"y_value",width:140,align:"right",render:a=>a.toFixed(6)},{title:e.jsx(F,{title:t?"数据类型":"Data Type",tooltip:c.dataType}),dataIndex:"is_market_point",key:"is_market_point",width:120,render:a=>e.jsx(_,{color:a?"green":"default",children:a?t?"市场点":"Market":t?"插值点":"Interpolated"})}],[t,c]),$=[{key:"bootstrap",title:t?"剥离法":"Bootstrapping",icon:e.jsx(_e,{})},{key:"interpolation",title:t?"对数线性插值":"Log-Linear Interpolation",icon:e.jsx(Fe,{})}];return e.jsxs(ne,{title:e.jsxs(z,{children:[e.jsx(_e,{}),e.jsx("span",{children:t?"计算步骤":"Calculation Steps"})]}),extra:e.jsxs(z,{children:[e.jsxs(W,{type:"secondary",children:[t?"显示公式":"Show Formulas",":"]}),e.jsx(_,{color:i?"blue":"default",className:"cursor-pointer",onClick:()=>m(!i),children:i?"ON":"OFF"})]}),size:"small",children:[e.jsx(ht,{current:n.length>0?2:f.length>0?1:0,size:"small",className:"mb-6",items:$.map(a=>({title:a.title,icon:a.icon}))}),e.jsxs(Te,{defaultActiveKey:["bootstrap"],accordion:!0,onChange:a=>{const C=Array.isArray(a)?a[0]:a;C&&["bootstrap","interpolation"].includes(C)&&v(C)},children:[e.jsxs(Re,{header:e.jsxs(z,{children:[e.jsx(_,{color:"blue",children:"Step 1"}),e.jsx(W,{strong:!0,children:t?"剥离法 (Bootstrapping)":"Bootstrapping"}),f.length>0&&e.jsx(ye,{style:{color:"#52c41a"}})]}),children:[i&&e.jsx(Ie,{title:t?"债券定价公式":"Bond Pricing Formula",formula:`P = C/(1+r₁)¹ + C/(1+r₂)² + ... + (C+100)/(1+rₙ)ⁿ

Where:
  P = Bond market price
  C = Annual coupon
  r₁, r₂, ..., rₙ = Zero rates at each period
  Only rₙ is unknown`,description:t?"通过已知的短期零息利率，逐步推导出长期零息利率":"Derive longer-term zero rates from known shorter-term rates iteratively"}),e.jsx(M,{type:"info",showIcon:!0,message:t?"示例：1年期债券价格97.09 → r₁ = 100/97.09 - 1 ≈ 3.0%":"Example: 1Y bond price 97.09 → r₁ = 100/97.09 - 1 ≈ 3.0%",className:"mb-4"}),e.jsx(M,{type:"warning",showIcon:!0,style:{marginBottom:16},message:t?"利率类型处理说明":"Rate Type Handling",description:t?e.jsxs("div",{children:[e.jsxs("ul",{style:{margin:0,paddingLeft:20},children:[e.jsxs("li",{children:[e.jsx(_,{color:"green",children:"DEPOSIT"}),e.jsx("strong",{children:"货币市场利率"}),"（SHIBOR、LIBOR等）：直接作为零息利率",e.jsxs("div",{style:{marginLeft:20,color:"#666",fontSize:12},children:["公式：DF = 1/(1+r)",e.jsx("sup",{children:"t"}),"，其中 t = 天数/365"]})]}),e.jsxs("li",{style:{marginTop:8},children:[e.jsx(_,{color:"blue",children:"BOND"}),e.jsx("strong",{children:"债券收益率"}),"：根据期限采用不同计算方式",e.jsxs("div",{style:{marginLeft:20,color:"#666",fontSize:12},children:[e.jsxs("div",{children:["• 期限 < 1年：视为零息债券，DF = 1/(1+r)",e.jsx("sup",{children:"t"})]}),e.jsx("div",{children:"• 期限 ≥ 1年：使用剥离法，仅在年付息日累加息票"}),e.jsxs("div",{style:{marginTop:4,fontFamily:"monospace"},children:["DF",e.jsx("sub",{children:"n"})," = (P - C×DF",e.jsx("sub",{children:"1Y"})," - C×DF",e.jsx("sub",{children:"2Y"})," - ...) / (100 + C)"]})]})]}),e.jsxs("li",{style:{marginTop:8},children:[e.jsx(_,{color:"orange",children:"SWAP"}),e.jsx("strong",{children:"利率互换"}),"：使用剥离法，按付息频率累加"]})]}),e.jsx(se,{style:{margin:"12px 0"}}),e.jsxs("div",{style:{fontSize:12},children:[e.jsx("strong",{children:"示例计算："}),e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",marginTop:8},children:[e.jsx("thead",{children:e.jsxs("tr",{style:{background:"#f5f5f5"},children:[e.jsx("th",{style:{padding:4,border:"1px solid #d9d9d9",textAlign:"left"},children:"类型"}),e.jsx("th",{style:{padding:4,border:"1px solid #d9d9d9",textAlign:"left"},children:"期限"}),e.jsx("th",{style:{padding:4,border:"1px solid #d9d9d9",textAlign:"left"},children:"报价"}),e.jsx("th",{style:{padding:4,border:"1px solid #d9d9d9",textAlign:"left"},children:"计算方式"}),e.jsx("th",{style:{padding:4,border:"1px solid #d9d9d9",textAlign:"left"},children:"贴现因子"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"DEPOSIT"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"3M (90天)"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"2.0%"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"1/(1+0.02)^0.2466"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"0.9951"})]}),e.jsxs("tr",{children:[e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"BOND"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"6M (180天)"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"2.2%"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"1/(1+0.022)^0.4932 (无中间息票)"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"0.9892"})]}),e.jsxs("tr",{children:[e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"BOND"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"2Y (730天)"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"3.0%"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"(100-3×DF₁ᵧ)/(100+3)"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"0.9426"})]})]})]})]})]}):e.jsxs("div",{children:[e.jsxs("ul",{style:{margin:0,paddingLeft:20},children:[e.jsxs("li",{children:[e.jsx(_,{color:"green",children:"DEPOSIT"}),e.jsx("strong",{children:"Money market rates"})," (SHIBOR, LIBOR, etc.): Used directly as zero rates",e.jsxs("div",{style:{marginLeft:20,color:"#666",fontSize:12},children:["Formula: DF = 1/(1+r)",e.jsx("sup",{children:"t"}),", where t = days/365"]})]}),e.jsxs("li",{style:{marginTop:8},children:[e.jsx(_,{color:"blue",children:"BOND"}),e.jsx("strong",{children:"Bond yields"}),": Different calculation based on tenor",e.jsxs("div",{style:{marginLeft:20,color:"#666",fontSize:12},children:[e.jsxs("div",{children:["• Tenor < 1Y: Treated as zero-coupon, DF = 1/(1+r)",e.jsx("sup",{children:"t"})]}),e.jsx("div",{children:"• Tenor ≥ 1Y: Bootstrapped, coupons added only at annual payment dates"}),e.jsxs("div",{style:{marginTop:4,fontFamily:"monospace"},children:["DF",e.jsx("sub",{children:"n"})," = (P - C×DF",e.jsx("sub",{children:"1Y"})," - C×DF",e.jsx("sub",{children:"2Y"})," - ...) / (100 + C)"]})]})]}),e.jsxs("li",{style:{marginTop:8},children:[e.jsx(_,{color:"orange",children:"SWAP"}),e.jsx("strong",{children:"Interest rate swaps"}),": Bootstrapped with payment frequency"]})]}),e.jsx(se,{style:{margin:"12px 0"}}),e.jsxs("div",{style:{fontSize:12},children:[e.jsx("strong",{children:"Example Calculations:"}),e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",marginTop:8},children:[e.jsx("thead",{children:e.jsxs("tr",{style:{background:"#f5f5f5"},children:[e.jsx("th",{style:{padding:4,border:"1px solid #d9d9d9",textAlign:"left"},children:"Type"}),e.jsx("th",{style:{padding:4,border:"1px solid #d9d9d9",textAlign:"left"},children:"Tenor"}),e.jsx("th",{style:{padding:4,border:"1px solid #d9d9d9",textAlign:"left"},children:"Quote"}),e.jsx("th",{style:{padding:4,border:"1px solid #d9d9d9",textAlign:"left"},children:"Calculation"}),e.jsx("th",{style:{padding:4,border:"1px solid #d9d9d9",textAlign:"left"},children:"DF"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"DEPOSIT"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"3M (90D)"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"2.0%"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"1/(1+0.02)^0.2466"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"0.9951"})]}),e.jsxs("tr",{children:[e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"BOND"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"6M (180D)"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"2.2%"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"1/(1+0.022)^0.4932 (no coupons)"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"0.9892"})]}),e.jsxs("tr",{children:[e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"BOND"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"2Y (730D)"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"3.0%"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"(100-3×DF₁ᵧ)/(100+3)"}),e.jsx("td",{style:{padding:4,border:"1px solid #d9d9d9"},children:"0.9426"})]})]})]})]})]})}),p.length>0&&e.jsx(M,{type:"info",showIcon:!0,icon:e.jsx(Se,{}),style:{marginBottom:16},message:t?"已手动选择部分期限的利率":"Some tenor rates were manually selected",description:t?'以下期限存在多个利率指数，已根据您的选择使用指定利率进行计算。查看"来源"列中标记为"手动选择"的行。':'Multiple rate indices existed for some tenors. Calculation used the rates you selected. Look for "Selected" tags in the Source column.'}),e.jsx(ue,{dataSource:f,columns:s,rowKey:"step",size:"small",pagination:!1,scroll:{x:"max-content",y:200}})]},"bootstrap"),e.jsxs(Re,{header:e.jsxs(z,{children:[e.jsx(_,{color:"purple",children:"Step 2"}),e.jsx(W,{strong:!0,children:t?"对数线性插值 (Log-Linear)":"Log-Linear Interpolation"}),n.length>0&&e.jsx(ye,{style:{color:"#52c41a"}})]}),children:[i&&e.jsx(Ie,{title:t?"对数线性插值公式":"Log-Linear Interpolation Formula",formula:`Step 1: Calculate total rate contribution at endpoints
  y₁ = z₁ × t₁
  y₂ = z₂ × t₂

Step 2: Linear interpolation of y
  yₜ = y₁ + (y₂ - y₁)/(t₂ - t₁) × (t - t₁)

Step 3: Recover zero rate
  zₜ = yₜ / t`,description:t?"这种方法保证了折现因子的连续性，是业界标准做法":"This method ensures continuity of discount factors, the industry standard approach"}),e.jsx(M,{type:"info",showIcon:!0,message:t?"示例：z₁=3%, z₂=4%, t=1.5年 → y₁.₅=0.055 → z₁.₅=3.667%":"Example: z₁=3%, z₂=4%, t=1.5Y → y₁.₅=0.055 → z₁.₅=3.667%",className:"mb-4"}),e.jsx(ue,{dataSource:n.slice(0,20),columns:d,rowKey:"offset_days",size:"small",pagination:!1,scroll:{x:"max-content",y:200},footer:()=>e.jsx(W,{type:"secondary",children:t?`显示前 20 条记录，共 ${n.length} 条`:`Showing first 20 of ${n.length} records`})})]},"interpolation")]}),n.length>0&&e.jsx(M,{type:"success",showIcon:!0,icon:e.jsx(ye,{}),message:t?"零息曲线生成完成":"Zero Curve Generation Complete",description:e.jsx(W,{children:t?`已通过 ${f.length} 个市场点生成 ${n.length} 个插值点`:`Generated ${n.length} interpolated points from ${f.length} market points`}),className:"mt-4"})]})}function we(o,t){switch(t){case"ACT/360":return o/360;case"ACT/365":case"ACT/ACT":return o/365;case"30/360":return o/360;case"30/365":return o/365;default:return o/365}}const bt=()=>{const{t:o}=oe(),{bootstrapSteps:t,isCalculating:f,dayCountConvention:n}=xe(),p=y.useMemo(()=>{if(!t||t.length===0)return null;const u=t.map(v=>v.tenor),i=t.map(v=>v.zero_rate),m=t.map((v,h)=>{if(h>0){const s=t[h-1],c=we(s.tenor_days,n),d=we(v.tenor_days,n),$=s.zero_rate/100,a=v.zero_rate/100;if(s.tenor_days===0)return a*100;if(d>c){const C=Math.pow(1+a,d),k=Math.pow(1+$,c);return(Math.pow(C/k,1/(d-c))-1)*100}return null}else if(t.length>1)return t[1].zero_rate/100*100;return null});return{tooltip:{trigger:"axis",formatter:v=>{let h=`<strong>${v[0].axisValue}</strong><br/>`;return v.forEach(s=>{s.value!==null&&s.value!==void 0&&(h+=`${s.marker} ${s.seriesName}: ${s.value.toFixed(4)}%<br/>`)}),h}},legend:{data:[o("zeroCurve.chart.zeroRateCurve"),o("zeroCurve.chart.forwardRateCurve")],bottom:0,textStyle:{fontSize:10}},grid:{left:45,right:10,top:10,bottom:40},xAxis:{type:"category",data:u,axisLabel:{rotate:45,fontSize:10}},yAxis:{type:"value",axisLabel:{formatter:"{value}%",fontSize:10},splitLine:{show:!0,lineStyle:{type:"dashed"}}},series:[{name:o("zeroCurve.chart.zeroRateCurve"),type:"line",data:i,smooth:!0,symbol:"circle",symbolSize:5,itemStyle:{color:"#1890ff"},lineStyle:{width:2}},{name:o("zeroCurve.chart.forwardRateCurve"),type:"line",data:m,smooth:!0,symbol:"diamond",symbolSize:5,itemStyle:{color:"#52c41a"},lineStyle:{width:2,type:"dashed"}}]}},[t,o,n]);return f?e.jsx("div",{className:"flex items-center justify-center",style:{height:200},children:e.jsx(ke,{})}):p?e.jsx(Pe,{option:p,style:{height:200},opts:{renderer:"canvas"}}):e.jsx("div",{className:"flex items-center justify-center",style:{height:200},children:e.jsx(Be,{description:o("zeroCurve.common.noData")})})},{Text:Ct}=he;function de(o,t){switch(t){case"ACT/360":return o/360;case"ACT/365":case"ACT/ACT":return o/365;case"30/360":return o/360;case"30/365":return o/365;default:return o/365}}function De(o){return{SHIBOR:"ibor",LPR:"ibor",HIBOR:"ibor",LIBOR:"ibor",EURIBOR:"ibor",CNH_HIBOR:"ibor",SOFR:"ois",CGB:"gov",EFBN:"gov",PRIME:"ibor"}[o]||"ibor"}function St(){const{language:o}=oe(),t=o==="zh",f=Le(),[n]=b.useForm(),{bootstrapSteps:p,dayCountConvention:u,isoCurrency:i}=xe(),{selectedIndexRateCodes:m}=Ce(),v=fe(r=>r.createVersionFromGeneration),h=fe(r=>r.selectedReferenceRate),s=fe(r=>r.selectedAsOfDate),[c,d]=y.useState(!1),[$,a]=y.useState(!1),C=m.length>1,k=b.useWatch("mainReferenceRate",n),ae=y.useMemo(()=>{if(!C)return[];const r=k||m[0];return m.filter(l=>l!==r)},[C,k,m]),X=y.useMemo(()=>C?k||m[0]:m[0]||h,[C,k,m,h]),pe=y.useMemo(()=>De(X),[X]),K=y.useMemo(()=>({"ACT/360":"ACT/360","ACT/365":"ACT/365","ACT/ACT":"ACT/ACT","30/360":"30/360","30/365":"30/365"})[u]||"ACT/365",[u]),E=y.useMemo(()=>u.includes("360")?360:365,[u]),Q=y.useMemo(()=>p.length===0?[]:p.map((r,l)=>{let R=null,P=null;if(l>0){const I=p[l-1],w=de(I.tenor_days,u),S=de(r.tenor_days,u),L=I.zero_rate/100,D=r.zero_rate/100;if(I.tenor_days===0)R=D*100,P=t?`T1 = 0，远期利率 = 零息利率(T2)
f = z₂ = ${(D*100).toFixed(4)}%`:`T1 = 0, Forward Rate = Zero Rate(T2)
f = z₂ = ${(D*100).toFixed(4)}%`;else if(S>w){const x=Math.pow(1+D,S),j=Math.pow(1+L,w);R=(Math.pow(x/j,1/(S-w))-1)*100,P=t?`从 ${I.tenor} 到 ${r.tenor} 的远期利率：

t₁ = ${I.tenor_days}/${E} = ${w.toFixed(6)}
t₂ = ${r.tenor_days}/${E} = ${S.toFixed(6)}
z₁ = ${I.zero_rate.toFixed(4)}%
z₂ = ${r.zero_rate.toFixed(4)}%

(1+z₂)^t₂ = (1+${D.toFixed(6)})^${S.toFixed(6)} = ${x.toFixed(6)}
(1+z₁)^t₁ = (1+${L.toFixed(6)})^${w.toFixed(6)} = ${j.toFixed(6)}

f = [(1+z₂)^t₂ / (1+z₁)^t₁]^(1/(t₂-t₁)) - 1
  = [${x.toFixed(6)} / ${j.toFixed(6)}]^(1/${(S-w).toFixed(6)}) - 1
  = ${(R/100).toFixed(6)}
  = ${R.toFixed(4)}%`:`Forward rate from ${I.tenor} to ${r.tenor}:

t₁ = ${I.tenor_days}/${E} = ${w.toFixed(6)}
t₂ = ${r.tenor_days}/${E} = ${S.toFixed(6)}
z₁ = ${I.zero_rate.toFixed(4)}%
z₂ = ${r.zero_rate.toFixed(4)}%

(1+z₂)^t₂ = (1+${D.toFixed(6)})^${S.toFixed(6)} = ${x.toFixed(6)}
(1+z₁)^t₁ = (1+${L.toFixed(6)})^${w.toFixed(6)} = ${j.toFixed(6)}

f = [(1+z₂)^t₂ / (1+z₁)^t₁]^(1/(t₂-t₁)) - 1
  = [${x.toFixed(6)} / ${j.toFixed(6)}]^(1/${(S-w).toFixed(6)}) - 1
  = ${(R/100).toFixed(6)}
  = ${R.toFixed(4)}%`}}else if(p.length>1){const I=p[1],w=I.zero_rate/100;R=w*100,P=t?`首个期限点，远期利率 = 下一期限的零息利率
f = z(${I.tenor}) = ${(w*100).toFixed(4)}%`:`First tenor point, Forward Rate = Zero Rate of next tenor
f = z(${I.tenor}) = ${(w*100).toFixed(4)}%`}return{key:`${r.step}`,tenorLabel:r.tenor,tenorDays:r.tenor_days,zeroRate:r.zero_rate,discountFactor:r.discount_factor,forwardRate:R,forwardRateFormula:P}}),[p,u,E,t]),V=y.useMemo(()=>t?`远期利率计算公式：

f(t₁,t₂) = [(1+z₂)^t₂ / (1+z₁)^t₁]^(1/(t₂-t₁)) - 1

其中：
  f(t₁,t₂) = 从 t₁ 到 t₂ 期间的远期利率
  z₁ = t₁ 时刻的零息利率
  z₂ = t₂ 时刻的零息利率
  t = 年化期限 = 天数 / ${E} (${u})

说明：
  • 远期利率是未来某段时间的隐含利率
  • 由相邻两个期限点的零息利率推导得出
  • 满足无套利条件：(1+z₂)^t₂ = (1+z₁)^t₁ × (1+f)^(t₂-t₁)`:`Forward Rate Formula:

f(t₁,t₂) = [(1+z₂)^t₂ / (1+z₁)^t₁]^(1/(t₂-t₁)) - 1

Where:
  f(t₁,t₂) = Forward rate from t₁ to t₂
  z₁ = Zero rate at t₁
  z₂ = Zero rate at t₂
  t = Year fraction = Days / ${E} (${u})

Notes:
  • Forward rate is the implied rate for a future period
  • Derived from zero rates at adjacent tenor points
  • Satisfies no-arbitrage: (1+z₂)^t₂ = (1+z₁)^t₁ × (1+f)^(t₂-t₁)`,[t,E,u]),J=y.useMemo(()=>[{title:t?"期限":"Tenor",dataIndex:"tenorLabel",key:"tenorLabel",width:80},{title:t?"天数":"Days",dataIndex:"tenorDays",key:"tenorDays",width:80,align:"right"},{title:t?"零息利率 (%)":"Zero Rate (%)",dataIndex:"zeroRate",key:"zeroRate",width:120,align:"right",render:r=>e.jsx(Ct,{strong:!0,style:{color:"#52c41a"},children:r.toFixed(4)})},{title:t?"贴现因子":"Discount Factor",dataIndex:"discountFactor",key:"discountFactor",width:120,align:"right",render:r=>r.toFixed(6)},{title:e.jsxs(z,{size:4,children:[e.jsx("span",{children:t?"远期利率 (%)":"Forward Rate (%)"}),e.jsx(N,{title:e.jsx("pre",{style:{margin:0,fontSize:12,fontFamily:"Monaco, Consolas, monospace",whiteSpace:"pre-wrap"},children:V}),overlayStyle:{maxWidth:450},overlayInnerStyle:{maxHeight:400,overflowY:"auto"},placement:"top",children:e.jsx(U,{style:{color:"#1890ff",cursor:"help"}})})]}),dataIndex:"forwardRate",key:"forwardRate",width:140,align:"right",render:(r,l)=>r!==null?e.jsxs(z,{size:4,children:[e.jsx("span",{children:r.toFixed(4)}),l.forwardRateFormula&&e.jsx(N,{title:e.jsx("pre",{style:{margin:0,fontSize:12,fontFamily:"Monaco, Consolas, monospace",whiteSpace:"pre-wrap"},children:l.forwardRateFormula}),overlayStyle:{maxWidth:450},overlayInnerStyle:{maxHeight:400,overflowY:"auto"},placement:"left",children:e.jsx(U,{style:{color:"#1890ff",cursor:"help"}})})]}):e.jsx(_,{children:"N/A"})}],[t,V]),me=async()=>{var r;try{const l=await n.validateFields();d(!0);const R=C?l.mainReferenceRate||m[0]:m[0]||h,P=C?m.filter(S=>S!==R):[],I=p.map((S,L)=>{const D=We(S.tenor);let x;if(L>0){const j=p[L-1],O=de(j.tenor_days,u),q=de(S.tenor_days,u),ee=j.zero_rate/100,ie=S.zero_rate/100;if(j.tenor_days===0)x=ie*100;else if(q>O){const Me=Math.pow(1+ie,q),$e=Math.pow(1+ee,O);x=(Math.pow(Me/$e,1/(q-O))-1)*100}}else p.length>1&&(x=p[1].zero_rate/100*100);return{id:Ve(),tenor:(D==null?void 0:D.tenor)??S.tenor_days,tenorUnit:(D==null?void 0:D.unit)??"D",tenorDays:S.tenor_days,tenorLabel:S.tenor,zeroRate:S.zero_rate,discountFactor:S.discount_factor,forwardRate:x,isInterpolated:!1,isAdjusted:!1}}),w=await v(l.versionName.trim(),t?"由曲线生成功能自动创建":"Auto-created from Curve Generation",I,{indexRateCd:((r=l.indexRateCd)==null?void 0:r.trim())||void 0,curveType:De(R),compoundingMethod:l.compoundingMethod,dayCountBasis:K,curveUsage:l.curveUsage,referenceRateCd:R,auxiliaryRateCodes:P.length>0?P:void 0,currency:i});a(!1),n.resetFields(),f(`/zero-curve/edit?version=${w}&currency=${i}&referenceRate=${R}&asOfDate=${s}`)}catch(l){if(l!=null&&l.errorFields)return;console.error("Failed to save version:",l)}finally{d(!1)}},le=()=>{n.setFieldsValue({mainReferenceRate:m[0]}),a(!0)};if(p.length===0)return null;const B=Ue[i],G=Ge[pe],H=He[K];return e.jsxs(e.Fragment,{children:[e.jsxs(ne,{title:e.jsxs(z,{children:[e.jsx(Ye,{}),e.jsx("span",{children:t?"生成曲线预览":"Generated Curve Preview"}),e.jsxs(_,{color:"blue",children:[Q.length," ",t?"个数据点":"points"]})]}),extra:e.jsx(ce,{type:"primary",icon:e.jsx(Oe,{}),size:"small",onClick:le,children:t?"保存为草稿版本":"Save as Draft Version"}),size:"small",children:[e.jsx(M,{type:"info",showIcon:!0,message:t?"以下数据将保存为零息曲线版本，可在曲线编辑页面进一步调整":"The data below will be saved as a curve version. You can further adjust it in the Curve Edit page.",className:"mb-4"}),e.jsxs(A,{gutter:16,children:[e.jsx(g,{span:14,children:e.jsx(ue,{dataSource:Q,columns:J,rowKey:"key",size:"small",pagination:!1,scroll:{y:260}})}),e.jsx(g,{span:10,children:e.jsx(ne,{size:"small",title:e.jsxs(z,{children:[e.jsx(Fe,{}),e.jsx("span",{children:t?"曲线预览":"Curve Preview"})]}),styles:{body:{padding:"8px"}},children:e.jsx(bt,{})})})]})]}),e.jsxs(be,{title:t?"保存为草稿版本":"Save as Draft Version",open:$,onOk:me,onCancel:()=>{a(!1),n.resetFields()},confirmLoading:c,okButtonProps:{disabled:c},width:560,children:[e.jsxs(te,{title:t?"曲线属性（自动填充）":"Curve Attributes (Auto-populated)",column:2,size:"small",bordered:!0,className:"mb-4",children:[e.jsx(te.Item,{label:t?"币种":"Currency",children:t?B==null?void 0:B.zh:B==null?void 0:B.en}),e.jsx(te.Item,{label:t?"数据日期":"As Of Date",children:s}),e.jsx(te.Item,{label:t?"曲线类别":"Curve Category",children:t?G==null?void 0:G.zh:G==null?void 0:G.en}),e.jsx(te.Item,{label:t?"计息基准":"Day Count Basis",children:t?H==null?void 0:H.zh:H==null?void 0:H.en})]}),e.jsx(se,{style:{margin:"12px 0"}}),e.jsxs(b,{form:n,layout:"vertical",initialValues:{versionName:"",mainReferenceRate:m[0],indexRateCd:"",compoundingMethod:"annual",curveUsage:"discounting"},children:[e.jsx(b.Item,{name:"versionName",label:t?"版本名称":"Version Name",rules:[{required:!0,message:t?"请输入版本名称":"Please enter version name"}],children:e.jsx(Y,{placeholder:t?"例如：2025-01 曲线生成":"e.g., 2025-01 Generated Curve"})}),C&&e.jsx(b.Item,{name:"mainReferenceRate",label:e.jsxs(z,{children:[e.jsx("span",{children:t?"主参考利率":"Main Reference Rate"}),e.jsx(N,{title:t?"选择主要参考利率类型，其他已选利率将作为辅助利率用于补足期限点":"Select the main reference rate type. Other selected rates will be used as auxiliary rates for filling tenor gaps.",children:e.jsx(U,{style:{color:"#1890ff",cursor:"help"}})})]}),rules:[{required:!0,message:t?"请选择主参考利率":"Please select main reference rate"}],children:e.jsx(T,{children:m.map(r=>{const l=ze[r];return e.jsx(T.Option,{value:r,children:t?l==null?void 0:l.zh:l==null?void 0:l.en},r)})})}),C&&ae.length>0&&e.jsx(b.Item,{label:t?"辅助利率类型":"Auxiliary Rate Types",children:e.jsx(Y,{value:ae.map(r=>{const l=ze[r];return(l==null?void 0:l.en)||r}).join(", "),disabled:!0,style:{backgroundColor:"#f5f5f5"}})}),e.jsx(b.Item,{name:"indexRateCd",label:t?"利率代码":"Interest Rate Code",children:e.jsx(Y,{placeholder:t?"可选，对应 IRC_ZERO_CURVE.interest_rate_cd":"Optional, maps to IRC_ZERO_CURVE.interest_rate_cd"})}),e.jsx(b.Item,{name:"compoundingMethod",label:t?"复利方法":"Compounding Method",children:e.jsx(T,{children:Object.entries(ge).map(([r,l])=>e.jsx(T.Option,{value:r,children:t?l.zh:l.en},r))})}),e.jsx(b.Item,{name:"curveUsage",label:t?"曲线用途":"Curve Usage",children:e.jsx(T,{children:Object.entries(ve).map(([r,l])=>e.jsx(T.Option,{value:r,children:t?l.zh:l.en},r))})})]})]})]})}const{Text:re}=he;function _t({open:o,duplicates:t,selections:f,onSelectionChange:n,onConfirm:p,onCancel:u,isZh:i}){const m=[];for(const s of t)s.records.forEach((c,d)=>{m.push({key:`${s.tenor_days}-${c.rate_code}`,tenor_days:s.tenor_days,tenor:s.tenor,rate_code:c.rate_code,index_type:c.index_type,rate_type:c.rate_type,quoted_rate:c.quoted_rate,isFirst:d===0,rowSpan:d===0?s.records.length:0})});const v=[{title:i?"期限":"Tenor",dataIndex:"tenor",key:"tenor",width:100,onCell:s=>({rowSpan:s.rowSpan}),render:(s,c)=>e.jsxs("div",{children:[e.jsx(re,{strong:!0,children:s}),e.jsx("br",{}),e.jsxs(re,{type:"secondary",style:{fontSize:12},children:["(",c.tenor_days," ",i?"天":"days",")"]})]})},{title:i?"选择利率":"Select Rate",key:"selection",width:120,render:(s,c)=>e.jsx(Ze,{checked:f[c.tenor_days]===c.rate_code,onChange:()=>n(c.tenor_days,c.rate_code),children:c.rate_code})},{title:i?"类型":"Type",dataIndex:"rate_type",key:"rate_type",width:100,render:s=>e.jsx(_,{color:s==="DEPOSIT"?"green":s==="BOND"?"blue":"orange",children:s})},{title:i?"报价利率 (%)":"Quoted Rate (%)",dataIndex:"quoted_rate",key:"quoted_rate",width:130,align:"right",render:s=>e.jsx(re,{strong:!0,style:{color:"#1890ff"},children:s.toFixed(4)})}],h=t.every(s=>f[s.tenor_days]);return e.jsxs(be,{title:e.jsxs(z,{children:[e.jsx(qe,{style:{color:"#faad14"}}),e.jsx("span",{children:i?"检测到重复期限":"Duplicate Tenors Detected"})]}),open:o,onOk:p,onCancel:u,okText:i?"确认生成曲线":"Generate Curve",cancelText:i?"取消":"Cancel",okButtonProps:{disabled:!h},width:600,centered:!0,children:[e.jsx(M,{type:"warning",showIcon:!0,message:i?"以下期限存在多个利率指数，请选择用于曲线生成的利率：":"The following tenors have multiple rate indices. Please select which rate to use for curve generation:",style:{marginBottom:16}}),e.jsx(ue,{dataSource:m,columns:v,pagination:!1,size:"small",bordered:!0,rowClassName:s=>f[s.tenor_days]===s.rate_code?"ant-table-row-selected":""}),e.jsx(M,{type:"info",showIcon:!0,icon:e.jsx(gt,{}),message:i?e.jsxs("div",{children:[e.jsx(re,{strong:!0,children:"提示："}),e.jsxs("ul",{style:{margin:"8px 0 0 0",paddingLeft:20},children:[e.jsxs("li",{children:[e.jsx(_,{color:"green",children:"DEPOSIT"}),"货币市场利率可直接作为零息利率，无需计算"]}),e.jsxs("li",{children:[e.jsx(_,{color:"blue",children:"BOND"}),"债券收益率需通过剥离法计算零息利率"]})]})]}):e.jsxs("div",{children:[e.jsx(re,{strong:!0,children:"Tip:"}),e.jsxs("ul",{style:{margin:"8px 0 0 0",paddingLeft:20},children:[e.jsxs("li",{children:[e.jsx(_,{color:"green",children:"DEPOSIT"}),"Money market rates can be used directly as zero rates"]}),e.jsxs("li",{children:[e.jsx(_,{color:"blue",children:"BOND"}),"Bond yields require bootstrapping to derive zero rates"]})]})]}),style:{marginTop:16}})]})}const zt=[{value:"BASE",label:"BASE"},{value:"FTP",label:"FTP"},{value:"RISK_FREE",label:"RISK_FREE"}],Rt=[{value:"BOOTSTRAP",label:"Bootstrap"},{value:"NELSON_SIEGEL",label:"Nelson-Siegel"},{value:"CUBIC_SPLINE",label:"Cubic Spline"}];function It(o){switch(o){case"LOG_LINEAR":return"LOG_LINEAR";case"CUBIC_SPLINE":return"CUBIC_SPLINE";default:return"LOG_LINEAR"}}function wt({open:o,onClose:t}){const[f]=b.useForm(),{t:n,language:p}=oe(),{isoCurrency:u,selectedIndexRateCodes:i}=Ce(),{dayCountConvention:m,interpolationMethod:v}=Ae(),h=xt(d=>d.addTemplate);y.useEffect(()=>{o&&f.setFieldsValue({currency:u,index_rate_types:i.join(", "),main_reference_rate:i[0]||"",day_count_convention:m,interpolation_method:v,template_name:"",description:"",compounding_method:"continuous",curve_usage:"discounting",curve_type:"BASE",generation_method:"BOOTSTRAP",auto_approve:!1})},[o,u,i,m,v,f]);const s=async()=>{try{const d=await f.validateFields(),$=new Date().toISOString(),a={template_id:`TMPL_${Date.now()}`,template_name:d.template_name,description:d.description||null,currency:u,index_rate_types:JSON.stringify(i),main_reference_rate:i[0]||"",curve_type:d.curve_type,generation_method:d.generation_method,interpolation_method:It(v),day_count_convention:m,compounding_method:d.compounding_method,curve_usage:d.curve_usage,auto_approve:d.auto_approve?1:0,is_active:1,created_by:"USER",created_at:$,updated_at:$};h(a),Qe.success("Template saved successfully"),t()}catch{}},c=p==="zh"?"zh":"en";return e.jsx(be,{title:n("curveSchedule.template.saveAsTemplate"),open:o,onOk:s,onCancel:t,okText:n("common.buttons.save"),cancelText:n("common.buttons.cancel"),width:640,destroyOnClose:!0,centered:!0,children:e.jsxs(b,{form:f,layout:"vertical",style:{marginTop:16},children:[e.jsxs(A,{gutter:16,children:[e.jsx(g,{span:12,children:e.jsx(b.Item,{name:"template_name",label:n("curveSchedule.template.name"),rules:[{required:!0,message:n("curveSchedule.template.nameRequired")}],children:e.jsx(Y,{placeholder:n("curveSchedule.template.namePlaceholder")})})}),e.jsx(g,{span:12,children:e.jsx(b.Item,{name:"description",label:n("curveSchedule.template.description"),children:e.jsx(Y,{placeholder:n("curveSchedule.template.descriptionPlaceholder")})})})]}),e.jsxs(A,{gutter:16,children:[e.jsx(g,{span:12,children:e.jsx(b.Item,{name:"compounding_method",label:n("curveSchedule.template.compoundingMethod"),children:e.jsx(T,{children:Object.keys(ge).map(d=>e.jsx(T.Option,{value:d,children:ge[d][c]},d))})})}),e.jsx(g,{span:12,children:e.jsx(b.Item,{name:"curve_usage",label:n("curveSchedule.template.curveUsage"),children:e.jsx(T,{children:Object.keys(ve).map(d=>e.jsx(T.Option,{value:d,children:ve[d][c]},d))})})})]}),e.jsxs(A,{gutter:16,children:[e.jsx(g,{span:12,children:e.jsx(b.Item,{name:"curve_type",label:n("curveSchedule.template.curveType"),children:e.jsx(T,{options:zt})})}),e.jsx(g,{span:12,children:e.jsx(b.Item,{name:"generation_method",label:n("curveSchedule.template.generationMethod"),children:e.jsx(T,{options:Rt})})})]}),e.jsx(A,{gutter:16,children:e.jsx(g,{span:12,children:e.jsx(b.Item,{name:"auto_approve",label:n("curveSchedule.template.autoApprove"),valuePropName:"checked",children:e.jsx(Ke,{})})})}),e.jsxs(A,{gutter:16,children:[e.jsx(g,{span:12,children:e.jsx(b.Item,{name:"currency",label:n("curveSchedule.template.currency"),children:e.jsx(Y,{disabled:!0})})}),e.jsx(g,{span:12,children:e.jsx(b.Item,{name:"main_reference_rate",label:n("curveSchedule.template.mainReferenceRate"),children:e.jsx(Y,{disabled:!0})})})]}),e.jsx(A,{gutter:16,children:e.jsx(g,{span:24,children:e.jsx(b.Item,{label:n("curveSchedule.template.indexRateTypes"),children:e.jsx("div",{style:{padding:"4px 11px",background:"#f5f5f5",borderRadius:6,minHeight:32,display:"flex",alignItems:"center",flexWrap:"wrap",gap:4},children:i.map(d=>e.jsx(_,{color:"blue",children:d},d))})})})}),e.jsxs(A,{gutter:16,children:[e.jsx(g,{span:12,children:e.jsx(b.Item,{name:"day_count_convention",label:n("curveSchedule.template.dayCountConvention"),children:e.jsx(Y,{disabled:!0})})}),e.jsx(g,{span:12,children:e.jsx(b.Item,{name:"interpolation_method",label:n("curveSchedule.template.interpolationMethod"),children:e.jsx(Y,{disabled:!0})})})]})]})})}const{Text:Z}=he;function je({label:o,field:t,table:f,description:n,isZh:p}){const u=e.jsxs("div",{style:{maxWidth:300},children:[e.jsxs("div",{style:{marginBottom:4},children:[e.jsx(Z,{strong:!0,style:{color:"#fff"},children:p?"数据来源: ":"Source: "}),e.jsx(Z,{style:{color:"#91d5ff"},children:f})]}),e.jsxs("div",{style:{marginBottom:4},children:[e.jsx(Z,{strong:!0,style:{color:"#fff"},children:p?"匹配字段: ":"Match Field: "}),e.jsx(Z,{code:!0,style:{fontSize:11,color:"#e6fffb",backgroundColor:"rgba(255,255,255,0.15)"},children:t})]}),e.jsx("div",{children:e.jsx(Z,{style:{color:"#b7eb8f"},children:p?n.zh:n.en})})]});return e.jsx(N,{title:u,placement:"top",children:e.jsxs("span",{style:{cursor:"help"},children:[o," ",e.jsx(U,{style:{fontSize:11,color:"#1890ff"}})]})})}const Yt=()=>{const{language:o}=oe(),t=o==="zh",{setMarketData:f,isCalculating:n,calculationError:p,reset:u,getEffectiveMarketData:i,setSelectedTenors:m}=xe(),{asOfDate:v,selectedIndexRateCodes:h,isoCurrency:s,setAsOfDate:c,setSelectedIndexRateCodes:d,setIsoCurrency:$}=Ce(),{dayCountConvention:a,interpolationMethod:C,setDayCountConvention:k,setInterpolationMethod:ae}=Ae(),{executeCalculation:X}=lt(),[pe,K]=y.useState([]),[E,Q]=y.useState(!1),[V,J]=y.useState({}),[me,le]=y.useState(!1),B=y.useMemo(()=>pt[s]||[],[s]),G=y.useMemo(()=>B.map(x=>{const j=mt[x];return{value:x,label:t?(j==null?void 0:j.zh)||x:(j==null?void 0:j.en)||x}}),[B,t]),H=[{value:"CNY",label:"CNY"},{value:"USD",label:"USD"},{value:"HKD",label:"HKD"}],r=[{value:"ACT/365",label:"ACT/365"},{value:"ACT/360",label:"ACT/360"},{value:"30/360",label:"30/360"}],l=[{value:"LOG_LINEAR",label:t?"对数线性":"Log-Linear"},{value:"CUBIC_SPLINE",label:t?"三次样条":"Cubic Spline"}];y.useEffect(()=>{if(h.length>0){const x=it(v,h,s);f(x)}else f([])},[v,h,s,f]);const R=y.useCallback(async x=>{try{await X(x,0,0)}catch(j){console.error("Calculation failed:",j)}},[X]),P=y.useCallback(async()=>{const x=i(),j=dt(x);if(j.length>0){K(j);const O={};for(const q of j){const ee=q.records.find(ie=>ie.rate_type==="DEPOSIT");O[q.tenor_days]=(ee==null?void 0:ee.rate_code)||q.records[0].rate_code}J(O),Q(!0)}else m([]),await R(x)},[i,R,m]),I=y.useCallback((x,j)=>{J(O=>({...O,[x]:j}))},[]),w=y.useCallback(async()=>{const x=i(),j=ct(x,V),O=Object.keys(V).map(Number);m(O),Q(!1),await R(j)},[i,V,R,m]),S=y.useCallback(()=>{Q(!1),K([]),J({})},[]),L=()=>{u(),K([]),J({}),m([])},D=x=>{d(x)};return e.jsxs("div",{children:[e.jsx(Je,{title:t?"零息曲线生成":"Zero Curve Generation",subtitle:t?"从市场数据生成零息利率曲线，并保存为曲线版本":"Generate zero-coupon rate curve from market data and save as a curve version",fieldMeta:ot,onRefresh:L,onExport:()=>console.log("export")}),e.jsx(ne,{size:"small",className:"mb-4",children:e.jsx(yt,{})}),e.jsx(M,{type:"info",showIcon:!0,icon:e.jsx(Xe,{}),message:t?"曲线生成流程":"Curve Generation Pipeline",description:t?"市场数据 → 剥离法(Bootstrap) → 对数线性插值 → 零息曲线 → 保存为草稿版本":"Market Data → Bootstrap → Log-Linear Interpolation → Zero Curve → Save as Draft Version",className:"mb-4"}),e.jsx(ne,{size:"small",className:"mb-4",children:e.jsxs(A,{gutter:[16,12],children:[e.jsx(g,{span:24,children:e.jsxs(A,{gutter:[16,8],align:"middle",wrap:!0,children:[e.jsx(g,{children:e.jsx(Z,{type:"secondary",style:{marginRight:8},children:t?"数据筛选:":"Data Query:"})}),e.jsx(g,{children:e.jsxs(z,{children:[e.jsx(je,{label:t?"基准日期":"As Of Date",field:"fixing_date",table:"RATE_POINT_HIST",description:{zh:"筛选指定日期的市场利率数据",en:"Filter market rate data for the specified date"},isZh:t}),e.jsx(et,{value:tt(v),onChange:x=>x&&c(x.format("YYYY-MM-DD")),size:"small"})]})}),e.jsx(g,{children:e.jsxs(z,{children:[e.jsx(je,{label:t?"币种":"Currency",field:"ccy_cd",table:"RATE_POINT_HIST",description:{zh:"筛选指定币种的利率数据（ISO 4217）",en:"Filter rate data for the specified currency (ISO 4217)"},isZh:t}),e.jsx(T,{value:s,onChange:$,options:H,size:"small",style:{width:80}})]})}),e.jsx(g,{children:e.jsxs(z,{align:"start",children:[e.jsx(je,{label:t?"利率类型":"Rate Types",field:"rate_object_cd",table:"RATE_POINT_HIST",description:{zh:"筛选指定利率指数的数据（如 SHIBOR, LPR, CGB）",en:"Filter data for specified rate indices (e.g., SHIBOR, LPR, CGB)"},isZh:t}),e.jsx(rt.Group,{options:G,value:h,onChange:D})]})})]})}),e.jsx(g,{span:24,children:e.jsxs(A,{gutter:[16,8],align:"middle",children:[e.jsx(g,{children:e.jsx(Z,{type:"secondary",style:{marginRight:8},children:t?"计算配置:":"Calc Config:"})}),e.jsx(g,{children:e.jsxs(z,{children:[e.jsx(N,{title:t?"用于 Bootstrap 计算时的天数计算方法":"Day count method used in Bootstrap calculation",children:e.jsxs("span",{style:{cursor:"help"},children:[t?"计息惯例":"Day Count"," ",e.jsx(U,{style:{fontSize:11,color:"#1890ff"}})]})}),e.jsx(T,{value:a,onChange:k,options:r,size:"small",style:{width:100}})]})}),e.jsx(g,{children:e.jsxs(z,{children:[e.jsx(N,{title:t?"在已知数据点之间插值生成完整曲线的方法":"Method to interpolate between known data points to generate complete curve",children:e.jsxs("span",{style:{cursor:"help"},children:[t?"插值方法":"Interpolation"," ",e.jsx(U,{style:{fontSize:11,color:"#1890ff"}})]})}),e.jsx(T,{value:C,onChange:ae,options:l,size:"small",style:{width:120}})]})}),e.jsx(g,{flex:"auto"}),e.jsx(g,{children:e.jsxs(z,{children:[e.jsx(ce,{icon:e.jsx(nt,{}),size:"small",onClick:L,children:t?"重置":"Reset"}),e.jsx(ce,{type:"primary",icon:e.jsx(st,{}),size:"small",loading:n,onClick:P,disabled:h.length===0,children:t?"执行计算":"Run Calculation"}),e.jsx(ce,{icon:e.jsx(Oe,{}),size:"small",onClick:()=>le(!0),disabled:h.length===0,children:t?"保存为模板":"Save as Template"})]})})]})})]})}),h.length===0&&e.jsx(M,{type:"warning",message:t?"请选择利率类型":"Please Select Rate Types",description:t?"请至少选择一种利率类型来加载市场数据并构建曲线。":"Please select at least one rate type to load market data and build the curve.",showIcon:!0,className:"mb-4"}),p&&e.jsx(M,{type:"error",message:t?"计算错误":"Calculation Error",description:p,showIcon:!0,closable:!0,className:"mb-4"}),e.jsx("div",{className:"mb-4",children:e.jsx(ut,{})}),e.jsx(se,{}),e.jsx("div",{className:"mb-4",children:e.jsx(vt,{})}),e.jsx(se,{}),e.jsx("div",{className:"mb-4",children:e.jsx(St,{})}),e.jsx(_t,{open:E,duplicates:pe,selections:V,onSelectionChange:I,onConfirm:w,onCancel:S,isZh:t}),e.jsx(wt,{open:me,onClose:()=>le(!1)})]})};export{Yt as default};
