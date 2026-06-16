import React, { useState } from "react";
import "../styles/Step2.css";

const decorationOptions = [
  { label: "Minimal", icon: "✨", img: "/minimal.jpg" },
  { label: "Royal", icon: "👑", img: "/royal.avif" },
  { label: "Elegant", icon: "🌸", img: "/luxary.jpg" },
  { label: "Glamorous", icon: "💄", img: "/glamourous.jpg" },
  { label: "Rustic / Boho", icon: "🌿", img: "/rustic.webp" },
  { label: "DIY / Handmade", icon: "🎨", img: "/diy.jpg" },
  { label: "Modern Chic", icon: "💡", img: "/modern.jpg" },
  { label: "Color-themed", icon: "🌈", img: "/colorthemed.jpeg" },
  { label: "Traditional Indian", icon: "🪔", img: "/taraditional.jpeg" },
  { label: "Fantasy / Fairytale", icon: "🧚‍♀️", img: "/fanatsy.jpg" },
];

const Step2 = ({ formData, setFormData, nextStep, prevStep }) => {
  const [selectedStyle, setSelectedStyle] = useState(formData.decorationStyle || "");

  const handleSelection = (style) => {
    setSelectedStyle(style);
    setFormData({ ...formData, decorationStyle: style });
  };

  const handleNext = () => {
    if (selectedStyle) nextStep();
  };

  return (
    <div className="step2-container">
      <h2 className="step2-title">Select Decoration Style</h2>
      <div className="decoration-grid">
        {decorationOptions.map((option, index) => (
          <div
            key={index}
            className={`decoration-card ${selectedStyle === option.label ? "selected" : ""}`}
            onClick={() => handleSelection(option.label)}
          >
            <img src={option.img} alt={option.label} className="decoration-image" />
            <div className="decoration-label">
              <span>{option.icon}</span> {option.label}
            </div>
          </div>
        ))}
      </div>
      <div className="step2-buttons">
        <button className="back-btn" onClick={prevStep}>Back</button>
        <button className="next-btn" onClick={handleNext} disabled={!selectedStyle}>Next Step</button>
      </div>
    </div>
  );
};

export default Step2;
