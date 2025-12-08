// src/pages/Login.js
import React from 'react';
import { SignIn } from "@clerk/clerk-react";

const LoginPage = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <SignIn routing="path" path="/login" />
    </div>
  );
};

export default LoginPage;
