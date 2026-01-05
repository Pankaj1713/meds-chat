import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  loginPharmacy,
  loginDarkStore,
} from "../../services/Auth/AuthServices";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../store/profileSlice";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      userType: "pharmacy", // 👈 default
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      userType: Yup.string().required("User type is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string().required("Password is required"),
    }),

    onSubmit: async (values) => {
      try {
        const payload = {
          email: values.email,
          password: values.password,
        };

        // ✅ Select API based on dropdown
        const res =
          values.userType === "pharmacy"
            ? await loginPharmacy(payload)
            : await loginDarkStore(payload);

        if (!res?.data?.token) {
          throw new Error("Invalid credentials");
        }

        dispatch(
          loginSuccess({
            user:
              values.userType === "pharmacy"
                ? res?.data?.pharmacy?.pharmacyName
                : res?.data?.darkstore?.darkStoreName,
            token: res?.data?.token,
            userType: res?.data?.type,
          })
        );

        navigate("/");
      } catch (err) {
        toast.error(err?.response?.data?.message || "Login failed");
      }
    },
  });

  return (
    <div className="flex flex-col justify-between h-screen">
      <div className="flex flex-col items-center justify-center p-5 md:p-15 gap-8">
        {/* LOGO */}
        <div className="flex gap-2">
          <img src="/logoLeft.svg" alt="Logo" />
          <img src="/logoRight.svg" alt="Logo" />
        </div>

        <div className="border border-[#E5E5E5] p-8 gap-5 flex flex-col rounded-[24px] w-full md:w-[41%]">
          <div className="flex flex-col gap-2">
            <div className="text-[20px] font-bold">Login</div>
            <div className="text-[14px] text-[#5F5F5F]">
              Login as Pharmacy or Dark Store
            </div>
          </div>

          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-3">
            {/* USER TYPE DROPDOWN */}
            <select
              name="userType"
              value={formik.values.userType}
              onChange={formik.handleChange}
              className="bg-[#FAF9F9] p-4 border border-[#E5E5E5] rounded-[50px]"
            >
              <option value="pharmacy">Pharmacy</option>
              <option value="darkstore">Dark Store</option>
            </select>

            {/* EMAIL */}
            <input
              type="text"
              name="email"
              placeholder="Email"
              className="bg-[#FAF9F9] p-4 border border-[#E5E5E5] rounded-[50px]"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="text-red-500 text-xs">{formik.errors.email}</div>
            )}

            {/* PASSWORD */}
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="bg-[#FAF9F9] p-4 border border-[#E5E5E5] rounded-[50px]"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.password && formik.errors.password && (
              <div className="text-red-500 text-xs">
                {formik.errors.password}
              </div>
            )}

            <button
              type="submit"
              className="bg-[#298E9E] text-white p-4 rounded-[100px] mt-3"
            >
              Login
            </button>
          </form>

          <div className="flex justify-center gap-1 mt-2 text-sm">
            <span className="text-gray-600">Don’t have an account?</span>
            <a href="/signup" className="text-[#298E9E] hover:underline">
              Sign Up
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-sm py-5">
        © 2025 Meds 15. All rights reserved
      </div>
    </div>
  );
};

export default Login;
