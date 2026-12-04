import { placesService } from '../services/placesService.js';

export const placesController = {
    getAll: (req, res) => {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const result = placesService.getPlaces(page, limit);
        res.json(result);
    },
    getOne: (req, res) => {
        const place = placesService.getPlaceById(Number(req.params.id));
        if (!place) {
            return res.status(404).json({ error: 'Місце не знайдено' });
        }
        res.json(place);
    },
    create: (req, res) => {
        try {
        const newPlace = placesService.createPlace(req.body);
        res.status(201).json(newPlace);
        } catch (error) {
            next(error);
        }
    },
    update: (req, res) => {
        const updated = placesService.updatePlace(Number(req.params.id), req.body);
        if (!updated) {
            return res.status(404).json({ error: 'Місце не знайдено' });
        }
        res.json(updated);
    },
    delete: (req, res) => {
        const deleted = placesService.deletePlace(Number(req.params.id));
        if (!deleted) {
            return res.status(404).json({ error: 'Місце не знайдено' });
        }
        res.status(204).send();
    }
};