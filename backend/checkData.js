const mongoose = require('mongoose');
require('dotenv').config();
const Movie = require('./models/Movie');

async function checkData() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const movies = await Movie.find({});
    console.log('Movies in database:');
    movies.forEach(movie => {
      console.log(`- ${movie.title}: ${movie.poster}`);
    });
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

checkData();