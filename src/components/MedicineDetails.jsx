import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen } from "@fortawesome/free-solid-svg-icons";
import { FaTrash } from "react-icons/fa";
import {
  deleteDarkstoreMedicines,
  deleteMedicines,
  getDarkstoreMedicineById,
  getMedicineById,
} from "../../services/Admin/adminServices"; // ✅ import service
import { toast } from "react-toastify";
import { ThreeDots } from "react-loader-spinner";
import { useSelector } from "react-redux";

const MedicineDetails = () => {
  const { id } = useParams(); // get ID from route
  const [medicineData, setMedicineData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedMedicineId, setSelectedMedicineId] = useState(null);
  const userType = useSelector((state) => state?.auth?.userType);

  useEffect(() => {
    const fetchMedicineDetails = async () => {
      try {
        setLoading(true);
        const data =
          userType === "pharmacy"
            ? await getMedicineById(id)
            : await getDarkstoreMedicineById(id);
        if (data?.data) {
          setMedicineData(data?.data);
          setError(null);
        } else {
          setError("Medicine data not found.");
        }
      } catch (err) {
        console.error(
          "Error fetching medicine details:",
          err.response?.data || err
        );
        setError("Failed to fetch medicine details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMedicineDetails();
  }, [id]);

  const handleDelete = async () => {
    try {
      // await deleteMedicines({ data: { medicineId: selectedMedicineId } });
      userType === "pharmacy"
        ? await deleteMedicines({ data: { medicineId: selectedMedicineId } })
        : await deleteDarkstoreMedicines({
            data: { medicineId: selectedMedicineId },
          });
      toast.success("Medicine deleted successfully");
      setShowDeleteModal(false);
      navigate("/medicines");
    } catch (error) {
      console.error("Error deleting medicine:", error);
    }
  };

  if (loading) {
    return (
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
    );
  }

  if (!medicineData) {
    return <div className="p-5 text-center">No data found.</div>;
  }

  return (
    <div className="flex flex-col gap-5 p-5 bg-[#FAF9F9]">
      {/* Header */}
      <div className="flex justify-between items-center gap-3">
        <div className="text-[#298E9E] text-[28px] sm:text-[32px] font-semibold">
          Medicine Details
        </div>
        <div className="flex gap-1 ">
          <button
            onClick={() => {
              setSelectedMedicineId(id);
              setShowDeleteModal(true);
            }}
            className="flex cursor-pointer items-center gap-2 text-[#FFFFFF] text-[14px] px-4 py-3 rounded-[100px] font-medium bg-[#298E9E] w-full sm:w-auto justify-center"
          >
            <FaTrash icon={faPen} className="text-[#FFFFFF]" />
          </button>
          <button
            onClick={() => navigate(`/med-add-medicine/${id}`)}
            className="flex cursor-pointer items-center gap-2 text-[#FFFFFF] text-[14px] px-4 py-3 rounded-[100px] font-medium bg-[#298E9E] w-full sm:w-auto justify-center"
          >
            <FontAwesomeIcon icon={faPen} className="text-[#FFFFFF]" />
            Edit
          </button>
        </div>
      </div>

      {/* Images */}
      <div className="p-5 bg-[#FFFFFF] rounded-[16px] shadow-lg flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="w-full lg:w-1/2">
            <img
              src={`https://api.meds15.com${medicineData.images[0]}`}
              alt={medicineData.name}
              className="w-full h-auto rounded-[8px]"
            />
          </div>
          <div className="w-full lg:w-1/2 flex flex-col gap-2">
            <div className="flex flex-wrap gap-2">
              {medicineData.images.slice(1).map((img, idx) => (
                <img
                  key={idx}
                  src={`https://api.meds15.com${img}`}
                  alt=""
                  className="w-[48%] h-auto rounded-[8px]"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Name + Price */}
        <div className="flex flex-col sm:flex-row justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="text-[18px] sm:text-[20px] font-semibold">
              {medicineData.name}
            </div>
            {medicineData.isPrescriptionRequired && (
              <img src="/rx.svg" alt="" />
            )}
          </div>
          <div className="text-[#298E9E] text-[18px] font-bold">
            Rs. {medicineData.price}
          </div>
        </div>
      </div>

      {/* Expiry + Quantity */}
      <div className="flex flex-col md:flex-row gap-5">
        <div className="p-5 bg-[#FFFFFF] rounded-[16px] shadow-lg w-full md:w-1/2 flex justify-between">
          <div className="text-[#5F5F5F] text-[18px] sm:text-[20px] font-medium">
            Expiry Date
          </div>
          <div className="text-[18px] sm:text-[20px] font-semibold">
            {new Date(medicineData.expireDate).toLocaleDateString()}
          </div>
        </div>

        <div className="p-5 bg-[#FFFFFF] rounded-[16px] shadow-lg w-full md:w-1/2 flex justify-between">
          <div className="text-[#5F5F5F] text-[18px] sm:text-[20px] font-medium">
            Quantity Left
          </div>
          <div className="text-[18px] sm:text-[20px] font-semibold">
            {medicineData.quantity}
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="p-5 bg-[#FFFFFF] rounded-[16px] shadow-lg flex flex-col gap-4">
        <div className="text-[20px] font-semibold">Benefits</div>
        <div className="text-[#5F5F5F] text-[16px] font-medium">
          {medicineData.benefits}
        </div>
      </div>

      {/* How to Use */}
      <div className="p-5 bg-[#FFFFFF] rounded-[16px] shadow-lg flex flex-col gap-4">
        <div className="text-[20px] font-semibold">How to Use</div>
        <div className="text-[#5F5F5F] text-[16px] font-medium">
          {medicineData.howToUse}
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl w-[90%] max-w-md shadow-lg text-center">
            <h2 className="text-xl font-bold text-[#298E9E] mb-4">
              Delete Medicine
            </h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this medicine?
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-5 py-2 rounded-full border border-[#298E9E] text-[#298E9E] font-medium"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="px-5 py-2 rounded-full bg-[#298E9E] text-white font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicineDetails;
