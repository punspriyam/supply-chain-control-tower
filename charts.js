/* ═══════════════════════════════════════════════════
   charts.js — All Chart.js Visualizations
   Supply Chain Control Tower
   ═══════════════════════════════════════════════════ */
'use strict';

let demandChart, costChart, otifChart;
const sparkCharts = {};

const CHART_DEFAULTS = {
  color:'#94a3b8', gridColor:'rgba(255,255,255,0.04)', borderColor:'rgba(255,255,255,0.07)',
  font:{ family:'Inter', size:9 }, monofont:{ family:'JetBrains Mono', size:9 }
};

/* ── SPARKLINE ─────────────────────────────── */
function createSparkline(id, data, color) {
  const ctx = document.getElementById(id);
  if (!ctx) return;
  if (sparkCharts[id]) sparkCharts[id].destroy();

  sparkCharts[id] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map((_,i) => i),
      datasets: [{ data, borderColor: color, borderWidth: 1.5,
        pointRadius: 0, tension: 0.4, fill: true,
        backgroundColor: color.replace(')',',0.12)').replace('rgb','rgba') }]
    },
    options: {
      responsive: false, animation: false,
      plugins: { legend:{ display:false }, tooltip:{ enabled:false } },
      scales: { x:{ display:false }, y:{ display:false } }
    }
  });
}

/* ── DEMAND vs SUPPLY CHART ─────────────────── */
function initDemandChart(labels, demand, supply) {
  const ctx = document.getElementById('demandChart');
  if (!ctx) return;
  if (demandChart) demandChart.destroy();

  demandChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label:'Demand (units)', data: demand, borderColor:'#3b82f6', backgroundColor:'rgba(59,130,246,0.08)',
          borderWidth:2, pointRadius:0, tension:0.4, fill:true },
        { label:'Supply (units)', data: supply, borderColor:'#10b981', backgroundColor:'rgba(16,185,129,0.06)',
          borderWidth:2, pointRadius:0, tension:0.4, fill:true, borderDash:[4,3] }
      ]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      animation:{ duration:800 },
      interaction:{ mode:'index', intersect:false },
      plugins:{
        legend:{ labels:{ color:CHART_DEFAULTS.color, font:CHART_DEFAULTS.font, boxWidth:10, padding:10 } },
        tooltip:{ backgroundColor:'rgba(10,17,32,0.95)', borderColor:CHART_DEFAULTS.borderColor, borderWidth:1,
          titleColor:'#f1f5f9', bodyColor:'#94a3b8', padding:8 }
      },
      scales:{
        x:{ ticks:{ color:CHART_DEFAULTS.color, font:CHART_DEFAULTS.font, maxTicksLimit:8 },
            grid:{ color:CHART_DEFAULTS.gridColor }, border:{ color:CHART_DEFAULTS.borderColor } },
        y:{ ticks:{ color:CHART_DEFAULTS.color, font:CHART_DEFAULTS.font },
            grid:{ color:CHART_DEFAULTS.gridColor }, border:{ color:CHART_DEFAULTS.borderColor }, beginAtZero:false }
      }
    }
  });
}

/* ── COST BREAKDOWN CHART ───────────────────── */
function initCostChart() {
  const ctx = document.getElementById('costChart');
  if (!ctx) return;
  if (costChart) costChart.destroy();

  costChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Last-Mile Delivery', 'Warehousing', 'Transportation', 'Packaging', 'Returns Handling', 'Admin/Tech'],
      datasets: [{
        data: [34, 22, 19, 11, 9, 5],
        backgroundColor: ['rgba(59,130,246,0.8)','rgba(16,185,129,0.8)','rgba(139,92,246,0.8)',
          'rgba(245,158,11,0.8)','rgba(239,68,68,0.8)','rgba(6,182,212,0.8)'],
        borderColor: 'rgba(255,255,255,0.06)',
        borderWidth: 1,
      }]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      cutout:'62%',
      plugins:{
        legend:{ position:'right', labels:{ color:CHART_DEFAULTS.color, font:CHART_DEFAULTS.font, boxWidth:9, padding:8 } },
        tooltip:{ backgroundColor:'rgba(10,17,32,0.95)', borderColor:CHART_DEFAULTS.borderColor, borderWidth:1,
          titleColor:'#f1f5f9', bodyColor:'#94a3b8', padding:8,
          callbacks:{ label: ctx => ` ${ctx.label}: ${ctx.parsed}%` } }
      }
    }
  });
}

/* ── OTIF TREND CHART ───────────────────────── */
function initOtifChart(weeks, otifData) {
  const ctx = document.getElementById('otifChart');
  if (!ctx) return;
  if (otifChart) otifChart.destroy();

  otifChart = new Chart(ctx, {
    type:'bar',
    data:{
      labels: weeks,
      datasets:[
        { label:'OTIF %', data: otifData, backgroundColor: otifData.map(v => v >= 95 ? 'rgba(16,185,129,0.7)' : v >= 88 ? 'rgba(245,158,11,0.7)' : 'rgba(239,68,68,0.7)'),
          borderColor: otifData.map(v => v >= 95 ? '#10b981' : v >= 88 ? '#f59e0b' : '#ef4444'),
          borderWidth:1, borderRadius:4, borderSkipped:false },
        { label:'Benchmark (95%)', data: new Array(weeks.length).fill(95),
          type:'line', borderColor:'rgba(239,68,68,0.6)', borderWidth:1.5, borderDash:[5,4],
          pointRadius:0, fill:false }
      ]
    },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{
        legend:{ labels:{ color:CHART_DEFAULTS.color, font:CHART_DEFAULTS.font, boxWidth:10, padding:10 } },
        tooltip:{ backgroundColor:'rgba(10,17,32,0.95)', borderColor:CHART_DEFAULTS.borderColor, borderWidth:1,
          titleColor:'#f1f5f9', bodyColor:'#94a3b8', padding:8 }
      },
      scales:{
        x:{ ticks:{ color:CHART_DEFAULTS.color, font:CHART_DEFAULTS.font },
            grid:{ color:CHART_DEFAULTS.gridColor }, border:{ color:CHART_DEFAULTS.borderColor } },
        y:{ min:75, max:100, ticks:{ color:CHART_DEFAULTS.color, font:CHART_DEFAULTS.font, callback: v => v+'%' },
            grid:{ color:CHART_DEFAULTS.gridColor }, border:{ color:CHART_DEFAULTS.borderColor } }
      }
    }
  });
}

/* ── UPDATE DEMAND CHART LIVE ─────────────── */
function updateDemandChartLive(newDemand, newSupply) {
  if (!demandChart) return;
  demandChart.data.datasets[0].data = newDemand;
  demandChart.data.datasets[1].data = newSupply;
  demandChart.update('none');
}
