import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiLightningBolt, HiCalendar, HiTrendingUp } from 'react-icons/hi';
import './Home.css';

const features = [
  {
    icon: <HiLightningBolt size={32} />,
    title: 'Enter Your Dream Role',
    desc: 'Tell us what role you want to land — Data Analyst, Product Manager, Designer, or anything else.',
  },
  {
    icon: <HiCalendar size={32} />,
    title: 'Get Your Day-wise Plan',
    desc: 'Receive a personalized 30/60/90-day LinkedIn content calendar tailored to your dream role.',
  },
  {
    icon: <HiTrendingUp size={32} />,
    title: 'Build Your LinkedIn Brand',
    desc: 'Post consistently, track your progress, and watch your professional brand grow day by day.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' },
  }),
};

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero-section">
        <div className="container hero-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="hero-badge">🚀 Your LinkedIn Career Coach</span>
            <h1 className="hero-title">
              Postify your Dream Job with the{' '}
              <span className="text-gradient">Perfect LinkedIn Presence</span>
            </h1>
            <p className="hero-subtitle">
              Get a personalized day-by-day LinkedIn content plan based on your
              dream job role. Build authority, grow your network, and stand out
              to recruiters.
            </p>
            <div className="hero-actions">
              <Link to="/signup">
                <button className="btn btn-primary btn-lg">
                  Get Started Free
                  <span className="btn-arrow">→</span>
                </button>
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Users</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Posts Created</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">95%</span>
                <span className="stat-label">Satisfaction</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="hero-card-stack">
              <div className="hero-demo-card card-1">
                <span className="demo-day">Day 1</span>
                <span className="demo-type badge badge-story">Story</span>
                <p>Share your career journey and why you chose this path...</p>
              </div>
              <div className="hero-demo-card card-2">
                <span className="demo-day">Day 2</span>
                <span className="demo-type badge badge-tip">Tip</span>
                <p>Top 5 tools every professional should master...</p>
              </div>
              <div className="hero-demo-card card-3">
                <span className="demo-day">Day 3</span>
                <span className="demo-type badge badge-achievement">Achievement</span>
                <p>Completed my first data analysis project using...</p>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="hero-bg-blur"></div>
      </section>

      {/* Features */}
      <section className="features-section section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2>How It Works</h2>
            <p>Three simple steps to transform your LinkedIn presence</p>
          </motion.div>
          <div className="features-grid">
            {features.map((f, i) => (
              <motion.div
                className="feature-card card"
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <span className="feature-step">Step {i + 1}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section section">
        <div className="container">
          <motion.div
            className="cta-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2>Ready to Transform Your LinkedIn?</h2>
            <p>Join thousands of professionals who are building their brand, one post at a time.</p>
            <Link to="/signup">
              <button className="btn btn-highlight btn-lg">Start Your Journey →</button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
