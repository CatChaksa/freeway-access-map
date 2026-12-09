import { placesService } from '../services/placesService.js';
import cloudinary from '../config/cloudinary.js';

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
            let imagePath = req.body.image || 'images/placeholder.jpg';

            if (req.file) {
                try {
                    const result = await new Promise((resolve, reject) => {
                        const uploadStream = cloudinary.uploader.upload_stream(
                            { folder: 'freeway_places' },
                            (error, result) => {
                                if (error) reject(error);
                                else resolve(result);
                            }
                        );
                        uploadStream.end(req.file.buffer);
                    });
                    imagePath = result.secure_url;
                } catch (error) {
                    console.error('Помилка Cloudinary:', error);
                    return res.status(500).json({ error: 'Помилка завантаження фото' });
                }
            }

            const newPlace = await placesService.createPlace({
                ...req.body,
                image: imagePath,
                accessibility_criteria: req.body.accessibility_criteria 
                    ? JSON.parse(req.body.accessibility_criteria) 
                    : []
            });
            res.status(201).json(newPlace);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Помилка сервера' });
        }
    },
    update: async (req, res) => {
        try {
            let imagePath = req.body.image;

            if (req.file) {
                try {
                    const result = await new Promise((resolve, reject) => {
                        const uploadStream = cloudinary.uploader.upload_stream(
                            { folder: 'freeway_places' },
                            (error, result) => {
                                if (error) reject(error);
                                else resolve(result);
                            }
                        );
                        uploadStream.end(req.file.buffer);
                    });
                    imagePath = result.secure_url;
                } catch (error) {
                    console.error('Помилка Cloudinary:', error);
                    return res.status(500).json({ error: 'Помилка завантаження фото' });
                }
            }

            const updatedData = { 
                ...req.body, 
                image: imagePath,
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