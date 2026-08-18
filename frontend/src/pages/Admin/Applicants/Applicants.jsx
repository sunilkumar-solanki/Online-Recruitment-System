import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./Applicants.css";

function Applicants() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  useEffect(() => {
    const storedApplications =
      JSON.parse(localStorage.getItem("applications")) || [];
    setApplications(storedApplications);
  }, []);
  const applicants = applications.filter(
    (applicant, index, array) =>
      index === array.findIndex((item) => item.email === applicant.email),
  );

  return (
    <div className="admin-applicants">
      <Navbar />
      <div className="applicants-content">
        <div className="applicants-heading">
          <h2>Manage Applicants</h2>
          <p>View and manage applicants.</p>
        </div>
        <div className="applicants-table">
          <div className="applicants-table-header">
            <span>Applicant</span>
            <span>Email</span>
            <span>Applications</span>
            <span>Action</span>
          </div>
          {applicants.length > 0 ? (
            applicants.map((applicant) => {
              const totalApplications = applications.filter(
                (application) => application.email === applicant.email,
              ).length;
              return (
                <div className="applicants-table-row" key={applicant.email}>
                  <div className="applicant-name">
                    <div className="applicant-avatar">
                      {(applicant.applicantName || "U").charAt(0).toUpperCase()}
                    </div>
                    <strong>
                      {applicant.applicantName || "Unknown Applicant"}
                    </strong>
                  </div>
                  <span>{applicant.email}</span>
                  <span>{totalApplications}</span>
                  <button
                    className="view-applicant-button"
                    onClick={() =>
                      navigate(
                        `/admin/applicant/${encodeURIComponent(
                          applicant.email,
                        )}`,
                      )
                    }
                  >
                    View
                  </button>
                </div>
              );
            })
          ) : (
            <div className="applicants-table-row">
              <span>No applicants yet.</span>
              <span>-</span>
              <span>0</span>
              <span>-</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Applicants;
