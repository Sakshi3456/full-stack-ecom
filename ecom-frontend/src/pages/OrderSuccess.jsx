
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";



const OrderSuccess = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!orderId) return;

    axiosInstance
      .get(`/orders/${orderId}`)
      .then((res) => setOrder(res.data))
      .catch(() => navigate("/orders"));
  }, [orderId, navigate]);

  if (!order) return <p className="loading">Loading order...</p>;

  return (
    <div className="success-wrapper">
      <div className="success-card">
        {/* CHECK ICON */}
        <div className="success-icon">✓</div>

        <h2>Thank you for your purchase</h2>
        <p className="success-sub">
          We’ve received your order and will ship it in 5–7 business days.
        </p>

        {/* ORDER SUMMARY */}
        <div className="summary-box">
          <h4>Order Summary</h4>

          {order.items.map((item) => (
            <div className="summary-item" key={item.id}>
              <div className="item-info">
                <p>{item.productName}</p>
                <small>Qty: {item.quantity}</small>
              </div>
              <span>₹{item.subtotal}</span>
            </div>
          ))}

          <div className="summary-total">
            <span>Total</span>
            <b>₹{order.totalAmount}</b>
          </div>
        </div>

        {/* META */}
        <div className="order-meta">
          <p>
            <b>Order ID:</b> #{order.id}
          </p>
          <p>
            <b>Payment:</b>{" "}
            {order.paymentMethod.replaceAll("_", " ")}
          </p>
        </div>

        {/* BUTTON */}
        <button
          className="back-home-btn"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;



