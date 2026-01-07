import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  changeCouponStatus,
  changeDarkstoreCouponStatus,
  deleteCoupon,
  deleteDarkstoreCoupon,
  getCoupon,
  getDarkstoreCoupon,
} from "../../services/Admin/adminServices";
import { EllipsisMenu } from "../components/EllipsisMenu";

import Pagination from "../components/Pagiantion";
import { ThreeDots } from "react-loader-spinner";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery } from "../store/searchSlice";
const Coupons = () => {
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState();
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [totalItems, setTotalItems] = useState(0);
  const [count, setCount] = useState({
    active: 0,
    inactive: 0,
  });

  const query = useSelector((state) => state.search.query);
  const userType = useSelector((state) => state?.auth?.userType);
  const dispatch = useDispatch();
  const getCoupons = async () => {
    try {
      setLoading(true);

      const res =
        userType === "pharmacy"
          ? await getCoupon(currentPage, query)
          : await getDarkstoreCoupon(currentPage, query);
      setCoupon(res?.data?.coupons);
      setTotalItems(res?.data?.count || 0);
      setCount({
        active: res?.data?.count,
        inactive: res?.data?.inactiveCount,
      });
    } catch (error) {
      console.error("Error fetching coupons:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCoupons();
  }, [currentPage, query]);

  useEffect(() => {
    dispatch(setSearchQuery(""));
  }, []);
  const formatDate = (date) => {
    if (!date) return "";
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const d = new Date(date);
    const day = d.getDate().toString().padStart(2, "0");
    const month = months[d.getMonth()];
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleEdit = (couponId) => {
    navigate(`/edit-coupon/${couponId}`);
  };
  const handleDelete = async (couponId) => {
    try {
      const res =
        userType === "pharmacy"
          ? await deleteCoupon(couponId)
          : await deleteDarkstoreCoupon(couponId);
      toast.success("Coupon deleted successfully");
      getCoupons();
    } catch (error) {
      console.error("Error deleting coupon:", error);
    }
  };

  const handleStatusVerify = async (id, status) => {
    try {
      const payload = {
        couponId: id,
        isActive: status,
      };

      const res =
        userType === "pharmacy"
          ? await changeCouponStatus(payload)
          : await changeDarkstoreCouponStatus(payload);
      // const res = await changeDarkstoreCouponStatus(payload);
      if (status === true) {
        toast.success("coupon activated");
      } else {
        toast.success("coupon inactivated");
      }
      getCoupons();
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.message);
    }
  };

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <>
      <div
        className="flex flex-col gap-5 p-5 bg-[#FAF9F9] overflow-x-hidden"
        style={{ maxWidth: "100vw" }}
      >
        {/* Header */}
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div className="text-[#298E9E] font-semibold text-[32px]">
            Coupons
          </div>
          <button
            className="flex gap-2 text-[14px] cursor-pointer text-[#FFFFFF] bg-[#298E9E] font-medium border border-[#298E9E] rounded-[100px] px-5 py-3"
            onClick={() => navigate("/add-coupon")}
          >
            <div>+</div>
            <div>Add Coupon</div>
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-col lg:flex-row gap-5 w-full">
          <div className="w-full lg:w-1/2 bg-[#FFFFFF] justify-center flex gap-3 p-8 flex-col items-center rounded-[16px] shadow-lg">
            <div className="relative inline-block">
              <img src="/good.svg" alt="Good" />
              <img
                src="/goodOnGood.svg"
                alt="Overlay"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              />
            </div>
            <div className="text-[24px] font-semibold">{count.active}</div>
            <div className="text-[#5F5F5F] text-[16px] font-regular">
              Active Coupons
            </div>
          </div>

          <div className="w-full lg:w-1/2 bg-[#FFFFFF] justify-center flex gap-3 p-8 flex-col items-center rounded-[16px] shadow-lg">
            <img src="/yellowCircle.svg" alt="Good" />
            <div className="text-[24px] font-semibold">
              {count?.inactive ? count.inactive : "0"}
            </div>
            <div className="text-[#5F5F5F] text-[16px] font-regular">
              Inactive Coupons
            </div>
          </div>
        </div>

        {/* ✅ Table wrapper with horizontal scroll fix */}
        <div
          className="px-4 py-4 bg-[#FFFFFF] rounded-[16px] shadow-lg overflow-x-auto"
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
                  S.NO
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Coupon Title
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Coupon Code
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Start Date - End Date
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Status
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Discount
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Min. Order Value
                </th>
                <th className="text-[16px] font-semibold px-4 py-3 text-left border-b border-[#E5E5E5]">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                /* Loader */
                <tr>
                  <td colSpan="7">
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
              ) : coupon?.length === 0 ? (
                /* No Data Found */
                <tr>
                  <td colSpan="7">
                    <div className="flex justify-center items-center py-10 w-full text-[#5F5F5F] text-[18px] font-medium">
                      No Data Found
                    </div>
                  </td>
                </tr>
              ) : (
                /* Render Data */
                coupon?.map((coupon, index) => (
                  <tr
                    key={coupon?._id}
                    className={`hover:bg-[#F8F8F8] ${
                      index !== coupon?.length - 1
                        ? "border-b border-[#E5E5E5]"
                        : ""
                    }`}
                  >
                    <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                      {index + 1 + currentPage * itemsPerPage}
                    </td>
                    <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                      {coupon?.title}
                    </td>
                    <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                      {coupon?.couponCode}
                    </td>
                    <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                      {formatDate(coupon?.validFrom)} -{" "}
                      {formatDate(coupon?.validTo)}
                    </td>
                    <td className="px-4 py-3 text-[16px]">
                      <span
                        className={`px-3 py-2 rounded-full text-[14px] font-medium ${
                          coupon.isActive
                            ? "bg-[#6AD39D] text-[#FFFFFF]"
                            : "bg-[#DF4C4C] text-[#FFFFFF]"
                        }`}
                      >
                        {coupon.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                      {coupon?.discountPercent}
                    </td>
                    <td className="px-4 py-3 text-[16px] text-[#5F5F5F]">
                      {coupon?.minOrderValue}
                    </td>
                    <td className="px-4 py-3 text-[16px] cursor-pointer">
                      <div className="flex items-center justify-center bg-[#298E9E] rounded-full w-[34px] h-[34px]">
                        <EllipsisMenu
                          onEdit={() => handleEdit(coupon?._id)}
                          onDelete={() => handleDelete(coupon?._id)}
                          coupon={coupon}
                          handleStatusVerify={handleStatusVerify}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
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
    </>
  );
};

export default Coupons;
