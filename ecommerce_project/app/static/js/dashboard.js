/**
 * E-Commerce Sales Insights — Dashboard JS
 * Fetches data from Flask API and renders charts + tables.
 * Author: TCS Industry Project
 */

"use strict";

// ── State ─────────────────────────────────────────────────────────────────────
let currentPeriod = "30d";
let currentPage   = "overview";
const charts      = {};

// Colour palette
const COLORS = ["#1565C0","#00897B","#F57F17","#C62828","#6A1B9A","#AD1457","#00838F","#558B2F"];

// ── Utilities ─────────────────────────────────────────────────────────────────
const $  = (id) => document.getElementById(id);
const fmt = (n)  => "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });
const fmtShort = (n) => {
  if (n >= 1e7) return "₹" + (n / 1e7).toFixed(2) + "Cr";
  if (n >= 1e5) return "₹" + (n / 1e5).toFixed(1) + "L";
  if (n >= 1e3) return "₹" + (n / 1e3).toFixed(1) + "k";
  return "₹" + n;
};

async function apiFetch(endpoint, period) {
  const r = await fetch(`/api/${endpoint}?period=${period}`);
  if (!r.ok) throw new Error(`API ${endpoint} failed`);
  return r.json();
}

function destroyChart(id) {
  if (charts[id]) { charts[id].destroy(); delete charts[id]; }
}

function showToast(msg = "Downloaded!") {
  const t = $("toast");
  t.textContent = "✅ " + msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3000);
}

// ── Navigation ────────────────────────────────────────────────────────────────
const PAGE_META = {
  overview:  { title: "Overview Dashboard",        sub: "Key performance metrics for your e-commerce business" },
  sales:     { title: "Sales Trends",              sub: "Revenue tracking, channel performance, and target analysis" },
  customers: { title: "Customer Analytics",        sub: "Behaviour, segmentation, and regional insights" },
  products:  { title: "Product Performance",       sub: "Top products, category breakdown, and inventory status" },
  reports:   { title: "Reports & Exports",         sub: "Generate and download CSV reports on demand" },
};

document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => {
    const page = btn.dataset.page;
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    $("page-" + page).classList.add("active");
    $("page-title").textContent = PAGE_META[page].title;
    $("page-sub").textContent   = PAGE_META[page].sub;
    currentPage = page;
    loadPage(page);
  });
});

document.querySelectorAll(".period-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".period-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentPeriod = btn.dataset.period;
    loadPage(currentPage);
  });
});

// ── Main Loader ───────────────────────────────────────────────────────────────
function loadPage(page) {
  switch (page) {
    case "overview":  loadOverview();   break;
    case "sales":     loadSales();      break;
    case "customers": loadCustomers();  break;
    case "products":  loadProducts();   break;
    case "reports":   loadReports();    break;
  }
}

// ── OVERVIEW ──────────────────────────────────────────────────────────────────
async function loadOverview() {
  const [kpis, trend, cat, hour, top] = await Promise.all([
    apiFetch("kpis",          currentPeriod),
    apiFetch("revenue_trend", currentPeriod),
    apiFetch("category",      currentPeriod),
    apiFetch("orders_by_hour",currentPeriod),
    apiFetch("top_products",  currentPeriod),
  ]);

  // KPI cards
  const kpiDefs = [
    { label: "Total Revenue",     val: fmtShort(kpis.total_revenue),    delta: "↑ 14.3% vs prev period", dir: "up" },
    { label: "Total Orders",      val: kpis.total_orders.toLocaleString(), delta: "↑ 11.2% vs prev period", dir: "up" },
    { label: "Avg Order Value",   val: fmt(kpis.avg_order_value),        delta: "↑ 4.2% vs prev period", dir: "up" },
    { label: "Unique Customers",  val: kpis.unique_customers.toLocaleString(), delta: "↑ 8.6% vs prev period", dir: "up" },
    { label: "Profit Margin",     val: kpis.profit_margin + "%",         delta: "Healthy margin", dir: "up" },
    { label: "Avg Rating",        val: "⭐ " + kpis.avg_rating,          delta: "Customer satisfaction", dir: "up" },
  ];
  $("kpi-grid").innerHTML = kpiDefs.map(k => `
    <div class="kpi-card">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-val">${k.val}</div>
      <div class="kpi-delta ${k.dir}">${k.delta}</div>
    </div>`).join("");

  // Revenue trend chart
  destroyChart("rev");
  charts["rev"] = new Chart($("revTrendChart"), {
    type: "line",
    data: {
      labels: trend.labels,
      datasets: [{
        label: "Revenue",
        data: trend.revenue,
        borderColor: "#1565C0",
        backgroundColor: "rgba(21,101,192,0.08)",
        borderWidth: 2.5,
        tension: 0.4,
        fill: true,
        pointRadius: trend.labels.length > 20 ? 0 : 3,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { font: { size: 10 }, maxRotation: 45, autoSkip: true, maxTicksLimit: 14 }, grid: { display: false } },
        y: { ticks: { callback: v => fmtShort(v), font: { size: 10 } }, grid: { color: "rgba(0,0,0,0.04)" } },
      }
    }
  });

  // Category donut
  destroyChart("cat");
  $("cat-legend").innerHTML = cat.labels.map((l, i) =>
    `<span><span class="leg-sq" style="background:${COLORS[i % COLORS.length]}"></span>${l} ${cat.pct[i]}%</span>`
  ).join("");
  charts["cat"] = new Chart($("catChart"), {
    type: "doughnut",
    data: { labels: cat.labels, datasets: [{ data: cat.values, backgroundColor: COLORS, borderWidth: 2, borderColor: "#fff" }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: "58%" }
  });

  // Orders by hour
  destroyChart("hour");
  charts["hour"] = new Chart($("hourChart"), {
    type: "bar",
    data: {
      labels: hour.labels,
      datasets: [{
        data: hour.values,
        backgroundColor: hour.values.map(v => v === Math.max(...hour.values) ? "#1565C0" : "rgba(21,101,192,0.3)"),
        borderRadius: 3,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { font: { size: 9 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 12 }, grid: { display: false } },
        y: { ticks: { font: { size: 10 } }, grid: { color: "rgba(0,0,0,0.04)" } }
      }
    }
  });

  // Top products
  destroyChart("topProd");
  charts["topProd"] = new Chart($("topProdChart"), {
    type: "bar",
    data: {
      labels: top.labels,
      datasets: [{ data: top.revenue, backgroundColor: COLORS, borderRadius: 4 }]
    },
    options: {
      indexAxis: "y", responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { callback: v => fmtShort(v), font: { size: 10 } }, grid: { color: "rgba(0,0,0,0.04)" } },
        y: { ticks: { font: { size: 11 } }, grid: { display: false } }
      }
    }
  });
}

