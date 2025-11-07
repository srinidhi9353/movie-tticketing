const express = require('express');
const Movie = require('../models/Movie');
const router = express.Router();

router.get('/', async (req,res) => {
  const q = req.query.q;
  const filter = q ? { title: { $regex: q, $options: 'i' } } : {};
  const movies = await Movie.find(filter).limit(100);
  res.json(movies);
});

router.get('/:id', async (req,res) => {
  const movie = await Movie.findById(req.params.id);
  if (!movie) return res.status(404).json({ message: 'Not found' });
  res.json(movie);
});

module.exports = router;
