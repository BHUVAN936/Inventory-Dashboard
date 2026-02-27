import { useNavigate } from "react-router-dom"

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="auth-wrapper">

      {/* LEFT SIDE */}
      <div className="auth-left">
        <div className="auth-card">
          <h2>Create Account</h2>

          <input type="text" placeholder="Username" className="input" />
          <input type="password" placeholder="Password" className="input" />

          <button
            className="btn-primary"
            onClick={() => navigate("/")}
          >
            Create Account
          </button>

          <p className="switch-text">
            Already have account?
            <span onClick={() => navigate("/")}> Login</span>
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">
        <div className="welcome-content">
          <h1>Join Inventory System</h1>
          <p>
            Create your account and start managing your
            products with powerful analytics tools.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Signup