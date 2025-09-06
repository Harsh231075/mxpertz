import { Link } from "react-router-dom";
import { User, Stethoscope, Heart } from "lucide-react";

const TestNavigation = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Test Navigation</h3>
        <div className="space-y-2">
          <div>
            <p className="text-xs font-medium text-gray-600 mb-1">Doctor Pages</p>
            <div className="space-y-1">
              <Link
                to="/doctor/dashboard"
                className="flex items-center space-x-2 text-xs text-blue-600 hover:text-blue-700"
              >
                <Stethoscope className="w-3 h-3" />
                <span>Doctor Dashboard</span>
              </Link>
              <Link
                to="/doctor/profile"
                className="flex items-center space-x-2 text-xs text-blue-600 hover:text-blue-700"
              >
                <User className="w-3 h-3" />
                <span>Doctor Profile</span>
              </Link>
              <Link
                to="/doctor/appointments"
                className="flex items-center space-x-2 text-xs text-blue-600 hover:text-blue-700"
              >
                <Stethoscope className="w-3 h-3" />
                <span>Doctor Appointments</span>
              </Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-600 mb-1">Patient Pages</p>
            <div className="space-y-1">
              <Link
                to="/patient/dashboard"
                className="flex items-center space-x-2 text-xs text-green-600 hover:text-green-700"
              >
                <Heart className="w-3 h-3" />
                <span>Patient Dashboard</span>
              </Link>
              <Link
                to="/patient/profile"
                className="flex items-center space-x-2 text-xs text-green-600 hover:text-green-700"
              >
                <User className="w-3 h-3" />
                <span>Patient Profile</span>
              </Link>
              <Link
                to="/patient/appointments"
                className="flex items-center space-x-2 text-xs text-green-600 hover:text-green-700"
              >
                <Heart className="w-3 h-3" />
                <span>Patient Appointments</span>
              </Link>
              <Link
                to="/patient/book"
                className="flex items-center space-x-2 text-xs text-green-600 hover:text-green-700"
              >
                <Heart className="w-3 h-3" />
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestNavigation;
