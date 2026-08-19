import { useEffect, useState } from "react";
import "./MyApplications.css";
import Navbar from "../../../components/Navbar/Navbar";
import ApplicationCard from "../../../components/ApplicationCard/ApplicationCard";
import { api } from "../../../data/api";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  useEffect(() => {
    api("/applications/my-applications").then(({ applications: data }) => setApplications(data)).catch(() => setApplications([]));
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
                  key={app._id}
                  title={app.job?.title}
                  date={new Date(app.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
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
