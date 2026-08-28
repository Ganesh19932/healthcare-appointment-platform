import { useEffect, useState } from 'react';
import api from '../services/api';

const emptySlot = { dayOfWeek: 'Monday', startTime: '09:00', endTime: '09:30', slotDuration: 30 };
const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

const DoctorAvailabilityPage = () => {
  const [slots, setSlots] = useState([emptySlot]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/api/doctors/me/availability')
      .then((res) => setSlots(res.data.availableSlots || [emptySlot]))
      .catch(() => setSlots([emptySlot]));
  }, []);

  const updateSlot = (index, key, value) => {
    const next = [...slots];
    next[index][key] = value;
    setSlots(next);
  };

  const addSlot = () => setSlots([...slots, emptySlot]);

  const removeSlot = (index) => setSlots(slots.filter((_, idx) => idx !== index));

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await api.patch('/api/doctors/me/availability', { availableSlots: slots });
      setMessage('Availability updated');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to update availability');
    }
  };

  return (
    <div className="form-card">
      <h2>Doctor Availability</h2>
      <form onSubmit={handleSubmit}>
        {slots.map((slot, index) => (
          <div key={index} className="slot-row">
            <select value={slot.dayOfWeek} onChange={(e) => updateSlot(index, 'dayOfWeek', e.target.value)}>
              {days.map((day) => <option key={day} value={day}>{day}</option>)}
            </select>
            <input type="time" value={slot.startTime} onChange={(e) => updateSlot(index, 'startTime', e.target.value)} />
            <input type="time" value={slot.endTime} onChange={(e) => updateSlot(index, 'endTime', e.target.value)} />
            <input type="number" value={slot.slotDuration} onChange={(e) => updateSlot(index, 'slotDuration', Number(e.target.value))} min="5" />
            <button type="button" onClick={() => removeSlot(index)}>Remove</button>
          </div>
        ))}
        <button type="button" onClick={addSlot}>Add Slot</button>
        <button type="submit">Save Availability</button>
      </form>
      {message && <p className="form-success">{message}</p>}
    </div>
  );
};

export default DoctorAvailabilityPage;
