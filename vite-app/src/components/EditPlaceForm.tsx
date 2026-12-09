import React, { useState } from 'react';
import { type Place, type AccessibilityCriteria } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

interface EditPlaceFormProps {
  place: Place;
  onSave: (updatedPlace: Place) => void;
  onCancel: () => void;
}

function EditPlaceForm({ place, onSave, onCancel }: EditPlaceFormProps) {
  const [name, setName] = useState(place.name);
  const [address, setAddress] = useState(place.address);
  const [region, setRegion] = useState(place.region || '');
  const [city, setCity] = useState(place.city || '');
  const [hours, setHours] = useState(place.hours || '');
  const [website, setWebsite] = useState(place.website || '');
  const [photo, setPhoto] = useState<File | null>(null);

  const [criteriaList, setCriteriaList] = useState<AccessibilityCriteria[]>(
    place.accessibility_criteria || []
  );

  const [newCriteriaTitle, setNewCriteriaTitle] = useState('');

  const toggleCriteria = (id: string) => {
    setCriteriaList(prev => prev.map(crit => 
      crit.id === id ? { ...crit, value: crit.value === 'так' ? 'ні' : 'так' } : crit
    ));
  };

  const addNewCriteria = () => {
    if (!newCriteriaTitle.trim()) return;
    const newCrit: AccessibilityCriteria = {
        id: `custom_${Date.now()}`,
        title: newCriteriaTitle,
        value: 'так'
    };
    setCriteriaList(prev => [...prev, newCrit]);
    setNewCriteriaTitle('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const total = criteriaList.length;
    const trueCount = criteriaList.filter(c => c.value === 'так').length;
    const rating = total > 0 ? trueCount / total : 0;

    let accessibility = 'none';
    let accessibilityLabel = '🔴 Недоступно';
    
    if (rating >= 0.7) { accessibility = 'full'; accessibilityLabel = '🟢 Повністю доступно'; }
    else if (rating >= 0.3) { accessibility = 'partial'; accessibilityLabel = '🟡 Частково доступно'; }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('address', address);
    formData.append('region', region);
    formData.append('city', city);
    formData.append('hours', hours);
    formData.append('website', website);
    formData.append('description', `Тип: ${place.description?.split('Тип: ')[1]?.split('.')[0] || 'Заклад'}. Рейтинг доступності: ${rating.toFixed(2)}`);
    formData.append('accessibility', accessibility);
    formData.append('accessibilityLabel', accessibilityLabel);

    formData.append('accessibility_criteria', JSON.stringify(criteriaList));

    if (photo) {
      formData.append('photo', photo);
    }

    try {
      const token = localStorage.getItem('token');

      const response = await fetch(`${API_URL}/api/places/${place.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}` 
        },
        body: formData,
      });

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error('Ви не авторизовані. Увійдіть як адміністратор.');
        }
        throw new Error('Помилка збереження');
      }
      
      const updated = await response.json();
      onSave(updated);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Не вдалося зберегти зміни');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="edit-form">
      <h3>Редагувати місце</h3>
      
      <label>
        Назва:
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      
      <label>
        Адреса (вулиця, будинок):
        <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} required />
      </label>

      <label>
        Область:
        <input type="text" value={region} onChange={(e) => setRegion(e.target.value)} />
      </label>

      <label>
        Місто:
        <input type="text" value={city} onChange={(e) => setCity(e.target.value)} />
      </label>

      <label>
        Години роботи:
        <input type="text" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="Наприклад: 10:00 - 18:00" />
      </label>

      <label>
        Сайт:
        <input type="url" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://..." />
      </label>

      <label>
        Фото:
        <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files ? e.target.files[0] : null)} />
      </label>

      <fieldset className="edit-criteria">
        <legend>Доступність (натисніть, щоб змінити)</legend>
        
        {criteriaList.length === 0 && <p>Немає критеріїв для цього місця.</p>}

        <ul className="criteria-edit-list">
            {criteriaList.map((crit) => (
                <li key={crit.id} className="criteria-edit-item">
                    <button 
                        type="button" 
                        className={`criteria-toggle ${crit.value === 'так' ? 'active' : ''}`}
                        onClick={() => toggleCriteria(crit.id)}
                    >
                        {crit.value === 'так' ? '✅' : '❌'}
                    </button>
                    <span className="criteria-title">{crit.title}</span>
                </li>
            ))}
        </ul>

        <section className="add-criteria-section">
            <h4>Додати новий пункт:</h4>
            <section className="add-criteria-form">
                <input 
                    type="text" 
                    placeholder="Наприклад: Широкі двері" 
                    value={newCriteriaTitle}
                    onChange={(e) => setNewCriteriaTitle(e.target.value)}
                />
                <button type="button" onClick={addNewCriteria}>Додати</button>
            </section>
        </section>
      </fieldset>
      
      <section className="form-actions">
        <button type="submit">Зберегти</button>
        <button type="button" onClick={onCancel}>Скасувати</button>
      </section>
    </form>
  );
}

export default EditPlaceForm;