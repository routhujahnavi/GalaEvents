import React, { useState, useEffect } from 'react';
import '../styles/LoginSignup.css';
import { signup, login, googleLogin } from '../api/authApi';
import { useNavigate } from 'react-router-dom'; // ✅ Import useNavigate

const LoginSignup = () => {
  const navigate = useNavigate(); // ✅ Initialize navigate
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const handleGoogleMessage = async (event) => {
      // Ensure the message is from our own origin
      if (event.origin !== window.location.origin) return;

      if (event.data && event.data.type === 'GOOGLE_SIGNIN_SUCCESS') {
        const { name, email } = event.data.user;
        setErrorMsg('');
        setSuccessMsg('Authenticating with Google...');

        try {
          const res = await googleLogin({ name, email });
          console.log('✅ Google login response:', res);

          localStorage.setItem('token', res.token);
          localStorage.setItem('userId', res.user?._id || '');
          localStorage.setItem('userName', res.user?.name || '');

          setSuccessMsg(`Welcome, ${res.user?.name}! Login successful.`);
          
          setTimeout(() => {
            navigate('/');
          }, 1000);
        } catch (err) {
          console.error('❌ Google Auth error:', err.response?.data || err.message);
          setErrorMsg('Google sign-in failed. Please try again.');
        }
      }
    };

    window.addEventListener('message', handleGoogleMessage);
    return () => {
      window.removeEventListener('message', handleGoogleMessage);
    };
  }, [navigate]);

  const handleGoogleClick = () => {
    const width = 500;
    const height = 600;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;
    
    window.open(
      '/mock-google-login',
      'google_signin',
      `width=${width},height=${height},left=${left},top=${top},status=no,location=no,toolbar=no,menubar=no`
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!isLogin && password !== confirmPassword) {
      setErrorMsg('Passwords do not match!');
      return;
    }

    try {
      if (isLogin) {
        // ✅ Login logic with redirect
        const res = await login({ email, password });
        console.log('✅ Logged in:', res);
        setSuccessMsg('Login successful!');

        localStorage.setItem('token', res.token); // optional
        localStorage.setItem('userId', res.user?._id || ''); // optional
        localStorage.setItem('userName', res.user?.name || ''); // Store user's name

        setTimeout(() => {
          navigate('/'); // ✅ Redirect to home after short delay
        }, 1000);
      } else {
        // ✅ Signup logic
        const res = await signup({ name: fullName, email, password });
        console.log('✅ Signed up:', res);
        setSuccessMsg('Signup successful!');
        setIsLogin(true);
        setFullName('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      console.error('❌ Auth error:', err.response?.data || err.message);
      setErrorMsg(err.response?.data?.message || 'Something went wrong.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Welcome to <span className="brand">GalaEvents</span></h2>

        <div className="tabs">
          <button className={isLogin ? 'active' : ''} onClick={() => setIsLogin(true)}>Login</button>
          <button className={!isLogin ? 'active' : ''} onClick={() => setIsLogin(false)}>Sign Up</button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="your@email.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          )}

          {errorMsg && <p className="error-msg">{errorMsg}</p>}
          {successMsg && <p className="success-msg">{successMsg}</p>}

          {isLogin && (
            <div className="forgot-password">
              <a href="/forgot-password" className="forgot-link">Forgot password?</a>
            </div>
          )}

          <button type="submit" className="submit-btn">
            {isLogin ? 'Login' : 'Sign Up'}
          </button>

          <div className="divider">Or continue with</div>

          <button type="button" className="google-btn" onClick={handleGoogleClick}>
            <img src="/googlelogo.png" alt="Google" />
            Google
          </button>

          <div className="back-home">
            <a href="/">Return to Home</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginSignup;
