# Inventory AI Project Clone

This is a cloned version of the inventory management system with enhanced AI capabilities.

## Project Structure

- `inventory-management-system/` - React frontend with AI-powered inventory management
- `ai-backend/` - Python FastAPI backend for real-time AI analytics
- `stocksense-ai/` - Additional AI components
- `warehouse-inward-planning-backend/` - Python backend for warehouse planning
- `warehouse-inward-planning-ui/` - React UI for warehouse planning
- `logs/` - Application logs
- `src/` - Additional source files

## New Features Added

### AI Analytics Dashboard
- Real-time AI insights via WebSocket connection
- REST API for AI analysis and recommendations
- Live demand forecasting alerts
- Stock optimization suggestions
- Performance monitoring with AI-driven metrics

### Backend Architecture
- FastAPI server with WebSocket support for real-time data
- CORS enabled for seamless frontend integration
- Mock AI engine generating realistic insights
- Scalable architecture for future AI model integration

## Getting Started

### Prerequisites
- Node.js (v16+)
- Python 3.8+
- npm/yarn
- pip

### Installation & Setup

1. **AI Backend Setup:**
   ```bash
   cd ai-backend
   python -m venv venv
   .\venv\Scripts\Activate.ps1  # Windows
   pip install -r requirements.txt
   python main.py
   ```
   Backend runs on http://localhost:8001

2. **Inventory Management System:**
   ```bash
   cd inventory-management-system
   npm install
   npm run dev
   ```
   Frontend runs on http://localhost:5174

3. **Access the AI Analytics:**
   - Navigate to "AI Analytics" in the sidebar
   - View real-time insights and analysis

## Key Components

### Frontend (inventory-management-system)
- React + Vite
- AI Analytics page with WebSocket integration
- Responsive design with modern UI
- Real-time data visualization

### Backend (ai-backend)
- FastAPI with WebSocket support
- RESTful API for AI insights
- Real-time streaming of AI recommendations
- CORS configured for frontend communication

## API Endpoints

- `GET /` - Health check
- `GET /api/ai-insights` - Get current AI insights
- `WebSocket /ws/ai-realtime` - Real-time AI analysis stream

## Features Overview

- ✅ Complete project clone
- ✅ New AI Analytics feature
- ✅ Real-time data streaming
- ✅ Backend API for AI services
- ✅ No impact on existing functionalities
- ✅ Modern, scalable architecture

## Development

The project maintains all original functionalities while adding powerful AI capabilities. The AI backend can be extended with actual AI models, machine learning algorithms, or external API integrations.