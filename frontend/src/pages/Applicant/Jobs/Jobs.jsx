import "./Jobs.css";
import jobData from "../../../data/jobdata";
import JobCard from "../../../components/JobCard/JobCard";
import Navbar from "../../../components/Navbar/Navbar";

function Jobs() {
  return (
    <div className="jobs-page">
      <Navbar/>
      <div className="jobs-content">
        <div className="page-heading">
          <h2>Find Your Next Opportunity</h2>
          <p>Explore available jobs and find the right opportunity for you.</p>
        </div>
        <div className="job-search">
          <input type="text" name="" id="" placeholder="Search jobs..." />
          <button>Search</button>
        </div>
        <div className="jobs-section">
          <h2>Available Jobs</h2>
          <div className="jobs-container">
            {jobData.map((job) => (
              <JobCard
                key={job.id}
                job={job}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
export default Jobs;
