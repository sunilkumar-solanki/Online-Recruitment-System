import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import { getJobs } from "../../../data/jobStorage";
import "./JobDetails.css";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  useEffect(() => {
    const jobs = getJobs();
    const existingJob = jobs.find((job) => job.id === Number(id));
    setJob(existingJob || null);
  }, [id]);
  if (!job) {
    return (
      <div className="admin-job-details-page">
        <Navbar />
        <div className="job-not-found">
          <h2>Job Not Found</h2>
          <button onClick={() => navigate("/admin/jobs")}>Back to Jobs</button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-job-details-page">
      <Navbar />
      <div className="admin-job-details-content">
        <button className="back-button" onClick={() => navigate("/admin/jobs")}>
          <span>&larr;</span> Back to Jobs
        </button>
        <div className="admin-job-details-header">
          <div>
            <h2>{job.title}</h2>
            <div className="job-details-subpart">
              <p>{job.location}</p>
              <p>{job.salary}</p>
            </div>
          </div>
          <button
            className="edit-job-button"
            onClick={() => navigate(`/admin/jobs/edit/${job.id}`)}
          >
            Edit Job
          </button>
        </div>
        <div className="admin-job-details-card">
          <div className="job-detail-section">
            <h3>Job Description</h3>
            <p>{job.description}</p>
          </div>
          <div className="job-detail-section">
            <h3>Requirements</h3>
            {job.requirements && job.requirements.length > 0 ? (
              <ul>
                {job.requirements.map((requirement, index) => (
                  <li key={index}>{requirement}</li>
                ))}
              </ul>
            ) : (
              <p>No requirements specified.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobDetails;
