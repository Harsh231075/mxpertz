import express from 'express';
import {
  getPatientProfile,
  updatePatientProfile,
  getPatientAppointments
} from '../controller/patientController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Patient profile routes
router.get('/profile', getPatientProfile);
router.put('/profile', updatePatientProfile);

// Patient appointments
router.get('/appointments', getPatientAppointments);

export default router;
