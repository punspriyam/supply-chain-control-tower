/* ═══════════════════════════════════════════════════
   dashboard.js — Live Data, Simulation & Real KPI Logic
   Supply Chain Control Tower
   Real-life problems: OTIF failure, Bullwhip Effect,
   Supplier Risk, Demand Mismatch, Inventory Imbalance
   ═══════════════════════════════════════════════════ */
'use strict';

// ── REAL-WORLD INSIGHTS (rotating footer) ──────────────
const INSIGHTS = [
  "💡 India's logistics cost is 14% of GDP — 75% higher than developed nations. OTIF improvement of just 5% = ₹2-3L crore saved annually.",
  "💡 Bullwhip Effect: A 5% demand fluctuation at retail becomes 40% inventory swing at manufacturer level — root cause of overstock/stockout.",
  "💡 Single-sourced suppliers account for 67% of supply disruptions in Indian manufacturing. Dual-sourcing reduces risk by 45%.",
  "💡 Poor demand forecasting costs Indian FMCG companies 4-7% of annual revenue in combined overstock holding + stockout lost sales.",
  "💡 Last-mile delivery = 30-40% of total logistics cost. Route optimization (like 2-Opt VRP) can reduce this by 15-25%.",
  "💡 Industry benchmark: OTIF ≥ 95%. Most Indian mid-size companies operate at 78-85%. Closing this gap = direct profit impact.",
  "💡 Inventory turnover of 8-12x is world-class. Indian retail averages 4-6x — meaning 2x capital is locked in excess stock.",
  "💡 Return rates in Indian e-commerce: Fashion 25-35%, Electronics 8-12%. Reverse logistics costs eat 20-65% of product value.",
];

// ── SUPPLIER DATA (realistic Indian companies) ──────────
const SUPPLIERS = [
  { name:'Tata AutoComp', cat:'Auto Parts',   otif:96.2, quality:98.1, lead:7,  score:94, risk:'low'  },
  { name:'Mahindra Spares', cat:'Auto Parts', otif:91.5, quality:95.3, lead:9,  score:88, risk:'low'  },
  { name:'Lupin Chemicals', cat:'Pharma Raw', otif:98.1, quality:99.2, lead:14, score:97, risk:'low'  },
  { name:'Grasim Textiles', cat:'Fabric',     otif:87.4, quality:91.8, lead:12, score:82, risk:'med'  },
  { name:'Amara Raja',      cat:'Batteries',  otif:93.7, quality:96.5, lead:6,  score:91, risk:'low'  },
  { name:'Haldia Petro',    cat:'Packaging',  otif:79.2, quality:88.4, lead:18, score:74, risk:'high' },
  { name:'Endurance Tech',  cat:'Components', otif:95.3, quality:97.1, lead:8,  score:93, risk:'low'  },
  { name:'PI Industries',   cat:'Agro Chem',  otif:84.1, quality:92.7, lead:21, score:79, risk:'med'  },
  { name:'Welspun India',   cat:'Textiles',   otif:88.9, quality:93.4, lead:10, score:84, risk:'med'  },
  { name:'SRF Limited',     cat:'Packaging',  otif:92.4, quality:95.8, lead:7,  score:90, risk:'low'  },
  { name:'Bharat Forge',    cat:'Forgings',   otif:71.3, quality:85.2, lead:28, score:68, risk:'high' },
  { name:'Finolex Cables',  cat:'Electrical', otif:90.1, quality:94.6, lead:11, score:87, risk:'low'  },
];

