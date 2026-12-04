import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import SEO from '../components/SEO';
import HeroVideo from '../components/HeroVideo';
import { homeServiceCards, iconBarServices } from '../data/site';
import { howWeWorkSteps } from '../data/services';
import { featuredProjects } from '../data/projects';
import { testimonials, hasSampleTestimonials } from '../data/testimonials';
import '../styles/home.css';

const ServiceIconSvg = ({ type }) => {
  const common = {
    viewBox: '0 0 24 24',
    width: '20',
    height: '20',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.5',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (type) {
    case 'panels':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="7" height="16" rx="1" />
          <rect x="13" y="4" width="7" height="16" rx="1" />
        </svg>
      );
    case 'vinyl':
      return (
        <svg {...common}>
          <path d="M4 8h16v10H4z" />
          <path d="M4 12h16M8 8v10M16 8v10" />
        </svg>
      );
    case 'wood':
      return (
        <svg {...common}>
          <path d="M4 7h16v10H4z" />
          <path d="M4 10.5h16M4 14h16" />
        </svg>
      );
    case 'wallpaper':
      return (
        <svg {...common}>
          <rect x="5" y="4" width="14" height="16" rx="1" />
          <path d="M9 8c2 2 4 2 6 0M9 13c2 2 4 2 6 0" />
        </svg>
      );
    case 'blinds':
      return (
        <svg {...common}>
          <path d="M5 5h14M5 9h14M5 13h14M5 17h14M12 5v14" />
        </svg>
      );
    case 'ceiling':
      return (
        <svg {...common}>
          <path d="M4 18V9l8-4 8 4v9" />
          <path d="M4 11h16" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M12 4l1.5 5H19l-4 3.2 1.5 5L12 14.5 7.5 17.2l1.5-5L5 9h5.5L12 4z" />
        </svg>
      );
  }
};

const StarRow = ({ rating }) => (
  <span className="testimonial-card__stars" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
        <path
          fill={i < rating ? 'currentColor' : 'rgba(201,166,107,0.25)'}
          d="M10 1.5 12.4 7l5.9.5-4.5 3.9 1.4 5.7L10 14.8 4.8 17.1l1.4-5.7L1.7 7.5 7.6 7 10 1.5Z"
        />
      </svg>
    ))}
  </span>
);

