import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useState } from "react";

const Login = () => {
  const [username, usernameupdate] = useState("");
  const [password, passwordupdate] = useState("");

  const navigate = useNavigate();

  const proceedLogin = (e) => {
    e.preventDefault();

    if (!validate()) return; // ✅ stop login if invalid

    fetch(`http://localhost:7000/users?email=${username}&password=${password}`)
      .then((res) => res.json())
      .then((resp) => {
        if (resp.length > 0) {
          toast.success(`Welcome ${resp[0].name}`);
          console.log(resp);
          localStorage.setItem("loggedUser", JSON.stringify(resp[0]));
          navigate("/home");
          
        } else {
          toast.error("Invalid username or password ❌");
        }
      })
      .catch(() => toast.error("Server error, try again 😞"));
  };
 

  const validate = () => {
    let valid = true;

    if (!username) {
      toast.error("Please enter email");
      valid = false;
    }
    if (!password) {
      toast.error("Please enter password");
      valid = false;
    }

    return valid; // ✅ only true if both filled
  };

  return (
    <div className="login-container">
      <form onSubmit={proceedLogin} className="login-box">
        <div className="heading">
          <h1>LOGIN PAGE</h1>
        </div>

        <input
          value={username}
          onChange={(e) => usernameupdate(e.target.value)}
          type="email"
          placeholder="Email"
        />

        <input
          value={password}
          onChange={(e) => passwordupdate(e.target.value)}
          type="password"
          placeholder="Password"
        />

        <button type="submit" className="submit">LOGIN</button>

        <div className="reg">
          Not a member?
          <Link to="/register"><span> Sign up</span></Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
