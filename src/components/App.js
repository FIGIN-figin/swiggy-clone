import { useState } from "react";
import {LOGO} from "../utils/constants";
import {Link} from "react-router-dom";
const App=()=>
{
    const[loginButton,setloginButton]=useState("Logout")
    return<header className="navbar">
      <div className="nav-left">
        <img className="nav-logo" src={LOGO} alt="Logo" />
      </div>

      <ul className="nav-menu">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/cart">Cart</Link></li>
        <li><Link to="/me">Me</Link></li>
      </ul>

      <div className="nav-right">
        
        <Link to="/login" className="login-btn">{loginButton}</Link>
      </div>
    </header>
}
export default App;