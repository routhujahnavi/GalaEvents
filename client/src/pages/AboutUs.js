import React from 'react';
import '../styles/AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-container">
<section className="our-story-section">
  <div className="story-text">
    <h2>Our Story</h2>
    <div className="underline"></div>
    <p>
      GalaEvents was founded with a simple yet powerful vision: to create extraordinary events that transform important
      moments into lifelong memories. What began as a small team of passionate event planners has grown into one of India's
      premier event planning companies.
    </p>
    <p>
      From intimate family celebrations to grand corporate galas, our expert team brings creativity, precision, and a
      personal touch to every project we undertake. We believe that the perfect event requires both meticulous planning and
      inspired design.
    </p>
    <p>
      Over the years, we've had the privilege of being part of thousands of special moments, working with clients from
      diverse backgrounds to create events that reflect their unique personalities and visions.
    </p>
  </div>

  <div className="story-image-container">
    <img src="/sumatra-weddings-tyKLwDFdrCU-unsplash.jpg" alt="Event table" className="story-image" />
    <div className="event-count-box">
      <h3>1000+</h3>
      <p>Events Organized</p>
    </div>
  </div>
</section>

      {/* Meet Our Team */}
      <section className="section team">
        <h2>Meet Our Team</h2>
        <div className="team-members">
          <div className="member">
            <img src="/male1.webp" alt="Team Member" />
            <h4>Jane Doe</h4>
            <p>Founder&Creative Director</p>
            <p className="text-muted-foreground text-sm">
                  With over 15 years of experience in event planning, Jane brings creative vision and leadership to every project.
            </p>
          </div>
          <div className="member">
            <img src="/female.webp" alt="Team Member" />
            <h4>Sruti</h4>
            <p>Operations Manager</p>
            <p className="text-muted-foreground text-sm">
                  Sruti ensures flawless execution of every event with her exceptional organizational skills and attention to detail.
                </p>
          </div>
          <div className="member">
            <img src="/male2.jpg" alt="Team Member" />
            <h4>Yashwanth</h4>
            <p>Design Specialist</p>
            <p className="text-muted-foreground text-sm">
                  With an eye for aesthetics, Yashwanth creates stunning visual designs that transform venues into magical spaces.
                </p>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="section services">
        <h2>Our Services</h2>
        <div className="service-cards">
          <div className="card">
            <img src="/ev1.avif" alt="Service" />
            <h4>Event Planning</h4>
            <p>Complete planning for all kinds of events from start to finish.</p>
          </div>
          <div className="card">
            <img src="/d1.jpg" alt="Service" />
            <h4>Decor & Design</h4>
            <p>Elegant and custom decor themes tailored to your vision.</p>
          </div>
          <div className="card">
            <img src="/vm.webp" alt="Service" />
            <h4>Vendor Management</h4>
            <p>Top-rated vendor coordination to handle every detail smoothly.</p>
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="section journey">
        <h2>Our Journey</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="dot"></div>
            <div>
              <h4>2018 <span>Founded</span></h4>
              <p>We began our journey with a passion for creating memorable experiences.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="dot"></div>
            <div>
              <h4>2020 <span>100+ Events</span></h4>
              <p>Milestone of planning and executing over a hundred events successfully.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="dot"></div>
            <div>
              <h4>2024 <span>Nationwide Reach</span></h4>
              <p>Expanded our services across multiple cities with a strong vendor network.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
