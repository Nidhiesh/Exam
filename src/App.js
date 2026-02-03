import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Exam from "./components/Exam";
import Signup from "./components/Signup";
import AddQuestion from "./admin/AddQuestion";
import Result from "./components/Result";
import AdminDashboard from "./admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateExam from "./admin/CreateExam";
import AdminResults from "./admin/AdminResults";
import AdminStudents from "./admin/AdminStudents";


function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/admin-Manage" element={
            <ProtectedRoute role="admin">
              <AdminStudents />
            </ProtectedRoute>
          } />
          <Route path="/admin-students" element={<AdminResults />} />
          <Route path="/add-question" element={<AddQuestion />} />

          <Route path="/signup" element={<Signup />} />

          <Route path="/signin" element={<Login />} />

          <Route path="/" element={<Login />} />

          <Route path="/dashboard" element={
            <ProtectedRoute role="student">
              <Dashboard />
            </ProtectedRoute>
          } />



          <Route path="/exam" element={
            <ProtectedRoute role="student">
              <Exam />
            </ProtectedRoute>
          } />

          <Route path="/result" element={
            <ProtectedRoute role="student">
              <Result />
            </ProtectedRoute>
          } />

          <Route path="/admin-dashboard" element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />

          <Route path="/create-exam" element={
            <ProtectedRoute role="admin">
              <CreateExam />
            </ProtectedRoute>
          } />

          <Route path="/admin-results" element={
            <ProtectedRoute role="admin">
              <AdminResults />
            </ProtectedRoute>
          } />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
// Force update
