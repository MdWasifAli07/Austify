import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const active = ({isActive}) => ({ color: isActive ? "var(--color-primary)" : "#9ef8c1ff" });

export default function Navbar(){
  const { user, logout } = useAuth();
  return (
    <header className="header">
      <div className="container nav">
        <div className="nav-left">
          <Link className="brand" to="/">AUSTify</Link>
          <NavLink style={active} to="/events">Events</NavLink>
          <NavLink style={active} to="/about">About</NavLink>
          <NavLink style={active} to="/contact">Contact</NavLink>
        </div>
        <div className="nav-right">
          {!user && (<>
            <NavLink style={active} to="/login">Login</NavLink>
            <Link className="btn btn-primary" to="/signup">Signup</Link>
          </>)}
          {user?.role === "student" && (<>
            <NavLink style={active} to="/student/dashboard">Student Dashboard</NavLink>
            <button className="btn" onClick={logout}>Logout</button>
          </>)}
          {user?.role === "admin" && (<>
            <NavLink style={active} to="/admin/dashboard">Admin Dashboard</NavLink>
            <button className="btn" onClick={logout}>Logout</button>
          </>)}
        </div>
      </div>
    </header>
  );
}
