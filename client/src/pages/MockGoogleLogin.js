import React, { useState } from 'react';
import '../styles/MockGoogleLogin.css';

const MockGoogleLogin = () => {
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleSelectAccount = (name, email) => {
    setSelectedUser({ name, email });
    setLoading(true);

    setTimeout(() => {
      // Send user data to parent window
      if (window.opener) {
        window.opener.postMessage(
          {
            type: 'GOOGLE_SIGNIN_SUCCESS',
            user: { name, email },
          },
          window.location.origin
        );
      }
      window.close();
    }, 1500);
  };

  return (
    <div className="google-oauth-container">
      <div className="google-oauth-card">
        <div className="google-oauth-logo-header">
          <svg className="google-svg-logo" viewBox="0 0 24 24" width="24" height="24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <h2>Sign in with Google</h2>
          <p>to continue to GalaEvents</p>
        </div>

        {loading ? (
          <div className="google-oauth-loading">
            <div className="google-oauth-spinner"></div>
            <p>Signing you in as <strong>{selectedUser?.name}</strong>...</p>
          </div>
        ) : (
          <div className="google-oauth-accounts">
            <div
              className="google-oauth-account-row"
              onClick={() => handleSelectAccount('Jahnavi Santoshi', 'jahnavi.santoshi@gmail.com')}
            >
              <div className="google-oauth-avatar">J</div>
              <div className="google-oauth-info">
                <div className="google-oauth-name">Jahnavi Santoshi</div>
                <div className="google-oauth-email">jahnavi.santoshi@gmail.com</div>
              </div>
            </div>

            <div
              className="google-oauth-account-row"
              onClick={() => handleSelectAccount('Guest User', 'guest.user@gmail.com')}
            >
              <div className="google-oauth-avatar avatar-green">G</div>
              <div className="google-oauth-info">
                <div className="google-oauth-name">Guest User</div>
                <div className="google-oauth-email">guest.user@gmail.com</div>
              </div>
            </div>

            <div className="google-oauth-footer">
              <span className="google-oauth-link">Create account</span>
              <span className="google-oauth-btn-next">Next</span>
            </div>
          </div>
        )}
      </div>
      <div className="google-oauth-subfooter">
        <span>English (United States)</span>
        <div className="google-subfooter-links">
          <span>Help</span>
          <span>Privacy</span>
          <span>Terms</span>
        </div>
      </div>
    </div>
  );
};

export default MockGoogleLogin;
