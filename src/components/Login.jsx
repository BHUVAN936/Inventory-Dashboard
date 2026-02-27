import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login({ setRole }) {
  const [selectedRole, setSelectedRole] = useState("user");
  const navigate = useNavigate();

  const handleLogin = () => {
    setRole(selectedRole);

    if (selectedRole === "admin") {
      navigate("/admin");
    } else {
      navigate("/user");
    }
  };

  return (
    <div className="auth-wrapper">

      {/* LEFT SIDE */}
      <div className="auth-left">
        <div className="auth-card">
          <h2>Inventory Login</h2>

          <select
            className="input"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
          >
            <option value="user">User Login</option>
            <option value="admin">Admin Login</option>
          </select>

          <input className="input" placeholder="Username" />
          <input className="input" type="password" placeholder="Password" />

          <button className="btn-primary" onClick={handleLogin}>
            Login
          </button>

          <p className="switch-text">
            Don’t have account?
            <span onClick={() => navigate("/signup")}>
              Signup
            </span>
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">
        <div className="welcome-content">
          <h1>Welcome to Inventory System</h1>
          <p>
            Manage products, track stock, monitor analytics
            and generate insights with a modern dashboard.
          </p>

          <div className="feature-box">
            <div>Real-time Stock Tracking</div>
            <div>Admin & User Roles</div>
            <div>Analytics Dashboard</div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Login