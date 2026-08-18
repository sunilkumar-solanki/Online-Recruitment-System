import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./ApplicationDetails.css";

function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  useEffect(() => {
    const storedApplications =
      JSON.parse(localStorage.getItem("applications")) || [];
    const foundApplication = storedApplications.find(
      (application) => application.id === Number(id),
    );
    setApplication(foundApplication || null);
  }, [id]);
  function handleStatusChange(newStatus) {
    const storedApplications =
      JSON.parse(localStorage.getItem("applications")) || [];
    const updatedApplications = storedApplications.map((application) =>
      application.id === Number(id)
        ? { ...application, status: newStatus }
        : application,
    );
    localStorage.setItem("applications", JSON.stringify(updatedApplications));
    setApplication((previousApplication) => ({
      ...previousApplication,
      status: newStatus,
    }));
    navigate("/admin/applications");
  }

  if (!application) {
    return (
      <div className="application-details-page">
        <Navbar />
        <div className="application-not-found">
          <h2>Application Not Found</h2>
          <button onClick={() => navigate("/admin/applications")}>
            Back to Applications
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="application-details-page">
      <Navbar />
      <div className="application-details-content">
        <button
          className="back-button"
          onClick={() => navigate("/admin/applications")}
        >
          <span>&larr;</span> Back to Applications
        </button>
        <div className="application-details-header">
          <div>
            <h2>{application.applicantName}</h2>
            <p>{application.email}</p>
          </div>
          <span
            className={`application-status ${application.status.toLowerCase()}`}
          >
            {application.status}
          </span>
        </div>
        <div className="application-info-card">
          <h2>Application Details</h2>
          <div className="application-info-grid">
            <div>
              <span>Applicant</span>
              <strong>{application.applicantName}</strong>
            </div>
            <div>
              <span>Email</span>
              <strong>{application.email}</strong>
            </div>
            <div>
              <span>Phone</span>
              <strong>{application.phone}</strong>
            </div>
            <div>
              <span>Education</span>
              <strong>{application.education}</strong>
            </div>
            <div>
              <span>Experience</span>
              <strong>{application.experience}</strong>
            </div>
            <div>
              <span>Resume</span>
              <strong>{application.resumeName || "No resume uploaded"}</strong>
            </div>
            <div>
              <span>Applied For</span>
              <strong>{application.title}</strong>
            </div>
            <div>
              <span>Applied On</span>
              <strong>{application.date}</strong>
            </div>
            <div>
              <span>Location</span>
              <strong>{application.location}</strong>
            </div>
            <div>
              <span>Salary</span>
              <strong>{application.salary}</strong>
            </div>
          </div>
        </div>
        <div className="application-actions">
          <button
            className="shortlist-button"
            onClick={() => handleStatusChange("Shortlisted")}
          >
            Shortlist
          </button>
          <button
            className="reject-button"
            onClick={() => handleStatusChange("Rejected")}
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}

export default ApplicationDetails;
