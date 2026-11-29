import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import SEO from '../components/SEO';
import { services } from '../data/services';
import '../styles/services.css';

const Services = () => {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduceMotion ? 0 : 0.5 },
  };

  return (
    <>
      <SEO
        title="Our Services | ZAR-E-FISHAN INTERIORS"
        description="PVC and WPC wall panels, vinyl, wood and SPC flooring, wallpapers, blinds, false ceilings, UV marble sheets, artificial grass, custom wood works and home décor in Karachi."
      />

      <section className="section services-hero">
        <div className="container services-hero__grid">
          <motion.div
            className="services-hero__copy"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="section-label">Services</p>
            <h1>
              Premium Interior Solutions <em>for Every Space</em>
            </h1>
            <p>
              From wall panels and flooring to blinds, ceilings and finishing décor —
              Zar-e-Fishan Interiors delivers materials and craftsmanship suited to
              Karachi homes and workplaces.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Request a Quote →
            </Link>
          </motion.div>
          <motion.div
            className="services-hero__media"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.08 }}
          >
            <img
              src="/images/services/pvc-wpc-wall-panels.jpg"
              alt="Premium interior wall panel installation"
              width={1000}
              height={750}
              loading="eager"
            />
          </motion.div>
        </div>
      </section>

      <section className="section services-catalog">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="section-label">What We Offer</p>
            <h2 className="section-title">Twelve Focused Services</h2>
            <p className="section-subtitle">
              Clear options, practical finishes and professional installation guidance.
            </p>
          </div>

          <div className="services-card-grid">
            {services.map((service, i) => (
              <motion.article
                key={service.id}
                id={service.slug}
                className="service-card"
                {...fadeUp}
                transition={{
                  ...fadeUp.transition,
                  delay: reduceMotion ? 0 : (i % 3) * 0.06,
                }}
              >
                <Link
                  to={`/contact?service=${service.slug}`}
                  className="service-card__media"
                  aria-label={`Enquire about ${service.title}`}
                >
                  <img
                    src={service.image}
                    alt={service.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                  />
                </Link>
                <div className="service-card__body">
                  <h3>{service.title}</h3>
                  <p>{service.shortDescription}</p>
                  <Link
                    to={`/contact?service=${service.slug}`}
                    className="service-card__cta"
                  >
                    Get a Quote
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <motion.div className="cta-band" {...fadeUp}>
            <div className="cta-band__left">
              <span className="cta-band__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-5H10v5H5a1 1 0 0 1-1-1v-8.5Z" />
                </svg>
              </span>
              <h2>Not sure which finish suits your space?</h2>
            </div>
            <Link to="/contact?service=general" className="btn btn-ghost">
              Talk to Us →
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Services;
