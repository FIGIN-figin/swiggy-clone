import React from "react";


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* 1️⃣ Logo and Description */}
        <div className="footer-section">
          <h2 className="footer-logo">OMATO </h2>
          <p>
            Order food online from your favorite restaurants and get it
            delivered fast & fresh.
          </p>
        </div>

        {/* 2️⃣ Company */}
        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Team</a></li>
            <li><a href="#">OMATO</a></li>
          </ul>
        </div>

        {/* 3️⃣ Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <ul>
            <li><a href="#">Help & Support</a></li>
            <li><a href="#">Partner with Us</a></li>
            <li><a href="#">Ride with Us</a></li>
          </ul>
        </div>

        {/* 4️⃣ Legal */}
        <div className="footer-section">
          <h3>Legal</h3>
          <ul>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Refund & Cancellation</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Cookie Policy</a></li>
          </ul>
        </div>
      </div>

      {/* 5️⃣ Bottom Bar */}
      <div className="footer-bottom">
        <p>© 2025 OMATO Clone. All rights reserved.</p>
        <div className="footer-icons">
          <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" /></a>
          <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" /></a>
          <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Twitter" /></a>
          <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/3536/3536505.png" alt="LinkedIn" /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
