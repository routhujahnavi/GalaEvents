import React, { useState } from "react";
import "../styles/Step1.css";

const eventTypes = [
  { name: "Birthdays", icon: "🎂", image: "/jon-tyson-CP68p1fZS8k-unsplash.jpg" },
  { name: "Weddings", icon: "💒", image: "/wedding.webp" },
  { name: "Anniversaries", icon: "🌸", image: "/anniversary.webp" },
  { name: "Corporate Events", icon: "📈", image: "/corporate.avif" },
  { name: "Surprise Parties", icon: "🎈", image: "/surprise.avif" },
  { name: "Baby Showers", icon: "🍼", image: "/babyshowers.avif" },
  { name: "Bridal Showers", icon: "🍰", image: "/bridal shower.webp" },
  { name: "Graduation Parties", icon: "🎓", image: "/graduation party.webp" },
  { name: "Housewarming", icon: "🏠", image: "/house warming.jpg" },
  { name: "Engagements", icon: "💍", image: "/engagment.webp" },
  { name: "Theme Parties", icon: "🌟", image: "/themed parties.avif" }
];

const Step1 = ({ nextStep, handleChange, formData }) => {
  const [selected, setSelected] = useState(formData.eventType || "");

  const handleSelect = (type) => {
    setSelected(type);
    handleChange({ target: { name: "eventType", value: type } });
  };

  return (
    <div className="step1">
      <h3>Choose Your Event Type</h3>
      <div className="event-grid">
        {eventTypes.map((event, idx) => (
          <div
            key={idx}
            className={`event-card ${selected === event.name ? "selected" : ""}`}
            onClick={() => handleSelect(event.name)}
          >
            <img src={event.image} alt={event.name} />
            <p>{event.icon} {event.name}</p>
          </div>
        ))}
      </div>
      <div className="button-group">
        <button disabled>Back</button>
        <button disabled={!selected} onClick={nextStep}>Next Step</button>
      </div>
    </div>
  );
};

export default Step1;