// ── INVENTORY DATA ──────────────────────────────────────
const INVENTORY = [
  { sku:'SKU-A01', name:'Brake Pads',      status:'stockout',  level:3,   days:2   },
  { sku:'SKU-B12', name:'Engine Oil 5L',   status:'healthy',   level:847, days:24  },
  { sku:'SKU-C03', name:'Air Filter',      status:'atrisk',    level:112, days:8   },
  { sku:'SKU-D22', name:'Wiper Blades',    status:'overstock', level:2140,days:68  },
  { sku:'SKU-E07', name:'Spark Plugs',     status:'healthy',   level:634, days:19  },
  { sku:'SKU-F18', name:'Coolant 1L',      status:'atrisk',    level:89,  days:6   },
  { sku:'SKU-G09', name:'Tyre 185/65',     status:'healthy',   level:312, days:22  },
  { sku:'SKU-H31', name:'Battery 35Ah',    status:'stockout',  level:0,   days:0   },
  { sku:'SKU-I14', name:'LED Headlight',   status:'overstock', level:1890,days:72  },
  { sku:'SKU-J05', name:'Clutch Plate',    status:'healthy',   level:445, days:31  },
  { sku:'SKU-K27', name:'Power Steering',  status:'atrisk',    level:67,  days:5   },
  { sku:'SKU-L19', name:'Shock Absorber',  status:'healthy',   level:223, days:18  },
  { sku:'SKU-M08', name:'Radiator Cap',    status:'overstock', level:1560,days:84  },
  { sku:'SKU-N33', name:'Fuel Injector',   status:'stockout',  level:4,   days:1   },
  { sku:'SKU-O21', name:'Exhaust Gasket',  status:'healthy',   level:387, days:27  },
  { sku:'SKU-P16', name:'Alternator Belt', status:'atrisk',    level:98,  days:7   },
];

// ── SUPPLY NETWORK NODES ───────────────────────────────
const NETWORK_NODES = [
  // Suppliers
  { type:'supplier', name:'Tata AutoComp — Pune',      lat:18.52, lng:73.86, status:'ok',      category:'Auto Parts' },
  { type:'supplier', name:'Lupin Chemicals — Ankleshwar',lat:21.62,lng:73.00,status:'ok',      category:'Pharma Raw' },
  { type:'supplier', name:'Grasim Textiles — Nagda',   lat:23.45, lng:75.41, status:'delay',   category:'Fabric'     },
  { type:'supplier', name:'Haldia Petro — Haldia',     lat:22.06, lng:88.06, status:'critical',category:'Packaging'  },
  { type:'supplier', name:'Bharat Forge — Pune',       lat:18.58, lng:73.80, status:'delay',   category:'Forgings'   },
  { type:'supplier', name:'Endurance Tech — Aurangabad',lat:19.88,lng:75.34, status:'ok',      category:'Components' },
  { type:'supplier', name:'SRF Limited — Chennai',     lat:13.08, lng:80.27, status:'ok',      category:'Packaging'  },
  { type:'supplier', name:'Amara Raja — Tirupati',     lat:13.63, lng:79.42, status:'ok',      category:'Batteries'  },
  // Warehouses
  { type:'warehouse', name:'Central DC — Mumbai',       lat:19.07, lng:72.88, status:'ok',      util:'82%'  },
  { type:'warehouse', name:'North Hub — Delhi NCR',     lat:28.70, lng:77.10, status:'ok',      util:'74%'  },
  { type:'warehouse', name:'South DC — Bangalore',      lat:12.97, lng:77.59, status:'ok',      util:'91%'  },
  { type:'warehouse', name:'East Hub — Kolkata',        lat:22.57, lng:88.36, status:'delay',   util:'65%'  },
  { type:'warehouse', name:'West FC — Ahmedabad',       lat:23.02, lng:72.57, status:'ok',      util:'78%'  },
  { type:'warehouse', name:'Central FC — Nagpur',       lat:21.14, lng:79.08, status:'ok',      util:'69%'  },
];

