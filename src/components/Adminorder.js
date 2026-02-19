import React, { useEffect, useState } from "react";

const AdminOrder = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:7000/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error("Error loading orders:", err));
  }, []);

  const updateStatus = (id, newStatus) => {
    const orderToUpdate = orders.find((order) => order.id === id);
    if (!orderToUpdate) return;

    const updatedOrder = { ...orderToUpdate, status: newStatus };

    fetch(`http://localhost:7000/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedOrder),
    })
      .then(() => {
        setOrders(
          orders.map((order) =>
            order.id === id ? updatedOrder : order
          )
        );
      })
      .catch((err) => console.error("Update error:", err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📋 Admin - All Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            style={{
              border: "1px solid #ddd",
              padding: "12px",
              borderRadius: "8px",
              marginBottom: "15px",
            }}
          >
            <h3>Order #{order.id}</h3>
            <p><strong>Customer:</strong> {order.username}</p>
            <p><strong>Total:</strong> ₹{order.total}</p>
            <p><strong>Status:</strong> {order.status}</p>

            <ul>
              {(order.items || []).map((item, index) => (
                <li key={index}>
                  {item.name} — ₹{item.price}
                </li>
              ))}
            </ul>

            <div>
              <button
                style={{ marginRight: "10px", background: "orange", padding: "5px 10px" }}
                onClick={() => updateStatus(order.id, "Processing")}
              >
                Processing
              </button>
              <button
                style={{ marginRight: "10px", background: "blue", color: "white", padding: "5px 10px" }}
                onClick={() => updateStatus(order.id, "Out for Delivery")}
              >
                Out for Delivery
              </button>
              <button
                style={{ background: "green", color: "white", padding: "5px 10px" }}
                onClick={() => updateStatus(order.id, "Delivered")}
              >
                Delivered
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminOrder;
