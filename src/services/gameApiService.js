/**
 * gameApiService
 * Layer:        Service (Client-side HTTP)
 * Responsibility: All Axios calls to the backend REST API.
 *                 Components never call Axios directly.
 */

import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

const gameApiService = {
  /** Fetch paginated game history */
  async getHistory(page = 1, limit = 10) {
    const { data } = await api.get('/games', { params: { page, limit } });
    return data;
  },

  /** Fetch game history for a specific room */
  async getRoomHistory(room) {
    const { data } = await api.get(`/games/room/${room}`);
    return data;
  },

  /** Fetch win statistics */
  async getStats() {
    const { data } = await api.get('/games/stats');
    return data;
  },
};

export default gameApiService;
