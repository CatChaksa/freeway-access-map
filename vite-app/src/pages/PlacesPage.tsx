import { useState, useEffect } from 'react';
import { type Place } from '../types';
import Filter from '../components/Filter';
import PlaceList from '../components/PlaceList';
import Modal from '../components/Modal';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function PlacesPage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState(() => sessionStorage.getItem('placesSearch') || '');
  const [accessibility, setAccessibility] = useState(() => sessionStorage.getItem('placesAccessibility') || 'all');
  const [page, setPage] = useState(() => parseInt(sessionStorage.getItem('placesPage') || '1'));

  const [totalPages, setTotalPages] = useState(1);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  useEffect(() => {
    sessionStorage.setItem('placesSearch', search);
    sessionStorage.setItem('placesAccessibility', accessibility);
    sessionStorage.setItem('placesPage', page.toString());
  }, [search, accessibility, page]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      setLoading(true);
      try {
        const url = `${API_URL}/api/places?page=${page}&limit=10&accessibility=${accessibility}&search=${search}`;
        const response = await fetch(url, { signal: controller.signal });
        
        if (!response.ok) throw new Error('Помилка завантаження');
        
        const result = await response.json();
        setPlaces(result.data);
        setTotalPages(result.totalPages);
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    loadData();
    return () => controller.abort();
  }, [page, accessibility, search]);

  useEffect(() => {
    const savedScroll = sessionStorage.getItem('placesScroll');
    if (savedScroll) {
      window.scrollTo(0, parseInt(savedScroll));
    }
    const handleScroll = () => sessionStorage.setItem('placesScroll', window.scrollY.toString());
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [page]);

  const handleAccessibilityChange = (value: string) => {
    setAccessibility(value);
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  if (loading && places.length === 0) return <p className="places-state places-state--loading">⏳ Завантаження місць...</p>;
  if (error) return <p className="places-state places-state--error">❌ {error}</p>;

  return (
    <main className="places-page">
      <h2 className="page-title">Місця</h2>
      <p className="page-description">Перелік громадських місць з оцінкою доступності.</p>

      <Filter
        search={search}
        setSearch={handleSearchChange}
        accessibility={accessibility}
        setAccessibility={handleAccessibilityChange}
      />

      <section className="places-content">
        <PlaceList places={places} onOpen={(place) => setSelectedPlace(place)} />

        <section className="pagination">
          <button 
            onClick={() => setPage(1)} 
            disabled={page === 1}
            className="page-btn"
            title="На початок"
          >
            « Перша
          </button>

          <button 
            onClick={() => setPage(p => Math.max(1, p - 1))} 
            disabled={page === 1}
            className="page-btn"
          >
            ← Назад
          </button>

          <span className="page-info">
            Сторінка {page} з {totalPages}
          </span>

          <button 
            onClick={() => setPage(p => Math.min(totalPages, p + 1))} 
            disabled={page === totalPages}
            className="page-btn"
          >
            Вперед →
          </button>

          <button 
            onClick={() => setPage(totalPages)} 
            disabled={page === totalPages}
            className="page-btn"
            title="В кінець"
          >
            Остання »
          </button>
        </section>
      </section>

      <Modal place={selectedPlace} onClose={() => setSelectedPlace(null)} />
    </main>
  );
}

export default PlacesPage;