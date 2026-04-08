from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
import joblib
import os
from datetime import datetime, timedelta

app = FastAPI(title="Warehouse Inward Planning AI Backend")

# Enable CORS for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:4173"],  # Vite dev and preview
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock data - in real app, this would come from database
mock_po_data = {
    "number": "PO-2026-0415",
    "vendor": "Greenlam Industries",
    "material": "HPL 1mm White Matt",
    "ordered_quantity": 500,
    "received_quantity": 0,
    "due_date": "2026-04-20",
    "lead_time_days": 10,
    "current_stock": 42,
    "reorder_point": 100,
    "avg_daily_use": 5.2,
    "status": "Due in 12 days"
}

class POData(BaseModel):
    number: str
    vendor: str
    material: str
    ordered_quantity: int
    received_quantity: int
    due_date: str
    lead_time_days: int
    current_stock: int
    reorder_point: int
    avg_daily_use: float
    status: str

# Simple AI model for reorder prediction
class ReorderPredictor:
    def __init__(self):
        self.model = LinearRegression()
        # Train with mock historical data
        self.train_model()

    def train_model(self):
        # Mock historical data: stock_level, daily_use, lead_time -> optimal_reorder
        X = np.array([
            [50, 5, 10],
            [30, 6, 8],
            [80, 4, 12],
            [20, 7, 9],
            [60, 5.5, 11]
        ])
        y = np.array([450, 480, 400, 550, 420])
        self.model.fit(X, y)

    def predict_reorder(self, current_stock, avg_daily_use, lead_time):
        prediction = self.model.predict([[current_stock, avg_daily_use, lead_time]])
        return max(0, int(prediction[0]))

predictor = ReorderPredictor()

@app.get("/")
async def root():
    return {"message": "Warehouse Inward Planning AI Backend"}

@app.get("/api/po-analysis")
async def get_po_analysis():
    """Real-time PO analysis with AI insights"""
    data = mock_po_data.copy()

    # Calculate remaining days
    due_date = datetime.strptime(data["due_date"], "%Y-%m-%d")
    today = datetime.now()
    remaining_days = (due_date - today).days
    data["remaining_days"] = remaining_days

    # AI prediction for optimal reorder quantity
    optimal_reorder = predictor.predict_reorder(
        data["current_stock"],
        data["avg_daily_use"],
        data["lead_time_days"]
    )
    data["ai_optimal_reorder"] = optimal_reorder

    # Risk analysis
    risk_level = "Low"
    if data["current_stock"] < data["reorder_point"]:
        risk_level = "High"
    elif data["current_stock"] < data["reorder_point"] * 1.2:
        risk_level = "Medium"

    data["risk_level"] = risk_level

    # Demand forecast (simple exponential smoothing mock)
    forecast_days = 30
    forecast = []
    current = data["avg_daily_use"]
    for i in range(forecast_days):
        forecast.append(current)
        current *= 0.98  # Slight decay

    data["demand_forecast"] = forecast

    # Supplier reliability score (mock)
    data["supplier_reliability"] = 85  # percentage

    return data

@app.post("/api/update-po")
async def update_po(po: POData):
    """Update PO data (mock - in real app would update database)"""
    global mock_po_data
    mock_po_data = po.dict()
    return {"message": "PO updated successfully"}

@app.get("/api/realtime-alerts")
async def get_realtime_alerts():
    """Real-time alerts based on AI analysis"""
    alerts = []

    data = mock_po_data
    due_date = datetime.strptime(data["due_date"], "%Y-%m-%d")
    today = datetime.now()
    remaining_days = (due_date - today).days

    if remaining_days <= 7:
        alerts.append({
            "type": "critical",
            "message": f"PO {data['number']} due in {remaining_days} days - expedite delivery"
        })

    if data["current_stock"] < data["reorder_point"]:
        alerts.append({
            "type": "warning",
            "message": f"Stock below reorder point: {data['current_stock']} < {data['reorder_point']}"
        })

    # AI-based alert
    optimal = predictor.predict_reorder(data["current_stock"], data["avg_daily_use"], data["lead_time_days"])
    if optimal > data["ordered_quantity"]:
        alerts.append({
            "type": "suggestion",
            "message": f"AI suggests increasing order quantity to {optimal} for optimal stock levels"
        })

    return {"alerts": alerts}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)