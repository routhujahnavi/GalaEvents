import React from 'react';
import '../styles/Step7.css';

const Step7 = ({ formData, handleChange, handleBack, handleSubmit }) => {
  

  const { name, email, phone} = formData;

  const selectedPackage = formData.package || {
    name: 'Premium',
    price: 80000,
    features: []
  };

  const selectedAddOns = formData.addOns || [];

  const addOnPrices = {
    'Live Band': 15000,
    'Photo Booth': 8000,
    'Fireworks': 10000,
    'Return Gifts': 5000,
  };

  const totalAddOnCost = selectedAddOns.reduce(
    (acc, addOn) => acc + (addOnPrices[addOn] || 0),
    0
  );

  const totalCost = selectedPackage.price + totalAddOnCost;

  

  const onSubmit = () => {
    if (!name || !email || !phone || !formData.paymentMethod) {

      alert('Please fill in all fields and select a payment method.');
      return;
    }
  
    // Use the parent handler to submit
    handleSubmit();
  };
  

  return (
    <div className="step7-container">
      <h2>Payment</h2>

      <div className="summary-box">
        <h3>Order Summary</h3>
        <div className="summary-item">
          <span>Package: {selectedPackage.name}</span>
          <span>₹{selectedPackage.price.toLocaleString()}</span>
        </div>
        <div className="summary-item">
          <span>Add-ons:</span>
          <div className="addons-list">
            {selectedAddOns.length > 0 ? (
              selectedAddOns.map((addOn, index) => (
                <div key={index} className="addon-line">
                  <span>{addOn}</span>
                  <span>₹{addOnPrices[addOn]?.toLocaleString() || 0}</span>
                </div>
              ))
            ) : (
              <span>None</span>
            )}
          </div>
        </div>
        <hr />
        <div className="summary-total">
          <strong>Total</strong>
          <strong>₹{totalCost.toLocaleString()}</strong>
        </div>
      </div>

      <div className="form-fields">
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          value={name}
          onChange={handleChange}
          placeholder="Enter your full name"
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={email}
          onChange={handleChange}
          placeholder="Enter your email"
        />

        <label>Phone Number</label>
        <input
          type="text"
          name="phone"
          value={phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
        />

        <label>Payment Method</label>
        <select
  name="paymentMethod"
  value={formData.paymentMethod || ""}
  onChange={handleChange}
>
  <option value="">Select payment method</option>
  <option value="UPI">UPI</option>
  <option value="Card">Credit/Debit Card</option>
  <option value="Net Banking">Net Banking</option>
</select>

      </div>

      <div className="step7-buttons">
        <button className="back-btn" onClick={handleBack}>Back</button>
        <button className="pay-btn" onClick={onSubmit}>Pay Now</button>
      </div>
    </div>
  );
};

export default Step7;
