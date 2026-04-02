const TABS = [
  { id: "Overview", icon: "◉" },
  { id: "Healthcare", icon: "🏥" },
  { id: "Oracle", icon: "🚗" },
  { id: "Predict", icon: "⚡" },
  { id: "Findings", icon: "📋" },
];

export default function Tabs({ activeTab, setActiveTab }) {
  return (
    <div className="tabs-wrap">
      {TABS.map(({ id, icon }) => (
        <button
          key={id}
          className={`tab-btn ${activeTab === id ? "active" : ""}`}
          onClick={() => setActiveTab(id)}
        >
          <span className="tab-icon">{icon}</span>
          <span>{id}</span>
        </button>
      ))}
    </div>
  );
}
