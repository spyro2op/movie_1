import { useState } from 'react';
import { Link } from 'react-router-dom';
import { createMovie } from '../services/movieApi';

const initialForm = {
  movieName: '',
  casting: '',
  releaseDate: '',
  director: '',
  producer: '',
};

function AddMovie() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [apiError, setApiError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (successMessage) setSuccessMessage('');
    if (apiError) setApiError('');
  }

  function validateForm() {
    const newErrors = {};

    const movieName = formData.movieName.trim();
    const casting = formData.casting.trim();
    const director = formData.director.trim();
    const producer = formData.producer.trim();
    const releaseDate = formData.releaseDate;

    if (!movieName) {
      newErrors.movieName = 'Movie name is required.';
    } else if (movieName.length < 2) {
      newErrors.movieName = 'Movie name must be at least 2 characters.';
    } else if (movieName.length > 100) {
      newErrors.movieName = 'Movie name must be under 100 characters.';
    }

    if (!casting) {
      newErrors.casting = 'Please enter casting details (actors, actresses, etc.).';
    } else if (casting.length < 2) {
      newErrors.casting = 'Casting must be at least 2 characters.';
    }

    if (!releaseDate) {
      newErrors.releaseDate = 'Release date is required.';
    } else {
      const year = new Date(releaseDate).getFullYear();
      if (Number.isNaN(year) || year < 1900 || year > 2035) {
        newErrors.releaseDate = 'Please enter a valid release date (year 1900 - 2035).';
      }
    }

    if (!director) {
      newErrors.director = 'Director name is required.';
    } else if (director.length < 2) {
      newErrors.director = 'Director name must be at least 2 characters.';
    } else if (/^\d+$/.test(director)) {
      newErrors.director = 'Director name cannot be only numbers.';
    }

    if (!producer) {
      newErrors.producer = 'Producer name is required.';
    } else if (producer.length < 2) {
      newErrors.producer = 'Producer name must be at least 2 characters.';
    } else if (/^\d+$/.test(producer)) {
      newErrors.producer = 'Producer name cannot be only numbers.';
    }

    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSuccessMessage('');
    setApiError('');

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);
      await createMovie({
        movieName: formData.movieName.trim(),
        casting: formData.casting.trim(),
        releaseDate: formData.releaseDate,
        director: formData.director.trim(),
        producer: formData.producer.trim(),
      });

      setSuccessMessage(`"${formData.movieName.trim()}" was saved to the database!`);
      setFormData(initialForm);
      setErrors({});
    } catch (error) {
      const message =
        error.response?.data?.message || 'Could not save movie. Make sure the backend server is running.';
      setApiError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card">
      <div className="card-header">
        <h1>Add New Movie</h1>
        <p>Fill in the movie details below and click Submit to save it to the database.</p>
      </div>

      {successMessage && (
        <div className="alert alert-success">
          <span>{successMessage}</span>
          <Link to="/movies" className="alert-link">
            View Movies →
          </Link>
        </div>
      )}

      {apiError && <div className="alert alert-error">{apiError}</div>}

      <form onSubmit={handleSubmit} className="movie-form" noValidate>
        <div className="form-group">
          <label htmlFor="movieName">Movie Name *</label>
          <input
            id="movieName"
            name="movieName"
            type="text"
            placeholder="e.g. Dhurandhar"
            value={formData.movieName}
            onChange={handleChange}
          />
          {errors.movieName && <span className="error-text">{errors.movieName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="casting">Casting (Actors, Actresses, etc.) *</label>
          <input
            id="casting"
            name="casting"
            type="text"
            placeholder="e.g. Ranveer Singh,Sanjay Dutt"
            value={formData.casting}
            onChange={handleChange}
          />
          {errors.casting && <span className="error-text">{errors.casting}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="releaseDate">Release Date *</label>
          <input
            id="releaseDate"
            name="releaseDate"
            type="date"
            value={formData.releaseDate}
            onChange={handleChange}
          />
          {errors.releaseDate && <span className="error-text">{errors.releaseDate}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="director">Director Name *</label>
            <input
              id="director"
              name="director"
              type="text"
              placeholder="e.g. Aditya Dhar"
              value={formData.director}
              onChange={handleChange}
            />
            {errors.director && <span className="error-text">{errors.director}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="producer">Producer Name *</label>
            <input
              id="producer"
              name="producer"
              type="text"
              placeholder="e.g. Aditya Dhar"
              value={formData.producer}
              onChange={handleChange}
            />
            {errors.producer && <span className="error-text">{errors.producer}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : 'Submit'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setFormData(initialForm);
              setErrors({});
              setSuccessMessage('');
              setApiError('');
            }}
          >
            Clear
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddMovie;
