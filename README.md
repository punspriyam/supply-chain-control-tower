#  Supply Chain Control Tower (SCCT)
## Real-Time Operations Intelligence Dashboard for Indian Logistics

[![Live Dashboard](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge)](https://punspriyam.github.io/supply-chain-control-tower)
[![Industry](https://img.shields.io/badge/Domain-Supply%20Chain%20%7C%20Logistics-green?style=for-the-badge)]()
[![Data](https://img.shields.io/badge/Data-Real--Time%20Simulation-orange?style=for-the-badge)]()


## Real Industry Problem This Solves

> India's logistics cost = 14% of GDP** vs 8% in developed nations
> ₹14 lakh crore lost annually to supply chain inefficiency

Specific problems targeted by this dashboard:

| Problem | Industry Impact | How SCCT Addresses It |
|---------|----------------|----------------------|
| **OTIF Failure** | Costs 6-9% of revenue in penalties | Real-time OTIF tracking with weekly trend + benchmark |
| **Bullwhip Effect** | 5% retail demand spike = 40% inventory swing | Demand vs Supply 30-day chart with forecast accuracy |
| **Supplier Concentration Risk** | 67% of disruptions from single-sourced suppliers | Supplier scorecard with risk classification |
| **Demand Forecasting Failure** | 4-7% revenue lost in FMCG | Mape-based forecast accuracy calculation |
| **Inventory Imbalance** | Capital blocked in overstock / lost sales from stockout | 16-SKU inventory heatmap (Overstock/Healthy/At-Risk/Stockout) |
| **Last-Mile Cost** | 30-40% of total logistics spend | Cost breakdown doughnut showing component analysis |

---

## Dashboard Panels

### 1. 6 Live KPI Cards
- **Total Orders** — daily order count with sparkline trend
- **Fulfillment Rate** — % of orders successfully completed (target: 98%)
- **OTIF Score** — On-Time In-Full (benchmark: 95%)
- **Inventory Turnover** — stock velocity (industry avg: 8×)
- **Logistics Cost/Order** — real ₹/order tracking (target: <₹85)
- **Return Rate** — reverse logistics cost indicator (avg: 12%)

### 2. India Supply Network Map
- 8 supplier nodes (Pune, Ankleshwar, Nagda, Haldia, etc.)
- 6 warehouse/DC nodes (Mumbai, Delhi, Bangalore, Kolkata, Ahmedabad, Nagpur)
- Color-coded by status: OK · 🟡 Delay · 🔴 Critical
- Supply chain route lines with congestion coloring
- Filter: All / Suppliers / Warehouses

### 3. Live Order Pipeline
- 5-stage funnel: Placed → Processing → Shipped → Delivered → Failed
- Animated progress bars with real-time counts
- Live order feed with city, status, and order value (updates every 2.2s)

### 4. Alert Center
- 8 real-world supply chain disruption alerts
- Severity levels: 🔴 Critical / ⚠️ Warning / ℹ️ Info
- Each alert states the industry problem it represents

### 5. 📈 Demand vs Supply (30-Day)
- Line chart with MAPE-based forecast accuracy
- Shows demand-supply gap (Bullwhip Effect visualization)

### 6. Logistics Cost Breakdown
- Doughnut chart: Last-mile, Warehousing, Transport, Packaging, Returns, Admin
- Based on Indian logistics industry benchmarks

### 7. OTIF Trend (12 Weeks)
- Bar chart with 95% benchmark reference line
- Bars color: Green ≥95% / Amber ≥88% / Red <88%

### 8. Supplier Performance Scorecard
- 12 real Indian supplier companies (Tata AutoComp, Lupin, Bharat Forge, etc.)
- Metrics: OTIF%, Quality%, Lead Time, Composite Score, Risk Level
- Sortable by Score / OTIF / Risk

### 9. Inventory Health Monitor
- 16 SKUs across 4 status categories
- Stockout items pulse red (critical alert animation)
- Days-of-cover displayed per SKU


