import React, { useState } from "react";

const ReturnDetails = () => {
  const [isAccepted, setIsAccepted] = useState(false); // ✅ Track accept state

  return (
    <div className="flex flex-col gap-5 p-5 bg-[#FAF9F9] w-full overflow-x-hidden">
      <div className="text-[#298E9E] text-[24px] md:text-[32px] font-semibold">
        Order Details
      </div>

      <div className="flex flex-col gap-5">
        {/* Return by */}
        <div className="bg-[#FFFFFF] rounded-[16px] shadow-lg">
          <div className="text-[18px] md:text-[20px] font-semibold px-5 py-5">
            Return by
          </div>
          <div className="border border-[#E5E5E5]"></div>
          <div className="flex flex-col sm:flex-row justify-between px-5 py-5 items-start sm:items-center gap-3">
            <div className="flex gap-3 items-start sm:items-center">
              <div>
                <img src="/orderDetail.svg" alt="" className="w-10 h-10" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="text-[18px] md:text-[20px] font-medium">
                  Alex, 7894398274
                </div>
                <div className="text-[#5F5F5F] text-[14px] md:text-[16px]">
                  Home: 123 main st, Springfield
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Return Reason */}
        <div className="flex flex-col bg-[#FFFFFF] rounded-[16px] shadow-lg">
          <div className="text-[18px] md:text-[20px] font-semibold p-5">
            Return Reason
          </div>
          <div className="border border-[#E5E5E5]"></div>
          <div className="flex flex-col p-5 gap-2">
            <div>
              <img src="/expiredMedicine.svg" alt="" className="w-16 h-16" />
            </div>
            <div className="text-[14px] md:text-[16px] font-medium">
              Expired Medicine
            </div>
            <div className="text-[12px] md:text-[14px] text-[#5F5F5F] leading-relaxed">
              Praesent neque metus, facilisis id sodales elementum, tincidunt id leo.
              Etiam rutrum nibh velit, et lobortis nulla mollis ac. Vestibulum elementum
              tincidunt felis vel faucibus.
            </div>
          </div>
        </div>

        {/* Medicines + Action */}
        <div className="flex flex-col md:flex-row w-full gap-5">
          {/* Medicines Section */}
          <div className="w-full md:w-1/2 bg-[#FFFFFF] rounded-[16px] shadow-lg">
            <div className="text-[18px] md:text-[20px] font-semibold p-5">
              Medicines
            </div>
            <div className="border border-[#E5E5E5]"></div>
            <div className="flex flex-col p-5 gap-2">
              <div className="text-[14px] md:text-[16px] font-semibold flex gap-2 items-center flex-wrap">
                Vitamin C Tablets * 2 <img src="/rx.svg" alt="" className="w-4" />
              </div>
              <div className="text-[#298E9E] text-[14px] md:text-[16px] font-medium">
                ₹12.50
              </div>
            </div>
          </div>

          {/* Accept/Decline Section */}
          <div className="w-full md:w-1/2 bg-[#FFFFFF] p-5 flex flex-col gap-5 rounded-[16px] shadow-lg justify-center">
            {!isAccepted ? (
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => setIsAccepted(true)}
                  className="w-full py-3 bg-[#6AD39D] text-[#FFFFFF] rounded-[100px]"
                >
                  Accept
                </button>
                <button className="w-full py-3 bg-[#DF4C4C] text-[#FFFFFF] rounded-[100px]">
                  Decline
                </button>
              </div>
            ) : (
              <div className="text-[14px] md:text-[16px] font-semibold text-center">
                You accepted this order
              </div>
            )}
          </div>
        </div>

        {/* ✅ Delivery Agent Section - Full Width */}
        {isAccepted && (
          <div className="bg-[#FFFFFF] rounded-[16px] shadow-lg">
            <div className="text-[18px] md:text-[20px] font-semibold px-5 py-5">
              Delivery Agent
            </div>
            <div className="border border-[#E5E5E5]"></div>
            <div className="flex flex-col sm:flex-row justify-between px-5 py-5 items-start sm:items-center gap-3">
              <div className="flex gap-3 items-start sm:items-center">
                <div>
                  <img src="/orderDetail.svg" alt="" className="w-10 h-10" />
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

              <div className="flex flex-col gap-1">
                <div className="text-[#5F5F5F] text-[14px] text-center sm:text-left">
                  Share OTP
                </div>
                <div className="flex justify-center sm:justify-start gap-1">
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
        )}
      </div>
    </div>
  );
};

export default ReturnDetails;
