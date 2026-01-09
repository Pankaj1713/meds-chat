import React, { useEffect, useState } from "react";
import { Plus } from "lucide-react"; // ✅ + icon
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  addCoupon,
  addDarkstoreCoupon,
  getCouponid,
  getDarkstoreCouponid,
  updateCouponid,
  updateDarkstoreCouponid,
} from "../../services/Admin/adminServices";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { ThreeDots } from "react-loader-spinner";
import { useSelector } from "react-redux";

const couponSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  couponCode: Yup.string().required("Coupon code is required"),
  validFrom: Yup.date().required("Start date is required"),
  validTo: Yup.date()
    .required("End date is required")
    .min(Yup.ref("validFrom"), "End date must be after start date"),
  discountPercent: Yup.number()
    .typeError("Discount must be a number")
    .required("Discount is required")
    .min(1, "Min 1%")
    .max(100, "Max 100%"),
  minOrderValue: Yup.number()
    .typeError("Minimum order value must be a number")
    .required("Minimum order value is required"),
});

const AddCoupon = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const userType = useSelector((state) => state?.auth?.userType);

  const [initialValues, setInitialValues] = useState({
    couponCode: "",
    couponType: "public",
    validFrom: "",
    validTo: "",
    discountPercent: "",
    minOrderValue: "",
    title: "",
  });

  useEffect(() => {
    if (!id) return; // add mode

    const fetchData = async () => {
      try {
        setLoading(true);
        const res =
          userType === "pharmacy"
            ? await getCouponid(id)
            : await getDarkstoreCouponid(id);
        const med = res?.data;

        setInitialValues({
          title: med?.title,
          couponId: med?._id,
          couponType: med?.couponType,
          couponCode: med?.couponCode,
          validFrom: med?.validFrom ? med.validFrom.split("T")[0] : "",
          validTo: med?.validTo ? med.validTo.split("T")[0] : "",
          discountPercent: med?.discountPercent,
          minOrderValue: med?.minOrderValue,
        });
      } catch (error) {
        console.error("Error fetching coupon details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (id) {
        const res =
          userType === "pharmacy"
            ? await updateCouponid(values)
            : await updateDarkstoreCouponid(values);
        if (res?.statusCode === 200) {
          toast.success("Coupon updated successfully");
          navigate("/coupons");
          resetForm();
        }
      } else {
        const res =
          userType === "pharmacy"
            ? await addCoupon(values)
            : await addDarkstoreCoupon(values);

        if (res?.statusCode === 200) {
          toast.success("Coupon added successfully");
          navigate("/coupons");

          resetForm();
        }
      }
    } catch (error) {
      console.error("Error adding coupon:", error);
      toast.error(error.response?.data?.message || "Failed to add coupon");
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

  return (
    <>
      <div className="bg-[#FAF9F9] px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-5 min-h-screen overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between">
          <div className="text-[24px] sm:text-[32px] text-[#298E9E] font-semibold">
            Add Coupon
          </div>
        </div>

        <div>
          <div className="flex flex-col w-full bg-[#FFFFFF] rounded-[16px] shadow-lg p-4 sm:p-5">
            <Formik
              initialValues={initialValues}
              validationSchema={couponSchema}
              enableReinitialize
              onSubmit={handleSubmit}
            >
              {({ resetForm }) => (
                <Form>
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-3">
                      <label className="text-[14px] font-semibold">
                        Coupon Title
                      </label>
                      <Field
                        name="title"
                        placeholder="Coupon Title"
                        className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 text-[16px] text-[#5F5F5F]"
                      />
                      <ErrorMessage
                        name="title"
                        component="p"
                        className="text-red-500 text-sm"
                      />
                    </div>
                    {/* Coupon Code */}
                    <div className="flex flex-col gap-3">
                      <label className="text-[14px] font-semibold">
                        Coupon Code
                      </label>
                      <Field
                        name="couponCode"
                        placeholder="Coupon Code"
                        className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 text-[16px] text-[#5F5F5F]"
                      />
                      <ErrorMessage
                        name="couponCode"
                        component="p"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-3">
                      <label className="text-[14px] font-semibold">
                        Coupon Type
                      </label>

                      <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2">
                          <Field
                            type="radio"
                            name="couponType"
                            value="public"
                          />
                          <span className="text-[15px]">Public</span>
                        </label>

                        <label className="flex items-center gap-2">
                          <Field
                            type="radio"
                            name="couponType"
                            value="private"
                          />
                          <span className="text-[15px]">Private</span>
                        </label>
                      </div>

                      <ErrorMessage
                        name="couponType"
                        component="p"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    {/* Start & End Date */}
                    <div className="flex flex-col sm:flex-row gap-5">
                      <div className="flex flex-col w-full sm:w-1/2 gap-3">
                        <label className="text-[14px] font-semibold">
                          Start Date
                        </label>
                        <Field
                          type="date"
                          name="validFrom"
                          min={new Date().toISOString().split("T")[0]}
                          className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 text-[16px] text-[#5F5F5F]"
                        />
                        <ErrorMessage
                          name="validFrom"
                          component="p"
                          className="text-red-500 text-sm"
                        />
                      </div>

                      <div className="flex flex-col w-full sm:w-1/2 gap-3">
                        <label className="text-[14px] font-semibold">
                          End Date
                        </label>
                        <Field
                          type="date"
                          name="validTo"
                          min={new Date().toISOString().split("T")[0]}
                          className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 text-[16px] text-[#5F5F5F]"
                        />
                        <ErrorMessage
                          name="validTo"
                          component="p"
                          className="text-red-500 text-sm"
                        />
                      </div>
                    </div>

                    {/* Discount & Minimum Order */}
                    <div className="flex flex-col sm:flex-row gap-5">
                      <div className="flex flex-col w-full sm:w-1/2 gap-3">
                        <label className="text-[14px] font-semibold">
                          Discount
                        </label>
                        <div className="relative">
                          <Field
                            name="discountPercent"
                            placeholder="Discount"
                            className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 pr-10 text-[16px] text-[#5F5F5F] w-full"
                          />
                          <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[#1E1E1E] text-[16px] font-medium">
                            %
                          </span>
                        </div>
                        <ErrorMessage
                          name="discountPercent"
                          component="p"
                          className="text-red-500 text-sm"
                        />
                      </div>

                      <div className="flex flex-col w-full sm:w-1/2 gap-3">
                        <label className="text-[14px] font-semibold">
                          Minimum Order Value
                        </label>
                        <Field
                          type="number"
                          name="minOrderValue"
                          placeholder="Minimum Order Value"
                          className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 text-[16px] text-[#5F5F5F]"
                        />
                        <ErrorMessage
                          name="minOrderValue"
                          component="p"
                          className="text-red-500 text-sm"
                        />
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        type="button"
                        onClick={() => navigate("/coupons")}
                        className="w-full sm:w-1/2 py-3 border border-[#298E9E] rounded-[100px] text-[14px] font-medium text-[#298E9E]"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="w-full sm:w-1/2 py-3 rounded-[100px] text-[14px] text-[#FFFFFF] font-medium bg-[#298E9E]"
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddCoupon;
