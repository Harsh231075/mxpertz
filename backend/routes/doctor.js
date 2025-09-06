import express from 'express';
import {
  getDoctorProfile,
  updateDoctorProfile,
  getDoctorAppointments,
  getAllDoctors,
  getDoctorById
} from '../controller/doctorController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public route - get all doctors (for patients to browse)
router.get('/all', getAllDoctors);
// Public route - get doctor details by ID
router.get('/:id', getDoctorById);

// All other routes require authentication
router.use(authenticateToken);

// Doctor profile routes
router.get('/profile', getDoctorProfile);
router.put('/profile', updateDoctorProfile);

// Doctor appointments
router.get('/appointments', getDoctorAppointments);

export default router;
