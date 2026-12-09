import express from 'express';
import { placesController } from '../controllers/placesController.js';
import { validatePlace } from '../middleware/validatePlace.js';
import { upload } from '../middleware/upload.js';
import { login } from '../controllers/authController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);

router.get('/', placesController.getAll);
router.get('/:id', placesController.getOne);

router.post(
  '/', 
  authenticateToken, 
  upload.single('photo'),
  validatePlace, 
  placesController.create
);

router.put(
  '/:id', 
  authenticateToken, 
  upload.single('photo'), 
  placesController.update
);

router.delete('/:id', authenticateToken, placesController.delete);

export default router;