import { Router } from 'express';
import {
  createPandit,
  deletePandit,
  getPandit,
  listPandits,
  updatePandit,
} from '../controllers/panditController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { createImageUploader } from '../middleware/upload.js';

const router = Router();
const panditAvatarUpload = createImageUploader('pandits');

router.get('/', authenticate, authorize('ADMIN'), listPandits);
router.get('/:id', authenticate, authorize('ADMIN'), getPandit);
router.post('/', authenticate, authorize('ADMIN'), panditAvatarUpload.single('avatar'), createPandit);
router.put('/:id', authenticate, authorize('ADMIN'), panditAvatarUpload.single('avatar'), updatePandit);
router.delete('/:id', authenticate, authorize('ADMIN'), deletePandit);

export default router;
