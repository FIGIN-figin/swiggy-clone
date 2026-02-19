import { Link, useNavigate } from "react-router-dom";
import img1 from "./assets/res1.jpg"
import img2 from "./assets/res2.jpg"
import img3 from "./assets/res3.jpg"


const Index = () => {
const navigate=useNavigate()
const admindash=()=>
{
    navigate("/admlogin")
}
  return (
    <>   
     <div className="adm">
      <button type="submit"onClick={admindash}>Admin login</button>
     </div>
      <div className="hero">  
        <div className="overlay">
          <h1 className="hero-title">Order Food From Your Favourite Restaurants</h1>
          <p className="hero-sub">Delicious meals, doorstep delivery 🚚</p>

          <Link to="/login" className="hero-btn">
            See all restaurants →
          </Link>
        </div>
      </div>

      
      <div className="section">
        <h2>Popular Restaurants</h2>
        <div className="card-container">
          <Link to="/login" className="card">
            <img src="https://images.dominos.co.in/new_veg_extravaganza.jpg" alt="Biriyani House" />
            <h4>Biriyani House</h4>
            <p>⭐⭐⭐⭐☆</p>
             <p>💰300 for two</p>
            <p>📍Kakkanad</p>
          </Link>

          <Link to="/login" className="card">
            <img src="https://images.dominos.co.in/farmhouse.png" alt="Pizza Plaza" />
            <h4>Pizza Plaza</h4>
            <p>⭐⭐⭐⭐⭐</p>
             <p>💰250 for two</p>
            <p>📍Vtyila</p>
          </Link>

          <Link to="/login" className="card">
            <img src="https://images.dominos.co.in/new_margherita_2502.jpg" alt="Burger Corner" />
            <h4>Burger Corner</h4>
            <p>⭐⭐⭐⭐☆</p>
            <p>💰200 for two</p>
            <p>📍Kadavanthara</p>
          </Link>
        </div>
      </div>
     <div className="offer"> 
         <h1>GET 50% OFF ON FIRST ORDER🍔🍔🍔</h1>
      <div className="area">
  <Link to="/login" className="box">Online Delivery in kochi</Link>
  <Link to="/login" className="box">Online Delivery in banglore</Link>
  <Link to="/login" className="box">Online Delivery in alappey</Link>
  <Link to="/login" className="box">Online Delivery in kottayam</Link>
  <Link to="/login" className="box">Online Delivery in chandigarh</Link>
  <Link to="/login" className="box">Online Delivery in trissur</Link>
  <Link to="/login" className="box">Online Delivery</Link>
  <Link to="/login" className="box">Online Delivery</Link>
  <Link to="/login" className="box">Online Delivery</Link>
    <Link to="/login" className="box">Online Delivery</Link>
  <Link to="/login" className="box">Online Delivery</Link>
  <Link to="/login" className="box">Online Delivery</Link>
  <Link to="/login" className="box">Online Delivery</Link>
  <Link to="/login" className="box">Online Delivery</Link>
  <Link to="/login" className="box">Online Delivery</Link>
  <Link to="/login" className="box">Online Delivery</Link>
</div>

              
     </div>
     
      <footer className="footer">
        <h3>OMATO FOOD DELIVERY</h3>
        <p>© 2025 All Rights Reserved</p>

        <div className="footer-links">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/contact">Contact Us</Link>
          
        </div>
      </footer>
    </>
  );
};

export default Index;
