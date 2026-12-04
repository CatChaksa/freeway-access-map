export const errorHandler = (err, req, res, next) => {
    console.error('❌ Помилка:', err.message);
    
    if (err.status) {
        return res.status(err.status).json({ error: err.message });
    }

    res.status(500).json({ error: 'Внутрішня помилка сервера' });
};