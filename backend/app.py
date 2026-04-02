from flask import Flask, jsonify, request
from flask_cors import CORS
import json
import os
import joblib
import pandas as pd

# --------------------------------------------------
# Setup
# --------------------------------------------------

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Model path (ALL 4 models)
MODEL_PATH = os.path.join(BASE_DIR, "backend", "saved_models", "all_models.pkl")

# Load model bundle
model_bundle = None
if os.path.exists(MODEL_PATH):
    model_bundle = joblib.load(MODEL_PATH)
    print("✅ Models loaded successfully")
else:
    print("❌ Model file not found:", MODEL_PATH)


# --------------------------------------------------
# 1. Healthcare Metrics (Dashboard)
# --------------------------------------------------

@app.route("/api/healthcare-metrics", methods=["GET"])
def healthcare_metrics():
    try:
        distribution_path = os.path.join(BASE_DIR, "json", "distribution_healthcare.json")

        with open(distribution_path, "r") as f:
            dist = json.load(f)

        non_fraud = int(dist["0"])
        fraud = int(dist["1"])
        total = non_fraud + fraud
        fraud_rate = round((fraud / total) * 100, 1)

        data = {
            "quickStats": {
                "dataset": total,
                "fraudRate": f"{fraud_rate}%",
                "bestAuc": 0.970,
                "bestF1": 0.711
            },
            "models": [
                {
                    "name": "XGBoost",
                    "color": "#b8731a",
                    "rocAuc": 0.970,
                    "f1": 0.711,
                    "recall": 0.980,
                    "precision": 0.560
                },
                {
                    "name": "Neural Network",
                    "color": "#5a53c5",
                    "rocAuc": 0.965,
                    "f1": 0.673,
                    "recall": 0.911,
                    "precision": 0.535
                },
                {
                    "name": "Logistic Reg.",
                    "color": "#1f5ea8",
                    "rocAuc": 0.958,
                    "f1": 0.654,
                    "recall": 0.921,
                    "precision": 0.500
                },
                {
                    "name": "Isolation Forest",
                    "color": "#8e8c86",
                    "rocAuc": 0.891,
                    "f1": 0.485,
                    "recall": 0.911,
                    "precision": 0.330
                }
            ],
            "findings": [
                "XGBoost is the strongest model on the healthcare dataset.",
                "Healthcare fraud is easier to detect than Oracle fraud.",
                "Isolation Forest performs much better here than on Oracle.",
                "Provider-level aggregation significantly improves performance."
            ]
        }

        return jsonify(data)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# --------------------------------------------------
# 2. Feature Names (for frontend form)
# --------------------------------------------------

@app.route("/api/healthcare-feature-names", methods=["GET"])
def healthcare_feature_names():
    if model_bundle is None:
        return jsonify({"error": "Model not loaded"}), 500

    return jsonify({
        "features": model_bundle["feature_names"]
    })


# --------------------------------------------------
# 3. Prediction using ALL 4 models
# --------------------------------------------------

@app.route("/api/predict-healthcare", methods=["POST"])
def predict_healthcare():
    if model_bundle is None:
        return jsonify({"error": "Model not loaded"}), 500

    payload = request.get_json()

    if not payload:
        return jsonify({"error": "No input data provided"}), 400

    feature_names = model_bundle["feature_names"]
    models = model_bundle["models"]

    # Build input row
    row = {}
    for feature in feature_names:
        try:
            row[feature] = float(payload.get(feature, 0))
        except (ValueError, TypeError):
            return jsonify({"error": f"Invalid value for feature: {feature}"}), 400

    X_input = pd.DataFrame([row], columns=feature_names)

    results = {}

    try:
        # Logistic Regression
        prob_lr = models["logistic"].predict_proba(X_input)[0][1]
        results["Logistic Regression"] = round(float(prob_lr), 4)

        # Neural Network
        prob_nn = models["neural"].predict_proba(X_input)[0][1]
        results["Neural Network"] = round(float(prob_nn), 4)

        # XGBoost
        prob_xgb = models["xgboost"].predict_proba(X_input)[0][1]
        results["XGBoost"] = round(float(prob_xgb), 4)

        # Isolation Forest → convert anomaly score
        iso_score = models["isolation"].decision_function(X_input)[0]
        iso_prob = 1 - (iso_score + 1) / 2
        iso_prob = max(0.0, min(1.0, float(iso_prob)))

        results["Isolation Forest"] = round(iso_prob, 4)

    except Exception as e:
        return jsonify({"error": f"Prediction error: {str(e)}"}), 500

    return jsonify({
        "results": results
    })


# --------------------------------------------------
# Run server
# --------------------------------------------------

if __name__ == "__main__":
    app.run(debug=True, port=5000)