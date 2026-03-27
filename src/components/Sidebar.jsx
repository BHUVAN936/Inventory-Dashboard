import { useEffect, useState } from "react";

function Sidebar({ setRole, setActivePage }) {

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="sidebar">

      {/* TOP */}
      <div className="sidebar-top">
        <h2>Inventory Dashboard</h2>

        {/* DATE & TIME */}
        <div className="sidebar-time">
          <p>{time.toLocaleDateString()}</p>
          <p>{time.toLocaleTimeString()}</p>
        </div>

        {/* MENU */}
        <ul className="sidebar-menu">
          <li onClick={() => setActivePage("shop")}>Shop</li>
          <li onClick={() => setActivePage("cart")}>My Cart</li>
          <li onClick={() => setActivePage("orders")}>My Orders</li>
          <li onClick={() => setActivePage("profile")}>My Profile</li>
        </ul>
      </div>

      {/* BOTTOM */}
      <div className="sidebar-bottom">
        <button className="logout-btn" onClick={() => setRole(null)}>
          Logout
        </button>
      </div>

    </div>
  );
}

export default Sidebar;