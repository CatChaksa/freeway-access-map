import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool } from './index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const loadJson = (filename) => {
    const filePath = path.join(__dirname, '../../data/', filename);
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
};

async function importAdvanced() {
    try {
        console.log('⏳ Початок імпорту...');

        const criteriaList = loadJson('criteria.json');
        const criteriaMap = {};
        criteriaList.forEach(c => {
            criteriaMap[c.id] = c.title;
        });

        const rawData = loadJson('establishments.geojson');
        const features = rawData.features;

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
            const address = [props.addressThoroughfare, props.addressLocatorDesignator].filter(Boolean).join(', ') || 'Адреса не вказана';
            
            const region = props.addressAdminUnitL2 || '';
            const city = props.addressPostName || '';

            const website = ''; 

            let accessibility = 'unknown';
            let accessibilityLabel = '⚪ Немає даних';
            if (props.rating !== undefined && props.rating !== null) {
                if (props.rating >= 0.7) { accessibility = 'full'; accessibilityLabel = '🟢 Повністю доступно'; }
                else if (props.rating >= 0.3) { accessibility = 'partial'; accessibilityLabel = '🟡 Частково доступно'; }
                else { accessibility = 'none'; accessibilityLabel = '🔴 Недоступно'; }
            }

            const accessibilityCriteria = [];

            if (props.categories && Array.isArray(props.categories)) {
                for (const category of props.categories) {
                    if (category.criteria && Array.isArray(category.criteria)) {
                        for (const crit of category.criteria) {
                            const critTitle = criteriaMap[crit.id];
                            if (critTitle) {
                                accessibilityCriteria.push({
                                    id: crit.id,
                                    title: critTitle,
                                    value: crit.value
                                });
                            }
                        }
                    }
                }
            }

            let hasRamp = false;
            let hasElevator = false;
            let hasToilet = false;

            const type = props.kind || 'Заклад';
            const description = `Тип: ${type}. Рейтинг доступності: ${props.rating || 'немає'}`;

            await pool.query(
                `INSERT INTO places 
                (name, address, accessibility, accessibility_label, hours, image, description, has_ramp, has_elevator, has_accessible_toilet, lat, lng, region, city, website, accessibility_criteria) 
                VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)`,
                [
                    name, address, accessibility, accessibilityLabel, 'Не вказано', 'images/placeholder.jpg', 
                    description, hasRamp, hasElevator, hasToilet, lat, lon, region, city, website,
                    JSON.stringify(accessibilityCriteria)
                ]
            );
            importedCount++;

            if (importedCount % 500 === 0) {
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

importAdvanced();