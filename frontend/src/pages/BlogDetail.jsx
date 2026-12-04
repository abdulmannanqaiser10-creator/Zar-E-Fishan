import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { blogs, getBlogById } from '../data/blogs';
import '../styles/blog.css';

const BlogDetail = () => {
  const { id } = useParams();
  const blog = getBlogById(id);

  if (!blog) {
    return <Navigate to="/blog" replace />;
  }

  const index = blogs.findIndex((item) => item.id === blog.id);
  const prev = index > 0 ? blogs[index - 1] : null;
  const next = index < blogs.length - 1 ? blogs[index + 1] : null;
  const related = blogs
    .filter((item) => item.id !== blog.id && item.category === blog.category)
    .slice(0, 2);

  const renderBlock = (block, i) => {
    if (typeof block === 'string') {
      return <p key={`p-${i}`}>{block}</p>;
    }
    if (block.type === 'h2') return <h2 key={`h2-${i}`}>{block.text}</h2>;
    if (block.type === 'h3') return <h3 key={`h3-${i}`}>{block.text}</h3>;
    if (block.type === 'ul') {
      return (
        <ul key={`ul-${i}`}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    }
    return <p key={`p-${i}`}>{block.text}</p>;
  };

  return (
    <>
      <SEO
        title={blog.seoTitle || `${blog.title} | Zar-E-Fishan Interiors`}
        description={blog.seoDescription || blog.excerpt}
        image={blog.image}
      />

      <section
        className="page-hero blog-detail-hero"
        style={{ '--hero-image': `url('${blog.image}')` }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label" style={{ color: 'var(--color-gold)' }}>
              {blog.category}
            </span>
            <h1>{blog.title}</h1>
            <p>
              {blog.dateLabel || blog.date} · {blog.readTime}
              {blog.author ? ` · By ${blog.author}` : ''}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container blog-detail-layout">
          <article className="blog-detail-content">
            <Link to="/blog" className="blog-back-link">
              ← Back to Blog
            </Link>
            {blog.content.map((block, i) => renderBlock(block, i))}

            <div className="blog-detail-cta">
              <p>Planning a similar interior upgrade?</p>
              <Link to="/contact" className="btn btn-primary">
                Get in Touch
              </Link>
            </div>

            <nav className="blog-pager" aria-label="Article navigation">
              {prev ? (
                <Link to={`/blog/${prev.id}`} className="blog-pager__link">
                  <span>Previous</span>
                  <strong>{prev.title}</strong>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link to={`/blog/${next.id}`} className="blog-pager__link blog-pager__link--next">
                  <span>Next</span>
                  <strong>{next.title}</strong>
                </Link>
              ) : (
                <span />
              )}
            </nav>
          </article>

          <aside className="blog-detail-aside">
            <div className="blog-aside-card">
              <h3>Categories</h3>
              <ul>
                {[...new Set(blogs.map((item) => item.category))].map((category) => (
                  <li key={category}>
                    <Link to="/blog">{category}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {related.length > 0 && (
              <div className="blog-aside-card">
                <h3>Related Articles</h3>
                <div className="blog-related">
                  {related.map((item) => (
                    <Link key={item.id} to={`/blog/${item.id}`} className="blog-related__item">
                      <img src={item.image} alt="" loading="lazy" />
                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.dateLabel || item.date}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
};

export default BlogDetail;
