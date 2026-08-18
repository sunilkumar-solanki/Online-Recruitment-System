import { useEffect, useState } from "react";
import Navbar from "../../../components/Navbar/Navbar";
import { getJobs } from "../../../data/jobStorage";
import "./Dashboard.css";

function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  useEffect(() => {
    setJobs(getJobs());
    const storedApplications =
      JSON.parse(localStorage.getItem("applications")) || [];
    setApplications(storedApplications);
  }, []);
  const uniqueApplicants = new Set(
    applications.map((application) => application.applicantId).filter(Boolean),
  );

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
            <p>{jobs.length}</p>
          </div>
          <div className="stat-card">
            <h3>Applications</h3>
            <p>{applications.length}</p>
          </div>
          <div className="stat-card">
            <h3>Applicants</h3>
            <p>{uniqueApplicants.size}</p>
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
            {applications.length > 0 ? (
              applications
                .slice(-5)
                .reverse()
                .map((application) => (
                  <div className="table-row" key={application.id}>
                    <span>{application.applicantName}</span>
                    <span>{application.title}</span>
                    <span className={application.status.toLowerCase()}>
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
