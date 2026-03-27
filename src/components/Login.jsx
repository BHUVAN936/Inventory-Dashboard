import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login({ setRole }) {
  const [selectedRole, setSelectedRole] = useState("user")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = () => {

    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    if (selectedRole === "admin") {
      if (username === "admin" && password === "admin123") {
        setRole("admin")
        localStorage.setItem("role", "admin")
        navigate("/admin")
      } else {
        alert("Invalid Admin Credentials")
      }
      return
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const validUser = users.find(
      (u) => u.username === username && u.password === password
    )

    if (!validUser) {
      alert("Invalid User Credentials")
      return
    }

    setRole("user")
    localStorage.setItem("role", "user")
    localStorage.setItem("currentUser", username)
    navigate("/user")
  }

  return (
    <div className="auth-wrapper">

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

          <input
            className="input"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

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

      <div className="auth-right">
        <div className="welcome-content">

          {/* ✅ Animated Typing Text */}
          <h1 className="typing-text">
            Welcome to <span className="highlight">Inventory System</span>
          </h1>

          <p className="tagline">
            Smart • Fast • Reliable Inventory Management
          </p>

          <div className="highlight-lines">
            <div>🚀 Boost your productivity with real-time stock updates</div>
            <div>📊 Make smarter decisions with powerful analytics</div>
            <div>🔐 Secure access with Admin & User roles</div>
            <div>⚡ Experience lightning-fast performance</div>
          </div>

        </div>
      </div>

      {/* ✅ Footer */}
      <div className="footer">
        © {new Date().getFullYear()} Inventory System | Designed by Bhuvan, Manikanta, Eswar
      </div>

    </div>
  )
}

export default Login