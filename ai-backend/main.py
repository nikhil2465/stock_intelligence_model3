from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
import asyncio
import json
import random
from datetime import datetime

app = FastAPI(title="AI Analytics Backend", description="Real-time AI analysis for inventory management")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock AI analysis data
def generate_ai_insights():
    insights = [
        {
            "type": "demand_forecast",
            "message": f"Predicted demand increase of {random.randint(10, 50)}% for item {random.randint(1000, 9999)} in next 24 hours",
            "timestamp": datetime.now().isoformat(),
            "confidence": random.uniform(0.7, 0.95)
        },
        {
            "type": "stock_alert",
            "message": f"Low stock alert: Item {random.randint(1000, 9999)} inventory below threshold",
            "timestamp": datetime.now().isoformat(),
            "urgency": "high"
        },
        {
            "type": "optimization",
            "message": f"AI suggests reordering {random.randint(50, 200)} units of item {random.randint(1000, 9999)} to optimize costs",
            "timestamp": datetime.now().isoformat(),
            "savings": random.randint(100, 1000)
        }
    ]
    return random.choice(insights)

@app.get("/")
async def root():
    return {"message": "AI Analytics Backend is running"}

@app.get("/api/ai-insights")
async def get_ai_insights():
    """Get current AI insights"""
    return [generate_ai_insights() for _ in range(3)]

@app.websocket("/ws/ai-realtime")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # Send real-time AI analysis every 5 seconds
            insight = generate_ai_insights()
            await websocket.send_json(insight)
            await asyncio.sleep(5)
    except Exception as e:
        print(f"WebSocket error: {e}")
    finally:
        await websocket.close()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)