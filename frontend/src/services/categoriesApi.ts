import api from "./api";

export const fetchCategories = async () => {
  try {
    const response = await api.get("api/categories/");
    console.log("Raw API Response:", response.data);
    return response;
  } catch (error) {
    console.error(
      "Error fetching tasks:",
      error.response?.data || error.message
    );
    throw error;
  }
};