import React from 'react';
import '../styles/AboutHome.css';

const AboutHome = () => {
  return (
    <section className="about-home">
      <div className="about-text">
        <h2>Our Legacy</h2>
        <p>
          With over a decade of experience, EventPlanner has curated unforgettable moments for thousands of clients. From grand weddings to intimate gatherings, our team pours love and creativity into every detail.
        </p>
        <a href="/about" className="learn-more">Learn More →</a>
      </div>
    </section>
  );
};

export default AboutHome;
