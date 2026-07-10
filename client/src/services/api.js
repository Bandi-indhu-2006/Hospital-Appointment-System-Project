import axios from "axios";

const api = axios.create({
    baseURL: "https://hospital-appointment-system-project.onrender.com"
});

export default api;