import axios from "axios";

const TOKEN_KEY = "uniconnect_ug_token";
const USER_KEY = "uniconnect_ug_user";

// API routes live in the same Next.js app, so everything is same-origin.
const api = axios.create({ baseURL: "" });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const session = {
  get token() {
    return localStorage.getItem(TOKEN_KEY);
  },
  get username() {
    return localStorage.getItem(USER_KEY);
  },
  save(token, username) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, username);
  },
  clear() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
};

export async function login(username, password) {
  const { data } = await api.post("/api/auth/login", { username, password });
  session.save(data.token, data.username);
  return data;
}

export async function fetchMapData() {
  const { data } = await api.get("/api/data");
  return data;
}

export function errorMessage(err, fallback) {
  return err?.response?.data?.error || err?.message || fallback || "Something went wrong";
}
