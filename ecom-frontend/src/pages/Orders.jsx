import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";


const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const res = await axiosInstance.get("/orders/my-orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="center">Loading orders...</p>;
  if (orders.length === 0)
    return <p className="center">No orders found</p>;

  return (
    <div className="orders-page">
      <h2 className="page-title">My Orders</h2>

      {orders.map((order) => (
        <div key={order.id} className="order-card">
          <div className="order-left">
            <h3>Order #{order.id}</h3>

            <span className={`status ${order.status.toLowerCase()}`}>
              {order.status}
            </span>

            <p>
              <b>Total:</b> ₹{order.totalAmount}
            </p>

            <p className="date">
              {new Date(order.orderDate).toLocaleString()}
            </p>
          </div>

          <div className="order-right">
            <button
              onClick={() => navigate(`/orders/${order.id}`)}
            >
              View Details
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;




