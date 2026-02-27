import { Routes, Route, Navigate } from "react-router-dom"
import { useState } from "react"
import Login from "./components/Login"
import Signup from "./components/Signup"
import AdminDashboard from "./components/AdminDashboard"
import UserDashboard from "./components/UserDashboard"

import laptopImg from "./assets/laptop.jpg"
import headphonesImg from "./assets/headphones.jpg"
import mouseImg from "./assets/mouse.jpg"
import keyboardImg from "./assets/keyboard.jpg"
import monitorImg from "./assets/monitor.jpg"
import smartwatchImg from "./assets/smartwatch.jpg"
import tabletImg from "./assets/tablet.jpg"
import speakerImg from "./assets/speaker.jpg"
function App() {
  const [role, setRole] = useState(null);

  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 50000, stock: 10, image: laptopImg, visible: false },
    { id: 2, name: "Headphones", price: 3000, stock: 3, image: headphonesImg, visible: false },
    { id: 3, name: "Gaming Mouse", price: 1500, stock: 20, image: mouseImg, visible: false },
    { id: 4, name: "Mechanical Keyboard", price: 3200, stock: 15, image: keyboardImg, visible: false },
    { id: 5, name: "4K Monitor", price: 18000, stock: 6, image: monitorImg, visible: false },
    { id: 6, name: "Smart Watch", price: 6999, stock: 10, image: smartwatchImg, visible: false },
    { id: 7, name: "Tablet S9", price: 22000, stock: 5, image: tabletImg, visible: false },
    { id: 8, name: "Bluetooth Speaker", price: 2999, stock: 18, image: speakerImg, visible: false }
  ]);

  return (
    <Routes>

      <Route path="/" element={<Login setRole={setRole} />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/admin" element={role === "admin" ? ( <AdminDashboard  setRole={setRole}  products={products}  setProducts={setProducts}/>  )  : <Navigate to="/" />}  />
      <Route path="/user"  element={  role === "user"  ? (  <UserDashboard  setRole={setRole}  products={products.filter(p => p.visible)}  />  )  : <Navigate to="/" />  }  />

    </Routes>
  );
}

export default App