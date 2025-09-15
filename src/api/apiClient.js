import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://audiorealities-be-lb-1021698519.eu-central-1.elb.amazonaws.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  get: (url) => apiClient.get(url).then(res => res.data),
  post: (url, data) => apiClient.post(url, data).then(res => res.data),
  put: (url, data) => apiClient.put(url, data).then(res => res.data),
  delete: (url) => apiClient.delete(url).then(res => res.data),
};