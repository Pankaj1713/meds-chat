// src/Pages/Orders.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  getDarkstoreOrders,
  getOrders,
} from "../../services/Admin/adminServices";
import Pagination from "../components/Pagiantion";
import { ThreeDots } from "react-loader-spinner";
import { useSelector } from "react-redux";
const Orders = () => {
  const [activeTab, setActiveTab] = useState("Pending");
  const navigate = useNavigate();
  const location = useLocation(); // ✅ moved INSIDE component
  const [orders, setOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const userType = useSelector((state) => state?.auth?.userType);
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res =
        userType === "pharmacy"
          ? await getOrders(currentPage, debouncedSearch)
          : await getDarkstoreOrders(currentPage, debouncedSearch);
      setOrders(res?.data?.orders);
      setTotalItems(res?.data?.count || 0);
    } catch (error) {
      console.error("❌ Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchOrders();
  }, [currentPage, debouncedSearch]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(0);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <div className="bg-[#FAF9F9] px-6 py-8 flex flex-col gap-5 h-screen">
      <div className="flex items-center justify-between">
        <div className="text-[32px] text-[#298E9E] font-semibold">Orders</div>
        <div className="flex gap-2 flex-wrap">
          <input
            type="text"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(0);
            }}
            className="px-4 py-2 border rounded-[100px] text-sm outline-none"
          />
        </div>
      </div>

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

          <div className="px-4 py-4 overflow-x-auto">
            <table className="min-w-full border-collapse border border-[#E5E5E5]">
              <thead className="bg-[#F8F8F8]">
                <tr>
                  <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                    S.NO
                  </th>
                  <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                    Patient Name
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
                    Action
                  </th>
                </tr>
              </thead>

              {loading ? (
                <tbody>
                  <tr>
                    <td colSpan="6">
                      <div className="flex justify-center items-center py-10 w-full">
                        <ThreeDots
                          height="60"
                          width="60"
                          radius="9"
                          visible={true}
                          ariaLabel="loading"
                          color="#298E9E"
                        />
                      </div>
                    </td>
                  </tr>
                </tbody>
              ) : (
                <tbody>
                  {orders?.length > 0 ? (
                    orders?.map((order, index) => (
                      <tr
                        key={index}
                        className={`hover:bg-[#F8F8F8] ${
                          index !== orders.length - 1
                            ? "border-b border-[#E5E5E5]"
                            : ""
                        }`}
                      >
                        <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                          {index + 1}
                        </td>
                        <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                          {order?.user?.name ? order?.user?.name : "_"}
                        </td>
                        <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                          {new Date(order?.createdAt).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                          {order?.items?.length}
                        </td>
                        <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                          {order?.prescriptionRequired ? "Yes" : "No"}
                        </td>
                        <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                          {order?.price?.totalAmount}
                        </td>
                        <td className="px-4 py-3 text-[16px] cursor-pointer">
                          <img
                            src="/eye.svg"
                            alt="Action"
                            onClick={() => navigate(`/order/${order._id}`)}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={7}
                        className="py-10 text-center text-[16px] text-[#298E9E]"
                      >
                        No Data Found
                      </td>
                    </tr>
                  )}
                </tbody>
              )}
            </table>
          </div>
        </div>
      </div>

      <div className="border-t px-4 py-3 bg-white">
        <div className="flex justify-between items-center">
          {/* Page Info */}
          <div className="text-[#298E9E] text-sm font-medium">
            Page {currentPage * itemsPerPage + 1} to{" "}
            {totalItems > (currentPage + 1) * itemsPerPage
              ? (currentPage + 1) * itemsPerPage
              : totalItems}{" "}
            of {totalItems} entries
          </div>

          {/* Pagination Component */}
          <div className="flex items-center gap-3">
            <Pagination
              pageCount={totalPages}
              pageValue={currentPage}
              setPage={setCurrentPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;
