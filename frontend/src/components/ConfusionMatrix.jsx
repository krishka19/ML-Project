export default function ConfusionMatrix({ model }) {
  const { tn, fp, fn, tp, name, color } = model;
  const total = tn + fp + fn + tp;

  const cells = [
    { label: "TN", value: tn, desc: "True Negative", bg: "var(--cm-tn)", text: "#1f1f1c" },
    { label: "FP", value: fp, desc: "False Positive", bg: "var(--cm-fp)", text: "#fff" },
    { label: "FN", value: fn, desc: "False Negative", bg: "var(--cm-fn)", text: "#fff" },
    { label: "TP", value: tp, desc: "True Positive", bg: "var(--cm-tp)", text: "#fff" },
  ];

  const pct = (v) => ((v / total) * 100).toFixed(1) + "%";

  return (
    <div className="cm-card">
      <h4 className="cm-title" style={{ color }}>
        {name}
      </h4>
      <div className="cm-axis-label cm-axis-predicted">← Predicted →</div>
      <div className="cm-axis-label cm-axis-actual">← Actual →</div>
      <div className="cm-labels-row">
        <span />
        <span className="cm-header-cell">Non-Fraud</span>
        <span className="cm-header-cell">Fraud</span>
      </div>
      <div className="cm-grid">
        <span className="cm-row-label">Non-Fraud</span>
        <div className="cm-cell" style={{ background: cells[0].bg, color: cells[0].text }}>
          <span className="cm-cell-label">{cells[0].label}</span>
          <span className="cm-cell-value">{cells[0].value.toLocaleString()}</span>
          <span className="cm-cell-pct">{pct(cells[0].value)}</span>
        </div>
        <div className="cm-cell" style={{ background: cells[1].bg, color: cells[1].text }}>
          <span className="cm-cell-label">{cells[1].label}</span>
          <span className="cm-cell-value">{cells[1].value.toLocaleString()}</span>
          <span className="cm-cell-pct">{pct(cells[1].value)}</span>
        </div>
        <span className="cm-row-label">Fraud</span>
        <div className="cm-cell" style={{ background: cells[2].bg, color: cells[2].text }}>
          <span className="cm-cell-label">{cells[2].label}</span>
          <span className="cm-cell-value">{cells[2].value.toLocaleString()}</span>
          <span className="cm-cell-pct">{pct(cells[2].value)}</span>
        </div>
        <div className="cm-cell" style={{ background: cells[3].bg, color: cells[3].text }}>
          <span className="cm-cell-label">{cells[3].label}</span>
          <span className="cm-cell-value">{cells[3].value.toLocaleString()}</span>
          <span className="cm-cell-pct">{pct(cells[3].value)}</span>
        </div>
      </div>
    </div>
  );
}
