import Patient from '../models/Patient.js';
import User from '../models/User.js';
import Appointment from '../models/Appointment.js';

export const getPatientProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log(userId);
    // Find user info
    const user = await User.findById(userId).select('name email phone role');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Find patient info by user reference
    const patient = await Patient.findOne({ user: userId });
    if (patient) {
      res.json({ success: true, user, patient });
    } else {
      res.json({ success: true, user });
    }
  } catch (error) {
    console.error('Error fetching patient profile:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create or update patient profile (single API for all updates)
export const updatePatientProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const patientData = req.body;

    // Check if user is a patient
    const user = await User.findById(userId);
    if (user.role !== 'patient') {
      return res.status(403).json({ message: 'Only patients can update patient profiles' });
    }

    // Check if patient profile already exists
    let patient = await Patient.findOne({ user: userId });

    if (patient) {
      // Update existing profile
      patient = await Patient.findByIdAndUpdate(
        patient._id,
        { $set: patientData },
        { new: true, runValidators: true }
      ).populate('user', 'name email phone role');
    } else {
      // Create new profile
      patient = new Patient({
        user: userId,
        ...patientData
      });
      await patient.save();

      // Update user with patient profile reference
      await User.findByIdAndUpdate(userId, { patientProfile: patient._id });

      patient = await Patient.findById(patient._id)
        .populate('user', 'name email phone role');
    }

    res.json({
      success: true,
      message: 'Patient profile updated successfully',
      patient
    });
  } catch (error) {
    console.error('Error updating patient profile:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get patient appointments
export const getPatientAppointments = async (req, res) => {
  try {
    const userId = req.user.id;

    // Find patient profile
    const patient = await Patient.findOne({ user: userId });
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }

    const appointments = await Appointment.find({ patient: patient._id })
      .populate('doctor', 'user specialization consultationFee')
      .populate('doctor.user', 'name email')
      .sort({ date: -1 });

    res.json({ success: true, appointments });
  } catch (error) {
    console.error('Error fetching patient appointments:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