// ── ALERT TEMPLATES ────────────────────────────────────
const ALERT_TEMPLATES = [
  { type:'critical', title:'🔴 Stockout Alert — SKU-A01 Brake Pads',
    desc:'Inventory critically low (3 units, 2 days cover). Demand = 48 units/day. Expedite order from Tata AutoComp immediately.',
    problem:'Stockout = Lost sales + Customer dissatisfaction' },
  { type:'critical', title:'🔴 Supplier Delay — Haldia Petrochemicals',
    desc:'OTIF = 79.2% (below 85% threshold). 3 shipments delayed 6+ days. Risk: packaging shortage for Mumbai DC in 4 days.',
    problem:'Single-source supplier = High concentration risk' },
  { type:'warning', title:'⚠️ OTIF Below Benchmark — Week 11',
    desc:'OTIF dropped to 83.4% vs 95% target. Root cause: Last-mile failures in Tier-2 cities (Nagpur, Coimbatore, Bhopal).',
    problem:'OTIF failure costs ₹2.8L in penalty clauses this month' },
  { type:'warning', title:'⚠️ Overstock Alert — SKU-D22 Wiper Blades',
    desc:'2140 units on hand, 68 days cover vs 30-day target. ₹4.2L capital blocked. Demand forecast was overestimated by 127%.',
    problem:'Bullwhip Effect causing inventory imbalance' },
  { type:'warning', title:'⚠️ Demand Spike Detected — SKU-E07 Spark Plugs',
    desc:'Demand up 340% (monsoon season). Current supply covers only 19 days. Recommend emergency procurement + express freight.',
    problem:'Seasonal demand forecasting failure' },
  { type:'info', title:'ℹ️ East Hub Kolkata — Capacity at 65%',
    desc:'Utilization below optimal 75-85% range. Opportunity to consolidate North-East shipments and reduce per-unit logistics cost.',
    problem:'Sub-optimal network utilization' },
  { type:'info', title:'ℹ️ South DC Bangalore — Utilization 91%',
    desc:'Near capacity threshold. Recommend redistributing slow-moving SKUs to Nagpur FC or Ahmedabad to prevent congestion.',
    problem:'Warehouse capacity planning' },
  { type:'critical', title:'🔴 Bharat Forge OTIF = 71.3% — High Risk',
    desc:'6 consecutive weeks below 80% OTIF. Recommend activating secondary supplier (Endurance Tech) for forgings category.',
    problem:'Supplier risk — recommend dual sourcing strategy' },
];

// ── INDIAN CITIES FOR ORDER SIMULATION ─────────────────
const CITIES = ['Mumbai','Delhi','Bangalore','Chennai','Pune','Hyderabad','Ahmedabad','Kolkata','Surat','Jaipur','Nagpur','Lucknow','Coimbatore','Bhopal','Indore'];
const STATUSES = ['placed','processing','shipped','delivered','failed'];
const STATUS_WEIGHTS = [0.15, 0.20, 0.30, 0.28, 0.07];

// ── STATE ───────────────────────────────────────────────
let scMap, mapMarkers = [], mapFilter = 'all';
let orderCount = 0, alertCount = 0, insightIdx = 0;
let stageCounts = { placed:0, processing:0, shipped:0, delivered:0, failed:0 };
let orderFeedItems = [];

// ── BOOT ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  startClock();
  initMap();
  renderSupplierTable(SUPPLIERS);
  renderInventoryGrid();
  initAllCharts();
  startLiveSimulation();
  startInsightRotation();
  generateInitialAlerts();
  updateHeaderKPIs();
});

// ── CLOCK ────────────────────────────────────────────────
function startClock() {
  const el = document.getElementById('headerClock');
  setInterval(() => {
    const n = new Date();
    el.textContent = [n.getHours(), n.getMinutes(), n.getSeconds()]
      .map(v => String(v).padStart(2,'0')).join(':');
  }, 1000);
}

// ── MAP INIT ─────────────────────────────────────────────
function initMap() {
  scMap = L.map('scMap', { center:[20.5937, 78.9629], zoom:5, zoomControl:true });
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution:'&copy; CARTO', subdomains:'abcd', maxZoom:18
  }).addTo(scMap);

  NETWORK_NODES.forEach(node => addMapMarker(node));
  document.getElementById('mapBadge').textContent = `${NETWORK_NODES.length} Nodes`;

  // Draw supply lines between warehouses and suppliers
  const warehouses = NETWORK_NODES.filter(n => n.type === 'warehouse');
  const suppliers  = NETWORK_NODES.filter(n => n.type === 'supplier');
  suppliers.forEach(s => {
    warehouses.slice(0,2).forEach(w => {
      L.polyline([[s.lat, s.lng],[w.lat, w.lng]], {
        color: s.status === 'ok' ? '#10b981' : s.status === 'delay' ? '#f59e0b' : '#ef4444',
        weight: 1.2, opacity: 0.35, dashArray: '4,6'
      }).addTo(scMap);
    });
  });
}

