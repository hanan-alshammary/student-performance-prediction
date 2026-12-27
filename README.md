
# Student Performance Prediction System

An academic analytics web application that predicts students' final grades using Machine Learning.

## Project Overview

This project uses student demographic, family, and academic information to predict the final academic grade (G3) on a scale of 0 to 20.

The system combines a React frontend, a FastAPI backend, and a trained Random Forest Regression model.

## Technologies Used

- Python
- Scikit-learn
- Pandas
- FastAPI
- React
- JavaScript
- Vite
- CSS

## Machine Learning

- Dataset: UCI Student Performance Dataset (Mathematics)
- Model: Random Forest Regressor
- Input: 30 student features
- Target: Final Grade (G3)
- Early prediction: Previous grades G1 and G2 are excluded.

### Model Evaluation

| Metric | Result |
|---|---:|
| MAE | 2.994 |
| RMSE | 3.751 |
| R² | 0.314 |

### Performance Classification

- Below 10: Needs Improvement
- 10 to below 15: Average Performance
- 15 to 20: High Performance

## Project Structure

```text
student-performance-prediction/
├── backend/
│   ├── main.py
│   └── student_performance_model.pkl
├── frontend/
│   ├── src/
│   ├── package.json
│   └── index.html
├── .gitignore
└── README.md
```

## How to Run

### 1. Backend

```bash
cd backend
python -m pip install fastapi uvicorn pandas scikit-learn joblib
uvicorn main:app --reload
```

Backend API:
http://127.0.0.1:8000

API Documentation:
http://127.0.0.1:8000/docs

### 2. Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend:
http://localhost:5173

## Dataset

UCI Student Performance Dataset:

https://archive.ics.uci.edu/dataset/320/student+performance

## Project Purpose

This project demonstrates how Machine Learning can support academic analytics by estimating student performance from available student information.

**Note:** Predictions are estimates and should not be treated as guaranteed academic outcomes.
