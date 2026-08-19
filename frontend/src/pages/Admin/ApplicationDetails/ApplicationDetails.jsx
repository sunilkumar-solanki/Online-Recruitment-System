import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import { api } from "../../../data/api";
import "./ApplicationDetails.css";

function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function loadApplication() {
      try {
        const result = await api(`/applications/${id}`);
        setApplication(result.application);
      } catch (error) {
        console.error(error);
        setApplication(null);
      } finally {
        setLoading(false);
      }
    }
    loadApplication();
  }, [id]);

  async function handleStatusChange(newStatus) {
    try {
      await api(`/admin/applications/${id}/status`, {
        method: "PUT",
        body: JSON.stringify({
          status: newStatus,
        }),
      });
      navigate("/admin/applications");
    } catch (error) {
      alert(error.message);
    }
  }
  function formatDate(date) {
    if (!date) {
      return "-";
    }
    return new Date(date).toLocaleDateString();
  }

  if (loading) {
    return (
      <div className="application-details-page">
        <Navbar />
        <div className="application-not-found">
          <h2>Loading Application...</h2>
        </div>
      </div>
    );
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
            <h2>{application.applicant?.name || "Unknown Applicant"}</h2>

            <p>{application.applicant?.email || "-"}</p>
          </div>
          <span
            className={`application-status ${application.status
              ?.toLowerCase()
              .replace(" ", "-")}`}
          >
            {application.status}
          </span>
        </div>
        <div className="application-info-card">
          <h2>Application Details</h2>
          <div className="application-info-grid">
            <div>
              <span>Applicant</span>
              <strong>
                {application.applicant?.name || "Unknown Applicant"}
              </strong>
            </div>
            <div>
              <span>Email</span>
              <strong>{application.applicant?.email || "-"}</strong>
            </div>
            <div>
              <span>Phone</span>
              <strong>
                {application.applicant?.phone || application.phone || "-"}
              </strong>
            </div>
            <div>
              <span>Education</span>
              <strong>{application.education || "-"}</strong>
            </div>
            <div>
              <span>Experience</span>
              <strong>{application.experience || "-"}</strong>
            </div>
            <div>
              <span>Resume</span>
              <strong>{application.resume_name || "No resume uploaded"}</strong>
            </div>
            <div>
              <span>Applied For</span>
              <strong>{application.job?.title || "-"}</strong>
            </div>
            <div>
              <span>Applied On</span>
              <strong>{formatDate(application.created_at)}</strong>
            </div>
            <div>
              <span>Location</span>
              <strong>{application.job?.location || "-"}</strong>
            </div>
            <div>
              <span>Salary</span>
              <strong>{application.job?.salary || "-"}</strong>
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
