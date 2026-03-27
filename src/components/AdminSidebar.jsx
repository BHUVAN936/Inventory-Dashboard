import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function AdminSidebar({ setRole }) {

  const [time, setTime] = useState(new Date())
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="sidebar">

      {/* TOP SECTION */}
      <div className="sidebar-top">

        <h2>Inventory DashBoard</h2>

        {/* DATE + TIME */}
        <div className="sidebar-time">
          <p>{time.toLocaleDateString()}</p>
          <p>{time.toLocaleTimeString()}</p>
        </div>

        {/* MENU */}
        <ul className="sidebar-menu">
          <li onClick={() => navigate("/admin")}>Dashboard</li>
          <li onClick={() => navigate("/admin/products")}>Manage Products</li>
          <li onClick={() => navigate("/admin/analytics")}>Analytics</li>
        </ul>

      </div>

      {/* BOTTOM SECTION */}
      <div className="sidebar-bottom">
        <button className="logout-btn" onClick={() => setRole(null)}>
          Logout
        </button>
      </div>

    </div>
  )
}

export default AdminSidebar