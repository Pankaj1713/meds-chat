import React, { useEffect, useRef, useState } from "react";
import { Modal } from "antd";
import { getMedicines, putAPI } from "../../services/Admin/adminServices";
import { X, Minus, Plus } from "lucide-react";
import { ThreeDots } from "react-loader-spinner";
import toast from "react-hot-toast";

const BASE_URL = "https://api.meds15.com";
const LIMIT = 10;

const AddMedicineModal = ({ open, handleClose, orderId, fetchDetails }) => {
  const [medicines, setMedicines] = useState([]);
  const [page, setPage] = useState(0); // ✅ page starts from 0
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [quantities, setQuantities] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const observerRef = useRef(null);
  const isInitialLoad = useRef(true);

  /* ================= FETCH MEDICINES ================= */
  const fetchMedicines = async (pageNo = 0, reset = false) => {
    if (loading) return;

    try {
      setLoading(true);
      const res = await getMedicines(pageNo, search);

      const newMedicines = res?.data?.medicines || [];
      const totalCount = res?.data?.count || 0;

      setMedicines((prev) =>
        reset ? newMedicines : [...prev, ...newMedicines]
      );

      setHasMore((pageNo + 1) * LIMIT < totalCount);
    } catch (error) {
      console.error("Failed to load medicines", error);
    } finally {
      setLoading(false);
    }
  };

  /* ================= LOAD ON OPEN ================= */
  useEffect(() => {
    if (!open) return;

    isInitialLoad.current = true;
    setMedicines([]);
    setPage(0);
    setHasMore(true);
    setQuantities({});

    fetchMedicines(0, true);
  }, [open]);

  /* ================= SEARCH (OPTIONAL, SAFE) ================= */
  useEffect(() => {
    if (!open) return;

    const delay = setTimeout(() => {
      isInitialLoad.current = true;
      setMedicines([]);
      setPage(0);
      setHasMore(true);
      fetchMedicines(0, true);
    }, 400);

    return () => clearTimeout(delay);
  }, [search]);

  /* ================= PAGE CHANGE ================= */
  useEffect(() => {
    if (page === 0) {
      isInitialLoad.current = false;
      return;
    }
    fetchMedicines(page);
  }, [page]);

  /* ================= INFINITE SCROLL ================= */
  useEffect(() => {
    if (!observerRef.current || loading || !hasMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInitialLoad.current) {
          setPage((prev) => prev + 1);
        }
      },
      {
        root: document.querySelector(".medicine-scroll"),
        threshold: 0.3,
      }
    );

    observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [loading, hasMore]);

  /* ================= QUANTITY HANDLERS ================= */
  const handleAdd = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: 1 }));
  };

  const increaseQty = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const decreaseQty = (id) => {
    setQuantities((prev) => {
      if (prev[id] === 1) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: prev[id] - 1 };
    });
  };

  const handleConfirm = async () => {
    if (Object.keys(quantities).length === 0) return;

    const items = Object.entries(quantities).map(([medicineId, quantity]) => ({
      medicine: medicineId,
      quantity,
    }));

    const payload = {
      ordersId: orderId,
      items,
    };

    try {
      setSubmitting(true);

      await putAPI("pharmacy/orders", payload);

      toast.success("Order accepted successfully");
      handleClose();
      fetchDetails();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to accept order");
      console.error("Accept order error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      footer={null}
      centered
      closable={false}
      width="90%"
      className="max-w-[750px]"
    >
      {/* ===== HEADER ===== */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-[20px]">Add Medicines</h2>
        <button onClick={handleClose}>
          <X className="w-5 h-5 text-gray-600 hover:text-black" />
        </button>
      </div>

      {/* ✅ Search Bar */}
      <div className="relative w-full">
        <input
          type="text"
          placeholder="Search here..."
          className="w-full py-2 pr-10 pl-4 text-[14px] text-[#5F5F5F] font-normal border border-[#E5E5E5] rounded-[50px] bg-[#FAF9F9] focus:outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <i className="fa-solid fa-magnifying-glass absolute right-4 top-1/2 -translate-y-1/2 text-[#5F5F5F]"></i>
      </div>

      {/* ===== MEDICINES GRID ===== */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[420px] overflow-y-auto medicine-scroll my-5">
        {medicines.map((medicine) => {
          const qty = quantities[medicine._id] || 0;

          return (
            <div
              key={medicine._id}
              className="border rounded-[12px] p-3 flex flex-col gap-2"
            >
              <div className="flex justify-center">
                <img
                  src={`${BASE_URL}${
                    medicine.images?.[0] || "/addMedicine.svg"
                  }`}
                  alt={medicine.name}
                  className="w-[60px] h-[60px] object-contain"
                />
              </div>

              <div>
                <div className="text-[14px] font-semibold">{medicine.name}</div>
                <div className="text-[12px] text-[#5F5F5F]">
                  {medicine.category?.name}
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="text-[#298E9E] font-semibold text-[14px]">
                  ₹{medicine.price}
                </div>

                {qty === 0 ? (
                  <button
                    onClick={() => handleAdd(medicine._id)}
                    className="bg-[#298E9E] text-white px-4 py-1 rounded text-[12px]"
                  >
                    Add
                  </button>
                ) : (
                  <div className="flex items-center gap-2 border rounded px-2 py-1">
                    <button onClick={() => decreaseQty(medicine._id)}>
                      <Minus size={14} />
                    </button>
                    <span className="text-[14px] font-medium">{qty}</span>
                    <button onClick={() => increaseQty(medicine._id)}>
                      <Plus size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {hasMore && <div ref={observerRef} className="h-6" />}

        {loading && (
          <div className="flex justify-center items-center py-10 col-span-full">
            <ThreeDots
              height="60"
              width="60"
              radius="9"
              visible={true}
              ariaLabel="loading"
              color="#298E9E"
            />
          </div>
        )}
      </div>

      <button
        onClick={handleConfirm}
        disabled={Object.keys(quantities).length === 0 || submitting}
        className={`text-[14px] w-full rounded-[100px] py-2 flex items-center justify-center gap-2 bg-[#298E9E] text-white`}
      >
        {submitting ? "Adding..." : "Add Medicines"}
      </button>
    </Modal>
  );
};

export default AddMedicineModal;
