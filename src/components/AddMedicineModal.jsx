// src/Pages/AddMedicineModal.jsx
import React from "react";
import { Modal } from "antd";

const AddMedicineModal = ({ open, handleClose }) => {
  const medicines = [
    {
      image: "/addMedicine.svg",
      name: "Bodrex Herbal",
      size: "100ml",
      price: "$6.99",
      oldPrice: "$7.99",
    },
    {
      image: "/addMedicine.svg",
      name: "Bodrex Herbal",
      size: "100ml",
      price: "$6.99",
      oldPrice: "$7.99",
    },
    {
      image: "/addMedicine.svg",
      name: "Bodrex Herbal",
      size: "100ml",
      price: "$6.99",
      oldPrice: "$7.99",
    },
    {
      image: "/addMedicine.svg",
      name: "Bodrex Herbal",
      size: "100ml",
      price: "$6.99",
      oldPrice: "$7.99",
    },
    {
      image: "/addMedicine.svg",
      name: "Bodrex Herbal",
      size: "100ml",
      price: "$6.99",
      oldPrice: "$7.99",
    },
    {
      image: "/addMedicine.svg",
      name: "Bodrex Herbal",
      size: "100ml",
      price: "$6.99",
      oldPrice: "$7.99",
    },
    {
      image: "/addMedicine.svg",
      name: "Bodrex Herbal",
      size: "100ml",
      price: "$6.99",
      oldPrice: "$7.99",
    },
    {
      image: "/addMedicine.svg",
      name: "Bodrex Herbal",
      size: "100ml",
      price: "$6.99",
      oldPrice: "$7.99",
    },
    {
      image: "/addMedicine.svg",
      name: "Bodrex Herbal",
      size: "100ml",
      price: "$6.99",
      oldPrice: "$7.99",
    },
    {
      image: "/addMedicine.svg",
      name: "Bodrex Herbal",
      size: "100ml",
      price: "$6.99",
      oldPrice: "$7.99",
    },
    {
      image: "/addMedicine.svg",
      name: "Bodrex Herbal",
      size: "100ml",
      price: "$6.99",
      oldPrice: "$7.99",
    },
    {
      image: "/addMedicine.svg",
      name: "Bodrex Herbal",
      size: "100ml",
      price: "$6.99",
      oldPrice: "$7.99",
    },
  ];

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={null}
      centered
      width="90%" // ✅ Responsive modal width
      className="max-w-[750px]" // ✅ Limit max width
      closable={false}
    >
      {/* ✅ Title */}
      <div className="text-center mb-3">
        <h2 className="font-semibold text-[20px]">Add Medicines</h2>
      </div>

      {/* ✅ Search Bar */}
      <div className="relative w-full mb-5">
        <input
          type="text"
          placeholder="Search here..."
          className="w-full py-2 pr-10 pl-4 text-[14px] text-[#5F5F5F] font-normal border border-[#E5E5E5] rounded-[50px] bg-[#FAF9F9] focus:outline-none"
        />
        <i className="fa-solid fa-magnifying-glass absolute right-4 top-1/2 -translate-y-1/2 text-[#5F5F5F]"></i>
      </div>

      {/* ✅ Responsive Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {medicines.map((medicine, index) => (
          <div
            key={index}
            className="border border-[#E5E5E5] rounded-[12px] shadow-sm flex flex-col gap-1 p-3 hover:shadow-md transition"
          >
            <div className="flex justify-center">
              <img
                src={medicine.image}
                alt={medicine.name}
                className="w-[60px] h-[60px] object-contain"
              />
            </div>

            <div>
              <div className="text-[14px] font-bold">{medicine.name}</div>
              <div className="text-[12px] text-[#5F5F5F]">{medicine.size}</div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <div className="text-[14px] font-bold text-[#298E9E]">
                  {medicine.price}
                </div>
                <div className="text-[12px] font-medium text-[#5F5F5F] line-through">
                  {medicine.oldPrice}
                </div>
              </div>
              <button className="text-[#FFFFFF] bg-[#298E9E] px-4 py-1 rounded-[4px] text-[12px]">
                Add
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 mb-1">
        <button className="text-[14px] text-[#FFFFFF] bg-[#298E9E] w-full rounded-[100px] py-2">
          Add Medicines
        </button>
      </div>
    </Modal>
  );
};

export default AddMedicineModal;
