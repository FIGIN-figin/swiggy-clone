import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

const Payment = () => {
  const [user, setUser] = useState(null);
  const [order, setOrder] = useState(null);
  const [deliveryTime, setDeliveryTime] = useState("Today 6-8 PM");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const navigate=useNavigate()

  useEffect(() => {
    try {
      // Get logged-in user info
      const userData = localStorage.getItem("loggedUser");
      if (userData) setUser(JSON.parse(userData));

      // Get last order
      const orderData = localStorage.getItem("lastOrder");
      if (orderData) setOrder(JSON.parse(orderData));
    } catch (error) {
      console.error("Error loading data:", error);
    }
  }, []);

  if (!user) return <p>Please log in first!</p>;
  if (!order) return <p>Loading order details...</p>;

  const handlePlaceOrder = () => {
    // Save delivery time & payment method to last order
    const updatedOrder = { ...order, deliveryTime, paymentMethod };
    localStorage.setItem("lastOrder", JSON.stringify(updatedOrder));//the details in update order will store in last order key



    alert(`Order placed successfully`);
    navigate("/home")
  };

  return (
    <div style={{
      maxWidth: "550px",
      margin: "30px auto",
      padding: "25px",
      borderRadius: "12px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      backgroundColor: "#fff"
    }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Payment Summary</h1>

      <h3>Delivery Address</h3>
      <p>{user.address}</p>

      <h3>Items Ordered</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {order.items.map((item) => (
          <li key={item.id} style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
            {item.image && (
              <img
                src={item.image}
                alt={item.name}
                style={{ width: "60px", height: "60px", borderRadius: "8px", objectFit: "cover", marginRight: "10px" }}
              />
            )}
            <span>{item.name} - ₹{item.price} x {item.quantity || 1}</span>
          </li>
        ))}
      </ul>

      <h3>Total: ₹{order.total}</h3>

      <h3>Delivery Time</h3>
      <select
        value={deliveryTime}
        onChange={(e) => setDeliveryTime(e.target.value)}
        style={{ padding: "8px", width: "100%", marginBottom: "15px", borderRadius: "6px" }}
      >
        <option>Today 6-8 PM</option>
        <option>Tomorrow 10 AM - 12 PM</option>
        <option>Tomorrow 2-5 PM</option>
      </select>

      <h3>Payment Method</h3>
      <label style={{ display: "block", marginBottom: "10px" }}>
        <input
          type="radio"
          name="payment"
          value="COD"
          checked={paymentMethod === "COD"}
          onChange={(e) => setPaymentMethod(e.target.value)}
          style={{ marginRight: "8px" }}
        />
        Cash on Delivery
      </label>
      <label style={{ display: "block", marginBottom: "20px" }}>
        <input
          type="radio"
          name="payment"
          value="Online"
          checked={paymentMethod === "Online"}
          onChange={(e) => setPaymentMethod(e.target.value)}
          style={{ marginRight: "8px" }}
        />
        Online Payment
      </label>

      <button
        onClick={handlePlaceOrder}
        style={{
          padding: "12px 20px",
          width: "100%",
          borderRadius: "6px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Place Order
      </button>
    </div>
  );
};

export default Payment;
