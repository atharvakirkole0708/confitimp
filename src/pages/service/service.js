import axios from "axios";

const API_BASE_URL = "http://localhost:8080/project";


// Create a project
export const createProject = async (payload) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/createProject`, payload, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data; // The Project object returned by your backend
  } catch (error) {
    console.error("Error creating project:", error);
    throw error; // Re-throw so you can handle errors in your component
  }
};

// Get all customers
export const getAllCustomers = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/getAllCustomers`);
    return response.data;
  } catch (error) {
    console.error("Error fetching customers:", error);
    throw error;
  }
};

// Get all departments
export const getAllDepartments = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/getAllBusinessDivisions`);
    return response.data;
  } catch (error) {
    console.error("Error fetching departments:", error);
    throw error;
  }
};
