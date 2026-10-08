import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const name = form.name.trim();
      const email = form.email.trim().toLowerCase();
      const password = form.password;

      const exists = await api.get(`/users?email=${encodeURIComponent(email)}`);
      if (exists.data.length) {
        setError("An account with this email already exists. Please login.");
        return;
      }

      await api.post("/users", { name, email, password });
      navigate("/login", { replace: true, state: { registered: true } });
    } catch {
      setError("Unable to create the account. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">JOIN AUTOVERSE</p>
        <h1>Create your account</h1>
        <p>Anyone can create an account and use AutoVerse to save and manage vehicles.</p>

        <form onSubmit={submit}>
          <label>Full name
            <input
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </label>

          <label>Email
            <input
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </label>

          <label>Password
            <input
              type="password"
              autoComplete="new-password"
              placeholder="Minimum 6 characters"
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </label>

          {error && <p className="error-message">{error}</p>}
          <button className="primary-button full" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p>Already registered? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}

export default Signup;
