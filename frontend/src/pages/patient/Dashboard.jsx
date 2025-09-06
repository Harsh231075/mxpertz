import { useState, useEffect } from "react";
import { useDoctorListStore } from "../../store/doctorListStore";
import Sidebar from "../../components/Sidebar";
import {
  Calendar,
  Clock,
  User,
  Heart,
  TrendingUp,
  CheckCircle,
  Star,

} from "lucide-react";
import { Link } from "react-router-dom";

const PatientDashboard = () => {
  const [stats, setStats] = useState({
    upcomingAppointments: 2,
    completedAppointments: 12,
    totalDoctors: 0,
    healthScore: 85
  });
  const { doctors, isLoading: doctorsLoading, error: doctorsError, fetchDoctors } = useDoctorListStore();
  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);
  useEffect(() => {
    setStats(s => ({ ...s, totalDoctors: doctors.length }));
  }, [doctors]);



  const [healthTips, setHealthTips] = useState([
    {
      id: 1,
      title: "Stay Hydrated",
      description: "Drink at least 8 glasses of water daily for optimal health",
      icon: "💧"
    },
    {
      id: 2,
      title: "Regular Exercise",
      description: "Aim for 30 minutes of moderate exercise most days",
      icon: "🏃‍♂️"
    },
    {
      id: 3,
      title: "Balanced Diet",
      description: "Include fruits, vegetables, and whole grains in your meals",
      icon: "🥗"
    }
  ]);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 lg:ml-64">
        <div className="p-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Patient Dashboard</h1>
            <p className="text-gray-600 mt-2">Welcome back, John Doe</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Upcoming Appointments</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.upcomingAppointments}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-blue-600">
                <Clock className="w-4 h-4 mr-1" />
                <span>Next: Tomorrow 10:00 AM</span>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Completed Visits</p>
                  <p className="text-3xl font-bold text-green-600">{stats.completedAppointments}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-green-600">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span>+3 this month</span>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">My Doctors</p>
                  <p className="text-3xl font-bold text-purple-600">{stats.totalDoctors}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <User className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-gray-500">
                <Star className="w-4 h-4 mr-1" />
                <span>4.8 avg rating</span>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Health Score</p>
                  <p className="text-3xl font-bold text-orange-600">{stats.healthScore}/100</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Heart className="w-6 h-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-green-600">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span>+5 from last month</span>
              </div>
            </div>
          </div>

          {/* Doctors List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Browse Doctors</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctorsLoading && <div className="text-center text-blue-600">Loading doctors...</div>}
              {doctorsError && <div className="text-center text-red-600">{doctorsError}</div>}
              {doctors.map((doctor) => (
                <div key={doctor._id} className="p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-200">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                      {doctor.user?.name?.charAt(0) || "D"}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{doctor.user?.name || "Doctor"}</h3>
                      <p className="text-sm text-gray-600">{doctor.specialization || "Specialization"}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-1"><span className="font-medium">Email:</span> {doctor.user?.email || "N/A"}</p>
                  <p className="text-sm text-gray-700 mb-1"><span className="font-medium">Experience:</span> {doctor.experience || "N/A"} years</p>
                  <p className="text-sm text-gray-700 mb-1"><span className="font-medium">Fee:</span> ₹{doctor.consultationFee || "N/A"}</p>
                  <p className="text-sm text-gray-700 mb-1"><span className="font-medium">Bio:</span> {doctor.bio || "N/A"}</p>
                  <p className="text-sm text-gray-700 mb-1"><span className="font-medium">Phone:</span> {doctor.phone || "N/A"}</p>
                  <p className="text-sm text-gray-700 mb-1"><span className="font-medium">Address:</span> {doctor.address?.street || ""} {doctor.address?.city || ""} {doctor.address?.state || ""} {doctor.address?.zipCode || ""} {doctor.address?.country || ""}</p>
                  <div className="mt-4">
                    <Link
                      to={`/doctor/${doctor._id}`}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Health Tips */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Health Tips</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {healthTips.map((tip) => (
                <div key={tip.id} className="p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-200">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{tip.icon}</span>
                    <div>
                      <h3 className="font-medium text-gray-900">{tip.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{tip.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
