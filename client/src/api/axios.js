import axios from "axios";

// ==========================
// AXIOS INSTANCE
// ==========================
const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ==========================
// REQUEST INTERCEPTOR
// ==========================
API.interceptors.request.use(

  (req) => {

    const token = localStorage.getItem("token");

    // add token if exists
    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }

    return req;
  },

  (error) => {
    return Promise.reject(error);
  }
);

// ==========================
// RESPONSE INTERCEPTOR
// ==========================
API.interceptors.response.use(

  (response) => {
    return response;
  },

  (error) => {

    // token expired or unauthorized
    if (error.response?.status === 401) {

      localStorage.removeItem("token");

      window.location.href = "/";
    }

    return Promise.reject(error);
  }
);

export default API;