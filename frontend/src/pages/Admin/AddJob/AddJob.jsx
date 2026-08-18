import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import { getJobs, saveJobs } from "../../../data/jobStorage";
import "./AddJob.css";

function AddJob() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const jobs = getJobs();
    const newJob = {
      id: Date.now(),
      title,
      location,
      salary,
      description,
      requirements: requirements
        .split("\n")
        .filter((item) => item.trim() !== ""),
    };
    const updatedJobs = [...jobs, newJob];
    saveJobs(updatedJobs);
    navigate("/admin/jobs");
  }

  return (
    <div className="add-job-page">
      <Navbar />
      <div className="add-job-content">
        <button className="back-button" onClick={() => navigate("/admin/jobs")}>
          <span>&larr;</span> Back to Jobs
        </button>
        <div className="add-job-box">
          <h2>Add New Job</h2>
          <p>Create a new job listing for applicants.</p>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Job Title</label>
              <input
                type="text"
                placeholder="e.g. React Developer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                placeholder="e.g. Ahmedabad"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Salary</label>
              <input
                type="text"
                placeholder="e.g. ₹6 - ₹10 LPA"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                placeholder="Enter job description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Requirements</label>
              <textarea
                placeholder={"Enter one requirement per line"}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                required
              />
            </div>
            <div className="form-actions">
              <button
                type="button"
                className="cancel-button"
                onClick={() => navigate("/admin/jobs")}
              >
                Cancel
              </button>
              <button type="submit" className="submit-button">
                Add Job
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddJob;
