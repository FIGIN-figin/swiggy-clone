import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

const RestaurantMenu = () => {
  const { resid } = useParams();
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  // 🔹 Fetch restaurant menu
  useEffect(() => {
    async function fetchMenu() {
      try {
        const res = await fetch(`http://localhost:9000/menus/${resid}`);
        if (!res.ok) throw new Error("Menu not found");

        const data = await res.json();
        setMenu(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchMenu();

    // Load existing cart (if any)
    const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCart(savedCart);
  }, [resid]);

  // 🔹 Add item to cart and save to localStorage
  const handleAddToCart = (item) => {
    const updatedCart = [...cart, item];
    setCart(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    alert(`${item.name} added to cart`);
  };

  // 🔹 Go to Cart page
  const handleViewCart = () => {
    navigate("/cart");
  };

  if (loading) return <h2>Loading menu...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="menu-container">
      <h2>Menu for {menu.name}</h2>

      {/* 🔸 View Cart Button */}
      <button
        onClick={handleViewCart}
        style={{
          backgroundColor: "#ff6600",
          color: "white",
          border: "none",
          padding: "8px 14px",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "10px",
        }}
      >
        View Cart ({cart.length})
      </button>

      {/* 🔸 Menu Items */}
      {menu.items && menu.items.length > 0 ? (
        <ul className="mymenu">
          {menu.items.map((item) => (
            <li key={item.id}>
              <span className="name">{item.name}</span>
              <span className="price">₹{item.price}</span>
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "12px",
                  objectFit: "cover",
                }}
              />
              <button onClick={() => handleAddToCart(item)}>Add</button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No items available</p>
      )}

      <Link to="/home"className="backto">← Back to Restaurants</Link>
    </div>
  );
};

export default RestaurantMenu;
