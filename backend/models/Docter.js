import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  // Reference to User
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },

  // Basic Professional Information
  specialization: { type: String, required: true },
  experience: { type: Number, required: true }, // in years
  consultationFee: { type: Number, required: true },

  // Contact Information
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: { type: String, default: 'India' }
  },
  phone: String,

  // Basic Bio
  bio: String,

  // Status
  isActive: { type: Boolean, default: true },

}, { timestamps: true });

const Doctor = mongoose.model('Doctor', doctorSchema);
export default Doctor;
