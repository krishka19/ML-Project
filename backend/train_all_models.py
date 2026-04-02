import os
import joblib
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import IsolationForest
from xgboost import XGBClassifier
from sklearn.neural_network import MLPClassifier

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PATH = os.path.join(BASE_DIR, "dataset", "healthcare_fraud_preprocessed.csv")
MODEL_DIR = os.path.join(BASE_DIR, "backend", "saved_models")

os.makedirs(MODEL_DIR, exist_ok=True)

df = pd.read_csv(DATA_PATH)

X = df.drop(columns=["Provider", "PotentialFraud"])
y = df["PotentialFraud"].astype(int)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# Logistic Regression
lr = LogisticRegression(max_iter=1000)
lr.fit(X_train, y_train)

# Neural Network
nn = MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=300)
nn.fit(X_train, y_train)

# XGBoost
dist = y_train.value_counts().sort_index()
scale_pos_weight = dist[0] / dist[1]

xgb = XGBClassifier(
    objective="binary:logistic",
    eval_metric="auc",
    scale_pos_weight=scale_pos_weight,
)
xgb.fit(X_train, y_train)

# Isolation Forest (unsupervised)
iso = IsolationForest(contamination=0.1)
iso.fit(X_train)

# Save everything
joblib.dump({
    "feature_names": list(X.columns),
    "models": {
        "logistic": lr,
        "neural": nn,
        "xgboost": xgb,
        "isolation": iso
    }
}, os.path.join(MODEL_DIR, "all_models.pkl"))

print("All models saved ✅")
