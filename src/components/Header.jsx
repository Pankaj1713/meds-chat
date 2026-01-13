import { FiMenu } from "react-icons/fi";
import React, { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import debounce from "lodash.debounce";
import { setSearchQuery } from "../store/searchSlice";
import { useDispatch } from "react-redux";
export default function Header({ onMenuClick }) {
  const navigate = useNavigate();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const dispatch = useDispatch();
  const userType = useSelector((state) => state?.auth?.userType);
  // Close menu when clicking outside

  const debouncedSearch = useCallback(
    debounce((value) => {
      dispatch(setSearchQuery(value));
    }, 400), // delay = 400ms
    []
  );

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const title = useSelector((state) => state?.auth?.user);

  return (
    <>
      {/* ===== HEADER BAR ===== */}
      <header
        className={`w-full flex items-center justify-between px-5 py-4 ${
          userType === "pharmacy" ? "bg-[#FAF9F9]" : "bg-green-100"
        } shadow-md z-10 relative `}
      >
        {/* Left: Menu + Search */}
        <div className="flex items-center gap-6">
          <button
            onClick={onMenuClick}
            className="text-[#FFFFFF] bg-[#298E9E] p-2 rounded-[6px] text-2xl"
          >
            <FiMenu />
          </button>

          {/* 👇 Search bar hidden on small screens */}
          {/* <div className="relative w-full hidden md:block">
            <input
              type="text"
              placeholder="Search here..."
              className="w-full py-2 pr-10 pl-4 text-[14px] text-[#5F5F5F] font-normal border border-[#E5E5E5] rounded-[50px] bg-[#FAF9F9] focus:outline-none"
              onChange={(e) => debouncedSearch(e.target.value)}
            />
            <i className="fa-solid fa-magnifying-glass absolute right-4 top-1/2 -translate-y-1/2 text-[#5F5F5F]"></i>
          </div> */}
        </div>

        {/* Right: Icons + Profile */}
        <div className="flex items-center gap-3 relative">
          <button onClick={() => navigate("/notifications")}>
            <img
              src="/notification.svg"
              alt=""
              className="bg-[#298E9E1F] p-3 rounded-[6px]"
            />
          </button>
          <button onClick={() => navigate("/chat")}>
            <img
              src="/message.svg"
              alt="Message"
              className="bg-[#298E9E1F] p-3 rounded-[6px]"
            />
          </button>

          {/* Profile Button */}
          <div
            className="pl-5 flex items-center gap-2 bg-[#298E9E] text-[#FFFFFF] rounded-tl-[8px] rounded-bl-[8px] rounded-tr-[50px] rounded-br-[50px] cursor-pointer relative"
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            ref={menuRef}
          >
            <span className="text-[16px] font-regular">
              {title ? title : "Pharmacy"}
            </span>
            <img src="/profile.svg" alt="Profile" />

            {/* Dropdown Menu */}
            {isProfileMenuOpen && (
              <div
                ref={menuRef}
                className="absolute right-0 md:right-[20px] top-[58px] bg-white rounded-[8px] shadow-lg z-50"
                style={{
                  width: "250px",
                  minWidth: "250px",
                  padding: "16px",
                }}
              >
                <ul className="flex flex-col text-[16px] font-regular text-[#1E1E1E]">
                  {[
                    { label: "Edit Profile", link: "/edit-profile" },
                    { label: "Change Password", link: "/change-password" },
                    { label: "Bank Account Details", link: "/bank-details" },
                    { label: "Contact Us", link: "/contact" },
                    { label: "About Us", link: "/about" },
                    { label: "Term & Condition", link: "/terms" },
                    { label: "Privacy Policy", link: "/privacy" },
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="py-4 px-4 hover:bg-[#F3EBDE] cursor-pointer border-[#E5E5E5] border-b last:border-b-0"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        navigate(item.link);
                      }}
                    >
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
