import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./JobDetails.css";
import { api } from "../../../data/api";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  useEffect(() => { api(`/jobs/${id}`).then(({ job: data }) => setJob(data)).catch(() => setJob(null)); }, [id]);
  if (!job) {
    return (
      <div className="job-details-page">
        <Navbar />
        <div className="job-not-found">
          <h2>Job Not Found</h2>
          <button onClick={() => navigate("/applicant/jobs")}>
            Back to Jobs
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="job-details-page">
      <Navbar />
      <div className="job-details-content">
        <button
          className="back-button"
          onClick={() => navigate("/applicant/jobs")}
        >
          <span>&larr;</span> Back to Jobs
        </button>
        <div className="job-details-header">
          <div>
            <h2>{job.title}</h2>
            <p className="details-location">{job.location}</p>
            <p className="details-salary">{job.salary}</p>
          </div>
          <button
            className="apply-now-button"
            onClick={() => navigate(`/applicant/job/${job._id}/apply`)}
          >
            Apply Now
          </button>
        </div>
        <div className="description">
          <h2>Job Description</h2>
          <p>{job.description}</p>
        </div>
        <div className="description">
          <h2>Requirements</h2>
          <ul>
            {job.requirements.map((requirement, index) => (
              <li key={index}>{requirement}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
export default JobDetails;
