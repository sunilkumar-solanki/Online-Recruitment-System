import { useNavigate } from "react-router-dom";
import "./JobCard.css";

function JobCard({ job }) {
  const navigate = useNavigate();
  function handleApply(){
    navigate(`/applicant/job/${job._id}`);
  }
  return (
    <div className="job-card">
      <div>
        <h3>{job.title}</h3>
        <p className="job-location">{job.location}</p>
        <p className="job-salary">{job.salary}</p>
      </div>
      <button className="apply-button" onClick={handleApply}>
        View Details
      </button>
    </div>
  );
}
export default JobCard;
