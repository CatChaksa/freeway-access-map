import express from 'express';
import { placesController } from '../controllers/placesController.js';
import { validatePlace } from '../middleware/validatePlace.js';

const router = express.Router();

router.get('/', placesController.getAll);
router.get('/:id', placesController.getOne);
router.post('/', validatePlace, placesController.create);
router.put('/:id', placesController.update);
router.delete('/:id', placesController.delete);

export default router;