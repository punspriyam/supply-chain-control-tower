# 🏗️ Supply Chain Control Tower (SCCT)
## Real-Time Operations Intelligence Dashboard for Indian Logistics

[![Live Dashboard](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge)](https://punspriyam.github.io/supply-chain-control-tower)
[![Industry](https://img.shields.io/badge/Domain-Supply%20Chain%20%7C%20Logistics-green?style=for-the-badge)]()
[![Data](https://img.shields.io/badge/Data-Real--Time%20Simulation-orange?style=for-the-badge)]()

---

## 🎯 Real Industry Problem This Solves

> **India's logistics cost = 14% of GDP** vs 8% in developed nations
> → ₹14 lakh crore lost annually to supply chain inefficiency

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

## 📊 Dashboard Panels

### 1. 🔢 6 Live KPI Cards
- **Total Orders** — daily order count with sparkline trend
- **Fulfillment Rate** — % of orders successfully completed (target: 98%)
- **OTIF Score** — On-Time In-Full (benchmark: 95%)
- **Inventory Turnover** — stock velocity (industry avg: 8×)
- **Logistics Cost/Order** — real ₹/order tracking (target: <₹85)
- **Return Rate** — reverse logistics cost indicator (avg: 12%)

### 2. 🗺️ India Supply Network Map
- 8 supplier nodes (Pune, Ankleshwar, Nagda, Haldia, etc.)
- 6 warehouse/DC nodes (Mumbai, Delhi, Bangalore, Kolkata, Ahmedabad, Nagpur)
- Color-coded by status: 🟢 OK · 🟡 Delay · 🔴 Critical
- Supply chain route lines with congestion coloring
- Filter: All / Suppliers / Warehouses

### 3. 📦 Live Order Pipeline
- 5-stage funnel: Placed → Processing → Shipped → Delivered → Failed
- Animated progress bars with real-time counts
- Live order feed with city, status, and order value (updates every 2.2s)

### 4. 🔔 Alert Center
- 8 real-world supply chain disruption alerts
- Severity levels: 🔴 Critical / ⚠️ Warning / ℹ️ Info
- Each alert states the industry problem it represents

### 5. 📈 Demand vs Supply (30-Day)
- Line chart with MAPE-based forecast accuracy
- Shows demand-supply gap (Bullwhip Effect visualization)

### 6. 💰 Logistics Cost Breakdown
- Doughnut chart: Last-mile, Warehousing, Transport, Packaging, Returns, Admin
- Based on Indian logistics industry benchmarks

### 7. 📉 OTIF Trend (12 Weeks)
- Bar chart with 95% benchmark reference line
- Bars color: Green ≥95% / Amber ≥88% / Red <88%

### 8. 🏭 Supplier Performance Scorecard
- 12 real Indian supplier companies (Tata AutoComp, Lupin, Bharat Forge, etc.)
- Metrics: OTIF%, Quality%, Lead Time, Composite Score, Risk Level
- Sortable by Score / OTIF / Risk

### 9. 📦 Inventory Health Monitor
- 16 SKUs across 4 status categories
- Stockout items pulse red (critical alert animation)
- Days-of-cover displayed per SKU

---

## 🧠 Industry Knowledge Demonstrated

The rotating footer insight bar shows 8 supply chain facts:
- Bullwhip Effect mechanics
- OTIF penalty calculation
- Inventory turnover benchmarks
- Dual-sourcing risk strategy
- Last-mile cost optimization
- Demand forecasting accuracy

---

## 💼 CV Impact Statement

> *"Built a Supply Chain Control Tower dashboard simulating real-time visibility across 14 network nodes (8 suppliers, 6 warehouses), 12 supplier scorecards, and 641+ daily orders; tracked 6 KPIs including OTIF, fulfillment rate, and inventory turnover with automated disruption alerting for 5 real supply chain problem categories."*

---

## 🏢 Target Roles at These Companies

| Company | Role |
|---------|------|
| Mahindra Logistics | **Control Tower Analyst** |
| DHL Supply Chain | Network Operations Center Analyst |
| Amazon India | Supply Chain Analyst / S&OP |
| Delhivery | Operations Analytics |
| TVS Supply Chain | Logistics Operations Manager |
| Accenture / Deloitte | Supply Chain Consulting |
| McKinsey | Operations Analyst |
| Flipkart | Supply Chain Analytics |

---

## 🛠️ Tech Stack

| Tech | Use |
|------|-----|
| HTML5 | Semantic dashboard layout |
| Vanilla CSS | Dark glassmorphism design system |
| JavaScript ES6+ | Live simulation engine & KPI logic |
| Leaflet.js | India supply network interactive map |
| Chart.js | Demand/supply, OTIF trend, cost breakdown charts |
| JetBrains Mono | Monospace KPI typography |

---

## ▶️ Run Locally

```bash
git clone https://github.com/punspriyam/supply-chain-control-tower.git
cd supply-chain-control-tower
# Open index.html in browser — no build needed!
start index.html
```

---

## 📁 Project Structure

```
supply-chain-control-tower/
├── index.html      ← Dashboard layout (9 panels, 7 sections)
├── style.css       ← Dark glassmorphism design system
├── dashboard.js    ← Live simulation + KPI logic + map
└── charts.js       ← Chart.js: sparklines, demand, OTIF, cost
```

---

## 🔗 Portfolio

| Project | Description |
|---------|-------------|
| **SCCT** *(this)* | Supply Chain Control Tower — strategic operations visibility |
| [RouteAI](https://github.com/punspriyam/RouteAI-Last-Mile-Delivery-Optimizer) | Last-mile delivery route optimizer (Nearest Neighbour + 2-Opt VRP) |

**Together, these two projects cover the full logistics stack** — from strategic operations monitoring (SCCT) to operational route execution (RouteAI).

---

**Author**: Priyam Patel | Industrial & Production Engineering
**GitHub**: [@punspriyam](https://github.com/punspriyam)

*Built to demonstrate real supply chain operations knowledge — the same problems faced daily at Mahindra Logistics, DHL, Amazon, and Delhivery.*
