import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const METRIC_KEYS = ["rocAuc", "f2", "recall", "precision", "f1"];
const METRIC_LABELS = {
  rocAuc: "ROC AUC",
  f1: "F1",
  f2: "F2",
  recall: "Recall",
  precision: "Precision",
};

const MODEL_COLORS = {
  XGBoost: "#b8731a",
  "Neural Network": "#5a53c5",
  "Logistic Reg.": "#1f5ea8",
  "Isolation Forest": "#8e8c86",
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-label">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} style={{ color: entry.color }}>
          {entry.name}: <strong>{entry.value.toFixed(3)}</strong>
        </p>
      ))}
    </div>
  );
}

export default function MetricsBarChart({ models }) {
  // Transform: one entry per metric, value per model
  const data = METRIC_KEYS.map((key) => {
    const entry = { metric: METRIC_LABELS[key] };
    models.forEach((m) => {
      entry[m.name] = m[key];
    });
    return entry;
  });

  return (
    <div className="chart-card">
      <h3 className="chart-title">All Metrics — Side by Side</h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart
          data={data}
          margin={{ top: 8, right: 24, left: 0, bottom: 8 }}
          barCategoryGap="28%"
          barGap={3}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="metric"
            tick={{ fontSize: 13, fontFamily: "inherit", fill: "var(--muted)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 1]}
            tick={{ fontSize: 12, fontFamily: "inherit", fill: "var(--muted)" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => v.toFixed(1)}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: 13, fontFamily: "inherit", paddingTop: 12 }}
          />
          {models.map((m) => (
            <Bar
              key={m.name}
              dataKey={m.name}
              fill={MODEL_COLORS[m.name] || m.color}
              radius={[4, 4, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
