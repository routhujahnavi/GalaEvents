import React, { useState } from "react";
import "../styles/Step3.css";

const Step3 = ({ formData, setFormData, nextStep, prevStep }) => {
  const [selectedDate, setSelectedDate] = useState(formData.eventDate || "");

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    setFormData({ ...formData, eventDate: e.target.value });
  };

  const handleNext = () => {
    if (selectedDate) nextStep();
  };

  return (
    <div className="step3-container">
      <h2 className="step3-title">Choose Your Event Date</h2>

      <div className="date-picker-wrapper">
        <div className="date-input-wrapper">
          <img src="https://img.icons8.com/ios-glyphs/30/calendar--v1.png" alt="calendar" />
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            className="date-input"
            min={new Date().toISOString().split("T")[0]}
          />
        </div>
      </div>

      <div className="step3-buttons">
        <button className="back-btn" onClick={prevStep}>Back</button>
        <button className="next-btn" onClick={handleNext} disabled={!selectedDate}>
          Next Step
        </button>
      </div>
    </div>
  );
};

export default Step3;
