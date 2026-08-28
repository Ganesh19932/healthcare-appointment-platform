import { useEffect, useState } from 'react';
import api from '../services/api';

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [selected, setSelected] = useState(null);
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [message, setMessage] = useState('');

  const fetchAppointments = async () => {
    try {
      const resp = await api.get('/api/appointments');
      setAppointments(resp.data.appointments);
    } catch (error) {
      setAppointments([]);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleCancel = async (id) => {
    try {
      await api.delete(`/api/appointments/${id}`);
      await fetchAppointments();
      setMessage('Appointment cancelled successfully');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to cancel appointment');
    }
  };

  const handleReschedule = async (event) => {
    event.preventDefault();
    if (!selected || !date || !slot) {
      setMessage('Select appointment, date, and new slot');
      return;
    }
    try {
      await api.patch(`/api/appointments/${selected}/reschedule`, {
        date,
        startTime: slot,
        endTime: slot
      });
      setMessage('Reschedule request submitted');
      setSelected(null);
      setDate('');
      setSlot('');
      await fetchAppointments();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Reschedule failed');
    }
  };

  return (
    <div className="list-card">
      <h2>Appointments</h2>
      <div className="grid">
        {appointments.map((appt) => (
          <div key={appt._id} className="card">
            <p><strong>Doctor:</strong> {appt.doctor.name}</p>
            <p><strong>Date:</strong> {new Date(appt.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> {appt.startTime}</p>
            <p><strong>Status:</strong> {appt.status}</p>
            <div className="card-actions">
              <button onClick={() => handleCancel(appt._id)}>Cancel</button>
              <button onClick={() => setSelected(appt._id)}>Reschedule</button>
            </div>
          </div>
        ))}
      </div>

      <div className="form-card">
        <h3>Reschedule Appointment</h3>
        <form onSubmit={handleReschedule}>
          <label>Appointment ID</label>
          <input value={selected || ''} readOnly />
          <label>New date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <label>New slot</label>
          <input value={slot} onChange={(e) => setSlot(e.target.value)} placeholder="HH:MM" />
          <button type="submit">Submit Reschedule</button>
        </form>
        {message && <p className="form-error">{message}</p>}
      </div>
    </div>
  );
};

export default AppointmentsPage;
