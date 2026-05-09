"""
E-Commerce Sales Insights - Analytics Engine
=============================================
Processes raw orders data and produces aggregated metrics
for the dashboard API endpoints.
Author: TCS Industry Project
"""

import pandas as pd
import numpy as np
import json
import os

DATA_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
CSV_PATH = os.path.join(DATA_DIR, "ecommerce_orders.csv")

# ─────────────────────────────────────────────────────────────────────────────
def load_data() -> pd.DataFrame:
    """Load and parse the orders CSV."""
    df = pd.read_csv(CSV_PATH, parse_dates=["order_date"])
    df["order_date"] = pd.to_datetime(df["order_date"])
    return df


def filter_period(df: pd.DataFrame, period: str) -> pd.DataFrame:
    """Return rows within the requested time window (7d / 30d / 90d / 1y)."""
    today = df["order_date"].max()
    mapping = {"7d": 7, "30d": 30, "90d": 90, "1y": 365}
    days = mapping.get(period, 30)
    cutoff = today - pd.Timedelta(days=days)
    return df[df["order_date"] >= cutoff].copy()


# ── KPIs ─────────────────────────────────────────────────────────────────────
def compute_kpis(df: pd.DataFrame) -> dict:
    delivered = df[df["order_status"] == "Delivered"]
    total_rev  = round(float(df["revenue"].sum()), 2)
    total_ord  = int(len(df))
    avg_order  = round(float(df["revenue"].mean()), 2)
    unique_cust = int(df["customer_id"].nunique())
    profit_margin = round(float(df["profit"].sum() / df["revenue"].sum() * 100), 2)
    return_rate = round(float((df["order_status"] == "Returned").mean() * 100), 2)
    avg_rating  = round(float(delivered["rating"].dropna().mean()), 2)

    return {
        "total_revenue":   total_rev,
        "total_orders":    total_ord,
        "avg_order_value": avg_order,
        "unique_customers": unique_cust,
        "profit_margin":   profit_margin,
        "return_rate":     return_rate,
        "avg_rating":      avg_rating,
    }


# ── Revenue Trend ─────────────────────────────────────────────────────────────
def revenue_trend(df: pd.DataFrame, period: str) -> dict:
    if period == "7d":
        grp = df.groupby("order_date")["revenue"].sum().reset_index()
        grp["label"] = grp["order_date"].dt.strftime("%d %b")
    elif period == "30d":
        grp = df.groupby("order_date")["revenue"].sum().reset_index()
        grp["label"] = grp["order_date"].dt.strftime("%d %b")
    elif period == "90d":
        df2 = df.copy()
        df2["week"] = df2["order_date"].dt.to_period("W").apply(lambda r: r.start_time)
        grp = df2.groupby("week")["revenue"].sum().reset_index()
        grp["label"] = grp["week"].dt.strftime("W%U %b")
    else:
        df2 = df.copy()
        df2["month"] = df2["order_date"].dt.to_period("M").apply(lambda r: r.start_time)
        grp = df2.groupby("month")["revenue"].sum().reset_index()
        grp["label"] = grp["month"].dt.strftime("%b '%y")

    col = "week" if period == "90d" else ("month" if period == "1y" else "order_date")
    return {
        "labels": grp["label"].tolist(),
        "revenue": [round(v, 2) for v in grp["revenue"].tolist()],
    }


# ── Category Breakdown ────────────────────────────────────────────────────────
def category_breakdown(df: pd.DataFrame) -> dict:
    grp = df.groupby("category")["revenue"].sum().sort_values(ascending=False)
    total = grp.sum()
    return {
        "labels": grp.index.tolist(),
        "values": [round(v, 2) for v in grp.values.tolist()],
        "pct":    [round(v / total * 100, 1) for v in grp.values.tolist()],
    }


# ── Orders by Hour ────────────────────────────────────────────────────────────
def orders_by_hour(df: pd.DataFrame) -> dict:
    grp = df.groupby("order_hour").size().reindex(range(24), fill_value=0)
    return {"labels": [f"{h}h" for h in range(24)], "values": grp.tolist()}


# ── Top Products ──────────────────────────────────────────────────────────────
def top_products(df: pd.DataFrame, n: int = 8) -> dict:
    grp = (df.groupby("product_name")
             .agg(revenue=("revenue", "sum"), units=("quantity", "sum"))
             .sort_values("revenue", ascending=False)
             .head(n))
    return {
        "labels":  grp.index.tolist(),
        "revenue": [round(v, 2) for v in grp["revenue"].tolist()],
        "units":   grp["units"].tolist(),
    }


# ── Channel Revenue ───────────────────────────────────────────────────────────
def channel_revenue(df: pd.DataFrame) -> dict:
    grp = df.groupby("channel")["revenue"].sum().sort_values(ascending=False)
    return {"labels": grp.index.tolist(), "values": [round(v, 2) for v in grp.values.tolist()]}


# ── Region Revenue ────────────────────────────────────────────────────────────
def region_revenue(df: pd.DataFrame) -> dict:
    grp = df.groupby("region")["revenue"].sum().sort_values(ascending=False).head(8)
    return {"labels": grp.index.tolist(), "values": [round(v, 2) for v in grp.values.tolist()]}


