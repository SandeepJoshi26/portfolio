import axios from "axios";

// Central API configuration — the ONLY place the base URL lives.
// VITE_API_URL (see .env.example) wins; otherwise the Vite dev proxy
// forwards relative /api calls to Django on :8000.
const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Normalise errors so pages can show a friendly message.
    const message =
      err.response?.data?.detail ||
      err.response?.data?.message ||
      err.message ||
      "Something went wrong. Please try again.";
    return Promise.reject(new Error(message));
  }
);

// DRF paginates list responses as { results: [...] }; unwrap both shapes.
const unwrap = (data) => (Array.isArray(data) ? data : data?.results ?? []);

export const portfolioApi = {
  getProfile: () => api.get("/profile/").then((r) => unwrap(r.data)[0] || null),
  getSkills: () => api.get("/skills/").then((r) => unwrap(r.data)),
  getProjects: (params = {}) => api.get("/projects/", { params }).then((r) => unwrap(r.data)),
  getProject: (id) => api.get(`/projects/${id}/`).then((r) => r.data),
  getExperience: () => api.get("/experience/").then((r) => unwrap(r.data)),
  getEducation: () => api.get("/education/").then((r) => unwrap(r.data)),
  getCertifications: () => api.get("/certifications/").then((r) => unwrap(r.data)),
  sendContact: (payload) => api.post("/contact/", payload).then((r) => r.data),
  login: (username, password) =>
    api.post("/auth/token/", { username, password }).then((r) => r.data),
};
