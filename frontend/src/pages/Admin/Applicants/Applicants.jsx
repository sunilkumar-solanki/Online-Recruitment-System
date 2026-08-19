import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import { api } from "../../../data/api";
import "./Applicants.css";

function Applicants() {
  const navigate = useNavigate();
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function loadApplicants() {
      try {
        const result = await api("/admin/applicants");
        setApplicants(result.applicants || []);
      } catch (error) {
        console.error(error);
        setApplicants([]);
      } finally {
        setLoading(false);
      }
    }
    loadApplicants();
  }, []);
  if (loading) {
    return (
      <div className="admin-applicants">
        <Navbar />
        <div className="applicants-loading">
          <h2>Loading Applicants...</h2>
        </div>
      </div>
    );
  }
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
            applicants.map((applicant) => (
              <div className="applicants-table-row" key={applicant.id}>
                <div className="applicant-name">
                  <div className="applicant-avatar">
                    {(applicant.name || "U").charAt(0).toUpperCase()}
                  </div>
                  <strong>{applicant.name || "Unknown Applicant"}</strong>
                </div>
                <span>{applicant.email}</span>
                <span>{applicant.totalApplications || 0}</span>
                <button
                  className="view-applicant-button"
                  onClick={() => navigate(`/admin/applicant/${applicant.id}`)}
                >
                  View
                </button>
              </div>
            ))
          ) : (
            <div className="applicants-table-row no-applicants">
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
