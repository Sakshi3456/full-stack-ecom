import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createOrder } from "../api/orderApi";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";

const Checkout = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);

  const [form, setForm] = useState({
    shippingAddress: "",
    shippingCity: "",
    shippingState: "",
    shippingZipCode: "",
    shippingCountry: "India",
    phoneNumber: "",
    paymentMethod: "CASH_ON_DELIVERY",
  });

  useEffect(() => {
    axiosInstance.get("/cart").then((res) => setCart(res.data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeOrder = async () => {
    try {
      const res = await createOrder(form);
      navigate(`/order-success/${res.data.id}`);
    } catch (err) {
      console.error(err);
      toast.error("Order failed");
    }
  };

  if (!cart) return <p className="loading">Loading checkout...</p>;

  return (
    <div className="checkout-page">
      <h1 className="checkout-title">CHECKOUT</h1>

      <div className="checkout-layout">
        {/* LEFT */}
        <div className="checkout-left">
          <h3 className="section-title">1. DELIVERY OPTIONS</h3>

          <div className="address-form">
            <input placeholder="Full Address" name="shippingAddress" onChange={handleChange} />
            <div className="two-col">
              <input placeholder="City" name="shippingCity" onChange={handleChange} />
              <input placeholder="State" name="shippingState" onChange={handleChange} />
            </div>

            <div className="two-col">
              <input placeholder="Zip Code" name="shippingZipCode" onChange={handleChange} />
              <input placeholder="Phone Number" name="phoneNumber" onChange={handleChange} />
            </div>
          </div>

          <h3 className="section-title">2. PAYMENT</h3>

          <div className="payment-box">
            <label>
              <input
                type="radio"
                value="CASH_ON_DELIVERY"
                checked={form.paymentMethod === "CASH_ON_DELIVERY"}
                onChange={handleChange}
                name="paymentMethod"
              />
              Cash on Delivery
            </label>

            <label>
              <input
                type="radio"
                value="ONLINE"
                checked={form.paymentMethod === "ONLINE"}
                onChange={handleChange}
                name="paymentMethod"
              />
              Online Payment
            </label>
          </div>

          <button className="place-order-btn" onClick={placeOrder}>
            SAVE & CONTINUE
          </button>
        </div>

        {/* RIGHT */}
        <div className="checkout-right">
          <h3 className="bag-title">IN YOUR BAG</h3>

          {cart.items.map((item) => (
            <div className="bag-item" key={item.id}>
              <img
                src={item.productImageUrl || "https://via.placeholder.com/80"}
                alt={item.productName}
              />
              <div>
                <p>{item.productName}</p>
                <small>Qty: {item.quantity}</small>
              </div>
              <span>₹{item.subtotal}</span>
            </div>
          ))}

          <div className="price-summary">
            <div>
              <span>Subtotal</span>
              <span>₹{cart.totalPrice}</span>
            </div>
            <div>
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="total">
              <span>Total</span>
              <span>₹{cart.totalPrice}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

