import axios from "axios";
import { CLIENT_URL } from "../api/ClientUrl";

const ClientApi = axios.create({
    baseURL: CLIENT_URL,
    timeout: 8000,
});

ClientApi.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);
// --- ADD THIS INTERCEPTOR LOGIC ---
export default ClientApi;
