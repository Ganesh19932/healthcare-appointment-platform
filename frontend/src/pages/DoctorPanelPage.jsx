import { useEffect, useState } from 'react';
import api from '../services/api';

const DoctorPanelPage = () => {
  const [appointments, setAppointments] = useState([]);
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

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/api/appointments/${id}/status`, { status });
      setMessage(`Appointment ${status}`);
      fetchAppointments();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Status update failed');
    }
  };

  return (
    <div className="list-card">
      <h2>Doctor Panel</h2>
      <p>Manage your upcoming appointments.</p>
      <div className="grid">
        {appointments.map((appt) => (
          <div key={appt._id} className="card">
            <p><strong>Patient:</strong> {appt.patient.name}</p>
            <p><strong>Date:</strong> {new Date(appt.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> {appt.startTime}</p>
            <p><strong>Status:</strong> {appt.status}</p>
            <div className="card-actions">
              <button onClick={() => updateStatus(appt._id, 'confirmed')}>Confirm</button>
              <button onClick={() => updateStatus(appt._id, 'completed')}>Complete</button>
              <button onClick={() => updateStatus(appt._id, 'cancelled')}>Cancel</button>
            </div>
          </div>
        ))}
      </div>
      {message && <p className="form-success">{message}</p>}
    </div>
  );
};

export default DoctorPanelPage;
