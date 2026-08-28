import axios from 'axios';

const api = axios.create({
 baseURL: import.meta.env.VITE_API_URL || 'https://healthcare-appointment-platform-1bc7.onrender.com'
});

export default api;
