import { useState } from "react";
import "./App.css";
import CompareGrid from "./components/CompareGrid";
import PredictPanel from "./components/PredictPanel";
import Sidebar from "./components/Sidebar";
import Tabs from "./components/Tabs";
import FraudDonut from "./components/FraudDonut";
import {
  healthcareModels,
  healthcareStats,
  oracleModels,
  oracleStats,
  findings,
} from "./data/dashboardData";

// ── Dataset summary card ──────────────────────────────────────────────
function DatasetCard({ label, stats, accent, tag, topModel }) {
  return (
    <div className="dataset-summary-card" style={{ borderTopColor: accent }}>
      <div className="dataset-summary-header">
        <span className="dataset-tag" style={{ background: accent + "22", color: accent }}>
          {tag}
        </span>
        <h3 className="dataset-summary-title">{label}</h3>
        <p className="dataset-summary-desc">{stats.description}</p>
      </div>
      <div className="dataset-summary-stats">
        <div className="ds-stat">
          <span className="ds-stat-value">{stats.dataset.toLocaleString()}</span>
          <span className="ds-stat-label">providers/claims</span>
        </div>
        <div className="ds-stat">
          <span className="ds-stat-value" style={{ color: "#e14a4a" }}>{stats.fraudRate}</span>
          <span className="ds-stat-label">fraud rate</span>
        </div>
        <div className="ds-stat">
          <span className="ds-stat-value">{stats.features}</span>
          <span className="ds-stat-label">features</span>
        </div>
      </div>
      <div className="dataset-best-row">
        <span className="dataset-best-label">Best model</span>
        <span className="dataset-best-model" style={{ color: accent }}>
          {topModel.name} · AUC {topModel.auc.toFixed(3)} · F2 {topModel.f2.toFixed(3)}
        </span>
      </div>
    </div>
  );
}

// ── Overview tab ──────────────────────────────────────────────────────
function OverviewTab() {
  return (
    <div className="overview-layout">
      <div className="overview-hero">
        <h2 className="overview-hero-title">Insurance Fraud Detection</h2>
        <p className="overview-hero-sub">
          Comparing supervised and unsupervised ML models across two real-world
          fraud datasets — Medicare provider billing and vehicle insurance claims.
        </p>
      </div>

      <div className="overview-dataset-cards">
        <DatasetCard
          label="Healthcare (Medicare)"
          stats={healthcareStats}
          accent="#1f5ea8"
          tag="Provider-level"
          topModel={{ name: "XGBoost", auc: 0.970, f2: 0.805 }}
        />
        <DatasetCard
          label="Oracle (Auto Insurance)"
          stats={oracleStats}
          accent="#b8731a"
          tag="Claim-level"
          topModel={{ name: "XGBoost", auc: 0.848, f2: 0.434 }}
        />
      </div>

      <div className="overview-donuts">
        <FraudDonut
          title="Healthcare Distribution"
          fraudCount={healthcareStats.fraudCount}
          nonFraudCount={healthcareStats.nonFraudCount}
        />
        <FraudDonut
          title="Oracle Distribution"
          fraudCount={oracleStats.fraudCount}
          nonFraudCount={oracleStats.nonFraudCount}
        />
      </div>

      <div className="overview-approach">
        <h3 className="section-subtitle">Models Used</h3>
        <div className="approach-grid">
          {[
            { icon: "📊", label: "XGBoost", desc: "Gradient boosted trees with F2-optimised decision threshold" },
            { icon: "🧠", label: "Neural Network", desc: "BatchNorm + Dropout, 5-fold cross-validation for architecture search" },
            { icon: "📈", label: "Logistic Reg.", desc: "PyTorch linear model with weighted BCE loss and early stopping" },
            { icon: "🌲", label: "Isolation Forest", desc: "Unsupervised anomaly detection — no labels required at training time" },
          ].map(({ icon, label, desc }) => (
            <div className="approach-card" key={label}>
              <div className="approach-icon">{icon}</div>
              <div className="approach-label">{label}</div>
              <div className="approach-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Findings tab ──────────────────────────────────────────────────────
function FindingsTab() {
  return (
    <div className="findings-layout">
      <p className="findings-intro">
        Key insights from training and comparing all four models across both datasets.
      </p>
      <div className="findings-list">
        {findings.map((item) => (
          <div key={item.number} className="finding-card">
            <span className="finding-number">{item.number}</span>
            <div className="finding-body">
              <h4 className="finding-title">{item.title}</h4>
              <p className="finding-text">{item.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── App root ──────────────────────────────────────────────────────────
export default function App() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="dashboard">
      <Sidebar activeTab={activeTab} />

      <main className="main-panel">
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {activeTab === "Overview" && (
          <section className="panel-section">
            <OverviewTab />
          </section>
        )}

        {activeTab === "Healthcare" && (
          <section className="panel-section">
            <div className="section-header">
              <h2 className="section-title">HEALTHCARE FRAUD — ALL MODELS</h2>
              <p className="section-desc">
                Medicare provider-level billing · 5,410 providers · 9.4% fraud rate
              </p>
            </div>
            <CompareGrid models={healthcareModels} />
          </section>
        )}

        {activeTab === "Oracle" && (
          <section className="panel-section">
            <div className="section-header">
              <h2 className="section-title">ORACLE — AUTO INSURANCE CLAIMS</h2>
              <p className="section-desc">
                Claim-level data · 15,420 claims · 6% fraud rate · No cross-claim history
              </p>
            </div>
            <CompareGrid models={oracleModels} />
          </section>
        )}

        {activeTab === "Predict" && (
          <section className="panel-section">
            <div className="section-header">
              <h2 className="section-title">PREDICT FRAUD</h2>
              <p className="section-desc">
                Enter provider features to get fraud probability from all 4 models
              </p>
            </div>
            <PredictPanel />
          </section>
        )}

        {activeTab === "Findings" && (
          <section className="panel-section">
            <div className="section-header">
              <h2 className="section-title">KEY FINDINGS</h2>
              <p className="section-desc">
                What we learned from comparing models across both datasets
              </p>
            </div>
            <FindingsTab />
          </section>
        )}
      </main>
    </div>
  );
}
