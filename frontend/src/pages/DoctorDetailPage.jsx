import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const DoctorDetailPage = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [slot, setSlot] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/api/doctors/${id}`)
      .then((res) => setDoctor(res.data.doctor))
      .catch(() => setStatus('Unable to load doctor profile'));
  }, [id]);

  const handleBook = async (event) => {
    event.preventDefault();
    if (!date || !slot) {
      setStatus('Select a date and time slot');
      return;
    }

    const [startTime, endTime] = slot.split('|');

    try {
      await api.post('/api/appointments', {
        doctorId: doctor.user._id,
        date,
        startTime,
        endTime,
        reason: 'Online Booking',
        fee: doctor.fee
      });
      navigate('/appointments');
    } catch (err) {
      setStatus(err.response?.data?.message || 'Booking failed');
    }
  };

  const availableSlotOptions = () => {
    if (!doctor?.availableSlots) return [];
    return doctor.availableSlots.map((slot) => ({
      label: `${slot.dayOfWeek} ${slot.startTime}-${slot.endTime}`,
      value: `${slot.startTime}|${slot.endTime}`
    }));
  };

  return (
    <div className="detail-card">
      {doctor ? (
        <>
          <h2>{doctor.user.name}</h2>
          <p>{doctor.specialization}</p>
          <p>{doctor.bio}</p>
          <p>Experience: {doctor.experience} years</p>
          <p>Fee: ${doctor.fee}</p>

          <form onSubmit={handleBook} className="booking-form">
            <label>Select date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            <label>Choose slot</label>
            <select value={slot} onChange={(e) => setSlot(e.target.value)} required>
              <option value="">Select a slot</option>
              {availableSlotOptions().map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <button type="submit">Book Appointment</button>
          </form>
          {status && <p className="form-error">{status}</p>}
        </>
      ) : (
        <p>Loading doctor profile...</p>
      )}
    </div>
  );
};

export default DoctorDetailPage;
