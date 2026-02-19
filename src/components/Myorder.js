import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Order = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Safely read from localStorage
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    if (Array.isArray(savedOrders)) {
      setOrders(savedOrders);
    } else {
      setOrders([]);
    }
  }, []);
const Delete=(id)=>
{
      const updatedOrders = orders.filter((item) => item.id !== id);

  // Update React state
  setOrders(updatedOrders);

  localStorage.setItem("orders", JSON.stringify(updatedOrders));
}
  return (
    <div className="order-container">
      <h2>📦 Your Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-card">
            <h4>Order ID: {order.id}</h4>
            <p>Date: {order.date}</p>
            <p>Total: ₹{order.total}</p>
             <button
              className="delete"
              onClick={() => Delete(order.id)} // ✅ Fixed
            >
              Delete order
            </button>
            <ul>
              {/* ✅ Only map if items exist */}
              {(order.items || []).map((item, i) => (
                <li key={i}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "8px",
                      objectFit: "cover",
                      marginRight: "10px",
                    }}
                  />
                  {item.name} - ₹{item.price}

                </li>
              ))}
            </ul>
          </div>
        ))
      )}

      <Link to="/home">← Back to Home</Link>
    </div>
  );
};

export default Order;
