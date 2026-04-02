function MetricBar({ value }) {
  const pct = Math.min(100, value * 100).toFixed(1);
  return (
    <div className="metric-bar-track">
      <div className="metric-bar-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

export default function ModelCard({ model }) {
  const metrics = [
    { label: "ROC AUC", key: "rocAuc" },
    { label: "F2 Score", key: "f2" },
    { label: "Recall", key: "recall" },
    { label: "Precision", key: "precision" },
    { label: "F1 Score", key: "f1" },
  ];

  return (
    <div className="model-card">
      <div className="model-card-header">
        <span className="model-dot-lg" style={{ backgroundColor: model.color }} />
        <h3 className="model-card-title" style={{ color: model.color }}>
          {model.name}
        </h3>
        {model.threshold === null && (
          <span className="unsupervised-badge">unsupervised</span>
        )}
      </div>

      {metrics.map(({ label, key }) => (
        <div key={key} className="metric-row">
          <span className="metric-label">{label}</span>
          <div className="metric-right">
            <MetricBar value={model[key]} />
            <strong className="metric-value">{model[key].toFixed(3)}</strong>
          </div>
        </div>
      ))}

      {model.threshold !== null && (
        <div className="threshold-row">
          <span>Threshold</span>
          <code>
            {typeof model.threshold === "number"
              ? model.threshold.toFixed(4)
              : model.threshold}
          </code>
        </div>
      )}
    </div>
  );
}
