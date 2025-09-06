import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  // References to Patient and Doctor profiles
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },

  // Appointment Details
  date: { type: Date, required: true },
  time: { type: String, required: true }, // e.g., "10:00 AM"
  duration: { type: Number, default: 30 }, // in minutes

  // Appointment Information
  type: {
    type: String,
    enum: ['consultation', 'follow-up', 'check-up', 'emergency'],
    default: 'consultation'
  },
  status: {
    type: String,
    enum: ['scheduled', 'confirmed', 'in-progress', 'completed', 'cancelled', 'no-show'],
    default: 'scheduled'
  },

  // Medical Information
  symptoms: [String],
  diagnosis: String,
  prescription: [{
    medication: String,
    dosage: String,
    frequency: String,
    duration: String,
    instructions: String
  }],
  notes: String,

  // Follow-up
  followUpRequired: { type: Boolean, default: false },
  followUpDate: Date,

  // Rating and Review
  rating: { type: Number, min: 1, max: 5 },
  review: String,

}, { timestamps: true });

const Appointment = mongoose.model('Appointment', appointmentSchema);

export default Appointment;
