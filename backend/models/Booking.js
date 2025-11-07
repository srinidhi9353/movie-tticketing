const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
  show: {
    screenName: String,
    time: String,
    price: Number
  },
  seats: [String],
  amount: Number,
  paymentStatus: { type: String, default: 'pending' }
},{ timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
