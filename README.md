# Movie Manager (MERN Stack - Beginner Friendly)

A simple full-stack Movie Management application built with **React**, **Express**, and **MongoDB**.

## Architecture (High-Level Design)

```text
[ Website (React) ]  <--->  [ REST API (Express) ]  <--->  [ Database (MongoDB) ]
```

1. **Website (`frontend/`)**: React app with two screens:
   - **Add Movie (`/`)**: Form with validations to create a new movie.
   - **View Movies (`/movies`)**: Table showing all saved movies with a **Delete** button.
2. **REST API (`backend/`)**: Express server handling 3 simple API routes:
   - `POST /api/movies` — Save a new movie
   - `GET /api/movies` — Get all movies
   - `DELETE /api/movies/:id` — Delete a movie by ID
3. **Database (MongoDB)**: Stores movie records using a Mongoose schema.

---

## Project Structure

```text
Movie_1/
├── backend/
│   ├── config/db.js               # Connects to MongoDB
│   ├── models/Movie.js            # Movie fields & schema rules
│   ├── controllers/movieController.js  # Functions for Create, Get, Delete
│   ├── routes/movieRoutes.js      # API URL routes (/api/movies)
│   ├── index.js                   # Express server entry file
│   └── .env                       # PORT and MONGO_URI settings
│
└── frontend/
    └── src/
        ├── services/movieApi.js   # Axios calls to backend API
        ├── components/Navbar.jsx  # Top navigation links
        ├── pages/AddMovie.jsx     # Screen 1: Create Movie + Validations
        ├── pages/MovieList.jsx    # Screen 2: Show Movies + Delete
        └── App.jsx                # Page routes (/ and /movies)
```

---

## How to Run the Project

### 1. Start MongoDB
Make sure MongoDB is running locally on `mongodb://127.0.0.1:27017` (or update `MONGO_URI` in `backend/.env`).

### 2. Start Backend (REST API)
```bash
cd backend
npm run dev
```
Backend runs at `http://localhost:5000`.

### 3. Start Frontend (Website)
Open a second terminal:
```bash
cd frontend
npm run dev
```
Frontend runs at `http://localhost:5173`.
