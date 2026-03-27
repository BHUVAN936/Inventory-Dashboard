import { useState, useEffect } from "react"
import Sidebar from "./Sidebar"
import ProductCard from "./ProductCard"

function UserDashboard({ setRole, products, setProducts }) {  // ✅ added setProducts

  const [activePage, setActivePage] = useState("shop")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [cart, setCart] = useState([])
  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("orders")) || []
  )

  const [message, setMessage] = useState("")
  const [showCheckout, setShowCheckout] = useState(false)

  const [checkoutInfo, setCheckoutInfo] = useState({
    name: "",
    address: "",
    payment: "UPI"
  })

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  })

  const [isEditing, setIsEditing] = useState(true)
  const [profileImage, setProfileImage] = useState("")

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser")

    const savedProfile = JSON.parse(
      localStorage.getItem(`profile_${currentUser}`)
    )

    if (savedProfile) {
      setProfile(savedProfile)
      setProfileImage(savedProfile.image || "")
      setIsEditing(false)
    }
  }, [])

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfileImage(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const saveProfile = () => {
    if (!profile.name || !profile.email) {
      setMessage("Please fill required fields")
      setTimeout(() => setMessage(""), 2000)
      return
    }

    const fullProfile = { ...profile, image: profileImage }

    const currentUser = localStorage.getItem("currentUser")

    localStorage.setItem(
      `profile_${currentUser}`,
      JSON.stringify(fullProfile)
    )

    setMessage(`Welcome, ${profile.name} 🎉`)
    setTimeout(() => setMessage(""), 3000)

    setIsEditing(false)
  }

  // ✅ UPDATED ONLY THIS FUNCTION
  const addToCart = (product) => {
    if (product.stock === 0) {
      setMessage("Product unavailable")
      setTimeout(() => setMessage(""), 2000)
      return
    }

    // 🔥 reduce stock
    setProducts(prev =>
      prev.map(p =>
        p.id === product.id
          ? { ...p, stock: p.stock - 1 }
          : p
      )
    )

    const existing = cart.find(item => item.id === product.id)

    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, qty: 1 }])
    }

    setMessage("Added to cart")
    setTimeout(() => setMessage(""), 2000)
  }

  // ✅ UPDATED ONLY THIS FUNCTION
  const buyNow = (product) => {
    if (product.stock === 0) {
      setMessage("Product unavailable")
      setTimeout(() => setMessage(""), 2000)
      return
    }

    // 🔥 reduce stock
    setProducts(prev =>
      prev.map(p =>
        p.id === product.id
          ? { ...p, stock: p.stock - 1 }
          : p
      )
    )

    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id)

      if (existing) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      } else {
        return [...prevCart, { ...product, qty: 1 }]
      }
    })

    setActivePage("cart")
  }

  const increaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    ))
  }

  const decreaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    ))
  }

  const removeItem = (id) => {
  const itemToRemove = cart.find(item => item.id === id)

  // 🔥 restore stock
  setProducts(prev =>
    prev.map(p =>
      p.id === id
        ? { ...p, stock: p.stock + itemToRemove.qty }
        : p
    )
  )

  // remove from cart
  setCart(cart.filter(item => item.id !== id))
}

  const totalPrice = cart.reduce((sum, item) =>
    sum + item.price * item.qty, 0
  )

  const placeOrder = () => {
    const newOrders = cart.map(item => ({
      ...item,
      qty: item.qty,
      date: new Date().toLocaleDateString(),
      customer: checkoutInfo.name,
      address: checkoutInfo.address,
      payment: checkoutInfo.payment
    }))

    const updatedOrders = [...orders, ...newOrders]

    localStorage.setItem("orders", JSON.stringify(updatedOrders))

    setOrders(updatedOrders)
    setCart([])
    setShowCheckout(false)
    setActivePage("orders")
  }

  return (
    <div className="dashboard-layout">

      <Sidebar setRole={setRole} setActivePage={setActivePage} />

      <div className="dashboard-content">

        {message && <div className="success-msg">{message}</div>}
        {activePage === "shop" && (
          <>
            <select className="input" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
              <option value="all">All</option>

              {[...new Set(products.map(p => p.category))].map(cat => (
                <option key={cat} value={cat}>
                  {cat.toUpperCase()}
                </option>
              ))}
            </select>

            <div className="product-grid">
              {products
                .filter(product =>
                  selectedCategory === "all"
                    ? true
                    : product.category === selectedCategory
                )
                .map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                    buyNow={buyNow}
                  />
                ))}
            </div>
          </>
        )}
        {activePage === "cart" && (
          <div>
            <h2>My Cart</h2>

            {cart.length === 0 ? (
              <p>Cart is empty</p>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} width="60" />

                    <div style={{ flex: 1 }}>
                      <p>{item.name}</p>
                      <p>₹{item.price}</p>

                      <div className="qty-control">
                        <button onClick={() => decreaseQty(item.id)}>-</button>
                        <span>{item.qty}</span>
                        <button onClick={() => increaseQty(item.id)}>+</button>
                      </div>
                    </div>

                    <button className="btn-delete" onClick={() => removeItem(item.id)} >  ✕</button>
                  </div>
                ))}

                <h3>Total: ₹{totalPrice}</h3>

                <button className="checkout-btn" onClick={() => setShowCheckout(true)} > Pay </button>
              </>
            )}
          </div>
        )}

        {showCheckout && (
          <div className="checkout-modal">

            <h2>Payment</h2>

            <input
              placeholder="Full Name"
              value={checkoutInfo.name}
              onChange={(e) =>
                setCheckoutInfo({ ...checkoutInfo, name: e.target.value })
              }
            />

            <input
              placeholder="Address"
              value={checkoutInfo.address}
              onChange={(e) =>
                setCheckoutInfo({ ...checkoutInfo, address: e.target.value })
              }
            />

            <select
              value={checkoutInfo.payment}
              onChange={(e) =>
                setCheckoutInfo({ ...checkoutInfo, payment: e.target.value })
              }
            >
              <option>UPI</option>
              <option>Card</option>
              <option>Cash on Delivery</option>
            </select>

            <button className="checkout-btn" onClick={placeOrder}>
              Confirm Payment
            </button>

          </div>
        )}

        {activePage === "orders" && (
          <div>
            <h2>My Orders</h2>

            {orders.length === 0 ? (
              <p>No orders yet</p>
            ) : (
              orders.map((order, index) => (
                <div key={index} className="order-item">
                  <img src={order.image} width="60" />

                  <div style={{ flex: 1 }}>
                    <p>{order.name}</p>
                    <p>Qty: {order.qty || 1}</p>
                  </div>

                  <span>₹{order.price * (order.qty || 1)}</span>
                  <span>{order.date}</span>
                </div>
              ))
            )}
          </div>
        )}

        {activePage === "profile" && (
          <div className="profile-section">

            <h2>My Profile</h2>

            {isEditing ? (
              <>
                <input type="file" onChange={handleImageUpload} />

                {profileImage && (
                  <img src={profileImage} width="80" style={{ borderRadius: "50%" }} />
                )}

                <input
                  className="input"
                  placeholder="Full Name"
                  value={profile.name}
                  onChange={(e) =>
                    setProfile({ ...profile, name: e.target.value })
                  }
                />

                <input
                  className="input"
                  placeholder="Email"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                />

                <input
                  className="input"
                  placeholder="Phone"
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile({ ...profile, phone: e.target.value })
                  }
                />

                <input
                  className="input"
                  placeholder="Address"
                  value={profile.address}
                  onChange={(e) =>
                    setProfile({ ...profile, address: e.target.value })
                  }
                />

                <button className="btn-primary" onClick={saveProfile}>
                  Save Profile
                </button>
              </>
            ) : (
              <div className="profile-card modern-card">
                <div className="profile-top">
                  <div className="profile-image-wrapper">
                    <img
                      src={profileImage || "https://via.placeholder.com/100"}
                      className="profile-image"
                    />
                  </div>

                  <div className="profile-info">
                    <h2>{profile.name}</h2>
                    <p className="email">{profile.email}</p>
                  </div>
                </div>

                <div className="profile-details">
                  <div className="detail-box">
                    <span> Phone</span>
                    <p>{profile.phone || "Not added"}</p>
                  </div>

                  <div className="detail-box">
                    <span> Address</span>
                    <p>{profile.address || "Not added"}</p>
                  </div>
                </div>  

                <button
                  className="edit-btn"
                  onClick={() => setIsEditing(true)}
                >
                   Edit Profile
                </button>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  )
}

export default UserDashboard