import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// 🔥 attach token on every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});