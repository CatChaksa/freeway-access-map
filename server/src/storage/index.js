import { pool } from '../db/index.js';

export const storage = {
        getAll: async (page = 1, limit = 10, accessibility = 'all', search = '') => {
        const offset = (page - 1) * limit;
        
        let query = 'SELECT * FROM places';
        let countQuery = 'SELECT COUNT(*) FROM places';
        let conditions = [];
        let params = [];
        let countParams = [];

        if (accessibility !== 'all') {
            conditions.push(`accessibility = $${params.length + 1}`);
            params.push(accessibility);
            countParams.push(accessibility);
        }

        if (search) {
            conditions.push(`(name ILIKE $${params.length + 1} OR address ILIKE $${params.length + 1})`);
            params.push(`%${search}%`);
            countParams.push(`%${search}%`);
        }

        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ');
            countQuery += ' WHERE ' + conditions.join(' AND ');
        }

        query += ` ORDER BY id LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
        params.push(limit, offset);

        const result = await pool.query(query, params);
        const countResult = await pool.query(countQuery, countParams);
        const total = parseInt(countResult.rows[0].count);

        return {
            data: result.rows,
            total: total,
            page: page,
            limit: limit,
            totalPages: Math.ceil(total / limit)
        };
    },

    getById: async (id) => {
        const result = await pool.query('SELECT * FROM places WHERE id = $1', [id]);
        return result.rows[0];
    },

    create: async (newPlace) => {
        const {
            name, address, accessibility, accessibilityLabel,
            hours, image, description, hasRamp, hasElevator, hasAccessibleToilet
        } = newPlace;

        const result = await pool.query(
            `INSERT INTO places 
            (name, address, accessibility, accessibility_label, hours, image, description, has_ramp, has_elevator, has_accessible_toilet) 
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
            RETURNING *`,
            [name, address, accessibility, accessibilityLabel, hours, image, description, hasRamp, hasElevator, hasAccessibleToilet]
        );
        return result.rows[0];
    },

    update: async (id, updatedPlace) => {
        const {
            name, address, accessibility, accessibilityLabel,
            hours, image, description, hasRamp, hasElevator, hasAccessibleToilet,
            region, city, website, accessibility_criteria // <-- Додаємо
        } = updatedPlace;

        const result = await pool.query(
            `UPDATE places SET 
            name = $1, address = $2, accessibility = $3, accessibility_label = $4, 
            hours = $5, image = $6, description = $7, has_ramp = $8, has_elevator = $9, 
            has_accessible_toilet = $10, region = $11, city = $12, website = $13,
            accessibility_criteria = $14
            WHERE id = $15 RETURNING *`,
            [name, address, accessibility, accessibilityLabel, hours, image, description, 
             hasRamp, hasElevator, hasAccessibleToilet, region, city, website, 
             JSON.stringify(accessibility_criteria), id]
        );
        return result.rows[0];
    },

    delete: async (id) => {
        const result = await pool.query('DELETE FROM places WHERE id = $1 RETURNING *', [id]);
        return result.rowCount > 0;
    }
};