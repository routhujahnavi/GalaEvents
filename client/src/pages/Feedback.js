import React, { useState } from 'react';
import '../styles/Feedback.css';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Bride • Wedding',
    date: 'March 15, 2023',
    rating: 5,
    feedback: `Working with GalaEvents was the best decision we made. They transformed our vision into reality and handled everything flawlessly. Every detail was perfect and our guests are still talking about how beautiful everything was!`
  },
  {
    name: 'Rajesh Kumar',
    role: 'CEO • Corporate Event',
    date: 'November 20, 2023',
    rating: 5,
    feedback: `The attention to detail was remarkable. Our annual gala received so many compliments from attendees and partners. The team at GalaEvents understood our brand and created an event that perfectly represented our company values.`
  },
  {
    name: 'Anita Patel',
    role: 'Mother • Baby Shower',
    date: 'January 8, 2024',
    rating: 4,
    feedback: `Beautiful decorations, perfect coordination, and so many thoughtful touches made the event stress-free and memorable. Everyone loved the themed decorations and activities. GalaEvents made this special day even more wonderful.`
  },
  {
    name: 'Vikram Singh',
    role: 'Groom • Engagement Party',
    date: 'February 14, 2024',
    rating: 5,
    feedback: `From the initial consultation to the final execution, GalaEvents exceeded our expectations. The venue looked magical, and the coordination was flawless. Our engagement party was everything we dreamed of and more.`
  },
];

const Feedback = () => {
  const [selectedRating, setSelectedRating] = useState('All Ratings');

  const handleRatingChange = (e) => {
    setSelectedRating(e.target.value);
  };

  const filteredTestimonials =
    selectedRating === 'All Ratings'
      ? testimonials
      : testimonials.filter(
          (testimonial) => testimonial.rating === parseInt(selectedRating)
        );

  return (
    <div className="feedback-container">
      <header className="feedback-header">
        <h1>Client Feedback</h1>
        <p>Hear what our clients have to say about their experience with us</p>
      </header>

      <div className="testimonial-section">
        <div className="section-header">
          <h2>Client Testimonials</h2>
          <div className="filter">
            <label htmlFor="ratingFilter">Filter by rating:</label>
            <select id="ratingFilter" onChange={handleRatingChange} value={selectedRating}>
              <option>All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
            </select>
          </div>
        </div>

        <div className="testimonial-grid">
          {filteredTestimonials.map((testimonial, index) => (
            <div className="testimonial-card" key={index}>
              <div className="stars">
                {'★'.repeat(testimonial.rating)}
                {'☆'.repeat(5 - testimonial.rating)}
              </div>
              <p className="feedback-text">"{testimonial.feedback}"</p>
              <div className="author-info">
                <h4>{testimonial.name}</h4>
                <p>{testimonial.role}</p>
              </div>
              <div className="date">{testimonial.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Feedback;
