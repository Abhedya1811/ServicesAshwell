// 📁 src/Services/applianceService.js
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

// Default structure for form initialization
export const defaultAppliance = {
  applianceCategory: "",
  applianceName: "",
  applianceType: "",
};

// ✅ Validation helper
export const validateAppliance = (appliance) => {
  if (!appliance.applianceCategory) throw new Error("Appliance Category is required");
  if (!appliance.applianceName) throw new Error("Appliance Name is required");
  if (!appliance.applianceType) throw new Error("Appliance Type is required");
};

// ✅ API calls
export const getAllAppliances = async () => {
  const response = await axios.get(`${BASE_URL}/appliances/allAppliances`);
  return response.data || [];
};

export const addAppliance = async (appliance) => {
  validateAppliance(appliance);
  const response = await axios.post(`${BASE_URL}/appliances`, appliance, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data;
};

export const deleteAppliance = async (id) => {
  // assuming your backend has DELETE /appliances/{id}
  await axios.delete(`${BASE_URL}/appliances/${id}`);
  return true;
};
