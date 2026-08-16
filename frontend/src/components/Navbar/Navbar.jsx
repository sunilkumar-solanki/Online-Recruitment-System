import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";
function Navbar() {
  const navigate = useNavigate();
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
          className={({ isActive }) => (isActive ? "active" : "")}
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
