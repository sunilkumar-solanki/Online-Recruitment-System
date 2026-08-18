const { pool } = require("../config/db");

function mapApplication(row) { return { ...row, _id: String(row.id), applicant: { id: row.applicant_id, name: row.applicant_name, email: row.applicant_email, phone: row.applicant_phone }, job: { _id: String(row.job_id), title: row.title, location: row.location, salary: row.salary } }; }

async function createApplication(req, res, next) {
  try {
    const { jobId, phone, education, experience, resumeName } = req.body;
    if (!jobId || !phone || !education || !experience || !resumeName) return res.status(400).json({ success: false, message: "Job, phone, education, experience, and resume are required" });
    const [jobs] = await pool.execute("SELECT id FROM jobs WHERE id = ?", [jobId]);
    if (!jobs.length) return res.status(404).json({ success: false, message: "Job not found" });
    const [result] = await pool.execute("INSERT INTO applications (applicant_id, job_id, phone, education, experience, resume_name) VALUES (?, ?, ?, ?, ?, ?)", [req.user.id, jobId, phone, education, experience, resumeName]);
    res.status(201).json({ success: true, application: { id: result.insertId } });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") return res.status(409).json({ success: false, message: "You have already applied for this job" });
    next(error);
  }
}

const applicationSelect = "SELECT a.*, u.name applicant_name, u.email applicant_email, u.phone applicant_phone, j.title, j.location, j.salary FROM applications a JOIN users u ON u.id = a.applicant_id JOIN jobs j ON j.id = a.job_id";
async function myApplications(req, res, next) { try { const [rows] = await pool.execute(`${applicationSelect} WHERE a.applicant_id = ? ORDER BY a.created_at DESC`, [req.user.id]); res.json({ success: true, applications: rows.map(mapApplication) }); } catch (error) { next(error); } }
async function getApplication(req, res, next) { try { const [rows] = await pool.execute(`${applicationSelect} WHERE a.id = ?`, [req.params.id]); const application = rows[0]; if (!application) return res.status(404).json({ success: false, message: "Application not found" }); if (req.user.role !== "Admin" && application.applicant_id !== req.user.id) return res.status(403).json({ success: false, message: "Access denied" }); res.json({ success: true, application: mapApplication(application) }); } catch (error) { next(error); } }

module.exports = { createApplication, myApplications, getApplication };
