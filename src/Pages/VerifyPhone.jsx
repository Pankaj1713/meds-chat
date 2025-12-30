import React, { useEffect, useState } from "react";
import { message } from "antd";
import axiosInstance from "../../services/AxiosInstance"; // make sure path is correct
import {
  RESEND_PHONE_OTP,
  VERIFY_PHONE_OTP,
} from "../../services/Auth/AuthEndPoints";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

const VerifyPhone = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(30);
  const navigate = useNavigate();
  const number = useSelector((state) => state?.auth?.number);
  const countryCode = useSelector((state) => state?.auth?.countryCode);

  const handleChange = (index, value) => {
    if (value.length > 1) return; // only allow one digit per box
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // auto focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput.focus();
    }
  };

  const handleVerify = async () => {
    const token = localStorage.getItem("auth_token");
    const otpString = otp.join("");
    if (otpString.length < 4) {
      toast.error("Please enter complete OTP");
      return;
    }

    try {
      setLoading(true);
      const response = await axiosInstance.post(
        `/${VERIFY_PHONE_OTP}`,
        { otp: otpString },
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

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let interval;

    if (seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [seconds]);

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
          <div className="flex gap-2">
            <div>
              <img src="/logoLeft.svg" alt="" />
            </div>
            <div>
              <img src="/logoRight.svg" alt="" />
            </div>
          </div>

          <div className="border border-[#E5E5E5] bg-[] p-8 gap-3 flex flex-col rounded-[24px] w-full md:w-[41%]">
            <div className="flex flex-col gap-2">
              <div className="text-[20px] font-bold">Verify Phone No.</div>
              <div className="text-[14px] text-[#5F5F5F] font-medium">
                Enter the OTP we send you on your phone number {number?.number}
              </div>
            </div>

            <form action="" className="flex gap-3 justify-center my-4">
              {otp.map((value, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  value={value}
                  onChange={(e) => handleChange(index, e.target.value)}
                  className="text-[#5F5F5F] bg-[#FAF9F9] p-4 border border-[#E5E5E5] rounded-[12px] w-[10%] text-center"
                />
              ))}
            </form>

            <div>
              <button
                onClick={handleVerify}
                disabled={loading}
                className="text-[#FFFFFF] cursor-pointer text-[14px] bg-[#298E9E] p-4 rounded-[100px] w-full"
              >
                {loading ? "Verifying..." : "Verify"}
              </button>
            </div>

            <div className="text-center text-xs text-muted">
              {seconds > 0 ? (
                <>
                  Resend otp in{" "}
                  <span className="font-medium text-heading">
                    00:{String(seconds).padStart(2, "0")}
                  </span>
                </>
              ) : (
                <button
                  onClick={handleResend}
                  className="font-medium cursor-pointer text-primary underline"
                >
                  Resend Code
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="text-[14px] font-regular py-5">
            © 2025 Meds 15. All rights reserved
          </div>
        </div>
      </div>
    </>
  );
};

export default VerifyPhone;
