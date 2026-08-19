const { pool } = require("../config/db");

function validateJob(body) {
  const { title, location, salary, description, requirements } = body;
  if (
    !title ||
    !location ||
    !salary ||
    !description ||
    !Array.isArray(requirements) ||
    !requirements.length
  )
    return "Title, location, salary, description, and at least one requirement are required";
}
function mapJob(job) {
  return {
    ...job,
    requirements:
      typeof job.requirements === "string"
        ? JSON.parse(job.requirements)
        : job.requirements,
    _id: String(job.id),
  };
}
async function listJobs(req, res, next) {
  try {
    const [jobs] = await pool.execute(
      "SELECT * FROM jobs ORDER BY created_at DESC",
    );
    res.json({ success: true, jobs: jobs.map(mapJob) });
  } catch (error) {
    next(error);
  }
}
async function getJob(req, res, next) {
  try {
    const [jobs] = await pool.execute("SELECT * FROM jobs WHERE id = ?", [
      req.params.id,
    ]);
    if (!jobs.length)
      return res.status(404).json({ success: false, message: "Job not found" });
    res.json({ success: true, job: mapJob(jobs[0]) });
  } catch (error) {
    next(error);
  }
}
async function createJob(req, res, next) {
  try {
    const message = validateJob(req.body);
    if (message) return res.status(400).json({ success: false, message });
    const requirements = req.body.requirements
      .map((item) => item.trim())
      .filter(Boolean);
    const [result] = await pool.execute(
      "INSERT INTO jobs (title, location, salary, description, requirements, created_by) VALUES (?, ?, ?, ?, ?, ?)",
      [
        req.body.title,
        req.body.location,
        req.body.salary,
        req.body.description,
        JSON.stringify(requirements),
        req.user.id,
      ],
    );
    const [jobs] = await pool.execute("SELECT * FROM jobs WHERE id = ?", [
      result.insertId,
    ]);
    res.status(201).json({ success: true, job: mapJob(jobs[0]) });
  } catch (error) {
    next(error);
  }
}
async function updateJob(req, res, next) {
  try {
    const message = validateJob(req.body);
    if (message) return res.status(400).json({ success: false, message });
    const requirements = req.body.requirements
      .map((item) => item.trim())
      .filter(Boolean);
    const [result] = await pool.execute(
      "UPDATE jobs SET title = ?, location = ?, salary = ?, description = ?, requirements = ? WHERE id = ?",
      [
        req.body.title,
        req.body.location,
        req.body.salary,
        req.body.description,
        JSON.stringify(requirements),
        req.params.id,
      ],
    );
    if (!result.affectedRows)
      return res.status(404).json({ success: false, message: "Job not found" });
    const [jobs] = await pool.execute("SELECT * FROM jobs WHERE id = ?", [
      req.params.id,
    ]);
    res.json({ success: true, job: mapJob(jobs[0]) });
  } catch (error) {
    next(error);
  }
}
async function deleteJob(req, res, next) {
  try {
    const jobId = Number(req.params.id);

    if (!Number.isInteger(jobId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID",
      });
    }

    // Check whether job exists
    const [jobs] = await pool.execute("SELECT id FROM jobs WHERE id = ?", [
      jobId,
    ]);

    if (jobs.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    // Delete applications belonging to this job first
    await pool.execute("DELETE FROM applications WHERE job_id = ?", [jobId]);

    // Delete the job
    const [result] = await pool.execute("DELETE FROM jobs WHERE id = ?", [
      jobId,
    ]);

    if (result.affectedRows === 0) {
      return res.status(500).json({
        success: false,
        message: "Job could not be deleted",
      });
    }

    res.json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.error("DELETE JOB ERROR:", error);
    next(error);
  }
}
module.exports = { listJobs, getJob, createJob, updateJob, deleteJob };
