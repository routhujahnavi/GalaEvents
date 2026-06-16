const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  userId: String,
  eventType: String,
  decoration: String,
  eventDate: String, // or Date, depending on how you store it
  vendors: [String],
  package: String,
  addons: [String],
  paymentDetails: Object
});

module.exports = mongoose.model('Event', EventSchema);
