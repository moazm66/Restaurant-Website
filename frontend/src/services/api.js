import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5080/api",
});

export const getMenu = async () => (await api.get("/products")).data;

export const createOrder = async (payload) => {
  const token = localStorage.getItem("accessToken");

  return (
    await api.post("/orders", payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
  ).data;
};

export const getMyOrders = async () => {
  const token = localStorage.getItem("accessToken");

  return (
    await api.get("/orders/my-orders", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
  ).data;
};
