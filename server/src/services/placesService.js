import { storage } from '../storage/index.js';

export const placesService = {
    getPlaces: (page = 1, limit = 10) => {
        const allPlaces = storage.getAll();
        const start = (page - 1) * limit;
        const end = start + limit;
        const data = allPlaces.slice(start, end);
        return {
            data,
            total: allPlaces.length,
            page,
            limit,
            totalPages: Math.ceil(allPlaces.length / limit)
        };
    },
    getPlaceById: (id) => storage.getById(id),
    createPlace: (data) => storage.create(data),
    updatePlace: (id, data) => storage.update(id, data),
    deletePlace: (id) => storage.delete(id)
};