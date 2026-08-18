import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./Applications.css";

function Applications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  useEffect(() => {
    const storedApplications =
      JSON.parse(localStorage.getItem("applications")) || [];
    setApplications(storedApplications);
  }, []);

  return (
    <div className="admin-applications">
      <Navbar />
      <div className="applications-content">
        <div className="applications-heading">
          <h2>Manage Applications</h2>
          <p>Review and manage all job applications.</p>
        </div>
        <div className="applications-table">
          <div className="applications-table-header">
            <span>Applicant</span>
            <span>Job</span>
            <span>Applied On</span>
            <span>Status</span>
            <span>Action</span>
          </div>
          {applications.length > 0 ? (
            applications.map((application) => (
              <div className="applications-table-row" key={application.id}>
                <div className="applicant-info">
                  <strong>{application.applicantName}</strong>
                </div>
                <span>{application.title}</span>
                <span>{application.date}</span>
                <span
                  className={`application-status ${application.status.toLowerCase()}`}
                >
                  {application.status}
                </span>
                <button
                  className="view-application-button"
                  onClick={() =>
                    navigate(`/admin/application/${application.id}`)
                  }
                >
                  View
                </button>
              </div>
            ))
          ) : (
            <div className="applications-table-row no-applications">
              <span>No applications found.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Applications;
