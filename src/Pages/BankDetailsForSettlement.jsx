import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

import { useEffect } from "react";
import {
  addBankDetails,
  getBankDetails,
} from "../../services/Admin/adminServices"; // API function
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const BankDetailsForSettlement = () => {
  const navigate = useNavigate();

  // Validation schema
  const validationSchema = Yup.object({
    bankName: Yup.string().required("Bank Name is required"),
    accountNumber: Yup.string()
      .matches(/^\d+$/, "Account Number must be numeric")
      .required("Account Number is required"),
    ifscCode: Yup.string().required("IFSC Code is required"),
    accountHolderName: Yup.string().required("Account Holder Name is required"),
    branchName: Yup.string().required("Branch Name is required"),
  });

  // Initial values
  const initialValues = {
    bankName: "",
    accountNumber: "",
    ifscCode: "",
    accountHolderName: "",
    branchName: "",
  };

  // Handle form submit
  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const response = await addBankDetails(values);
      toast.success("Bank details added successfully!");
      navigate("/RegSuccess");
      resetForm();
    } catch (error) {
      if (error.message === "exists") {
        toast.error("Details already exist. Updating instead...");
        await updateBankDetails(values);
        toast.success("Bank details updated successfully!");
      } else {
        console.error("Error adding bank details:", error);
        toast.error(
          error?.response?.data?.message ||
            "An error occurred. Please try again."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col justify-between h-screen">
      <div className="flex flex-col items-center justify-center p-5 md:p-15 gap-5 md:gap-8">
        <div className="flex gap-2">
          <div>
            <img src="/logoLeft.svg" alt="" />
          </div>
          <div>
            <img src="/logoRight.svg" alt="" />
          </div>
        </div>

        <div className="border border-[#E5E5E5] bg-[] p-8 gap-3 flex flex-col rounded-[24px] w-full md:w-[41%]">
          <div className="flex flex-col gap-2">
            <div className="text-[20px] font-bold">
              Banking Details for Settlements
            </div>
            <div className="text-[14px] text-[#5F5F5F] font-medium">
              Curabitur malesuada mi finibus mauris dictum porttitor. Nam
              hendrerit risus augue, non pellentesque neque.
            </div>
          </div>

          {/* Formik form */}
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, errors }) => {
              return (
                <Form className="flex flex-col gap-3">
                  <Field
                    type="text"
                    name="bankName"
                    placeholder="Bank Name"
                    className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
                  />
                  <ErrorMessage
                    name="bankName"
                    component="div"
                    className="text-red-500 text-[12px]"
                  />

                  <Field
                    type="text"
                    name="accountNumber"
                    placeholder="Account Number"
                    className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
                  />
                  <ErrorMessage
                    name="accountNumber"
                    component="div"
                    className="text-red-500 text-[12px]"
                  />

                  <Field
                    type="text"
                    name="ifscCode"
                    placeholder="IFSC Code"
                    className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
                  />
                  <ErrorMessage
                    name="ifscCode"
                    component="div"
                    className="text-red-500 text-[12px]"
                  />

                  <Field
                    type="text"
                    name="accountHolderName"
                    placeholder="Account Holder Name"
                    className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
                  />
                  <ErrorMessage
                    name="accountHolderName"
                    component="div"
                    className="text-red-500 text-[12px]"
                  />

                  <Field
                    type="text"
                    name="branchName"
                    placeholder="Branch Name"
                    className="text-[#5F5F5F] bg-[#FAF9F9] w-full p-4 border border-[#E5E5E5] rounded-[50px]"
                  />
                  <ErrorMessage
                    name="branchName"
                    component="div"
                    className="text-red-500 text-[12px]"
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="text-[#FFFFFF] text-[14px] bg-[#298E9E] p-4 rounded-[100px] w-full mt-2"
                  >
                    {isSubmitting ? "Submitting..." : "Next"}
                  </button>
                </Form>
              );
            }}
          </Formik>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="text-[14px] font-regular py-5">
          © 2025 Meds 15. All rights reserved
        </div>
      </div>
    </div>
  );
};

export default BankDetailsForSettlement;
