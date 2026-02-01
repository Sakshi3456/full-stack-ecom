import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";


const OrderDetails = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, [orderId]);

  const loadOrder = async () => {
    try {
      const res = await axiosInstance.get(`/orders/${orderId}`);
      setOrder(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading order...</p>;
  if (!order) return <p>Order not found</p>;

  return (
    <div className="order-details">
      <h2>Order #{order.id}</h2>

      <p>
        Status:{" "}
        <b className={`status ${order.status.toLowerCase()}`}>
          {order.status}
        </b>
      </p>

      <p>Total Amount: ₹{order.totalAmount}</p>
      <p>Payment Method: {order.paymentMethod}</p>

      <h3>Shipping Address</h3>
      <p>
        {order.shippingAddress}, {order.shippingCity},{" "}
        {order.shippingState} - {order.shippingZipCode},{" "}
        {order.shippingCountry}
      </p>
      <p>Phone: {order.phoneNumber}</p>

      <h3>Items</h3>

      {order.items.map((item) => (
        <div key={item.id} className="order-item">
          <img
            src={item.productImageUrl || "https://via.placeholder.com/100"}
            alt={item.productName}
          />

          <div>
            <h4>{item.productName}</h4>
            <p>Price: ₹{item.price}</p>
            <p>Quantity: {item.quantity}</p>
            <p>Subtotal: ₹{item.subtotal}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderDetails;

