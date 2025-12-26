import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/appliance-subcategories";


export const defaultApplianceSubCategory = {
  applSubId: null,
  applId: "",
  customerId: null,
  applianceSubBrand: "",
  applianceSubModel: "",
  applianceSubSerialNumber: "",
  applianceSubWarrantyPeriod: "",
  applianceSubPurchaseDate: "",
  applianceSubPrice: 0.0,
  applianceSubStatus: "A", // Default Active
  applianceSubImage: null,
  applianceSubImageType: "",
  applianceSubImageFileName: "",
  applianceSubDescription: "",
};


export const validateApplianceSubCategory = (sub) => {
  if (!sub.applId) throw new Error("Parent Appliance ID is required");
  if (!sub.applianceSubBrand) throw new Error("Brand is required");
  if (!sub.applianceSubModel) throw new Error("Model is required");
  if (!sub.applianceSubSerialNumber) throw new Error("Serial Number is required");
  if (!sub.applianceSubPurchaseDate) throw new Error("Purchase Date is required");
  if (sub.applianceSubPrice === null || sub.applianceSubPrice < 0)
    throw new Error("Price must be a valid positive number");
};


export const getAllApplianceSubCategories = async () => {
  const response = await axios.get(`${BASE_URL}/all`);
  return response.data || [];
};


export const getSubCategoriesByApplianceId = async (applId) => {
  const response = await axios.get(`${BASE_URL}/applianceSubCategory/byAppliance/${applId}`);
  return response.data || [];
};


export const addApplianceSubCategory = async (subCategory) => {
  validateApplianceSubCategory(subCategory);

  const applianceData = {
    applId: subCategory.applId,
    applianceSubBrand: subCategory.applianceSubBrand || "",
    applianceSubModel: subCategory.applianceSubModel || "",
    applianceSubSerialNumber: subCategory.applianceSubSerialNumber || "",
    applianceSubPurchaseDate: subCategory.applianceSubPurchaseDate || "",
    applianceSubPrice: subCategory.applianceSubPrice || "",
    applianceSubDescription: subCategory.applianceSubDescription || "",

    // ✅ Base64 image + metadata
    applianceSubImage: subCategory.applianceSubImage,
    applianceSubImageFileName: subCategory.applianceSubImageFileName,
    applianceSubImageType: subCategory.applianceSubImageType,
  };

  const response = await axios.post(
    "http://localhost:8080/appliance-subcategories",
    applianceData,                    // ✅ JSON BODY
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};


/**
 * 🔹 Update Existing Subcategory
 */
export const updateApplianceSubCategory = async (applSubId, subCategory) => {
  validateApplianceSubCategory(subCategory);

  const response = await axios.put(`${BASE_URL}/applianceSubCategory/${applSubId}`, subCategory, {
    headers: { "Content-Type": "application/json" },
  });

  return response.data;
};

/**
 * 🔹 Delete Subcategory
 */
export const deleteApplianceSubCategory = async (applSubId) => {
  await axios.delete(`${BASE_URL}/applianceSubCategory/${applSubId}`);
  return true;
};
