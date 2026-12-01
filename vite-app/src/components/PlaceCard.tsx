import { type Place } from '../types';
import { Link } from 'react-router-dom';

interface PlaceCardProps {
  place: Place;
  onOpen: (place: Place) => void;
}

const STATUS_CLASS: Record<string, string> = {
  full: 'status-green',
  partial: 'status-yellow',
  none: 'status-red',
};

function PlaceCard({ place, onOpen }: PlaceCardProps) {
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
      <img src={`/freeway-access-map/${place.image}`} alt={`Фото: ${place.name}`} width="300" height="200" />
      <h3>{place.name}</h3>
      <p><strong>Адреса:</strong> {place.address}</p>
      <p><strong>Рівень доступності:</strong> {place.accessibilityLabel}</p>
      <p><strong>Години роботи:</strong> {place.hours}</p>
      <Link to={`/place/${place.id}`} onClick={(e) => e.stopPropagation()}>Детальніше →</Link>
    </article>
  );
}

export default PlaceCard;