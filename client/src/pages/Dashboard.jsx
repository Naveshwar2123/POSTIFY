import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPlanAPI, markDoneAPI, getProgressAPI } from '../api';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiOutlineFire, HiOutlineEye, HiCheck } from 'react-icons/hi';
import Spinner from '../components/Spinner';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [plan, setPlan] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    if (!user?.dreamRole) {
      navigate('/onboarding');
      return;
    }
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const [planRes, progressRes] = await Promise.all([
        getPlanAPI(user._id || user.id),
        getProgressAPI(user._id || user.id),
      ]);
      setPlan(planRes.data);
      setProgress(progressRes.data);
    } catch (err) {
      if (err.response?.status === 404) {
        navigate('/onboarding');
      } else {
        toast.error('Failed to load dashboard');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleMarkDone = async (dayNumber, currentStatus) => {
    try {
      const res = await markDoneAPI({ dayNumber, isDone: !currentStatus });
      setPlan(res.data.plan);
      setProgress(res.data.progress);
      toast.success(!currentStatus ? 'Marked as done! 🎉' : 'Unmarked');
    } catch (err) {
      toast.error('Failed to update');
    }
  };

  if (loading) return <div className="page-content"><Spinner size="lg" /></div>;
  if (!plan) return null;

  const totalDays = plan.days.length;
  const doneCount = plan.days.filter(d => d.isDone).length;
  const percent = Math.round((doneCount / totalDays) * 100);

  const filteredDays = plan.days.filter(d => {
    if (filter === 'Completed') return d.isDone;
    if (filter === 'Pending') return !d.isDone;
    return true;
  });

  const getBadgeClass = (type) => `badge badge-${type.toLowerCase()}`;

  return (
    <div className="dashboard-page page-content">
      <div className="container">
        {/* Header */}
        <motion.div className="dash-header" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="dash-welcome">
            <h1>Hello {user.name?.split(' ')[0]} 👋</h1>
            <p>Here is your LinkedIn plan for becoming a <strong>{plan.dreamRole}</strong></p>
          </div>
          <div className="dash-streak">
            <HiOutlineFire className="streak-icon" />
            <div>
              <span className="streak-count">{progress?.currentStreak || 0}</span>
              <span className="streak-label">Day Streak</span>
            </div>
          </div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div className="dash-progress card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="progress-info">
            <span className="progress-text">{doneCount} of {totalDays} days completed</span>
            <span className="progress-percent">{percent}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${percent}%` }}></div>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="dash-filters">
          {['All', 'Pending', 'Completed'].map(f => (
            <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f} {f === 'All' ? `(${totalDays})` : f === 'Completed' ? `(${doneCount})` : `(${totalDays - doneCount})`}
            </button>
          ))}
        </div>

        {/* Day Cards Grid */}
        <div className="days-grid">
          {filteredDays.map((day, i) => (
            <motion.div
              key={day.dayNumber}
              className={`day-card card ${day.isDone ? 'done' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <div className="day-card-top">
                <span className="day-number">Day {day.dayNumber}</span>
                <span className={getBadgeClass(day.postType)}>{day.postType}</span>
              </div>
              <p className="day-topic">{day.topic}</p>
              <div className="day-card-actions">
                <button className="btn btn-sm btn-secondary" onClick={() => navigate(`/post/${day.dayNumber}`)}>
                  <HiOutlineEye /> View Post
                </button>
                <button className={`mark-done-btn ${day.isDone ? 'checked' : ''}`} onClick={() => handleMarkDone(day.dayNumber, day.isDone)}>
                  <HiCheck />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
