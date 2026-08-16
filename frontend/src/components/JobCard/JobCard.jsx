import "./JobCard.css";

function JobCard({ job }) {
  return (
    <div className="job-card">
      <div>
        <h3>{job.title}</h3>
        <p className="job-location">{job.location}</p>
        <p className="job-salary">{job.salary}</p>
      </div>
      <button className="apply-button">
        Apply
      </button>
    </div>
  );
}
export default JobCard;