function addMapMarker(node) {
  const colors = { ok:'#10b981', delay:'#f59e0b', critical:'#ef4444' };
  const color  = colors[node.status] || '#94a3b8';
  const isWH   = node.type === 'warehouse';

  const icon = L.divIcon({
    className: '',
    html: isWH
      ? `<div style="width:16px;height:16px;background:${color};border:2px solid rgba(255,255,255,.85);border-radius:3px;box-shadow:0 0 10px ${color}88;transform:rotate(45deg)"></div>`
      : `<div style="width:12px;height:12px;background:${color};border:2px solid rgba(255,255,255,.8);border-radius:50%;box-shadow:0 0 8px ${color}99"></div>`,
    iconSize: isWH ? [16,16] : [12,12],
    iconAnchor: isWH ? [8,8] : [6,6],
  });

  const marker = L.marker([node.lat, node.lng], { icon }).addTo(scMap);
  marker.bindPopup(`
    <div style="min-width:150px">
      <div style="font-weight:700;font-size:12px;color:${color};margin-bottom:5px">${isWH ? '🏭' : '🏗️'} ${node.name}</div>
      <div style="font-size:10px;color:#94a3b8">Type: <strong>${node.type.toUpperCase()}</strong></div>
      ${node.category ? `<div style="font-size:10px;color:#94a3b8">Category: ${node.category}</div>` : ''}
      ${node.util     ? `<div style="font-size:10px;color:#94a3b8">Utilization: <strong style="color:#f1f5f9">${node.util}</strong></div>` : ''}
      <div style="margin-top:5px;padding:3px 8px;border-radius:4px;font-size:9px;font-weight:700;display:inline-block;
        background:${color}22;color:${color};border:1px solid ${color}44">
        ${node.status.toUpperCase()}
      </div>
    </div>`);
  marker._nodeData = node;
  mapMarkers.push(marker);
}

function setMapFilter(f, btn) {
  mapFilter = f;
  document.querySelectorAll('.mini-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  mapMarkers.forEach(m => {
    const d = m._nodeData;
    const show = f === 'all' || d.type === f;
    show ? scMap.addLayer(m) : scMap.removeLayer(m);
  });
}

// ── SUPPLIER TABLE ───────────────────────────────────────
let currentSort = 'score';
function renderSupplierTable(data) {
  const tbody = document.getElementById('supBody');
  tbody.innerHTML = data.map(s => {
    const sc = s.score;
    const fillColor = sc >= 90 ? '#10b981' : sc >= 80 ? '#f59e0b' : '#ef4444';
    const riskClass = s.risk === 'low' ? 'risk-low' : s.risk === 'med' ? 'risk-med' : 'risk-high';
    const riskLabel = s.risk === 'low' ? 'Low' : s.risk === 'med' ? 'Medium' : 'High';
    const dotColor  = s.otif >= 93 ? '#10b981' : s.otif >= 85 ? '#f59e0b' : '#ef4444';
    const otifColor = s.otif >= 93 ? '#10b981' : s.otif >= 85 ? '#f59e0b' : '#ef4444';
    return `<tr>
      <td><div class="s-name">${s.name}</div></td>
      <td><div class="s-cat">${s.cat}</div></td>
      <td style="color:${otifColor};font-weight:700;font-family:var(--mono)">${s.otif.toFixed(1)}%</td>
      <td style="font-family:var(--mono)">${s.quality.toFixed(1)}%</td>
      <td style="font-family:var(--mono)">${s.lead}d</td>
      <td>
        <div class="sbar-wrap">
          <div class="sbar"><div class="sbar-fill" style="width:${s.score}%;background:${fillColor}"></div></div>
          <span style="font-family:var(--mono);font-size:9.5px;color:${fillColor}">${s.score}</span>
        </div>
      </td>
      <td><span class="risk-b ${riskClass}">${riskLabel}</span></td>
      <td><span class="sdot" style="background:${dotColor};box-shadow:0 0 6px ${dotColor}88"></span></td>
    </tr>`;
  }).join('');
}

function sortSuppliers(by, btn) {
  document.querySelectorAll('.panel-header-right .mini-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const sorted = [...SUPPLIERS].sort((a,b) => {
    if (by === 'score') return b.score - a.score;
    if (by === 'otif')  return b.otif  - a.otif;
    if (by === 'risk')  return ['high','med','low'].indexOf(a.risk) - ['high','med','low'].indexOf(b.risk);
    return 0;
  });
  renderSupplierTable(sorted);
}

