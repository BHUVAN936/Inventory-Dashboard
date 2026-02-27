import { useEffect, useState } from "react"

function Sidebar({ setRole }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="sidebar">
      <h2>Inventory</h2>

      <div className="time-box">
        {time.toLocaleDateString()}
        <br />
        {time.toLocaleTimeString()}
      </div>

      <ul>
        <li>Dashboard</li>
        <li>Products</li>
        <li>Reports</li>
      </ul>

      <button
        className="logout-btn"
        onClick={() => setRole(null)}
      >
        Logout
      </button>
    </div>
  );
}

export default Sidebar