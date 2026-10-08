import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("autoverse-auth"));
    window.dispatchEvent(new Event("autoverse-saved-updated"));
    navigate("/", { replace: true });
  }, [navigate]);

  return (
    <div className="auth-page">
      <div className="auth-card logout-card">
        <p className="eyebrow">AUTOVERSE</p>
        <h1>Logging you out...</h1>
        <p>Your session is being closed safely.</p>
      </div>
    </div>
  );
}

export default Logout;
