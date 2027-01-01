import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowLeft, Send } from "lucide-react";

import { useCart } from "../context/useCart";
import business from "../data/business";

function CheckoutPage() {
  const { cartItems } = useCart();

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    district: "",
    instructions: "",
  });

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const orderDetails = cartItems
      .map(
        (item, index) =>
          `${index + 1}. ${item.name}
Package: ${item.size}
Quantity: ${item.quantity} packet(s)`
      )
      .join("\n\n");

    const message = `
Hello ${business.name}!

I would like to place an order.

ORDER DETAILS
${orderDetails}

CUSTOMER DETAILS
Name: ${customer.name}
Phone: ${customer.phone}
Address: ${customer.address}
District: ${customer.district}

Additional Instructions:
${customer.instructions || "None"}

Please confirm the total price and delivery details.

Thank you!
`;

    const whatsappURL = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.location.href = whatsappURL;
  };

  if (cartItems.length === 0) {
    return (
      <section className="checkout-page">
        <div className="checkout-empty">
          <ShoppingBag size={50} />
          <h2>Your cart is empty</h2>
          <Link to="/products">
            Explore Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-page">

      <div className="checkout-container">

        <Link to="/cart" className="back-link">
          <ArrowLeft size={18} />
          Back to Cart
        </Link>

        <div className="checkout-heading">
          <span className="section-tag">
            ALMOST THERE!
          </span>

          <h1>Complete Your Order</h1>

          <p>
            Enter your details and send your order
            directly to Samthripthi.
          </p>
        </div>

        <div className="checkout-layout">

          {/* Customer Form */}

          <form
            className="checkout-form"
            onSubmit={handleSubmit}
          >

            <h2>Customer Information</h2>

            <div className="form-group">
              <label>Full Name *</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={customer.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Mobile Number *</label>

              <input
                type="tel"
                name="phone"
                placeholder="Enter your mobile number"
                value={customer.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                maxLength="10"
                title="Enter a valid 10-digit mobile number"
                required
              />
            </div>

            <div className="form-group">
              <label>Delivery Address *</label>

              <textarea
                name="address"
                placeholder="House name, street, place, PIN code"
                value={customer.address}
                onChange={handleChange}
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label>District *</label>

              <input
                type="text"
                name="district"
                placeholder="Enter your district"
                value={customer.district}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Additional Instructions</label>

              <textarea
                name="instructions"
                placeholder="Any special requests? (Optional)"
                value={customer.instructions}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <button
              type="submit"
              className="whatsapp-order-button"
            >
              <Send size={19} />
              Send Order via WhatsApp
            </button>

            <p className="checkout-note">
              Your order request will be sent to
              Samthripthi through WhatsApp. Our team
              will contact you to confirm pricing
              and delivery.
            </p>

          </form>

          {/* Order Summary */}

          <div className="checkout-summary">

            <h2>Your Order</h2>

            {cartItems.map((item) => (
              <div
                className="checkout-item"
                key={`${item.id}-${item.size}`}
              >
                <div>
                  <h4>{item.name}</h4>
                  <p>{item.size} × {item.quantity}</p>
                </div>

                <span>
                  {item.quantity} packet(s)
                </span>
              </div>
            ))}

            <div className="checkout-total">
              <span>Total Packets</span>

              <strong>
                {cartItems.reduce(
                  (total, item) => total + item.quantity,
                  0
                )}
              </strong>
            </div>

            <p>
              Final pricing will be confirmed
              by our team.
            </p>

          </div>

        </div>
      </div>

    </section>
  );
}

export default CheckoutPage;