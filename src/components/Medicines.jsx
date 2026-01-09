import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getDarkstoreMedicines,
  getMedicines,
} from "../../services/Admin/adminServices"; // ✅ import service
import Pagination from "./Pagiantion";
import { ThreeDots } from "react-loader-spinner";
import { useSelector } from "react-redux";

const Medicines = () => {
  const navigate = useNavigate();

  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const userType = useSelector((state) => state?.auth?.userType);

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        setLoading(true);
        const data =
          userType === "pharmacy"
            ? await getMedicines(currentPage, debouncedSearch)
            : await getDarkstoreMedicines(currentPage, debouncedSearch);
        setTotalItems(data?.data?.count || 0);
        const formattedMedicines = data.data.medicines.map((med, index) => ({
          id: index + 1,
          category: med.category, // keep as ID for now, or replace with name if available
          medicineName: med.name,
          quantity: med.quantity,
          price: `Rs. ${med.price}`,
          action: "/eye.svg",
          rawData: med, // store full data for details page
        }));

        setMedicines(formattedMedicines);
      } catch (error) {
        console.error("Error fetching medicines:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMedicines();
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

  const filteredOrders = medicines; // ✅ replace static orders with API data
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  return (
    <div className="bg-[#FAF9F9] px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-5 h-screen overflow-hidden">
      {/* Header */}
      <div className="flex justify-between flex-wrap gap-3">
        <div className="text-[24px] sm:text-[32px] text-[#298E9E] font-semibold">
          Medicines
        </div>

        <div className="flex gap-2 flex-wrap">
          <div className="flex gap-2 flex-wrap">
            <input
              type="text"
              placeholder="Search medicine..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(0);
              }}
              className="px-4 py-2 border rounded-[100px] text-sm outline-none"
            />
          </div>
          <button className="flex gap-2 text-[14px] text-[#298E9E] font-medium border border-[#298E9E] rounded-[100px] px-5 py-3">
            <div>+</div>
            <div>Bulk Upload</div>
          </button>
          <button
            className="flex gap-2 text-[14px] text-[#FFFFFF] bg-[#298E9E] font-medium border border-[#298E9E] rounded-[100px] px-5 py-3"
            onClick={() => navigate("/med-add-medicine")}
          >
            <div>+</div>
            <div>Add Medicines</div>
          </button>
        </div>
      </div>

      <div className="flex flex-col w-full bg-[#FFFFFF] rounded-[16px] shadow-lg overflow-x-auto">
        <div className="overflow-x-auto w-full">
          <table className="min-w-full border-collapse">
            <thead>
              <tr>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  S.NO
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Category
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Medicine Name
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Quantity
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Price per Unit
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6}>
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
              ) : filteredOrders.length > 0 ? (
                filteredOrders.map((order, index) => (
                  <tr
                    key={order.id}
                    className={`hover:bg-[#F8F8F8] ${
                      index !== filteredOrders.length - 1
                        ? "border-b border-[#E5E5E5]"
                        : ""
                    }`}
                  >
                    <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                      {index + 1 + currentPage * itemsPerPage}
                    </td>
                    <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                      {order.category.name || "N/A"}
                    </td>
                    <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                      {order.medicineName}
                    </td>
                    <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                      {order.quantity}
                    </td>
                    <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                      {order.price}
                    </td>
                    <td className="px-4 py-3 text-[16px] cursor-pointer">
                      <img
                        src={order.action}
                        alt="Action"
                        onClick={() =>
                          navigate(`/medicine-details/${order.rawData._id}`)
                        }
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-[16px] text-[#298E9E]"
                  >
                    No Data Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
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

export default Medicines;
