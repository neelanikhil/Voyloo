// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import News from "./pages/News";
import Vault from "./pages/Vault";
import Advisors from "./pages/Advisors";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<><SignedOut><Login /></SignedOut><SignedIn><Navigate to="/dashboard" /></SignedIn></>} />
        <Route path="/sign-up" element={<><SignedOut><SignUp /></SignedOut><SignedIn><Navigate to="/dashboard" /></SignedIn></>} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route
          path="/dashboard"
          element={<><SignedIn><Dashboard /></SignedIn><SignedOut><RedirectToSignIn /></SignedOut></>}
        />
        <Route
          path="/news"
          element={<><SignedIn><News /></SignedIn><SignedOut><RedirectToSignIn /></SignedOut></>}
        />
        <Route
          path="/vault"
          element={<><SignedIn><Vault /></SignedIn><SignedOut><RedirectToSignIn /></SignedOut></>}
        />
        <Route
          path="/advisors"
          element={<><SignedIn><Advisors /></SignedIn><SignedOut><RedirectToSignIn /></SignedOut></>}
        />
      </Routes>
    </Router>
  );
}

export default App;
