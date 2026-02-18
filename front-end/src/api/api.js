import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const setToken = (token) => {
  API.defaults.headers.common["Authorization"] = token;
};

// Attach token automatically to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
