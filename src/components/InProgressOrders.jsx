import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const InProgressOrders = () => {
  const [activeTab, setActiveTab] = useState("Pending");
  const navigate = useNavigate();
  const location = useLocation();

  const orders = [
    {
      id: 1,
      patientName: "John Doe",
      orderId: "#323333",
      date: "12/Aug/2025",
      medicines: "10",
      prescription: "Yes",
      price: "Rs. 300",
      action: "/eye.svg",
      status: "Packed",
    },
    {
      id: 2,
      patientName: "John Doe",
      orderId: "#323334",
      date: "13/Aug/2025",
      medicines: "5",
      prescription: "No",
      price: "Rs. 150",
      action: "/eye.svg",
      status: "Accepted",
    },
    {
      id: 3,
      patientName: "John Doe",
      orderId: "#323335",
      date: "14/Aug/2025",
      medicines: "8",
      prescription: "Yes",
      price: "Rs. 250",
      action: "/eye.svg",
      status: "Packed",
    },
    {
      id: 4,
      patientName: "John Doe",
      orderId: "#323336",
      date: "15/Aug/2025",
      medicines: "12",
      prescription: "No",
      price: "Rs. 400",
      action: "/eye.svg",
      status: "Accepted",
    },
    {
      id: 5,
      patientName: "John Doe",
      orderId: "#323337",
      date: "16/Aug/2025",
      medicines: "7",
      prescription: "Yes",
      price: "Rs. 200",
      action: "/eye.svg",
      status: "Packed",
    },
  ];

  const filteredOrders = orders;

  return (
    <div className="bg-[#FAF9F9] px-6 py-8 flex flex-col gap-5 h-screen">
      <div className="text-[32px] text-[#298E9E] font-semibold">Orders</div>

      <div>
        <div className="flex flex-col w-full bg-[#FFFFFF] rounded-[16px] shadow-lg">
          <div className="px-7 pt-5">
            <div className="border border-[#298E9E] rounded-[100px] shadow-lg w-full flex">
              <button
                onClick={() => navigate("/orders")}
                className={`text-[14px] font-medium w-1/3 py-3 ${
                  location.pathname === "/orders"
                    ? "bg-[#298E9E] text-[#FFFFFF] rounded-full"
                    : "text-[#298E9E]"
                }`}
              >
                Pending
              </button>

              <button
                onClick={() => navigate("/inprogress-orders")}
                className={`text-[14px] font-medium w-1/3 py-3 ${
                  location.pathname === "/inprogress-orders"
                    ? "bg-[#298E9E] text-[#FFFFFF] rounded-full"
                    : "text-[#298E9E]"
                }`}
              >
                In Progress
              </button>

              <button
                onClick={() => navigate("/delivered-orders")}
                className={`text-[14px] font-medium w-1/3 py-3 ${
                  location.pathname === "/delivered-orders"
                    ? "bg-[#298E9E] text-[#FFFFFF] rounded-full"
                    : "text-[#298E9E]"
                }`}
              >
                Delivered
              </button>
            </div>
          </div>

          {/* ✅ Table Scroll Wrapper */}
          <div className="px-4 py-4 overflow-x-auto">
            <table className="w-full min-w-[800px] table-auto">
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
                    Prescription
                  </th>
                  <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                    Your Earning
                  </th>
                  <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                    Status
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
                    <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                      {order.prescription}
                    </td>
                    <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                      {order.price}
                    </td>

                    {/* ✅ New Status Column */}
                    <td className="px-4 py-3">
                      <span
                        className={`px-4 py-2 rounded-full text-[14px] font-medium ${
                          order.status === "Packed"
                            ? "bg-[#6AD39D] text-[#FFFFFF]"
                            : order.status === "Accepted"
                            ? "bg-[#FED600] text-[#FFFFFF]"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-[16px] cursor-pointer">
                      <img
                        src={order.action}
                        alt="Action"
                        onClick={() =>
                          navigate(`/inprogress-details/${order.id}`)
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* ✅ End Scroll Wrapper */}
        </div>
      </div>
    </div>
  );
};

export default InProgressOrders;
