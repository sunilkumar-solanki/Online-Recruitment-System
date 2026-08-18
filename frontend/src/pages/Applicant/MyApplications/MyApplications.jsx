import { useEffect, useState } from "react";
import "./MyApplications.css";
import Navbar from "../../../components/Navbar/Navbar";
import ApplicationCard from "../../../components/ApplicationCard/ApplicationCard";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    const loggedInUser = storedUser ? JSON.parse(storedUser) : null;
    const storedApplications =
      JSON.parse(localStorage.getItem("applications")) || [];
    const userApplications = storedApplications.filter(
      (application) => application.applicantId === loggedInUser?.email,
    );
    setApplications(userApplications);
  }, []);

  return (
    <div className="applications-page">
      <Navbar />
      <div className="applications-content">
        <div className="page-heading">
          <h2>My Applications</h2>
          <p>Track the jobs you have applied for.</p>
        </div>
        <div className="applications-section">
          <h2>Applied Jobs</h2>
          <div className="applications-container">
            {applications.length > 0 ? (
              applications.map((app) => (
                <ApplicationCard
                  key={app.id}
                  title={app.title}
                  date={app.date}
                  status={app.status}
                />
              ))
            ) : (
              <p className="no-applications">
                You haven't applied for any jobs yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyApplications;
