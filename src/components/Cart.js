import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  // 🔹 Load cart items from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCart(savedCart);
  }, []);

  // 🔹 Remove all items
  const handleClearCart = () => {
    localStorage.removeItem("cartItems");//cartItems is just a string to store the cart data
    setCart([]);
  };

  // 🔹 Calculate total price
  const total = cart.reduce((sum, item) => sum + item.price, 0);
 
 const makePayment = () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Create a new order object
  const newOrder = {
    id: Date.now(),
    items: cart,
    total: cart.reduce((sum, item) => sum + item.price, 0),
    date: new Date().toLocaleString(),
  };

  // Get existing orders from localStorage
  const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];

  // Add new order
  const updatedOrders = [...existingOrders, newOrder];
  localStorage.setItem("orders", JSON.stringify(updatedOrders));

    localStorage.setItem("lastOrder", JSON.stringify(newOrder));

  // Clear cart
  localStorage.removeItem("cartItems");
  setCart([]);

  // alert("Your order has been placed successfully!");
  navigate("/payment")
};

  const myorder=()=>
  {     navigate("/order")
  }
 const removeItem = (id) => {
  // Filter out the item with the given id
  const updatedCart = cart.filter((item) => item.id !== id);

  // Update React state
  setCart(updatedCart);

  // Update localStorage
  localStorage.setItem("cartItems", JSON.stringify(updatedCart));
};

  return (
    <div className="cart-container">
      <h2>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in your cart.</p>
      ) : (
        <>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "10px",
                    objectFit: "cover",
                    marginRight: "10px",
                  }}
                />
                {item.name} -
                 ₹{item.price}
               <button className="remove" onClick={() => removeItem(item.id)}>Remove</button>
              </li>
            
            ))}
          </ul>

          <h3>Total: ₹{total}</h3>
          <button className="order-btn" onClick={makePayment}>Order now</button>
          <button className="clear-btn" onClick={handleClearCart}>Clear Cart</button>
        </>
      )}

      <br />
      <div className="back" >
      <Link to="/home">← Back</Link>
      <button className="order"onClick={myorder}>view order</button>
      </div>
    </div>
  );
};

export default Cart;
