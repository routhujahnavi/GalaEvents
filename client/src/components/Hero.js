import React from 'react';
import { useNavigate } from 'react-router-dom'; // ✅ Import this
import '../styles/Hero.css';

function Hero() {
  const navigate = useNavigate(); // ✅ Define it at the top of the component

  return (
    <section className="hero">
      <div className="overlay">
        <h1>Turning Moments into Memories</h1>
        <p>Premium event planning for all your special occasions</p>
        <button className="start-btn" onClick={() => navigate('EventPlanning')}>
          Start Planning
        </button>
      </div>
    </section>
  );
}

export default Hero;
