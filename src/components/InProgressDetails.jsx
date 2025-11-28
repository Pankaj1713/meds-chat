import React from "react";
import AddMedicineModal from "../components/AddMedicineModal";

const InProgressDetails = () => {
  return (
    <div className="flex flex-col gap-5 p-5 bg-[#FAF9F9]">
      <div className="text-[#298E9E] text-[28px] md:text-[32px] font-semibold text-center md:text-left">
        Order Details
      </div>

      <div className="flex flex-col gap-5">
        {/* Delivered To */}
        <div className="bg-[#FFFFFF] rounded-[16px] shadow-lg">
          <div className="text-[18px] md:text-[20px] font-semibold px-5 py-5">
            Delivered to
          </div>
          <div className="border border-[#E5E5E5]"></div>
          <div className="flex flex-col md:flex-row justify-between px-5 py-5 items-start md:items-center gap-3">
            <div className="flex gap-2">
              <div>
                <img
                  src="/orderDetail.svg"
                  alt=""
                  className="w-[50px] h-[50px] object-contain"
                />
              </div>
              <div className="flex flex-col gap-1">
                <div className="text-[18px] md:text-[20px] font-medium">
                  Alex, 7894398274
                </div>
                <div className="text-[#5F5F5F] text-[14px] md:text-[16px]">
                  Home: 123 main st, springfield
                </div>
              </div>
            </div>

            <button className="bg-[#6AD39D] text-[14px] text-[#FFFFFF] rounded-[100px] px-5 py-2 self-start md:self-auto">
              Once
            </button>
          </div>
        </div>

        {/* Ordered On */}
        <div className="flex flex-col md:flex-row justify-between bg-[#FFFFFF] p-5 rounded-[16px] shadow-lg items-start md:items-center">
          <div className="text-[#5F5F5F] text-[16px] md:text-[20px] font-medium">
            Ordered on
          </div>
          <div className="text-[#1E1E1E] text-[16px] md:text-[20px] font-semibold">
            12/aug/2025
          </div>
        </div>

        {/* Medicines + Earnings */}
        <div className="flex flex-col md:flex-row w-full gap-5">
          {/* Medicines Section */}
          <div className="w-full md:w-1/2 bg-[#FFFFFF] rounded-[16px] shadow-lg">
            <div className="text-[18px] md:text-[20px] font-semibold p-5">
              Medicines
            </div>
            <div className="border border-[#E5E5E5]"></div>

            <div className="flex flex-col p-5 gap-2">
              <div className="text-[14px] font-semibold flex gap-2 flex-wrap">
                Vitamin C Tablets * 2 <img src="/rx.svg" alt="" />
              </div>
              <div className="text-[#298E9E] text-[16px] font-medium">
                $12.50
              </div>
              <div className="border border-[#E5E5E5]"></div>

              <div className="text-[14px] font-semibold">
                Vitamin D Softgels * 1
              </div>
              <div className="text-[#298E9E] text-[16px] font-medium">
                $9.99
              </div>
              <div className="border border-[#E5E5E5]"></div>

              <div className="text-[14px] font-semibold">
                Omega-3 Fish Oil * 1
              </div>
              <div className="text-[#298E9E] text-[16px] font-medium">
                $15.00
              </div>
              <div className="border border-[#E5E5E5]"></div>

              <div className="text-[14px] font-semibold">
                Multivitamin Capsules * 3
              </div>
              <div className="text-[#298E9E] text-[16px] font-medium">
                $18.00
              </div>
            </div>
          </div>

          {/* Earnings Section */}
          <div className="w-full md:w-1/2 bg-[#FFFFFF] p-5 flex flex-col gap-5 rounded-[16px] shadow-lg">
            <div className="bg-[#6AD39D1A] rounded-[12px] flex justify-between p-5">
              <div className="text-[#5F5F5F] text-[14px]">Your Earning</div>
              <div className="text-[16px] font-semibold">$200</div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex gap-3 mb-5">
                <div className="flex flex-col items-center">
                  <div>
                    <img src="/orderAccepted.svg" alt="" />
                  </div>
                  <div className="w-[2px] h-[30px] bg-[#6AD39D]"></div>
                  <div>
                    <img src="/OrderPacked.svg" alt="" />
                  </div>
                  <div className="w-[2px] h-[30px] bg-[#E5E5E5]"></div>
                  <div>
                    <img src="/orderDelivered.svg" alt="" />
                  </div>
                </div>

                <div className="flex flex-col gap-8">
                  <div className="text-[14px]">You accepted the order</div>
                  <div className="text-[14px]">Order Packed</div>
                  <div className="text-[14px]">Order Delivered</div>
                </div>
              </div>

              <button className="w-full py-3 bg-[#298E9E] text-[#FFFFFF] rounded-[100px] text-[14px] font-medium">
                Order Packed
              </button>
            </div>
          </div>
        </div>

        {/* Delivery Agent */}
        <div className="bg-[#FFFFFF] rounded-[16px] shadow-lg">
          <div className="text-[18px] md:text-[20px] font-semibold px-5 py-5">
            Delivery Agent
          </div>
          <div className="border border-[#E5E5E5]"></div>
          <div className="flex flex-col md:flex-row justify-between px-5 py-5 items-start md:items-center gap-3">
            <div className="flex gap-2">
              <div>
                <img
                  src="/orderDetail.svg"
                  alt=""
                  className="w-[50px] h-[50px] object-contain"
                />
              </div>
              <div className="flex flex-col justify-center gap-1">
                <div className="text-[16px] font-medium">
                  Robert F., +91-9899990870
                </div>
                <div className="text-[#5F5F5F] text-[14px]">
                  10 orders delivered
                </div>
              </div>
            </div>
            <div className="flex flex-col md:items-end">
              <div className="text-[#5F5F5F] text-[14px] mb-1">Share OTP</div>
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="bg-[#6AD39D] text-[#FFFFFF] text-[14px] rounded-[4px] px-3 py-2 font-semibold"
                  >
                    {n}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InProgressDetails;
