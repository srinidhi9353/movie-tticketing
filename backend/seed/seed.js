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
    poster: "https://akm-img-a-in.tosshub.io/indiatoday/images/story/202210/Kantara_1_1200x768.jpeg?VersionId=cg8qm90nqeCXkGwEzydAKHyIh7KNrmCW",
    description: "A fiery young man clashes with nature and folklore in a mysterious village in coastal Karnataka.",
    rating: 9.0,
    cast: ["Rishab Shetty", "Sapthami Gowda", "Kishore Kumar G.", "Achyuth Kumar"],
    director: "Rishab Shetty",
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
    cast: ["Yash", "Sanjay Dutt", "Raveena Tandon", "Srinidhi Shetty"],
    director: "Prashanth Neel",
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
    cast: ["Rakshit Shetty", "Shruthi Hariharan", "Sapthami Gowda"],
    director: "Hemanth M. Rao",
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
    cast: ["Rishab Shetty", "Sangeetha Sringeri", "Puneeth Rajkumar"],
    director: "Kiranraj K.",
    shows: [
      { screenName: "PVR Orion Mall", time: "08:00 PM", price: 170, seatsLeft: 120 }
    ]
  },
  // New movies added
  {
    title: "Rishabhada Antya Hridaya",
    language: "Kannada",
    genre: "Drama",
    duration: "2h 15m",
    releaseDate: "2023-12-15",
    poster: "https://upload.wikimedia.org/wikipedia/en/5/5f/Raayan_poster.jpg",
    description: "A middle-class man's journey through life's challenges and his relationship with his family.",
    rating: 8.2,
    cast: ["Rakshit Shetty", "Sapthami Gowda", "Achyuth Kumar"],
    director: "Hemanth M. Rao",
    shows: [
      { screenName: "INOX Garuda Mall", time: "11:00 AM", price: 160, seatsLeft: 110 },
      { screenName: "PVR Vega City", time: "06:30 PM", price: 190, seatsLeft: 110 }
    ]
  },
  {
    title: "Vikrant Rona",
    language: "Kannada",
    genre: "Mystery, Thriller",
    duration: "2h 20m",
    releaseDate: "2022-07-29",
    poster: "https://upload.wikimedia.org/wikipedia/en/3/3a/Vikrant_Rona_poster.jpg",
    description: "A mysterious thriller about a journalist investigating strange events in a remote village.",
    rating: 8.0,
    cast: ["Sudeep", "Neetha Ashok", "Ananth Nag"],
    director: "Anup Bhandari",
    shows: [
      { screenName: "PVR Vega City", time: "03:15 PM", price: 170, seatsLeft: 90 }
    ]
  },
  {
    title: "Dia",
    language: "Kannada",
    genre: "Romance, Drama",
    duration: "2h 28m",
    releaseDate: "2020-02-07",
    poster: "https://upload.wikimedia.org/wikipedia/en/4/45/Dia_2020_film_poster.jpg",
    description: "A romantic drama about a college student's journey through love, life, and music.",
    rating: 8.3,
    cast: ["Prem", "Diganth", "Aishwarya Rajesh"],
    director: "Ashok Teja",
    shows: [
      { screenName: "INOX Garuda Mall", time: "07:00 PM", price: 160, seatsLeft: 100 },
      { screenName: "PVR Orion Mall", time: "10:30 PM", price: 180, seatsLeft: 100 }
    ]
  },
  {
    title: "Lucifer",
    language: "Kannada",
    genre: "Action, Thriller",
    duration: "2h 35m",
    releaseDate: "2019-09-05",
    poster: "https://upload.wikimedia.org/wikipedia/en/b/b5/Lucifer_film_poster.jpg",
    description: "A police officer's journey as he fights against corruption and crime in the city.",
    rating: 8.4,
    cast: ["Sudeep", "Manoj Bajpayee", "Sonarika Bhadoria"],
    director: "Prashanth Neel",
    shows: [
      { screenName: "PVR Vega City", time: "12:00 PM", price: 180, seatsLeft: 85 },
      { screenName: "INOX Garuda Mall", time: "05:00 PM", price: 200, seatsLeft: 85 }
    ]
  },
  {
    title: "Mandya to Mumbai",
    language: "Kannada",
    genre: "Comedy, Drama",
    duration: "2h 18m",
    releaseDate: "2023-04-21",
    poster: "https://upload.wikimedia.org/wikipedia/en/9/9c/Mandya_to_Mumbai_poster.jpg",
    description: "A hilarious journey of a man traveling from Mandya to Mumbai in search of his love.",
    rating: 7.8,
    cast: ["Rishab Shetty", "Dhananjay", "Srujan Lokesh"],
    director: "Sunil Kumar Desai",
    shows: [
      { screenName: "PVR Orion Mall", time: "02:00 PM", price: 150, seatsLeft: 115 }
    ]
  },
  {
    title: "Krack",
    language: "Kannada",
    genre: "Action, Thriller",
    duration: "2h 32m",
    releaseDate: "2021-04-23",
    poster: "https://upload.wikimedia.org/wikipedia/en/7/75/Krack_poster.jpg",
    description: "An action-packed thriller about a police officer who takes on the underworld.",
    rating: 8.1,
    cast: ["Ravi Teja", "Sreeleela", "Varalakshmi Sarathkumar"],
    director: "Gopi Naidu",
    shows: [
      { screenName: "PVR Vega City", time: "09:00 PM", price: 190, seatsLeft: 95 }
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