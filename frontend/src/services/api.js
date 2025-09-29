import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
});

export const apiService = {
  setToken(token) {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common['Authorization'];
    }
  },
  async getTasks() {
    const response = await api.get('/tasks');
    return response.data;
  },
  async addTask(task) {
    const response = await api.post('/tasks', task);
    return response.data;
  },
  async deleteTask(id) {
    await api.delete(`/tasks/${id}`);
  },
  async login(credentials) {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },
  async register(credentials) {
    const response = await api.post('/auth/register', credentials);
    return response.data;
  },
};

export default apiService;