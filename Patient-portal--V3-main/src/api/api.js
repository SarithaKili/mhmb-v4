import axios from "axios";

const API_BASE = "http://13.51.161.232:8000";

export const apiPost = async (endpoint, data, auth = false) => {
  console.log("apiPost: Sending to", endpoint, "with data:", data);
  const headers = {
    "Content-Type": "application/json",
  };

  if (auth) {
    const token = localStorage.getItem("authToken");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });

  const responseData = await response.json();
  console.log("apiPost: Response:", response.status, responseData); 

  if (!response.ok) {
    const error = new Error("API error");
    error.status = response.status;
    error.detail = responseData.detail || responseData.message || responseData;
    throw error;
  }

  return responseData;
};
