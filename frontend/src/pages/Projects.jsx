import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import SEO from '../components/SEO';
import ProjectModal from '../components/ProjectModal';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import {
  projectCategories,
  projects,
  hasSampleProjects,
} from '../data/projects';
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
        description="Explore showcase interiors spanning flooring, wall panels, ceilings, wallpapers, blinds, woodwork and outdoor finishes."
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
              A curated showcase of residential and commercial interior finishes.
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
                  className="project-card"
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
                      width={900}
                      height={560}
                      loading="lazy"
                    />
                    {project.isSample && (
                      <span className="demo-badge">Demo Project</span>
                    )}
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

          {hasSampleProjects && (
            <p className="sample-note">
              Showcase projects are illustrative samples. Replace with verified project
              photos from Zar-e-Fishan.
            </p>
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
                Drag the slider to compare illustrative before and after views.
              </p>
            </div>

            <div className="projects-compare__grid">
              {compareProjects.map((project) => (
                <div key={project.id} className="projects-compare__item">
                  <div className="projects-compare__meta">
                    <h3>{project.title}</h3>
                    <p>{project.locationType}</p>
                    {project.isSample && (
                      <span className="demo-badge demo-badge--inline">Sample Showcase</span>
                    )}
                  </div>
                  <BeforeAfterSlider
                    beforeSrc={project.beforeImage}
                    afterSrc={project.afterImage}
                    beforeAlt={`${project.title} before`}
                    afterAlt={`${project.title} after`}
                    illustrative={project.isSample}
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
