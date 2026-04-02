export const quickStats = {
  dataset: 5410,
  fraudRate: "9.4%",
  bestAuc: 0.970,
  bestF1: 0.711,
};

export const models = [
  {
    name: "XGBoost",
    color: "#b8731a",
    rocAuc: 0.970,
    f1: 0.711,
    recall: 0.980,
    precision: 0.560,
  },
  {
    name: "Neural Network",
    color: "#5a53c5",
    rocAuc: 0.965,
    f1: 0.673,
    recall: 0.911,
    precision: 0.535,
  },
  {
    name: "Logistic Reg.",
    color: "#1f5ea8",
    rocAuc: 0.958,
    f1: 0.654,
    recall: 0.921,
    precision: 0.500,
  },
  {
    name: "Isolation Forest",
    color: "#8e8c86",
    rocAuc: 0.891,
    f1: 0.485,
    recall: 0.911,
    precision: 0.330,
  },
];

export const findings = [
  "XGBoost is the strongest model on the healthcare dataset.",
  "Healthcare fraud is easier to detect than Oracle fraud because provider billing behavior is more separable.",
  "Isolation Forest performs much better here than on Oracle, which means fraud looks more anomalous in this dataset.",
  "Provider-level aggregation is one of the biggest reasons performance improved.",
];
