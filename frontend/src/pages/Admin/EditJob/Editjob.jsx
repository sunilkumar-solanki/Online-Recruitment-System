import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import { api } from "../../../data/api";
import "./EditJob.css";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  useEffect(() => {
    api(`/jobs/${id}`)
      .then(({ job: data }) => {
        setJob(data);
        setTitle(data.title);
        setLocation(data.location);
        setSalary(data.salary);
        setDescription(data.description);
        setRequirements(data.requirements.join("\n"));
      })
      .catch(() => setJob(null));
  }, [id]);
  async function handleSubmit(event) {
    event.preventDefault();
    const requirementList = requirements
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item !== "");
    try {
      await api(`/jobs/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          title,
          location,
          salary,
          description,
          requirements: requirementList,
        }),
      });
      alert("Job updated successfully!");
      navigate("/admin/jobs");
    } catch (err) {
      alert(err.message);
    }
  }
  if (!job) {
    return (
      <div className="edit-job-page">
        <Navbar />
        <div className="job-not-found">
          <h2>Job Not Found</h2>
          <button onClick={() => navigate("/admin/jobs")}>Back to Jobs</button>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-job-page">
      <Navbar />
      <div className="edit-job-content">
        <button className="back-button" onClick={() => navigate("/admin/jobs")}>
          <span>&larr;</span> Back to Jobs
        </button>
        <div className="edit-job-box">
          <h2>Edit Job</h2>
          <p>Update the information for this job listing.</p>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Job Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Salary</label>
              <input
                type="text"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Job Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Requirements</label>
              <textarea
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="Enter one requirement per line"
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
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditJob;
