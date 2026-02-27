import Sidebar from "./Sidebar"
import AddProduct from "./AddProduct"
import ProductGrid from "./ProductGrid"
import StatsCards from "./StatsCards"
import ChartsSection from "./ChartsSection"

function AdminDashboard({ setRole, products, setProducts }) {

  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now(), visible: false }]);
  };

  const increase = (id) => {
    setProducts(products.map(p =>
      p.id === id ? { ...p, stock: p.stock + 1 } : p
    ));
  };

  const decrease = (id) => {
    setProducts(products.map(p =>
      p.id === id && p.stock > 0 ? { ...p, stock: p.stock - 1 } : p
    ));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const toggleVisibility = (id) => {
    setProducts(products.map(p =>
      p.id === id ? { ...p, visible: !p.visible } : p
    ));
  };

  return (
    <div className="dashboard-layout">
      <Sidebar setRole={setRole} />

      <div className="dashboard-content">
        <div className="dashboard-container">
          <h1>Admin Dashboard</h1>

          <StatsCards products={products} />
          <ChartsSection products={products} />
          <AddProduct addProduct={addProduct} />

          <ProductGrid
            products={products}
            isAdmin={true}
            increase={increase}
            decrease={decrease}
            deleteProduct={deleteProduct}
            toggleVisibility={toggleVisibility}
          />

        </div>
      </div>
    </div>
  );
}

export default AdminDashboard