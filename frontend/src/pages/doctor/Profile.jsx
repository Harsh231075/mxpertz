import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import { useDoctorStore } from "../../store/doctorStore";
import {
  User,
  Mail,
  Award,
  AlertCircle
} from "lucide-react";

const DoctorProfile = () => {
  const { user, doctor, isLoading, error, getProfile, updateProfile, clearError } = useDoctorStore();
  const [editData, setEditData] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [updateError, setUpdateError] = useState("");

  useEffect(() => {
    getProfile();
  }, [getProfile]);

  if (isLoading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 lg:ml-64 flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 lg:ml-64 flex items-center justify-center">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600">Failed to load profile</p>
            <button
              onClick={getProfile}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }


  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
              <p className="text-gray-600 mt-2">Manage your professional information</p>
            </div>
            <div className="text-sm text-gray-500">Basic profile information from User schema</div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="text-center">
                  <div className="relative inline-block">
                    <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto">
                      {user?.name?.charAt(0) || 'D'}
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mt-4">{user?.name || 'Dr. Name'}</h2>
                  <p className="text-blue-600 font-medium capitalize">{user?.role || 'Doctor'}</p>
                  <p className="text-gray-600 text-sm mt-2">Medical Professional</p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Email</p>
                      <p className="text-sm text-gray-600">{user?.email || 'email@example.com'}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Award className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Role</p>
                      <p className="text-sm text-gray-600 capitalize">{user?.role || 'Doctor'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Details & Edit Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Basic Information</h3>

                {!editMode ? (
                  <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-900">{user?.name || 'Dr. Name'}</span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-900">{user?.email || 'email@example.com'}</span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                        <div className="flex items-center space-x-2">
                          <Award className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-900 capitalize">{user?.role || 'Doctor'}</span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">User ID</label>
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-900 font-mono text-sm">{user?._id || 'N/A'}</span>
                        </div>
                      </div>
                      {/* Doctor-specific info */}
                      {doctor && (
                        <>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Specialization</label>
                            <span className="text-gray-900">{doctor.specialization || 'N/A'}</span>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Experience (years)</label>
                            <span className="text-gray-900">{doctor.experience || 'N/A'}</span>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Consultation Fee</label>
                            <span className="text-gray-900">₹{doctor.consultationFee || 'N/A'}</span>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                            <span className="text-gray-900">{doctor.phone || 'N/A'}</span>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                            <span className="text-gray-900">{doctor.bio || 'N/A'}</span>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                            <span className="text-gray-900">
                              {doctor.address?.street || ''} {doctor.address?.city || ''} {doctor.address?.state || ''} {doctor.address?.zipCode || ''} {doctor.address?.country || ''}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                    <button
                      className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      onClick={() => {
                        setEditMode(true);
                        setEditData({
                          specialization: doctor?.specialization || "",
                          experience: doctor?.experience || "",
                          consultationFee: doctor?.consultationFee || "",
                          phone: doctor?.phone || "",
                          bio: doctor?.bio || "",
                          address: {
                            street: doctor?.address?.street || "",
                            city: doctor?.address?.city || "",
                            state: doctor?.address?.state || "",
                            zipCode: doctor?.address?.zipCode || "",
                            country: doctor?.address?.country || "India"
                          }
                        });
                        setUpdateError("");
                      }}
                    >Edit Profile</button>
                  </div>
                ) : (
                  <form
                    className="space-y-4"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setUpdateError("");
                      const result = await updateProfile(editData);
                      if (result.success) {
                        setEditMode(false);
                        getProfile();
                      } else {
                        setUpdateError(result.error);
                      }
                    }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Specialization</label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 border rounded-lg"
                          value={editData?.specialization || ""}
                          onChange={e => setEditData(d => ({ ...d, specialization: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Experience (years)</label>
                        <input
                          type="number"
                          className="w-full px-4 py-2 border rounded-lg"
                          value={editData?.experience || ""}
                          onChange={e => setEditData(d => ({ ...d, experience: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Consultation Fee</label>
                        <input
                          type="number"
                          className="w-full px-4 py-2 border rounded-lg"
                          value={editData?.consultationFee || ""}
                          onChange={e => setEditData(d => ({ ...d, consultationFee: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 border rounded-lg"
                          value={editData?.phone || ""}
                          onChange={e => setEditData(d => ({ ...d, phone: e.target.value }))}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                        <textarea
                          className="w-full px-4 py-2 border rounded-lg"
                          value={editData?.bio || ""}
                          onChange={e => setEditData(d => ({ ...d, bio: e.target.value }))}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 border rounded-lg mb-2"
                          placeholder="Street"
                          value={editData?.address?.street || ""}
                          onChange={e => setEditData(d => ({ ...d, address: { ...d.address, street: e.target.value } }))}
                        />
                        <input
                          type="text"
                          className="w-full px-4 py-2 border rounded-lg mb-2"
                          placeholder="City"
                          value={editData?.address?.city || ""}
                          onChange={e => setEditData(d => ({ ...d, address: { ...d.address, city: e.target.value } }))}
                        />
                        <input
                          type="text"
                          className="w-full px-4 py-2 border rounded-lg mb-2"
                          placeholder="State"
                          value={editData?.address?.state || ""}
                          onChange={e => setEditData(d => ({ ...d, address: { ...d.address, state: e.target.value } }))}
                        />
                        <input
                          type="text"
                          className="w-full px-4 py-2 border rounded-lg mb-2"
                          placeholder="Zip Code"
                          value={editData?.address?.zipCode || ""}
                          onChange={e => setEditData(d => ({ ...d, address: { ...d.address, zipCode: e.target.value } }))}
                        />
                        <input
                          type="text"
                          className="w-full px-4 py-2 border rounded-lg"
                          placeholder="Country"
                          value={editData?.address?.country || ""}
                          onChange={e => setEditData(d => ({ ...d, address: { ...d.address, country: e.target.value } }))}
                        />
                      </div>
                    </div>
                    {updateError && (
                      <div className="mt-4 text-red-600 text-sm">{updateError}</div>
                    )}
                    <div className="flex space-x-4 mt-6">
                      <button
                        type="submit"
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                      >Save</button>
                      <button
                        type="button"
                        className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                        onClick={() => setEditMode(false)}
                      >Cancel</button>
                    </div>
                  </form>
                )}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">Profile Status</h4>
                  <p className="text-sm text-blue-700">
                    This is your basic profile information from the User schema.
                    Additional professional details can be managed through the doctor-specific profile settings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
