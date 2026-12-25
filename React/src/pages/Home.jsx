
import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">

          <p className="subtitle">
            AI-POWERED CANCER RESEARCH
          </p>

          <h1>
            Early Detection.
            <br />
            <span>Better Possibilities.</span>
          </h1>

          <p className="description">
            Using Artificial Intelligence to analyze blood
            sample data and support early cancer research
            and risk assessment.
          </p>

          <div className="hero-buttons">
            <a href="/analysis" className="primary-btn">
              Start Analysis
            </a>

            <a href="/about" className="secondary-btn">
              Learn More
            </a>
          </div>

        </div>

        <div className="hero-image">
          <div className="circle">
            <span>AI</span>
            <p>Medical Intelligence</p>
          </div>
        </div>
      </section>

      <section className="features">

        <h2>Our Research Focus</h2>

        <div className="feature-cards">

          <div className="feature-card">
            <h3>Early Detection</h3>
            <p>
              Supporting research into early cancer detection
              using blood sample data.
            </p>
          </div>

          <div className="feature-card">
            <h3>AI Analysis</h3>
            <p>
              Applying machine learning models to analyze
              medical data.
            </p>
          </div>

          <div className="feature-card">
            <h3>Risk Assessment</h3>
            <p>
              Exploring patterns that may help assess
              cancer-related risks.
            </p>
          </div>

        </div>
      </section>

      <p className="medical-note">
        Research prototype only. This platform does not
        provide medical diagnosis or replace professional
        medical advice.
      </p>

    </div>
  );
}

export default Home;
