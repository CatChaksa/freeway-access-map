import { placesService } from '../services/placesService.js';

export const placesController = {
    getAll: async (req, res) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const accessibility = req.query.accessibility || 'all';
            const search = req.query.search || '';
            const result = await placesService.getPlaces(page, limit, accessibility, search);
            res.json(result);
        } catch (error) {
            res.status(500).json({ error: 'Помилка сервера' });
        }
    },
    getOne: async (req, res) => {
        try {
            const place = await placesService.getPlaceById(Number(req.params.id));
            if (!place) {
                return res.status(404).json({ error: 'Місце не знайдено' });
            }
            res.json(place);
        } catch (error) {
            res.status(500).json({ error: 'Помилка сервера' });
        }
    },
    create: async (req, res) => {
        try {
            const newPlace = await placesService.createPlace(req.body);
            res.status(201).json(newPlace);
        } catch (error) {
            res.status(500).json({ error: 'Помилка сервера' });
        }
    },
    update: async (req, res) => {
        try {
            let imagePath = req.body.image;
            if (req.file) {
                imagePath = `uploads/${req.file.filename}`;
            }

            const updatedData = { 
                ...req.body, 
                image: imagePath,
                hasRamp: req.body.hasRamp === 'true',
                hasElevator: req.body.hasElevator === 'true',
                hasAccessibleToilet: req.body.hasAccessibleToilet === 'true',
                accessibility_criteria: req.body.accessibility_criteria 
                    ? JSON.parse(req.body.accessibility_criteria) 
                    : []
            };

            const updated = await placesService.updatePlace(Number(req.params.id), updatedData);
            
            if (!updated) return res.status(404).json({ error: 'Місце не знайдено' });
            res.json(updated);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Помилка сервера' });
        }
    },
    delete: async (req, res) => {
        try {
            const deleted = await placesService.deletePlace(Number(req.params.id));
            if (!deleted) {
                return res.status(404).json({ error: 'Місце не знайдено' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: 'Помилка сервера' });
        }
    }
};