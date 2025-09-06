import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['patient', 'doctor'], default: 'patient' },

  // References to role-specific profiles
  patientProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
  doctorProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },

  // Common fields
  // phone: { type: String },
  isActive: { type: Boolean, default: true },
  lastLogin: { type: Date },

}, { timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;
