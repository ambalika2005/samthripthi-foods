import { ShoppingBag, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import products from "../data/products";

function Products() {
  return (
    <section className="products-section" id="products">

      <div className="section-heading">
        <span className="section-tag">OUR COLLECTION</span>

        <h2>
          Goodness for Every <span>Kitchen</span>
        </h2>

        <p>
          Explore our range of food products, prepared for
          everyday cooking and traditional Kerala flavours.
        </p>
      </div>

      <div className="products-grid">

        {products.map((product) => (

          <article className="product-card" key={product.id}>

            <div className="product-image">

              <img
                src={product.image}
                alt={product.name}
              />

              <span className="product-category">
                {product.category}
              </span>

            </div>

            <div className="product-info">

              <span className="product-malayalam">
                {product.malayalam}
              </span>

              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <Link
                to={`/products/${product.slug}`}
                className="product-button"
              >
                <ShoppingBag size={17} />
                View Product
                <ArrowRight size={16} />
              </Link>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Products;