// ── INVENTORY GRID ────────────────────────────────────────
function renderInventoryGrid() {
  const grid = document.getElementById('invGrid');
  grid.innerHTML = INVENTORY.map(item => {
    const levelStr = item.status === 'stockout' ? '0' : item.level.toLocaleString('en-IN');
    const daysStr  = item.status === 'stockout' ? 'OUT OF STOCK' : `${item.days} days cover`;
    return `<div class="inv-item ${item.status}" title="${item.name} — ${daysStr}">
      <div class="inv-sku">${item.sku}</div>
      <div class="inv-name">${item.name}</div>
      <div class="inv-level">${levelStr}</div>
      <div class="inv-days">${daysStr}</div>
    </div>`;
  }).join('');
}

// ── CHARTS INIT ───────────────────────────────────────────
function initAllCharts() {
  // Demand vs Supply — 30 days
  const days   = Array.from({length:30}, (_,i) => `D${i+1}`);
  const demand = days.map(() => 420 + Math.round((Math.random()-0.5)*120));
  const supply = demand.map(d => Math.round(d * (0.88 + Math.random()*0.18)));
  initDemandChart(days, demand, supply);
  updateForecastAccuracy(demand, supply);

  // Cost doughnut
  initCostChart();

  // OTIF Trend — 12 weeks
  const weeks = Array.from({length:12}, (_,i) => `W${i+1}`);
  const otif  = [88.2, 84.5, 91.1, 87.3, 92.6, 83.4, 89.8, 94.1, 91.5, 93.7, 96.2, 88.9];
  initOtifChart(weeks, otif);

  // Sparklines
  createSparkline('spark1', [480,512,498,534,561,545,572,589,602,614,628,641], '#3b82f6');
  createSparkline('spark2', [93.1,92.4,94.2,93.8,95.1,94.7,96.2,95.8,94.1,95.6,96.8,95.4], '#10b981');
  createSparkline('spark3', [88.2,84.5,91.1,87.3,92.6,83.4,89.8,94.1,91.5,93.7,96.2,88.9], '#8b5cf6');
  createSparkline('spark4', [7.2,7.4,7.1,7.6,8.1,8.3,7.9,8.4,8.2,8.6,8.9,9.1], '#06b6d4');
  createSparkline('spark5', [98,95,102,97,93,91,89,94,96,88,87,91], '#f59e0b');
  createSparkline('spark6', [11.2,12.1,10.8,13.4,11.9,12.6,11.1,10.4,9.8,11.3,10.6,9.9], '#ef4444');

  // Initial KPI values
  document.getElementById('kc1Val').textContent = '641';
  document.getElementById('kc1Trend').textContent = '↑ +4.8% vs yesterday';
  document.getElementById('kc1Trend').className = 'kc-trend up';

  document.getElementById('kc2Val').textContent = '95.4%';
  document.getElementById('kc2Trend').textContent = '↑ Above 95% target';
  document.getElementById('kc2Trend').className = 'kc-trend up';

  document.getElementById('kc3Val').textContent = '88.9%';
  document.getElementById('kc3Trend').textContent = '↓ Below 95% benchmark';
  document.getElementById('kc3Trend').className = 'kc-trend down';

  document.getElementById('kc4Val').textContent = '9.1×';
  document.getElementById('kc4Trend').textContent = '↑ Above industry avg';
  document.getElementById('kc4Trend').className = 'kc-trend up';

  document.getElementById('kc5Val').textContent = '₹91';
  document.getElementById('kc5Trend').textContent = '↑ Over ₹85 target';
  document.getElementById('kc5Trend').className = 'kc-trend warn';

  document.getElementById('kc6Val').textContent = '9.9%';
  document.getElementById('kc6Trend').textContent = '↓ Below 12% avg — good';
  document.getElementById('kc6Trend').className = 'kc-trend up';
}

function updateForecastAccuracy(demand, supply) {
  const mape = demand.reduce((sum, d, i) => sum + Math.abs(d - supply[i]) / d, 0) / demand.length * 100;
  const acc  = (100 - mape).toFixed(1);
  document.getElementById('forecastAcc').textContent = `Accuracy: ${acc}%`;
}

// ── LIVE ORDER SIMULATION ─────────────────────────────────
function startLiveSimulation() {
  // Seed initial pipeline
  stageCounts = { placed:48, processing:74, shipped:112, delivered:389, failed:18 };
  orderCount  = 641;
  updatePipelineBars();

  // New order every 2.2s
  setInterval(generateNewOrder, 2200);
  // Update pipeline bars every 4s
  setInterval(updatePipelineBars, 4000);
  // Random alert every 18s
  setInterval(generateRandomAlert, 18000);
}

