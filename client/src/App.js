import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import EventPlanning from './pages/EventPlanning';
import AboutUs from './pages/AboutUs';
import Feedback from './pages/Feedback';
import LoginSignup from './pages/LoginSignup';
import MockGoogleLogin from './pages/MockGoogleLogin';
import Navbar from './components/Navbar';

function App() {
  const location = useLocation();
  const isMockGoogle = location.pathname === '/mock-google-login';

  return (
    <>
      {!isMockGoogle && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/EventPlanning" element={<EventPlanning />} />
        <Route path="/AboutUs" element={<AboutUs />} />
        <Route path="/Feedback" element={<Feedback />} />
        <Route path="/auth" element={<LoginSignup />} />
        <Route path="/mock-google-login" element={<MockGoogleLogin />} />
      </Routes>
    </>
  );
}

export default App;
