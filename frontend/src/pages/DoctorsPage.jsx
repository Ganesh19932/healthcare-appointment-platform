import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const DoctorsPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/api/doctors').then((resp) => setDoctors(resp.data.doctors)).catch(() => setDoctors([]));
  }, []);

  const filtered = doctors.filter((doc) => doc.user.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="list-card">
      <h2>Doctors</h2>
      <input placeholder="Search doctor by name" value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="grid">
        {filtered.map((doc) => (
          <div key={doc._id} className="card">
            <h3>{doc.user.name}</h3>
            <p>{doc.specialization}</p>
            <p>Fee: ${doc.fee}</p>
            <Link to={`/doctors/${doc.user._id}`} className="button-link">View profile</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorsPage;
