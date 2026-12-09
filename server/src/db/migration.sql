CREATE TABLE IF NOT EXISTS places (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    accessibility VARCHAR(20) NOT NULL CHECK (accessibility IN ('full', 'partial', 'none', 'unknown')),
    accessibility_label VARCHAR(50),
    hours VARCHAR(100),
    image VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    lat NUMERIC(10,8),
    lng NUMERIC(11,8),
    region VARCHAR(255),
    city VARCHAR(255),
    website VARCHAR(255),
    accessibility_criteria JSONB
);

CREATE TABLE IF NOT EXISTS reviews (
    id SERIAL PRIMARY KEY,
    place_id INTEGER REFERENCES places(id) ON DELETE CASCADE,
    author VARCHAR(100) NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_places_accessibility ON places(accessibility);
CREATE INDEX IF NOT EXISTS idx_places_name ON places(name);

CREATE INDEX IF NOT EXISTS idx_reviews_place_id ON reviews(place_id);
CREATE INDEX IF NOT EXISTS idx_reviews_created_at ON reviews(created_at);