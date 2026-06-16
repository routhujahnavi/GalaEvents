// src/components/FeedbackCarousel.js

import React from 'react';
import '../styles/FeedbackCarousel.css';

const feedbacks = [
  {
    name: 'Aarav M.',
    feedback: 'Amazing work! Our wedding was magical and stress-free!',
  },
  {
    name: 'Priya S.',
    feedback: 'They handled everything beautifully. Great professionalism!',
  },
  {
    name: 'Rahul K.',
    feedback: 'Highly recommended for corporate events. Smooth experience.',
  },
];

const FeedbackCarousel = () => {
  return (
    <section className="feedback-section">
      <h2 className="section-title">What Our Clients Say</h2>
      <div className="feedback-grid">
        {feedbacks.map((item, index) => (
          <div key={index} className="feedback-card">
            <p>"{item.feedback}"</p>
            <h4>- {item.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeedbackCarousel;
