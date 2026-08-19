import axios from 'axios';

const api = axios.create({
  // Your Express server defaults to port 5000
  baseURL: 'http://localhost:5000/api', 
  // This ensures cookies (like your JWT) are sent with every request
  withCredentials: true 
});

export default api;