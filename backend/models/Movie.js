const mongoose = require('mongoose');


const movieSchema = new mongoose.Schema(
  {
    movieName: {
      type: String,
      required: [true, 'Movie name is required'],
      trim: true,
      minlength: [2, 'Movie name must be at least 2 characters'],
      maxlength: [100, 'Movie name cannot exceed 100 characters'],
    },
    casting: {
      type: String,
      required: [true, 'Casting details are required'],
      trim: true,
      minlength: [2, 'Casting must be at least 2 characters'],
    },
    releaseDate: {
      type: Date,
      required: [true, 'Release date is required'],
    },
    director: {
      type: String,
      required: [true, 'Director name is required'],
      trim: true,
      minlength: [2, 'Director name must be at least 2 characters'],
    },
    producer: {
      type: String,
      required: [true, 'Producer name is required'],
      trim: true,
      minlength: [2, 'Producer name must be at least 2 characters'],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Movie', movieSchema);
