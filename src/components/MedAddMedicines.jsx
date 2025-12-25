import React, { use, useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  addNewMedicines,
  getCategories,
  getMedicineById,
  updateMedicines,
  uploadFile,
} from "../../services/Admin/adminServices";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { ThreeDots } from "react-loader-spinner";

const MedAddMedicines = () => {
  const [previewImages, setPreviewImages] = useState([]);
  const [cateories, setCategories] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();
  const [uploading, setUploading] = useState(false);
  const [loading, setLaoding] = useState(false);
  // Handle file preview
  //  const handleFileSelect = (e, setFieldValue,currentFiles)=> {
  // const selected = Array.from(e.target.files);

  //   // Combine old + new uploads
  //   const combined = [...currentFiles, ...selected].slice(0, 5);

  //   // Set Formik file array
  //   setFieldValue("images", combined);

  //   // Preview all files
  //   const preview = combined.map((file) => URL.createObjectURL(file));
  //   setPreviewImages(preview);
  // };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  const [initialValues, setInitialValues] = useState({
    category: "",
    medicineName: "",
    prescriptionRequired: false,
    price: "",
    quantity: "",
    packingType: "",
    expiryDate: "",
    benefits: "",
    howToUse: "",
    images: [],
  });

  useEffect(() => {
    if (!id) return; // add mode

    const fetchData = async () => {
      try {
        setLaoding(true);
        const res = await getMedicineById(id);
        const med = res?.data;

        setPreviewImages(med.images); // show existing preview
        setInitialValues({
          category: med.category._id,
          medicineName: med.name,
          prescriptionRequired: med.isPrescriptionRequired,
          price: med.price,
          quantity: med.quantity,
          expiryDate: med.expireDate ? med.expireDate.split("T")[0] : "",
          benefits: med.benefits,
          howToUse: med.howToUse,
          images: med.images, // old URLs, not files
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLaoding(false);
      }
    };

    fetchData();
  }, [id]);

  const handleFileSelect = async (e, setFieldValue, currentUrls = []) => {
    if (uploading) return;
    const selectedFiles = Array.from(e.target.files);

    // limit: 5 uploads only
    if (currentUrls.length + selectedFiles.length > 5) {
      toast.success("Maximum 5 images allowed!");
      return;
    }
    setUploading(true);
    let updatedUrls = [...currentUrls]; // preserve old URLs

    for (let file of selectedFiles) {
      const formData = new FormData();
      formData.append("files", file);

      try {
        const res = await uploadFile(formData); // MUST await this
        const filePath = res?.data?.files?.[0]?.path;
        if (filePath) {
          updatedUrls.push(filePath); // push NEW uploaded URL
        }
      } catch (err) {
        toast.error(err?.response?.data?.message || "Error uploading file");
        console.error("Upload error:", err);
      }
    }
    // Update Formik with NEW + OLD URLs
    setFieldValue("images", updatedUrls);

    // Show previews on UI
    const previews = selectedFiles.map((file) => URL.createObjectURL(file));
    setPreviewImages((prev) => [...prev, ...previews]);
    setUploading(false);
  };
  // Yup validation
  const validationSchema = Yup.object({
    category: Yup.string().required("Category is required"),
    medicineName: Yup.string().required("Medicine name is required"),
    prescriptionRequired: Yup.boolean().required(),
    price: Yup.number()
      .required("Price is required")
      .min(1, "Price must be greater than 0"),
    quantity: Yup.string().required("Quantity is required"),
    packingType: Yup.string().required("Medicine type is required"),
    expiryDate: Yup.string().required("Expiry Date is required"),
    benefits: Yup.string().required("Benefits are required"),
    howToUse: Yup.string().required("How to use is required"),
    images: Yup.array().max(5, "Maximum 5 images allowed"),
  });

  const handleRemoveImage = (index, setFieldValue) => {
    const updatedPreview = [...previewImages];
    updatedPreview.splice(index, 1);
    setPreviewImages(updatedPreview);

    const updatedFormikImages = [...initialValues.images];
    updatedFormikImages.splice(index, 1);
    setFieldValue("images", updatedFormikImages);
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
    <div>
      <h1 className="text-3xl font-semibold text-gray-800 mb-6 margin  ">
        {id ? "Update Medicine" : "Add New Medicine"}
      </h1>

      <Formik
        initialValues={initialValues}
        enableReinitialize
        validationSchema={validationSchema}
        onSubmit={async (values, { resetForm }) => {
          const payload = {
            name: values.medicineName,
            category: values.category,
            price: values.price,
            quantity: values.quantity,
            packingType: values.packingType,
            expireDate: values.expiryDate,
            benefits: values.benefits,
            howToUse: values.howToUse,
            isPrescriptionRequired: values.prescriptionRequired,
            images: values.images,
          };
          try {
            if (id) {
              const up = {
                ...payload,
                medicineId: id,
              };
              await updateMedicines(up);
              toast.success("Medicine updated successfully!");
            } else {
              await addNewMedicines(payload);
              toast.success("Medicine added successfully!");
              resetForm();
            }

            resetForm();

            navigate("/medicines");
          } catch (error) {
            console.error("Error uploading files:", error);
          }
        }}
      >
        {({ setFieldValue, values }) => {
          return (
            <Form className="max-w-[90%] mx-auto bg-white shadow-xl rounded-xl p-8">
              {/* Top Section */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-bold mb-1">
                    Category
                  </label>
                  <Field
                    as="select"
                    name="category"
                    className="w-full p-3 rounded-full"
                    style={{ backgroundColor: "#E5E5E5" }}
                  >
                    <option value="">Select category</option>
                    {cateories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.name}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage
                    name="category"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-1">
                    Medicine Name
                  </label>
                  <Field
                    type="text"
                    name="medicineName"
                    placeholder="Medicine name"
                    className="w-full p-4 rounded-full placeholder:text-gray-500"
                    style={{ backgroundColor: "#E5E5E5" }}
                  />
                  <ErrorMessage
                    name="medicineName"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>

                {/* Prescription toggle */}
                <div>
                  <label className="block text-sm font-bold mb-1">
                    Prescription Required
                  </label>

                  <div
                    className="flex rounded-full"
                    style={{
                      backgroundColor: "white",
                      border: "2px solid #298E9E",
                    }}
                  >
                    <button
                      type="button"
                      className={`flex-1 py-4 rounded-full text-sm font-semibold ${
                        values.prescriptionRequired
                          ? "bg-green-600 text-white"
                          : "text-gray-600"
                      }`}
                      onClick={() =>
                        setFieldValue("prescriptionRequired", true)
                      }
                    >
                      Yes
                    </button>

                    <button
                      type="button"
                      className={`flex-1 py-4 rounded-full text-sm font-semibold ${
                        !values.prescriptionRequired
                          ? "bg-green-600 text-white"
                          : "text-gray-600"
                      }`}
                      onClick={() =>
                        setFieldValue("prescriptionRequired", false)
                      }
                    >
                      No
                    </button>
                  </div>

                  <ErrorMessage
                    name="prescriptionRequired"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div className="mb-8">
                <label className="block text-sm font-bold mb-2">
                  Image 1 : 1 (max 5)
                </label>

                <div
                  style={{ backgroundColor: "#E5E5E5" }}
                  className="rounded-xl p-20 text-center cursor-pointer transition"
                >
                  <input
                    type="file"
                    multiple
                    disabled={uploading}
                    accept="image/*"
                    onChange={(e) =>
                      handleFileSelect(e, setFieldValue, values.images)
                    }
                    className="hidden"
                    id="fileUpload"
                  />

                  {!uploading ? (
                    <label
                      htmlFor="fileUpload"
                      className="cursor-pointer text-gray-500 text-5xl"
                    >
                      +
                    </label>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-8 h-8 border-4 border-gray-300 border-t-[#298E9E] rounded-full animate-spin"></div>
                      <p className="text-gray-600 text-sm">Uploading...</p>
                    </div>
                  )}

                  {/* Preview */}
                  {/* {previewImages.length > 0 && (
                <div className="flex gap-4 flex-wrap mt-4 justify-center">
                  {previewImages.map((img, idx) => (
     <div key={idx} className="relative">
                    <img
         src={img.startsWith('http') ? img : `https://api.meds15.com${img}`}
                      alt=""
                      className="h-24 w-24 object-cover rounded-lg border"
                    />
                               <button
        type="button"
        onClick={() => handleRemoveImage(idx, setFieldValue)}
        className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
      >
        ×
      </button>
                    </div>
                  ))}
            
                </div>
              )} */}
                  {values.images?.length > 0 && (
                    <div className="flex gap-4 flex-wrap mt-4">
                      {values.images.map((img, idx) => {
                        const finalUrl =
                          typeof img === "string"
                            ? `https://api.meds15.com${img}` // API URL
                            : URL.createObjectURL(img); // local file

                        return (
                          <div key={idx} className="relative">
                            <img
                              src={finalUrl}
                              alt="preview"
                              className="h-24 w-24 rounded-lg object-cover border"
                            />

                            {/* Remove Image */}
                            <button
                              type="button"
                              className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 flex justify-center items-center text-sm"
                              onClick={() =>
                                handleRemoveImage(idx, setFieldValue)
                              }
                            >
                              ×
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <ErrorMessage
                  name="images"
                  component="p"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Middle Section */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-bold mb-1">Price</label>
                  <Field
                    type="number"
                    name="price"
                    placeholder="Price"
                    className="w-full p-3 rounded-full placeholder:text-gray-500"
                    style={{ backgroundColor: "#E5E5E5" }}
                  />
                  <ErrorMessage
                    name="price"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-1">
                    Quantity
                  </label>
                  <Field
                    type="text"
                    name="quantity"
                    placeholder="Quantity"
                    className="w-full p-3 rounded-full placeholder:text-gray-500"
                    style={{ backgroundColor: "#E5E5E5" }}
                  />
                  <ErrorMessage
                    name="quantity"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-1">
                    Expiry Date
                  </label>
                  <Field
                    type="date"
                    name="expiryDate"
                    className="w-full p-3 rounded-full"
                    style={{ backgroundColor: "#E5E5E5" }}
                  />
                  <ErrorMessage
                    name="expiryDate"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">
                    Medicine Type
                  </label>

                  <Field
                    as="select"
                    name="packingType"
                    className="w-full p-3 rounded-full"
                    style={{ backgroundColor: "#E5E5E5" }}
                  >
                    <option value="">Select Type</option>
                    <option value="strip">Strip</option>
                    <option value="bottle">Bottle</option>
                  </Field>

                  <ErrorMessage
                    name="packingType"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="grid md:grid-cols-2 gap-6 mb-10">
                <div>
                  <label className="block text-sm font-bold mb-2">
                    Benefits
                  </label>
                  <Field
                    as="textarea"
                    name="benefits"
                    placeholder="Write here..."
                    className="w-full p-4 rounded-lg h-32"
                    style={{ backgroundColor: "#E5E5E5" }}
                  />
                  <ErrorMessage
                    name="benefits"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">
                    How to Use
                  </label>
                  <Field
                    as="textarea"
                    name="howToUse"
                    placeholder="Write here..."
                    className="w-full p-4 rounded-lg h-32"
                    style={{ backgroundColor: "#E5E5E5" }}
                  />
                  <ErrorMessage
                    name="howToUse"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  type="reset"
                  className="w-1/2 p-4 border border-gray-400 rounded-full hover:bg-gray-100 transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="w-1/2 p-4 bg-[#298E9E] text-white rounded-full hover:bg-[#298E9E] transition"
                >
                  Submit
                </button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default MedAddMedicines;
