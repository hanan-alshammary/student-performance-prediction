
import { useState } from "react";
import "./App.css";

const fields = [
  { name: "school", label: "School", type: "select", options: ["GP", "MS"] },
  { name: "sex", label: "Gender", type: "select", options: ["F", "M"] },
  { name: "age", label: "Age", type: "number", min: 15, max: 22 },
  { name: "address", label: "Address Type", type: "select", options: ["U", "R"] },
  { name: "famsize", label: "Family Size", type: "select", options: ["GT3", "LE3"] },
  { name: "Pstatus", label: "Parent Status", type: "select", options: ["T", "A"] },
  { name: "Medu", label: "Mother's Education", type: "number", min: 0, max: 4 },
  { name: "Fedu", label: "Father's Education", type: "number", min: 0, max: 4 },
  { name: "Mjob", label: "Mother's Job", type: "select", options: ["teacher", "health", "services", "at_home", "other"] },
  { name: "Fjob", label: "Father's Job", type: "select", options: ["teacher", "health", "services", "at_home", "other"] },
  { name: "reason", label: "School Choice Reason", type: "select", options: ["home", "reputation", "course", "other"] },
  { name: "guardian", label: "Guardian", type: "select", options: ["mother", "father", "other"] },
  { name: "traveltime", label: "Travel Time", type: "number", min: 1, max: 4 },
  { name: "studytime", label: "Weekly Study Time", type: "number", min: 1, max: 4 },
  { name: "failures", label: "Past Class Failures", type: "number", min: 0, max: 4 },
  { name: "schoolsup", label: "School Support", type: "select", options: ["yes", "no"] },
  { name: "famsup", label: "Family Support", type: "select", options: ["yes", "no"] },
  { name: "paid", label: "Extra Paid Classes", type: "select", options: ["yes", "no"] },
  { name: "activities", label: "Extracurricular Activities", type: "select", options: ["yes", "no"] },
  { name: "nursery", label: "Attended Nursery", type: "select", options: ["yes", "no"] },
  { name: "higher", label: "Wants Higher Education", type: "select", options: ["yes", "no"] },
  { name: "internet", label: "Internet Access", type: "select", options: ["yes", "no"] },
  { name: "romantic", label: "In a Relationship", type: "select", options: ["yes", "no"] },
  { name: "famrel", label: "Family Relationship Quality", type: "number", min: 1, max: 5 },
  { name: "freetime", label: "Free Time", type: "number", min: 1, max: 5 },
  { name: "goout", label: "Going Out Frequency", type: "number", min: 1, max: 5 },
  { name: "Dalc", label: "Workday Alcohol Consumption", type: "number", min: 1, max: 5 },
  { name: "Walc", label: "Weekend Alcohol Consumption", type: "number", min: 1, max: 5 },
  { name: "health", label: "Health Status", type: "number", min: 1, max: 5 },
  { name: "absences", label: "School Absences", type: "number", min: 0, max: 93 },
];

const initialData = {
  school: "GP", sex: "F", age: 18, address: "U",
  famsize: "GT3", Pstatus: "T", Medu: 4, Fedu: 3,
  Mjob: "teacher", Fjob: "services", reason: "course",
  guardian: "mother", traveltime: 1, studytime: 2,
  failures: 0, schoolsup: "no", famsup: "yes",
  paid: "no", activities: "yes", nursery: "yes",
  higher: "yes", internet: "yes", romantic: "no",
  famrel: 4, freetime: 3, goout: 3, Dalc: 1,
  Walc: 2, health: 5, absences: 2,
};

function App() {
  const [formData, setFormData] = useState(initialData);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? value : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setPrediction(null);

    const payload = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [
        key,
        ["age", "Medu", "Fedu", "traveltime", "studytime",
          "failures", "famrel", "freetime", "goout",
          "Dalc", "Walc", "health", "absences"].includes(key)
          ? Number(value)
          : value,
      ])
    );

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Prediction request failed. Please check your inputs.");
      }

      const result = await response.json();
      setPrediction(result);
    } catch (err) {
      setError(err.message || "Unable to connect to the prediction server.");
    } finally {
      setLoading(false);
    }
  };

  const grade = prediction?.predicted_grade;

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="brand-icon">SP</div>
          <span>Student Analytics</span>
        </div>
        <span className="header-tag">Machine Learning Project</span>
      </header>

      <main className="container">
        <section className="hero">
          <span className="eyebrow">ACADEMIC ANALYTICS</span>
          <h1>Student Performance Prediction</h1>
          <p>
            Predict students' final academic grades using
            Machine Learning and student information.
          </p>
        </section>

        <div className="content-grid">
          <section className="form-card">
            <div className="section-heading">
              <div>
                <h2>Student Information</h2>
                <p>Enter the student's details below.</p>
              </div>
              <span className="field-count">30 FEATURES</span>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                {fields.map((field) => (
                  <div className="form-group" key={field.name}>
                    <label htmlFor={field.name}>{field.label}</label>

                    {field.type === "select" ? (
                      <select
                        id={field.name}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                      >
                        {field.options.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={field.name}
                        name={field.name}
                        type="number"
                        min={field.min}
                        max={field.max}
                        value={formData[field.name]}
                        onChange={handleChange}
                        required
                      />
                    )}
                  </div>
                ))}
              </div>

              <button className="predict-button" type="submit" disabled={loading}>
                {loading ? "Predicting..." : "Predict Student Performance →"}
              </button>
            </form>
          </section>

          <aside className="result-card">
            <div className="result-icon">✦</div>
            <span className="result-label">PREDICTION RESULT</span>
            <h2>Academic Performance</h2>

            {prediction ? (
              <>
                <div className="grade">
                  {grade}<span> / 20</span>
                </div>
                <div className="performance-level">
                  {prediction.performance_level}
                </div>
                
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.max(0, Math.min(100, grade / 20 * 100))}%`,
                    }}
                  />
                </div>
                <p className="result-description">
                  Predicted final grade based on the student's information.
                </p>
              </>
            ) : (
              <>
                <div className="empty-result">-- <span>/ 20</span></div>
                <p className="result-description">
                  Your prediction will appear here after submitting the form.
                </p>
              </>
            )}

            {error && <p className="error-message">{error}</p>}

            <div className="result-note">
              <strong>About this model</strong>
              <p>
                Random Forest Regressor trained on the UCI Student Performance
                dataset.
              </p>
            </div>
          </aside>
        </div>

        <footer>
          Student Performance Prediction System · Powered by Machine Learning
        </footer>
      </main>
    </div>
  );
}

export default App;
