import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Step1 from "../components/Step1";
import Step2 from "../components/Step2";
import Step3 from "../components/Step3";
import Step4 from "../components/Step4";
import Step5 from "../components/Step5";
import Step6 from "../components/Step6";
import Step7 from "../components/Step7";
import "../styles/EventPlanning.css";
import "../styles/PaymentModal.css";

const EventPlanning = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    eventType: '',
    decorationStyle: '',
    eventDate: '',
    selectedVendors: [],
    package: '',
    addOns: [],
    name: '',
    email: '',
    phone: '',
    paymentMethod: '',
  });

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('idle'); // 'idle' | 'processing' | 'success' | 'failed'
  const [paymentError, setPaymentError] = useState('');

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 7));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    // Validate Step 7 fields
    if (!formData.name || !formData.email || !formData.phone || !formData.paymentMethod) {
      alert('Please fill in all fields and select a payment method.');
      return;
    }
    setPaymentStatus('idle');
    setPaymentError('');
    setShowPaymentModal(true);
  };

  const handleConfirmPayment = async () => {
    setPaymentStatus('processing');
    setPaymentError('');
    
    try {
      // Simulate secure bank gateway authentication delay
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      const response = await fetch("http://localhost:5001/api/event/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: localStorage.getItem('userId') || "guest",
          eventType: formData.eventType,
          decoration: formData.decorationStyle,
          eventDate: formData.eventDate,
          vendors: formData.selectedVendors,
          package: formData.package.name || formData.package,
          addons: formData.addOns,
          paymentDetails: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            method: formData.paymentMethod,
          },
        }),
      });
  
      const result = await response.json();
  
      if (response.ok) {
        setPaymentStatus('success');
        console.log("✅ Event submitted:", result);
        // Wait 2.5s for success animation to finish, then alert and redirect
        setTimeout(() => {
          setShowPaymentModal(false);
          setPaymentStatus('idle');
          alert("🎉 Event booked successfully!");
          navigate('/');
        }, 2500);
      } else {
        console.error("❌ Backend error:", result);
        setPaymentStatus('failed');
        setPaymentError(result.error || "Transaction failed. Please try again.");
      }
    } catch (error) {
      console.error("❌ Submit failed:", error);
      setPaymentStatus('failed');
      setPaymentError("Network error or server unavailable. Please try again.");
    }
  };

  const renderPaymentModal = () => {
    if (!showPaymentModal) return null;

    const selectedPackage = formData.package || { name: 'Premium', price: 80000 };
    const selectedAddOns = formData.addOns || [];
    const addOnPrices = {
      'Live Band': 15000,
      'Photo Booth': 7500,
      'Fireworks': 10000,
      'Return Gifts': 5000,
    };
    const totalCost = (selectedPackage.price || 0) + selectedAddOns.reduce((acc, val) => acc + (addOnPrices[val] || 0), 0);

    return (
      <div className="payment-modal-overlay">
        <div className="payment-modal-card">
          <button className="payment-close-x" onClick={() => setShowPaymentModal(false)}>&times;</button>
          
          {paymentStatus === 'processing' && (
            <div className="payment-processing-view">
              <div className="secure-shield">🔒</div>
              <div className="payment-spinner"></div>
              <h3>Securing Your Transaction...</h3>
              <p>Please do not close this window or refresh the page.</p>
              <div className="secure-details">
                <span>Encrypting connection...</span>
                <span>Connecting to secure bank gateway...</span>
              </div>
            </div>
          )}

          {paymentStatus === 'success' && (
            <div className="payment-success-view">
              <div className="checkmark-circle">
                <div className="checkmark-stem"></div>
                <div className="checkmark-kick"></div>
              </div>
              <h2>Booking Confirmed!</h2>
              <p>Your payment of <strong>₹{totalCost.toLocaleString()}</strong> has been processed successfully.</p>
              <p className="redirect-note">Returning to home page...</p>
            </div>
          )}

          {paymentStatus === 'failed' && (
            <div className="payment-failed-view">
              <div className="failed-cross">❌</div>
              <h2>Transaction Failed</h2>
              <p className="failed-error">{paymentError}</p>
              <button className="try-again-btn" onClick={() => setPaymentStatus('idle')}>Try Again</button>
            </div>
          )}

          {paymentStatus === 'idle' && (
            <div className="payment-checkout-view">
              <div className="checkout-header">
                <h3>Secure Payment Gateway</h3>
                <span className="secure-badge">🛡️ PCI-DSS Compliant</span>
              </div>

              <div className="amount-banner">
                <span>Total Payable Amount</span>
                <h2>₹{totalCost.toLocaleString()}</h2>
              </div>

              {formData.paymentMethod === 'Card' && (
                <div className="payment-method-fields card-fields">
                  <div className="credit-card-preview">
                    <div className="card-chip"></div>
                    <div className="card-brand">VISA</div>
                    <div className="card-number-display">•••• •••• •••• ••••</div>
                    <div className="card-bottom">
                      <div className="card-holder-display">
                        <span className="lbl">CARDHOLDER</span>
                        <span className="val">{formData.name?.toUpperCase() || 'YOUR NAME'}</span>
                      </div>
                      <div className="card-expiry-display">
                        <span className="lbl">EXPIRES</span>
                        <span className="val">MM/YY</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card-inputs">
                    <div className="input-group">
                      <label>Card Number</label>
                      <input type="text" placeholder="1234 5678 9012 3456" maxLength="19" defaultValue="" required />
                    </div>
                    <div className="input-row">
                      <div className="input-group">
                        <label>Expiry Date</label>
                        <input type="text" placeholder="MM/YY" maxLength="5" defaultValue="" required />
                      </div>
                      <div className="input-group">
                        <label>CVV</label>
                        <input type="password" placeholder="•••" maxLength="3" defaultValue="" required />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {formData.paymentMethod === 'UPI' && (
                <div className="payment-method-fields upi-fields">
                  <div className="qr-code-section">
                    <div className="mock-qr-code">
                      <div className="qr-corner top-left"></div>
                      <div className="qr-corner top-right"></div>
                      <div className="qr-corner bottom-left"></div>
                      <div className="qr-corner bottom-right"></div>
                      <div className="qr-center-icon">Gala</div>
                      <div className="qr-lines">
                        <span></span><span></span><span></span><span></span><span></span>
                      </div>
                    </div>
                    <p className="qr-label">Scan QR Code using GPay, PhonePe, or BHIM UPI</p>
                  </div>
                  
                  <div className="divider-or"><span>OR</span></div>

                  <div className="input-group">
                    <label>Enter UPI ID (VPA)</label>
                    <input type="text" placeholder="username@upi" required />
                  </div>
                </div>
              )}

              {formData.paymentMethod === 'Net Banking' && (
                <div className="payment-method-fields netbanking-fields">
                  <label>Select Your Bank</label>
                  <div className="banks-grid">
                    <div className="bank-option selected-bank">
                      <span className="bank-icon">🏦</span>
                      <span>SBI</span>
                    </div>
                    <div className="bank-option">
                      <span className="bank-icon">🏦</span>
                      <span>HDFC</span>
                    </div>
                    <div className="bank-option">
                      <span className="bank-icon">🏦</span>
                      <span>ICICI</span>
                    </div>
                    <div className="bank-option">
                      <span className="bank-icon">🏦</span>
                      <span>Axis</span>
                    </div>
                  </div>
                </div>
              )}

              <button className="confirm-payment-btn" onClick={handleConfirmPayment}>
                Pay Securely ₹{totalCost.toLocaleString()}
              </button>
              
              <p className="secure-footer">
                🔐 Your connection is encrypted. 256-bit SSL Secure Checkout
              </p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1
        formData={formData}
        handleChange={handleChange}
        nextStep={handleNext}
      />;
      case 2:
        return <Step2
          formData={formData}
          setFormData={setFormData}
          nextStep={handleNext}
          prevStep={handleBack}
        />;
        case 3:
          return (
            <Step3
              formData={formData}
              setFormData={setFormData}
              nextStep={handleNext}
              prevStep={handleBack}
            />
          );
        
          case 4:
            return (
              <Step4
                formData={formData}
                setFormData={setFormData}  // <-- Add this line
                nextStep={handleNext}
                prevStep={handleBack}
              />
            );
          
            case 5:
              return (
                <Step5
                  formData={formData}
                  setFormData={setFormData}
                  nextStep={handleNext}
                  prevStep={handleBack}
                />
              );
            
      case 6:
        return <Step6 formData={formData} handleNext={handleNext} handleBack={handleBack} />;
      case 7:
        return <Step7 formData={formData} handleChange={handleChange} handleBack={handleBack} handleSubmit={handleSubmit} />;
      default:
        return null;
    }
  };

  return (
    <div className="event-planning-container">
      <div className="step-indicator">Step {currentStep} of 7</div>
      {renderStep()}
      {renderPaymentModal()}
    </div>
  );
};

export default EventPlanning;