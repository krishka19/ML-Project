import { useEffect, useState } from "react";

const MODEL_COLORS = {
  "XGBoost": "#b8731a",
  "Neural Network": "#5a53c5",
  "Logistic Regression": "#1f5ea8",
  "Isolation Forest": "#8e8c86",
};

// Fraud risk level
function riskLevel(prob) {
  if (prob >= 0.7) return { label: "HIGH RISK", cls: "risk-high" };
  if (prob >= 0.35) return { label: "MEDIUM RISK", cls: "risk-med" };
  return { label: "LOW RISK", cls: "risk-low" };
}

function ProbGauge({ prob, model }) {
  const pct = (prob * 100).toFixed(1);
  const color = MODEL_COLORS[model] || "#555";
  const risk = riskLevel(prob);

  return (
    <div className="prob-gauge">
      <div className="prob-gauge-header">
        <span className="prob-model-name" style={{ color }}>{model}</span>
        <span className={`risk-badge ${risk.cls}`}>{risk.label}</span>
      </div>
      <div className="prob-bar-track">
        <div
          className="prob-bar-fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <div className="prob-value">{pct}% fraud probability</div>
    </div>
  );
}

export default function PredictPanel() {
  const [features, setFeatures] = useState([]);
  const [formData, setFormData] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingFeatures, setLoadingFeatures] = useState(true);
  const [error, setError] = useState("");
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/healthcare-feature-names")
      .then((res) => {
        if (!res.ok) throw new Error("Backend not reachable");
        return res.json();
      })
      .then((data) => {
        const featureList = data.features || [];
        setFeatures(featureList);
        const initial = {};
        featureList.forEach((f) => { initial[f] = ""; });
        setFormData(initial);
        setLoadingFeatures(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoadingFeatures(false);
      });
  }, []);

  const visibleFeatures = features.slice(0, 12);

  const handleChange = (feature, value) => {
    setFormData((prev) => ({ ...prev, [feature]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setApiError("");

    const payload = {};
    features.forEach((f) => {
      payload[f] = formData[f] === "" ? 0 : Number(formData[f]);
    });

    try {
      const res = await fetch("http://127.0.0.1:5000/api/predict-healthcare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setApiError(err.message || "Prediction failed");
    }

    setLoading(false);
  };

  const handleClear = () => {
    const cleared = {};
    features.forEach((f) => { cleared[f] = ""; });
    setFormData(cleared);
    setResult(null);
    setApiError("");
  };

  if (loadingFeatures) {
    return (
      <div className="predict-loading">
        <div className="spinner" />
        <p>Connecting to backend...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="predict-error-box">
        <div className="predict-error-icon">⚠️</div>
        <h3>Backend not running</h3>
        <p>
          Start the Flask server first:
        </p>
        <code>cd backend && python app.py</code>
        <p className="predict-error-sub">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="predict-layout">
      <div className="predict-form-section">
        <div className="predict-form-header">
          <h3 className="predict-form-title">Provider Features</h3>
          <p className="predict-form-sub">
            Enter values for the top 12 features. Unset fields default to 0.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="predict-grid">
            {visibleFeatures.map((feature) => (
              <div key={feature} className="predict-field">
                <label className="predict-label">{feature.replace(/_/g, " ")}</label>
                <input
                  type="number"
                  step="any"
                  className="predict-input"
                  value={formData[feature] || ""}
                  placeholder="0"
                  onChange={(e) => handleChange(feature, e.target.value)}
                />
              </div>
            ))}
          </div>

          <div className="predict-actions">
            <button className="predict-btn" type="submit" disabled={loading}>
              {loading ? (
                <><span className="spinner-sm" /> Running...</>
              ) : (
                "⚡ Run Prediction"
              )}
            </button>
            <button
              className="predict-clear-btn"
              type="button"
              onClick={handleClear}
            >
              Clear
            </button>
          </div>
        </form>
      </div>

      <div className="predict-results-section">
        <h3 className="predict-results-title">Prediction Results</h3>

        {!result && !apiError && (
          <div className="predict-placeholder">
            <div className="predict-placeholder-icon">🎯</div>
            <p>Fill in provider features and run prediction to see results from all 4 models.</p>
          </div>
        )}

        {apiError && (
          <div className="predict-api-error">
            ⚠️ {apiError}
          </div>
        )}

        {result && (
          <div className="predict-gauges">
            {Object.entries(result.results).map(([model, prob]) => (
              <ProbGauge key={model} model={model} prob={prob} />
            ))}
            <div className="predict-note">
              XGBoost flags fraud at threshold 0.14 · Neural Network at 0.77
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
