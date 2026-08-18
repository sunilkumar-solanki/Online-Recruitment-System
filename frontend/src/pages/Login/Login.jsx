import { useNavigate } from "react-router-dom";
import "./Login.css";
import { Briefcase, Users, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (!storedUser) {
      return;
    }
    const user = JSON.parse(storedUser);
    if (user.role === "Admin") {
      navigate("/admin/dashboard", { replace: true });
    } else if (user.role === "Applicant") {
      navigate("/applicant/jobs", { replace: true });
    }
  }, [navigate]);
  function handleLogin(event) {
    event.preventDefault();
    let user = null;
    if (email === "applicant@hirehub.com" && password === "applicant123") {
      user = {
        name: "Sunil",
        role: "Applicant",
        email: email,
      };
    } else if (email === "admin@hirehub.com" && password === "admin123") {
      user = {
        name: "Admin",
        role: "Admin",
        email: email,
      };
    } else {
      setError("Invalid email or password.");
      return;
    }
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    if (user.role === "Admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/applicant/jobs");
    }
  }
  return (
    <div className="login-page">
      <div className="login-left-part">
        <div className="main-heading">
          <h1>
            Hire<span>Hub</span>
          </h1>
          <p>
            <span>Find</span> Apply <span>Grow</span>
          </p>
        </div>

        <h2 className="sub-main-heading">
          Find the right job
          <br />
          <span>for your future</span>
        </h2>

        <p className="sub-main-heading-content">
          Explore thousands of job opportunities
          <br />
          and take the next step in your career.
        </p>

        <div className="feature">
          <div className="feature-detail">
            <Briefcase className="feature-deatil-icon" />
            <div>
              <h3>Verified Job Listings</h3>
              <p>100% verified and genuine job opportunities.</p>
            </div>
          </div>
          <div className="feature-detail">
            <Users className="feature-deatil-icon" />
            <div>
              <h3>Easy Application</h3>
              <p>Apply in just a few clicks and track your application.</p>
            </div>
          </div>
          <div className="feature-detail">
            <ShieldCheck className="feature-deatil-icon" />
            <div>
              <h3>Secure & Reliable</h3>
              <p>Your data is safe with us. We care about your privacy.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="login-right-part">
        <div className="login-box">
          <h2>Welcome Back!</h2>
          <p className="login-box-subtitle">
            Login to your account to continue
          </p>
          <form onSubmit={handleLogin}>
            <label htmlFor="">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <label htmlFor="">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <a href="" className="login-box-forgot-pass">
              Forgot Password?
            </a>
            {error && <p className="login-error">{error}</p>}
            <button type="submit" className="login-button">
              Login
            </button>
            <p className="register-text">
              Don't have an account? <a href="">Register here</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
