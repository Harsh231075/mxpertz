
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useAuthStore } from "./store/auth";
import Landing from "./pages/landing.jsx";
import Login from "./pages/login.jsx";
import Register from "./pages/Register.jsx";
import DoctorDetails from "./pages/doctor/Details.jsx";

// Doctor Pages
import DoctorDashboard from "./pages/doctor/Dashboard.jsx";
import DoctorProfile from "./pages/doctor/Profile.jsx";
import DoctorAppointments from "./pages/doctor/Appointments.jsx";

// Patient Pages
import PatientDashboard from "./pages/patient/Dashboard.jsx";
import PatientProfile from "./pages/patient/Profile.jsx";
import PatientAppointments from "./pages/patient/Appointments.jsx";
import BookAppointment from "./pages/patient/BookAppointment.jsx";

function App() {
  const { verifyToken } = useAuthStore();

  // Verify token on app start
  useEffect(() => {
    verifyToken();
  }, [verifyToken]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/doctor/:id" element={<DoctorDetails />} />

        {/* Doctor Routes */}
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="/doctor/profile" element={<DoctorProfile />} />
        <Route path="/doctor/appointments" element={<DoctorAppointments />} />

        {/* Patient Routes */}
        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        <Route path="/patient/profile" element={<PatientProfile />} />
        <Route path="/patient/appointments" element={<PatientAppointments />} />
        <Route path="/patient/book" element={<BookAppointment />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
