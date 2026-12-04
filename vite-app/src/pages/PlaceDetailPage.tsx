import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { type Place } from '../types';
import ReviewSection from '../components/ReviewSection';

function PlaceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [place, setPlace] = useState<Place | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPlace() {
      try {
        const response = await fetch('/freeway-access-map/data/places.json');
        if (!response.ok) throw new Error('Помилка завантаження');
        const data: Place[] = await response.json();
        const foundPlace = data.find((p) => p.id === Number(id));
        
        if (foundPlace) {
          setPlace(foundPlace);
        } else {
          setError('Місце не знайдено');
        }
      } catch (err) {
        setError('Не вдалося завантажити дані');
      } finally {
        setLoading(false);
      }
    }
    loadPlace();
  }, [id]);

  if (loading) return <p className="places-state places-state--loading">⏳ Завантаження...</p>;
  if (error) return <p className="places-state places-state--error">❌ {error}</p>;
  if (!place) return null;

  return (
    <main>
      <Link to="/places" className="back-link">
          ← Назад до місць
      </Link>

      <section className="place-detail">
        <img src={`/freeway-access-map/${place.image}`} alt={place.name} className="place-detail__image" />
        <h2>{place.name}</h2>
        <p><strong>Адреса:</strong> {place.address}</p>
        <p><strong>Рівень доступності:</strong> {place.accessibilityLabel}</p>
        <p><strong>Години роботи:</strong> {place.hours}</p>
        <p>{place.description}</p>

        <ul className="modal__features">
          <li>{place.hasRamp ? '✅' : '❌'} Пандус</li>
          <li>{place.hasElevator ? '✅' : '❌'} Ліфт</li>
          <li>{place.hasAccessibleToilet ? '✅' : '❌'} Доступний туалет</li>
        </ul>
      </section>
     <ReviewSection placeId={place.id} />
    </main>
  );
}

export default PlaceDetailPage;