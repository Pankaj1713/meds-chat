import React from "react";
import { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { loginPharmacy } from "../../services/Auth/AuthServices";
import { message } from "antd";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginSuccess } from "../store/profileSlice";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const title = useSelector((state) => state.auth.user);

  useEffect(() => {
    const token = localStorage.getItem("medsPharmacyToken");
    if (token) {
      navigate("/", { replace: true });
    }
  }, [navigate]);
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values) => {
      try {
        const res = await loginPharmacy(values);
        dispatch(
          loginSuccess({
            user: res?.data?.pharmacy?.pharmacyName,
            token: res?.data?.token,
          })
        );
        if (res) {
          localStorage.setItem("medsPharmacyToken", res.data.token);

          navigate("/");
        } else {
          console.error(res.message || "Invalid credentials!");
        }
      } catch (err) {
        console.error(err.message || "Something went wrong!");
        toast.error(err.message || "Something went wrong!");
      }
    },
  });

  return (
    <div className="flex flex-col justify-between h-screen">
      <div className="flex flex-col items-center justify-center p-5 md:p-15 gap-5 md:gap-8">
        <div className="flex gap-2">
          <div>
            <img src="/logoLeft.svg" alt="" />
          </div>
          <div>
            <img src="/logoRight.svg" alt="" />
          </div>
        </div>

        <div className="border border-[#E5E5E5] p-8 gap-5 flex flex-col rounded-[24px] w-full md:w-[41%]">
          <div className="flex flex-col gap-4">
            <div className="text-[20px] font-bold">Login as Pharmacy</div>
            <div className="text-[14px] text-[#5F5F5F] font-medium">
              Curabitur malesuada mi finibus mauris dictum porttitor. Nam
              hendrerit risus augue, non pellentesque neque.
            </div>
          </div>

          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              name="email"
              placeholder="Email"
              className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="text-red-500 text-[12px] mt-1">
                {formik.errors.email}
              </div>
            )}

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.password && formik.errors.password && (
              <div className="text-red-500 text-[12px] mt-1">
                {formik.errors.password}
              </div>
            )}

            <button
              type="submit"
              className="text-[#FFFFFF] text-[14px] bg-[#298E9E] p-4 rounded-[100px] w-full mt-3 cursor-pointer"
            >
              Login
            </button>
          </form>

          <div className="flex justify-center gap-1 mt-2">
            <div className="text-[14px] text-[#5F5F5F]">
              Don’t have an account?
            </div>
            <a href="/signup" className="text-[#298E9E] hover:underline">
              Sign Up
            </a>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="text-[14px] font-regular py-5">
          © 2025 Meds 15. All rights reserved
        </div>
      </div>
    </div>
  );
};

export default Login;
