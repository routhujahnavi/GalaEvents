// src/components/Footer.js

import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} EventVista. All Rights Reserved.</p>
      <p>Follow us on Instagram | Facebook | Twitter</p>
      <p>Contact: eventvista@email.com | +91 98765 43210</p>
    </footer>
  );
};

export default Footer;
