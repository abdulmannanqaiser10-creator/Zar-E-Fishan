import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import SEO from '../components/SEO';
import { blogs } from '../data/blogs';
import '../styles/blog.css';

const Blog = () => {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <SEO
        title="Our Blog | ZAR-E-FISHAN INTERIORS"
        description="Practical design guides on flooring, wall panels, wallpapers, ceilings, blinds and home renovation from Zar-e-Fishan Interiors."
      />

      <section className="section blog-page">
        <div className="container">
          <motion.div
            className="section-head section-head--center blog-page__head"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="section-label">Journal</p>
            <h1 className="blog-page__title">
              Design Insights <em>& Ideas</em>
            </h1>
            <p className="section-subtitle">
              Clear, practical guidance for homeowners planning interior upgrades in Karachi.
            </p>
          </motion.div>

          <div className="blog-grid">
            {blogs.map((blog, i) => (
              <motion.article
                key={blog.id}
                className="blog-card"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0 : i * 0.05 }}
              >
                <Link to={`/blog/${blog.id}`} className="blog-card__media">
                  <img
                    src={blog.image}
                    alt={blog.alt || blog.title}
                    width={900}
                    height={560}
                    loading="lazy"
                  />
                  <span className="blog-card__badge">{blog.category}</span>
                </Link>
                <div className="blog-card__body">
                  <div className="blog-card__meta">
                    <time dateTime={blog.date}>{blog.dateLabel || blog.date}</time>
                    <span aria-hidden="true">·</span>
                    <span>{blog.readTime}</span>
                  </div>
                  <h2>
                    <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
                  </h2>
                  <p className="blog-card__excerpt">{blog.excerpt}</p>
                  <Link to={`/blog/${blog.id}`} className="blog-card__link">
                    Read More →
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
