import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { type Place } from '../types';
import EditPlaceForm from '../components/EditPlaceForm';
import ReviewSection from '../components/ReviewSection';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function PlaceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [place, setPlace] = useState<Place | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    async function loadPlace() {
      try {
        const response = await fetch(`${API_URL}/api/places/${id}`);
        if (!response.ok) throw new Error('Помилка завантаження');
        const data: Place = await response.json();
        setPlace(data);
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

    const isPlaceholder = !place.image || place.image === 'images/placeholder.jpg';
  const isExternalUrl = place.image && place.image.startsWith('http');

  const imageUrl = isPlaceholder 
    ? `/images/placeholder1.jpg` 
    : isExternalUrl 
      ? place.image 
      : `${API_URL}/${place.image}`;

  const token = localStorage.getItem('token');

  return (
    <main>
      <Link to="/places" className="back-link">
        ← Назад до місць
      </Link>

      <section className="place-detail">
        {isEditing ? (
          <EditPlaceForm 
            place={place} 
            onSave={(updated) => {
              setPlace(updated);
              setIsEditing(false);
            }} 
            onCancel={() => setIsEditing(false)} 
          />
        ) : (
          <>
            <img 
                src={imageUrl} 
                alt={place.name} 
                className="place-detail__image"
                loading="lazy"
            />
            <header className="place-detail__header">
                <h2>{place.name}</h2>

                {token && (
                    <button className="edit-btn" onClick={() => setIsEditing(true)} title="Редагувати">
                        ✏️
                    </button>
                )}
            </header>
            
            <p><strong>Адреса:</strong> {place.address}</p>
            <p><strong>Область:</strong> {place.region || '—'}</p>
            <p><strong>Місто:</strong> {place.city || '—'}</p>
            <p>
              <strong>Тип закладу:</strong> {place.description ? place.description.split('Рейтинг')[0].replace('Тип: ', '').trim() : '—'}
            </p>
            <p>
              <strong>Рейтинг доступності:</strong> {place.description ? (place.description.split('Рейтинг доступності: ')[1] || '—') : '—'}
            </p>
            <p><strong>Години роботи:</strong> {place.hours || '—'}</p>
            <p>
              <strong>Сайт:</strong> {place.website ? <a href={place.website} target="_blank" rel="noopener noreferrer">{place.website}</a> : '—'}
            </p>

            {place.accessibility_criteria && place.accessibility_criteria.length > 0 && (
                <section className="accessibility-details">
                    <details>
                        <summary className="accessibility-summary">
                            <strong>Деталі доступності</strong> 
                            <span className="criteria-count">({place.accessibility_criteria.length} пунктів)</span>
                        </summary>
                        <ul className="criteria-list">
                            {place.accessibility_criteria.map((crit, index) => (
                                <li key={index}>
                                    <span className="criteria-status">
                                        {crit.value === 'так' ? '✅' : '❌'}
                                    </span>
                                    <span className="criteria-text">
                                        {crit.title.replace(/^\d+\)\s*/, '')}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </details>
                </section>
            )}
          </>
        )}
      </section>

      <ReviewSection placeId={Number(id)} />
    </main>
  );
}

export default PlaceDetailPage;