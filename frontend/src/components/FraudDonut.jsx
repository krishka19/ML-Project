import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#d3cec6", "#e14a4a"];

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p style={{ color: payload[0].payload.fill }}>
        {payload[0].name}: <strong>{payload[0].value.toLocaleString()}</strong>
      </p>
    </div>
  );
}

export default function FraudDonut({ fraudCount, nonFraudCount, title }) {
  const total = fraudCount + nonFraudCount;
  const fraudPct = ((fraudCount / total) * 100).toFixed(1);

  const data = [
    { name: "Non-Fraud", value: nonFraudCount, fill: COLORS[0] },
    { name: "Fraud", value: fraudCount, fill: COLORS[1] },
  ];

  return (
    <div className="donut-card">
      <h3 className="chart-title">{title}</h3>
      <div className="donut-inner">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={88}
              paddingAngle={2}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="donut-center-label">
          <span className="donut-pct">{fraudPct}%</span>
          <span className="donut-sub">fraud rate</span>
        </div>
      </div>
      <div className="donut-legend">
        <span className="donut-legend-item">
          <span className="donut-legend-dot" style={{ background: COLORS[1] }} />
          Fraud ({fraudCount.toLocaleString()})
        </span>
        <span className="donut-legend-item">
          <span className="donut-legend-dot" style={{ background: COLORS[0] }} />
          Non-Fraud ({nonFraudCount.toLocaleString()})
        </span>
      </div>
    </div>
  );
}
