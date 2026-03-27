import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Signup() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleSignup = () => {

    if (!username || !password) {
      alert("Fill all fields")
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || []

    const exists = users.find(u => u.username === username)
    if (exists) {
      alert("User already exists")
      return
    }

    users.push({ username, password })

    localStorage.setItem("users", JSON.stringify(users))
    alert("Signup successful!")
    navigate("/")
  }

  return (
    <div className="auth-wrapper">

      <div className="auth-left">
        <div className="auth-card">
          <h2>Signup</h2>

          <input className="input" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)}/>
          <input className="input" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
          <button className="btn-primary" onClick={handleSignup}>Signup </button>
          <p className="switch-text">
            Already have account?
            <span onClick={() => navigate("/")}>
              Login
            </span>
          </p>
        </div>
      </div>

    </div>
  )
}

export default Signup