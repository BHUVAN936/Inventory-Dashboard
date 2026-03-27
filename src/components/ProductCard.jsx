function ProductCard({ product, addToCart, buyNow }) {

  const isOutOfStock = product.stock === 0

  return (
    <div className="product-card">

      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <p className="price">₹{product.price}</p>

      <p>Stock: {product.stock}</p>

      {isOutOfStock && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          Product Unavailable
        </p>
      )}

      {!isOutOfStock && (
        <div className="card-buttons">

          <button className="cart-btn" onClick={() => addToCart(product)}>  Add to Cart</button>
          <button className="buy-btn" disabled={product.stock === 0} onClick={() => buyNow(product)}>{product.stock === 0 ? "Out of Stock" : "Buy Now"}</button>
        </div>
      )}

    </div>
  )
}

export default ProductCard