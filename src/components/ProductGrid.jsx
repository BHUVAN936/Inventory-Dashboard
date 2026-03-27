import React from "react";

function ProductGrid({products = [],isAdmin = false,increase,decrease,deleteProduct,toggleVisibility,addToCart,buyNow,selectedCategory}) {
  return (
    <div className="product-grid">
      {products.filter(product =>
          selectedCategory === "all"? true: product.category === selectedCategory
        )
        .map(product => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">₹{product.price}</p>
            {isAdmin ? (
              <div className="stock-control">
                <button className="btn-dec" onClick={() => decrease && decrease(product.id)} disabled={product.stock === 0}>  -</button>
                <span className="stock-value"> {product.stock}</span>
                <button className="btn-inc" onClick={() => increase && increase(product.id)}> +</button>
              </div>
            ) : (
              <p>Stock: {product.stock}</p>
            )}

            {product.stock === 0 && (
              <p className="out-stock">Product Unavailable</p>
            )}

            <div className="card-buttons">

              {isAdmin ? (
                <div className="admin-btn-group">

                  <button className={`btn-visible ${ product.visible ? "visible" : "hidden"}`}onClick={() =>
                      toggleVisibility && toggleVisibility(product.id)
                    }
                  >
                    {product.visible ? "Hide to user" : "Show to user"}
                  </button>

                  <button className="btn-delete" onClick={() =>
                      deleteProduct && deleteProduct(product.id)
                    }
                  > Delete </button>
                </div>
              ) : (
                <>
                  {product.stock > 0 ? (
                    <div className="user-btn-group">

                      <button
                        className="cart-btn"
                        onClick={() =>
                          addToCart && addToCart(product)
                        }
                      >
                        Add to Cart
                      </button>

                      <button
                        className="buy-btn"
                        disabled={product.stock === 0}
                        onClick={() =>
                          buyNow && buyNow(product)
                        }
                      >
                        Buy Now
                      </button>

                    </div>
                  ) : (
                    <p className="out-stock">Out of Stock</p>
                  )}
                </>
              )}

            </div>
          </div>
        ))}
    </div>
  )
}

export default ProductGrid