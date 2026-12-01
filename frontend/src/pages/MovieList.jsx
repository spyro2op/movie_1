import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { deleteMovie, getMovies } from '../services/movieApi';

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  async function fetchMovies() {
    try {
      setLoading(true);
      setError('');
      const data = await getMovies();
      setMovies(data);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Could not load movies. Make sure the backend server is running.'
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(movie) {
    const confirmed = window.confirm(`Are you sure you want to delete "${movie.movieName}"?`);
    if (!confirmed) return;

    try {
      setDeletingId(movie._id);
      setError('');
      setStatusMessage('');

      await deleteMovie(movie._id);

      setMovies((prev) => prev.filter((item) => item._id !== movie._id));
      setStatusMessage(`"${movie.movieName}" was deleted.`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete movie.');
    } finally {
      setDeletingId(null);
    }
  }

  function formatDate(dateString) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  return (
    <section className="card">
      <div className="list-header">
        <div>
          <h1>Created Movies</h1>
          <p>Showing {movies.length} available {movies.length === 1 ? 'movie' : 'movies'} in the database.</p>
        </div>
        <Link to="/" className="btn btn-primary">
          + Add Movie
        </Link>
      </div>

      {statusMessage && <div className="alert alert-success">{statusMessage}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <p className="empty-state">Loading movies...</p>
      ) : movies.length === 0 ? (
        <div className="empty-state">
          <p>No movies found in the database.</p>
          <Link to="/" className="alert-link">
            Add your first movie →
          </Link>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="movie-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Movie Name</th>
                <th>Casting</th>
                <th>Release Date</th>
                <th>Director</th>
                <th>Producer</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {movies.map((movie, index) => (
                <tr key={movie._id}>
                  <td>{index + 1}</td>
                  <td className="movie-name-cell">{movie.movieName}</td>
                  <td>{movie.casting}</td>
                  <td>{formatDate(movie.releaseDate)}</td>
                  <td>{movie.director}</td>
                  <td>{movie.producer}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => handleDelete(movie)}
                      disabled={deletingId === movie._id}
                    >
                      <Trash2 size={15} />
                      <span>{deletingId === movie._id ? 'Deleting...' : 'Delete'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default MovieList;
