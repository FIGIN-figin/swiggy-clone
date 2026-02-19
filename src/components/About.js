import React from "react";


const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About OMATO</h1>
        <p>Your food, delivered fast & fresh with a touch of fun! 🤡🍔</p>
      </div>

      <div className="about-content">
        <h2>Why Choose Us?</h2>
        <div className="features">
          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png" alt="Fast Delivery" />
            <h3>Super Fast Delivery</h3>
            <p>We deliver food in record time so your cravings never wait.</p>
          </div>

          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/1046/1046857.png" alt="Best Restaurants" />
            <h3>Top Restaurants</h3>
            <p>Order from the best hotels and food outlets around you.</p>
          </div>

          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/1046/1046741.png" alt="Fresh Food" />
            <h3>Fresh & Hot Food</h3>
            <p>We make sure every meal is delivered fresh, hot, and tasty.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
