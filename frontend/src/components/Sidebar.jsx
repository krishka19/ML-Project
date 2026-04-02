import { healthcareModels, oracleModels } from "../data/dashboardData";

export default function Sidebar({ activeTab }) {
  const bestModel = healthcareModels[0]; // XGBoost

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🔍</div>
        <div>
          <div className="sidebar-logo-title">FraudSight</div>
          <div className="sidebar-logo-sub">ML Detection Dashboard</div>
        </div>
      </div>

      <div className="sidebar-block">
        <h3 className="sidebar-title">DATASETS</h3>
        <div className="dataset-pill">
          <span className="dataset-dot dataset-dot-health" />
          <div>
            <div className="dataset-name">Healthcare</div>
            <div className="dataset-meta">5,410 providers · 9.4% fraud</div>
          </div>
        </div>
        <div className="dataset-pill">
          <span className="dataset-dot dataset-dot-oracle" />
          <div>
            <div className="dataset-name">Oracle (Auto Insurance)</div>
            <div className="dataset-meta">15,420 claims · 6% fraud</div>
          </div>
        </div>
      </div>

      <div className="sidebar-block">
        <h3 className="sidebar-title">MODELS</h3>
        {healthcareModels.map((model) => (
          <div key={model.name} className="model-pill">
            <span className="model-dot" style={{ backgroundColor: model.color }} />
            <span>{model.name}</span>
          </div>
        ))}
      </div>

      <div className="sidebar-block">
        <h3 className="sidebar-title">BEST (HEALTHCARE)</h3>
        <div className="best-model-card" style={{ borderColor: bestModel.color }}>
          <div className="best-model-name" style={{ color: bestModel.color }}>
            {bestModel.name}
          </div>
          <div className="best-metric-row">
            <span>ROC AUC</span><strong>{bestModel.rocAuc.toFixed(3)}</strong>
          </div>
          <div className="best-metric-row">
            <span>F2</span><strong>{bestModel.f2.toFixed(3)}</strong>
          </div>
          <div className="best-metric-row">
            <span>Recall</span><strong>{bestModel.recall.toFixed(3)}</strong>
          </div>
        </div>
      </div>
    </aside>
  );
}
