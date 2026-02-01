import axiosInstance from "./axiosInstance";

// USER – create order
export const createOrder = (orderData) => {
  return axiosInstance.post("/orders", orderData);
};

// USER – get my orders
export const getMyOrders = () => {
  return axiosInstance.get("/orders/my-orders");
};

// USER – cancel order
export const cancelOrder = (orderId) => {
  return axiosInstance.put(`/orders/${orderId}/cancel`);
};

// ADMIN – get all orders
export const getAllOrdersAdmin = () => {
  return axiosInstance.get("/orders/admin/all");
};

// ADMIN – update order status
export const updateOrderStatus = (orderId, status) => {
  return axiosInstance.put(`/orders/admin/${orderId}/status`, {
    status,
  });
};

