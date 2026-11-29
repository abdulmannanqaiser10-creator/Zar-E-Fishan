import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import BeforeAfterSlider from './BeforeAfterSlider';
import './ProjectModal.css';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const hasCompare =
    project?.beforeImage &&
    project?.afterImage &&
    project.beforeImage !== project.afterImage;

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

            <div className="project-modal__media">
              <img
                src={project.image}
                alt={project.alt || project.title}
                loading="lazy"
              />
              {project.isSample && (
                <span className="demo-badge">Demo Project</span>
              )}
            </div>

            <div className="project-modal__body">
              <p className="section-label">{project.category}</p>
              <h2 id="project-modal-title">{project.title}</h2>
              <p className="project-modal__meta">{project.locationType}</p>
              <p>{project.description}</p>

              <ul className="project-modal__facts">
                {project.servicesUsed?.length > 0 && (
                  <li>
                    <strong>Services</strong>
                    <span>{project.servicesUsed.join(', ')}</span>
                  </li>
                )}
                {project.scope && (
                  <li>
                    <strong>Scope</strong>
                    <span>{project.scope}</span>
                  </li>
                )}
                {project.area && (
                  <li>
                    <strong>Area</strong>
                    <span>{project.area}</span>
                  </li>
                )}
                {project.duration && (
                  <li>
                    <strong>Duration</strong>
                    <span>{project.duration}</span>
                  </li>
                )}
              </ul>

              {hasCompare && (
                <div className="project-modal__compare-wrap">
                  <BeforeAfterSlider
                    beforeSrc={project.beforeImage}
                    afterSrc={project.afterImage}
                    beforeAlt={`${project.title} before`}
                    afterAlt={`${project.title} after`}
                    illustrative={project.isSample}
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
