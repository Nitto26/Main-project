import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import AdmissionsPage from "./pages/AdmissionsPage";
import CareerPage from "./pages/CareerPage";
import DashboardPage from "./pages/DashboardPage";
import InterviewsPage from "./pages/InterviewsPage";
import LoginPage from "./pages/LoginPage";
import PlacementPage from "./pages/PlacementPage";
import RegisterPage from "./pages/RegisterPage";

const ALL_ROLES = [
  "student",
  "admission_staff",
  "placement_admin",
  "recruiter",
  "super_admin",
];

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute allowedRoles={ALL_ROLES}>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admissions"
              element={
                <ProtectedRoute allowedRoles={["student", "admission_staff"]}>
                  <AdmissionsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/career"
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <CareerPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/interviews"
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <InterviewsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/placement"
              element={
                <ProtectedRoute
                  allowedRoles={["student", "placement_admin", "recruiter"]}
                >
                  <PlacementPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}
