import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import {
  ShoppingBag,
  ArrowLeft,
  Plus,
  Minus,
  CheckCircle,
} from "lucide-react";

import products from "../data/products";
import { useCart } from "../context/useCart";

function ProductDetailsPage() {
  const { slug } = useParams();

  const product = products.find(
    (item) => item.slug === slug
  );

  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return <h2>Product not found</h2>;
  }

  // Add selected product and package to cart
  const handleAddToCart = () => {
    const selectedPackage = product.sizes[selectedSize];

    addToCart(
      product,
      selectedPackage.weight,
      quantity
    );

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2500);
  };

  return (
    <section className="product-details">

      {/* Back button */}
      <Link to="/products" className="back-link">
        <ArrowLeft size={18} />
        Back to Products
      </Link>

      <div className="product-details-container">

        {/* Product Image */}
        <div className="product-details-image">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
            />
          ) : (
            <div className="image-placeholder">
              {product.name}
            </div>
          )}
        </div>

        {/* Product Information */}
        <div className="product-details-info">

          <span className="section-tag">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <h3>{product.malayalam}</h3>

          <p>{product.description}</p>

          {/* Ingredients */}
          <div className="product-ingredients">
            <h4>Ingredients</h4>
            <p>{product.ingredients}</p>
          </div>

          {/* Package Size Selection */}
          <h3>Select Package Size</h3>

          <div className="size-options">
            {product.sizes.map((size, index) => (
              <button
                key={size.weight}
                className={
                  selectedSize === index
                    ? "selected"
                    : ""
                }
                onClick={() => {
                  setSelectedSize(index);
                  setQuantity(1);
                  setAdded(false);
                }}
              >
                {size.weight}
              </button>
            ))}
          </div>

          {/* Quantity Selection */}
          <h3>Select Quantity</h3>

          <div className="quantity-selector">

            <button
              onClick={() =>
                setQuantity((prev) =>
                  Math.max(1, prev - 1)
                )
              }
              disabled={quantity === 1}
              aria-label="Decrease quantity"
            >
              <Minus size={16} />
            </button>

            <span>{quantity}</span>

            <button
              onClick={() =>
                setQuantity((prev) => prev + 1)
              }
              aria-label="Increase quantity"
            >
              <Plus size={16} />
            </button>

          </div>

          {/* Add to Cart */}
          <button
            className="product-button"
            onClick={handleAddToCart}
          >
            {added ? (
              <>
                <CheckCircle size={18} />
                Added to Cart!
              </>
            ) : (
              <>
                <ShoppingBag size={18} />
                Add to Cart
              </>
            )}
          </button>

          {/* Price Information */}
          <p className="product-note">
            Prices will be confirmed based on the selected
            package and availability.
          </p>

          {/* View Cart */}
          <Link to="/cart" className="view-cart-link">
            View Shopping Cart →
          </Link>

        </div>

      </div>

    </section>
  );
}

export default ProductDetailsPage;