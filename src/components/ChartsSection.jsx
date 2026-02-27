import { BarChart,Bar,XAxis,YAxis,Tooltip,PieChart,Pie,Cell,ResponsiveContainer} from "recharts"

function ChartsSection({ products }) {
  const COLORS = ["#4f46e5", "#9333ea", "#16a34a", "#f59e0b"];

  return (
    <div className="charts-container">
      <div className="chart-box">
        <h3>Stock Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={products}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="stock" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-box">
        <h3>Stock Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={products}
              dataKey="stock"
              nameKey="name"
              outerRadius={100}
              label
            >
              {products.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ChartsSection