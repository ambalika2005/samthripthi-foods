import { MapPin, Clock, MessageCircle } from "lucide-react";

function ContactPage() {
  return (
    <div className="contact-page">

      <section className="contact-hero">
        <span>GET IN TOUCH</span>
        <h1>We'd Love to Hear From You</h1>
        <p>
          Have questions about our products or interested
          in wholesale orders? Get in touch with us.
        </p>
      </section>

      <section className="contact-content">

        <div className="contact-info">

          <h2>Contact Information</h2>

          <p>
            Visit our factory or contact us for product
            enquiries and orders.
          </p>

          <div className="contact-item">
            <MapPin />
            <div>
              <h3>Our Location</h3>
              <p>Mupliyam, Thrissur, Kerala, India</p>
            </div>
          </div>

          <div className="contact-item">
            <FactoryIcon />
            <div>
              <h3>Business</h3>
              <p>Samthripthi Food Products</p>
            </div>
          </div>

          <div className="contact-item">
            <Clock />
            <div>
              <h3>Factory Visits</h3>
              <p>Contact us to arrange a visit.</p>
            </div>
          </div>

        </div>

        <div className="contact-form">

          <h2>Send an Enquiry</h2>
          <p>Tell us what you're looking for.</p>

          <form onSubmit={(e) => e.preventDefault()}>

            <label>Your Name</label>
            <input type="text" placeholder="Enter your name" required />

            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />

            <label>Phone Number</label>
            <input type="tel" placeholder="Enter your phone number" required />

            <label>Enquiry Type</label>
            <select required>
              <option value="">Select enquiry type</option>
              <option>Product Enquiry</option>
              <option>Individual Order</option>
              <option>Wholesale Order</option>
              <option>Other</option>
            </select>

            <label>Your Message</label>
            <textarea
              rows="4"
              placeholder="How can we help you?"
              required
            />

            <button type="submit">
              Send Enquiry <MessageCircle size={18} />
            </button>

          </form>

        </div>

      </section>

      <section className="location-section">
        <h2>Find Us in Mupliyam</h2>
        <p>Visit Samthripthi Food Products, Thrissur, Kerala.</p>

        <iframe
          title="Samthripthi Location"
          src="https://maps.google.com/maps?q=Mupliyam%2C%20Thrissur%2C%20Kerala&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="350"
          style={{ border: 0, borderRadius: "10px" }}
          loading="lazy"
          allowFullScreen
        />
      </section>

    </div>
  );
}

function FactoryIcon() {
  return <MapPin />;
}

export default ContactPage;