# ── Customer Segments (simple RFM) ────────────────────────────────────────────
def customer_segments(df: pd.DataFrame) -> dict:
    today = df["order_date"].max()
    rfm = (df.groupby("customer_id")
             .agg(
                 recency=("order_date", lambda x: (today - x.max()).days),
                 frequency=("order_id", "count"),
                 monetary=("revenue", "sum"),
             )
             .reset_index())

    rfm["r_score"] = pd.qcut(rfm["recency"],   q=5, labels=[5, 4, 3, 2, 1]).astype(int)
    rfm["f_score"] = pd.qcut(rfm["frequency"], q=5, labels=[1, 2, 3, 4, 5]).astype(int)
    rfm["m_score"] = pd.qcut(rfm["monetary"],  q=5, labels=[1, 2, 3, 4, 5]).astype(int)
    rfm["rfm_avg"] = (rfm["r_score"] + rfm["f_score"] + rfm["m_score"]) / 3

    def segment(row):
        s = row["rfm_avg"]
        if s >= 4.5:   return "Champions"
        elif s >= 3.5: return "Loyal"
        elif s >= 2.5: return "Potential"
        elif s >= 1.5: return "At Risk"
        else:          return "Lost"

    rfm["segment"] = rfm.apply(segment, axis=1)
    seg_counts = rfm["segment"].value_counts()
    return {"labels": seg_counts.index.tolist(), "values": seg_counts.tolist()}


# ── Monthly New vs Returning ──────────────────────────────────────────────────
def new_vs_returning(df: pd.DataFrame) -> dict:
    df2 = df.copy()
    df2["ym"] = df2["order_date"].dt.to_period("M")
    first_purchase = df2.groupby("customer_id")["ym"].min().rename("first_month")
    df2 = df2.join(first_purchase, on="customer_id")
    df2["cust_type"] = np.where(df2["ym"] == df2["first_month"], "New", "Returning")
    grp = df2.groupby(["ym", "cust_type"]).size().unstack(fill_value=0)
    grp.index = grp.index.astype(str)
    labels = grp.index.tolist()[-12:]
    return {
        "labels":     labels,
        "new":        grp.get("New", pd.Series(0, index=grp.index)).tolist()[-12:],
        "returning":  grp.get("Returning", pd.Series(0, index=grp.index)).tolist()[-12:],
    }


# ── Product Table ─────────────────────────────────────────────────────────────
def product_table(df: pd.DataFrame) -> list:
    delivered = df[df["order_status"] == "Delivered"]
    grp = (df.groupby(["product_id", "product_name", "category"])
             .agg(units=("quantity", "sum"), revenue=("revenue", "sum"))
             .reset_index())
    ratings = (delivered.groupby("product_name")["rating"].mean().round(1))
    grp["rating"] = grp["product_name"].map(ratings)
    grp = grp.sort_values("revenue", ascending=False).reset_index(drop=True)
    records = []
    for i, row in grp.iterrows():
        # Simulate stock levels
        stock = max(0, int(np.random.normal(150, 80)))
        status = "In Stock" if stock > 80 else ("Low Stock" if stock > 0 else "Out of Stock")
        records.append({
            "rank":     i + 1,
            "product":  row["product_name"],
            "category": row["category"],
            "units":    int(row["units"]),
            "revenue":  round(float(row["revenue"]), 2),
            "rating":   float(row["rating"]) if not pd.isna(row["rating"]) else None,
            "stock":    stock,
            "status":   status,
        })
    return records


# ── Day-of-Week Heatmap ───────────────────────────────────────────────────────
def dow_heatmap(df: pd.DataFrame) -> dict:
    df2 = df.copy()
    df2["dow"] = df2["order_date"].dt.dayofweek   # 0=Mon
    df2["week"] = df2["order_date"].dt.isocalendar().week.astype(int)
    grp = df2.groupby(["week", "dow"]).size().unstack(fill_value=0)
    # Return average orders per dow
    avg = grp.mean(axis=0).reindex(range(7), fill_value=0).round(1).tolist()
    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    return {"labels": days, "values": avg}


# ── Report CSV generators ─────────────────────────────────────────────────────
def sales_report_csv(df: pd.DataFrame) -> str:
    grp = df.groupby("order_date").agg(
        orders=("order_id", "count"),
        revenue=("revenue", "sum"),
        profit=("profit", "sum"),
    ).reset_index()
    grp["aov"] = (grp["revenue"] / grp["orders"]).round(2)
    grp["revenue"] = grp["revenue"].round(2)
    grp["profit"]  = grp["profit"].round(2)
    return grp.to_csv(index=False)


def customer_report_csv(df: pd.DataFrame) -> str:
    today = df["order_date"].max()
    rfm = (df.groupby("customer_id")
             .agg(
                 total_orders=("order_id", "count"),
                 total_revenue=("revenue", "sum"),
                 first_order=("order_date", "min"),
                 last_order=("order_date", "max"),
                 region=("region", "first"),
                 channel=("channel", "first"),
             )
             .reset_index())
    rfm["avg_order_value"] = (rfm["total_revenue"] / rfm["total_orders"]).round(2)
    rfm["total_revenue"]   = rfm["total_revenue"].round(2)
    return rfm.to_csv(index=False)


def product_report_csv(df: pd.DataFrame) -> str:
    grp = (df.groupby(["product_id", "product_name", "category"])
             .agg(
                 total_units=("quantity", "sum"),
                 total_revenue=("revenue", "sum"),
                 total_profit=("profit", "sum"),
                 avg_discount=("discount_pct", "mean"),
             )
             .reset_index())
    grp["avg_discount"]   = grp["avg_discount"].round(1)
    grp["total_revenue"]  = grp["total_revenue"].round(2)
    grp["total_profit"]   = grp["total_profit"].round(2)
    grp["profit_margin%"] = (grp["total_profit"] / grp["total_revenue"] * 100).round(1)
    return grp.sort_values("total_revenue", ascending=False).to_csv(index=False)


if __name__ == "__main__":
    df = load_data()
    print("KPIs (full dataset):")
    print(json.dumps(compute_kpis(df), indent=2))
