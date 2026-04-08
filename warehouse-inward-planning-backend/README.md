# Warehouse Inward Planning AI Backend

A FastAPI backend service that provides AI-powered real-time analysis for warehouse inward planning.

## Features

- Real-time PO analysis with AI insights
- Predictive reorder quantity calculation
- Risk assessment and alerts
- Demand forecasting
- Supplier reliability scoring
- CORS enabled for React frontend integration

## Setup

1. Install dependencies: `pip install -r requirements.txt`
2. Run the server: `python main.py`

The API will be available at `http://127.0.0.1:8000`

## API Endpoints

- `GET /` - Health check
- `GET /api/po-analysis` - Get AI-powered PO analysis
- `POST /api/update-po` - Update PO data
- `GET /api/realtime-alerts` - Get real-time alerts

## AI Models

- Linear regression for reorder prediction
- Simple exponential smoothing for demand forecasting
- Rule-based risk assessment

## Integration

This backend is designed to work with the React frontend in `warehouse-inward-planning-ui`.
The frontend can fetch real-time data and AI insights via these endpoints.