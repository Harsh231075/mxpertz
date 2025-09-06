import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema({
  // Reference to User
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  
  // Basic Personal Information
  dateOfBirth: { type: Date, required: true },
  gender: { type: String, enum: ['male', 'female', 'other'], required: true },
  bloodType: { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] },
  
  // Contact Information
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: { type: String, default: 'India' }
  },
  phone: String,
  
  // Basic Health Information
  height: { type: Number }, // in cm
  weight: { type: Number }, // in kg
  allergies: [String], // Simple array of allergy names
  
  // Status
  isActive: { type: Boolean, default: true },
  
}, { timestamps: true });

const Patient = mongoose.model('Patient', patientSchema);
export default Patient;
