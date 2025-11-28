// src/Pages/Replacement.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Replacement = () => {
  const [activeTab, setActiveTab] = useState("Return"); // Default tab
  const navigate = useNavigate();

  const orders = [
    {
      id: 1,
      patientName: "John Doe",
      orderId: "#323333",
      date: "12/Aug/2025",
      medicines: "10",
     
      action: "/eye.svg",
    },
    {
      id: 2,
      patientName: "Jane Smith",
      orderId: "#323334",
      date: "13/Aug/2025",
      medicines: "8",
      
      action: "/eye.svg",
    },
    {
      id: 3,
      patientName: "Jane Smith",
      orderId: "#323334",
      date: "13/Aug/2025",
      medicines: "8",
     
      action: "/eye.svg",
    },
    {
      id: 4,
      patientName: "Jane Smith",
      orderId: "#323334",
      date: "13/Aug/2025",
      medicines: "8",
      
      action: "/eye.svg",
    },
    {
      id: 5,
      patientName: "Jane Smith",
      orderId: "#323334",
      date: "13/Aug/2025",
      medicines: "8",
      action: "/eye.svg",
    },
  ];

  const filteredOrders = orders; // Future filter logic if needed

 return (
  <div
    className="bg-[#FAF9F9] px-6 py-8 flex flex-col gap-5 h-screen overflow-x-hidden"
    style={{ maxWidth: "100vw" }}
  >
    {/* Header */}
    <div className="text-[32px] text-[#298E9E] font-semibold text-center lg:text-left">
      Return & Replacement
    </div>

    <div className="w-full">
      {/* Tabs */}
      <div className="flex flex-col w-full bg-[#FFFFFF] rounded-[16px] shadow-lg overflow-hidden">
        <div className="px-7 pt-5">
          <div className="border border-[#298E9E] rounded-[100px] shadow-lg w-full flex">
            <button
              onClick={() => setActiveTab("Return")}
              className={`text-[14px] font-medium w-1/2 py-3 transition-all duration-200 ${
                activeTab === "Return"
                  ? "bg-[#298E9E] text-[#FFFFFF] rounded-full"
                  : "text-[#298E9E]"
              }`}
            >
              Return
            </button>

            <button
              onClick={() => setActiveTab("Replacement")}
              className={`text-[14px] font-medium w-1/2 py-3 transition-all duration-200 ${
                activeTab === "Replacement"
                  ? "bg-[#298E9E] text-[#FFFFFF] rounded-full"
                  : "text-[#298E9E]"
              }`}
            >
              Replacement
            </button>
          </div>
        </div>

        {/* ✅ Table wrapper added here */}
        <div
          className="px-4 py-4 overflow-x-auto"
          style={{
            maxWidth: "100%",
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <table
            className="min-w-full table-auto"
            style={{ borderCollapse: "collapse" }}
          >
            <thead>
              <tr>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  #
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Patient Name
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Order Id
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Date
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Medicines
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order, index) => (
                <tr
                  key={order.id}
                  className={`hover:bg-[#F8F8F8] ${
                    index !== filteredOrders.length - 1
                      ? "border-b border-[#E5E5E5]"
                      : ""
                  }`}
                >
                  <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                    {order.id}
                  </td>
                  <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                    {order.patientName}
                  </td>
                  <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                    {order.orderId}
                  </td>
                  <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                    {order.date}
                  </td>
                  <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                    {order.medicines}
                  </td>
                  <td className="px-4 py-3 text-[16px] cursor-pointer">
                    <img
                      src={order.action}
                      alt="Action"
                      onClick={() =>
                        navigate(`/return-details/${order.id}`)
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);

};

export default Replacement;
