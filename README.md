# Insurance Fraud Detection — ML Dashboard

A machine learning project comparing supervised and unsupervised fraud detection across two datasets: **Medicare provider billing** (Healthcare) and **vehicle insurance claims** (Oracle). Includes a React dashboard with a Flask API backend.

---

## Project Structure

```
Insurance-Fraud-Detection-main/
├── backend/
│   ├── app.py                          # Flask API server
│   └── saved_models/
│       └── all_models.pkl              # Pre-trained model bundle
├── dataset/
│   ├── fraud_oracle_preprocessed.csv
│   └── healthcare_fraud_preprocessed.csv
├── frontend/
│   ├── src/
│   │   ├── App.jsx                     # Main app + tab layout
│   │   ├── components/                 # UI components
│   │   └── data/dashboardData.js       # Static metrics data
│   └── package.json
├── models/
│   ├── LogisticRegression.py
│   ├── NeuralNetworks.py
│   ├── XGBoost.py
│   └── IsolationForest.py
├── utils/
│   ├── preprocess_fraud_oracle.py
│   └── preprocess_healthcare_fraud.py
└── requirements.txt
```

---

## Prerequisites

- **Python 3.10+**
- **Node.js 18+** and **npm**

---

## Setup & Running

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd Insurance-Fraud-Detection-main
```

---

### 2. Run the Backend (Flask API)

The backend serves model predictions and metrics to the frontend.

**Install Python dependencies:**

```bash
pip install -r requirements.txt
pip install flask flask-cors
```

**Start the server:**

```bash
python backend/app.py
```

The API will be running at `http://127.0.0.1:5000`.

You should see:
```
✅ Models loaded successfully
 * Running on http://127.0.0.1:5000
```

> **Note:** You may see `InconsistentVersionWarning` messages from scikit-learn — these are safe to ignore. The models still load and work correctly.

**Available API endpoints:**

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/healthcare-metrics` | GET | Dashboard metrics for all 4 models |
| `/api/healthcare-feature-names` | GET | List of feature names for prediction form |
| `/api/predict-healthcare` | POST | Run fraud prediction with all 4 models |

---

### 3. Run the Frontend (React + Vite)

Open a **second terminal** window.

**Install Node dependencies:**

```bash
cd frontend
npm install
```

**Start the dev server:**

```bash
npm run dev
```

Open your browser at `http://localhost:5173`.

---

### Running Both Together (Quick Reference)

| Terminal | Command |
|----------|---------|
| Terminal 1 (backend) | `python backend/app.py` |
| Terminal 2 (frontend) | `cd frontend && npm run dev` |

---

## Dashboard Features

The dashboard has 5 tabs:

- **Overview** — Dataset summaries, fraud distribution charts, model approach overview
- **Healthcare** — Model comparison (cards, bar chart, confusion matrices) for the Medicare dataset
- **Oracle** — Model comparison for the vehicle insurance dataset
- **Predict** — Enter provider features and get real-time fraud probability from all 4 models (requires backend running)
- **Findings** — Key insights from the experiment

---

## Models

| Model | Type | Best AUC (Healthcare) | Best AUC (Oracle) |
|-------|------|-----------------------|-------------------|
| XGBoost | Supervised | 0.970 | 0.848 |
| Neural Network | Supervised | 0.964 | 0.810 |
| Logistic Regression | Supervised | 0.962 | 0.783 |
| Isolation Forest | Unsupervised | 0.792 | 0.507 |

---

## Retraining Models (Optional)

If you want to retrain the models from scratch:

```bash
# Step 1: Preprocess datasets
python utils/preprocess_healthcare_fraud.py
python utils/preprocess_fraud_oracle.py

# Step 2: Train individual models
python models/LogisticRegression.py
python models/NeuralNetworks.py
python models/XGBoost.py
python models/IsolationForest.py
```

> The Oracle model scripts are not in the current repo. Results are documented in `fraud_oracle_results.txt`.

---

## Building the Frontend for Production

```bash
cd frontend
npm run build
```

The production build will be in `frontend/dist/`.

---

## Troubleshooting

**Frontend shows "Backend not running" on the Predict tab**
→ Make sure the Flask server is started (`python backend/app.py`) before using the Predict tab.

**`ModuleNotFoundError: No module named 'flask'`**
→ Run `pip install flask flask-cors`.

**Port 5000 already in use**
→ Change the port in `backend/app.py` (last line) and update the fetch URLs in `frontend/src/components/PredictPanel.jsx`.

**`npm install` fails**
→ Make sure you're inside the `frontend/` directory when running it.
