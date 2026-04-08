import React, { useState, useEffect, useRef } from 'react';
import './AIAnalytics.css';

const AIAnalytics = () => {
  const [insights, setInsights] = useState([]);
  const [realtimeData, setRealtimeData] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [statusMessage, setStatusMessage] = useState('Connecting...');
  const [errorMessage, setErrorMessage] = useState('');
  const wsRef = useRef(null);

  useEffect(() => {
    fetchAIInsights();
    connectWebSocket();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  const fetchAIInsights = async () => {
    try {
      setErrorMessage('');
      const response = await fetch('/api/ai-insights');
      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }
      const data = await response.json();
      setInsights(data);
    } catch (error) {
      console.error('Error fetching AI insights:', error);
      setErrorMessage('Unable to load AI insights. Please make sure the AI backend is running.');
    }
  };

  const connectWebSocket = () => {
    if (wsRef.current) {
      wsRef.current.close();
    }

    const wsUrl = `ws://${window.location.host}/ws/ai-realtime`;
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      setIsConnected(true);
      setStatusMessage('Real-time Connected');
      console.log('Connected to AI real-time analysis');
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setRealtimeData(prev => [data, ...prev.slice(0, 9)]);
    };

    ws.onclose = () => {
      setIsConnected(false);
      setStatusMessage('Disconnected. Reconnecting...');
      console.log('Disconnected from AI real-time analysis');
      setTimeout(connectWebSocket, 5000);
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      setErrorMessage('WebSocket connection failed. Retrying...');
    };
  };

  const getInsightColor = (type) => {
    switch (type) {
      case 'demand_forecast': return '#4CAF50';
      case 'stock_alert': return '#FF9800';
      case 'optimization': return '#2196F3';
      default: return '#9C27B0';
    }
  };

  return (
    <div className="ai-analytics">
      <div className="analytics-header">
        <h1>AI Analytics Dashboard</h1>
        <div className="connection-status">
          <span className={`status-indicator ${isConnected ? 'connected' : 'disconnected'}`}></span>
          {isConnected ? 'Real-time Connected' : 'Connecting...'}
        </div>
      </div>

      <div className="analytics-content">
        <div className="insights-section">
          <h2>AI Insights</h2>
          <div className="insights-grid">
            {errorMessage && <div className="error-banner">{errorMessage}</div>}
            {insights.length === 0 && !errorMessage ? (
              <div className="no-data">No insights available yet. Click refresh or wait for data.</div>
            ) : (
              insights.map((insight, index) => (
                <div key={index} className="insight-card" style={{ borderLeftColor: getInsightColor(insight.type) }}>
                  <div className="insight-type">{insight.type.replace('_', ' ').toUpperCase()}</div>
                  <div className="insight-message">{insight.message}</div>
                  <div className="insight-meta">
                    {insight.confidence && <span>Confidence: {(insight.confidence * 100).toFixed(1)}%</span>}
                    {insight.urgency && <span className="urgency">Urgency: {insight.urgency}</span>}
                    {insight.savings && <span>Savings: ${insight.savings}</span>}
                  </div>
                  <div className="insight-time">{new Date(insight.timestamp).toLocaleString()}</div>
                </div>
              ))
            )}
          </div>
          <button className="refresh-btn" onClick={fetchAIInsights}>Refresh Insights</button>
        </div>

        <div className="realtime-section">
          <h2>Real-Time Analysis</h2>
          <div className="realtime-feed">
            {realtimeData.length === 0 ? (
              <p className="no-data">Waiting for real-time data...</p>
            ) : (
              realtimeData.map((data, index) => (
                <div key={index} className="realtime-item" style={{ borderLeftColor: getInsightColor(data.type) }}>
                  <div className="realtime-type">{data.type.replace('_', ' ').toUpperCase()}</div>
                  <div className="realtime-message">{data.message}</div>
                  <div className="realtime-time">{new Date(data.timestamp).toLocaleString()}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAnalytics;