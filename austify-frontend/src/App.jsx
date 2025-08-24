import { Routes, Route } from "react-router-dom";

/* Layouts */
import PublicLayout from "./layouts/PublicLayout";
import StudentLayout from "./layouts/StudentLayout";
import AdminLayout from "./layouts/AdminLayout";

/* Public pages */
import Home from "./pages/public/Home";
import AllEvents from "./pages/public/AllEvents";
import EventDetails from "./pages/public/EventDetails";
import Login from "./pages/public/Login";
import Signup from "./pages/public/Signup";
import About from "./pages/public/About";
import Contact from "./pages/public/Contact"; // NOTE: 'pages' is lowercase

/* Student pages */
import StudentDashboard from "./pages/student/Dashboard";
import StudentMyEvents from "./pages/student/MyEvents";
import StudentCertificates from "./pages/student/Certificates";
import StudentProfile from "./pages/student/Profile";
import StudentNotifications from "./pages/student/Notifications";
import StudentSettings from "./pages/student/Settings";

/* Admin pages */
import AdminDashboard from "./pages/admin/Dashboard";
import AdminCreateEvent from "./pages/admin/CreateEvent";
import AdminEditEvent from "./pages/admin/EditEvent";
import AdminManageEvents from "./pages/admin/ManageEvents";
import AdminAttendees from "./pages/admin/Attendees";
import AdminAnalytics from "./pages/admin/Analytics";
import AdminSettings from "./pages/admin/Settings";

/* Guards */
import { PrivateRoute, RoleGuard } from "./utils/guards";

/* Fallback */
const NotFound = () => (
  <section className="section">
    <div className="container"><h2>Oops! Page Not Found</h2></div>
  </section>
);

export default function App() {
  return (
    <Routes>
      {/* ---------- Public Area (has Public navbar) ---------- */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<AllEvents />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* 404 for any unknown public path */}
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* ---------- Student Area (NO Public navbar) ---------- */}
      <Route element={<PrivateRoute />}>
        <Route element={<RoleGuard allowed={['student']} />}>
          <Route element={<StudentLayout />}>
            <Route path="/student/dashboard"     element={<StudentDashboard />} />
            <Route path="/student/my-events"     element={<StudentMyEvents />} />
            <Route path="/student/certificates"  element={<StudentCertificates />} />
            <Route path="/student/profile"       element={<StudentProfile />} />
            <Route path="/student/notifications" element={<StudentNotifications />} />
            <Route path="/student/settings"      element={<StudentSettings />} />
          </Route>
        </Route>
      </Route>

      {/* ---------- Admin Area (NO Public navbar) ---------- */}
      <Route element={<PrivateRoute />}>
        <Route element={<RoleGuard allowed={['admin']} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard"        element={<AdminDashboard />} />
            <Route path="/admin/events"           element={<AdminManageEvents />} />
            <Route path="/admin/events/new"       element={<AdminCreateEvent />} />
            <Route path="/admin/events/:id/edit"  element={<AdminEditEvent />} />
            <Route path="/admin/attendees"        element={<AdminAttendees />} />
            <Route path="/admin/analytics"        element={<AdminAnalytics />} />
            <Route path="/admin/settings"         element={<AdminSettings />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}
