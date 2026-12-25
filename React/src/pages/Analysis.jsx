
import React, { useState } from "react";
import "./Analysis.css";

function Analysis() {
  const [formData, setFormData] = useState({
    age: "",
    sex: "",
    race: "",
    plasmaVolume: "",
    plasmaDNA: ""
  });

  const [classificationData, setClassificationData] = useState({
    ajccStage: "",
    histopathology: ""
  });

  const [result, setResult] = useState(null);
  const [classificationResult, setClassificationResult] = useState(null);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [classifying, setClassifying] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setResult(null);
    setClassificationResult(null);
    setError("");
  };

  // Handle classification input changes
  const handleClassificationChange = (e) => {
    setClassificationData({
      ...classificationData,
      [e.target.name]: e.target.value
    });

    setClassificationResult(null);
    setError("");
  };

  // Stage 1: Cancer Detection
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);
    setClassificationResult(null);

    try {
      const response = await fetch(
        "https://cancerai-backend-5mp9.onrender.com/predict",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      setResult(data);

    } catch (err) {
      setError(err.message || "Unable to connect to Backend");
    } finally {
      setLoading(false);
    }
  };

  // Stage 2: Cancer Classification
  const handleClassification = async (e) => {
    e.preventDefault();

    setClassifying(true);
    setError("");
    setClassificationResult(null);

    try {
      const response = await fetch(
        "https://cancerai-backend-5mp9.onrender.com/classify",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...formData,
            ...classificationData
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Classification failed");
      }

      setClassificationResult(data);

    } catch (err) {
      setError(err.message || "Unable to classify cancer type");
    } finally {
      setClassifying(false);
    }
  };

  return (
    <div className="analysis-page">

      <section className="analysis-header">
        <p>AI-POWERED RESEARCH</p>
        <h1>Sample <span>Analysis</span></h1>
        <p>
          Enter sample information to prepare it
          for AI-based analysis.
        </p>
      </section>

      <section className="analysis-container">
        <div className="analysis-card">

          <h2>Enter Sample Data</h2>

          <p>
            Please enter the required information
            for the research sample.
          </p>

          {/* Stage 1 Form */}
          <form onSubmit={handleSubmit}>

            <label>Age</label>
            <input
              type="number"
              name="age"
              placeholder="Enter age"
              min="1"
              max="120"
              value={formData.age}
              onChange={handleChange}
              required
            />

            <label>Sex</label>
            <select
              name="sex"
              value={formData.sex}
              onChange={handleChange}
              required
            >
              <option value="">Select Sex</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>

            <label>Race</label>
            <input
              type="text"
              name="race"
              placeholder="Enter race as in dataset"
              value={formData.race}
              onChange={handleChange}
              required
            />

            <label>Plasma Volume (mL)</label>
            <input
              type="number"
              step="any"
              min="0"
              name="plasmaVolume"
              placeholder="Enter plasma volume"
              value={formData.plasmaVolume}
              onChange={handleChange}
              required
            />

            <label>Plasma DNA Concentration (ng/mL)</label>
            <input
              type="number"
              step="any"
              min="0"
              name="plasmaDNA"
              placeholder="Enter DNA concentration"
              value={formData.plasmaDNA}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              className="analysis-button"
              disabled={loading}
            >
              {loading ? "Analyzing..." : "Analyze Sample"}
            </button>

          </form>

          {/* Stage 1 Result */}
          {result && (
            <div className="analysis-result">
              <h2>Stage 1: Cancer Detection</h2>

              <h3>
                Prediction: {result.prediction}
              </h3>

              <p>
                Cancer Probability:
                <strong> {result.cancer_probability}%</strong>
              </p>

              <p>
                Decision Threshold:
                <strong> {result.threshold}</strong>
              </p>

              <p className="result-note">
                Experimental research prediction only.
                This is not a medical diagnosis.
              </p>
            </div>
          )}

          {/* Stage 2 Form - Only if Cancer */}
          {result && result.prediction === "Cancer" && (
            <div className="classification-section">

              <h2>Stage 2: Cancer Classification</h2>

              <p>
                Enter the additional diagnostic information
                required by the research classification model.
              </p>

              <form onSubmit={handleClassification}>

                <label>AJCC Stage</label>
                <select
                  name="ajccStage"
                  value={classificationData.ajccStage}
                  onChange={handleClassificationChange}
                  required
                >
                  <option value="">Select AJCC Stage</option>
                  <option value="I">Stage I</option>
                  <option value="II">Stage II</option>
                  <option value="III">Stage III</option>
                </select>

                <label>Histopathology</label>
                <select
                  name="histopathology"
                  value={classificationData.histopathology}
                  onChange={handleClassificationChange}
                  required
                >
                  <option value="">Select Histopathology</option>
                  <option value="Adenocarcinoma">Adenocarcinoma</option>
                  <option value="Non-small cell lung cancer">
                    Non-small cell lung cancer
                  </option>
                  <option value="Invasive lobular carcinoma">
                    Invasive lobular carcinoma
                  </option>
                  <option value="Invasive ductal adenocarcinoma">
                    Invasive ductal adenocarcinoma
                  </option>
                  <option value="Invasive carcinoma (NOS)">
                    Invasive carcinoma (NOS)
                  </option>
                  <option value="Epithelial carcinoma">
                    Epithelial carcinoma
                  </option>
                  <option value="Squamous cell carcinoma">
                    Squamous cell carcinoma
                  </option>
                  <option value="Hepatocellular carcinoma">
                    Hepatocellular carcinoma
                  </option>
                  <option value="Cholangiocarcinoma">
                    Cholangiocarcinoma
                  </option>
                  <option value="Small cell">Small cell</option>
                  <option value="Metaplastic carcinoma">
                    Metaplastic carcinoma
                  </option>
                </select>

                <button
                  type="submit"
                  className="analysis-button"
                  disabled={classifying}
                >
                  {classifying
                    ? "Classifying..."
                    : "Classify Cancer"}
                </button>

              </form>

              <p className="result-note">
                Classification uses previously available
                diagnostic information. It is not a
                blood-only cancer diagnosis.
              </p>

            </div>
          )}

          {/* Stage 2 Result */}
          {classificationResult && (
            <div className="analysis-result">
              <h2>Stage 2: Classification Result</h2>

              <h3>
                Predicted Cancer Type:
                {" "}{classificationResult.cancer_type}
              </h3>

              <p>
                Model Confidence:
                <strong> {classificationResult.confidence}%</strong>
              </p>

              <p className="result-note">
                This is an experimental model prediction,
                not a confirmed medical diagnosis.
              </p>
            </div>
          )}

          {error && (
            <div className="analysis-error">
              {error}
            </div>
          )}

        </div>
      </section>

      <p className="medical-warning">
        Research prototype only. Do not enter real patient
        information or use this platform for medical diagnosis.
      </p>

    </div>
  );
}

export default Analysis;
