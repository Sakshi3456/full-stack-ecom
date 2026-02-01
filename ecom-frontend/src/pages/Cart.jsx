import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";


const Cart = () => {
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    const res = await axiosInstance.get("/cart");
    setCart(res.data);
  };

  const updateQty = async (id, qty) => {
    if (qty < 1) return;
    await axiosInstance.put(`/cart/items/${id}`, { quantity: qty });
    loadCart();
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removeItem = async (id) => {
    await axiosInstance.delete(`/cart/items/${id}`);
    loadCart();
    window.dispatchEvent(new Event("cartUpdated"));
  };

  if (!cart || cart.items.length === 0)
    return <h3 className="empty-cart">Your cart is empty</h3>;

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>

      <div className="cart-layout">
        {/* LEFT */}
        <div className="cart-table">
          <div className="cart-header">
            <span>Product</span>
            <span>Price</span>
            <span>Quantity</span>
            <span>Total</span>
          </div>

          {cart.items.map((item) => (
            <div key={item.id} className="cart-row">
              <div className="product">
                <img
                  src={item.productImageUrl || "https://via.placeholder.com/80"}
                  alt={item.productName}
                />
                <div>
                  <p>{item.productName}</p>
                  <button onClick={() => removeItem(item.id)}>
                    Remove
                  </button>
                </div>
              </div>

              <span>₹{item.price}</span>

              <div className="qty">
                <button onClick={() => updateQty(item.id, item.quantity - 1)}>
                  −
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQty(item.id, item.quantity + 1)}>
                  +
                </button>
              </div>

              <span>₹{item.subtotal}</span>
            </div>
          ))}
        </div>

        {/* RIGHT */}
        <div className="cart-summary">
          <h3>Summary</h3>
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
          <button onClick={() => navigate("/checkout")}>
             Go to Checkout
          </button>
          
        </div>
      </div>
    </div>
  );
};

export default Cart;




