import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool } from './index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function importGeoJson() {
    try {
        console.log('⏳ Початок імпорту даних з GeoJSON...');

        // Читаємо файл
        const filePath = path.join(__dirname, '../../data/establishments.geojson');
        const rawData = fs.readFileSync(filePath, 'utf-8');
        const jsonData = JSON.parse(rawData);

        const features = jsonData.features;
        let importedCount = 0;
        let skippedCount = 0;

        for (const feature of features) {
            const props = feature.properties;
            const geom = feature.geometry;

            if (!props.title || !geom || !geom.coordinates) {
                skippedCount++;
                continue;
            }

            const name = props.title;
            const lat = geom.coordinates[1];
            const lon = geom.coordinates[0];
            
            const address = [
                props.addressPostName, 
                props.addressThoroughfare, 
                props.addressLocatorDesignator
            ].filter(Boolean).join(', ') || 'Адреса не вказана';

            let accessibility = 'unknown';
            let accessibilityLabel = '⚪ Немає даних';
            
            if (props.rating !== undefined && props.rating !== null) {
                if (props.rating >= 0.7) {
                    accessibility = 'full';
                    accessibilityLabel = '🟢 Повністю доступно';
                } else if (props.rating >= 0.3) {
                    accessibility = 'partial';
                    accessibilityLabel = '🟡 Частково доступно';
                } else {
                    accessibility = 'none';
                    accessibilityLabel = '🔴 Недоступно';
                }
            }

            const type = props.kind || 'Заклад';
            const description = `Тип: ${type}. Рейтинг доступності: ${props.rating || 'немає'}`;

            await pool.query(
                `INSERT INTO places 
                (name, address, accessibility, accessibility_label, hours, image, description, has_ramp, has_elevator, has_accessible_toilet, lat, lng) 
                VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
                [
                    name, 
                    address, 
                    accessibility, 
                    accessibilityLabel, 
                    'Не вказано', 
                    'images/placeholder.jpg', 
                    description, 
                    false, false, false,
                    lat, 
                    lon
                ]
            );
            importedCount++;

            if (importedCount % 100 === 0) {
                console.log(`... імпортовано ${importedCount} місць`);
            }
        }

        console.log(`✅ Імпорт завершено! Додано ${importedCount} місць. Пропущено ${skippedCount}.`);
        process.exit(0);
    } catch (error) {
        console.error('❌ Помилка імпорту:', error);
        process.exit(1);
    }
}

importGeoJson();