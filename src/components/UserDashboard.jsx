import Sidebar from "./Sidebar"
import ProductGrid from "./ProductGrid"

function UserDashboard({ setRole, products }) {

  return (
    <div className="dashboard-layout">
      <Sidebar setRole={setRole} />

      <div className="dashboard-content">
        <h1>User Dashboard</h1>

        <ProductGrid
          products={products}
          isAdmin={false}
        />
      </div>
    </div>
  );
}

export default UserDashboard