import { Outlet, NavLink, Link } from "react-router-dom";

export default function AdminLayout(){
  return (
    <>
      <header className="admin-header">
        <div className="container admin-nav">
          <div className="left">
            <Link to="/" className="brand">AUSTify Admin</Link>
            <nav className="tabs">
              <NavLink to="/admin/dashboard"   className={({isActive}) => `tab${isActive ? ' active' : ''}`}>Dashboard</NavLink>
              <NavLink to="/admin/events"      className={({isActive}) => `tab${isActive ? ' active' : ''}`}>Manage Events</NavLink>
              <NavLink to="/admin/events/new"  className={({isActive}) => `tab${isActive ? ' active' : ''}`}>Create Event</NavLink>
              <NavLink to="/admin/attendees"   className={({isActive}) => `tab${isActive ? ' active' : ''}`}>Attendees</NavLink>
              <NavLink to="/admin/analytics"   className={({isActive}) => `tab${isActive ? ' active' : ''}`}>Analytics</NavLink>
              <NavLink to="/admin/settings"    className={({isActive}) => `tab${isActive ? ' active' : ''}`}>Settings</NavLink>
            </nav>
          </div>
          <div className="right">
            <Link to="/login" className="btn">Logout</Link>
          </div>
        </div>
      </header>

      <main className="admin-main">
        <Outlet />
      </main>
    </>
  );
}
