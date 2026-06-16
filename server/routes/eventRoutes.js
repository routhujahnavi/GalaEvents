const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

router.post('/submit', async (req, res) => {
  try {
    console.log('📥 Incoming form data:', req.body);

    const {
      userId,
      eventType,
      decoration,
      eventDate,  
      vendors,
      package: selectedPackage,
      addons,
      paymentDetails
    } = req.body;

    const newEvent = new Event({
      userId,
      eventType,
      decoration,
      eventDate,  // ✅ updated
      vendors,
      package: selectedPackage,
      addons,
      paymentDetails
    });

    await newEvent.save();
    console.log('✅ Event saved successfully!');
    res.status(201).json({ message: 'Event planning data saved successfully' });
  } catch (error) {
    console.error('❌ Error saving event:', error);
    res.status(500).json({ error: 'Failed to save event data' });
  }
});

module.exports = router;
