import React, { useEffect, useState } from "react";
import {
  getDardStoreDashboard,
  getDashboard,
} from "../../services/Admin/adminServices";
import { useSelector } from "react-redux";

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
  },
  {
    id: 2,
    patientName: "John Doe",
    orderId: "#323333",
    date: "12/Aug/2025",
    medicines: "10",
    prescription: "Yes",
    price: "Rs. 300",
    action: "/eye.svg",
  },
  {
    id: 3,
    patientName: "John Doe",
    orderId: "#323333",
    date: "12/Aug/2025",
    medicines: "10",
    prescription: "Yes",
    price: "Rs. 300",
    action: "/eye.svg",
  },
  {
    id: 4,
    patientName: "John Doe",
    orderId: "#323333",
    date: "12/Aug/2025",
    medicines: "10",
    prescription: "Yes",
    price: "Rs. 300",
    action: "/eye.svg",
  },
  {
    id: 5,
    patientName: "John Doe",
    orderId: "#323333",
    date: "12/Aug/2025",
    medicines: "10",
    prescription: "Yes",
    price: "Rs. 300",
    action: "/eye.svg",
  },
];
const Dashboard = () => {
  const [da, setDa] = useState({
    order: "",
    medicines: "",
  });

  const userType = useSelector((state) => state?.auth?.userType);

  const datas = async () => {
    try {
      // const res = await getDashboard();
      const res =
        userType === "pharmacy"
          ? await getDashboard()
          : await getDardStoreDashboard();
      setDa({
        order: res?.data?.orders,
        medicines: res?.data?.medicines,
      });
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    datas();
  }, []);

  return (
    <>
      <div className="bg-[#FAF9F9] px-5 py-5 flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <div className="text-[#298E9E] font-semibold text-[32px]">
            Dashboard
          </div>
          <div className="text-[#5F5F5F] font-regular text-[16px]">
            Welcome to Meds 15
          </div>
        </div>
        <div className="w-full flex flex-col gap-5">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="bg-[#FFFFFF] flex gap-2 flex-col items-center w-full md:w-[25%] py-8 rounded-[16px] shadow-lg">
              <div className="relative inline-block   ">
                {/* Background image */}
                <img src="/good.svg" alt="Good" />

                {/* Overlay image, centered */}
                <img
                  src="/goodOnGood.svg"
                  alt="Overlay"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
              </div>

              <div className="text-[#1E1E1E] text-[24px] font-semibold text-center mt-2">
                Good
              </div>
              <div className="text-[#5F5F5F] text-[16px] font-regular text-center">
                Inventory Status
              </div>
            </div>
            <div className="bg-[#FFFFFF] flex flex-col gap-2 items-center w-full md:w-[25%] py-8 rounded-[16px] shadow-lg">
              <div className="relative inline-block   ">
                {/* Background image */}
                <img src="/yellowCircle.svg" alt="Good" />

                {/* Overlay image, centered */}
              </div>

              <div className="text-[#1E1E1E] text-[24px] font-semibold text-center mt-2">
                Rs. 12,57,000
              </div>
              <div className="text-[#5F5F5F] text-[16px] font-regular text-center">
                Total Revenue
              </div>
            </div>
            <div className="bg-[#FFFFFF] flex flex-col gap-2 items-center w-full md:w-[25%] py-8 rounded-[16px] shadow-lg">
              <div className="relative inline-block   ">
                {/* Background image */}
                <img src="/medicineAvail.svg" alt="Good" />

                {/* Overlay image, centered */}
              </div>

              <div className="text-[#1E1E1E] text-[24px] font-semibold text-center mt-2">
                {da?.medicines}
              </div>
              <div className="text-[#5F5F5F] text-[16px] font-regular text-center">
                Medicines Available
              </div>
            </div>
            <div className="bg-[#FFFFFF] flex flex-col gap-2 items-center w-full md:w-[25%] py-8 rounded-[16px] shadow-lg">
              <div className="relative inline-block   ">
                {/* Background image */}
                <img src="/medicalStorage.svg" alt="Good" />

                {/* Overlay image, centered */}
              </div>

              <div className="text-[#1E1E1E] text-[24px] font-semibold text-center mt-2">
                01
              </div>
              <div className="text-[#5F5F5F] text-[16px] font-regular text-center">
                Medicines Shortage
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row w-full gap-5 ">
            <div className="flex flex-col bg-[#FFFFFF] w-full md:w-[50%] items-left gap-5 md:gap-7 p-3 md:px-9 md:py-5 shadow-lg rounded-[16px]">
              <div className="text-[#1E1E1E] text-[20px] font-semibold">
                Orders Summary
              </div>
              <div className="border border-[#298E9E] rounded-[100px] shadow-lg md:w-[50%]">
                <button className="text-[#298E9E] text-[14px] font-medium w-1/3 py-3 hover:bg-[#298E9E] hover:text-[#FFFFFF] hover:rounded-full">
                  Monthly
                </button>
                <button className="text-[#298E9E] text-[14px] font-medium w-1/3 py-3 hover:bg-[#298E9E] hover:text-[#FFFFFF] hover:rounded-full">
                  Weekly
                </button>
                <button className="text-[#298E9E] text-[14px] font-medium w-1/3 py-3 hover:bg-[#298E9E] hover:text-[#FFFFFF] hover:rounded-full">
                  Today
                </button>
              </div>
              <div className="flex w-full justify-between bg-[#6AD39D1A] p-2 rounded-[12px]">
                <div className="flex gap-3 items-center  w-full ">
                  <div className="text-[20px] font-bold text-[#FFFFFF] bg-[#6AD39D] rounded-[12px] px-3 py-2">
                    {da?.order}
                  </div>
                  <div className="text-[#1E1E1E] text-[16px] font-semibold">
                    New Orders
                  </div>
                  <div>
                    <img src="/circle.svg" alt="" />
                  </div>
                </div>
                <div className="flex items-center">
                  <a
                    className="text-[#6AD39D] text-[14px] font-medium whitespace-nowrap"
                    href=""
                  >
                    Manage Orders &gt;
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex flex-col border border-[#E5E5E5] w-[50%] py-20 px-5 rounded-[12px]">
                  <div className="text-[24px] text-[#1E1E1E] font-semibold">
                    25
                  </div>
                  <div className="text-[#5F5F5F] text-[16px] font-regular">
                    On Delivery
                  </div>
                </div>
                <div className="flex flex-col border border-[#E5E5E5] w-[50%] py-20 px-5 rounded-[12px]">
                  <div className="text-[24px] text-[#1E1E1E] font-semibold">
                    60
                  </div>
                  <div className="text-[#5F5F5F] text-[16px] font-regular">
                    Delivered
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-left flex-col gap-3 w-full md:w-[50%] bg-[#FFFFFF]  md:px-9 md:py-5 p-3 shadow-lg rounded-[16px] ">
              <div className="flex justify-between  ">
                <div className="text-[#1E1E1E] text-[20px] font-semibold">
                  Revenue
                </div>
                <div className="border border-[#298E9E] rounded-[100px] shadow-lg w-[60%] md:w-[50%]">
                  <button className="text-[#298E9E] text-[14px] font-medium w-1/3 py-3 hover:bg-[#298E9E] hover:text-[#FFFFFF] hover:rounded-full">
                    Monthly
                  </button>
                  <button className="text-[#298E9E] text-[14px] font-medium w-1/3 py-3 hover:bg-[#298E9E] hover:text-[#FFFFFF] hover:rounded-full">
                    Weekly
                  </button>
                  <button className="text-[#298E9E] text-[14px] font-medium w-1/3 py-3 hover:bg-[#298E9E] hover:text-[#FFFFFF] hover:rounded-full">
                    Today
                  </button>
                </div>
              </div>
              <div>
                <img src="/graph.svg" alt="" className="w-full h-full" />
              </div>
              <div>
                <button className="text-[14px] font-medium rounded-[100px] bg-[#298E9E] text-[#FFFFFF] w-full py-3">
                  Export Report
                </button>
              </div>
            </div>
          </div>
          <div className="flex flex-col w-full bg-[#FFFFFF] rounded-[16px] shadow-lg">
            <div className="px-7 py-5 text-[20px] font-semibold">
              New Orders
            </div>
            <div className="border border-[#E5E5E5]"></div>
            <div className="px-4 py-4">
              {/* ✅ Responsive Table Wrapper */}
              <div className="table-wrapper">
                <table className="responsive-table">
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
                        Price
                      </th>
                      <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order, index) => (
                      <tr
                        key={order.id}
                        className={`hover:bg-[#F8F8F8] ${
                          index === orders.length - 1
                            ? ""
                            : "border-b border-[#E5E5E5]"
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
                        <td className="px-4 py-3 text-[16px] cursor-pointer">
                          <img src={order.action} alt="Action" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
