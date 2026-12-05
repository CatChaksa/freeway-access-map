import { placesService } from '../services/placesService.js';

export const placesController = {
    getAll: async (req, res) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const result = await placesService.getPlaces(page, limit);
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
            const updated = await placesService.updatePlace(Number(req.params.id), req.body);
            if (!updated) {
                return res.status(404).json({ error: 'Місце не знайдено' });
            }
            res.json(updated);
        } catch (error) {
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