import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const VerifyEmailPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('Verifying your email...');
  const [error, setError] = useState('');

  useEffect(() => {
    const verify = async () => {
      try {
        const response = await api.get(`/api/auth/verify/${token}`);
        setStatus(response.data.message || 'Email verified successfully.');
        setTimeout(() => navigate('/login'), 1800);
      } catch (err) {
        setError(err.response?.data?.message || 'Verification failed.');
      }
    };

    if (token) {
      verify();
    } else {
      setError('Missing verification token.');
    }
  }, [token, navigate]);

  return (
    <div className="form-card">
      <h2>Email Verification</h2>
      {error ? <p className="form-error">{error}</p> : <p className="form-success">{status}</p>}
    </div>
  );
};

export default VerifyEmailPage;
