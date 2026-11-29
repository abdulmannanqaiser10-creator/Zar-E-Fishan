import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import BeforeAfterSlider from './BeforeAfterSlider';
import './ProjectModal.css';

const ProjectModal = ({ project, onClose }) => {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [touchX, setTouchX] = useState(null);

  const gallery = (project?.gallery || [project?.image]).filter(Boolean);
  const currentSrc = gallery[galleryIndex] || project?.image;

  useEffect(() => {
    setGalleryIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setGalleryIndex((i) => (i + 1) % gallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setGalleryIndex((i) => (i - 1 + gallery.length) % gallery.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, gallery.length]);

  const hasCompare =
    project?.beforeImage &&
    project?.afterImage &&
    project.beforeImage !== project.afterImage;

  const facts = [
    project?.servicesUsed?.length ? ['Services', project.servicesUsed.join(', ')] : null,
    project?.scope ? ['Scope', project.scope] : null,
    project?.location ? ['Location', project.location] : null,
    project?.area ? ['Area', project.area] : null,
    project?.duration ? ['Duration', project.duration] : null,
  ].filter(Boolean);

  const onTouchStart = (e) => setTouchX(e.changedTouches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40 && gallery.length > 1) {
      setGalleryIndex((i) =>
        dx < 0 ? (i + 1) % gallery.length : (i - 1 + gallery.length) % gallery.length
      );
    }
    setTouchX(null);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="project-modal__dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="project-modal__close" onClick={onClose} aria-label="Close">
              ×
            </button>

            <div
              className="project-modal__media"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <img
                src={currentSrc}
                alt={project.alt || project.title}
                style={{ objectPosition: project.objectPosition || 'center' }}
              />
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    className="project-modal__nav project-modal__nav--prev"
                    aria-label="Previous photo"
                    onClick={() =>
                      setGalleryIndex((i) => (i - 1 + gallery.length) % gallery.length)
                    }
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="project-modal__nav project-modal__nav--next"
                    aria-label="Next photo"
                    onClick={() => setGalleryIndex((i) => (i + 1) % gallery.length)}
                  >
                    ›
                  </button>
                  <p className="project-modal__count">
                    {galleryIndex + 1} / {gallery.length}
                  </p>
                </>
              )}
            </div>

            <div className="project-modal__body">
              <p className="section-label">{project.category}</p>
              <h2 id="project-modal-title">{project.title}</h2>
              {project.locationType && (
                <p className="project-modal__meta">{project.locationType}</p>
              )}
              <p>{project.description}</p>

              {facts.length > 0 && (
                <ul className="project-modal__facts">
                  {facts.map(([label, value]) => (
                    <li key={label}>
                      <strong>{label}</strong>
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>
              )}

              {hasCompare && (
                <div className="project-modal__compare-wrap">
                  <BeforeAfterSlider
                    beforeSrc={project.beforeImage}
                    afterSrc={project.afterImage}
                    beforeAlt={`${project.title} before renovation`}
                    afterAlt={`${project.title} after renovation`}
                    orientation={project.orientation}
                    objectPosition={project.objectPosition}
                  />
                </div>
              )}

              <Link to="/contact" className="btn btn-primary" onClick={onClose}>
                Enquire About a Similar Project →
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
