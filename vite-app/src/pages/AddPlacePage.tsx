import { useState } from 'react';

function AddPlacePage() {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    type: '',
    accessibility: '',
    description: '',
    hoursOpen: '',
    hoursClose: '',
    website: '',
    hasRamp: false,
    hasElevator: false,
    hasToilet: false,
    hasWideDoors: false,
    userName: '',
    userEmail: '',
    userPhone: '',
    agree: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    const finalValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({ ...prev, [name]: finalValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (formData.name.trim().length < 3) newErrors.name = 'Назва має бути не менше 3 символів';
    if (!formData.address.trim()) newErrors.address = 'Адреса обов\'язкова';
    if (!formData.type) newErrors.type = 'Оберіть тип місця';
    if (!formData.accessibility) newErrors.accessibility = 'Оберіть рівень доступності';
    if (!formData.userName.trim()) newErrors.userName = 'Вкажіть ваше ім\'я';
    if (!formData.userEmail.trim()) newErrors.userEmail = 'Вкажіть ваш email';
    if (!formData.agree) newErrors.agree = 'Ви повинні підтвердити достовірність інформації';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    console.log('Дані форми:', formData);
    alert('Форма успішно відправлена! (Перевірте консоль)');
  };

  return (
    <main>
      <h2 className="page-title">Додати місце</h2>
      <p className="page-description">Заповніть форму, щоб додати нове місце до карти доступності.</p>

      <form onSubmit={handleSubmit} className="add-place-form" noValidate>
        
        {/* Блок 1: Основна інформація */}
        <fieldset>
          <legend>Основна інформація</legend>

          <label htmlFor="name">Назва місця *</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Наприклад: Музей медуз" />
          {errors.name && <span className="error-message">{errors.name}</span>}

          <label htmlFor="address">Адреса *</label>
          <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} placeholder="вул. Велика Васильківська, 12" />
          {errors.address && <span className="error-message">{errors.address}</span>}

          <label htmlFor="type">Тип місця *</label>
          <select id="type" name="type" value={formData.type} onChange={handleChange}>
            <option value="" disabled>— Оберіть тип —</option>
            <option value="museum">Музей</option>
            <option value="park">Парк</option>
            <option value="cafe">Кафе</option>
            <option value="library">Бібліотека</option>
            <option value="other">Інше</option>
          </select>
          {errors.type && <span className="error-message">{errors.type}</span>}
        </fieldset>

        {/* Блок 2: Загальний рівень доступності */}
        <fieldset>
          <legend>Загальний рівень доступності *</legend>
          {errors.accessibility && <span className="error-message">{errors.accessibility}</span>}
          
          <label className="radio-label">
            <input type="radio" name="accessibility" value="full" checked={formData.accessibility === 'full'} onChange={handleChange} />
            <span>🟢 Повністю доступно</span>
          </label>
          <label className="radio-label">
            <input type="radio" name="accessibility" value="partial" checked={formData.accessibility === 'partial'} onChange={handleChange} />
            <span>🟡 Частково доступно</span>
          </label>
          <label className="radio-label">
            <input type="radio" name="accessibility" value="none" checked={formData.accessibility === 'none'} onChange={handleChange} />
            <span>🔴 Недоступно</span>
          </label>
        </fieldset>

        {/* Блок 3: Що саме є на місці? */}
        <fieldset>
          <legend>Що саме є на місці?</legend>
          <label className="checkbox-label">
            <input type="checkbox" name="hasRamp" checked={formData.hasRamp} onChange={handleChange} />
            <span>Є пандус</span>
          </label>
          <label className="checkbox-label">
            <input type="checkbox" name="hasElevator" checked={formData.hasElevator} onChange={handleChange} />
            <span>Є ліфт</span>
          </label>
          <label className="checkbox-label">
            <input type="checkbox" name="hasToilet" checked={formData.hasToilet} onChange={handleChange} />
            <span>Є доступний туалет</span>
          </label>
          <label className="checkbox-label">
            <input type="checkbox" name="hasWideDoors" checked={formData.hasWideDoors} onChange={handleChange} />
            <span>Широкі двері</span>
          </label>
        </fieldset>

        {/* Блок 4: Додаткова інформація */}
        <fieldset>
          <legend>Додаткова інформація</legend>

          <label htmlFor="description">Опис</label>
          <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={3} placeholder="Короткий опис місця та його доступності"></textarea>

          <div className="time-group">
            <p>
              <label htmlFor="hoursOpen">Відкриття</label>
              <input type="time" id="hoursOpen" name="hoursOpen" value={formData.hoursOpen} onChange={handleChange} />
            </p>
            <p>
              <label htmlFor="hoursClose">Закриття</label>
              <input type="time" id="hoursClose" name="hoursClose" value={formData.hoursClose} onChange={handleChange} />
            </p>
          </div>

          <label htmlFor="website">Сайт</label>
          <input type="url" id="website" name="website" value={formData.website} onChange={handleChange} placeholder="https://example.com" />

          <label htmlFor="photo">Фото</label>
          <input type="file" id="photo" name="photo" accept="image/*" />
        </fieldset>

        {/* Блок 5: Ваші контакти */}
        <fieldset>
          <legend>Ваші контакти</legend>

          <label htmlFor="userName">Ім'я та прізвище *</label>
          <input type="text" id="userName" name="userName" value={formData.userName} onChange={handleChange} placeholder="Наприклад: Іван Іванов" />
          {errors.userName && <span className="error-message">{errors.userName}</span>}

          <label htmlFor="userEmail">Ваш email *</label>
          <input type="email" id="userEmail" name="userEmail" value={formData.userEmail} onChange={handleChange} placeholder="you@example.com" />
          {errors.userEmail && <span className="error-message">{errors.userEmail}</span>}

          <label htmlFor="userPhone">Номер телефону (необов'язково)</label>
          <input type="tel" id="userPhone" name="userPhone" value={formData.userPhone} onChange={handleChange} placeholder="+380 (99) 123-45-67" />

          <label className="checkbox-label" style={{ marginTop: '15px' }}>
            <input type="checkbox" name="agree" checked={formData.agree} onChange={handleChange} />
            <span>Я підтверджую, що інформація достовірна *</span>
          </label>
          {errors.agree && <span className="error-message">{errors.agree}</span>}
        </fieldset>

        <button type="submit">Надіслати</button>
      </form>
    </main>
  );
}

export default AddPlacePage;