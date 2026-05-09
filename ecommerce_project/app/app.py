"""
E-Commerce Sales Insights — Flask Application
=============================================
Main entry point for the web dashboard.
Run:  python app/app.py
Then open: http://localhost:5000
Author: TCS Industry Project
"""

import os
import sys
import json
import io

from flask import Flask, render_template, jsonify, request, send_file, abort

# Allow importing from the scripts folder
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "scripts"))
import analytics as an

# ── App init ─────────────────────────────────────────────────────────────────
app = Flask(__name__, template_folder="templates", static_folder="static")

# Load dataset once at startup
try:
    _df_full = an.load_data()
    print(f"[OK] Loaded {len(_df_full):,} orders from CSV")
except FileNotFoundError:
    print("[WARN] CSV not found – run scripts/generate_data.py first")
    _df_full = None


def get_df(period: str = "30d"):
    """Return a filtered DataFrame for the requested period."""
    if _df_full is None:
        abort(503, "Dataset not available. Run scripts/generate_data.py first.")
    return an.filter_period(_df_full, period)


# ── Pages ─────────────────────────────────────────────────────────────────────
@app.route("/")
def index():
    return render_template("index.html")


# ── API Endpoints ─────────────────────────────────────────────────────────────
@app.route("/api/kpis")
def api_kpis():
    period = request.args.get("period", "30d")
    df = get_df(period)
    return jsonify(an.compute_kpis(df))


@app.route("/api/revenue_trend")
def api_revenue_trend():
    period = request.args.get("period", "30d")
    df = get_df(period)
    return jsonify(an.revenue_trend(df, period))


@app.route("/api/category")
def api_category():
    period = request.args.get("period", "30d")
    return jsonify(an.category_breakdown(get_df(period)))


@app.route("/api/orders_by_hour")
def api_orders_by_hour():
    period = request.args.get("period", "30d")
    return jsonify(an.orders_by_hour(get_df(period)))


@app.route("/api/top_products")
def api_top_products():
    period = request.args.get("period", "30d")
    return jsonify(an.top_products(get_df(period)))


@app.route("/api/channel")
def api_channel():
    period = request.args.get("period", "30d")
    return jsonify(an.channel_revenue(get_df(period)))


@app.route("/api/region")
def api_region():
    period = request.args.get("period", "30d")
    return jsonify(an.region_revenue(get_df(period)))


@app.route("/api/segments")
def api_segments():
    period = request.args.get("period", "30d")
    return jsonify(an.customer_segments(get_df(period)))


@app.route("/api/new_vs_returning")
def api_new_vs_returning():
    period = request.args.get("period", "30d")
    return jsonify(an.new_vs_returning(get_df(period)))


@app.route("/api/product_table")
def api_product_table():
    period = request.args.get("period", "30d")
    return jsonify(an.product_table(get_df(period)))


@app.route("/api/dow_heatmap")
def api_dow_heatmap():
    period = request.args.get("period", "30d")
    return jsonify(an.dow_heatmap(get_df(period)))


# ── Report Downloads ──────────────────────────────────────────────────────────
@app.route("/api/report/sales")
def report_sales():
    period = request.args.get("period", "30d")
    csv_data = an.sales_report_csv(get_df(period))
    buf = io.BytesIO(csv_data.encode("utf-8"))
    buf.seek(0)
    return send_file(buf, mimetype="text/csv",
                     as_attachment=True, download_name="sales_report.csv")


@app.route("/api/report/customers")
def report_customers():
    period = request.args.get("period", "30d")
    csv_data = an.customer_report_csv(get_df(period))
    buf = io.BytesIO(csv_data.encode("utf-8"))
    buf.seek(0)
    return send_file(buf, mimetype="text/csv",
                     as_attachment=True, download_name="customer_report.csv")


@app.route("/api/report/products")
def report_products():
    period = request.args.get("period", "30d")
    csv_data = an.product_report_csv(get_df(period))
    buf = io.BytesIO(csv_data.encode("utf-8"))
    buf.seek(0)
    return send_file(buf, mimetype="text/csv",
                     as_attachment=True, download_name="product_report.csv")


@app.route("/api/report/full")
def report_full():
    period = request.args.get("period", "30d")
    df = get_df(period)
    csv_data = df.to_csv(index=False)
    buf = io.BytesIO(csv_data.encode("utf-8"))
    buf.seek(0)
    return send_file(buf, mimetype="text/csv",
                     as_attachment=True, download_name="full_dataset_report.csv")


# ── Run ───────────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(debug=False, host="0.0.0.0", port=port)
