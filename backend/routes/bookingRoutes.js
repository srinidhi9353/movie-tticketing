const express = require('express');
const Booking = require('../models/Booking');
const Movie = require('../models/Movie');
const jwt = require('jsonwebtoken');
const router = express.Router();

function auth(req,res,next){
  const token = req.headers.authorization && req.headers.authorization.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token' });
  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  }catch(e){ return res.status(401).json({ message: 'Token invalid' });}
}

// create booking (mock payment)
// Body: { movieId, showIndex, seats: ["A1","A2"], amount }
router.post('/', auth, async (req,res) => {
  try{
    const { movieId, showIndex, seats, amount } = req.body;
    const movie = await Movie.findById(movieId);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    const show = movie.shows[showIndex];
    const booking = await Booking.create({
      user: req.user.id,
      movie: movie._id,
      show,
      seats,
      amount,
      paymentStatus: 'paid' // in a real app verify payment gateway signature
    });
    res.json({ booking });
  }catch(err){ res.status(500).json({ message: err.message }); }
});

module.exports = router;
