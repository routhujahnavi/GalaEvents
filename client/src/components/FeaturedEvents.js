// src/components/FeaturedEvents.js

import React from 'react';
import '../styles/FeaturedEvents.css';

const events = [
    {
      title: 'Elegant Wedding',
      image: '/elegantwedding.jpeg',
      description: 'A sophisticated ceremony with floral decorations and personalized details.',
    },
    {
      title: 'Corporate Gala',
      image: '/coorporategala.png',
      description: 'Annual awards night with premium dining and entertainment.',
    },
    {
      title: 'Royal Birthday',
      image: '/royalbirthday.jpg',
      description: 'A themed celebration with custom decorations and premium catering.',
    },
    {
      title: 'Engagement Party',
      image: '/engamentintimate.jpg',
      description: 'Intimate gathering with romantic ambiance and custom details.',
    },
  ];
  

const FeaturedEvents = () => {
  return (
    <section className="featured-section">
      <h2 className="section-title">Our Featured Events</h2>
      <p className="section-subtitle">
        Take a look at some of our most successful events and get inspired for your own special occasion.
      </p>
      <div className="event-grid">
        {events.map((event, index) => (
          <div className="event-card" key={index}>
            <img src={event.image} alt={event.title} />
            <div className="event-content">
              <h3>{event.title}</h3>
              <p>{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedEvents;
