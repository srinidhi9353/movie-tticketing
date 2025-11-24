const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: String,
  language: String,
  genre: String,
  duration: String,
  releaseDate: String,
  poster: String,
  description: String,
  rating: Number,
  cast: [String],
  director: String,
  shows: [{ screenName: String, time: String, price: Number, seatsLeft: Number }]
});

module.exports = mongoose.model('Movie', movieSchema);