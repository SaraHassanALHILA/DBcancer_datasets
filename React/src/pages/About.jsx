
import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <p>ABOUT OUR PROJECT</p>
        <h1>About <span>CancerAI</span></h1>
        <h3>Artificial Intelligence for Cancer Research</h3>

        <p className="about-intro">
          CancerAI is an AI-powered research project designed
          to explore blood sample data and support cancer
          detection research using machine learning.
        </p>
      </section>

      <section className="about-content">

        <div className="about-box">
          <h2>Our Mission</h2>
          <p>
            Our mission is to explore how artificial
            intelligence can analyze medical data and
            support research into early cancer detection.
          </p>
        </div>

        <div className="about-box">
          <h2>Our Vision</h2>
          <p>
            To contribute to the development of intelligent
            technologies that support medical research
            and improve data analysis.
          </p>
        </div>

      </section>

      <section className="technology">
        <h2>Technologies We Use</h2>

        <div className="tech-list">
          <span>Python</span>
          <span>Machine Learning</span>
          <span>Scikit-learn</span>
          <span>React.js</span>
          <span>Flask</span>
        </div>
      </section>

      <p className="about-warning">
        CancerAI is a research prototype and is not intended
        for medical diagnosis or treatment decisions.
      </p>

    </div>
  );
}

export default About;
