import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const emptyForm = { name: "", username: "", email: "", password: "" };

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await register(form);
      setDone(true);
      setTimeout(() => navigate("/login", { replace: true }), 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-mark">Planly</div>
        <h1 className="auth-title">Create your account</h1>
        <p className="auth-subtitle">Join Planly and take control of your daily tasks.</p>

        {done ? (
          <p className="form-success">Account created. Redirecting to sign in…</p>
        ) : (
          <form onSubmit={handleSubmit} className="form">
            <label className="field">
              <span className="field-label">Name</span>
              <input type="text" value={form.name} onChange={handleChange("name")} required autoFocus />
            </label>

            <label className="field">
              <span className="field-label">Username</span>
              <input type="text" value={form.username} onChange={handleChange("username")} required />
            </label>

            <label className="field">
              <span className="field-label">Email</span>
              <input type="email" value={form.email} onChange={handleChange("email")} required />
            </label>

            <label className="field">
              <span className="field-label">Password</span>
              <input
                type="password"
                value={form.password}
                onChange={handleChange("password")}
                required
                minLength={6}
              />
            </label>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
              {submitting ? "Creating…" : "Create account"}
            </button>
          </form>
        )}

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
