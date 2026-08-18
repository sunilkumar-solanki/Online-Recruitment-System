const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    applicant: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    phone: { type: String, required: true, trim: true },
    education: { type: String, required: true, trim: true },
    experience: { type: String, required: true, trim: true },
    resumeName: { type: String, required: true, trim: true },
    status: { type: String, enum: ["Pending", "Under Review", "Shortlisted", "Rejected", "Selected"], default: "Pending" },
  },
  { timestamps: true },
);

applicationSchema.index({ applicant: 1, job: 1 }, { unique: true });

module.exports = mongoose.model("Application", applicationSchema);
