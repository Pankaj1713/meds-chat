import axios from "axios";
import store from "../src/store/store";
import { logout } from "../src/store/profileSlice";
// import { logout } from "../src/redux/authSlice";

export const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const axiosInstance = axios.create({
  baseURL: BASE_URL,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = store.getState()?.auth?.token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.data instanceof FormData) {
      config.headers["Content-Type"] = "multipart/form-data";
    } else {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response
  // (error) => {
  //   if (error.response?.status === 401) {
  //     store.dispatch(logout());

  //     window.location.replace("/");
  //   }

  //   return Promise.reject(error);
  // }
);

export default axiosInstance;
