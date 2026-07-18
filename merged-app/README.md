# Movie App (merged)

A single MERN app combining three previously separate projects:

- **movie-details-page** — browse movies + details
- **movieBooking** — seat selection + booking
- **movie_home** (`movie-be` + `movie`) — auth (register/login) and the navbar/login UI

One flow: browse movies → pick a showtime → select seats → book.

## Structure

```
movie-app/
├── client/     React app (CRA) — browsing, movie details, booking, login
└── server/     Express app — auth, movies, shows, bookings (one MongoDB)
```

## What changed during the merge

- **One backend, one MongoDB connection**, mounted at:
  - `/api/auth/*` — register, login (from `movie-be`)
  - `/api/movies/*` — list, get by id, create (from `movie-details-page`)
  - `/api/movies/:movieId/shows`, `/api/shows/:showId/seats`, `/api/bookings/*` (from `movieBooking`)
- **`Show` now references a real `Movie` document** (`show.movie`, an ObjectId) instead of a free-text `movieTitle` string, so a booking is always tied to a movie you can actually browse.
- **One frontend build tool (CRA)**. The Vite app (`movie_home/movie`) only had the navbar and login popup built out — those were ported into the CRA app as `Navbar.jsx` and `Login.jsx`. The Vite project itself is not part of the merged app.
- **Routing added**: `/` (home), `/movie/:movieId`, `/booking/:showId` via `react-router-dom`.
- **Auth wired end-to-end**: logging in via the navbar stores a JWT in `localStorage`; the booking flow sends it as a Bearer token, matching `movie-be`'s `JWT_SECRET`.
- **No more hardcoded API URLs or secrets.** Both client and server read the API base URL / Mongo URI / JWT secret from `.env`.

## ⚠️ Before you do anything else

`movie-details-page`'s original backend had a **live MongoDB Atlas username and password hardcoded in `server.js`**, committed to a public GitHub repo. If you haven't already, rotate that database user's password in Atlas now. This merged app does not use that hardcoded value — it reads `MONGO_URI` from `.env` — but the old credential is still exposed in your repo's git history until you rotate it and consider scrubbing history.

## Setup

```bash
# 1. Install dependencies
npm run install:all

# 2. Configure environment
cp server/.env.example server/.env      # fill in MONGO_URI and JWT_SECRET
cp client/.env.example client/.env      # defaults to http://localhost:5000/api

# 3. Seed sample movies + shows
npm run seed

# 4. Run client + server together
npm run dev
```

Client: http://localhost:3000
Server: http://localhost:5000

## Known gaps / next steps

- `POST /api/movies/create` is unauthenticated — anyone can add a movie. Add an admin check via the existing `verifyToken` middleware before going to production.
- `middleware/auth.js` has a `SKIP_AUTH=true` dev bypass carried over from `movieBooking` — keep it `false` outside local testing.
- No password-reset or email-verification flow exists yet (not part of the original `movie-be` auth module).
- Payment is mocked (`mockProcessPayment` in `bookingController.js`) — swap for a real gateway (Stripe/Razorpay) before going live.
