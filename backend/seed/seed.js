/**
 * Run: node seed/seed.js
 * Make sure MONGO_URI in .env points to your MongoDB.
 */
const mongoose = require('mongoose');
require('dotenv').config();
const Movie = require('../models/Movie');

const movies = [
  {
    title: "Kantara",
    language: "Kannada",
    genre: "Action, Drama",
    duration: "2h 30m",
    releaseDate: "2022-09-30",
    poster: "https://upload.wikimedia.org/wikipedia/en/d/d7/Kantara_poster.jpg",
    description: "A fiery young man clashes with nature and folklore in a mysterious village in coastal Karnataka.",
    rating: 9.0,
    shows: [
      { screenName: "PVR Orion Mall", time: "10:00 AM", price: 180, seatsLeft: 120 },
      { screenName: "PVR Orion Mall", time: "04:45 PM", price: 200, seatsLeft: 120 }
    ]
  },
  {
    title: "KGF Chapter 2",
    language: "Kannada",
    genre: "Action, Thriller",
    duration: "2h 48m",
    releaseDate: "2022-04-14",
    poster: "https://upload.wikimedia.org/wikipedia/en/d/d0/K.G.F_Chapter_2.jpg",
    description: "Rocky continues his journey to control the gold mines and faces new powerful enemies.",
    rating: 8.5,
    shows: [
      { screenName: "INOX Garuda Mall", time: "02:30 PM", price: 220, seatsLeft: 100 },
      { screenName: "INOX Garuda Mall", time: "09:15 PM", price: 250, seatsLeft: 100 }
    ]
  },
  {
    title: "Sapta Sagaradaache Ello",
    language: "Kannada",
    genre: "Romantic Drama",
    duration: "2h 25m",
    releaseDate: "2023-09-01",
    poster: "https://upload.wikimedia.org/wikipedia/en/2/22/Sapta_Sagaradaache_Ello_poster.jpg",
    description: "A heart-wrenching love story that explores longing, time, and distance.",
    rating: 8.8,
    shows: [
      { screenName: "PVR Orion Mall", time: "01:30 PM", price: 150, seatsLeft: 120 }
    ]
  },
  {
    title: "777 Charlie",
    language: "Kannada",
    genre: "Comedy, Drama",
    duration: "2h 16m",
    releaseDate: "2022-06-10",
    poster: "https://upload.wikimedia.org/wikipedia/en/4/4a/777_Charlie.jpg",
    description: "A loner man's life changes forever when he meets an energetic dog named Charlie.",
    rating: 8.9,
    shows: [
      { screenName: "PVR Orion Mall", time: "08:00 PM", price: 170, seatsLeft: 120 }
    ]
  }
];

async function seed(){
  await mongoose.connect(process.env.MONGO_URI);
  await Movie.deleteMany({});
  await Movie.insertMany(movies);
  console.log('Seeded movies');
  process.exit(0);
}

seed().catch(err=>{ console.error(err); process.exit(1); });
