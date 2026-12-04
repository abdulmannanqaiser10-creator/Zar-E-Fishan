import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import SEO from '../components/SEO';
import { projectGallery } from '../data/projects';
import '../styles/projects.css';

const Projects = () => {
  const [lightbox, setLightbox] = useState(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (lightbox == null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((i) => (i == null ? i : (i + 1) % projectGallery.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((i) =>
          i == null ? i : (i - 1 + projectGallery.length) % projectGallery.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox]);

  const active = lightbox != null ? projectGallery[lightbox] : null;

  return (
    <>
      <SEO
        title="Our Projects | ZAR-E-FISHAN INTERIORS"
        description="Gallery of completed Zar-e-Fishan interiors — wall panels, offices, ceilings, flooring and reception spaces."
        image={projectGallery[0]?.src || '/Projects/project6.jpg'}
      />

      <section className="section projects-page">
        <div className="container">
          <motion.div
            className="section-head section-head--center projects-page__head"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="section-label">Portfolio</p>
            <h1 className="projects-page__title">
              Ideas Brought <em>to Life</em>
            </h1>
            <p className="section-subtitle">
              Completed interiors and on-site work by Zar-e-Fishan Interiors.
            </p>
          </motion.div>

          <div className="projects-gallery">
            {projectGallery.map((item, i) => (
              <motion.button
                key={item.id}
                type="button"
                className="projects-gallery__item"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0 : (i % 9) * 0.03 }}
                onClick={() => setLightbox(i)}
                aria-label={`View ${item.alt}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
              </motion.button>
            ))}
          </div>

          <div className="section-cta">
            <Link to="/contact" className="btn btn-primary">
              Start Your Project →
            </Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            className="projects-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Project image"
          >
            <button
              type="button"
              className="projects-lightbox__close"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              ×
            </button>
            <button
              type="button"
              className="projects-lightbox__nav projects-lightbox__nav--prev"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox(
                  (lightbox - 1 + projectGallery.length) % projectGallery.length
                );
              }}
              aria-label="Previous image"
            >
              ‹
            </button>
            <motion.img
              key={active.src}
              src={active.src}
              alt={active.alt}
              className="projects-lightbox__img"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              className="projects-lightbox__nav projects-lightbox__nav--next"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((lightbox + 1) % projectGallery.length);
              }}
              aria-label="Next image"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Projects;
