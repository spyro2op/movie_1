const mongoose = require('mongoose');
const Movie = require('../models/Movie');

async function getMovies(req, res) {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch movies', error: error.message });
  }
}

async function createMovie(req, res) {
  try {
    const { movieName, casting, releaseDate, director, producer } = req.body;

    if (!movieName || !casting || !releaseDate || !director || !producer) {
      return res.status(400).json({ message: 'Please fill in all required fields' });
    }

    const parsedDate = new Date(releaseDate);
    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({ message: 'Please enter a valid release date' });
    }

    const newMovie = await Movie.create({
      movieName: movieName.trim(),
      casting: casting.trim(),
      releaseDate: parsedDate,
      director: director.trim(),
      producer: producer.trim(),
    });

    res.status(201).json({
      message: 'Movie saved successfully',
      movie: newMovie,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const firstError = Object.values(error.errors)[0]?.message || 'Invalid movie data';
      return res.status(400).json({ message: firstError });
    }
    res.status(500).json({ message: 'Failed to save movie', error: error.message });
  }
}

async function deleteMovie(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid movie ID' });
    }

    const deletedMovie = await Movie.findByIdAndDelete(id);

    if (!deletedMovie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.status(200).json({
      message: 'Movie deleted successfully',
      id: deletedMovie._id,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete movie', error: error.message });
  }
}

module.exports = {
  getMovies,
  createMovie,
  deleteMovie,
};
