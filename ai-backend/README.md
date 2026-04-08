# AI Analytics Backend

This backend provides real-time AI-powered analytics for the inventory management system.

## Features

- Real-time AI insights via WebSocket
- REST API for AI analysis
- CORS enabled for frontend integration

## Installation

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Run the server:
   ```bash
   python main.py
   ```

The server will start on http://localhost:8001

## API Endpoints

- `GET /`: Health check
- `GET /api/ai-insights`: Get current AI insights
- `WebSocket /ws/ai-realtime`: Real-time AI analysis stream