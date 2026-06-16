import React, { useState } from 'react';
import "../styles/Step4.css";


const vendors = [
  { name: 'Elegant Decorations', type: 'Decorator', rating: '4.8', location: 'Mumbai', image: '/elegantdeco.avif' },
  { name: 'Tasty Bites Catering', type: 'Caterer', rating: '4.7', location: 'Delhi', image: '/tastybites.jpg' },
  { name: 'Capture Moments', type: 'Photographer', rating: '4.9', location: 'Bangalore', image: '/catupuremom.jpg' },
  { name: 'Sound of Music', type: 'Music', rating: '4.6', location: 'Chennai', image: '/soundofmome.jpg' },
  { name: 'Sweet Delights', type: 'Bakery', rating: '4.8', location: 'Hyderabad', image: '/sweet.jpg' },
  { name: 'Event Spaces', type: 'Venue', rating: '4.5', location: 'Pune', image: '/eventspace.jpg' }
];

const Step4 = ({ formData, setFormData, nextStep, prevStep }) => {
  const [selectedVendors, setSelectedVendors] = useState(formData.vendors || []);

  const toggleVendor = (vendorName) => {
    const updatedVendors = selectedVendors.includes(vendorName)
      ? selectedVendors.filter((v) => v !== vendorName)
      : [...selectedVendors, vendorName];
    setSelectedVendors(updatedVendors);
    setFormData({ ...formData, vendors: updatedVendors });
  };

  const handleNext = () => nextStep();

  return (
    <div className="step-container">
      <h2>Select Vendors</h2>
      <p>Choose the vendors you'd like to work with for your event. You can select multiple vendors.</p>

      <div className="vendor-grid">
        {vendors.map((vendor, index) => (
          <div
            key={index}
            className={`vendor-card ${selectedVendors.includes(vendor.name) ? 'selected' : ''}`}
            onClick={() => toggleVendor(vendor.name)}
          >
            <img src={vendor.image} alt={vendor.name} />
            <div className="vendor-info">
              <h3>{vendor.name}</h3>
              <p>{vendor.type}</p>
              <p>{vendor.rating} ★ {vendor.location}</p>
              <input
                type="checkbox"
                checked={selectedVendors.includes(vendor.name)}
                readOnly
              />
            </div>
          </div>
        ))}
      </div>

      <div className="navigation-buttons">
        <button onClick={prevStep} className="back-button">Back</button>
        <button onClick={handleNext} className="next-button">Next Step</button>
      </div>
    </div>
  );
};

export default Step4;
