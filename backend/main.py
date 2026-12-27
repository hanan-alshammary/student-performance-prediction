
import joblib
import pandas as pd

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Load the trained Machine Learning model
model = joblib.load("student_performance_model.pkl")

# Create FastAPI application
app = FastAPI(
    title="Student Performance Prediction System",
    description="Predict students' final grades using Machine Learning",
    version="1.0"
)

# Allow React frontend to connect to the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Student input data
class StudentData(BaseModel):
    school: str
    sex: str
    age: int
    address: str
    famsize: str
    Pstatus: str
    Medu: int
    Fedu: int
    Mjob: str
    Fjob: str
    reason: str
    guardian: str
    traveltime: int
    studytime: int
    failures: int
    schoolsup: str
    famsup: str
    paid: str
    activities: str
    nursery: str
    higher: str
    internet: str
    romantic: str
    famrel: int
    freetime: int
    goout: int
    Dalc: int
    Walc: int
    health: int
    absences: int


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Student Performance API is running!"
    }


# Prediction endpoint
@app.post("/predict")
def predict(data: StudentData):
    student_df = pd.DataFrame([data.dict()])
    prediction = model.predict(student_df)[0]

    grade = round(float(prediction), 2)

    if grade < 10:
        level = "Needs Improvement"
    elif grade < 15:
        level = "Average Performance"
    else:
        level = "High Performance"

    return {
        "predicted_grade": grade,
        "maximum_grade": 20,
        "performance_level": level
    }