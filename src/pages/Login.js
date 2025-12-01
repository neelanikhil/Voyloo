// src/pages/Login.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Navigate to dashboard on form submit
    navigate("/dashboard");
  };

  return (
    <div className="app-root">
      {/* Background blobs */}
      <div className="bg-blob bg-blob-left" />
      <div className="bg-blob bg-blob-right" />

      <header className="app-header">
        <div className="logo-circle">V</div>
        <h1 className="brand-name">Voyloo</h1>
        <p className="brand-tagline">Immigration Journey Simplified</p>
      </header>

      <main className="card-wrapper">
        <div className="login-card">
          {/* Secure login badge */}
          <div className="secure-badge">
            <span className="secure-icon">🛡️</span>
            <span>Secure University Login</span>
          </div>

          <h2 className="card-title">Welcome Back</h2>
          <p className="card-subtitle">
            Sign in with your university email to continue
          </p>

          {/* Email input */}
          <form className="form" onSubmit={handleSubmit}>
            <label className="field-label" htmlFor="email">
              University Email Address
            </label>

            <div className="email-input-wrapper">
              <span className="email-icon">@</span>
              <input
                id="email"
                type="email"
                required
                placeholder="you@university.edu"
                className="email-input"
              />
            </div>

            <p className="helper-text">Only .edu email addresses are accepted</p>

            <button type="submit" className="primary-button">
              Send Verification Code
              <span className="arrow">›</span>
            </button>
          </form>

          {/* Why Voyloo section */}
          <div className="why-section">
            <h3 className="why-title">Why Voyloo?</h3>
            <ul className="why-list">
              <li>
                <span className="check-icon">✔</span>
                Track your visa timeline &amp; deadlines
              </li>
              <li>
                <span className="check-icon">✔</span>
                Secure document vault storage
              </li>
              <li>
                <span className="check-icon">✔</span>
                AI-powered immigration assistant
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Login;
