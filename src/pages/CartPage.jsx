import { Link } from "react-router-dom";
import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "../context/useCart";

function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <section className="cart-page">
        <div className="empty-cart">
          <ShoppingBag size={55} />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/products" className="cart-shop-button">
            Explore Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-container">
        <div className="cart-heading">
          <div>
            <span className="section-tag">YOUR SELECTION</span>
            <h1>Shopping Cart</h1>
            <p>Review your selected Samthripthi products.</p>
          </div>

          <button className="clear-cart-button" onClick={clearCart}>
            Clear Cart
          </button>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div
                className="cart-item"
                key={`${item.id}-${item.size}`}
              >
                <div className="cart-item-image">
                  {item.image ? (
                    <img src={item.image} alt={item.name} />
                  ) : (
                    <ShoppingBag size={35} />
                  )}
                </div>

                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>Package: {item.size}</p>

                  <div className="cart-quantity">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.size,
                          item.quantity - 1
                        )
                      }
                      disabled={item.quantity === 1}
                    >
                      <Minus size={15} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.size,
                          item.quantity + 1
                        )
                      }
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                <button
                  className="remove-cart-item"
                  onClick={() => removeFromCart(item.id, item.size)}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={19} />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Products</span>
              <strong>
                {cartItems.reduce(
                  (total, item) => total + item.quantity,
                  0
                )}
              </strong>
            </div>

            <p className="cart-summary-note">
              Product prices and delivery charges will be confirmed
              by our team after receiving your order request.
            </p>

            <Link to="/checkout" className="checkout-button">
              Proceed to Order Enquiry
            </Link>

            <Link to="/products" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CartPage;