import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import Jobs from "./pages/Applicant/Jobs/Jobs";
import "./App.css"
import MyApplications from "./pages/Applicant/MyApplications/MyApplications";

function App() {
  return (
  <Routes>

    <Route path="/" element={<Login />} />
    <Route path="/applicant/jobs" element={<Jobs/>}/>
    <Route path="/applicant/applications" element={<MyApplications/>}/>

  </Routes>
  );
}

export default App;