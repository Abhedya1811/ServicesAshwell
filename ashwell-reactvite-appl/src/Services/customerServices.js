import axios from "axios";
import api from "./api";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";


export const defaultCustomer = {
  customerFirstName: "",
  customerLastName: "",
  customerGender: "",
  customerDob: "",
  customerAge: "",
  customerEmail: "",
  customerPhone: "",
};

export const defaultUser = {
  customerId: "",
  userFirstName: "",
  userLastName: "",
  userGender: "",
  userEmail: "",
  userPassword: "",
  userRole: "C",
  userStatus: "A",
};

// ✅ Validators
const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
const phoneRegex = /^[0-9]{10}$/;

export const validateCustomer = (customer) => {
  if (!customer.customerEmail || !emailRegex.test(customer.customerEmail)) {
    throw new Error("Please enter a valid email address");
  }
  if (!customer.customerPhone || !phoneRegex.test(customer.customerPhone)) {
    throw new Error("Please enter a valid 10-digit phone number");
  }
};

// ✅ API calls
export const saveCustomer = async (customer) => {
  validateCustomer(customer);
  const response = await api.post(`${BASE_URL}/customers`, customer);
  return response.data;
};
export const getCustomerById = async (id) => {
  const response = await axios.get(`${BASE_URL}/customers/${id}`);
  return response.data;
};


export const saveUser = async (user) => {
  const response = await axios.post(`${BASE_URL}/users`, user);
  return response.data;
};
