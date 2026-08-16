import { useNavigate } from "react-router-dom";
import "./MyApplications.css";
import Navbar from "../../../components/Navbar/Navbar";
import applicationData from "../../../data/applicationdata";
import ApplicationCard from "../../../components/ApplicationCard/ApplicationCard";

function MyApplications() {
  const navigate = useNavigate();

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
            {applicationData.map((app) => (
              <ApplicationCard
                key={app.id}
                title={app.title}
                date={app.date}
                status={app.status}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyApplications;
