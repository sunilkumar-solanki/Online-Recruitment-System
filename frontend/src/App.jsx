import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import Jobs from "./pages/Applicant/Jobs/Jobs";
import "./App.css";
import MyApplications from "./pages/Applicant/MyApplications/MyApplications";
import JobDetails from "./pages/Applicant/JobDetails/JobDetails";
import Apply from "./pages/Applicant/Apply/Apply";

import Dashboard from "./pages/Admin/Dashboard/Dashboard";
import AdminJobs from "./pages/Admin/Jobs/Jobs";
import AddJob from "./pages/Admin/AddJob/AddJob";
import EditJob from "./pages/Admin/EditJob/Editjob";
import Applications from "./pages/Admin/Applications/Applications";
import ApplicationDetails from "./pages/Admin/ApplicationDetails/ApplicationDetails";
import Applicants from "./pages/Admin/Applicants/Applicants";
import ApplicantDetails from "./pages/Admin/ApplicantDetails/ApplicantDetails";
import AdminJobDetails from "./pages/Admin/JobDetails/JobDetails";

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/applicant/jobs"
        element={
          <ProtectedRoute allowedRole="Applicant">
            <Jobs />
          </ProtectedRoute>
        }
      />
      <Route
        path="/applicant/job/:id"
        element={
          <ProtectedRoute allowedRole="Applicant">
            <JobDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path="/applicant/job/:id/apply"
        element={
          <ProtectedRoute allowedRole="Applicant">
            <Apply />
          </ProtectedRoute>
        }
      />
      <Route
        path="/applicant/applications"
        element={
          <ProtectedRoute allowedRole="Applicant">
            <MyApplications />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRole="Admin">
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/jobs"
        element={
          <ProtectedRoute allowedRole="Admin">
            <AdminJobs />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/jobs/add"
        element={
          <ProtectedRoute allowedRole="Admin">
            <AddJob />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/jobs/edit/:id"
        element={
          <ProtectedRoute allowedRole="Admin">
            <EditJob />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/jobs/details/:id"
        element={
          <ProtectedRoute allowedRole="Admin">
            <AdminJobDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/applications"
        element={
          <ProtectedRoute allowedRole="Admin">
            <Applications />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/application/:id"
        element={
          <ProtectedRoute allowedRole="Admin">
            <ApplicationDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/applicants"
        element={
          <ProtectedRoute allowedRole="Admin">
            <Applicants />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/applicant/:email"
        element={
          <ProtectedRoute allowedRole="Admin">
            <ApplicantDetails />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
