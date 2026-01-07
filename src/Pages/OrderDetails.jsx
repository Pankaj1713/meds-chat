// src/Pages/OrderDetails.jsx
import React, { useEffect, useState } from "react";
import AddMedicineModal from "../components/AddMedicineModal";
import { useNavigate, useParams } from "react-router-dom";
import {
  cancelDarkstoreOrder,
  cancelOrder,
  getDarkstoreOrderByid,
  getOrderByid,
  putAPI,
} from "../../services/Admin/adminServices";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

const OrderDetails = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(null);
  const [queryRaised, setQueryRaised] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [declineReason, setDeclineReason] = useState("");
  const userType = useSelector((state) => state?.auth?.userType);

  const navigate = useNavigate();
  const handleOpenModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const fetchDetails = async () => {
    try {
      // const res = await getOrderByid(id);
      const res =
        userType === "pharmacy"
          ? await getOrderByid(id)
          : await getDarkstoreOrderByid(id);
      setOrderDetails(res?.data);
    } catch (err) {
      console.error("Error fetching order details:", err);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, []);

  const handleRaiseQuery = () => setQueryRaised(true);
  const handleAccept = async (items = []) => {
    try {
      const payload =
        Array.isArray(items) && items.length > 0 ? { items } : undefined;
      userType === "pharmacy"
        ? await putAPI(`pharmacy/orders/accept?orderId=${id}`, payload)
        : await putAPI(`darkstore/orders/accept?orderId=${id}`, payload);
      // const payload =
      //   Array.isArray(items) && items.length > 0 ? { items } : undefined;
      // await putAPI(`pharmacy/orders/accept?orderId=${id}`, payload);

      setAccepted(true);
      toast.success("Order accepted successfully");
      fetchDetails();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to accept order");
      console.error("Error accepting order:", error);
    }
  };

  const handleSubmit = async () => {
    try {
      userType === "pharmacy"
        ? await cancelOrder({ ordersId: id, reason: declineReason })
        : await cancelDarkstoreOrder({ ordersId: id, reason: declineReason });
      toast.success("Order declined successfully");
      setShowDeclineModal(false);
      navigate("/orders");
    } catch (error) {
      console.error("Error declining order:", error);
      toast.error(error?.response?.data?.message || "Failed to decline order");
    }
  };

  return (
    <div className="flex flex-col gap-5 p-5 bg-[#FAF9F9] min-h-screen">
      <div className="text-[#298E9E] text-[28px] md:text-[32px] font-semibold text-center md:text-left">
        Order Details
      </div>

      <div className="flex flex-col gap-5">
        {/* Delivered To */}
        <div className="bg-[#FFFFFF] rounded-[16px] shadow-lg">
          <div className="text-[18px] md:text-[20px] font-semibold px-5 py-5">
            Delivered to
          </div>
          <div className="border border-[#E5E5E5]"></div>
          <div className="flex flex-col md:flex-row justify-between px-5 py-5 items-start md:items-center gap-4">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
              <img
                src="/orderDetail.svg"
                alt=""
                className="w-[50px] h-[50px]"
              />
              <div className="flex flex-col gap-1">
                <div className="text-[18px] md:text-[20px] font-medium">
                  {orderDetails?.address?.name}, 7894398274
                </div>
                <div className="text-[#5F5F5F] text-[14px] md:text-[16px]">
                  Home: {orderDetails?.address?.streetAddress},{" "}
                  {orderDetails?.address?.city}
                </div>
              </div>
            </div>

            {!selectedImage && (
              <button className="bg-[#298E9E] text-[14px] text-[#FFFFFF] rounded-[100px] px-4 font-medium py-2 self-end md:self-auto">
                Once
              </button>
            )}
          </div>
        </div>

        {/* Medicines + Earnings */}
        <div className="flex flex-col lg:flex-row w-full gap-5">
          {/* Medicines */}
          <div className="w-full lg:w-1/2 bg-[#FFFFFF] rounded-[16px] shadow-lg">
            <div className="text-[18px] md:text-[20px] font-semibold p-5">
              Medicines
            </div>
            <div className="border border-[#E5E5E5]"></div>

            {!queryRaised &&
              orderDetails?.items.map((item, index) => (
                <div key={index} className="flex flex-col p-5 gap-2">
                  <div className="text-[14px] font-semibold flex gap-2">
                    {item?.medicine?.name} * {item?.quantity}{" "}
                    <img src="/rx.svg" alt="" />
                  </div>
                  <div className="text-[#298E9E] text-[16px] font-medium">
                    ${item?.medicine?.price}
                  </div>
                  <div className="border border-[#E5E5E5]"></div>
                </div>
              ))}

            {orderDetails?.status === "accepted" && (
              <div className="flex justify-center items-center p-6 sm:p-10">
                <button
                  onClick={handleOpenModal}
                  className="bg-[#298E9E] text-[#FFFFFF] px-6 sm:px-8 py-2 sm:py-3 rounded-[100px] text-[14px] font-medium"
                >
                  Add Medicines
                </button>

                <AddMedicineModal
                  open={showModal}
                  handleClose={handleCloseModal}
                  orderId={id}
                  fetchDetails={fetchDetails}
                />
              </div>
            )}
          </div>

          {/* Earnings */}
          <div className="w-full lg:w-1/2 bg-[#FFFFFF] p-5 flex flex-col gap-5 rounded-[16px] shadow-lg">
            <div className="bg-[#6AD39D1A] rounded-[12px] flex justify-between p-5">
              <div className="text-[#5F5F5F] text-[14px]">Your Earning</div>
              <div className="text-[16px] font-semibold">
                ${orderDetails?.price?.totalAmount}
              </div>
            </div>

            {orderDetails?.status === "pending" ? (
              <div className="flex flex-col gap-2">
                <button
                  onClick={handleAccept}
                  className="w-full py-3 bg-[#6AD39D] text-[#FFFFFF] rounded-[100px]"
                >
                  Accept
                </button>
                <button
                  onClick={() => setShowDeclineModal(true)}
                  className="w-full py-3 bg-[#DF4C4C] text-[#FFFFFF] rounded-[100px]"
                >
                  Decline
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <img src="/orderAccepted.svg" alt="" />
                    <div className="w-[2px] h-[30px] bg-[#6AD39D]"></div>
                    <img src="/OrderPacked.svg" alt="" />
                    <div className="w-[2px] h-[30px] bg-[#E5E5E5]"></div>
                    <img src="/orderDelivered.svg" alt="" />
                  </div>

                  <div className="flex flex-col gap-8">
                    <div className="text-[14px]">You accepted the order</div>
                    <div className="text-[14px]">Order Packed</div>
                    <div className="text-[14px]">Order Delivered</div>
                  </div>
                </div>

                <button className="w-full py-3 bg-[#298E9E] text-[#FFFFFF] rounded-[100px] text-[14px] font-medium">
                  Order Packed
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Delivery Agent (after accepted) */}
        {accepted && (
          <div className="bg-[#FFFFFF] rounded-[16px] shadow-lg">
            <div className="text-[18px] md:text-[20px] font-semibold px-5 py-5">
              Delivery Agent
            </div>
            <div className="border border-[#E5E5E5]"></div>
            <div className="flex flex-col sm:flex-row justify-between px-5 py-5 items-start sm:items-center gap-4">
              <div className="flex gap-2 items-center">
                <img
                  src="/orderDetail.svg"
                  alt=""
                  className="w-[50px] h-[50px]"
                />
                <div className="flex flex-col gap-1">
                  <div className="text-[16px] font-medium">
                    Robert F., +91-9899990870
                  </div>
                  <div className="text-[#5F5F5F] text-[14px]">
                    10 orders delivered
                  </div>
                </div>
              </div>
              <div className="self-start sm:self-auto">
                <div className="text-[#5F5F5F] text-[14px]">Share OTP</div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className="bg-[#6AD39D] text-[#FFFFFF] text-[14px] rounded-[4px] px-3 py-2 font-semibold"
                    >
                      {n}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Prescription */}
        <div className="w-full bg-[#FFFFFF] rounded-[16px] shadow-lg">
          <div className="text-[18px] md:text-[20px] font-semibold p-5">
            Prescription
          </div>
          <div className="border border-[#E5E5E5]"></div>
          <div className="flex flex-col items-center justify-center gap-4 p-5">
            {/* No images */}
            {(!orderDetails?.prescriptionImages ||
              orderDetails.prescriptionImages.length === 0) && (
              <div className="text-[#5F5F5F] text-[14px] font-semibold text-center">
                No prescription uploaded
              </div>
            )}

            {/* Images */}
            {orderDetails?.prescriptionImages?.length > 0 && (
              <div className="flex gap-3 flex-wrap justify-center">
                {orderDetails.prescriptionImages.map((img, index) => (
                  <img
                    key={index}
                    src={`https://api.meds15.com${img}`}
                    alt={`Prescription ${index + 1}`}
                    className="w-[200px] h-[200px] object-cover shadow-md rounded-md"
                  />
                ))}
              </div>
            )}

            {/* Button */}
            {orderDetails?.prescriptionImages?.length > 0 && !queryRaised && (
              <button
                onClick={handleRaiseQuery}
                className="bg-[#298E9E] text-white px-8 sm:px-10 py-2 sm:py-3 rounded-[100px] text-[14px] font-medium"
              >
                Raise a Query to Doctor
              </button>
            )}
          </div>
        </div>
      </div>

      {showDeclineModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-[12px] w-[90%] sm:w-[400px]">
            <div className="text-[18px] font-semibold text-[#298E9E] mb-4">
              Decline Order
            </div>

            <div className="text-[14px] text-[#5F5F5F] mb-1">Reason *</div>
            <textarea
              style={{ backgroundColor: "#E5E5E5" }}
              className="w-full border-0   rounded p-2 text-[14px]"
              rows={4}
              value={declineReason}
              onChange={(e) => setDeclineReason(e.target.value)}
              placeholder="Enter reason to decline..."
            ></textarea>

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setShowDeclineModal(false)}
                className="px-4 py-2 rounded-[8px] border text-[14px]"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 rounded-[8px] bg-[#DF4C4C] text-white text-[14px]"
              >
                Decline Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDetails;
