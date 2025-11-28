import React from "react";
import AddMedicineModal from "../components/AddMedicineModal";

const InDeliveredDetails = () => {
  return (
    <div className="flex flex-col gap-5 p-5 bg-[#FAF9F9] w-full overflow-x-hidden">
      <div className="text-[#298E9E] text-[24px] md:text-[32px] font-semibold">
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
            <div className="flex gap-3 w-full md:w-auto">
              <div>
                <img src="/orderDetail.svg" alt="" className="w-10 h-10" />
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

            <button className="bg-[#6AD39D] text-[14px] text-[#FFFFFF] rounded-[100px] px-4 font-medium py-2 w-fit">
              Once
            </button>
          </div>
        </div>

        {/* Ordered On */}
        <div className="flex flex-col sm:flex-row justify-between bg-[#FFFFFF] p-5 rounded-[16px] shadow-lg items-start sm:items-center gap-3">
          <div className="text-[#5F5F5F] text-[18px] md:text-[20px] font-medium">
            Ordered on
          </div>
          <div className="text-[#1E1E1E] text-[18px] md:text-[20px] font-semibold">
            12/aug/2025
          </div>
        </div>

        {/* Medicines + Earnings */}
        <div className="flex flex-col lg:flex-row w-full gap-5">
          {/* Medicines Section */}
          <div className="w-full lg:w-1/2 bg-[#FFFFFF] rounded-[16px] shadow-lg">
            <div className="text-[18px] md:text-[20px] font-semibold p-5">
              Medicines
            </div>
            <div className="border border-[#E5E5E5]"></div>

            <div className="flex flex-col p-5 gap-2 text-[14px] md:text-[16px]">
              <div className="font-semibold flex gap-2 items-center flex-wrap">
                Vitamin C Tablets * 2 <img src="/rx.svg" alt="" className="w-4" />
              </div>
              <div className="text-[#298E9E] font-medium">$12.50</div>
              <div className="border border-[#E5E5E5]"></div>

              <div className="font-semibold">Vitamin D Softgels * 1</div>
              <div className="text-[#298E9E] font-medium">$9.99</div>
              <div className="border border-[#E5E5E5]"></div>

              <div className="font-semibold">Omega-3 Fish Oil * 1</div>
              <div className="text-[#298E9E] font-medium">$15.00</div>
              <div className="border border-[#E5E5E5]"></div>

              <div className="font-semibold">Multivitamin Capsules * 3</div>
              <div className="text-[#298E9E] font-medium">$18.00</div>
            </div>
          </div>

          {/* Earnings Section */}
          <div className="w-full lg:w-1/2 bg-[#FFFFFF] p-5 flex flex-col gap-5 rounded-[16px] shadow-lg">
            <div className="bg-[#6AD39D1A] rounded-[12px] flex justify-between p-5">
              <div className="text-[#5F5F5F] text-[14px] md:text-[16px]">
                Your Earning
              </div>
              <div className="text-[16px] font-semibold">$200</div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex gap-3 mb-10">
                <div className="flex flex-col items-center">
                  <div>
                    <img src="/orderAccepted.svg" alt="" className="w-6" />
                  </div>
                  <div className="w-[2px] h-[30px] bg-[#6AD39D]"></div>
                  <div>
                    <img src="/orderAccepted.svg" alt="" className="w-6" />
                  </div>
                  <div className="w-[2px] h-[30px] bg-[#6AD39D]"></div>
                  <div>
                    <img src="/orderAccepted.svg" alt="" className="w-6" />
                  </div>
                </div>

                <div className="flex flex-col gap-8">
                  <div className="text-[14px] md:text-[16px]">
                    You accepted the order
                  </div>
                  <div className="text-[14px] md:text-[16px]">Order Packed</div>
                  <div className="text-[14px] md:text-[16px]">
                    Order Delivered
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = "/invoice-sample.pdf";
                  link.download = "Invoice_#323333.pdf";
                  link.click();
                }}
                className="w-full py-3 bg-[#298E9E] text-[#FFFFFF] rounded-[100px] text-[14px] font-medium flex items-center justify-center gap-2"
              >
                <img src="/download.svg" alt="Download" className="w-5" />
                Download Invoice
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default InDeliveredDetails;
