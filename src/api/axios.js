import axios from "axios";

const api = axios.create({
  baseURL:
    "https://6a2107e4b1d0aaf32b4e9ec3.mockapi.io",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;