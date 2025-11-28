import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getBankDetails, updateBankDetails } from "../../services/Admin/adminServices";

const BankDetails = () => {
  const [formData, setFormData] = useState({
    accountHolderName: "",
    accountNumber: "",
    ifscCode: "",
    bankName: "",
    branchName: "",
  });

  // ✅ Fetch bank details on mount
  useEffect(() => {
    const fetchBankDetails = async () => {
      try {
        const response = await getBankDetails();
        if (response?.data?.bankingDetails) {
          setFormData(response.data.bankingDetails);
        }
      } catch (error) {
        console.error("Error fetching bank details:", error);
        toast.error("Failed to fetch bank details");
      }
    };
    fetchBankDetails();
  }, []);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle form submit (PUT update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await updateBankDetails(formData);
      toast.success("Bank details updated successfully!");
     
    } catch (error) {
      console.error("Error updating bank details:", error);
      toast.error("Failed to update details");
    }
  };

  return (
    <>
      <div className="flex flex-col gap-5 p-5 bg-[#FAF9F9]">
        <div className="text-[#298E9E] text-[32px] font-semibold">
          Edit Bank Account Details
        </div>
        <div className="w-full md:w-[55%] bg-[#FFFFFF] p-5 rounded-[24px] border border-[#E5E5E5]">
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                <label className="text-[14px] font-semibold" htmlFor="">
                  Bank Account Holder Name
                </label>
                <input
                  name="accountHolderName"
                  value={formData.accountHolderName}
                  onChange={handleChange}
                  placeholder="Name"
                  className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 text-[16px] text-[#5F5F5F]"
                />
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-[14px] font-semibold" htmlFor="">
                  Bank Account Number
                </label>
                <input
                  name="accountNumber"
                  value={formData.accountNumber}
                  onChange={handleChange}
                  placeholder="Account no."
                  className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 text-[16px] text-[#5F5F5F]"
                />
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-[14px] font-semibold" htmlFor="">
                  IFSC Number
                </label>
                <input
                  name="ifscCode"
                  value={formData.ifscCode}
                  onChange={handleChange}
                  placeholder="IFSC no."
                  className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 text-[16px] text-[#5F5F5F]"
                />
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-[14px] font-semibold" htmlFor="">
                  Bank Name
                </label>
                <input
                  name="bankName"
                  value={formData.bankName}
                  onChange={handleChange}
                  placeholder="Bank Name"
                  className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 text-[16px] text-[#5F5F5F]"
                />
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-[14px] font-semibold" htmlFor="">
                  Branch Name
                </label>
                <input
                  name="branchName"
                  value={formData.branchName}
                  onChange={handleChange}
                  placeholder="Branch Name"
                  className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 text-[16px] text-[#5F5F5F]"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full cursor-pointer bg-[#298E9E] text-[#FFFFFF] text-[14px] font-medium py-3 rounded-[100px]"
                >
                  Update Bank Account Details
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default BankDetails;
