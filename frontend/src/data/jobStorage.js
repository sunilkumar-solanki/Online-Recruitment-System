import jobData from "./jobdata";

const JOBS_KEY = "hirehub_jobs";

export function getJobs() {
  const storedJobs = localStorage.getItem(JOBS_KEY);
  if (storedJobs) {
    return JSON.parse(storedJobs);
  }
  localStorage.setItem(JOBS_KEY, JSON.stringify(jobData));
  return jobData;
}

export function saveJobs(jobs) {
  localStorage.setItem(JOBS_KEY, JSON.stringify(jobs));
}
