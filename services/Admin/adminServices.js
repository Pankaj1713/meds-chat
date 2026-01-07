import axiosInstance from "../AxiosInstance";
import {
  MEDICINES,
  BANKING_DETAILS,
  PROFILE,
  CATEGORIES,
  FILES,
  KYC,
  ORDERS,
  COUPONS,
  DASHBOARD,
  DARK_STORE_DASHBOARD,
  DARKSTORE_MEDICINES,
  DARKSTORE_ORDERS,
  DARKSTORE_COUPONS,
} from "../../services/Admin/adminEndPoints";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

export const getAPI = (endpoint, params) => {
  return axiosInstance.get(endpoint, { params }).then((res) => res.data);
};

export const postAPI = (endpoint, payload) => {
  return axiosInstance.post(endpoint, payload).then((res) => res.data);
};

export const putAPI = (endpoint, payload) => {
  return axiosInstance.put(endpoint, payload).then((res) => res.data);
};
export const deleteAPI = (endpoint, params) => {
  return axiosInstance.delete(endpoint, { params }).then((res) => res.data);
};

// ✅ Get Pharmacy Profile
export const getPharmacyProfile = async () => {
  try {
    const response = await axiosInstance.get(PROFILE);
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching profile:", error.response || error);
    throw error;
  }
};

// ✅ Update Pharmacy Profile
export const updatePharmacyProfile = async (data) => {
  try {
    const response = await axiosInstance.put(PROFILE, data);
    return response.data;
  } catch (error) {
    console.error("❌ Error updating profile:", error.response || error);
    throw error;
  }
};

