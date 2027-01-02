
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const sendContactMessage = async (formData) => {
  const response = await axios.post(
    `${API_URL}/api/contact`,
    formData
  );

  return response.data;
};
