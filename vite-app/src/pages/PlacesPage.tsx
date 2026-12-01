import { useState, useEffect, useMemo } from 'react';
import { type Place } from '../types';
import Filter from '../components/Filter';
import PlaceList from '../components/PlaceList';
import Modal from '../components/Modal';

function PlacesPage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [accessibility, setAccessibility] = useState('all');

  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const response = await fetch('/freeway-access-map/data/places.json', { signal: controller.signal });
        if (!response.ok) throw new Error('Помилка завантаження');
        const data = await response.json();
        setPlaces(data);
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
  }, []);

  const filteredPlaces = useMemo(() => {
    return places.filter((place) => {
      if (accessibility !== 'all' && place.accessibility !== accessibility) {
        return false;
      }
      if (search) {
        const query = search.toLowerCase().trim();
        const name = place.name.toLowerCase();
        const address = place.address.toLowerCase();
        if (!name.includes(query) && !address.includes(query)) {
          return false;
        }
      }
      return true;
    });
  }, [places, search, accessibility]);

  if (loading) return <p className="places-state places-state--loading">⏳ Завантаження місць...</p>;
  if (error) return <p className="places-state places-state--error">❌ {error}</p>;

   return (
    <main className="places-page">
      <h2 className="page-title">Місця</h2>
      <p className="page-description">Перелік громадських місць з оцінкою доступності.</p>

      <Filter
        search={search}
        setSearch={setSearch}
        accessibility={accessibility}
        setAccessibility={setAccessibility}
      />

      <section className="places-content">
        <PlaceList places={filteredPlaces} onOpen={(place) => setSelectedPlace(place)} />
      </section>

      <Modal place={selectedPlace} onClose={() => setSelectedPlace(null)} />
    </main>
  );
}

export default PlacesPage;