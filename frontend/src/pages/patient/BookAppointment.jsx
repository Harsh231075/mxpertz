import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import { 
  Calendar, 
  Clock, 
  User, 
  Search,
  Filter,
  MapPin,
  Star,
  CheckCircle,
  ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";

const BookAppointment = () => {
  const [selectedSpecialization, setSelectedSpecialization] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [appointmentType, setAppointmentType] = useState("consultation");
  const [notes, setNotes] = useState("");

  const specializations = [
    "All Specializations",
    "Cardiology",
    "Dermatology",
    "General Medicine",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Psychiatry"
  ];

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialization: "Cardiology",
      experience: "15 years",
      rating: 4.9,
      patients: 1200,
      consultationFee: "$150",
      availability: "Mon-Fri, 9AM-5PM",
      avatar: "SJ",
      location: "Medical Center A, Floor 3",
      education: "MD, Harvard Medical School",
      nextAvailable: "Tomorrow, 10:00 AM"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialization: "General Medicine",
      experience: "12 years",
      rating: 4.8,
      patients: 980,
      consultationFee: "$120",
      availability: "Mon-Sat, 8AM-6PM",
      avatar: "MC",
      location: "Medical Center B, Floor 2",
      education: "MD, Stanford Medical School",
      nextAvailable: "Today, 2:00 PM"
    },
    {
      id: 3,
      name: "Dr. Emily Davis",
      specialization: "Dermatology",
      experience: "10 years",
      rating: 4.7,
      patients: 750,
      consultationFee: "$130",
      availability: "Tue-Thu, 10AM-4PM",
      avatar: "ED",
      location: "Medical Center A, Floor 1",
      education: "MD, Johns Hopkins Medical School",
      nextAvailable: "Wednesday, 11:00 AM"
    },
    {
      id: 4,
      name: "Dr. Robert Wilson",
      specialization: "Orthopedics",
      experience: "18 years",
      rating: 4.9,
      patients: 1500,
      consultationFee: "$180",
      availability: "Mon-Fri, 7AM-5PM",
      avatar: "RW",
      location: "Medical Center C, Floor 4",
      education: "MD, Mayo Clinic Medical School",
      nextAvailable: "Friday, 9:00 AM"
    },
    {
      id: 5,
      name: "Dr. Lisa Anderson",
      specialization: "Pediatrics",
      experience: "14 years",
      rating: 4.8,
      patients: 1100,
      consultationFee: "$140",
      availability: "Mon-Sat, 8AM-6PM",
      avatar: "LA",
      location: "Medical Center B, Floor 1",
      education: "MD, Boston Children's Hospital",
      nextAvailable: "Tomorrow, 3:00 PM"
    }
  ];

  const availableTimes = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
  ];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSpecialization = selectedSpecialization === "all" || doctor.specialization === selectedSpecialization;
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSpecialization && matchesSearch;
  });

  const handleBookAppointment = () => {
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      alert("Please select a doctor, date, and time");
      return;
    }
    
    // Here you would typically make an API call to book the appointment
    console.log("Booking appointment:", {
      doctor: selectedDoctor,
      date: selectedDate,
      time: selectedTime,
      type: appointmentType,
      notes: notes
    });
    
    alert("Appointment booked successfully!");
    // Redirect to appointments page or show success message
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      {/* Main content */}
      <div className="flex-1 lg:ml-64">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center space-x-4 mb-8">
            <Link
              to="/patient/appointments"
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Appointments</span>
            </Link>
          </div>
          
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Book Appointment</h1>
            <p className="text-gray-600 mt-2">Find and book an appointment with our doctors</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Doctor Selection */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Select Doctor</h2>
                
                {/* Filters */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search doctors..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64"
                      />
                    </div>
                    <select
                      value={selectedSpecialization}
                      onChange={(e) => setSelectedSpecialization(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {specializations.map((spec) => (
                        <option key={spec} value={spec === "All Specializations" ? "all" : spec}>
                          {spec}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Doctors List */}
                <div className="space-y-4">
                  {filteredDoctors.map((doctor) => (
                    <div
                      key={doctor.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedDoctor?.id === doctor.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                      onClick={() => setSelectedDoctor(doctor)}
                    >
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-semibold">
                          {doctor.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="text-sm font-medium text-gray-900">{doctor.rating}</span>
                            </div>
                          </div>
                          <p className="text-blue-600 font-medium">{doctor.specialization}</p>
                          <p className="text-sm text-gray-600">{doctor.experience} • {doctor.patients} patients</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                            <span className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{doctor.location}</span>
                            </span>
                            <span className="font-medium text-green-600">{doctor.consultationFee}</span>
                          </div>
                          <p className="text-xs text-blue-600 mt-1">Next available: {doctor.nextAvailable}</p>
                        </div>
                        {selectedDoctor?.id === doctor.id && (
                          <CheckCircle className="w-6 h-6 text-blue-600" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Appointment Details */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Appointment Details</h2>
                
                {selectedDoctor ? (
                  <div className="space-y-6">
                    {/* Selected Doctor */}
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                          {selectedDoctor.avatar}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{selectedDoctor.name}</h3>
                          <p className="text-sm text-blue-600">{selectedDoctor.specialization}</p>
                        </div>
                      </div>
                    </div>

                    {/* Date Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    {/* Time Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Select Time</label>
                      <div className="grid grid-cols-2 gap-2">
                        {availableTimes.map((time) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`px-3 py-2 text-sm border rounded-lg transition-colors ${
                              selectedTime === time
                                ? "border-blue-500 bg-blue-50 text-blue-700"
                                : "border-gray-300 hover:border-gray-400"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Appointment Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Appointment Type</label>
                      <select
                        value={appointmentType}
                        onChange={(e) => setAppointmentType(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="consultation">Consultation</option>
                        <option value="follow-up">Follow-up</option>
                        <option value="check-up">Check-up</option>
                        <option value="emergency">Emergency</option>
                      </select>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={3}
                        placeholder="Any specific concerns or symptoms..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    {/* Summary */}
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h3 className="font-medium text-gray-900 mb-2">Appointment Summary</h3>
                      <div className="space-y-1 text-sm text-gray-600">
                        <p><span className="font-medium">Doctor:</span> {selectedDoctor.name}</p>
                        <p><span className="font-medium">Date:</span> {selectedDate || "Not selected"}</p>
                        <p><span className="font-medium">Time:</span> {selectedTime || "Not selected"}</p>
                        <p><span className="font-medium">Type:</span> {appointmentType}</p>
                        <p><span className="font-medium">Fee:</span> {selectedDoctor.consultationFee}</p>
                      </div>
                    </div>

                    {/* Book Button */}
                    <button
                      onClick={handleBookAppointment}
                      disabled={!selectedDate || !selectedTime}
                      className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Book Appointment
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Select a doctor to book an appointment</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
