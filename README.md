# 🌍 FreeWay — карта доступності

**FreeWay** — це вебзастосунок, який допомагає знаходити доступні громадські місця для людей з інвалідністю, маломобільних груп населення та батьків з дитячими візками. Проєкт покликаний зробити міста України комфортнішими для всіх.

## Опис проєкту

FreeWay — це вебпроєкт, мета якого — створити єдину інформаційну платформу з інтерактивною картою доступності закладів в Україні. Користувачі зможуть переглядати розташування закладів та інформацію про наявність пандусів, ліфтів, доступних туалетів та інших зручностей.

Основна аудиторія — люди з інвалідністю, маломобільні групи населення, батьки з дитячими візками, туристи та волонтери.

## Посилання на розгорнуті частини

- **Клієнтська частина (Frontend):** [https://freeway-access-map.vercel.app/](https://freeway-access-map.vercel.app/)
- **Серверна частина (API):** [https://freeway-access-map.onrender.com/](https://freeway-access-map.onrender.com/)
- **Репозиторій:** [https://github.com/CatChaksa/freeway-access-map/tree/vite-version](https://github.com/CatChaksa/freeway-access-map/tree/vite-version)

## Використані технології

- **Frontend:** React, TypeScript, Vite, React Router, CSS (змінні/токени), Leaflet (для карт).
- **Backend:** Node.js, Express, PostgreSQL (Neon), JWT (автентифікація), Cloudinary (зберігання фото), Multer.
- **Інструменти:** Git, ESLint, Prettier, pgAdmin, Neon, Render, Vercel.

## Інструкція із запуску (локально)

1. Клонувати репозиторій:
'git clone https://github.com/CatChaksa/freeway-access-map.git'
'cd freeway-access-map'

2. Встановити залежності:
- Для бекенду: 'cd server && npm install'
- Для фронтенду: 'cd vite-app && npm install'

3. Налаштувати змінні середовища:
У папці server створити файл .env (на основі .env.example) та заповнити:
- PORT (наприклад, 3000)
- DATABASE_URL (рядок підключення до PostgreSQL)
- JWT_SECRET (секретний ключ для токенів)
- CLIENT_URL (адреса фронтенду, наприклад 'http://localhost:5173')
- CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET (для зберігання фото)
У папці vite-app створити .env з 'VITE_API_URL=http://localhost:3000'.

4. Запустити міграції та початкові дані:
- Виконати SQL-скрипт 'server/src/db/migration.sql' у вашому клієнті PostgreSQL.
- Запустити скрипт імпорту: 'node server/src/db/importGeoJsonAdvanced.js'.

5. Запустити сервер:
- У папці server: npm run dev (бекенд на 'http://localhost:3000').
- У папці vite-app: npm run dev (фронтенд на 'http://localhost:5173').

## Змінні середовища (без значень)

| Змінна | Призначення | Приклад (для .env.example) |
|---|---|---|
| PORT | Порт, на якому працює сервер | 3000 |
| CLIENT_URL | Адреса клієнтської частини (для налаштування CORS) | 'http://localhost:5173' |
| DATABASE_URL | Рядок підключення до бази даних PostgreSQL | 'postgresql://postgres:YOUR_PASSWORD@localhost:5432/freeway_db' |
| JWT_SECRET | Секретний ключ для підпису JWT-токенів | your_super_secret_key |
| CLOUDINARY_CLOUD_NAME | Назва хмарного сховища Cloudinary | your_cloud_name |
| CLOUDINARY_API_KEY | Публічний ключ доступу до Cloudinary | your_api_key |
| CLOUDINARY_API_SECRET | Секретний ключ доступу до Cloudinary | your_api_secret |
| VITE_API_URL | Адреса серверної частини (використовується на фронтенді) | 'http://localhost:3000' |

(Примітка: VITE_API_URL зберігається у файлі vite-app/.env, а не в server/.env).

## Опис маршрутів API

| Метод |	Шлях |	Параметри |	Формат відповіді |Статуси |
|---|---|---|---|---|
| GET	| /api/places |	page, limit, accessibility, search |	JSON (масив місць, загальна кількість, сторінки) |	200, 500|
| GET |	/api/places/:id |	id (число) |	JSON (об'єкт місця) |	200, 404, 500 |
| POST |	/api/places |	Тіло: name, address, accessibility, description, hours, website, image (файл) |	JSON (створене місце) |	201, 400, 401, 500 |
| PUT |	/api/places/:id |	id (число) + тіло (як у POST) |	JSON (оновлене місце) |	200, 400, 401, 404, 500 |
| DELETE |	/api/places/:id |	id (число) |	JSON (повідомлення про успіх) |	200, 401, 404, 500 |
| POST |	/api/places/login |	Тіло: username, password |	JSON (токен) |	200, 401, 500 |

## Схема даних

Таблиця places (місця):
- id (SERIAL, PK) — унікальний ідентифікатор.
- name (VARCHAR) — назва закладу.
- address (TEXT) — адреса.
- accessibility (VARCHAR) — рівень доступності (full, partial, none, unknown).
- accessibility_label (VARCHAR) — текстовий опис рівня.
- hours (VARCHAR) — години роботи.
- image (VARCHAR) — посилання на фото (Cloudinary).
- description (TEXT) — опис (тип закладу + рейтинг).
- region, city, website (VARCHAR) — додаткова інформація.
- accessibility_criteria (JSONB) — масив критеріїв доступності.
- created_at (TIMESTAMP) — дата створення.

Таблиця reviews (відгуки):
- id (SERIAL, PK) — унікальний ідентифікатор.
- place_id (INTEGER, FK) — посилання на places.id (ON DELETE CASCADE).
- author (VARCHAR) — ім'я автора.
- rating (INTEGER) — оцінка (1-5).
- comment (TEXT) — текст відгуку.
- created_at (TIMESTAMP) — дата створення.

Зв'язок: Один до багатьох (places -> reviews). При видаленні місця всі відгуки видаляються автоматично.

## Використання штучного інтелекту

Під час розробки цього проєкту використовувався штучний інтелект **DeepSeek** як допоміжний інструмент. 

ШІ залучався для таких завдань:
- Генерація та оптимізація частин коду.
- Пояснення складних концепцій.
- Налагодження помилок.
- Структурування документації.

*Весь згенерований код було перевірено та адаптовано під потреби проєкту.*

## Плани щодо розвитку (Roadmap)

Проєкт активно розвивається. У ході роботи з базою даних було виявлено, що початкова форма додавання місця потребує переробки (оскільки частина полів, як-от hasRamp, hasElevator, була замінена на accessibility_criteria). Наразі форма створення місця знаходиться в процесі адаптації під нову схему.

Найближчі плани:
1. Переробка форми додавання місця: приведення у відповідність до нової схеми бази даних, додавання можливості завантаження фото.
2. Розвиток карти: додавання пошуку за назвою, адресою або типом закладу; відображення маркерів доступності на карті; можливість перегляду деталей місця у спливаючому вікні без переходу на іншу сторінку.
3. Авторизація для звичайних користувачів: наразі авторизація реалізована лише для адміністратора (для редагування даних). У планах — додати реєстрацію для користувачів, щоб вони могли залишати відгуки та додавати нові місця.
4. Переробка головної сторінки: оновлення дизайну та додавання корисної інформації для нових відвідувачів.