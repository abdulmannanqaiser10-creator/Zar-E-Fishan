import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import SEO from '../components/SEO';
import ProjectModal from '../components/ProjectModal';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { projectCategories, projects } from '../data/projects';
import '../styles/projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  const compareProjects = useMemo(
    () =>
      projects.filter(
        (p) =>
          p.beforeImage &&
          p.afterImage &&
          p.beforeImage !== p.afterImage
      ),
    []
  );

  return (
    <>
      <SEO
        title="Our Projects | ZAR-E-FISHAN INTERIORS"
        description="Real Zar-e-Fishan interiors — wall panels, office fit-outs, ceilings, flooring and reception spaces."
        image="/Projects/project6.jpg"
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

          <div className="filters" role="tablist" aria-label="Project categories">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={filter === category}
                className={`filter-btn ${filter === category ? 'is-active' : ''}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <motion.div layout className="projects-grid">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.article
                  layout
                  key={project.id}
                  id={project.slug}
                  className={`project-card ${project.orientation === 'portrait' ? 'project-card--portrait' : ''}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: reduceMotion ? 0 : 0.35 }}
                  onClick={() => setSelected(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelected(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`View details for ${project.title}`}
                >
                  <div className="project-card__media">
                    <img
                      src={project.image}
                      alt={project.alt || project.title}
                      width={project.orientation === 'portrait' ? 720 : 900}
                      height={project.orientation === 'portrait' ? 900 : 560}
                      loading="lazy"
                      style={{ objectPosition: project.objectPosition || 'center' }}
                    />
                  </div>
                  <div className="project-card__overlay">
                    <span>{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.locationType}</p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className="projects-empty">No projects in this category yet.</p>
          )}

          <div className="section-cta">
            <Link to="/contact" className="btn btn-primary">
              Start Your Project →
            </Link>
          </div>
        </div>
      </section>

      {compareProjects.length > 0 && (
        <section className="section projects-compare">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="section-label">Transformations</p>
              <h2 className="section-title">Before &amp; After</h2>
              <p className="section-subtitle">
                Drag the handle, or use the slider, to compare the original space with the finished interior.
              </p>
            </div>

            <div className="projects-compare__grid">
              {compareProjects.map((project) => (
                <div key={project.id} className="projects-compare__item">
                  <div className="projects-compare__meta">
                    <h3>{project.title}</h3>
                    <p>{project.locationType}</p>
                  </div>
                  <BeforeAfterSlider
                    beforeSrc={project.beforeImage}
                    afterSrc={project.afterImage}
                    beforeAlt={`${project.title} before renovation`}
                    afterAlt={`${project.title} after renovation`}
                    orientation={project.orientation}
                    objectPosition={project.objectPosition}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  );
};

export default Projects;
