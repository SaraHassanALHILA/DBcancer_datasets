import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Cancer<span>AI</span>
      </div>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/analysis">Analysis</a>
      </div>

      <a href="/analysis" className="nav-button">
        Start Analysis
      </a>
    </nav>
  );
}

export default Navbar;
             