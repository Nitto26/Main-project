import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    full_name: "",
    phone: "",
    department: "",
    admission_year: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        admission_year: form.admission_year ? Number(form.admission_year) : null,
      };
      await register(payload);
      navigate("/login");
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container auth-box card">
      <h1>Student Registration</h1>
      {error && <div className="error-banner">{error}</div>}
      <form onSubmit={handleSubmit} className="form">
        <label>
          Full Name
          <input
            type="text"
            value={form.full_name}
            onChange={(e) => updateField("full_name", e.target.value)}
            required
          />
        </label>
        <label>
          Username
          <input
            type="text"
            value={form.username}
            onChange={(e) => updateField("username", e.target.value)}
            required
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            minLength={8}
            value={form.password}
            onChange={(e) => updateField("password", e.target.value)}
            required
          />
        </label>
        <label>
          Phone
          <input
            type="text"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
          />
        </label>
        <label>
          Department
          <input
            type="text"
            value={form.department}
            onChange={(e) => updateField("department", e.target.value)}
          />
        </label>
        <label>
          Admission Year
          <input
            type="number"
            value={form.admission_year}
            onChange={(e) => updateField("admission_year", e.target.value)}
          />
        </label>
        <button type="submit" disabled={submitting}>
          {submitting ? "Creating account..." : "Register as Student"}
        </button>
      </form>
      <p className="muted">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
