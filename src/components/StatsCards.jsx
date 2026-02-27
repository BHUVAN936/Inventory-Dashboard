function StatsCards({ products }) {
  const totalProducts = products.length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.stock,
    0
  );
  const lowStock = products.filter(p => p.stock < 5).length;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <h3>Total Products</h3>
        <p>{totalProducts}</p>
      </div>

      <div className="stat-card">
        <h3>Total Stock</h3>
        <p>{totalStock}</p>
      </div>

      <div className="stat-card">
        <h3>Total Value</h3>
        <p>₹{totalValue}</p>
      </div>

      <div className="stat-card">
        <h3>Low Stock</h3>
        <p>{lowStock}</p>
      </div>
    </div>
  );
}

export default StatsCards