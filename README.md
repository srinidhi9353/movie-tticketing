# BookMyShow-like Movie Ticket Booking (Kannada-focused)

This project contains a simple BookMyShow-inspired UI with:
- Backend: Express + MongoDB (seeded Kannada movies)
- Frontend: React + Tailwind via CDN for quick styling
- JWT Authentication (register/login)
- Mock booking & payment flow (booking stored as paid)

## How to run

### Backend
1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Make sure MongoDB is running locally and .env `MONGO_URI` is correct.
3. Seed data:
   ```bash
   npm run seed
   ```
4. Start server:
   ```bash
   npm start
   ```
Server runs at http://localhost:5000

### Frontend
1. In a new terminal:
   ```bash
   cd frontend
   npm install
   npm run start
   ```
2. Open the URL printed by Vite (usually http://localhost:5173)

## Notes
- Payment flow is mocked for demo. Replace with Razorpay/Stripe integration for production.
- Poster images are linked from Wikimedia and public URLs.
- Styling uses Tailwind CDN for quick BookMyShow-like look.

Enjoy — the zip in this workspace contains the full project.
