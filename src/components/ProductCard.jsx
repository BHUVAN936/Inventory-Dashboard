function ProductCard({ product,isAdmin,increase,decrease,deleteProduct}) {
  return (
    <div className="product-card">
      <img src={product.image} alt="product" />

      <h3>{product.name}</h3>
      <p className="price">₹{product.price}</p>
      <p>Stock: {product.stock}</p>

      {isAdmin && (
        <div className="card-buttons">
          <button onClick={() => increase(product.id)}>+</button>
          <button onClick={() => decrease(product.id)}>-</button>
          <button onClick={() => deleteProduct(product.id)}>Delete</button>
        </div>
      )}
    </div>
  );
}

export default ProductCard