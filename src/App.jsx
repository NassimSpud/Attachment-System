import { Toaster } from "react-hot-toast";
import { Navigate, Route, Routes } from "react-router-dom";

// Import from your actual files
import LoginLanding from "./pages/LoginLanding";
import Loginform from "./components/Loginform";    // lowercase 'f'
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import Student from "./pages/Student";
import Attendance from "./pages/Attendance";
import Report from "./pages/Report";
import PrintReport from "./pages/PrintReport";
// You have no Settings, Attachments, or PrintPayslip pages yet
// either create them or remove these routes for now

const App = () => {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/login" element={<LoginLanding />} />

        <Route path="/login/admin" element={<Loginform role="admin" subtitle="Administrator Login" />} />
        <Route path="/login/student" element={<Loginform role="student" subtitle="Student Login" />} />
        <Route path="/login/teacher" element={<Loginform role="teacher" subtitle="Teacher Login" />} />

        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/student" element={<Student />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/report" element={<Report />} />
          <Route path="/print-report" element={<PrintReport />} />
          {/* Remove these until you create the components: */}
          {/* <Route path="/settings" element={<Settings />} /> */}
          {/* <Route path="/attachments" element={<Attachments />} /> */}
        </Route>

        {/* <Route path="/print/payslips/:id" element={<PrintPayslip />} /> */}
        <Route path="/*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
};

export default App;