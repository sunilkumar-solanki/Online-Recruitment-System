import { useEffect, useState } from "react";
import Navbar from "../../../components/Navbar/Navbar";
import { api } from "../../../data/api";
import "./Dashboard.css";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    async function loadDashboard() {
      try {
        const result = await api("/admin/dashboard");
        setDashboard(result.dashboard);
      } catch (err) {
        setError(err.message);
      }
    }
    loadDashboard();
  }, []);
  if (error) {
    return (
      <div className="admin-dashboard">
        <Navbar />
        <div className="dashboard-content">
          <p className="login-error">{error}</p>
        </div>
      </div>
    );
  }
  if (!dashboard) {
    return (
      <div className="admin-dashboard">
        <Navbar />
        <div className="dashboard-content">
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="admin-dashboard">
      <Navbar />
      <div className="dashboard-content">
        <div className="dashboard-heading">
          <h2>Admin Dashboard</h2>
          <p>Manage jobs, applications and applicants.</p>
        </div>
        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>Total Jobs</h3>
            <p>{dashboard.totalJobs}</p>
          </div>
          <div className="stat-card">
            <h3>Applications</h3>
            <p>{dashboard.totalApplications}</p>
          </div>
          <div className="stat-card">
            <h3>Applicants</h3>
            <p>{dashboard.totalApplicants}</p>
          </div>
        </div>
        <div className="recent-applications">
          <h2>Recent Applications</h2>
          <div className="application-table">
            <div className="table-header">
              <span>Applicant</span>
              <span>Job</span>
              <span>Status</span>
            </div>
            {dashboard.recentApplications &&
            dashboard.recentApplications.length > 0 ? (
              dashboard.recentApplications.map((application) => (
                <div className="table-row" key={application.id}>
                  <span>
                    {application.applicant_name ||
                      application.applicant?.name ||
                      "-"}
                  </span>
                  <span>
                    {application.title || application.job?.title || "-"}
                  </span>
                  <span
                    className={application.status
                      ?.toLowerCase()
                      .replace(" ", "-")}
                  >
                    {application.status}
                  </span>
                </div>
              ))
            ) : (
              <div className="table-row">
                <span>No applications yet.</span>
                <span>-</span>
                <span>-</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
