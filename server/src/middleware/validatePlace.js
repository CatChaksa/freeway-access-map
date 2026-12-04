export const validatePlace = (req, res, next) => {
    if (!req.body) {
            return res.status(400).json({ error: 'Тіло запиту відсутнє' });
        }

    const { name, address, accessibility } = req.body;
    const errors = {};

    if (!name || name.trim().length < 3) {
        errors.name = 'Назва має бути не менше 3 символів';
    }
    if (!address || address.trim().length === 0) {
        errors.address = 'Адреса обов\'язкова';
    }
    if (!accessibility || !['full', 'partial', 'none', 'unknown'].includes(accessibility)) {
        errors.accessibility = 'Рівень доступності має бути full, partial, none або unknown';
    }

    if (Object.keys(errors).length > 0) {
        return res.status(422).json({ 
            error: 'Помилка валідації', 
            details: errors 
        });
    }

    next();
};