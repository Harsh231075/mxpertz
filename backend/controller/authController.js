import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
// import Patient from '../models/PatientModels.js';
// import Doctor from '../models/DoctorModels.js';
import dotenv from 'dotenv';

dotenv.config();

export const register = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    console.log("body", req.body);
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role
    });

    await newUser.save();

    // Create role-specific profile
    if (role === 'patient') {
      const patientProfile = new Patient({
        user: newUser._id,
        dateOfBirth: new Date(), // Default date, user can update later
        gender: 'other' // Default gender, user can update later
      });
      await patientProfile.save();

      // Update user with patient profile reference
      newUser.patientProfile = patientProfile._id;
      await newUser.save();
    } else if (role === 'doctor') {
      const doctorProfile = new Doctor({
        user: newUser._id,
        specialization: 'General Medicine', // Default specialization, user can update later
        experience: 0, // Default experience, user can update later
        consultationFee: 500 // Default consultation fee, user can update later
      });
      await doctorProfile.save();

      // Update user with doctor profile reference
      newUser.doctorProfile = doctorProfile._id;
      await newUser.save();
    }

    const token = jwt.sign(
      { id: newUser._id, role: newUser.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: 'Invalid credentials' });

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const verifyToken = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Token verification error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
