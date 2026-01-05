// 📁 src/services/Auth/AuthServices.js
import axiosInstance from "../AxiosInstance";
import {
  LOGIN,
  REGISTER,
  VERIFY_PHONE_OTP,
  VERIFY_EMAIL_OTP,
  RESEND_EMAIL_OTP,
  RESEND_PHONE_OTP,
  LOGIN_DARK_STORE,
} from "../Auth/AuthEndPoints";
import Cookies from "js-cookie";
import { KYC } from "../Admin/adminEndPoints";

// Debug: Log the token value
export const verifyEmailOtp = async (values) => {
  const token = localStorage.getItem("auth_token");
  try {
    const response = await axiosInstance.post(`/${VERIFY_EMAIL_OTP}`, values, {
      headers: {
        Authorization: `Bearer ${token}` || "",
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data; // return API error message
    }
    throw new Error("Something went wrong");
  }
};

// Register API
export const registerPharmacy = async (values) => {
  try {
    const response = await axiosInstance.post(`/${REGISTER}`, {
      ...values,
      deviceType: "web",
    });
    return response.data; // ✅ success
  } catch (error) {
    if (error.response && error.response.data) {
      // return the response data instead of throwing
      return error.response.data;
    }
    console.error("❌ Register API Error:", error);
    throw new Error("Something went wrong");
  }
};

// Login API
export const loginPharmacy = async (values) => {
  try {
    const response = await axiosInstance.post(`/${LOGIN}`, {
      ...values,
      deviceType: "web", // API expects this
    });

    return response.data;
  } catch (error) {
    console.error("❌ Login API Error:", error);
    throw new Error(error.response?.data?.message || "Something went wrong");
  }
};

export const loginDarkStore = async (values) => {
  try {
    const response = await axiosInstance.post(`/${LOGIN_DARK_STORE}`, {
      ...values,
      deviceType: "web", // API expects this
    });

    return response.data;
  } catch (error) {
    console.error("❌ Login API Error:", error);
    throw new Error(error.response?.data?.message || "Something went wrong");
  }
};

export const logoutPharmacy = async () => {
  try {
    const response = await axiosInstance.post("pharmacy/auth/logout");
    localStorage.removeItem("medsPharmacyToken");
    return response.data;
  } catch (error) {
    console.error("❌ Logout API Error:", error);
    throw new Error(error.response?.data?.message || "Failed to logout");
  }
};

export const logoutDarkstore = async () => {
  try {
    const response = await axiosInstance.post("darkstore/auth/logout");
    localStorage.removeItem("medsPharmacyToken");
    return response.data;
  } catch (error) {
    console.error("❌ Logout API Error:", error);
    throw new Error(error.response?.data?.message || "Failed to logout");
  }
};

// export const kycUpload = async (data) => {
//   try {
//     const response = await axiosInstance.post(KYC, data, {
//       headers: {
//         Authorization: `Bearer ${token}` || "",
//         "Content-Type": "application/x-www-form-urlencoded",
//         Accept: "application/json",
//       },
//     });
//     return response.data;
//   } catch (error) {
//     console.error("Error updating bank details:", error.response || error);
//     throw error;
//   }
// };
export const kycUpload = async (data) => {
  try {
    const token = localStorage.getItem("auth_token");
    const response = await axiosInstance.post(KYC, data, {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

export const resendEmail = async () => {
  try {
    const response = await axiosInstance.post(
      RESEND_EMAIL_OTP,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}` || "",
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};

export const verifyPhoneOtp = async (otp) => {
  try {
    const response = await axiosInstance.post(
      `/${VERIFY_PHONE_OTP}`,
      { otp },
      {
        headers: {
          Authorization: `Bearer ${token}` || "",
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Verify Phone OTP API Error:", error);
    throw new Error(error.response?.data?.message || "Failed to verify OTP");
  }
};

export const resendphone = async () => {
  try {
    const response = await axiosInstance.post(
      RESEND_PHONE_OTP,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}` || "",
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error updating bank details:", error.response || error);
    throw error;
  }
};
