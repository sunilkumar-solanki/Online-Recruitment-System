import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import { api } from "../../../data/api";
import "./ApplicantDetails.css";

function ApplicantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [applicant, setApplicant] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadApplicant() {
      try {
        const result = await api(`/admin/applicants/${id}`);
        setApplicant(result.applicant);
        setApplications(result.applications || []);
      } catch (error) {
        console.error(error);
        setApplicant(null);
        setApplications([]);
      } finally {
        setLoading(false);
      }
    }
    loadApplicant();
  }, [id]);

  if (loading) {
    return (
      <div className="applicant-details-page">
        <Navbar />
        <div className="applicant-not-found">
          <h2>Loading Applicant...</h2>
        </div>
      </div>
    );
  }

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
              {(applicant.name || "U").charAt(0).toUpperCase()}
            </div>
            <div>
              <h2>{applicant.name || "Unknown Applicant"}</h2>
              <p>{applicant.email}</p>
            </div>
          </div>
        </div>
        <div className="applicant-info-card">
          <h2>Applicant Information</h2>
          <div className="applicant-info-grid">
            <div>
              <span>Full Name</span>
              <strong>{applicant.name || "Unknown Applicant"}</strong>
            </div>
            <div>
              <span>Email</span>
              <strong>{applicant.email}</strong>
            </div>
            <div>
              <span>Phone</span>
              <strong>{applicant.phone || "Not provided"}</strong>
            </div>
            <div>
              <span>Role</span>
              <strong>{applicant.role || "Applicant"}</strong>
            </div>
            <div>
              <span>Total Applications</span>
              <strong>
                {applicant.totalApplications ?? applications.length}
              </strong>
            </div>
          </div>
        </div>
        <div className="applicant-info-card">
          <h2>Applications</h2>
          <div className="applicant-applications">
            {applications.length > 0 ? (
              applications.map((application) => (
                <div
                  className="applicant-application-row"
                  key={application._id}
                >
                  <div>
                    <strong>{application.job?.title || "Unknown Job"}</strong>
                    <span>
                      {application.job?.location || "Location not available"}
                    </span>
                    <span>
                      Applied on:{" "}
                      {application.created_at
                        ? new Date(application.created_at).toLocaleDateString()
                        : "-"}
                    </span>
                  </div>
                  <span
                    className={`application-status ${(
                      application.status || "Pending"
                    )
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {application.status || "Pending"}
                  </span>
                </div>
              ))
            ) : (
              <p>No applications found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApplicantDetails;
