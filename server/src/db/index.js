import pg from 'pg';
import { config } from '../config/index.js';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

pool.connect((err, client, release) => {
    if (err) {
        return console.error('❌ Помилка підключення до БД:', err.stack);
    }
    console.log('✅ Підключено до бази даних PostgreSQL');
    release();
});