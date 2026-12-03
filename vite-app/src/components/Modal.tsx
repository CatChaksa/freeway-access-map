import { useEffect, useRef } from 'react';
import { type Place } from '../types';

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
        <img className="modal__image" src={`/freeway-access-map/${place.image}`} alt={`Фото: ${place.name}`} />
        <h2 className="modal__title">{place.name}</h2>
        <p className="modal__address"><strong>Адреса:</strong> {place.address}</p>
        <p className="modal__access"><strong>Рівень доступності:</strong> {place.accessibilityLabel}</p>
        <p className="modal__hours"><strong>Години роботи:</strong> {place.hours}</p>
        <p className="modal__description">{place.description}</p>
        <ul className="modal__features">
          <li>{place.hasRamp ? '✅' : '❌'} Пандус</li>
          <li>{place.hasElevator ? '✅' : '❌'} Ліфт</li>
          <li>{place.hasAccessibleToilet ? '✅' : '❌'} Доступний туалет</li>
        </ul>
      </article>
    </dialog>
  );
}

export default Modal;