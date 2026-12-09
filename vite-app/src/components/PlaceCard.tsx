import { type Place } from '../types';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'; 

interface PlaceCardProps {
  place: Place;
  onOpen: (place: Place) => void;
}

const STATUS_CLASS: Record<string, string> = {
  full: 'status-green',
  partial: 'status-yellow',
  none: 'status-red',
};

const PLACEHOLDERS = ['placeholder1.jpg', 'placeholder2.jpg', 'placeholder3.jpg'];

function PlaceCard({ place, onOpen }: PlaceCardProps) {

    const isPlaceholder = !place.image || place.image === 'images/placeholder.jpg';
  const isExternalUrl = place.image && place.image.startsWith('http');

  const imageName = isPlaceholder 
    ? PLACEHOLDERS[place.id % PLACEHOLDERS.length] 
    : place.image;

  const imageUrl = isPlaceholder 
    ? `/images/${imageName}`
    : isExternalUrl 
      ? place.image
      : `${API_URL}/${imageName}`;
  return (
    <article
      className={`place-card ${STATUS_CLASS[place.accessibility] || ''}`}
      tabIndex={0}
      role="button"
      aria-label={`Відкрити деталі: ${place.name}`}
      onClick={() => onOpen(place)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(place);
        }
      }}
    >

      <img 
        src={imageUrl} 
        alt={`Фото: ${place.name}`} 
        width="300" 
        height="200"
        loading="lazy"
      />
      <h3>{place.name}</h3>
      <p><strong>Адреса:</strong> {place.address}</p>

      {place.description && (
          <p><strong>Рейтинг доступності:</strong> {place.description.split('Рейтинг доступності: ')[1] || 'Немає'}</p>
      )}
      <Link to={`/place/${place.id}`} onClick={(e) => e.stopPropagation()}>Детальніше →</Link>
    </article>
  );
}

export default PlaceCard;