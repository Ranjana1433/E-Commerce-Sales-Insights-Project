# E-Commerce Sales Insights Dashboard
### TCS Industry Project — Data Analytics (90 Hours)

---

## Project Overview

A fully functional, locally-hosted web application providing interactive analytics insights and downloadable reports for a simulated e-commerce business. Built with Python (Flask + Pandas) on the backend and Chart.js on the frontend.

---

## Quick Start (5 minutes)

### Prerequisites
- Python 3.8+
- pip

### Step 1 — Install dependencies
```bash
pip install -r requirements.txt
```

### Step 2 — Generate the dataset
```bash
python scripts/generate_data.py
```
This creates `data/ecommerce_orders.csv` with 5,000 simulated orders.

### Step 3 — Run the application
```bash
python app/app.py
```

### Step 4 — Open the dashboard
Open your browser and go to: **http://localhost:5000**

---

## Project Structure

```
ecommerce_project/
│
├── app/                        # Flask web application
│   ├── app.py                  # Main Flask app + API routes
│   ├── templates/
│   │   └── index.html          # Dashboard HTML template
│   └── static/
│       ├── css/style.css       # Dashboard stylesheet
│       └── js/dashboard.js     # Chart.js rendering + API calls
│
├── scripts/
│   ├── generate_data.py        # Simulated dataset generator
│   └── analytics.py            # Data processing & aggregation engine
│
├── data/
│   └── ecommerce_orders.csv    # Generated dataset (5,000 orders)
│
├── docs/
│   └── project_documentation.md
│
├── requirements.txt
└── README.md
```

---

## Features

### Dashboard Pages

| Page | Features |
|------|----------|
| **Overview** | 6 KPI cards, Revenue Trend (line), Category Donut, Orders by Hour, Top Products |
| **Sales Trends** | Revenue vs Target bar/line combo, Channel Revenue pie, Day-of-Week bar |
| **Customers** | RFM Segmentation donut, Region progress bars, New vs Returning stacked bar |
| **Products** | Full product table with stock badges, Revenue vs Units scatter, Category share |
| **Reports** | One-click CSV download for Sales, Customers, Products, Full Dataset |

### Time Range Filters
All charts update dynamically for: `7 Days | 30 Days | 90 Days | 1 Year`

### Downloadable Reports
- **Sales Summary** — Daily revenue, orders, AOV, profit
- **Customer Report** — LTV, order history, region, channel per customer
- **Product Report** — Units sold, revenue, profit margin per product
- **Full Dataset** — Complete raw orders CSV

---

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/kpis?period=30d` | Revenue, orders, AOV, margin, etc. |
| `GET /api/revenue_trend` | Labels + revenue array for trend chart |
| `GET /api/category` | Revenue by product category |
| `GET /api/orders_by_hour` | Order count per hour |
| `GET /api/top_products` | Top 8 products by revenue |
| `GET /api/channel` | Revenue by marketing channel |
| `GET /api/region` | Revenue by geographic region |
| `GET /api/segments` | RFM customer segment counts |
| `GET /api/new_vs_returning` | Monthly new vs returning customer data |
| `GET /api/product_table` | Full product performance table |
| `GET /api/dow_heatmap` | Average orders by day of week |
| `GET /api/report/sales` | Download sales CSV |
| `GET /api/report/customers` | Download customers CSV |
| `GET /api/report/products` | Download products CSV |
| `GET /api/report/full` | Download full dataset CSV |

---

## Dataset Schema

| Column | Type | Description |
|--------|------|-------------|
| order_id | string | Unique order identifier |
| customer_id | string | Customer identifier |
| product_name | string | Product name |
| category | string | Product category |
| quantity | int | Units ordered |
| unit_price | float | Price per unit (₹) |
| discount_pct | float | Discount percentage applied |
| revenue | float | Final order revenue after discount |
| profit | float | Revenue minus cost |
| order_date | date | Date of order |
| order_hour | int | Hour of order (0–23) |
| region | string | Customer geographic region |
| channel | string | Acquisition channel |
| payment_method | string | Payment method |
| order_status | string | Delivered / Returned / Cancelled |
| rating | float | Customer rating (1–5, Delivered only) |

---

## Cloud Deployment Guide

### Option A — Render.com (Free tier)
1. Push code to GitHub
2. Create new Web Service on render.com
3. Build command: `pip install -r requirements.txt && python scripts/generate_data.py`
4. Start command: `gunicorn app.app:app`

### Option B — AWS EC2
```bash
# On EC2 instance
sudo apt update && sudo apt install python3-pip -y
git clone <your-repo>
cd ecommerce_project
pip3 install -r requirements.txt gunicorn
python3 scripts/generate_data.py
gunicorn -w 4 -b 0.0.0.0:80 app.app:app
```

### Option C — Docker
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY . .
RUN pip install -r requirements.txt
RUN python scripts/generate_data.py
EXPOSE 5000
CMD ["python", "app/app.py"]
```

---

## Technologies Used

| Layer | Technology |
|-------|-----------|
| Backend | Python 3.11, Flask 3.0 |
| Data Processing | Pandas, NumPy |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Charts | Chart.js 4.4 |
| Data Format | CSV (simulated e-commerce dataset) |

---

## Author
**TCS Industry Project | Data Analytics Track**  
Copyright © 2025 Tata Consultancy Services Limited
