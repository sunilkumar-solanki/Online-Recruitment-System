import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import { api } from "../../../data/api";
import "./Applications.css";

function Applications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  useEffect(() => {
    api("/admin/applications")
      .then(({ applications: data }) => {
        setApplications(data);
      })
      .catch((err) => {
        console.error(err);
        setApplications([]);
      });
  }, []);
  function formatDate(date) {
    if (!date) {
      return "-";
    }
    return new Date(date).toLocaleDateString();
  }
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
              <div className="applications-table-row" key={application._id}>
                <div className="applicant-info">
                  <strong>
                    {application.applicant?.name || "Unknown Applicant"}
                  </strong>
                </div>
                <span>{application.job?.title || "Unknown Job"}</span>
                <span>{formatDate(application.created_at)}</span>
                <span
                  className={`application-status ${application.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {application.status}
                </span>
                <button
                  className="view-application-button"
                  onClick={() =>
                    navigate(`/admin/application/${application._id}`)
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
