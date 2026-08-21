import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { MdDelete } from "react-icons/md";
import { FaCreditCard, FaPaypal, FaApple, FaGoogle } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import toast from "react-hot-toast";

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } =
    useCart();
  const [paymentMethod, setPaymentMethod] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />
        <section className="cartPage">
          <div className="emptyCart">
            <h1>Your Cart is Empty</h1>
            <p>Add some delicious dishes to get started!</p>
            <Link to="/menu">
              <button className="continueShoppingBtn">Continue Shopping</button>
            </Link>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <section className="cartPage">
        <div className="cartContainer">
          <div className="cartHeader">
            <h1>Shopping Cart</h1>
            <div className="cartTotal">
              <span className="totalLabel">Total:</span>
              <span className="totalAmount">${getTotalPrice().toFixed(2)}</span>
            </div>
          </div>

          <div className="cartContent">
            <div className="cartItems">
              {cartItems.map((item) => (
                <div className="cartItem" key={item.id}>
                  <img src={item.image} alt={item.title} />
                  <div className="itemDetails">
                    <h3>{item.title}</h3>
                    <p className="category">{item.category}</p>
                  </div>

                  <div className="quantityControl">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <div className="itemPrice">
                    <p>${((item.price || 0) * item.quantity).toFixed(2)}</p>
                  </div>

                  <button
                    className="deleteBtn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <MdDelete />
                  </button>
                </div>
              ))}
            </div>

            <div className="cartSummary">
              <h2>Order Summary</h2>
              <div className="summaryRow">
                <span>Subtotal:</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="summaryRow">
                <span>Delivery:</span>
                <span>$0.00</span>
              </div>
              <div className="summaryRow total">
                <span>Total:</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>

              <div className="paymentSection">
                <h3>Payment Method</h3>
                <div className="paymentOptions">
                  <div
                    className={`paymentOption ${paymentMethod === "card" ? "active" : ""}`}
                    onClick={() => setPaymentMethod("card")}
                  >
                    <FaCreditCard />
                    <span>Credit/Debit Card</span>
                  </div>
                  <div
                    className={`paymentOption ${paymentMethod === "paypal" ? "active" : ""}`}
                    onClick={() => setPaymentMethod("paypal")}
                  >
                    <FaPaypal />
                    <span>PayPal</span>
                  </div>
                  <div
                    className={`paymentOption ${paymentMethod === "apple" ? "active" : ""}`}
                    onClick={() => setPaymentMethod("apple")}
                  >
                    <FaApple />
                    <span>Apple Pay</span>
                  </div>
                  <div
                    className={`paymentOption ${paymentMethod === "google" ? "active" : ""}`}
                    onClick={() => setPaymentMethod("google")}
                  >
                    <FaGoogle />
                    <span>Google Pay</span>
                  </div>
                </div>
              </div>

              <button
                className="checkoutBtn"
                onClick={() => {
                  if (!paymentMethod) {
                    toast.error("Please select a payment method");
                    return;
                  }
                  setLoading(true);
                  setTimeout(() => {
                    toast.success(`Payment via ${paymentMethod} successful!`);
                    clearCart();
                    setLoading(false);
                    navigate("/success");
                  }, 2000);
                }}
                disabled={loading}
              >
                {loading ? "Processing Payment..." : "Pay Now"}
              </button>
              <button className="continueShopping" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Cart;
