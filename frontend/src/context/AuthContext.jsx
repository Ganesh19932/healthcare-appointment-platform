import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('hap_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('hap_token') || '');

  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common.Authorization;
    }
  }, [token]);

  const login = async (credentials) => {
    const payload = {
      ...credentials,
      email: String(credentials.email || '').trim().toLowerCase()
    };

    const { data } = await api.post('/api/auth/login', payload);
    setUser(data.user);
    setToken(data.token);
    localStorage.setItem('hap_user', JSON.stringify(data.user));
    localStorage.setItem('hap_token', data.token);
  };

  const register = async (value) => {
    const payload = {
      ...value,
      email: String(value.email || '').trim().toLowerCase()
    };
    await api.post('/api/auth/register', payload);
  };

  const logout = () => {
    setUser(null);
    setToken('');
    localStorage.removeItem('hap_user');
    localStorage.removeItem('hap_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
