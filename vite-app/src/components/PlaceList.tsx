import { type Place } from '../types';
import PlaceCard from './PlaceCard';

interface PlaceListProps {
  places: Place[];
  onOpen: (place: Place) => void;
}

function PlaceList({ places, onOpen }: PlaceListProps) {
  if (places.length === 0) {
    return <p className="places-state places-state--empty">🔍 Нічого не знайдено за вашим запитом</p>;
  }

  return (
    <section className="places-list">
      {places.map((place) => (
        <PlaceCard key={place.id} place={place} onOpen={onOpen} />
      ))}
    </section>
  );
}

export default PlaceList;