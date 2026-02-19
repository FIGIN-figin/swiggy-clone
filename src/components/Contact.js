import React from "react";

const Contact = () => {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>

      <p>If you have any questions, feedback, or support requests, feel free to contact us.</p>

      <div className="contact-box">
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Message" rows="4" required></textarea>
          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <h3>Reach Us At</h3>
          <p>📞 +91 98765 43210</p>
          <p>📧 support@omato.com</p>
          <p>📍 Kochi, Kerala</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
