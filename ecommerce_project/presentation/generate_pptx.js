/**
 * E-Commerce Sales Insights — Final Presentation
 * TCS Industry Project | Data Analytics
 * Run: node presentation/generate_pptx.js
 */

const pptxgen = require("pptxgenjs");
const path    = require("path");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";  // 13.3" x 7.5"
pres.title  = "E-Commerce Sales Insights";
pres.author = "TCS Industry Project";

// ── Colour palette ───────────────────────────────────────────────────────────
const NAVY   = "0D1B2A";
const BLUE   = "1565C0";
const BLUE2  = "1976D2";
const TEAL   = "00897B";
const AMBER  = "F57F17";
const RED    = "C62828";
const WHITE  = "FFFFFF";
const LGRAY  = "F4F6F9";
const MGRAY  = "64748B";
const DGRAY  = "1A1A2E";
const BORDER = "E2E8F0";

// ── Helper: section label ────────────────────────────────────────────────────
function addSectionLabel(slide, text) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.22, w: 2.0, h: 0.28,
    fill: { color: BLUE }, line: { color: BLUE }
  });
  slide.addText(text.toUpperCase(), {
    x: 0.5, y: 0.22, w: 2.0, h: 0.28,
    fontSize: 8, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0
  });
}

function addSlideTitle(slide, title, sub) {
  slide.addText(title, {
    x: 0.5, y: 0.6, w: 12.3, h: 0.55,
    fontSize: 26, bold: true, color: DGRAY, fontFace: "Calibri"
  });
  if (sub) {
    slide.addText(sub, {
      x: 0.5, y: 1.12, w: 12.3, h: 0.3,
      fontSize: 13, color: MGRAY, fontFace: "Calibri"
    });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 1 — Title
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: NAVY };

  // Left accent bar
  sl.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.12, h: 7.5,
    fill: { color: BLUE }, line: { color: BLUE }
  });
  sl.addShape(pres.shapes.RECTANGLE, {
    x: 0.12, y: 0, w: 0.06, h: 7.5,
    fill: { color: TEAL }, line: { color: TEAL }
  });

  // Icon circle
  sl.addShape(pres.shapes.OVAL, {
    x: 1.2, y: 1.8, w: 1.2, h: 1.2,
    fill: { color: BLUE, transparency: 60 }, line: { color: BLUE }
  });
  sl.addText("📊", { x: 1.2, y: 1.85, w: 1.2, h: 1.1, fontSize: 36, align: "center", valign: "middle" });

  sl.addText("E-Commerce", {
    x: 1.0, y: 3.1, w: 10, h: 0.7,
    fontSize: 44, bold: true, color: WHITE, fontFace: "Calibri"
  });
  sl.addText("Sales Insights", {
    x: 1.0, y: 3.8, w: 10, h: 0.7,
    fontSize: 44, bold: true, color: TEAL, fontFace: "Calibri"
  });

  sl.addShape(pres.shapes.RECTANGLE, {
    x: 1.0, y: 4.55, w: 5, h: 0.03,
    fill: { color: BLUE }, line: { color: BLUE }
  });

  sl.addText("TCS Industry Project  ·  Data Analytics  ·  90 Hours", {
    x: 1.0, y: 4.7, w: 10, h: 0.35,
    fontSize: 13, color: "AAAAAA", fontFace: "Calibri"
  });
  sl.addText("Interactive Dashboard & Analytics Report  ·  May 2025", {
    x: 1.0, y: 5.05, w: 10, h: 0.3,
    fontSize: 11, color: "888888", fontFace: "Calibri"
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 2 — Agenda
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: WHITE };
  addSectionLabel(sl, "Agenda");
  addSlideTitle(sl, "Presentation Structure", "What we will cover today");

  const items = [
    { num: "01", title: "Project Overview",     desc: "Objectives, scope, and team approach",             color: BLUE  },
    { num: "02", title: "Data & Methodology",   desc: "Dataset design, analytics engine, RFM analysis",  color: TEAL  },
    { num: "03", title: "Key Insights",         desc: "Sales trends, customer behaviour, top products",   color: AMBER },
    { num: "04", title: "Dashboard Demo",       desc: "Live walkthrough of all five dashboard sections",  color: BLUE2 },
    { num: "05", title: "Technical Decisions",  desc: "Architecture, stack choice, deployment guide",     color: RED   },
    { num: "06", title: "Conclusion",           desc: "Findings summary and future roadmap",              color: NAVY  },
  ];

  items.forEach((item, i) => {
    const col = i < 3 ? 0 : 1;
    const row = i % 3;
    const x = 0.5 + col * 6.4;
    const y = 1.55 + row * 1.7;

    sl.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 5.9, h: 1.5,
      fill: { color: LGRAY }, line: { color: BORDER }
    });
    sl.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 0.08, h: 1.5,
      fill: { color: item.color }, line: { color: item.color }
    });
    sl.addText(item.num, {
      x: x + 0.2, y: y + 0.15, w: 0.7, h: 0.55,
      fontSize: 24, bold: true, color: item.color, fontFace: "Calibri"
    });
    sl.addText(item.title, {
      x: x + 0.9, y: y + 0.15, w: 4.8, h: 0.4,
      fontSize: 14, bold: true, color: DGRAY, fontFace: "Calibri"
    });
    sl.addText(item.desc, {
      x: x + 0.9, y: y + 0.6, w: 4.8, h: 0.6,
      fontSize: 11, color: MGRAY, fontFace: "Calibri"
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 3 — Project Overview
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: WHITE };
  addSectionLabel(sl, "01 / Overview");
  addSlideTitle(sl, "Project Overview", "What this dashboard solves and who it serves");

  // Problem box
  sl.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.55, w: 5.7, h: 2.4,
    fill: { color: "FFF8E1" }, line: { color: AMBER }
  });
  sl.addText("The Problem", {
    x: 0.7, y: 1.7, w: 5.3, h: 0.35,
    fontSize: 13, bold: true, color: AMBER, fontFace: "Calibri"
  });
  sl.addText([
    { text: "E-commerce businesses generate thousands of orders daily but lack tools to turn raw data into decisions.\n", options: { breakLine: false } },
    { text: "Without analytics, they miss revenue opportunities, overlook churning customers, and cannot identify their best-performing products.", options: {} }
  ], {
    x: 0.7, y: 2.1, w: 5.3, h: 1.7,
    fontSize: 11, color: DGRAY, fontFace: "Calibri"
  });

  // Solution box
  sl.addShape(pres.shapes.RECTANGLE, {
    x: 7.0, y: 1.55, w: 5.7, h: 2.4,
    fill: { color: "E8F5E9" }, line: { color: TEAL }
  });
  sl.addText("Our Solution", {
    x: 7.2, y: 1.7, w: 5.3, h: 0.35,
    fontSize: 13, bold: true, color: TEAL, fontFace: "Calibri"
  });
  sl.addText([
    { text: "A Flask-powered web dashboard with five analytical views:\n\n", options: { breakLine: false } },
    { text: "• Real-time KPI monitoring\n• Sales trend analysis\n• RFM customer segmentation\n• Product performance tables\n• One-click CSV report downloads", options: {} }
  ], {
    x: 7.2, y: 2.1, w: 5.3, h: 1.7,
    fontSize: 11, color: DGRAY, fontFace: "Calibri"
  });

  // Deliverables
  sl.addText("Final Deliverables", {
    x: 0.5, y: 4.15, w: 12.3, h: 0.35,
    fontSize: 13, bold: true, color: DGRAY, fontFace: "Calibri"
  });

  const dels = [
    { icon: "📁", label: "Source Code",     desc: "GitHub repo with full documentation" },
    { icon: "🖥",  label: "Web Application", desc: "Locally hosted interactive dashboard" },
    { icon: "📋",  label: "Documentation",  desc: "Methodology report & user guide" },
    { icon: "🎤",  label: "Presentation",   desc: "Demo + insights + tech decisions" },
  ];
  dels.forEach((d, i) => {
    const x = 0.5 + i * 3.2;
    sl.addShape(pres.shapes.RECTANGLE, {
      x, y: 4.6, w: 3.0, h: 1.8,
      fill: { color: LGRAY }, line: { color: BORDER }
    });
    sl.addText(d.icon, { x, y: 4.7, w: 3.0, h: 0.55, fontSize: 26, align: "center" });
    sl.addText(d.label, { x, y: 5.28, w: 3.0, h: 0.3, fontSize: 12, bold: true, color: DGRAY, align: "center", fontFace: "Calibri" });
    sl.addText(d.desc,  { x, y: 5.6,  w: 3.0, h: 0.6, fontSize: 9,  color: MGRAY, align: "center", fontFace: "Calibri" });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 4 — Data & Methodology
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: WHITE };
  addSectionLabel(sl, "02 / Methodology");
  addSlideTitle(sl, "Data & Analytics Methodology", "How the dataset was designed and processed");

  // Dataset stats row
  const stats = [
    { val: "5,000",  label: "Simulated Orders", color: BLUE  },
    { val: "12",     label: "Product SKUs",      color: TEAL  },
    { val: "9",      label: "Indian Regions",    color: AMBER },
    { val: "1,847",  label: "Unique Customers",  color: RED   },
  ];
  stats.forEach((s, i) => {
    const x = 0.5 + i * 3.2;
    sl.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.55, w: 3.0, h: 1.2,
      fill: { color: LGRAY }, line: { color: BORDER }
    });
    sl.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.55, w: 3.0, h: 0.06,
      fill: { color: s.color }, line: { color: s.color }
    });
    sl.addText(s.val, {
      x, y: 1.65, w: 3.0, h: 0.55,
      fontSize: 28, bold: true, color: s.color, align: "center", fontFace: "Calibri"
    });
    sl.addText(s.label, {
      x, y: 2.2, w: 3.0, h: 0.3,
      fontSize: 10, color: MGRAY, align: "center", fontFace: "Calibri"
    });
  });

  // Pipeline
  sl.addText("Analytics Pipeline", {
    x: 0.5, y: 3.0, w: 6, h: 0.35,
    fontSize: 13, bold: true, color: DGRAY, fontFace: "Calibri"
  });

  const steps = ["Data\nGeneration", "Pandas\nProcessing", "Flask\nAPI", "Chart.js\nRendering"];
  steps.forEach((s, i) => {
    const x = 0.5 + i * 3.0;
    sl.addShape(pres.shapes.RECTANGLE, {
      x, y: 3.45, w: 2.5, h: 0.9,
      fill: { color: BLUE }, line: { color: BLUE }
    });
    sl.addText(s, {
      x, y: 3.45, w: 2.5, h: 0.9,
      fontSize: 11, bold: true, color: WHITE, align: "center", valign: "middle", fontFace: "Calibri"
    });
    if (i < 3) {
      sl.addText("→", {
        x: x + 2.5, y: 3.6, w: 0.5, h: 0.55,
        fontSize: 18, bold: true, color: BLUE, align: "center"
      });
    }
  });

  // RFM
  sl.addText("RFM Segmentation", {
    x: 6.8, y: 3.0, w: 6, h: 0.35,
    fontSize: 13, bold: true, color: DGRAY, fontFace: "Calibri"
  });

  const segs = [
    { label: "Champions",  col: "4472C4" },
    { label: "Loyal",      col: "00897B" },
    { label: "Potential",  col: "F57F17" },
    { label: "At Risk",    col: "E53935" },
    { label: "Lost",       col: "888888" },
  ];
  segs.forEach((s, i) => {
    const x = 6.8 + (i % 3) * 2.1;
    const y = 3.45 + Math.floor(i / 3) * 0.65;
    sl.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 1.9, h: 0.5,
      fill: { color: s.col }, line: { color: s.col }
    });
    sl.addText(s.label, {
      x, y, w: 1.9, h: 0.5,
      fontSize: 10, bold: true, color: WHITE, align: "center", valign: "middle", fontFace: "Calibri"
    });
  });

  // Categories list
  sl.addText("Product Categories: Electronics  ·  Fashion  ·  Home & Kitchen  ·  Beauty  ·  Sports  ·  Books", {
    x: 0.5, y: 6.7, w: 12.3, h: 0.35,
    fontSize: 10, color: MGRAY, align: "center", fontFace: "Calibri"
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 5 — Key Insights
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: WHITE };
  addSectionLabel(sl, "03 / Insights");
  addSlideTitle(sl, "Key Insights Discovered", "Data-driven findings from the analytics engine");

  const insights = [
    {
      icon: "📈", color: BLUE,
      title: "Revenue Patterns",
      points: ["Peak orders: 7 PM – 9 PM daily", "Weekends drive 23% more orders", "Q4 shows ~18% seasonal uplift"]
    },
    {
      icon: "👥", color: TEAL,
      title: "Customer Behaviour",
      points: ["68% revenue from returning customers", "Champions segment = 45% of revenue", "Maharashtra + Karnataka = 36% of sales"]
    },
    {
      icon: "📦", color: AMBER,
      title: "Product Performance",
      points: ["Wireless Earbuds = #1 revenue product", "Beauty has highest profit margin (62%)", "Electronics drives volume, Fashion drives AOV"]
    },
    {
      icon: "📣", color: RED,
      title: "Channel Effectiveness",
      points: ["Organic Search = 38% of revenue", "Email = highest avg basket size", "Paid Ads high volume, lower AOV"]
    },
  ];

  insights.forEach((ins, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.5 + col * 6.4;
    const y = 1.55 + row * 2.7;

    sl.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 6.0, h: 2.5,
      fill: { color: LGRAY }, line: { color: BORDER }
    });
    sl.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 0.08, h: 2.5,
      fill: { color: ins.color }, line: { color: ins.color }
    });
    sl.addText(ins.icon, { x: x + 0.2, y: y + 0.15, w: 0.55, h: 0.55, fontSize: 22, align: "center" });
    sl.addText(ins.title, {
      x: x + 0.85, y: y + 0.15, w: 5.0, h: 0.4,
      fontSize: 14, bold: true, color: ins.color, fontFace: "Calibri"
    });
    ins.points.forEach((pt, pi) => {
      sl.addText("• " + pt, {
        x: x + 0.85, y: y + 0.65 + pi * 0.55, w: 5.0, h: 0.45,
        fontSize: 11, color: DGRAY, fontFace: "Calibri"
      });
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 6 — Dashboard Walkthrough
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: WHITE };
  addSectionLabel(sl, "04 / Demo");
  addSlideTitle(sl, "Dashboard Walkthrough", "Five analytical views built into the application");

  const pages = [
    { icon: "🏠", name: "Overview",        desc: "KPIs, revenue trend, category donut, hour heatmap", color: BLUE  },
    { icon: "📈", name: "Sales Trends",    desc: "Revenue vs target, channel mix, day-of-week patterns", color: TEAL  },
    { icon: "👥", name: "Customers",       desc: "RFM segments, regional bars, new vs returning chart",  color: AMBER },
    { icon: "📦", name: "Products",        desc: "Performance table with stock badges, scatter + bars",  color: RED   },
    { icon: "📄", name: "Reports",         desc: "One-click CSV downloads for 4 report types",           color: NAVY  },
  ];

  pages.forEach((p, i) => {
    const x = 0.5 + (i % 3) * 4.2;
    const y = i < 3 ? 1.6 : 4.2;
    sl.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 3.9, h: 2.4,
      fill: { color: LGRAY }, line: { color: BORDER }
    });
    sl.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 3.9, h: 0.08,
      fill: { color: p.color }, line: { color: p.color }
    });
    sl.addText(p.icon, { x, y: y + 0.15, w: 3.9, h: 0.65, fontSize: 28, align: "center" });
    sl.addText(p.name, {
      x, y: y + 0.85, w: 3.9, h: 0.4,
      fontSize: 14, bold: true, color: p.color, align: "center", fontFace: "Calibri"
    });
    sl.addText(p.desc, {
      x: x + 0.15, y: y + 1.3, w: 3.6, h: 0.9,
      fontSize: 10, color: MGRAY, align: "center", fontFace: "Calibri"
    });
  });

  sl.addText("All views update dynamically with the 7d / 30d / 90d / 1y time range filter", {
    x: 0.5, y: 6.9, w: 12.3, h: 0.3,
    fontSize: 10, color: MGRAY, align: "center", italic: true, fontFace: "Calibri"
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 7 — Tech Stack
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: WHITE };
  addSectionLabel(sl, "05 / Technical");
  addSlideTitle(sl, "Technical Architecture", "Stack decisions and deployment options");

  // Architecture diagram
  const layers = [
    { label: "Browser (HTML · CSS · JavaScript)",  sub: "Chart.js 4.4  ·  Vanilla JS  ·  REST API fetch", color: BLUE  },
    { label: "Flask Application (Python 3.11)",     sub: "11 REST API endpoints  ·  CSV report downloads",  color: TEAL  },
    { label: "Analytics Engine (Pandas · NumPy)",   sub: "KPIs · RFM · Trend · Heatmap · Segmentation",    color: AMBER },
    { label: "Data Layer (CSV — 5,000 orders)",     sub: "Generated via generate_data.py · 16 fields",     color: NAVY  },
  ];

  layers.forEach((l, i) => {
    const y = 1.55 + i * 1.18;
    sl.addShape(pres.shapes.RECTANGLE, {
      x: 1.5, y, w: 7.5, h: 1.0,
      fill: { color: LGRAY }, line: { color: BORDER }
    });
    sl.addShape(pres.shapes.RECTANGLE, {
      x: 1.5, y, w: 0.1, h: 1.0,
      fill: { color: l.color }, line: { color: l.color }
    });
    sl.addText(l.label, {
      x: 1.75, y: y + 0.12, w: 7.0, h: 0.38,
      fontSize: 13, bold: true, color: DGRAY, fontFace: "Calibri"
    });
    sl.addText(l.sub, {
      x: 1.75, y: y + 0.52, w: 7.0, h: 0.3,
      fontSize: 10, color: MGRAY, fontFace: "Calibri"
    });
    if (i < 3) {
      sl.addText("↕", {
        x: 4.9, y: y + 1.0, w: 0.8, h: 0.2,
        fontSize: 12, color: BLUE, align: "center", bold: true
      });
    }
  });

  // Deployment options
  sl.addText("Cloud Deployment Options", {
    x: 9.5, y: 1.55, w: 3.5, h: 0.35,
    fontSize: 12, bold: true, color: DGRAY, fontFace: "Calibri"
  });

  const clouds = [
    { label: "Render.com", detail: "Free tier · Auto-deploy from GitHub", color: BLUE  },
    { label: "AWS EC2",    detail: "Gunicorn + Nginx · Production grade",  color: AMBER },
    { label: "Docker",     detail: "Containerised · Portable deployment",  color: TEAL  },
  ];
  clouds.forEach((c, i) => {
    const y = 2.0 + i * 1.35;
    sl.addShape(pres.shapes.RECTANGLE, {
      x: 9.5, y, w: 3.4, h: 1.1,
      fill: { color: LGRAY }, line: { color: c.color }
    });
    sl.addText(c.label, {
      x: 9.7, y: y + 0.1, w: 3.0, h: 0.35,
      fontSize: 12, bold: true, color: c.color, fontFace: "Calibri"
    });
    sl.addText(c.detail, {
      x: 9.7, y: y + 0.48, w: 3.0, h: 0.45,
      fontSize: 10, color: MGRAY, fontFace: "Calibri"
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 8 — Conclusion
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: NAVY };

  sl.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.12, h: 7.5,
    fill: { color: TEAL }, line: { color: TEAL }
  });

  sl.addText("06", {
    x: 0.5, y: 0.8, w: 3, h: 1.2,
    fontSize: 72, bold: true, color: BLUE, fontFace: "Calibri"
  });
  sl.addText("Conclusion &\nFuture Roadmap", {
    x: 0.5, y: 1.8, w: 12, h: 1.0,
    fontSize: 32, bold: true, color: WHITE, fontFace: "Calibri"
  });

  const achieved = [
    "✅  5,000-order simulated e-commerce dataset with realistic distributions",
    "✅  Full-stack Python/Flask application with 11 REST API endpoints",
    "✅  5 interactive dashboard sections powered by Chart.js",
    "✅  RFM customer segmentation implemented in pure Pandas",
    "✅  One-click CSV report downloads for 4 report types",
    "✅  Cloud deployment guide for Render, AWS EC2, and Docker",
  ];
  achieved.forEach((a, i) => {
    sl.addText(a, {
      x: 0.5, y: 3.1 + i * 0.52, w: 7.0, h: 0.44,
      fontSize: 11, color: "CCCCCC", fontFace: "Calibri"
    });
  });

  // Future
  sl.addText("Future Enhancements", {
    x: 8.2, y: 3.0, w: 4.8, h: 0.4,
    fontSize: 13, bold: true, color: TEAL, fontFace: "Calibri"
  });
  const future = ["ML Revenue Forecasting", "PostgreSQL Database", "Email Scheduled Reports", "Mobile PWA Support", "Auth & Role Management"];
  future.forEach((f, i) => {
    sl.addText("→ " + f, {
      x: 8.2, y: 3.5 + i * 0.52, w: 4.8, h: 0.44,
      fontSize: 11, color: "AAAAAA", fontFace: "Calibri"
    });
  });

  sl.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 6.5, w: 12.3, h: 0.03,
    fill: { color: BORDER }, line: { color: BORDER }
  });
  sl.addText("TCS Industry Project  ·  Data Analytics  ·  Copyright © 2025 Tata Consultancy Services Limited", {
    x: 0.5, y: 6.6, w: 12.3, h: 0.3,
    fontSize: 9, color: "666666", align: "center", fontFace: "Calibri"
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Write file
// ─────────────────────────────────────────────────────────────────────────────
const outPath = path.join(__dirname, "E-Commerce_Sales_Insights_Presentation.pptx");
pres.writeFile({ fileName: outPath })
  .then(() => console.log("✅  Presentation saved:", outPath))
  .catch(err => console.error("❌  Error:", err));
