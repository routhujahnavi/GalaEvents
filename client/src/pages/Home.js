import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import FeaturedEvents from '../components/FeaturedEvents';
import FeedbackCarousel from '../components/FeedbackCarousel';
import AboutHome from '../components/AboutHome';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedEvents />
      <FeedbackCarousel />
      <AboutHome />
      <Footer />
    </>
  );
};

export default Home;

