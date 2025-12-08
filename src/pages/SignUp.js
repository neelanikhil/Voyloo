// src/pages/SignUp.js
import React from 'react';
import { SignUp } from "@clerk/clerk-react";

const SignUpPage = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      {/* To restrict registration to specific email domains,
          you need to configure this in your Clerk Dashboard.
          Go to: Email, Phone, Username > Email addresses > Allowed domains for sign-ups
          and add '.edu' and '.edu.in' to the allowed domains. */}
      <SignUp routing="path" path="/sign-up" />
    </div>
  );
};

export default SignUpPage;
