import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/movies';

export async function getMovies() {
  const response = await axios.get(API_URL);
  return response.data;
}

export async function createMovie(movieData) {
  const response = await axios.post(API_URL, movieData);
  return response.data;
}

export async function deleteMovie(id) {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
}
