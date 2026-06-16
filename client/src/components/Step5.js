import React from 'react';
import '../styles/Step5.css';

const Step5 = ({ formData, setFormData, nextStep, prevStep }) => {
  const packages = [
    {
      name: 'Basic',
      price: 15000,
      features: [
        'Basic Decoration',
        'Photography (4 hours)',
        'Food for 50 guests',
        'Background Music'
      ]
    },
    {
      name: 'Standard',
      price: 35000,
      features: [
        'Enhanced Decoration',
        'Photography & Videography (6 hours)',
        'Food for 100 guests',
        'DJ for 4 hours',
        'Welcome Drinks'
      ]
    },
    {
      name: 'Premium',
      price: 80000,
      features: [
        'Luxury Decoration',
        'Photography & Videography (Full day)',
        'Gourmet Food for 200 guests',
        'DJ & Live Music',
        'Welcome Drinks & Mocktails',
        'Return Gifts',
        'Event Coordinator'
      ]
    }
  ];

  const addons = [
    { name: 'Return Gifts', price: 5000, description: 'Personalized gifts for guests' },
    { name: 'Photo Booth', price: 7500, description: 'With props and instant prints' },
    { name: 'Fireworks', price: 10000, description: '15-minute display' },
    { name: 'Live Band', price: 15000, description: '3-hour performance' }
  ];

  const handlePackageSelect = (selectedPackage) => {
    setFormData({ ...formData, package: selectedPackage });
  };

  const handleAddonToggle = (addonName) => {
    const updatedAddOns = formData.addOns || [];
    if (updatedAddOns.includes(addonName)) {
      setFormData({ ...formData, addOns: updatedAddOns.filter(a => a !== addonName) });
    } else {
      setFormData({ ...formData, addOns: [...updatedAddOns, addonName] });
    }
  };

  return (
    <div className="step5-container">
      <h2>Choose a Package</h2>
      <div className="package-options">
        {packages.map((pkg, idx) => (
          <div
            key={idx}
            className={`package-card ${formData.package?.name === pkg.name ? 'selected' : ''}`}
            onClick={() => handlePackageSelect(pkg)}
          >
            <h3>{pkg.name}</h3>
            <p className="price">₹{pkg.price.toLocaleString()}</p>
            <p className="desc">{
              pkg.name === 'Basic' ? 'Includes basic decoration, photography, and food for up to 50 guests.' :
              pkg.name === 'Standard' ? 'Enhanced decoration with themed elements, photography, videography, and food for up to 100 guests.' :
              'Luxury decoration, full-day photography and videography, gourmet food, and entertainment for up to 200 guests.'
            }</p>
            <ul>
              {pkg.features.map((feature, i) => (
                <li key={i}>✓ {feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="addons-title">Add-ons (Optional)</h3>
      <div className="addons-container">
        {addons.map((addon, idx) => (
          <div
            key={idx}
            className={`addon-card ${formData.addOns?.includes(addon.name) ? 'selected' : ''}`}
            onClick={() => handleAddonToggle(addon.name)}
          >
            <div className="addon-details">
              <h4>{addon.name}</h4>
              <p>{addon.description}</p>
            </div>
            <span className="addon-price">₹{addon.price.toLocaleString()}</span>
          </div>
        ))}
      </div>

      <div className="step-navigation">
        <button onClick={prevStep} className="back-btn">Back</button>
        <button onClick={nextStep} className="next-btn">Next Step</button>
      </div>
    </div>
  );
};

export default Step5;
