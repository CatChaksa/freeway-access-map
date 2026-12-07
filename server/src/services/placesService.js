import { storage } from '../storage/index.js';

export const placesService = {
    getPlaces: async (page = 1, limit = 10,  accessibility = 'all', search = '') => {
        return await storage.getAll(page, limit, accessibility, search);
    },
    getPlaceById: async (id) => {
        return await storage.getById(id);
    },
    createPlace: async (data) => {
        return await storage.create(data);
    },
    updatePlace: async (id, data) => {
        return await storage.update(id, data);
    },
    deletePlace: async (id) => {
        return await storage.delete(id);
    }
};