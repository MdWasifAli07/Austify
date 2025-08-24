import { Outlet, NavLink, Link } from "react-router-dom";

export default function StudentLayout(){
  return (
    <>
      <header className="student-header">
        <div className="container student-nav">
          <div className="left">
            <Link to="/" className="brand">AUSTify</Link>
            <nav className="tabs">
              <NavLink to="/student/dashboard"     className={({isActive}) => `tab${isActive ? ' active' : ''}`}>Dashboard</NavLink>
              <NavLink to="/student/my-events"     className={({isActive}) => `tab${isActive ? ' active' : ''}`}>My Events</NavLink>
              <NavLink to="/student/certificates"  className={({isActive}) => `tab${isActive ? ' active' : ''}`}>Certificates</NavLink>
              <NavLink to="/student/profile"       className={({isActive}) => `tab${isActive ? ' active' : ''}`}>Profile</NavLink>
              <NavLink to="/student/notifications" className={({isActive}) => `tab${isActive ? ' active' : ''}`}>Notifications</NavLink>
              <NavLink to="/student/settings"      className={({isActive}) => `tab${isActive ? ' active' : ''}`}>Settings</NavLink>
            </nav>
          </div>
          <div className="right">
            <Link to="/login" className="btn">Logout</Link>
          </div>
        </div>
      </header>

      <main className="student-main">
        <Outlet />
      </main>
    </>
  );
}
