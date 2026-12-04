import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import SEO from '../components/SEO';
import { site } from '../data/site';
import { productCategories, getProductsByCategory } from '../data/products';
import '../styles/products.css';

const Products = () => {
  const location = useLocation();
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const hash = location.hash.replace(/^#/, '');
    if (hash && productCategories.some((c) => c.id === hash)) {
      setFilter(hash);
      requestAnimationFrame(() => {
        document.getElementById('products-catalog')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    }
  }, [location.hash]);

  const visible = useMemo(() => getProductsByCategory(filter), [filter]);

  const whatsappHref = (product) => {
    const text = [
      'Hello Zar-e-Fishan Interiors,',
      '',
      `I am interested in: ${product.name}`,
      `Category: ${productCategories.find((c) => c.id === product.category)?.label || product.category}`,
      '',
      'Please share more details.',
    ].join('\n');
    return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <>
      <SEO
        title="Products | ZAR-E-FISHAN INTERIORS"
        description="Browse wall decor, flooring, window blinds, wood work, false ceilings, doors and home décor from Zar-e-Fishan Interiors."
        image="/images/products/hero.jpg"
      />

      <section
        className="products-hero"
        style={{ '--products-hero-image': "url('/images/products/hero.jpg')" }}
      >
        <div className="container products-hero__copy">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="section-label">Catalogue</p>
            <h1>
              Premium Materials <em>& Finishes</em>
            </h1>
            <p>
              Explore wall panels, flooring, blinds, ceilings, furniture and décor —
              curated for refined residential and commercial interiors.
            </p>
          </motion.div>
        </div>
      </section>

      <section id="products-catalog" className="section products-page">
        <div className="container">
          <div className="products-filters" role="tablist" aria-label="Product categories">
            {productCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={filter === category.id}
                className={`products-filter ${filter === category.id ? 'is-active' : ''}`}
                onClick={() => setFilter(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          <motion.div layout className="products-grid">
            <AnimatePresence mode="popLayout">
              {visible.map((product, i) => (
                <motion.article
                  layout
                  key={product.id}
                  className="product-card"
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : (i % 8) * 0.02 }}
                >
                  <button
                    type="button"
                    className="product-card__media"
                    onClick={() => setSelected(product)}
                    aria-label={`View ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.alt || product.name}
                      width={600}
                      height={450}
                      loading="lazy"
                    />
                  </button>
                  <div className="product-card__body">
                    <p className="product-card__cat">
                      {productCategories.find((c) => c.id === product.category)?.label}
                    </p>
                    <h2>{product.name}</h2>
                    {product.description && (
                      <p className="product-card__desc">{product.description}</p>
                    )}
                    <div className="product-card__actions">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setSelected(product)}
                      >
                        View
                      </button>
                      <Link
                        className="btn btn-primary"
                        to={`/contact?product=${encodeURIComponent(product.name)}`}
                      >
                        Inquire / Order Now
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {visible.length === 0 && (
            <p className="products-empty">No products found in this category.</p>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="product-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="product-modal__dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="product-modal-title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="product-modal__close"
                onClick={() => setSelected(null)}
                aria-label="Close"
              >
                ×
              </button>
              <div className="product-modal__media">
                <img
                  src={selected.image}
                  alt={selected.alt || selected.name}
                />
              </div>
              <div className="product-modal__body">
                <p className="section-label">
                  {productCategories.find((c) => c.id === selected.category)?.label}
                </p>
                <h2 id="product-modal-title">{selected.name}</h2>
                <p>
                  {selected.description ||
                    'Enquire with Zar-e-Fishan Interiors for availability, finishes and installation guidance for this product.'}
                </p>
                <div className="product-card__actions">
                  <Link
                    className="btn btn-primary"
                    to={`/contact?product=${encodeURIComponent(selected.name)}`}
                  >
                    Inquire / Order Now
                  </Link>
                  <a
                    className="btn btn-secondary"
                    href={whatsappHref(selected)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Products;
