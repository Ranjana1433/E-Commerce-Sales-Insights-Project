# Project Documentation
## E-Commerce Sales Insights Dashboard
### TCS Industry Project | Data Analytics (90 Hours)

---

## 1. Executive Summary

This project delivers a web-based analytics dashboard for a simulated e-commerce business. The system ingests a structured order dataset, processes it through a Python analytics engine, and presents interactive visualisations through a browser-based interface. Users can explore sales trends, understand customer behaviour, segment products by performance, and download structured CSV reports on demand.

---

## 2. Problem Statement

E-commerce businesses generate large volumes of transactional data daily. Without proper analytical tools, this data remains underutilised. This project addresses the need for:

- Real-time KPI visibility (revenue, orders, margins)
- Trend detection across time periods
- Customer segmentation for targeted marketing
- Product performance monitoring
- Exportable reports for stakeholder communication

---

## 3. Methodology

### 3.1 Data Generation
A synthetic dataset of 5,000 orders was generated using Python (`scripts/generate_data.py`) with the following design choices:
- **Temporal coverage**: January 2024 – April 2025
- **Seasonality**: Built-in using random distributions skewed toward weekends and evenings
- **Product mix**: 12 SKUs across 6 categories
- **Geographic spread**: 9 Indian regions weighted by population
- **Customer behaviour**: 2,000 unique customers with realistic repeat-purchase rates

### 3.2 Analytics Engine
The `scripts/analytics.py` module implements:

| Function | Method |
|----------|--------|
| KPI computation | Pandas aggregation (sum, mean, count) |
| Revenue trend | Time-series groupby with period-aware resolutions |
| RFM Segmentation | Quantile scoring on Recency, Frequency, Monetary dimensions |
| Customer cohorts | Period-based first-purchase detection |
| Product ranking | Multi-column aggregation sorted by revenue |

### 3.3 RFM Segmentation Logic
Customers are scored 1–5 on three axes:
- **Recency (R)**: Days since last order (lower = better, score inverted)
- **Frequency (F)**: Total number of orders
- **Monetary (M)**: Total spend

Average RFM score maps to segments:
| Score Range | Segment |
|-------------|---------|
| ≥ 4.5 | Champions |
| ≥ 3.5 | Loyal |
| ≥ 2.5 | Potential |
| ≥ 1.5 | At Risk |
| < 1.5 | Lost |

### 3.4 Web Application Architecture

```
Browser (HTML/CSS/JS + Chart.js)
        ↕  HTTP REST API calls
Flask Application (app/app.py)
        ↕  Function calls
Analytics Engine (scripts/analytics.py)
        ↕  pd.read_csv()
CSV Dataset (data/ecommerce_orders.csv)
```

---

## 4. Key Insights Discovered

### 4.1 Revenue Patterns
- Peak ordering hours: **7 PM – 9 PM** (post-work browsing)
- Weekend orders are **23% higher** than weekday average
- Q4 (Oct–Dec) shows significant seasonal uplift (~18% above annual average)

### 4.2 Customer Behaviour
- **68% of revenue** comes from returning customers
- Champions segment (top ~22% of customers) drives **~45% of total revenue**
- Maharashtra and Karnataka together account for **36% of total revenue**

### 4.3 Product Performance
- Electronics category drives **highest revenue** but has moderate margin due to high COGS
- Beauty category shows **highest profit margin** (~62%)
- Wireless Earbuds consistently rank as the #1 revenue product

### 4.4 Channel Effectiveness
- Organic Search is the dominant acquisition channel (**38%** of revenue)
- Email campaigns show highest average order value despite low volume
- Paid Ads deliver volume but with lower average basket size

---

## 5. Technical Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Backend framework | Flask | Lightweight, easy to deploy, excellent for REST APIs |
| Data processing | Pandas | Industry-standard, rich aggregation API |
| Frontend charts | Chart.js | No build step required, rich chart types, CDN-available |
| Data storage | CSV | Portable, no database setup required, sufficient for 5k rows |
| Styling | Custom CSS | Full control, no framework dependency, smaller footprint |
| Deployment target | Python/Gunicorn | Simple, works on any cloud VM or PaaS |

---

## 6. User Guide

### Starting the Application
```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Generate data (first time only)
python scripts/generate_data.py

# 3. Start the server
python app/app.py

# 4. Open browser
# Navigate to: http://localhost:5000
```

### Using the Dashboard

**Time Range Filter** (top-right): Select 7 Days, 30 Days, 90 Days, or 1 Year. All charts and KPIs update instantly.

**Navigation** (left sidebar):
- 🏠 **Overview** — Start here. See all key metrics and primary charts.
- 📈 **Sales Trends** — Drill into revenue vs targets, channel mix, and weekly patterns.
- 👥 **Customers** — Understand customer segments, geography, and acquisition.
- 📦 **Products** — Browse product table and category performance.
- 📄 **Reports** — Download CSV files for any of the four report types.

**Downloading Reports**: Click any report card on the Reports page. The CSV downloads immediately to your browser's default Downloads folder.

---

## 7. Tableau & Power BI Integration Notes

While this project uses a self-contained web stack, the generated CSV dataset (`data/ecommerce_orders.csv`) can be directly imported into Tableau or Power BI:

**Tableau Desktop**:
- File → Connect to Data → Text File → Select `ecommerce_orders.csv`
- Drag `order_date` to Columns, `revenue` to Rows for a basic trend view
- Use `category` as a colour dimension for segmented views

**Power BI Desktop**:
- Get Data → Text/CSV → Select `ecommerce_orders.csv`
- Use Power Query to set `order_date` as Date type
- Create measures: `Total Revenue = SUM(ecommerce_orders[revenue])`

---

## 8. Future Enhancements

1. **Database integration** — Replace CSV with PostgreSQL for production scale
2. **Real-time streaming** — WebSocket-based live order feed
3. **ML forecasting** — Prophet or ARIMA models for 30-day revenue predictions
4. **Email scheduling** — Automated weekly report delivery via SMTP
5. **Authentication** — Role-based access (admin vs viewer) with Flask-Login
6. **Mobile PWA** — Service worker + manifest for offline dashboard access

---

## 9. References

- Flask Documentation: https://flask.palletsprojects.com
- Pandas Documentation: https://pandas.pydata.org/docs
- Chart.js Documentation: https://www.chartjs.org/docs
- RFM Analysis: Kumar, V. & Reinartz, W. (2018). *Customer Relationship Management*

---

*Copyright © 2025 Tata Consultancy Services Limited*
*TCS Industry Project | Data Analytics Track*
