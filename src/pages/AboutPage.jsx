import { Leaf, Heart, Factory, Users } from "lucide-react";

function AboutPage() {
  return (
    <section className="about-page">

      <div className="about-hero">
        <span>OUR STORY</span>
        <h1>Bringing Goodness to Every Kitchen</h1>
        <p>
          Welcome to Samthripthi Food Products,
          a family-owned food manufacturing business
          from Mupliyam, Thrissur, Kerala.
        </p>
      </div>

      <div className="about-content">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
            alt="Fresh food ingredients"
          />
        </div>

        <div className="about-text">
          <span className="section-tag">WHO WE ARE</span>

          <h2>
            A Family Business with a Vision
          </h2>

          <p>
            Samthripthi Food Products is a family-owned
            food manufacturing business based in
            Mupliyam, Thrissur, Kerala.
          </p>

          <p>
            We offer everyday kitchen essentials,
            including chilli powder, turmeric powder,
            coriander powder, rice flour, rava and
            traditional Kerala avalose podi.
          </p>

          <p>
            Our vision is to grow into a recognised
            food products brand while building lasting
            relationships with our customers.
          </p>

        </div>
      </div>

      <div className="about-values">

        <div>
          <Leaf />
          <h3>Everyday Essentials</h3>
          <p>Products for everyday cooking.</p>
        </div>

        <div>
          <Heart />
          <h3>Family Owned</h3>
          <p>A family business with a vision to grow.</p>
        </div>

        <div>
          <Factory />
          <h3>Local Manufacturing</h3>
          <p>Based in Mupliyam, Thrissur.</p>
        </div>

        <div>
          <Users />
          <h3>Customer Focused</h3>
          <p>Serving individual customers and wholesalers.</p>
        </div>

      </div>

    </section>
  );
}

export default AboutPage;