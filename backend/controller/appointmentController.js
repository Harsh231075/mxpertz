// Get all appointments for a user

import Appointment from '../models/Appointment.js';
import Doctor from '../models/Docter.js';
import User from '../models/User.js';

// Book appointment
export const bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, time, reason } = req.body;
    const userId = req.user.id;

    console.log("harsh singh", userId);
    // Find patient user for current user
    const patient = await User.findById(userId);
    if (!patient || patient.role !== 'patient') {
      return res.status(400).json({ success: false, message: 'Patient user not found' });
    }

    // Validate doctor
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(400).json({ success: false, message: 'Doctor not found' });
    }

    // Create appointment
    const appointment = new Appointment({
      doctor: doctor._id,
      patient: patient._id,
      date,
      time,
      type: 'consultation',
      status: 'scheduled',
      symptoms: [],
      reason,
    });
    await appointment.save();

    res.json({ success: true, message: 'Appointment booked', appointment });
  } catch (error) {
    console.error('Error booking appointment:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

export const getAppointmentsByUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    if (!userId) {
      return res.status(400).json({ success: false, message: 'User ID is required' });
    }
    const user = await User.findById(userId);
    let doctorQuery = { doctor: userId };
    if (user && user.role === 'doctor' && user.doctorProfile) {
      doctorQuery = { doctor: user.doctorProfile };
    }
    const appointments = await Appointment.find({
      $or: [
        { patient: userId },
        doctorQuery
      ]
    })
      .populate('doctor', 'specialization experience consultationFee bio phone address user')
      .populate('patient', 'user phone bio');
    res.json({ success: true, appointments });
  } catch (error) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
