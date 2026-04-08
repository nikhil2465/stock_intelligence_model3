import { useState, useEffect } from 'react';

const API_BASE = 'http://127.0.0.1:8000';

function App() {
  const [poData, setPoData] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [poResponse, alertsResponse] = await Promise.all([
          fetch(`${API_BASE}/api/po-analysis`),
          fetch(`${API_BASE}/api/realtime-alerts`)
        ]);

        if (!poResponse.ok || !alertsResponse.ok) {
          throw new Error('Failed to fetch data from AI backend');
        }

        const po = await poResponse.json();
        const alertsData = await alertsResponse.json();

        setPoData(po);
        setAlerts(alertsData.alerts);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err.message);
        // Fallback to static data if backend is unavailable
        setPoData({
          number: 'PO-2026-0415',
          vendor: 'Greenlam Industries',
          material: 'HPL 1mm White Matt',
          ordered_quantity: 500,
          received_quantity: 0,
          due_date: '2026-04-20',
          lead_time_days: 10,
          current_stock: 42,
          reorder_point: 100,
          avg_daily_use: 5.2,
          status: 'Due in 12 days',
          remaining_days: 12,
          ai_optimal_reorder: 450,
          risk_level: 'High',
          supplier_reliability: 85
        });
        setAlerts([
          { type: 'critical', message: 'Backend unavailable - using static data' }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="page-shell">
        <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '50px' }}>
          <div>Loading AI analysis...</div>
        </div>
      </div>
    );
  }

  if (!poData) return null;

  const awarenessItems = [
    {
      label: 'Current Stock',
      value: `${poData.current_stock} Sh`,
      tone: poData.current_stock < poData.reorder_point ? 'low' : 'normal'
    },
    {
      label: 'Reorder Point',
      value: `${poData.reorder_point} Sh`,
      tone: 'warning'
    },
    {
      label: 'Avg Daily Use',
      value: `${poData.avg_daily_use} Sh / day`,
      tone: 'normal'
    },
    {
      label: 'Lead Time',
      value: `${poData.lead_time_days} days`,
      tone: 'normal'
    }
  ];

  return (
    <div className="page-shell">
      <aside className="panel-sidebar">
        <div className="brand-card">
          <span className="brand-icon">🤖</span>
          <div>
            <strong>LamTrack Pro AI</strong>
            <p>Inward Planning</p>
          </div>
        </div>

        <nav className="nav-list">
          <button className="nav-item active">Dashboard</button>
          <button className="nav-item">Purchase Orders</button>
          <button className="nav-item">GRN Entry</button>
          <button className="nav-item">Inward Planning</button>
          <button className="nav-item">Suppliers</button>
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-title">AI-Powered PO Inward Planning</div>
          <div className="topbar-actions">
            <button className="button-outline">+ New PO</button>
            <button className="button-outline">Record GRN</button>
          </div>
        </header>

        {alerts.map((alert, index) => (
          <section key={index} className={`alert-card ${alert.type}-alert`}>
            <strong>{alert.type.toUpperCase()}</strong>
            <p>{alert.message}</p>
          </section>
        ))}

        <section className="po-summary-card">
          <div className="summary-head">
            <div>
              <div className="summary-label">Purchase Order</div>
              <h1>{poData.number}</h1>
            </div>
            <div className="summary-tag">{poData.status}</div>
          </div>

          <div className="summary-grid">
            <div>
              <span>Vendor</span>
              <strong>{poData.vendor}</strong>
            </div>
            <div>
              <span>Material</span>
              <strong>{poData.material}</strong>
            </div>
            <div>
              <span>Ordered quantity</span>
              <strong>{poData.ordered_quantity} Sh</strong>
            </div>
            <div>
              <span>Delivery target</span>
              <strong>Expected {poData.due_date}</strong>
            </div>
            <div>
              <span>AI Optimal Reorder</span>
              <strong>{poData.ai_optimal_reorder} Sh</strong>
            </div>
            <div>
              <span>Risk Level</span>
              <strong className={`risk-${poData.risk_level.toLowerCase()}`}>{poData.risk_level}</strong>
            </div>
          </div>
        </section>

        <section className="reorder-planner">
          <div className="section-title">AI Reorder Planner</div>
          <div className="planner-table">
            <div className="planner-row planner-header">
              <div>Material</div>
              <div>Current Stock</div>
              <div>ROP</div>
              <div>Avg. Daily Use</div>
              <div>Lead Time</div>
              <div>AI Suggested Order</div>
            </div>
            <div className="planner-row">
              <div>{poData.material}</div>
              <div className={`tone-${awarenessItems[0].tone}`}>{awarenessItems[0].value}</div>
              <div>{awarenessItems[1].value}</div>
              <div>{awarenessItems[2].value}</div>
              <div>{awarenessItems[3].value}</div>
              <div className="suggestion-pill urgent">{poData.ai_optimal_reorder} Sh — AI Recommended</div>
            </div>
          </div>
        </section>

        <section className="delivery-calendar-card">
          <div className="section-title">Delivery Calendar & AI Insights</div>
          <div className="calendar-body">
            <div className="calendar-step">
              <div className="step-number">{poData.remaining_days}</div>
              <div>
                <strong>{poData.vendor}</strong>
                <p>{poData.material} — {poData.ordered_quantity} Sh (PO active)</p>
                <small>Supplier Reliability: {poData.supplier_reliability}%</small>
              </div>
            </div>
            <div className="calendar-step pending">
              <div className="step-number">AI</div>
              <div>
                <strong>Smart Reorder Alert</strong>
                <p>Based on current trends, reorder {poData.ai_optimal_reorder} units</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