// ── SALES TRENDS ──────────────────────────────────────────────────────────────
async function loadSales() {
  const [kpis, trend, chan, dow] = await Promise.all([
    apiFetch("kpis",          currentPeriod),
    apiFetch("revenue_trend", currentPeriod),
    apiFetch("channel",       currentPeriod),
    apiFetch("dow_heatmap",   currentPeriod),
  ]);

  $("st-aov").innerHTML = `<div class="kpi-label">Avg Order Value</div><div class="kpi-val">${fmt(kpis.avg_order_value)}</div><div class="kpi-delta up">↑ 4.2% vs prev period</div>`;
  $("st-rr").textContent  = kpis.return_rate + "%";
  $("st-pm").textContent  = kpis.profit_margin + "%";
  $("st-rt").textContent  = "⭐ " + kpis.avg_rating;

  // Revenue vs Target
  const targets = trend.revenue.map(v => +(v * 1.05).toFixed(0));
  destroyChart("target");
  charts["target"] = new Chart($("targetChart"), {
    data: {
      labels: trend.labels,
      datasets: [
        { type: "bar",  label: "Actual",  data: trend.revenue, backgroundColor: "#1565C0", borderRadius: 4 },
        { type: "line", label: "Target",  data: targets, borderColor: "#C62828", borderDash: [5,3], borderWidth: 2, pointRadius: 0, fill: false },
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: "top", labels: { font: { size: 11 }, usePointStyle: true } } },
      scales: {
        x: { ticks: { font: { size: 10 }, maxRotation: 45, autoSkip: true, maxTicksLimit: 14 }, grid: { display: false } },
        y: { ticks: { callback: v => fmtShort(v), font: { size: 10 } }, grid: { color: "rgba(0,0,0,0.04)" } }
      }
    }
  });

  // Channel chart
  destroyChart("chan");
  charts["chan"] = new Chart($("chanChart"), {
    type: "pie",
    data: { labels: chan.labels, datasets: [{ data: chan.values, backgroundColor: COLORS, borderWidth: 2, borderColor: "#fff" }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "right", labels: { font: { size: 10 }, boxWidth: 10 } } } }
  });

  // DOW bar chart
  destroyChart("dow");
  charts["dow"] = new Chart($("dowChart"), {
    type: "bar",
    data: {
      labels: dow.labels,
      datasets: [{ data: dow.values, backgroundColor: "#00897B", borderRadius: 5 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { font: { size: 11 } }, grid: { display: false } },
        y: { ticks: { font: { size: 10 } }, grid: { color: "rgba(0,0,0,0.04)" } }
      }
    }
  });
}

// ── CUSTOMERS ─────────────────────────────────────────────────────────────────
async function loadCustomers() {
  const [kpis, seg, region, nvr] = await Promise.all([
    apiFetch("kpis",            currentPeriod),
    apiFetch("segments",        currentPeriod),
    apiFetch("region",          currentPeriod),
    apiFetch("new_vs_returning",currentPeriod),
  ]);

  $("cu-total").textContent  = kpis.total_orders.toLocaleString();
  $("cu-unique").textContent = kpis.unique_customers.toLocaleString();
  $("cu-rr").textContent     = kpis.return_rate + "%";
  $("cu-aov").textContent    = fmt(kpis.avg_order_value);

  // RFM Segments donut
  destroyChart("seg");
  charts["seg"] = new Chart($("segChart"), {
    type: "doughnut",
    data: { labels: seg.labels, datasets: [{ data: seg.values, backgroundColor: COLORS, borderWidth: 2, borderColor: "#fff" }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "right", labels: { font: { size: 10 }, boxWidth: 10 } } }, cutout: "50%" }
  });

  // Region progress bars
  const maxRev = Math.max(...region.values);
  $("region-bars").innerHTML = region.labels.map((l, i) => {
    const pct = Math.round(region.values[i] / maxRev * 100);
    return `<div class="prog-row">
      <span class="prog-label">${l}</span>
      <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
      <span class="prog-val">${fmtShort(region.values[i])}</span>
    </div>`;
  }).join("");

  // New vs Returning stacked bar
  destroyChart("custTrend");
  charts["custTrend"] = new Chart($("custTrendChart"), {
    type: "bar",
    data: {
      labels: nvr.labels,
      datasets: [
        { label: "New",       data: nvr.new,       backgroundColor: "#1565C0", borderRadius: 3 },
        { label: "Returning", data: nvr.returning,  backgroundColor: "#00897B", borderRadius: 3 },
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { stacked: true, ticks: { font: { size: 10 } }, grid: { display: false } },
        y: { stacked: true, ticks: { font: { size: 10 } }, grid: { color: "rgba(0,0,0,0.04)" } }
      }
    }
  });
}

// ── PRODUCTS ──────────────────────────────────────────────────────────────────
async function loadProducts() {
  const [prods, cat] = await Promise.all([
    apiFetch("product_table", currentPeriod),
    apiFetch("category",      currentPeriod),
  ]);

  // Table
  $("prod-tbody").innerHTML = prods.map(p => {
    const badge = p.status === "In Stock" ? "badge-green" : p.status === "Low Stock" ? "badge-amber" : "badge-red";
    const rating = p.rating ? "⭐ " + p.rating : "—";
    return `<tr>
      <td style="color:var(--muted);font-weight:600">${p.rank}</td>
      <td style="font-weight:600">${p.product}</td>
      <td style="color:var(--muted)">${p.category}</td>
      <td>${p.units.toLocaleString()}</td>
      <td style="font-weight:600">${fmt(p.revenue)}</td>
      <td>${rating}</td>
      <td>${p.stock}</td>
      <td><span class="badge ${badge}">${p.status}</span></td>
    </tr>`;
  }).join("");

  // Scatter chart
  destroyChart("scatter");
  charts["scatter"] = new Chart($("scatterChart"), {
    type: "scatter",
    data: {
      datasets: [{
        label: "Products",
        data: prods.map(p => ({ x: p.units, y: p.revenue })),
        backgroundColor: COLORS[0] + "CC",
        pointRadius: 8,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: pt => `${prods[pt.dataIndex].product}: ${pt.raw.x} units, ${fmtShort(pt.raw.y)}` } }
      },
      scales: {
        x: { title: { display: true, text: "Units Sold", font: { size: 10 } }, ticks: { font: { size: 10 } }, grid: { color: "rgba(0,0,0,0.04)" } },
        y: { title: { display: true, text: "Revenue (₹)", font: { size: 10 } }, ticks: { callback: v => fmtShort(v), font: { size: 10 } }, grid: { color: "rgba(0,0,0,0.04)" } }
      }
    }
  });

  // Category revenue bar
  destroyChart("catRev");
  charts["catRev"] = new Chart($("catRevChart"), {
    type: "bar",
    data: {
      labels: cat.labels,
      datasets: [{ data: cat.values, backgroundColor: COLORS, borderRadius: 4 }]
    },
    options: {
      indexAxis: "y", responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { callback: v => fmtShort(v), font: { size: 10 } }, grid: { color: "rgba(0,0,0,0.04)" } },
        y: { ticks: { font: { size: 11 } }, grid: { display: false } }
      }
    }
  });
}

// ── REPORTS ───────────────────────────────────────────────────────────────────
async function loadReports() {
  const kpis = await apiFetch("kpis", currentPeriod);
  $("report-summary").innerHTML = [
    { label: "Total Revenue",    val: fmtShort(kpis.total_revenue) },
    { label: "Total Orders",     val: kpis.total_orders.toLocaleString() },
    { label: "Avg Order Value",  val: fmt(kpis.avg_order_value) },
    { label: "Unique Customers", val: kpis.unique_customers.toLocaleString() },
    { label: "Profit Margin",    val: kpis.profit_margin + "%" },
    { label: "Return Rate",      val: kpis.return_rate + "%" },
    { label: "Avg Rating",       val: "⭐ " + kpis.avg_rating },
  ].map(s => `<div class="sum-item"><div class="sum-label">${s.label}</div><div class="sum-val">${s.val}</div></div>`).join("");
}

// ── Report Download ───────────────────────────────────────────────────────────
function downloadReport(type) {
  const a = document.createElement("a");
  a.href = `/api/report/${type}?period=${currentPeriod}`;
  a.click();
  showToast(`${type.charAt(0).toUpperCase() + type.slice(1)} report downloaded!`);
}

// ── Init ──────────────────────────────────────────────────────────────────────
loadPage("overview");
