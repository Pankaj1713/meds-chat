import React, { useState } from "react";
import { FaFilePdf, FaPlus } from "react-icons/fa";
import { Formik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { uploadFile } from "../../services/Admin/adminServices.js";
import { toast } from "react-toastify";
import { kycUpload } from "../../services/Auth/AuthServices";

// Validation Schema
const validationSchema = Yup.object({
  drugLicenseDocument: Yup.mixed().required("Drug License Copy is required"),

  pharmacyStorefrontImage: Yup.mixed().required("Storefront Photo is required"),
  cancelledChequeDocument: Yup.mixed().required("Cancelled Cheque is required"),
});

const KycDoc = () => {
  const [previews, setPreviews] = useState({
    drugLicenseDocument: null,
    gstDocument: null,
    pharmacyStorefrontImage: null,
    cancelledChequeDocument: null,
  });
  const navigate = useNavigate();
  const [uploading, setUploading] = useState({
    drugLicenseDocument: false,
    gstDocument: false,
    pharmacyStorefrontImage: false,
    cancelledChequeDocument: false,
  });

  const handlePreview = (file, field) => {
    if (!file) return;

    if (file.type === "application/pdf") {
      setPreviews((prev) => ({ ...prev, [field]: "PDF" }));
    } else {
      const url = URL.createObjectURL(file);
      setPreviews((prev) => ({ ...prev, [field]: url }));
    }
  };

  const handleFileChange = async (e, setFieldValue, field) => {
    try {
      const file = e.target.files[0];
      const formData = new FormData();

      setUploading((prev) => ({ ...prev, [field.name]: true }));
      formData.append("files", file);
      const res = await uploadFile(formData);

      if (res) {
        toast.success("File uploaded successfully");
        setFieldValue(field.name, res?.data?.files[0]?.path);
        handlePreview(file, field.name);
      }
    } catch (error) {
      console.error("Error handling file change:", error);
    } finally {
      // ❗ stop loader
      setUploading((prev) => ({ ...prev, [field.name]: false }));
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center p-5 md:p-15 gap-5 md:gap-8">
        <div className="flex gap-2">
          <img src="/logoLeft.svg" alt="" />
          <img src="/logoRight.svg" alt="" />
        </div>

        <div className="border border-[#E5E5E5] p-8 flex flex-col gap-5 rounded-[24px] w-full md:w-[41%]">
          <div className="flex flex-col gap-2">
            <p className="text-[20px] font-bold">KYC Documents</p>
            <p className="text-[14px] text-[#5F5F5F] font-medium">
              Curabitur malesuada mi finibus mauris dictum porttitor. Nam
              hendrerit risus augue.
            </p>
          </div>

          {/* ------------ FORM START ----------- */}
          <Formik
            initialValues={{
              drugLicenseDocument: null,
              gstDocument: null,
              pharmacyStorefrontImage: null,
              cancelledChequeDocument: null,
            }}
            validationSchema={validationSchema}
            onSubmit={async (values) => {
              try {
                await kycUpload(values);
                toast.success("KYC documents submitted successfully");
                navigate("/BankDetailsForSettlement");
              } catch (error) {
                toast.error(
                  error?.response?.data?.message ||
                    "An error occurred. Please try again."
                );
                console.error("Error submitting KYC documents:", error);
              }
            }}
          >
            {({
              setFieldValue,
              handleSubmit,
              errors,
              touched,
              isSubmitting,
            }) => (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Reusable Upload Component */}
                {[
                  { name: "drugLicenseDocument", label: "Drug License Copy" },
                  {
                    name: "gstDocument",
                    label: "GST Certificate",
                    note: "(pdf only)",
                  },
                  {
                    name: "pharmacyStorefrontImage",
                    label: "Pharmacy Storefront Photo",
                    note: "(Upload a clear photo of your pharmacy storefront with  visible signage)",
                  },
                  {
                    name: "cancelledChequeDocument",
                    label: "Cancelled Cheque",
                  },
                ].map((field) => (
                  <div key={field.name} className="flex flex-col gap-2">
                    <label className="text-[14px] font-semibold text-[#1E1E1E]">
                      {field.label}{" "}
                      {field.note && (
                        <span className="text-[#5F5F5F] text-[12px] font-medium">
                          {field.note}
                        </span>
                      )}
                    </label>

                    <label
                      htmlFor={field.name}
                      className="flex flex-col items-center justify-center h-32 border border-[#E5E5E5] rounded-xl cursor-pointer bg-[#FAF9F9] hover:bg-[#F3F3F3] transition"
                    >
                      {/* Preview */}
                      {uploading[field?.name] ? (
                        <div className="flex flex-col items-center justify-center">
                          <span className="loader border-2 border-gray-500 border-t-transparent rounded-full w-6 h-6 animate-spin"></span>
                          <span className="text-[12px] text-[#444] mt-1">
                            Uploading...
                          </span>
                        </div>
                      ) : previews[field.name] ? (
                        previews[field.name] === "PDF" ? (
                          <div className="flex flex-col items-center justify-center">
                            <FaFilePdf className="text-3xl text-red-500" />
                            <span className="text-[12px] text-[#444] mt-1">
                              PDF Uploaded
                            </span>
                          </div>
                        ) : (
                          <img
                            src={previews[field.name]}
                            className="w-full h-full object-cover rounded-xl"
                          />
                        )
                      ) : (
                        <FaPlus className="text-xl text-[#5F5F5F]" />
                      )}
                    </label>

                    <input
                      id={field.name}
                      type="file"
                      disabled={Object.values(uploading).includes(true)}
                      className="hidden"
                      accept={
                        field.name === "gstDocument" ? ".pdf" : "image/*, .pdf"
                      }
                      onChange={(e) => {
                        handleFileChange(e, setFieldValue, field);
                      }}
                    />

                    {touched[field.name] && errors[field.name] && (
                      <p className="text-red-500 text-sm">
                        {errors[field.name]}
                      </p>
                    )}
                  </div>
                ))}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`text-white text-[14px] p-4 rounded-[100px] w-full transition ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-[#298E9E]"
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="loader border-2 border-white border-t-transparent rounded-full w-4 h-4 animate-spin"></span>
                      Submitting...
                    </span>
                  ) : (
                    "Submit"
                  )}
                </button>
              </form>
            )}
          </Formik>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="text-[14px] font-regular py-5">
          © 2025 Meds 15. All rights reserved
        </div>
      </div>
    </>
  );
};

export default KycDoc;
