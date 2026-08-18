import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./ApplicantDetails.css";

function ApplicantDetails() {
  const { email } = useParams();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const applicantEmail = decodeURIComponent(email);
  useEffect(() => {
    const storedApplications =
      JSON.parse(localStorage.getItem("applications")) || [];
    setApplications(storedApplications);
  }, []);
  const applicantApplications = applications.filter(
    (application) => application.email === applicantEmail,
  );
  const applicant = applicantApplications[0];
  if (!applicant) {
    return (
      <div className="applicant-details-page">
        <Navbar />
        <div className="applicant-not-found">
          <h2>Applicant Not Found</h2>
          <button onClick={() => navigate("/admin/applicants")}>
            Back to Applicants
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="applicant-details-page">
      <Navbar />
      <div className="applicant-details-content">
        <button
          className="back-button"
          onClick={() => navigate("/admin/applicants")}
        >
          <span>&larr;</span> Back to Applicants
        </button>
        <div className="applicant-details-header">
          <div className="applicant-profile">
            <div className="large-applicant-avatar">
              {(applicant.applicantName || "U").charAt(0).toUpperCase()}
            </div>
            <div>
              <h2>{applicant.applicantName || "Unknown Applicant"}</h2>
              <p>{applicant.email}</p>
            </div>
          </div>
        </div>
        <div className="applicant-info-card">
          <h2>Applicant Information</h2>
          <div className="applicant-info-grid">
            <div>
              <span>Full Name</span>
              <strong>{applicant.applicantName || "Unknown Applicant"}</strong>
            </div>
            <div>
              <span>Email</span>
              <strong>{applicant.email}</strong>
            </div>
            <div>
              <span>Phone</span>
              <strong>{applicant.phone}</strong>
            </div>
            <div>
              <span>Education</span>
              <strong>{applicant.education}</strong>
            </div>
            <div>
              <span>Experience</span>
              <strong>{applicant.experience}</strong>
            </div>
            <div>
              <span>Total Applications</span>
              <strong>{applicantApplications.length}</strong>
            </div>
          </div>
        </div>
        <div className="applicant-info-card">
          <h2>Applications</h2>
          <div className="applicant-applications">
            {applicantApplications.map((application) => (
              <div className="applicant-application-row" key={application.id}>
                <div>
                  <strong>{application.title}</strong>
                  <span>Applied on: {application.date}</span>
                </div>
                <span
                  className={`application-status ${application.status.toLowerCase()}`}
                >
                  {application.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApplicantDetails;
