import { Link } from "react-router-dom";
import { ArrowRight, Leaf } from "lucide-react";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <span className="hero-tag">
          <Leaf size={16} />
          AUTHENTIC TASTE, ROOTED IN TRADITION
        </span>

        <h1>
          Bringing the Taste
          <br />
          of <span>Tradition</span>
          <br />
          to Your Home.
        </h1>

        <p>
          Pure spices and traditional food products, carefully prepared
          to bring freshness, flavour and happiness to every meal.
        </p>

        <div className="hero-buttons">

          <Link to="/products" className="primary-btn">
            Explore Products <ArrowRight size={18} />
          </Link>

          <Link to="/about" className="secondary-btn">
            Our Story
          </Link>

        </div>

        <div className="hero-location">
          <span>✦</span>
          SAMTHRIPTHI FOOD PRODUCTS · MUPLIYAM, THRISSUR
        </div>

      </div>

      <div className="hero-decoration">
        <div className="hero-circle">
          <span>സംതൃപ്തി</span>
          <small>FOOD PRODUCTS</small>
        </div>
      </div>

    </section>
  );
}

export default Hero;