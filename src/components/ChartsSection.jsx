import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer, CartesianGrid} from "recharts"

const ChartsSection = ({ products }) => {
  const topProducts = [...products]
    .sort((a, b) => b.stock - a.stock)
    .slice(0, 10);

  const lowStock = products.filter(p => p.stock < 25).length
  const mediumStock = products.filter(p => p.stock >= 25 && p.stock <= 50).length
  const highStock = products.filter(p => p.stock > 50).length

  const pieData = [
    { name: "Low Stock", value: lowStock, color: "#ef4444" },
    { name: "Medium Stock", value: mediumStock, color: "#facc15" },
    { name: "High Stock", value: highStock, color: "#22c55e" }
  ]

  return (
    <div className="charts-container">
      <div className="chart-box">
        <h3 style={{ marginBottom: "20px", color: "white" }}>Top 10 Products by Stock </h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart layout="vertical" data={topProducts} margin={{ left: 40 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.1)" />
            <XAxis type="number" stroke="#ffffff" tick={{ fill: "#ffffff" }} />
            <YAxis dataKey="name" type="category" stroke="#ffffff" width={150} tick={{ fill: "#ffffff", fontSize: 12 }}/>
            <Tooltip contentStyle={{
                backgroundColor: "#1e293b",
                border: "none",
                borderRadius: "8px",
                color: "white"
              }}
              itemStyle={{ color: "#ffffff" }}   
              labelStyle={{ color: "#ffffff" }}  
            />

            <Bar dataKey="stock" fill="#38bdf8" radius={[0, 8, 8, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-box">
        <h3 style={{ marginBottom: "20px", color: "white" }}> Stock Distribution </h3>

        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label={({ name, value }) => `${name}: ${value}`}
              labelLine={false}
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "none",
                borderRadius: "8px",
                color: "white"
              }}
              itemStyle={{ color: "#ffffff" }}   
              labelStyle={{ color: "#ffffff" }}  
            />

          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  )
}

export default ChartsSection