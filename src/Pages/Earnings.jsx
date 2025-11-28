import React from 'react'
import { useNavigate } from "react-router-dom";

const Earnings = () => {
  const navigate = useNavigate();

  const orders = [
    {
      id: 1,
      patientName: "John Doe",
      orderId: "#323333",
      date: "12/Aug/2025",
      medicines: "10",
      prescription: "Yes",
      price: "₹1,200",
      action: "/eye.svg",
    },
    {
      id: 2,
      patientName: "Jane Smith",
      orderId: "#323334",
      date: "13/Aug/2025",
      medicines: "8",
      prescription: "No",
      price: "₹950",
      action: "/eye.svg",
    },
    {
      id: 3,
      patientName: "Jane Smith",
      orderId: "#323334",
      date: "13/Aug/2025",
      medicines: "8",
      prescription: "Yes",
      price: "₹1,050",
      action: "/eye.svg",
    },
    {
      id: 4,
      patientName: "Jane Smith",
      orderId: "#323334",
      date: "13/Aug/2025",
      medicines: "8",
      prescription: "Yes",
      price: "₹900",
      action: "/eye.svg",
    },
    {
      id: 5,
      patientName: "Jane Smith",
      orderId: "#323334",
      date: "13/Aug/2025",
      medicines: "8",
      prescription: "No",
      price: "₹1,100",
      action: "/eye.svg",
    },
  ];

  const filteredOrders = orders;

  return (
    <>
      <div className="flex flex-col gap-5 p-5 bg-[#FAF9F9]">
        <div>
          <div className="text-[#298E9E] font-semibold text-[28px] sm:text-[32px]">
            Earnings
          </div>
        </div>

        {/* Stats Cards */}
        <div className="flex flex-col sm:flex-row gap-5">
          <div className="w-full sm:w-1/2 bg-[#FFFFFF] justify-center flex gap-3 p-6 sm:p-8 flex-col items-center rounded-[16px] shadow-lg">
            <div className="relative inline-block">
              <img src="/good.svg" alt="Good" />
              <img
                src="/goodOnGood.svg"
                alt="Overlay"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              />
            </div>
            <div className="text-[22px] sm:text-[24px] font-semibold">100</div>
            <div className="text-[#5F5F5F] text-[14px] sm:text-[16px] font-regular">
              Completed Orders
            </div>
          </div>

          <div className="w-full sm:w-1/2 bg-[#FFFFFF] justify-center flex gap-3 p-6 sm:p-8 flex-col items-center rounded-[16px] shadow-lg">
            <img src="/yellowCircle.svg" alt="Good" />
            <div className="text-[22px] sm:text-[24px] font-semibold">Rs. 12,57,000</div>
            <div className="text-[#5F5F5F] text-[14px] sm:text-[16px] font-regular">Total Revenue</div>
          </div>
        </div>

        {/* Table Section with scroll */}
        <div className="px-4 py-4 bg-[#FFFFFF] rounded-[16px] shadow-lg overflow-x-auto">
          <table className="w-full sm:min-w-[750px] table-auto">

            <thead>
              <tr>
                <th className="text-[14px] sm:text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">#</th>
                <th className="text-[14px] sm:text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">Patient Name</th>
                <th className="text-[14px] sm:text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">Order Id</th>
                <th className="text-[14px] sm:text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">Date</th>
                <th className="text-[14px] sm:text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">Medicines</th>
                <th className="text-[14px] sm:text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">Prescription</th>
                <th className="text-[14px] sm:text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">Price</th>
                <th className="text-[14px] sm:text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order, index) => (
                <tr
                  key={order.id}
                  className={`hover:bg-[#F8F8F8] ${
                    index !== filteredOrders.length - 1 ? "border-b border-[#E5E5E5]" : ""
                  }`}
                >
                  <td className="px-4 py-3 text-[14px] sm:text-[16px] text-[#5F5F5F]">{order.id}</td>
                  <td className="px-4 py-3 text-[14px] sm:text-[16px] text-[#5F5F5F]">{order.patientName}</td>
                  <td className="px-4 py-3 text-[14px] sm:text-[16px] text-[#5F5F5F]">{order.orderId}</td>
                  <td className="px-4 py-3 text-[14px] sm:text-[16px] text-[#5F5F5F]">{order.date}</td>
                  <td className="px-4 py-3 text-[14px] sm:text-[16px] text-[#5F5F5F]">{order.medicines}</td>
                  <td className="px-4 py-3 text-[14px] sm:text-[16px] text-[#5F5F5F]">{order.prescription}</td>
                  <td className="px-4 py-3 text-[14px] sm:text-[16px] text-[#5F5F5F]">{order.price}</td>
                  <td className="px-4 py-3 text-[14px] sm:text-[16px] cursor-pointer">
                    <img src={order.action} alt="Action" className="w-5 h-5 sm:w-6 sm:h-6" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default Earnings
