import React from "react";

function ProductGrid({
  products,
  isAdmin,
  increase,
  decrease,
  deleteProduct,
  toggleVisibility
}) {

  if (!products || products.length === 0) {
    return <p>No products available</p>;
  }

  return (
    <div className="product-grid">

      {products.map((product) => (
        <div key={product.id} className="product-card">

          <img src={product.image} alt={product.name} />

          <h3>{product.name}</h3>

          <p className="price">₹{product.price}</p>

          <p>Stock: {product.stock}</p>

          {/* ADMIN CONTROLS */}
          {isAdmin && (
            <div className="card-buttons">

              <button onClick={() => increase(product.id)}>
                +
              </button>

              <button onClick={() => decrease(product.id)}>
                -
              </button>

              <button onClick={() => deleteProduct(product.id)}>
                Delete
              </button>

              {/* Add to User / Visible Toggle */}
              <button
                style={{
                  background: product.visible ? "green" : "gray",
                  color: "white",
                  marginTop: "8px"
                }}
                onClick={() => toggleVisibility(product.id)}
              >
                {product.visible ? "Visible to User" : "Add to User"}
              </button>

            </div>
          )}

        </div>
      ))}

    </div>
  );
}

export default ProductGrid;