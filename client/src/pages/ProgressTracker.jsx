import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getProgressAPI, getPlanAPI } from '../api';
import { motion } from 'framer-motion';
import { HiOutlineFire, HiTrendingUp } from 'react-icons/hi';
import Spinner from '../components/Spinner';
import './ProgressTracker.css';

const quotes = [
  "Consistency is the key to unlocking your potential. 🔑",
  "Small daily improvements lead to stunning results. 🚀",
  "Your LinkedIn brand is built one post at a time. ✨",
  "Show up, share value, grow your network. 💪",
  "Every expert was once a beginner. Keep posting! 🌟",
];

const ProgressTracker = () => {
  const { user } = useAuth();
  const [progress, setProgress] = useState(null);
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [pRes, plRes] = await Promise.all([
        getProgressAPI(user._id || user.id),
        getPlanAPI(user._id || user.id),
      ]);
      setProgress(pRes.data);
      setPlan(plRes.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  if (loading) return <div className="page-content"><Spinner size="lg" /></div>;

  const totalDays = plan?.days?.length || 30;
  const doneCount = progress?.totalDone || 0;
  const dailyQuote = quotes[new Date().getDate() % quotes.length];

  // Weekly data for bar chart
  const weekData = [0, 0, 0, 0, 0, 0, 0];
  (progress?.activityLog || []).forEach(d => { weekData[new Date(d).getDay()]++; });
  const maxWeek = Math.max(...weekData, 1);
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Calendar heatmap (last 90 days)
  const today = new Date();
  const heatmapDays = [];
  const activitySet = new Set((progress?.activityLog || []).map(d => new Date(d).toDateString()));
  for (let i = 89; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    heatmapDays.push({ date: d, active: activitySet.has(d.toDateString()) });
  }

  return (
    <div className="progress-page page-content">
      <div className="container">
        <motion.div className="quote-banner" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p>💡 {dailyQuote}</p>
        </motion.div>

        <h1 className="progress-title">Your Progress</h1>

        <div className="stats-row">
          <div className="stat-card card">
            <span className="stat-icon">📝</span>
            <span className="stat-val">{doneCount}/{totalDays}</span>
            <span className="stat-lbl">Posts Completed</span>
          </div>
          <div className="stat-card card">
            <HiOutlineFire className="stat-icon fire" />
            <span className="stat-val">{progress?.currentStreak || 0}</span>
            <span className="stat-lbl">Current Streak</span>
          </div>
          <div className="stat-card card">
            <HiTrendingUp className="stat-icon trend" />
            <span className="stat-val">{progress?.longestStreak || 0}</span>
            <span className="stat-lbl">Longest Streak</span>
          </div>
        </div>

        {/* Bar Chart */}
        <motion.div className="chart-card card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h3>Weekly Activity</h3>
          <div className="bar-chart">
            {weekData.map((v, i) => (
              <div key={i} className="bar-col">
                <div className="bar" style={{ height: `${(v / maxWeek) * 100}%` }}><span className="bar-val">{v}</span></div>
                <span className="bar-label">{dayLabels[i]}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Heatmap */}
        <motion.div className="heatmap-card card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3>Posting History (Last 90 Days)</h3>
          <div className="heatmap-grid">
            {heatmapDays.map((d, i) => (
              <div key={i} className={`heatmap-cell ${d.active ? 'active' : ''}`} title={d.date.toLocaleDateString()}></div>
            ))}
          </div>
          <div className="heatmap-legend">
            <span>Less</span>
            <div className="heatmap-cell"></div>
            <div className="heatmap-cell active"></div>
            <span>More</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProgressTracker;
