import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAPI } from "../../services/Admin/adminServices";

const Notifications = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const getNotification = async () => {
      const res = await getAPI("/pharmacy/notifications");
      console.log({ res });
    };
    // getNotification();
  }, []);

  // ✅ Dynamic notifications array
  const notifications = [
    {
      id: 1,
      message:
        "Your order #12345 has been successfully placed. Thank you for shopping with us!",
      time: "12/03/2024, 12:00 PM",
    },
    {
      id: 2,
      message:
        "Your coupon WELCOME100 is expiring soon. Use it before 30/11/2025!",
      time: "14/03/2024, 10:30 AM",
    },
    {
      id: 3,
      message: "Your profile information was updated successfully.",
      time: "16/03/2024, 05:45 PM",
    },
    {
      id: 4,
      message: "A new product 'Ultra Cement' has been added to our store!",
      time: "18/03/2024, 09:15 AM",
    },
    {
      id: 5,
      message: "Payment for order #12349 has been received successfully.",
      time: "20/03/2024, 02:10 PM",
    },
    {
      id: 6,
      message:
        "Stock for 'Iron Rods' has been replenished. Order now before it sells out!",
      time: "22/03/2024, 11:20 AM",
    },
    {
      id: 7,
      message:
        "Your order #12350 has been shipped and is on the way to your address.",
      time: "23/03/2024, 04:00 PM",
    },
  ];

  return (
    <div className="flex flex-col gap-5 p-5 bg-[#FAF9F9] min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3">
        <i
          className="fa-solid fa-arrow-left text-[20px] cursor-pointer"
          onClick={() => navigate(-1)}
        ></i>
        <div className="font-bold text-[20px]">Notifications</div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col md:flex-row gap-5">
        {/* Left Section — Dynamic notifications list */}
        <div className="w-full md:w-1/2 flex flex-col gap-5">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="flex flex-col gap-3 bg-[#FFFFFF] rounded-[16px] p-5 shadow-lg"
            >
              <div className="text-[16px] md:text-[18px] font-regular">
                {notification.message}
              </div>
              <div className="text-[14px] md:text-[16px] text-[#5F5F5F] font-light">
                {notification.time}
              </div>
            </div>
          ))}
        </div>

        {/* Right Section — Static Image (hidden on mobile) */}
        <div className="hidden md:flex w-1/2 justify-center items-center">
          <img
            src="/notificationBig.svg"
            alt="Notification Illustration"
            className="w-full max-w-[500px]"
          />
        </div>
      </div>
    </div>
  );
};

export default Notifications;
