import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import { getJobs } from "../../../data/jobStorage";
import "./Apply.css";

function Apply() {
  const { id } = useParams();
  const navigate = useNavigate();
  const jobs = getJobs();
  const job = jobs.find((job) => job.id === Number(id));

  if (!job) {
    return (
      <div className="apply-page">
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

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const storedUser = localStorage.getItem("loggedInUser");
    const loggedInUser = storedUser ? JSON.parse(storedUser) : null;
    const storedApplications = localStorage.getItem("applications");
    const applications = storedApplications
      ? JSON.parse(storedApplications)
      : [];
    const alreadyApplied = applications.some(
      (application) =>
        application.jobId === job.id &&
        application.applicantId === loggedInUser?.email,
    );
    if (alreadyApplied) {
      alert("You have already applied for this job.");
      return;
    }
    const resumeFile = formData.get("resume");
    const newApplication = {
      id: Date.now(),
      applicantName: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      education: formData.get("education"),
      experience: formData.get("experience"),
      resumeName: resumeFile?.name || "",
      jobId: job.id,
      title: job.title,
      location: job.location,
      salary: job.salary,
      applicantId: loggedInUser?.email || null,
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Pending",
    };
    applications.push(newApplication);
    localStorage.setItem("applications", JSON.stringify(applications));
    alert("Application submitted successfully!");
    navigate("/applicant/applications");
  }

  return (
    <div className="apply-page">
      <Navbar />
      <div className="apply-content">
        <button
          className="back-button"
          onClick={() => navigate(`/applicant/job/${job.id}`)}
        >
          <span>&larr;</span> Back to Job Details
        </button>
        <div className="apply-header">
          <div>
            <h2>Apply for {job.title}</h2>
            <div className="apply-header-subpart">
              <p className="apply-location">{job.location}</p>
              <p className="apply-salary">{job.salary}</p>
            </div>
          </div>
        </div>
        <form className="application-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>

            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="education">Education</label>

            <input
              type="text"
              id="education"
              name="education"
              placeholder="e.g. B.Tech Computer Engineering"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="experience">Experience</label>

            <select id="experience" name="experience" required>
              <option value="">Select experience</option>

              <option value="Fresher">Fresher</option>

              <option value="0-1">0 - 1 Years</option>

              <option value="1-3">1 - 3 Years</option>

              <option value="3+">3+ Years</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="resume">Resume</label>

            <input
              type="file"
              id="resume"
              name="resume"
              accept=".pdf,.doc,.docx"
              required
            />

            <small>Upload your resume in PDF, DOC, or DOCX format.</small>
          </div>
          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={() => navigate(`/applicant/job/${job.id}`)}
            >
              Cancel
            </button>

            <button type="submit" className="submit-button">
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Apply;
