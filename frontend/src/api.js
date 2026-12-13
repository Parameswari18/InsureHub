import axios from 'axios';
const api = axios.create({ baseURL: '/api', timeout: 15000 });
export const inr = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
export const errMsg = (e) => e.response?.data?.message || e.message || 'Something went wrong';
export default api;
