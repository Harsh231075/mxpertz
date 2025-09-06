import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const DoctorDetails = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/doctor/${id}`);
        const data = await res.json();
        if (data.success) {
          setDoctor(data.doctor);
        } else {
          setError(data.message || "Doctor not found");
        }
      } catch (err) {
        setError("Failed to fetch doctor details");
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  // Appointment form state
  const [form, setForm] = useState({ date: "", time: "", reason: "" });
  const [bookingMsg, setBookingMsg] = useState("");

  const handleBook = async (e) => {
    e.preventDefault();
    setBookingMsg("");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:8000/api/appointment/book`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ doctorId: id, ...form })
      });
      const data = await res.json();
      if (data.success) {
        setBookingMsg("Appointment booked successfully!");
        setForm({ date: "", time: "", reason: "" });
      } else {
        setBookingMsg(data.message || "Booking failed");
      }
    } catch {
      setBookingMsg("Booking failed");
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">Doctor Details</h1>
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-2">{doctor.user?.name}</h2>
        <p className="text-gray-600 mb-1">Email: {doctor.user?.email}</p>
        <p className="text-gray-600 mb-1">Specialization: {doctor.specialization}</p>
        <p className="text-gray-600 mb-1">Experience: {doctor.experience} years</p>
        <p className="text-gray-600 mb-1">Consultation Fee: ₹{doctor.consultationFee}</p>
        <p className="text-gray-600 mb-1">Phone: {doctor.phone}</p>
        <p className="text-gray-600 mb-1">Bio: {doctor.bio}</p>
        <p className="text-gray-600 mb-1">Address: {doctor.address?.street} {doctor.address?.city} {doctor.address?.state} {doctor.address?.zipCode} {doctor.address?.country}</p>
      </div>
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Book Appointment</h2>
        <form onSubmit={handleBook} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input type="date" className="w-full border rounded px-3 py-2" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Time</label>
            <input type="time" className="w-full border rounded px-3 py-2" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Reason</label>
            <input type="text" className="w-full border rounded px-3 py-2" value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))} required />
          </div>
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Book</button>
        </form>
        {bookingMsg && <div className="mt-4 text-green-600">{bookingMsg}</div>}
      </div>
    </div>
  );
};

export default DoctorDetails;
