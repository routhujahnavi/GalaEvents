import React from 'react';
import '../styles/Step6.css';

const Step6 = ({ formData, handleBack, handleNext }) => {
  const {
    eventType,
    decorationStyle,
    eventDate,
    vendors = [],
    package: selectedPackage = { name: '', price: 0 },
    addOns = [],
  } = formData;

  const addOnPrices = {
    'Live Band': 15000,
    'Photo Booth': 8000,
    'Fireworks': 10000,
    'Return Gifts': 5000,
  };

  const totalAddOnCost = addOns.reduce(
    (sum, item) => sum + (addOnPrices[item] || 0),
    0
  );

  const totalCost = selectedPackage.price + totalAddOnCost;

  const formattedDate = eventDate
    ? new Date(eventDate).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : 'Not selected';

  return (
    <div className="step6-container">
      <h2 className="step6-title">Review Your Event</h2>

      <div className="summary-card">
        {/* Event Details */}
        <div className="summary-section">
          <h3>Event Details</h3>
          <div className="details-grid">
            <div>
              <div className="label">Event Type</div>
              <div className="value">{eventType}</div>
            </div>
            <div>
              <div className="label">Decoration Style</div>
              <div className="value">{decorationStyle}</div>
            </div>
            <div>
              <div className="label">Event Date</div>
              <div className="value">{formattedDate}</div>
            </div>
            <div>
              <div className="label">Package</div>
              <div className="value">
                {selectedPackage.name} – ₹{selectedPackage.price.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Vendors */}
        <div className="summary-section">
          <h3>Selected Vendors</h3>
          {vendors.length > 0 ? (
            <div className="pill-container">
              {vendors.map((vendor, index) => (
                <div className="pill" key={index}>{vendor}</div>
              ))}
            </div>
          ) : (
            <p>No vendors selected</p>
          )}
        </div>

        {/* Add-ons */}
        <div className="summary-section">
          <h3>Add-ons</h3>
          {addOns.length > 0 ? (
            <div className="pill-container">
              {addOns.map((item, index) => (
                <div className="pill" key={index}>
                  {item} – ₹{addOnPrices[item]?.toLocaleString() || 0}
                </div>
              ))}
            </div>
          ) : (
            <p>No add-ons selected</p>
          )}
        </div>

        {/* Total Estimate */}
        <div className="summary-section next-steps">
          <div className="total-cost">Estimated Total: ₹{totalCost.toLocaleString()}</div>
          <div className="note">
            Final price will be confirmed after consultation with vendors.
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="step6-buttons">
          <button className="back-btn" onClick={handleBack}>Back</button>
          <button className="next-btn" onClick={handleNext}>Proceed to Payment</button>
        </div>
      </div>
    </div>
  );
};

export default Step6;
