import { Routes, Route } from "react-router-dom"
import { useEffect, useState } from "react"
import SidebarAdmin from "./AdminSidebar"
import AddProduct from "./AddProduct"
import ProductGrid from "./ProductGrid"
import StatsCards from "./StatsCards"
import ChartsSection from "./ChartsSection"

function AdminDashboard({ setRole, products, setProducts }) {

  const [orders, setOrders] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("all")
  const categories = ["all", ...new Set(products.map(p => p.category))]

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || []
    setOrders(savedOrders)
  }, [])

  const addProduct = (product) => {
    setProducts([
      ...products,
      {
        ...product,
        id: Date.now(),
        visible: false
      }
    ])
  }

  const increase = (id) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, stock: p.stock + 1 } : p
      )
    )
  }

  const decrease = (id) => {
    setProducts(
      products.map((p) =>
        p.id === id && p.stock > 0
          ? { ...p, stock: p.stock - 1 }
          : p
      )
    )
  }

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  }
  const toggleVisibility = (id) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, visible: !p.visible } : p
      )
    )
  }

  return (
    <div className="dashboard-layout">

      <SidebarAdmin setRole={setRole} />

      <div className="dashboard-content">

        <Routes>
          <Route path="/" element={
              <>
                <h1>Admin Dashboard</h1>
                <StatsCards products={products} />
                <h2 style={{ marginTop: "25px" }}>Recent Orders</h2>

                {orders.length === 0 ? (
                  <p>No orders yet</p>
                ) : (
                  orders.slice(-5).reverse().map((order, index) => (
                    <div key={index} className="order-item">
                      <img src={order.image} width="60" />
                      <div style={{ flex: 1 }}>
                        <p><b>{order.customer}</b></p>
                        <p>{order.name}</p>
                        <p>Qty: {order.qty}</p>
                      </div>
                      <span>₹{order.price * order.qty}</span>
                      <span>{order.date}</span>
                    </div>
                  ))
                )}
              </>
            }
          />
          <Route path="/products" element={
              <>
                <AddProduct addProduct={addProduct} />
                <select
                  className="input"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === "all"
                        ? "All"
                        : cat.replace("-", " ").toUpperCase()}
                    </option>
                  ))}
                </select>

                <ProductGrid
                  products={products}
                  isAdmin={true}
                  increase={increase}
                  decrease={decrease}
                  deleteProduct={deleteProduct}
                  toggleVisibility={toggleVisibility}
                  selectedCategory={selectedCategory}
                />
              </>
            }
          />
          <Route path="/analytics" element={
              <>
                <h1>Analytics</h1>
                <ChartsSection products={products} />
              </>
            }
          />

        </Routes>

      </div>

    </div>
  )
}

export default AdminDashboard