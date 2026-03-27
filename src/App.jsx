import { Routes, Route, Navigate } from "react-router-dom"
import { useState, useEffect } from "react"
import Login from "./components/Login"
import Signup from "./components/Signup"
import AdminDashboard from "./components/AdminDashboard"
import UserDashboard from "./components/UserDashboard"

function App() {

  const [role, setRole] = useState(
    localStorage.getItem("role") || null
  )

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products")
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    if (products.length === 0) {
      fetch("https://dummyjson.com/products?limit=100&sortBy=id&order=desc")
        .then(res => res.json())
        .then(data => {
          const formattedProducts = data.products.map(product => ({
            id: product.id,
            name: product.title,
            price: product.price,
            stock: product.stock,
            image: product.thumbnail,
            category: product.category,
            visible: true  
          }))
          setProducts(formattedProducts)
        })
        .catch(err => console.log(err))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products))
  }, [products])

  return (
    <Routes>
      <Route path="/" element={<Login setRole={setRole} />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin/*" element={
          role === "admin" ? (
            <AdminDashboard
              setRole={setRole}
              products={products}
              setProducts={setProducts}
            />
          ) : (
            <Navigate to="/" />
          )
        }
      />

      <Route path="/user" element={
          role === "user" ? (
            <UserDashboard
              setRole={setRole}
              products={products.filter(p => p.visible)}
              setProducts={setProducts}
            />
          ) : (
            <Navigate to="/" />
          )
        }
      />

    </Routes>
  ) 
}

export default App