export const changeDarkstoreCouponStatus = async (data) => {
  try {
    const response = await axiosInstance.put(
      `${DARKSTORE_COUPONS}/toggle-status`,
      data
    );
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

export const changeCouponStatus = async (data) => {
  try {
    const response = await axiosInstance.put(`${COUPONS}/toggle-status`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

// ✅ Get all medicines
export const getMedicines = async (page, search) => {
  try {
    const response = await axiosInstance.get(
      `${MEDICINES}?page=${page}&limit=${10}&search=${search}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching medicines:", error);
    throw error;
  }
};
export const getDarkstoreMedicines = async (page, search) => {
  try {
    const response = await axiosInstance.get(
      `${DARKSTORE_MEDICINES}?page=${page}&limit=${10}&search=${search}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching medicines:", error);
    throw error;
  }
};

export const getCategories = async () => {
  try {
    const response = await axiosInstance.get(`${CATEGORIES}`);
    return response.data.data.categories; // extract array directly
  } catch (error) {
    console.error("❌ Error fetching categories:", error);
    throw error;
  }
};
// ✅ Add new medicine
export const addMedicine = async (data) => {
  try {
    const token = useSelector((state) => state?.auth?.token);
    const headers = {
      Authorization: token ? `Bearer ${token}` : "",
      "Content-Type": "multipart/form-data",
    };

    const response = await axiosInstance.post(MEDICINES, data, { headers });
    return response.data;
  } catch (error) {
    if (error.response?.status === 409) throw new Error("exists");
    if (error.response?.status === 404) throw new Error("notfound");
    if (error.response?.status === 401) throw new Error("unauthorized");
    throw error;
  }
};

// ✅ Get medicine details by ID
export const getMedicineById = async (medicineId) => {
  try {
    const response = await axiosInstance.get(
      `${MEDICINES}/details?medicineId=${medicineId}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching medicine details:", error.response || error);
    throw error;
  }
};
export const getDarkstoreMedicineById = async (medicineId) => {
  try {
    const response = await axiosInstance.get(
      `${DARKSTORE_MEDICINES}/details?medicineId=${medicineId}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching medicine details:", error.response || error);
    throw error;
  }
};

export const addNewMedicines = async (data) => {
  try {
    const response = await axiosInstance.post(`${MEDICINES}`, data);
    return response.data;
  } catch (error) {
    console.error("Error fetching medicine details:", error.response || error);
    throw error;
  }
};

export const addDarkstoreMedicines = async (data) => {
  try {
    const response = await axiosInstance.post(`${DARKSTORE_MEDICINES}`, data);
    return response.data;
  } catch (error) {
    console.error("Error fetching medicine details:", error.response || error);
    throw error;
  }
};

export const updateMedicines = async (data) => {
  try {
    const response = await axiosInstance.put(`${MEDICINES}`, data);
    return response.data;
  } catch (error) {
    console.error("Error fetching medicine details:", error.response || error);
    throw error;
  }
};
export const updateDarkstoreMedicines = async (data) => {
  try {
    const response = await axiosInstance.put(`${DARKSTORE_MEDICINES}`, data);
    return response.data;
  } catch (error) {
    console.error("Error fetching medicine details:", error.response || error);
    throw error;
  }
};
export const deleteMedicines = async (data) => {
  try {
    const response = await axiosInstance.delete(`${MEDICINES}`, data);
    return response.data;
  } catch (error) {
    console.error("Error fetching medicine details:", error.response || error);
    throw error;
  }
};

export const deleteDarkstoreMedicines = async (data) => {
  try {
    const response = await axiosInstance.delete(`${DARKSTORE_MEDICINES}`, data);
    return response.data;
  } catch (error) {
    console.error("Error fetching medicine details:", error.response || error);
    throw error;
  }
};

// ✅ Add new bank details
export const addBankDetails = async (data) => {
  const token = localStorage.getItem("auth_token");
  try {
    const response = await axiosInstance.post(BANKING_DETAILS, data, {
      headers: {
        Authorization: `Bearer ${token}` || "",
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
    });
    localStorage.removeItem("auth_token");
    return response.data;
  } catch (error) {
    if (error.response?.status === 409) {
      throw new Error("exists");
    } else if (error.response?.status === 404) {
      throw new Error("notfound");
    }
    throw error;
  }
};

// ✅ Get existing banking details
export const getBankDetails = async () => {
  try {
    const response = await axiosInstance.get(BANKING_DETAILS);
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching bank details:", error.response || error);
    throw error;
  }
};

// ✅ Update existing banking details
export const updateBankDetails = async (data) => {
  try {
    const response = await axiosInstance.put(BANKING_DETAILS, data);
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

export const uploadFile = async (data) => {
  try {
    const response = await axiosInstance.post(FILES, data);
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    toast.error(error);
    throw error;
  }
};

//orders
export const getOrders = async (page, search) => {
  try {
    const response = await axiosInstance.get(
      `${ORDERS}?page=${page}&limit=${10}&search=${search}`
    );
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};
export const getDarkstoreOrders = async (page, search) => {
  try {
    const response = await axiosInstance.get(
      `${DARKSTORE_ORDERS}?page=${page}&limit=${10}&search=${search}`
    );
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

export const getOrderByid = async (id) => {
  try {
    const response = await axiosInstance.get(
      `${ORDERS}/details?ordersId=${id}`
    );
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

export const getDarkstoreOrderByid = async (id) => {
  try {
    const response = await axiosInstance.get(
      `${DARKSTORE_ORDERS}/details?ordersId=${id}`
    );
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

export const cancelOrder = async (data) => {
  try {
    const response = await axiosInstance.put(`${ORDERS}/cancel`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

export const cancelDarkstoreOrder = async (data) => {
  try {
    const response = await axiosInstance.put(
      `${DARKSTORE_ORDERS}/cancel`,
      data
    );
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

//coupons
export const getCoupon = async (currentPage, search) => {
  try {
    const response = await axiosInstance.get(
      `${COUPONS}?page=${currentPage}&limit=${10}&search=${search}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching coupons:", error);
    throw error;
  }
};
export const getDarkstoreCoupon = async (currentPage, search) => {
  try {
    const response = await axiosInstance.get(
      `${DARKSTORE_COUPONS}?page=${currentPage}&limit=${10}&search=${search}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching coupons:", error);
    throw error;
  }
};

export const addCoupon = async (data) => {
  try {
    const response = await axiosInstance.post(`${COUPONS}`, data);
    return response.data;
  } catch (error) {
    console.error("Error fetching coupons:", error);
    throw error;
  }
};

export const addDarkstoreCoupon = async (data) => {
  try {
    const response = await axiosInstance.post(`${DARKSTORE_COUPONS}`, data);
    return response.data;
  } catch (error) {
    console.error("Error fetching coupons:", error);
    throw error;
  }
};
//delete coupon
export const deleteCoupon = async (couponId) => {
  try {
    const response = await axiosInstance.delete(
      `${COUPONS}?couponId=${couponId}`
    );
    return response.data;
  } catch (error) {
    console.error("Error deleting coupon:", error);
    throw error;
  }
};

export const deleteDarkstoreCoupon = async (couponId) => {
  try {
    const response = await axiosInstance.delete(
      `${DARKSTORE_COUPONS}?couponId=${couponId}`
    );
    return response.data;
  } catch (error) {
    console.error("Error deleting coupon:", error);
    throw error;
  }
};

//get by id

export const getCouponid = async (id) => {
  try {
    const response = await axiosInstance.get(
      `${COUPONS}/details?couponId=${id}`
    );
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

export const getDarkstoreCouponid = async (id) => {
  try {
    const response = await axiosInstance.get(
      `${DARKSTORE_COUPONS}/details?couponId=${id}`
    );
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

export const updateCouponid = async (data) => {
  try {
    const response = await axiosInstance.put(`${COUPONS}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

export const updateDarkstoreCouponid = async (data) => {
  try {
    const response = await axiosInstance.put(`${DARKSTORE_COUPONS}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

export const getDashboard = async () => {
  try {
    const response = await axiosInstance.get(`${DASHBOARD}`);
    return response.data;
  } catch (error) {
    console.error("Error dashboard details:", error.response || error);
    throw error;
  }
};
export const getDardStoreDashboard = async () => {
  try {
    const response = await axiosInstance.get(`${DARK_STORE_DASHBOARD}`);
    return response.data;
  } catch (error) {
    console.error("Error dashboard details:", error.response || error);
    throw error;
  }
};