const Home = () => {
  const reduceMotion = useReducedMotion();
  const fadeUp = {
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: reduceMotion ? 0 : 0.55 },
  };

  return (
    <>
      <SEO
        title="ZAR-E-FISHAN INTERIORS | Elegance. Built. Forever."
        description="Transform your space into a masterpiece with premium interior solutions from Zar-e-Fishan Interiors, Karachi."
      />

      <section className="hero">
        <div className="container hero__grid">
          <motion.div
            className="hero__copy"
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7 }}
          >
            <p className="hero__eyebrow">DESIGN • DECOR • INSPIRE</p>
            <h1>
              <span className="hero__brand">ZAR-E-FISHAN</span>
              <span className="hero__brand-sub">INTERIORS</span>
            </h1>
            <p className="hero__tagline">ELEGANCE. BUILT. FOREVER.</p>
            <p className="hero__lead">
              Transform your space into a masterpiece with our premium interior solutions.
            </p>
            <Link to="/services" className="btn btn-primary">
              Explore Our Services →
            </Link>
          </motion.div>

          <motion.div
            className="hero__visual"
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.08 }}
          >
            <div className="hero__arc" aria-hidden="true" />
            <div className="hero__frame">
              <HeroVideo className="hero__video" src="/Homesection.mp4" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="icon-bar-wrap">
        <div className="container">
          <div className="icon-bar">
            {iconBarServices.map((item) => (
              <Link
                key={item.id}
                to={`/products#${item.hash}`}
                className="icon-bar__item"
              >
                <span className="icon-bar__icon">
                  <ServiceIconSvg type={item.icon} />
                </span>
                <span className="icon-bar__label">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section services-home">
        <div className="container">
          <motion.div className="section-head section-head--row" {...fadeUp}>
            <div>
              <p className="section-label">Our Services</p>
              <h2 className="section-title">Design Support That Delivers</h2>
              <p className="section-subtitle">
                From consultation and planning to materials, execution and aftercare.
              </p>
            </div>
            <Link to="/services" className="btn btn-secondary">
              View All Services →
            </Link>
          </motion.div>

          <div className="service-grid">
            {homeServiceCards.map((service, i) => (
              <motion.article
                key={service.id}
                className="service-tile"
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: reduceMotion ? 0 : i * 0.05 }}
              >
                <Link to={`/services#${service.id}`}>
                  <img
                    src={service.image}
                    alt={service.alt || service.title}
                    width={800}
                    height={600}
                    loading="lazy"
                  />
                  <div className="service-tile__overlay">
                    <h3>{service.title}</h3>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-preview">
        <div className="about-preview__watermark" aria-hidden="true">
          Elegance Built Forever
        </div>
        <div className="container about-preview__grid about-preview__grid--collage">
          <motion.div className="about-preview__collage" {...fadeUp}>
            <figure className="about-preview__shot about-preview__shot--main">
              <img
                src="/images/home/living-room.jpg"
                alt="Elegant living room interior with soft natural light"
                width={900}
                height={1100}
                loading="lazy"
              />
            </figure>
            <figure className="about-preview__shot about-preview__shot--top">
              <img
                src="/images/home/wall-paneling.jpg"
                alt="Close detail of modern wall paneling"
                width={600}
                height={450}
                loading="lazy"
              />
            </figure>
            <figure className="about-preview__shot about-preview__shot--bottom">
              <img
                src="/images/home/flooring-detail.jpg"
                alt="Premium flooring detail in a residential interior"
                width={600}
                height={450}
                loading="lazy"
              />
            </figure>
          </motion.div>
          <motion.div className="about-preview__content" {...fadeUp}>
            <p className="section-label">About Zar-E-Fishan</p>
            <h2 className="section-title">Crafting Beautiful Spaces With Passion</h2>
            <div className="gold-line" />
            <p className="about-preview__text">
              Established in 2025, Zar-e-Fishan Interiors transforms residential, commercial
              and corporate spaces through thoughtful design, quality materials and
              professional execution.
            </p>
            <ul className="check-list">
              <li>Premium Quality Materials</li>
              <li>Modern & Elegant Designs</li>
              <li>On-Time Completion</li>
            </ul>
            <Link to="/about" className="btn btn-primary about-preview__btn">
              Learn More →
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="section how-we-work">
        <div className="container">
          <motion.div className="section-head section-head--center" {...fadeUp}>
            <p className="section-label">Process</p>
            <h2 className="section-title">How We Work</h2>
            <p className="section-subtitle">
              A clear path from first conversation to completed interiors and ongoing support.
            </p>
          </motion.div>

          <div className="how-we-work__grid">
            {howWeWorkSteps.map((step, i) => (
              <motion.article
                key={step.id}
                className="how-step"
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: reduceMotion ? 0 : i * 0.05 }}
              >
                <span className="how-step__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-featured">
        <div className="container">
          <motion.div className="section-head section-head--row" {...fadeUp}>
            <div>
              <p className="section-label">Portfolio</p>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                Selected interiors that show how materials and detailing come together.
              </p>
            </div>
            <Link to="/projects" className="btn btn-secondary">
              View All Projects →
            </Link>
          </motion.div>

          <div className="home-featured__grid">
            {featuredProjects.slice(0, 6).map((project, i) => (
              <motion.article
                key={project.id}
                className="home-project-card"
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: reduceMotion ? 0 : i * 0.05 }}
              >
                <Link to={`/projects#${project.slug}`} className="home-project-card__link">
                  <div className="home-project-card__media">
                    <img
                      src={project.image}
                      alt={project.alt || project.title}
                      width={project.orientation === 'portrait' ? 720 : 900}
                      height={project.orientation === 'portrait' ? 900 : 560}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      style={{ objectPosition: project.objectPosition || 'center' }}
                    />
                    <div className="home-project-card__hover">
                      <span>View Project</span>
                    </div>
                  </div>
                  <div className="home-project-card__body">
                    <span className="home-project-card__cat">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <span className="home-project-card__tag">{project.locationType}</span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

        </div>
      </section>

      <section className="section home-testimonials">
        <div className="container">
          <motion.div className="section-head section-head--center" {...fadeUp}>
            <p className="section-label">Testimonials</p>
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-subtitle">
              Feedback that reflects the finishes and care we aim for on every project.
            </p>
          </motion.div>

          <div className="testimonials-grid">
            {testimonials.map((item, i) => (
              <motion.blockquote
                key={item.id}
                className="testimonial-card"
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: reduceMotion ? 0 : i * 0.05 }}
              >
                <span className="testimonial-card__quote" aria-hidden="true">
                  “
                </span>
                <StarRow rating={item.rating} />
                <p className="testimonial-card__text">{item.quote}</p>
                <footer className="testimonial-card__footer">
                  <span className="testimonial-card__avatar" aria-hidden="true">
                    {item.initials}
                  </span>
                  <div>
                    <cite className="testimonial-card__name">{item.name}</cite>
                    <span className="testimonial-card__role">{item.role}</span>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>

          {hasSampleTestimonials && (
            <p className="sample-note">
              Sample testimonials shown for demonstration. Replace with verified client feedback.
            </p>
          )}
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
              <h2>Let&apos;s Design Your Dream Space Together</h2>
            </div>
            <Link to="/contact" className="btn btn-ghost">
              Contact Us →
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
