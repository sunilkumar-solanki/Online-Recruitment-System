import "./Jobs.css";
import { api } from "../../../data/api";
import JobCard from "../../../components/JobCard/JobCard";
import Navbar from "../../../components/Navbar/Navbar";
import { useEffect, useState } from "react";

function Jobs() {
  const [search, setSearch] = useState("");
  const [searchText, setSearchText] = useState("");
  const [jobs, setJobs] = useState([]);
  useEffect(() => {
    api("/jobs").then(({ jobs }) => setJobs(jobs)).catch(() => setJobs([]));
  }, []);
  const filteredJobs = jobs.filter((job) => {
    const text = searchText.toLowerCase();

    return (
      job.title.toLowerCase().includes(text) ||
      job.location.toLowerCase().includes(text)
    );
  });
  return (
    <div className="jobs-page">
      <Navbar />
      <div className="jobs-content">
        <div className="page-heading">
          <h2>Find Your Next Opportunity</h2>
          <p>Explore available jobs and find the right opportunity for you.</p>
        </div>
        <div className="job-search">
          <input
            type="text"
            name=""
            id=""
            placeholder="Search jobs..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                setSearchText(search);
              }
            }}
          />
          <button onClick={() => setSearchText(search)}>Search</button>
        </div>
        <div className="jobs-section">
          <h2>Available Jobs</h2>
          <div className="jobs-container">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => <JobCard key={job._id} job={job} />)
            ) : (
              <p className="no-jobs">No jobs found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default Jobs;
