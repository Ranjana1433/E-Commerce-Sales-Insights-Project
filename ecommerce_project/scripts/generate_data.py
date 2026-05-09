"""
E-Commerce Sales Insights - Data Generation Script
===================================================
Generates a realistic simulated e-commerce dataset for analysis.
Author: TCS Industry Project
"""

import pandas as pd
import numpy as np
import random
import os
from datetime import datetime, timedelta

# Set seed for reproducibility
np.random.seed(42)
random.seed(42)

# ── Configuration ────────────────────────────────────────────────────────────
NUM_ORDERS = 5000
START_DATE = datetime(2024, 1, 1)
END_DATE   = datetime(2025, 4, 30)

PRODUCTS = [
    {"id": "P001", "name": "Wireless Earbuds",    "category": "Electronics",     "price": 2499, "cost": 900},
    {"id": "P002", "name": "Running Shoes",        "category": "Fashion",         "price": 3499, "cost": 1200},
    {"id": "P003", "name": "Air Fryer 4L",         "category": "Home & Kitchen",  "price": 4999, "cost": 1800},
    {"id": "P004", "name": "Vitamin C Serum",      "category": "Beauty",          "price": 899,  "cost": 200},
    {"id": "P005", "name": "Yoga Mat Pro",         "category": "Sports",          "price": 1299, "cost": 400},
    {"id": "P006", "name": "USB-C Hub 7-in-1",    "category": "Electronics",     "price": 1899, "cost": 600},
    {"id": "P007", "name": "Bamboo Cutting Set",   "category": "Home & Kitchen",  "price": 799,  "cost": 250},
    {"id": "P008", "name": "Whey Protein 1kg",     "category": "Sports",          "price": 1599, "cost": 550},
    {"id": "P009", "name": "Face Moisturiser",     "category": "Beauty",          "price": 649,  "cost": 180},
    {"id": "P010", "name": "Novel — Best Seller",  "category": "Books",           "price": 399,  "cost": 100},
    {"id": "P011", "name": "Smart Watch",          "category": "Electronics",     "price": 6999, "cost": 2500},
    {"id": "P012", "name": "Denim Jacket",         "category": "Fashion",         "price": 2199, "cost": 750},
]

REGIONS = {
    "Maharashtra":  0.20, "Karnataka":  0.16, "Delhi NCR":    0.14,
    "Tamil Nadu":   0.12, "Telangana":  0.10, "West Bengal":  0.08,
    "Rajasthan":    0.07, "Gujarat":    0.07, "Others":       0.06,
}

CHANNELS = {
    "Organic Search": 0.38, "Direct":    0.22, "Paid Ads":  0.18,
    "Social Media":   0.12, "Email":     0.07, "Referral":  0.03,
}

PAYMENT_METHODS = {
    "UPI": 0.45, "Credit Card": 0.25, "Debit Card": 0.18, "COD": 0.12,
}

STATUSES = ["Delivered", "Delivered", "Delivered", "Returned", "Cancelled"]

# ── Helpers ──────────────────────────────────────────────────────────────────
def weighted_choice(d):
    keys   = list(d.keys())
    weights = list(d.values())
    return random.choices(keys, weights=weights, k=1)[0]

def random_date(start, end):
    delta = end - start
    return start + timedelta(seconds=random.randint(0, int(delta.total_seconds())))

# ── Generate Orders ───────────────────────────────────────────────────────────
def generate_orders():
    rows = []
    customer_ids = [f"C{str(i).zfill(5)}" for i in range(1, 2001)]

    for i in range(1, NUM_ORDERS + 1):
        product  = random.choice(PRODUCTS)
        qty      = random.choices([1, 2, 3, 4], weights=[60, 25, 10, 5])[0]
        date     = random_date(START_DATE, END_DATE)
        discount = random.choices([0, 5, 10, 15, 20], weights=[40, 25, 20, 10, 5])[0]
        base_amt = product["price"] * qty
        disc_amt = round(base_amt * discount / 100, 2)
        final    = round(base_amt - disc_amt, 2)
        profit   = round(final - (product["cost"] * qty), 2)
        status   = random.choice(STATUSES)
        rating   = None if status != "Delivered" else round(random.uniform(3.0, 5.0), 1)

        rows.append({
            "order_id":       f"ORD{str(i).zfill(6)}",
            "customer_id":    random.choice(customer_ids),
            "product_id":     product["id"],
            "product_name":   product["name"],
            "category":       product["category"],
            "quantity":       qty,
            "unit_price":     product["price"],
            "discount_pct":   discount,
            "discount_amt":   disc_amt,
            "revenue":        final,
            "cost":           product["cost"] * qty,
            "profit":         profit,
            "order_date":     date.strftime("%Y-%m-%d"),
            "order_hour":     date.hour,
            "order_day":      date.strftime("%A"),
            "order_month":    date.strftime("%B"),
            "order_year":     date.year,
            "quarter":        f"Q{(date.month - 1)//3 + 1}",
            "region":         weighted_choice(REGIONS),
            "channel":        weighted_choice(CHANNELS),
            "payment_method": weighted_choice(PAYMENT_METHODS),
            "order_status":   status,
            "rating":         rating,
        })

    return pd.DataFrame(rows)

# ── Main ──────────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "..", "data")
    os.makedirs(out_dir, exist_ok=True)

    print("Generating orders dataset ...")
    df = generate_orders()
    path = os.path.join(out_dir, "ecommerce_orders.csv")
    df.to_csv(path, index=False)
    print(f"  Saved {len(df):,} rows → {path}")

    # ── Summary stats ──
    print("\n── Summary ──────────────────────────────────")
    print(f"  Total Revenue : ₹{df['revenue'].sum():,.0f}")
    print(f"  Total Orders  : {len(df):,}")
    print(f"  Avg Order Val : ₹{df['revenue'].mean():.2f}")
    print(f"  Unique Cust   : {df['customer_id'].nunique():,}")
    print(f"  Date Range    : {df['order_date'].min()} → {df['order_date'].max()}")
    print("Done ✓")
