import { FaBox, FaWarehouse, FaRupeeSign, FaExclamationTriangle } from "react-icons/fa"

function StatsCards({ products }) {
  const totalProducts = products.length
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0)
  const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.stock,
    0
  )
  const lowStock = products.filter(p => p.stock < 10).length

  const data = [
    {
      title: "Total Products",
      value: totalProducts,
      icon: <FaBox />,
      color: "blue"
    },
    {
      title: "Total Stock",
      value: totalStock,
      icon: <FaWarehouse />,
      color: "green"
    },
    {
      title: "Total Value",
      value: `₹${totalValue.toFixed(2)}`,
      icon: <FaRupeeSign />,
      color: "purple"
    },
    {
      title: "Low Stock",
      value: lowStock,
      icon: <FaExclamationTriangle />,
      color: "red"
    }
  ]

  return (
    <div className="stats-grid">
      {data.map((item, i) => (
        <div className={`stat-card ${item.color}`} key={i}>
          <div className="icon">{item.icon}</div>
          <div>
            <h3>{item.title}</h3>
            <p>{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatsCards