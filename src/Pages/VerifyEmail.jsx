import React, { useEffect, useRef, useState } from "react";
import { message } from "antd";
import { verifyEmailOtp } from "../../services/Auth/AuthServices"; // make sure this exists
import OtpInput from "react-otp-input";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  RESEND_EMAIL_OTP,
  VERIFY_EMAIL_OTP,
} from "../../services/Auth/AuthEndPoints";
import axiosInstance from "../../services/AxiosInstance";
const VerifyEmail = () => {
  const [otp, setOtp] = useState("");

  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const inputRefs = useRef([]);
  const handleChange = (index, value) => {
    if (/^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
    }
    if (value && index < 3) {
      inputRefs.current[index + 1].focus();
    }

    // 👉 If user deletes digit, move focus back
    if (!value && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };
  const navigate = useNavigate();
  const email = useSelector((state) => state?.auth?.email);
  const [seconds, setSeconds] = useState(30);

  // const handleVerify = async () => {
  //   const token = localStorage.getItem("auth_token");
  //   const otpString = otp.join("");
  //   if (otpString.length < 4) {
  //     toast.error("Please enter complete OTP");
  //     return;
  //   }

  //   try {
  //     setLoading(true);
  //     const response = await axiosInstance.post(
  //       `/${VERIFY_EMAIL_OTP}`,
  //       { otp: otpString },
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}` || "",
  //           "Content-Type": "application/x-www-form-urlencoded",
  //           Accept: "application/json",
  //         },
  //       }
  //     );
  //     if (response) {
  //       message.success("Email verified successfully!");
  //       navigate("/kycDoc");
  //     } else {
  //       toast.error(response?.message || "Invalid OTP");
  //     }
  //   } catch (err) {
  //     toast.error(err.response?.data?.message || "Failed to verify OTP");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleVerify = async () => {
    const token = localStorage.getItem("auth_token");

    if (otp.length < 4) {
      toast.error("Please enter complete OTP");
      return;
    }

    try {
      setLoading(true);

      const response = await axiosInstance.post(
        `/${VERIFY_EMAIL_OTP}`,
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
        message.success("Email verified successfully!");
        navigate("/kycDoc");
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
      setResendLoading(true);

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

      if (response?.data?.statusCode === 200) {
        toast.success("OTP resent successfully!");
        setSeconds(30);
      } else {
        toast.error(response?.data?.message || "Failed to resend OTP");
      }
    } catch (err) {
      console.error("RESEND EMAIL ERROR:", err);
      toast.error(err.response?.data?.message || "Failed to resend OTP");
    } finally {
      setResendLoading(false);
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
              <div className="text-[20px] font-bold">Verify Email Id</div>
              <div className="text-[14px] text-[#5F5F5F] font-medium">
                Enter the OTP we send on you email id {email?.email}
              </div>
            </div>

            {/* <div className="flex gap-3 justify-center">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  value={digit}
                  ref={(el) => (inputRefs.current[index] = el)}
                  onChange={(e) => handleChange(index, e.target.value)}
                  className="text-[#5F5F5F] bg-[#FAF9F9] p-4 border border-[#E5E5E5] rounded-[12px] w-[10%] text-center"
                />
              ))}
            </div> */}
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

            <div>
              <button
                onClick={handleVerify}
                disabled={loading}
                className="text-[#FFFFFF] text-[14px] bg-[#298E9E] p-4 rounded-[100px] w-full mt-4"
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

export default VerifyEmail;
