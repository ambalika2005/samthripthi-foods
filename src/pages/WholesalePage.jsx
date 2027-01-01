import { useState } from "react";
import { Store, Package, Truck, Send, Plus, Trash2 } from "lucide-react";

const products = [
  "Chilli Powder",
  "Turmeric Powder",
  "Coriander Powder",
  "Rice Flour",
  "Rava",
  "Avalose Podi",
];

function WholesalePage() {
  const [formData, setFormData] = useState({
    shopName: "",
    ownerName: "",
    phone: "",
    email: "",
    address: "",
    district: "",
    requirements: "",
  });

  const [orderItems, setOrderItems] = useState([
    { product: "", packaging: "", quantity: "", unit: "kg" },
  ]);

  const addItem = () => {
    setOrderItems([
      ...orderItems,
      { product: "", packaging: "", quantity: "", unit: "kg" },
    ]);
  };

  const removeItem = (index) => {
    if (orderItems.length === 1) return;

    setOrderItems(orderItems.filter((_, i) => i !== index));
  };

  const updateItem = (index, field, value) => {
    const updated = [...orderItems];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    if (field === "packaging") {
      updated[index].unit =
        value === "Bulk (loose)" ? "kg" : "packets";
    }

    setOrderItems(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const enquiry = {
      businessDetails: formData,
      products: orderItems,
    };

    console.log("Wholesale Enquiry:", enquiry);

    alert(
      "Your wholesale enquiry has been prepared! We will connect the form to Samthripthi's enquiry system next."
    );
  };

  return (
    <div className="wholesale-page">

      {/* HERO SECTION */}
      <section className="wholesale-hero">
        <span>FOR RETAILERS & BUSINESS PARTNERS</span>

        <h1>
          Grow Your Business
          <br />
          With Samthripthi
        </h1>

        <p>
          Quality food products for your business.
          Order retail packets in bulk or request larger
          wholesale quantities.
        </p>
      </section>

      {/* BENEFITS SECTION */}
      <section className="wholesale-benefits">

        <div className="wholesale-benefit-card">
          <Store size={30} />

          <h3>For Retailers</h3>

          <p>
            Wholesale supply for grocery shops,
            supermarkets and retailers.
          </p>
        </div>

        <div className="wholesale-benefit-card">
          <Package size={30} />

          <h3>Flexible Quantities</h3>

          <p>
            Order packaged products or bulk quantities
            according to your business needs.
          </p>
        </div>

        <div className="wholesale-benefit-card">
          <Truck size={30} />

          <h3>Supply Enquiries</h3>

          <p>
            Discuss pricing, availability and delivery
            directly with our team.
          </p>
        </div>

      </section>

      {/* WHOLESALE FORM */}
      <section className="wholesale-form-section">

        <div className="wholesale-form-heading">
          <span>LET'S WORK TOGETHER</span>

          <h2>Wholesale Order Enquiry</h2>

          <p>
            Share your business details and product
            requirements. Our team will contact you
            with pricing and further information.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* BUSINESS DETAILS */}
          <div className="form-group-section">

            <h3>01. Business Details</h3>

            <div className="wholesale-grid">

              <input
                type="text"
                placeholder="Shop / Business Name"
                required
                value={formData.shopName}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    shopName: e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Owner / Contact Person"
                required
                value={formData.ownerName}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    ownerName: e.target.value,
                  })
                }
              />

              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    phone: e.target.value,
                  })
                }
              />

              <input
                type="email"
                placeholder="Email Address (Optional)"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="District"
                required
                value={formData.district}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    district: e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Business Address"
                required
                value={formData.address}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    address: e.target.value,
                  })
                }
              />

            </div>

          </div>

          {/* PRODUCT DETAILS */}
          <div className="form-group-section">

            <h3>02. Products Required</h3>

            <p className="form-helper-text">
              Add each product and specify the required
              packaging and quantity.
            </p>

            {orderItems.map((item, index) => (

              <div className="wholesale-order-row" key={index}>

                <select
                  required
                  value={item.product}
                  onChange={(e) =>
                    updateItem(index, "product", e.target.value)
                  }
                >
                  <option value="">Select Product</option>

                  {products.map((product) => (
                    <option key={product} value={product}>
                      {product}
                    </option>
                  ))}

                </select>

                <select
                  required
                  value={item.packaging}
                  onChange={(e) =>
                    updateItem(index, "packaging", e.target.value)
                  }
                >
                  <option value="">Packaging Type</option>
                  <option value="100g packet">100g Packet</option>
                  <option value="250g packet">250g Packet</option>
                  <option value="500g packet">500g Packet</option>
                  <option value="1kg packet">1kg Packet</option>
                  <option value="Bulk (loose)">Bulk (Loose)</option>
                </select>

                <div className="quantity-input-wrapper">

                  <input
                    type="number"
                    min="1"
                    step="any"
                    placeholder={
                      item.packaging === "Bulk (loose)"
                        ? "Quantity in kg"
                        : "Number of packets"
                    }
                    required
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(index, "quantity", e.target.value)
                    }
                  />

                  <span>
                    {item.unit}
                  </span>

                </div>

                <button
                  type="button"
                  className="remove-item-btn"
                  onClick={() => removeItem(index)}
                  disabled={orderItems.length === 1}
                  aria-label="Remove product"
                  title="Remove product"
                >
                  <Trash2 size={18} />
                </button>

              </div>

            ))}

            <button
              type="button"
              className="add-item-btn"
              onClick={addItem}
            >
              <Plus size={17} />
              Add Another Product
            </button>

          </div>

          {/* ADDITIONAL REQUIREMENTS */}
          <div className="form-group-section">

            <h3>03. Additional Information</h3>

            <textarea
              placeholder="Tell us about your requirements, preferred delivery location, regular order quantities or any other details..."
              rows="5"
              value={formData.requirements}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  requirements: e.target.value,
                })
              }
            />

          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="wholesale-submit-btn"
          >
            <Send size={18} />
            Submit Wholesale Enquiry
          </button>

          <p className="form-note">
            Submitting this form is an enquiry, not a confirmed order.
            Our team will contact you to discuss pricing and availability.
          </p>

        </form>

      </section>

    </div>
  );
}

export default WholesalePage;
