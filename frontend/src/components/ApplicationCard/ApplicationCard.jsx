import "./ApplicationCard.css";
function ApplicationCard({ title, date, status }) {
  const statusClass = status.toLowerCase();
  return (
    <div className="application-card">
      <div>
        <h3>{title}</h3>
        <p>Applied on: {date}</p>
      </div>
      <span className={`status ${statusClass}`}>{status}</span>
    </div>
  );
}
export default ApplicationCard;
