import api from "./api";

// CUSTOMER

export const getCustomerProfile = async () => {
  const response = await api.get("/customer/profile");
  return response.data;
};

export const updateCustomerProfile = async (data) => {
  const response = await api.put("/customer/profile", data);
  return response.data;
};

// VENDOR

export const getVendorProfile = async () => {
  const response = await api.get("/vendor/profile");
  return response.data;
};

export const updateVendorProfile = async (data) => {
  const response = await api.put("/vendor/profile", data);
  return response.data;
};