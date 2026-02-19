import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
    address: "",
    country: "",
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validation
    if (
      !user.name ||
      !user.email ||
      !user.password ||
      !user.phone ||
      !user.gender ||
      !user.address ||
      !user.country
    ) {
      setMsg("⚠ Please fill all fields");
      return;
    }

    // ✅ Send to JSON Server
    fetch("http://localhost:7000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    })
   
      .then(() => {
        setMsg("✅ Registered Successfully!");
        setTimeout(() => navigate("/login"), 1500);
      })
      .catch(() => setMsg("❌ Registration Failed"));
  };

  return (
    <div className="reg-container">
      <form className="reg-box" onSubmit={handleSubmit}>
        <h2>Register</h2>

        {msg && <p className="msg">{msg}</p>}

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
        />

        <select name="gender" onChange={handleChange}>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <input
          type="text"
          name="address"
          placeholder="Address"
          onChange={handleChange}
        />

        <select name="country" onChange={handleChange}>
          <option value="">Select Country</option>
          <option>India</option>
          <option>USA</option>
          <option>UK</option>
        </select>

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
