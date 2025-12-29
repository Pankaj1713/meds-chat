import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import {
  getPharmacyProfile,
  updatePharmacyProfile,
  uploadFile,
} from "../../services/Admin/adminServices";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { loginSuccess } from "../store/profileSlice";

const EditProfile = () => {
  const [profileImage, setProfileImage] = useState(null);
  const [licenseImage, setLicenseImage] = useState(null);
  const title = useSelector((state) => state?.auth?.user);
  const [gstImage, setGstImage] = useState(null);
  const dispatch = useDispatch();
  // ✅ Formik setup
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      openTime: "",
      closeTime: "",
      image: null,
      licenseImage: null,
      gstImage: null,
    },
    onSubmit: async (values) => {
      try {
        let streetAddress = "";
        let city = "";
        let state = "";
        let pincode = "";

        if (values.address) {
          const parts = values.address.split(",");
          streetAddress = parts[0]?.trim() || "";
          city = parts[1]?.trim() || "";
          const stateParts = parts[2]?.trim().split("-");
          state = stateParts?.[0]?.trim() || "";
          pincode = stateParts?.[1]?.trim() || "";
        }

        const payload = {
          pharmacyName: values.name,
          contactPersonName: values.contactPerson || "",
          address: {
            streetAddress,
            city,
            state,
            pincode,
          },
          pharmacyOpenTime: values.openTime,
          pharmacyCloseTime: values.closeTime,

          image: values.image || "",
          drugLicenseDocument: values.licenseImage || "",
          gstDocument: values.gstImage || "",
        };

        const res = await updatePharmacyProfile(payload);
        dispatch(
          loginSuccess({
            user: res?.data?.pharmacy?.pharmacyName,
          })
        );

        fetchProfile();
        toast.success("Profile updated successfully!");
      } catch (error) {
        console.error("❌ Update profile error:", error);
        toast.error("Failed to update profile");
      }
    },
  });

  const fetchProfile = async () => {
    try {
      const res = await getPharmacyProfile();
      const pharmacy = res.data.pharmacy;

      formik.setValues({
        name: pharmacy.pharmacyName || "",
        email: pharmacy.email || "",
        phone: pharmacy.phoneNumber || "",
        address: pharmacy.address
          ? `${pharmacy.address.streetAddress}, ${pharmacy.address.city}, ${pharmacy.address.state} - ${pharmacy.address.pincode}`
          : "",
        openTime: pharmacy.pharmacyOpenTime || "",
        closeTime: pharmacy.pharmacyCloseTime || "",
        image: pharmacy.image, // set if API returns images
        licenseImage: pharmacy.drugLicenseDocument, // set if API returns images
        gstImage: pharmacy.gstDocument, // set if API returns images
        licenseNumber: pharmacy.drugLicenseNumber || "",
        contactPerson: pharmacy.contactPersonName || "",
        position: pharmacy.position || "",
      });
      setProfileImage(
        pharmacy.image ? `https://api.meds15.com${pharmacy.image}` : null
      );
      setLicenseImage(
        pharmacy.drugLicenseDocument
          ? `https://api.meds15.com${pharmacy.drugLicenseDocument}`
          : null
      );
      setGstImage(
        pharmacy.gstDocument
          ? `https://api.meds15.com${pharmacy.gstDocument}`
          : null
      );
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };
  // ✅ Load pharmacy profile on mount
  useEffect(() => {
    fetchProfile();
  }, []);

  // ✅ Handlers for image previews
  const handleProfileChange = async (e) => {
    try {
      const file = e.target.files[0];
      if (!file) {
        return;
      }
      const formData = new FormData();
      formData.append("files", file);
      const res = await uploadFile(formData);
      if (res) {
        const filePath = res?.data?.files?.[0]?.path;
        setProfileImage(`
https://api.meds15.com${filePath}`);
        formik.setFieldValue("image", filePath);
      }
    } catch (error) {
      console.error("error", error);
    }
  };

  const handleLicenseChange = async (e) => {
    try {
      const file = e.target.files[0];
      if (!file) {
        return;
      }
      const formData = new FormData();
      formData.append("files", file);
      const res = await uploadFile(formData);
      if (res) {
        const filePath = res?.data?.files?.[0]?.path;
        setLicenseImage(`
https://api.meds15.com${filePath}`);
        formik.setFieldValue("licenseImage", filePath);
      }
    } catch (error) {
      console.error("error", error);
    }
  };

  const handleGstChange = async (e) => {
    try {
      const file = e.target.files[0];
      if (!file) {
        return;
      }
      const formData = new FormData();
      formData.append("files", file);
      const res = await uploadFile(formData);
      if (res) {
        const filePath = res?.data?.files?.[0]?.path;
        setGstImage(`
https://api.meds15.com${filePath}`);
        formik.setFieldValue("gstImage", filePath);
      }
    } catch (error) {
      console.error("error", error);
    }
  };

  return (
    <div className="flex flex-col gap-5 p-5 bg-[#FAF9F9] min-h-screen">
      <div className="text-[#298E9E] text-[32px] font-semibold">
        Edit Profile
      </div>

      <div className="w-full md:w-[55%] bg-[#FFFFFF] p-5 rounded-3xl border border-[#E5E5E5]">
        <form className="flex flex-col gap-6" onSubmit={formik.handleSubmit}>
          {/* Pharmacy Image Upload */}
          {/* Pharmacy Image Upload */}
          <div className="flex items-center gap-2">
            <label className="flex flex-col items-center">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Pharmacy Preview"
                  className="w-32 h-32 object-cover rounded-full"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-[#E5E5E5] flex items-center justify-center text-[#5F5F5F] text-[14px]">
                  No Image
                </div>
              )}
            </label>
            <div
              className="text-[#298E9E] font-bold underline cursor-pointer"
              onClick={() =>
                document.getElementById("pharmacyImageInput").click()
              }
            >
              Update Pharmacy Image
            </div>
            <input
              type="file"
              accept="image/*"
              id="pharmacyImageInput"
              className="hidden"
              onChange={(e) => handleProfileChange(e)}
            />
          </div>

          {/* Name */}
          <div className="flex flex-col gap-2">
            <label className="text-[14px] font-semibold">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formik.values.name}
              onChange={formik.handleChange}
              className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] p-4 text-[16px] text-[#5F5F5F]"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-[14px] font-semibold">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formik.values.email}
              readOnly
              className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] p-4 text-[16px] text-[#5F5F5F] cursor-not-allowed"
            />
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-2">
            <label className="text-[14px] font-semibold">Phone no.</label>
            <input
              type="text"
              name="phone"
              placeholder="Phone no."
              value={formik.values.phone}
              readOnly
              className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] p-4 text-[16px] text-[#5F5F5F] cursor-not-allowed"
            />
          </div>

          {/* Address */}
          <div className="flex flex-col gap-2">
            <label className="text-[14px] font-semibold">
              Complete Address
            </label>
            <textarea
              name="address"
              placeholder="Street Address, City, State - Pincode"
              rows="4"
              value={formik.values.address}
              onChange={formik.handleChange}
              className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[20px] p-4 text-[16px] text-[#5F5F5F] resize-none"
            />
          </div>

          {/* Open & Close Time */}
          <div className="flex gap-5">
            <div className="flex flex-col w-1/2 gap-2">
              <label className="text-[14px] font-semibold">
                Pharmacy Open Time
              </label>
              <input
                type="time"
                name="openTime"
                value={formik.values.openTime}
                onChange={formik.handleChange}
                className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] p-4 text-[16px] text-[#5F5F5F]"
              />
            </div>
            <div className="flex flex-col w-1/2 gap-2">
              <label className="text-[14px] font-semibold">
                Pharmacy Close Time
              </label>
              <input
                type="time"
                name="closeTime"
                value={formik.values.closeTime}
                onChange={formik.handleChange}
                className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] p-4 text-[16px] text-[#5F5F5F]"
              />
            </div>
          </div>

          {/* License Image Upload */}
          <div className="flex flex-col gap-2">
            <label className="text-[14px] font-semibold">License</label>
            {licenseImage ? (
              <img
                src={licenseImage}
                alt="License Preview"
                className="w-40 h-28 object-cover rounded-[12px] border-2 border-[#298E9E]"
              />
            ) : (
              <div
                onClick={() => document.getElementById("license").click()}
                className="border bg-[#FAF9F9] border-[#E5E5E5] cursor rounded-[16px] p-4 text-[#5F5F5F] text-[14px] w-full"
              >
                No License Uploaded
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              id="license"
              className="hidden"
              onChange={(e) => handleLicenseChange(e)}
            />
          </div>

          {/* GST Document */}
          <div className="flex flex-col gap-2">
            <label className="text-[14px] font-semibold">GST Document</label>
            {gstImage ? (
              <img
                src={gstImage}
                alt="GST Preview"
                className="w-40 h-28 object-cover rounded-[12px] border-2 border-[#298E9E]"
              />
            ) : (
              <div
                onClick={() => document.getElementById("gst").click()}
                className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[16px] p-4 text-[#5F5F5F] text-[14px] w-full"
              >
                No GST Document
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              id="gst"
              className="hidden"
              onChange={(e) => handleGstChange(e)}
            />
          </div>

          {/* Save Button */}
          <div>
            <button
              type="submit"
              className="w-full bg-[#298E9E] text-[#FFFFFF] text-[16px] font-medium py-3 rounded-[100px]"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
