import { Routes, Route } from 'react-router-dom';
import './css/App.css'
import Home from './Pages/Home';
import Favorites from './Pages/Favorites';
import NavBar from './components/navBar';
import { MovieProvider } from './context/MovieContext';


function App() {

  return (
    <MovieProvider>
      <NavBar />
      <main className='main-content'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </MovieProvider>

  );
}

export default App;
