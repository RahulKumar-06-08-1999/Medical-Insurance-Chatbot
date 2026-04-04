import React from "react";
import GoogleSignInButton from "./GoogleSignInButton";
import "./AuthStyles.css";

const WelcomePage = () => {
  return (
    <div className="auth-welcome-page">
      <div className="auth-welcome-container">
        <div className="auth-welcome-header">
          <h1>Cancer Care Assistance</h1>
          <p>Your trusted partner for cancer insurance support</p>
        </div>

        <div className="auth-welcome-illustration">
          <div className="auth-chat-illustration">
            <div className="auth-chat-bubble ai">
              <p>
                Hello! I'm your cancer insurance assistant. How can I help you
                today?
              </p>
            </div>
            <div className="auth-chat-bubble user">
              <p>I need information about my coverage for cancer treatments.</p>
            </div>
            <div className="auth-chat-bubble ai">
              <p>
                I'd be happy to explain your coverage options and benefits for
                cancer treatments. We're here to support you every step of the
                way.
              </p>
            </div>
          </div>
        </div>

        <div className="auth-welcome-action">
          <p>Sign in securely to access your insurance support</p>
          <GoogleSignInButton />
        </div>

        <div className="auth-welcome-footer">
          <p>Your health information is protected under HIPAA compliance</p>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
