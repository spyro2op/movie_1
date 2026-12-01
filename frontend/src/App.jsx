import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import AddMovie from './pages/AddMovie';
import MovieList from './pages/MovieList';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<AddMovie />} />
            <Route path="/movies" element={<MovieList />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
