import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const MODULES = [
  {
    title: "Module 1: Admissions & Academics",
    path: "/admissions",
    description: "Official identity, document verification, and academic records.",
  },
  {
    title: "Module 2: Career Analytics & Resume",
    path: "/career",
    description: "Skills, activities, FlameUp Score, and resume builder.",
  },
  {
    title: "Module 3: AI Mock Interview",
    path: "/interviews",
    description: "Role-based RAG mock interviews and answer evaluations.",
  },
  {
    title: "Module 4: Portfolio & Placement",
    path: "/placement",
    description: "Portfolios, companies, job postings, and placement tracking.",
  },
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="container">
      <div className="card">
        <h1>Dashboard</h1>
        <p>
          Signed in as <strong>{user.username}</strong> ({user.email}) — Role:{" "}
          <span className="role-badge">{user.role}</span>
        </p>
        {user.student_profile && (
          <p>
            Student ID: <strong>{user.student_profile.student_id}</strong> |{" "}
            {user.student_profile.full_name}
          </p>
        )}
      </div>

      <div className="grid">
        {MODULES.map((mod) => (
          <Link key={mod.path} to={mod.path} className="card module-card">
            <h3>{mod.title}</h3>
            <p className="muted">{mod.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
