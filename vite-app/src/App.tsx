import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PlacesPage from './pages/PlacesPage';
import MapPage from './pages/MapPage';
import AddPlacePage from './pages/AddPlacePage';
import PlaceDetailPage from './pages/PlaceDetailPage';
import LoginPage from './pages/LoginPage';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/places" element={<PlacesPage />} />
        <Route path="/place/:id" element={<PlaceDetailPage />} /> 
        <Route path="/map" element={<MapPage />} />
        <Route path="/add-place" element={<AddPlacePage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;