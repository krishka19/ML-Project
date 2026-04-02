import { useState } from "react";
import ModelCard from "./ModelCard";
import MetricsBarChart from "./MetricsBarChart";
import ConfusionMatrix from "./ConfusionMatrix";

const VIEWS = ["Cards", "Chart", "Confusion Matrix"];

export default function CompareGrid({ models }) {
  const [view, setView] = useState("Cards");

  return (
    <div className="compare-section">
      <div className="view-toggle">
        {VIEWS.map((v) => (
          <button
            key={v}
            className={`view-btn ${view === v ? "active" : ""}`}
            onClick={() => setView(v)}
          >
            {v}
          </button>
        ))}
      </div>

      {view === "Cards" && (
        <div className="compare-grid">
          {models.map((model) => (
            <ModelCard key={model.name} model={model} />
          ))}
        </div>
      )}

      {view === "Chart" && <MetricsBarChart models={models} />}

      {view === "Confusion Matrix" && (
        <div className="cm-grid-layout">
          {models.map((model) => (
            <ConfusionMatrix key={model.name} model={model} />
          ))}
        </div>
      )}
    </div>
  );
}
