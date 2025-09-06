
import Doctor from '../models/Docter.js';
import User from '../models/User.js';
import Appointment from '../models/Appointment.js';

export const getDoctorProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    // Find user info
    const user = await User.findById(userId).select('name email phone role');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Find doctor info by user reference
    let doctor = await Doctor.findOne({ user: userId });
    // If doctor profile exists, send both user and doctor info
    if (doctor) {
      res.json({ success: true, user, doctor });
    } else {
      // If no doctor profile, send only user info
      res.json({ success: true, user });
    }
  } catch (error) {
    console.error('Error fetching doctor profile:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create or update doctor profile (single API for all updates)
export const updateDoctorProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const doctorData = req.body;

    // Check if user is a doctor
    const user = await User.findById(userId);
    if (user.role !== 'doctor') {
      return res.status(403).json({ message: 'Only doctors can update doctor profiles' });
    }

    // Check if doctor profile already exists
    let doctor = await Doctor.findOne({ user: userId });

    if (doctor) {
      // Update existing profile
      doctor = await Doctor.findByIdAndUpdate(
        doctor._id,
        { $set: doctorData },
        { new: true, runValidators: true }
      ).populate('user', 'name email phone role');
    } else {
      // Create new profile
      doctor = new Doctor({
        user: userId,
        ...doctorData
      });
      await doctor.save();

      // Update user with doctor profile reference
      await User.findByIdAndUpdate(userId, { doctorProfile: doctor._id });

      doctor = await Doctor.findById(doctor._id)
        .populate('user', 'name email phone role');
    }

    res.json({
      success: true,
      message: 'Doctor profile updated successfully',
      doctor
    });
  } catch (error) {
    console.error('Error updating doctor profile:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get doctor appointments
export const getDoctorAppointments = async (req, res) => {
  try {
    const userId = req.user.id;

    // Find doctor profile
    const doctor = await Doctor.findOne({ user: userId });
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor profile not found' });
    }

    const appointments = await Appointment.find({ doctor: doctor._id })
      .populate('patient', 'user dateOfBirth gender bloodType')
      .populate('patient.user', 'name email phone')
      .sort({ date: 1, time: 1 });

    res.json({ success: true, appointments });
  } catch (error) {
    console.error('Error fetching doctor appointments:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all doctors (for patients to browse)
export const getAllDoctors = async (req, res) => {
  try {
    const { specialization, limit = 10, page = 1 } = req.query;

    let query = { isActive: true };
    if (specialization) {
      query.specialization = new RegExp(specialization, 'i');
    }

    const doctors = await Doctor.find(query)
      .populate('user', 'name email')
      .select('user specialization experience consultationFee bio')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ experience: -1 });

    const total = await Doctor.countDocuments(query);

    res.json({
      success: true,
      doctors,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Error fetching doctors:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get doctor details by ID (public)
export const getDoctorById = async (req, res) => {
  try {
    console.log(req.params.id);
    const doctor = await Doctor.findById(req.params.id).populate('user', 'name email phone role');
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }
    res.json({ success: true, doctor });
  } catch (error) {
    console.error('Error fetching doctor by ID:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};