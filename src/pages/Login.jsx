import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const email = form.email.trim().toLowerCase();
      const res = await api.get(`/users?email=${encodeURIComponent(email)}`);
      const account = res.data.find((item) => item.password === form.password);

      if (!account) {
        setError("Email or password is incorrect. Create an account if you are new.");
        return;
      }

      localStorage.setItem("user", JSON.stringify(account));
      window.dispatchEvent(new Event("autoverse-auth"));
      const destination = location.state?.from?.pathname || "/";
      navigate(destination, { replace: true });
    } catch {
      setError("Unable to connect to AutoVerse. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">WELCOME TO AUTOVERSE</p>
        <h1>Login to your account</h1>
        <p>Sign in to save vehicles, manage rentals and add vehicles to the collection.</p>

        <form onSubmit={submit}>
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
              autoComplete="current-password"
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </label>

          {error && <p className="error-message">{error}</p>}

          <button className="primary-button full" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p>New to AutoVerse? <Link to="/signup">Create an account</Link></p>
        <div className="demo-login">
          Demo account: <strong>demo@autoverse.com</strong> / <strong>demo123</strong>
        </div>
      </div>
    </div>
  );
}

export default Login;
