// ── Healthcare Dataset ────────────────────────────────────────────────
export const healthcareStats = {
  dataset: 5410,
  fraudRate: "9.4%",
  fraudCount: 509,
  nonFraudCount: 4901,
  testSize: 1082,
  testFraud: 101,
  features: 40,
  description: "Provider-level Medicare billing aggregated from 558k claims",
};

export const healthcareModels = [
  {
    name: "XGBoost",
    color: "#b8731a",
    rocAuc: 0.9703,
    f1: 0.6620,
    f2: 0.8051,
    recall: 0.9406,
    precision: 0.5108,
    threshold: 0.1418,
    tn: 890, fp: 91, fn: 6, tp: 95,
  },
  {
    name: "Neural Network",
    color: "#5a53c5",
    rocAuc: 0.9636,
    f1: 0.6911,
    f2: 0.7741,
    recall: 0.8416,
    precision: 0.5862,
    threshold: 0.7663,
    tn: 921, fp: 60, fn: 16, tp: 85,
  },
  {
    name: "Logistic Reg.",
    color: "#1f5ea8",
    rocAuc: 0.9618,
    f1: 0.6693,
    f2: 0.7679,
    recall: 0.8515,
    precision: 0.5513,
    threshold: 0.7112,
    tn: 911, fp: 70, fn: 15, tp: 86,
  },
  {
    name: "Isolation Forest",
    color: "#8e8c86",
    rocAuc: 0.7918,
    f1: 0.3306,
    f2: 0.5031,
    recall: 0.7714,
    precision: 0.2104,
    threshold: null,
    tn: 673, fp: 304, fn: 24, tp: 81,
  },
];

// ── Oracle Dataset ────────────────────────────────────────────────────
export const oracleStats = {
  dataset: 15420,
  fraudRate: "6%",
  fraudCount: 923,
  nonFraudCount: 14497,
  testSize: 3084,
  testFraud: 185,
  features: 43,
  description: "Individual vehicle insurance claims (claim-level, no history)",
};

export const oracleModels = [
  {
    name: "XGBoost",
    color: "#b8731a",
    rocAuc: 0.848,
    f1: 0.240,
    f2: 0.434,
    recall: 0.946,
    precision: 0.137,
    threshold: "recall-priority",
    tn: 1798, fp: 1101, fn: 10, tp: 175,
  },
  {
    name: "Neural Network",
    color: "#5a53c5",
    rocAuc: 0.810,
    f1: 0.274,
    f2: 0.373,
    recall: 0.481,
    precision: 0.192,
    threshold: "max-F1",
    tn: 2524, fp: 375, fn: 96, tp: 89,
  },
  {
    name: "Logistic Reg.",
    color: "#1f5ea8",
    rocAuc: 0.783,
    f1: 0.212,
    f2: 0.391,
    recall: 0.935,
    precision: 0.120,
    threshold: "max-F1",
    tn: 1625, fp: 1274, fn: 12, tp: 173,
  },
  {
    name: "Isolation Forest",
    color: "#8e8c86",
    rocAuc: 0.507,
    f1: 0.121,
    f2: 0.230,
    recall: 0.568,
    precision: 0.068,
    threshold: null,
    tn: 1457, fp: 1442, fn: 80, tp: 105,
  },
];

// ── Key Findings ──────────────────────────────────────────────────────
export const findings = [
  {
    number: "01",
    title: "Provider aggregation unlocks fraud signals",
    body:
      "Grouping 558k claims into 5,410 provider rows exposes billing patterns invisible at the claim level. Healthcare ROC AUC reaches 0.970 vs 0.848 on Oracle.",
  },
  {
    number: "02",
    title: "Oracle hit a structural ceiling at ~0.85 AUC",
    body:
      "With no linking IDs across claims, it's impossible to build cross-claim features. Every Oracle row is evaluated in isolation — limiting all models regardless of architecture.",
  },
  {
    number: "03",
    title: "XGBoost consistently outperforms NNs on tabular data",
    body:
      "Tree models exploit axis-aligned feature splits — exactly how fraud manifests in structured records. The gap is 0.007 AUC on Healthcare and 0.038 on Oracle.",
  },
  {
    number: "04",
    title: "Unsupervised methods reflect anomaly structure of data",
    body:
      "Isolation Forest scored 0.507 on Oracle (near-random) vs 0.792 on Healthcare — directly measuring how 'outlier-like' fraud appears in each feature space.",
  },
  {
    number: "05",
    title: "XGBoost's 0.14 threshold maximises recall at low cost",
    body:
      "Flagging a provider whenever fraud probability > 14% misses only 6 fraudsters while catching 95 out of 101 — the right trade-off when missing fraud far exceeds false alarm cost.",
  },
  {
    number: "06",
    title: "Feature engineering is the highest-leverage action",
    body:
      "total_reimbursed alone drove ~30.8% of XGBoost feature importance — but required joining 4 CSVs and aggregating 558k claims. No model sophistication compensates for skipping this step.",
  },
];
