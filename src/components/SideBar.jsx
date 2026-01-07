import { use, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  logoutDarkstore,
  logoutPharmacy,
} from "../../services/Auth/AuthServices";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

const menuItems = [
  { name: "Dashboard", icon: "/dashboard.svg", key: "dashboard", path: "/" },
  { name: "Orders", icon: "/orders.svg", key: "orders", path: "/Orders" },
  {
    name: "Return & Replacement",
    icon: "/replacement.svg",
    key: "replacement",
    path: "/replacement",
  },
  {
    name: "Medicines",
    icon: "/medicine.svg",
    key: "medicines",
    path: "/medicines",
  },
  {
    name: "Earnings",
    icon: "/earnings.svg",
    key: "earnings",
    path: "/earnings",
  },
  { name: "Coupons", icon: "/coupons.svg", key: "coupons", path: "/coupons" },
];

export default function SideBar({ collapsed, mobileOpen, onClose }) {
  // const [active, setActive] = useState("dashboard");
  const navigate = useNavigate();
  const location = useLocation();

  const userType = useSelector((state) => state?.auth?.userType);

  return (
    <>
      {/* 🔹 Overlay for mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* 🔹 Sidebar */}
      <div
        className={`fixed md:static top-0 left-0 h-screen ${
          userType === "pharmacy" ? "bg-[#FAF9F9]" : "bg-green-100"
        } shadow-md flex flex-col justify-between transition-all duration-300 z-30
        ${collapsed ? "w-[60px]" : "w-[250px]"}
        ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        {/* Logo Section */}
        <div>
          <div className="px-3 py-7 flex gap-2 items-center">
            {!collapsed ? (
              <>
                <img src="/logoLeft.svg" alt="" />
                <img src="/logoRight.svg" alt="" />
              </>
            ) : (
              <img src="/logoLeft.svg" alt="" className="" />
            )}
          </div>

          <nav className="mt-4">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <button
                  key={item.key}
                  onClick={() => {
                    navigate(item.path);
                    onClose && onClose();
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-5 text-[14px] font-semibold cursor-pointer
          ${
            isActive
              ? "bg-blue-100 text-[#298E9E]"
              : "text-[#5F5F5F] hover:bg-[#298E9E1A]"
          }`}
                >
                  <img src={item.icon} alt={item.name} />
                  {!collapsed && (
                    <span className="whitespace-normal break-words leading-tight text-left">
                      {item.name}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Logout */}
        <div>
          <div className="border border-[#E5E5E5]"></div>
          <div className="px-6 py-4 flex gap-1 items-center">
            <img src="/logOut.svg" alt="logout" className="w-5 h-5" />
            {!collapsed && (
              <button
                onClick={async () => {
                  try {
                    userType === "pharmacy"
                      ? await logoutPharmacy()
                      : await logoutDarkstore();
                    toast.success("Logged out successfully");
                    navigate("/login"); // redirect to login
                  } catch (err) {
                    console.error(err);
                    toast.error("Failed to logout. Please try again.");
                  }
                }}
                className="w-full flex cursor-pointer items-center gap-3 text-[14px] font-semibold"
              >
                Log Out
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
