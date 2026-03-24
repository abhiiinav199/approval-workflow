import express from 'express';
import * as requestController from '../controllers/requestController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { requireRole } from '../middlewares/roleMiddleware.js';

const router = express.Router();

router.post('/', authenticate, requestController.createRequest);
router.get('/', authenticate, requestController.getRequests);
router.get('/:id', authenticate, requestController.getRequestById);
router.put('/:id/status', authenticate, requireRole('Manager'), requestController.updateStatus);

export default router;
