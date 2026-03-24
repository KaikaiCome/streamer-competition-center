import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 赛事相关API
export const tournamentApi = {
  getAll: () => api.get('/tournaments'),
  getById: (id) => api.get(`/tournaments/${id}`)
};

// 主播相关API
export const streamerApi = {
  getAll: () => api.get('/streamers'),
  getById: (id) => api.get(`/streamers/${id}`)
};

export default api;
