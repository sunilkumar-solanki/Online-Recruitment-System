import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./Jobs.css";
import { api } from "../../../data/api";

function Jobs() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  useEffect(() => {
    api("/jobs").then(({ jobs: data }) => setJobs(data)).catch(() => setJobs([]));
  }, []);
  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?",
    );
    if (!confirmDelete) {
      return;
    }
    api(`/jobs/${id}`, { method: "DELETE" }).then(() => setJobs((current) => current.filter((job) => job._id !== id))).catch((err) => alert(err.message));
  }

  return (
    <div className="admin-jobs-page">
      <Navbar />
      <div className="admin-jobs-content">
        <div className="admin-jobs-heading">
          <div>
            <h2>Manage Jobs</h2>
            <p>View and manage all available job listings.</p>
          </div>
          <button
            className="add-job-button"
            onClick={() => navigate("/admin/jobs/add")}
          >
            + Add Job
          </button>
        </div>
        <div className="admin-jobs-list">
          {jobs.map((job) => (
            <div className="admin-job-card" key={job._id}>
              <div className="admin-job-info">
                <h3>{job.title}</h3>
                <p className="admin-job-location">{job.location}</p>
                <p className="admin-job-salary">{job.salary}</p>
              </div>
              <div className="admin-job-actions">
                <button
                  className="view-job-button"
                  onClick={() => navigate(`/admin/jobs/details/${job._id}`)}
                >
                  View Details
                </button>

                <button
                  className="edit-job-button"
                  onClick={() => navigate(`/admin/jobs/edit/${job._id}`)}
                >
                  Edit
                </button>

                <button
                  className="delete-job-button"
                  onClick={() => handleDelete(job._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Jobs;
