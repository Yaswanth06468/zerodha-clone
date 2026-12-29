import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import { PRODUCTS_DATA } from '../data/productsData';
import './Products.css';

function Products() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  const scrollToProduct = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="products-page">
      {/* Products Hero */}
      <section className="products-hero" aria-labelledby="products-hero-heading">
        <div className="products-hero__grid-bg" aria-hidden="true" />
        <div className="container products-hero__inner">
          <p className="products-hero__eyebrow">
            <span className="products-hero__dot" aria-hidden="true" />
            <span>Product Ecosystem</span>
          </p>
          <h1 id="products-hero-heading" className="products-hero__title">
            Tools Built for Every{' '}
            <span className="products-hero__accent">Stage of Investing.</span>
          </h1>
          <p className="products-hero__description">
            Explore four original product concepts spanning modern trading,
            portfolio reporting, mutual fund investing, and developer APIs —
            each designed with calm, focused visual clarity.
          </p>

          <div className="products-hero__pills" aria-label="Jump to product section">
            {PRODUCTS_DATA.map((product) => (
              <button
                key={product.id}
                type="button"
                className="products-hero__pill"
                onClick={() => scrollToProduct(product.id)}
              >
                {product.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Four Product Sections */}
      <section className="products-showcase" aria-label="Platform products">
        <Reveal className="container products-showcase__grid">
          {PRODUCTS_DATA.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Reveal>
      </section>

      {/* Ecosystem CTA */}
      <section className="products-cta" aria-labelledby="products-cta-heading">
        <div className="container">
          <Reveal>
            <div className="products-cta__card">
              <div className="products-cta__glow products-cta__glow--blue" aria-hidden="true" />
              <div className="products-cta__glow products-cta__glow--violet" aria-hidden="true" />
              <div className="products-cta__content">
                <h2 id="products-cta-heading" className="products-cta__title">
                  Compare Costs or Start Exploring
                </h2>
                <p className="products-cta__description">
                  Review our illustrative sample pricing breakdown and interactive
                  estimator, or head back to the account-opening preview.
                </p>
                <div className="products-cta__actions">
                  <Link to="/pricing" className="products-cta__btn products-cta__btn--primary">
                    View Pricing &amp; Calculator
                  </Link>
                  <Link to="/#open-account" className="products-cta__btn products-cta__btn--secondary">
                    Open an Account
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default Products;
