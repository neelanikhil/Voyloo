// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import News from "./pages/News";
import Vault from "./pages/Vault";
import Advisors from "./pages/Advisors";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/news" element={<News />} />
    <Route path="/vault" element={<Vault />} />
    <Route path="/advisors" element={<Advisors />} />
      </Routes>
    </Router>
  );
}

export default App;
