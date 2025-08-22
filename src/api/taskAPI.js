import axios from 'axios';
const API_URL = 'http://localhost:5000/api';

const authHeader = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
});

export const createTask = (task) => axios.post(`${API_URL}/tasks`, task, authHeader());
export const getTasks = () => axios.get(`${API_URL}/tasks`, authHeader());
export const deleteTask = (id) => axios.delete(`${API_URL}/tasks/${id}`, authHeader());
export const toggleComplete = (id) =>
  axios.patch(`${API_URL}/tasks/${id}/complete`, {}, authHeader()).then(res => res.data);

