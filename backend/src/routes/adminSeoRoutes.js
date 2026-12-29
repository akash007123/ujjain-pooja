import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  createAdminRedirect,
  deleteAdminRedirect,
  getAdminSeoAudit,
  getAdminSeoSettings,
  listAdminRedirects,
  updateAdminSeoSettings,
} from '../controllers/seoController.js';
import { createRedirectSchema, updateSeoSettingsSchema } from '../validators/seoValidators.js';

const router = Router();

router.use(authenticate, authorize('ADMIN'));

router.get('/settings', getAdminSeoSettings);
router.put('/settings', validate(updateSeoSettingsSchema), updateAdminSeoSettings);
router.get('/audit', getAdminSeoAudit);
router.get('/redirects', listAdminRedirects);
router.post('/redirects', validate(createRedirectSchema), createAdminRedirect);
router.delete('/redirects/:id', deleteAdminRedirect);

export default router;
