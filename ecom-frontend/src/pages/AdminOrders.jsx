import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";


const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    axiosInstance
      .get("/orders/admin/all")
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err));
  };

  const updateStatus = (orderId, status) => {
    axiosInstance
      .put(`/orders/admin/${orderId}/status`, { status })
      .then(loadOrders);
  };

  if (orders.length === 0) {
    return <p style={{ padding: 20 }}>No orders found</p>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin – Order Management</h2>

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: "1px solid #ccc",
            padding: 15,
            marginBottom: 20,
            borderRadius: 8,
            background: "#fff",
          }}
        >
          {/* ORDER HEADER */}
          <h3>Order #{order.id}</h3>

          <p>
            <b>User ID:</b> {order.userId}
          </p>

          <p>
            <b>Status:</b>{" "}
            <select
              value={order.status}
              onChange={(e) =>
                updateStatus(order.id, e.target.value)
              }
            >
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </p>

          <p>
            <b>Total:</b> ₹{order.totalAmount}
          </p>

          {/* SHIPPING INFO */}
          <p>
            <b>Shipping:</b>{" "}
            {order.shippingAddress}, {order.shippingCity},{" "}
            {order.shippingState} - {order.shippingZipCode}
          </p>

          <p>
            <b>Phone:</b> {order.phoneNumber}
          </p>

          {/* ITEMS */}
          <h4>Items</h4>
          {order.items.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 8,
              }}
            >
              <img
                src={
                  item.productImageUrl ||
                  "https://via.placeholder.com/50"
                }
                alt={item.productName}
                width="50"
              />
              <div>
                <p style={{ margin: 0 }}>
                  {item.productName}
                </p>
                <small>
                  Qty: {item.quantity} × ₹{item.price} = ₹
                  {item.subtotal}
                </small>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default AdminOrders;




