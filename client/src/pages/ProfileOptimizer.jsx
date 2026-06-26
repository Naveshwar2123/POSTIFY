import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { HiChevronDown, HiChevronUp, HiStar, HiBadgeCheck } from 'react-icons/hi';
import './ProfileOptimizer.css';

const headlineTemplates = (role) => [
  `Aspiring ${role} | Building in Public | Open to Opportunities`,
  `${role} Enthusiast | Turning Data into Decisions | Lifelong Learner`,
  `Future ${role} | Sharing My Journey | Let's Connect & Grow Together`,
];

const aboutTips = [
  'Start with a compelling hook — what problem do you solve?',
  'Mention your key skills and tools in the first two lines',
  'Share a brief story about why you chose this career path',
  'Include measurable achievements or project outcomes',
  'End with a clear call-to-action (open to roles, collaborations, etc.)',
];

const roleSkills = {
  'data analyst': ['SQL', 'Python', 'Tableau', 'Power BI', 'Excel', 'Statistics', 'Data Visualization', 'ETL', 'R', 'BigQuery'],
  'product manager': ['Product Strategy', 'User Research', 'Agile', 'Roadmapping', 'A/B Testing', 'SQL', 'Wireframing', 'Stakeholder Management', 'Jira', 'Analytics'],
  'software engineer': ['JavaScript', 'React', 'Node.js', 'Python', 'System Design', 'Git', 'Docker', 'REST APIs', 'SQL', 'TypeScript'],
  default: ['Communication', 'Problem Solving', 'Critical Thinking', 'Project Management', 'Data Analysis', 'Leadership', 'Collaboration', 'Adaptability', 'Time Management', 'Research'],
};

const getSkills = (role) => {
  const key = role?.toLowerCase() || '';
  for (const [k, v] of Object.entries(roleSkills)) {
    if (key.includes(k) || k.includes(key)) return v;
  }
  return roleSkills.default;
};

const ProfileOptimizer = () => {
  const { user } = useAuth();
  const role = user?.dreamRole || 'Professional';
  const [open, setOpen] = useState({ headline: true, about: false, skills: false, score: false });
  const toggle = (key) => setOpen(p => ({ ...p, [key]: !p[key] }));
  const skills = getSkills(role);
  const score = 68;

  return (
    <div className="profile-page page-content">
      <div className="container">
        <motion.div className="profile-header" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1>Optimize Your LinkedIn Profile</h1>
          <p>Tailored suggestions for <strong>{role}</strong></p>
        </motion.div>

        {/* Headline */}
        <motion.div className="opt-card card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="opt-card-header" onClick={() => toggle('headline')}>
            <h2><HiStar className="opt-icon" /> Headline Suggester</h2>
            {open.headline ? <HiChevronUp /> : <HiChevronDown />}
          </div>
          {open.headline && (
            <div className="opt-card-body">
              {headlineTemplates(role).map((h, i) => (
                <div key={i} className="headline-item"><span className="headline-num">#{i + 1}</span><p>{h}</p></div>
              ))}
            </div>
          )}
        </motion.div>

        {/* About */}
        <motion.div className="opt-card card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <div className="opt-card-header" onClick={() => toggle('about')}>
            <h2><HiBadgeCheck className="opt-icon" /> About Section Tips</h2>
            {open.about ? <HiChevronUp /> : <HiChevronDown />}
          </div>
          {open.about && (
            <div className="opt-card-body">
              <ul className="tips-list">
                {aboutTips.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          )}
        </motion.div>

        {/* Skills */}
        <motion.div className="opt-card card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="opt-card-header" onClick={() => toggle('skills')}>
            <h2>🛠️ Skills to Add</h2>
            {open.skills ? <HiChevronUp /> : <HiChevronDown />}
          </div>
          {open.skills && (
            <div className="opt-card-body">
              <div className="skills-grid">{skills.map((s, i) => <span key={i} className="skill-tag">{s}</span>)}</div>
            </div>
          )}
        </motion.div>

        {/* Score */}
        <motion.div className="opt-card card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <div className="opt-card-header" onClick={() => toggle('score')}>
            <h2>📊 Profile Strength Score</h2>
            {open.score ? <HiChevronUp /> : <HiChevronDown />}
          </div>
          {open.score && (
            <div className="opt-card-body score-body">
              <div className="score-circle">
                <svg viewBox="0 0 120 120" className="score-svg">
                  <circle cx="60" cy="60" r="52" className="score-bg-ring" />
                  <circle cx="60" cy="60" r="52" className="score-fill-ring" strokeDasharray={`${(score / 100) * 327} 327`} />
                </svg>
                <span className="score-value">{score}</span>
              </div>
              <div className="score-tips">
                <h4>Tips to improve:</h4>
                <ul><li>Add a professional headline with keywords</li><li>Write a detailed About section</li><li>Add at least 5 relevant skills</li><li>Get recommendations from peers</li></ul>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileOptimizer;
