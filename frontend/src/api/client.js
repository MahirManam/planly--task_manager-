import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach the token on every request. Backend reads the "authorization"
// header and does token.split(" ")[-1], so "Bearer <token>" works fine.
client.interceptors.request.use((config) => {
  const token = localStorage.getItem("ledger_token");
  if (token) {
    config.headers.authorization = `Bearer ${token}`;
  }
  return config;
});

// Central place to normalize FastAPI error payloads ({ detail: "..." })
client.interceptors.response.use(
  (response) => response,
  (error) => {
    const detail = error?.response?.data?.detail;
    const message = Array.isArray(detail)
      ? detail.map((d) => d.msg).join(", ")
      : detail || error.message || "Something went wrong";
    return Promise.reject(new Error(message));
  }
);

export default client;
