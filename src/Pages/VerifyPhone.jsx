import React, { useEffect, useState } from "react";
import { message } from "antd";
import axiosInstance from "../../services/AxiosInstance";
import {
  RESEND_PHONE_OTP,
  VERIFY_PHONE_OTP,
} from "../../services/Auth/AuthEndPoints";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import OtpInput from "react-otp-input";

const VerifyPhone = () => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(30);

  const navigate = useNavigate();
  const number = useSelector((state) => state?.auth?.number);
  const countryCode = useSelector((state) => state?.auth?.countryCode);

  /* ================= VERIFY OTP ================= */
  const handleVerify = async () => {
    const token = localStorage.getItem("auth_token");

    if (otp.length < 4) {
      toast.error("Please enter complete OTP");
      return;
    }

    try {
      setLoading(true);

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

      if (response) {
        message.success("Phone verified successfully!");
        navigate("/verifyEmail");
      } else {
        toast.error(response?.message || "Invalid OTP");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to verify OTP");
    } finally {
      setLoading(false);
    }
  };

  /* ================= TIMER ================= */
  useEffect(() => {
    if (seconds === 0) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  /* ================= RESEND OTP ================= */
  const handleResend = async () => {
    const token = localStorage.getItem("auth_token");

    try {
      setLoading(true);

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

      if (response) {
        toast.success("OTP resent successfully!");
        setOtp("");
        setSeconds(30);
      } else {
        toast.error(response?.message || "Failed to resend OTP");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to resend OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex flex-col justify-between h-screen">
        <div className="flex flex-col items-center justify-center p-5 md:p-15 gap-5 md:gap-8">
          {/* LOGO */}
          <div className="flex gap-2">
            <img src="/logoLeft.svg" alt="" />
            <img src="/logoRight.svg" alt="" />
          </div>

          {/* CARD */}
          <div className="border border-[#E5E5E5] p-8 gap-4 flex flex-col rounded-[24px] w-full md:w-[41%]">
            <div className="flex flex-col gap-2">
              <div className="text-[20px] font-bold">Verify Phone No.</div>
              <div className="text-[14px] text-[#5F5F5F] font-medium">
                Enter the OTP sent to {countryCode} {number?.number}
              </div>
            </div>

            {/* OTP INPUT */}
            <div className="flex justify-center my-4">
              <OtpInput
                value={otp}
                onChange={setOtp}
                numInputs={4}
                shouldAutoFocus
                inputType="tel"
                renderInput={(props) => <input {...props} />}
                containerStyle="flex gap-3"
                inputStyle={{
                  width: "3.5rem",
                  height: "3.5rem",
                  borderRadius: "12px",
                  border: "1px solid #E5E5E5",
                  backgroundColor: "#FAF9F9",
                  fontSize: "16px",
                  textAlign: "center",
                  color: "#5F5F5F",
                }}
                focusStyle={{
                  border: "1px solid #298E9E",
                  outline: "none",
                }}
              />
            </div>

            {/* VERIFY BUTTON */}
            <button
              onClick={handleVerify}
              disabled={loading}
              className="text-white text-[14px] bg-[#298E9E] p-4 rounded-[100px] w-full"
            >
              {loading ? "Verifying..." : "Verify"}
            </button>

            {/* RESEND */}
            <div className="text-center text-xs text-muted mt-2">
              {seconds > 0 ? (
                <>
                  Resend OTP in{" "}
                  <span className="font-medium">
                    00:{String(seconds).padStart(2, "0")}
                  </span>
                </>
              ) : (
                <button
                  onClick={handleResend}
                  className="font-medium text-primary underline cursor-pointer"
                >
                  Resend Code
                </button>
              )}
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="flex justify-center">
          <div className="text-[14px] py-5">
            © 2025 Meds 15. All rights reserved
          </div>
        </div>
      </div>
    </>
  );
};

export default VerifyPhone;
