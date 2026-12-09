import { useEffect, useRef } from 'react';
import { type Place } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

interface ModalProps {
  place: Place | null;
  onClose: () => void;
}

function Modal({ place, onClose }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (place) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [place]);

  if (!place) return null;

  const isPlaceholder = !place.image || place.image === 'images/placeholder.jpg';
  const isExternalUrl = place.image && place.image.startsWith('http');

  const imageUrl = isPlaceholder 
    ? `/images/placeholder1.jpg`
    : isExternalUrl 
      ? place.image
      : `${API_URL}/${place.image}`;

  return (
    <dialog 
      ref={dialogRef} 
      className="modal" 
      onClose={onClose} 
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <article className="modal__content">
        <button className="modal__close" type="button" aria-label="Закрити" onClick={onClose}>✕</button>

        <img 
            className="modal__image" 
            src={imageUrl} 
            alt={`Фото: ${place.name}`}
            loading="lazy"
        />
        
        <h2 className="modal__title">{place.name}</h2>
        <p className="modal__address"><strong>Адреса:</strong> {place.address}</p>
        <p className="modal__address"><strong>Область:</strong> {place.region || '—'}</p>
        <p className="modal__address"><strong>Місто:</strong> {place.city || '—'}</p>
        <p className="modal__access">
            <strong>Тип:</strong> {place.description ? place.description.split('Рейтинг')[0].replace('Тип: ', '').trim() : '—'}
        </p>
        <p className="modal__access">
            <strong>Рейтинг:</strong> {place.description ? (place.description.split('Рейтинг доступності: ')[1] || '—') : '—'}
        </p>
      </article>
    </dialog>
  );
}

export default Modal;