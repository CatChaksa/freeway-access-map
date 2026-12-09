import { placesService } from '../services/placesService.js';
import { supabase } from '../config/supabase.js';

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
                const fileExt = req.file.originalname.split('.').pop();
                const fileName = `place-${req.params.id}-${Date.now()}.${fileExt}`;

                const { data, error } = await supabase.storage
                    .from('places')
                    .upload(fileName, req.file.buffer, {
                        contentType: req.file.mimetype,
                    });

                if (error) {
                    console.error('Помилка Supabase:', error);
                    return res.status(500).json({ error: 'Помилка завантаження фото' });
                }

                const { data: publicUrlData } = supabase.storage
                    .from('places')
                    .getPublicUrl(fileName);

                imagePath = publicUrlData.publicUrl;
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