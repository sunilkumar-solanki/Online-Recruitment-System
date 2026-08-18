import { NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { clearSession } from "../../data/api";
function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const storedUser = localStorage.getItem("loggedInUser");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const isAdmin = user?.role === "Admin";
  const isJobsActive = location.pathname.startsWith("/applicant/job");
  function handleLogout() {
    clearSession();
    navigate("/");
  }
  return (
    <nav className="applicant-navbar">
      <div className="applicant-logo">
        <h1>
          Hire<span>Hub</span>
        </h1>
        <p>
          <span>Find</span> Apply <span>Grow</span>
        </p>
      </div>
      <div className="applicant-nav-links">
        {isAdmin ? (
          <>
            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/admin/jobs"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Jobs
            </NavLink>

            <NavLink
              to="/admin/applications"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Applications
            </NavLink>

            <NavLink
              to="/admin/applicants"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Applicants
            </NavLink>
          </>
        ) : (
          <>
            <NavLink
              to="/applicant/jobs"
              className={isJobsActive ? "active" : ""}
            >
              Jobs
            </NavLink>

            <NavLink
              to="/applicant/applications"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              My Applications
            </NavLink>
          </>
        )}
        <div className="navbar-actions">
          <div className="navbar-user">
            <div className="user-avatar">
              {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>

            <div className="user-info">
              <span className="user-name">{user?.name || "User"}</span>

              <span className="user-role">{user?.role || "Applicant"}</span>
            </div>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;
