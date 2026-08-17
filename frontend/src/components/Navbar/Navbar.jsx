import { NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";
function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isJobsActive = location.pathname.startsWith("/applicant/job");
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

        <button className="logout-button" onClick={() => navigate("/")}>
          Logout
        </button>
      </div>
    </nav>
  );
}
export default Navbar;