function generateNewOrder() {
  orderCount++;
  const status = weightedRandom(STATUSES, STATUS_WEIGHTS);
  const city   = CITIES[Math.floor(Math.random() * CITIES.length)];
  const value  = 800 + Math.floor(Math.random() * 4200);
  const id     = `ORD-${String(orderCount).padStart(5,'0')}`;

  // Update stage counts
  stageCounts[status] = (stageCounts[status] || 0) + 1;
  updatePipelineBars();

  // Add to order feed
  const feed = document.getElementById('orderFeed');
  const item = document.createElement('div');
  item.className = 'order-item';
  item.innerHTML = `
    <span class="o-id">${id}</span>
    <span class="o-status ${status}">${status.toUpperCase()}</span>
    <span class="o-city">${city}</span>
    <span class="o-val">₹${value.toLocaleString('en-IN')}</span>`;
  feed.prepend(item);

  // Keep feed max 18 items
  while (feed.children.length > 18) feed.removeChild(feed.lastChild);

  // Update header orders count
  document.getElementById('hOrders').textContent = orderCount.toLocaleString('en-IN');
}

function weightedRandom(items, weights) {
  const r = Math.random();
  let cumulative = 0;
  for (let i = 0; i < items.length; i++) {
    cumulative += weights[i];
    if (r < cumulative) return items[i];
  }
  return items[items.length - 1];
}

function updatePipelineBars() {
  const total = Object.values(stageCounts).reduce((a,b) => a+b, 0) || 1;
  const stages = ['placed','processing','shipped','delivered','failed'];
  stages.forEach(s => {
    const fill  = document.getElementById(`stage${s.charAt(0).toUpperCase()+s.slice(1)}`);
    const count = document.getElementById(`cnt${s.charAt(0).toUpperCase()+s.slice(1)}`);
    if (fill)  fill.style.width  = `${(stageCounts[s]/total)*100}%`;
    if (count) count.textContent = stageCounts[s] || 0;
  });
}

// ── ALERTS ───────────────────────────────────────────────
function generateInitialAlerts() {
  // Show first 4 alerts on load
  ALERT_TEMPLATES.slice(0, 4).forEach((a, i) => {
    setTimeout(() => addAlert(a), i * 400);
  });
}

function generateRandomAlert() {
  const a = ALERT_TEMPLATES[Math.floor(Math.random() * ALERT_TEMPLATES.length)];
  addAlert(a);
}

function addAlert(alert) {
  const feed = document.getElementById('alertFeed');
  const empty = feed.querySelector('.alert-empty');
  if (empty) empty.remove();

  const now  = new Date();
  const time = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;

  const item = document.createElement('div');
  item.className = `alert-item ${alert.type}`;
  item.innerHTML = `
    <div class="a-title">${alert.title}</div>
    <div class="a-desc">${alert.desc}</div>
    <div class="a-time">🔍 Problem: ${alert.problem} · ${time}</div>`;

  feed.prepend(item);
  while (feed.children.length > 8) feed.removeChild(feed.lastChild);

  alertCount++;
  document.getElementById('alertCount').textContent = alertCount;
  document.getElementById('hAlerts').textContent = alertCount;
}

// ── HEADER KPIs ───────────────────────────────────────────
function updateHeaderKPIs() {
  document.getElementById('hFulfill').textContent = '95.4%';
  document.getElementById('hOTIF').textContent    = '88.9%';
  document.getElementById('hCost').textContent    = '₹91';

  // Color OTIF red if below benchmark
  const otifEl = document.getElementById('hOTIF');
  otifEl.style.color = parseFloat('88.9') >= 95 ? '#10b981' : '#f59e0b';
}

// ── INSIGHT ROTATION ─────────────────────────────────────
function startInsightRotation() {
  const el = document.getElementById('insightText');
  el.textContent = INSIGHTS[0];
  setInterval(() => {
    insightIdx = (insightIdx + 1) % INSIGHTS.length;
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = INSIGHTS[insightIdx];
      el.style.opacity = '1';
    }, 300);
    el.style.transition = 'opacity 0.3s';
  }, 8000);
}
