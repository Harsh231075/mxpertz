import express from 'express';
import { bookAppointment, getAppointmentsByUser } from '../controller/appointmentController.js';
import { authenticateToken } from '../middleware/auth.js';
const router = express.Router();

// Book appointment (requires authentication)
router.post('/book', authenticateToken, bookAppointment);

// Get all appointments for a user (public)
router.get('/user/:userId', getAppointmentsByUser);

export default router;
