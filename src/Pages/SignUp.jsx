import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { registerPharmacy } from "../../services/Auth/AuthServices";
import { message } from "antd";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate
import Cookies from "js-cookie";
import { useDispatch, useSelector } from "react-redux";
import { setNumber } from "../store/profileSlice";
import { toast } from "react-toastify";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "../assets/ss.css";

const SignUp = () => {
  const [loading, setLoading] = useState(false);
  const [agree, setAgree] = useState(false);
  const navigate = useNavigate(); // ✅ Initialize navigate
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      pharmacyName: "",
      drugLicenseNumber: "",
      contactPersonName: "",
      position: "",
      email: "",
      phoneNumber: "",
      countryCode: "",
      password: "",
      confirmPassword: "",
      pharmacyOpenTime: "",
      pharmacyCloseTime: "",
      streetAddress: "",
      city: "",
      state: "",
      pincode: "",
    },

    validationSchema: Yup.object({
      pharmacyName: Yup.string().required("Pharmacy name is required"),
      drugLicenseNumber: Yup.string().required(
        "Drug license number is required"
      ),
      contactPersonName: Yup.string().required(
        "Contact person name is required"
      ),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phoneNumber: Yup.string().required("Phone number is required"),

      password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Password is required"),

      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm your password"),

      // ✅ TIME VALIDATION (ONLY HERE)
      pharmacyOpenTime: Yup.string().required("Required"),
      pharmacyCloseTime: Yup.string().required("Required"),
    }),

    onSubmit: async (values) => {
      if (!agree) {
        toast.error("You must agree to Terms and Privacy Policy");
        return;
      }

      const payload = {
        pharmacyName: values.pharmacyName,
        drugLicenseNumber: values.drugLicenseNumber,
        contactPersonName: values.contactPersonName,
        position: values.position,
        email: values.email,
        phoneNumber: values.phoneNumber,
        countryCode: values.countryCode,
        password: values.password,
        pharmacyOpenTime: values.pharmacyOpenTime,
        pharmacyCloseTime: values.pharmacyCloseTime,
        address: {
          streetAddress: values.streetAddress,
          city: values.city,
          state: values.state || "Maharashtra",
          pincode: values.pincode,
          location: {
            type: "Point",
            coordinates: [72.8777, 19.076],
          },
        },
        deviceType: "web",
      };

      try {
        setLoading(true);
        const res = await registerPharmacy(payload);
        if (res) {
          // ✅ Dispatch phone number to Redux store
          // Cookies.set("auth_token", res?.data?.token);
          localStorage.setItem("auth_token", res?.data?.token);

          formik.resetForm();
          setAgree(false);
          dispatch(
            setNumber({
              number: payload?.phoneNumber,
              email: payload?.email,
            })
          );

          navigate("/VerifyPhone");
        }
      } catch (err) {
        toast.error(
          err.response?.data?.message || err.message || "Something went wrong!"
        );
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <>
      <div className="flex flex-col items-center justify-center p-5 md:p-15 gap-5 md:gap-8">
        <div className="flex gap-2">
          <div>
            <img src="/logoLeft.svg" alt="" />
          </div>
          <div>
            <img src="/logoRight.svg" alt="" />
          </div>
        </div>

        <div className="border border-[#E5E5E5] p-8 gap-3 flex flex-col rounded-[24px] w-full md:w-[41%]">
          <div className="flex flex-col gap-2">
            <div className="text-[20px] font-bold">Sign Up as Pharmacy</div>
            <div className="text-[14px] text-[#5F5F5F] font-medium">
              Curabitur malesuada mi finibus mauris dictum porttitor. Nam
              hendrerit risus augue, non pellentesque neque.
            </div>
          </div>

          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              name="pharmacyName"
              placeholder="Pharmacy name"
              className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
              value={formik.values.pharmacyName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.pharmacyName && formik.errors.pharmacyName && (
              <div className="text-red-500 text-sm">
                {formik.errors.pharmacyName}
              </div>
            )}

            <input
              type="text"
              name="drugLicenseNumber"
              placeholder="Drug license number"
              className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
              value={formik.values.drugLicenseNumber}
              onChange={formik.handleChange}
            />
            {formik.touched.drugLicenseNumber &&
              formik.errors.drugLicenseNumber && (
                <div className="text-red-500 text-sm">
                  {formik.errors.drugLicenseNumber}
                </div>
              )}

            <div className="flex gap-2">
              <input
                type="text"
                name="contactPersonName"
                placeholder="Contact person name"
                className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
                value={formik.values.contactPersonName}
                onChange={formik.handleChange}
              />
              <input
                type="text"
                name="position"
                placeholder="Position"
                className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
                value={formik.values.position}
                onChange={formik.handleChange}
              />
            </div>

            <input
              type="email"
              name="email"
              placeholder="Email"
              className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
              value={formik.values.email}
              onChange={formik.handleChange}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="text-red-500 text-sm">{formik.errors.email}</div>
            )}

            <div className="w-full">
              <PhoneInput
                country="us"
                value={`${formik.values.countryCode}${formik.values.phoneNumber}`}
                onChange={(value, country) => {
                  const dialCode = country?.dialCode || "";

                  // remove dial code from number → keep only mobile digits
                  let onlyNumber = value.startsWith(dialCode)
                    ? value.slice(dialCode.length)
                    : value;
                  onlyNumber = onlyNumber.replace(/^0+/, "");

                  formik.setFieldValue("countryCode", "+" + dialCode);
                  formik.setFieldValue("phoneNumber", onlyNumber);
                }}
                inputClass="!w-full !bg-[#FAF9F9] !border !border-[#E5E5E5] !rounded-[50px] !py-4 !px-14 !text-[#5F5F5F] !text-[14px]"
                buttonClass="!bg-transparent !border-none"
                containerClass="!w-full"
                dropdownClass="!text-black"
                inputStyle={{ width: "100%" }}
              />
            </div>

            {formik.touched.phoneNumber && formik.errors.phoneNumber && (
              <div className="text-red-500 text-sm">
                {formik.errors.phoneNumber}
              </div>
            )}

            <input
              type="text"
              name="streetAddress"
              placeholder="Pharmacy address"
              className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
              value={formik.values.streetAddress}
              onChange={formik.handleChange}
            />

            <div className="flex gap-2">
              <input
                type="text"
                name="city"
                placeholder="City"
                className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
                value={formik.values.city}
                onChange={formik.handleChange}
              />
              <input
                type="text"
                name="pincode"
                placeholder="Pin code"
                className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
                value={formik.values.pincode}
                onChange={formik.handleChange}
              />
            </div>

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
              value={formik.values.password}
              onChange={formik.handleChange}
            />
            {formik.touched.password && formik.errors.password && (
              <div className="text-red-500 text-sm">
                {formik.errors.password}
              </div>
            )}

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
            />
            {formik.touched.confirmPassword &&
              formik.errors.confirmPassword && (
                <div className="text-red-500 text-sm">
                  {formik.errors.confirmPassword}
                </div>
              )}

            <div className="flex gap-2">
              <div className="flex flex-col">
                <input
                  type="time"
                  name="pharmacyOpenTime"
                  className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
                  value={formik.values.pharmacyOpenTime}
                  onChange={formik.handleChange}
                />
                {formik.touched.pharmacyOpenTime &&
                  formik.errors.pharmacyOpenTime && (
                    <div className="text-red-500 text-sm">
                      {formik.errors.pharmacyOpenTime}
                    </div>
                  )}
              </div>

              <div className="flex flex-col">
                <input
                  type="time"
                  name="pharmacyCloseTime"
                  className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
                  value={formik.values.pharmacyCloseTime}
                  onChange={formik.handleChange}
                />

                {formik.touched.pharmacyCloseTime &&
                  formik.errors.pharmacyCloseTime && (
                    <div className="text-red-500 text-sm">
                      {formik.errors.pharmacyCloseTime}
                    </div>
                  )}
              </div>
            </div>

            <div className="flex items-center space-x-2 mt-3">
              <input
                type="checkbox"
                id="agree"
                checked={agree}
                onChange={() => setAgree(!agree)}
                className="w-4 h-4 text-[#CBB89B] border-gray-300 rounded focus:ring-[#CBB89B]"
              />
              <label htmlFor="agree" className="text-[14px] text-gray-700 pl-1">
                I agree to the{" "}
                <a href="/terms" className="text-[#298E9E] hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="/privacy" className="text-[#298E9E] hover:underline">
                  Privacy Policy
                </a>
                .
              </label>
            </div>

            <button
              type="submit"
              className="text-[#FFFFFF] text-[14px] bg-[#298E9E] p-4 rounded-[100px] w-full"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Next"}
            </button>
          </form>

          <div className="flex justify-center gap-1">
            <div className="text-[14px] text-[#5F5F5F]">
              Already have an account?
            </div>
            <a href="/Login" className="text-[#298E9E] hover:underline">
              Login
            </a>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="text-[14px] font-regular py-5">
          © 2025 Meds 15. All rights reserved
        </div>
      </div>
    </>
  );
};

export default SignUp;
