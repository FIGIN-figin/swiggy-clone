import { Link } from "react-router-dom";

const Admindash = () => {
  return (
    <div className="myadmin">
    <div className="admin-container">
      <h1 className="admin-title">Admin Dashboard</h1>

      <ul className="admin-menu">
        <li><Link to="/admin/users" className="admin-link"> View users</Link></li>
        <li><Link to="/admin/restaurants" className="admin-link">Restaurants</Link></li>
        <li><Link to="/admin/foods" className="admin-link">Update foods</Link></li>
        <li><Link to="/admin/orders" className="admin-link">View orders</Link></li>
        <li><Link to="/admin/logout" className="admin-link logout">Logout</Link></li>
      </ul>
    </div>
    </div>
  );
};

export default Admindash;
