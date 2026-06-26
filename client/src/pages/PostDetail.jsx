import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPlanAPI, regenerateCaptionAPI, markDoneAPI } from '../api';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiArrowLeft, HiClipboardCopy, HiRefresh, HiCheck, HiClock } from 'react-icons/hi';
import Spinner from '../components/Spinner';
import './PostDetail.css';

const PostDetail = () => {
  const { dayNumber } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [day, setDay] = useState(null);
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);

  useEffect(() => {
    fetchDay();
  }, [dayNumber]);

  const fetchDay = async () => {
    try {
      const res = await getPlanAPI(user._id || user.id);
      setPlan(res.data);
      const found = res.data.days.find(d => d.dayNumber === parseInt(dayNumber));
      setDay(found);
    } catch (err) {
      toast.error('Failed to load post');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(day.caption);
    toast.success('Caption copied to clipboard! 📋');
  };

  const handleRegenerate = async () => {
    setRegenerating(true);
    try {
      const res = await regenerateCaptionAPI({ dayNumber: parseInt(dayNumber) });
      setDay(res.data);
      toast.success('New caption generated! ✨');
    } catch (err) {
      toast.error('Failed to regenerate');
    } finally {
      setRegenerating(false);
    }
  };

  const handleMarkPosted = async () => {
    try {
      const res = await markDoneAPI({ dayNumber: parseInt(dayNumber), isDone: true });
      setPlan(res.data.plan);
      const updated = res.data.plan.days.find(d => d.dayNumber === parseInt(dayNumber));
      setDay(updated);
      toast.success('Marked as posted! 🚀');
    } catch (err) {
      toast.error('Failed to update');
    }
  };

  if (loading) return <div className="page-content"><Spinner size="lg" /></div>;
  if (!day) return <div className="page-content"><div className="container"><p>Post not found</p></div></div>;

  const getBadgeClass = (type) => `badge badge-${type.toLowerCase()}`;

  return (
    <div className="postdetail-page page-content">
      <div className="container">
        <button className="btn btn-ghost back-btn" onClick={() => navigate('/dashboard')}>
          <HiArrowLeft /> Back to Dashboard
        </button>

        <motion.div className="post-card card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="post-header">
            <div>
              <span className="day-label">Day {day.dayNumber}</span>
              <h1 className="post-topic">{day.topic}</h1>
            </div>
            <span className={getBadgeClass(day.postType)}>{day.postType}</span>
          </div>

          <div className="post-meta">
            <div className="meta-item">
              <HiClock />
              <span>Best time to post: <strong>{day.bestTimeToPost || '9:00 AM'}</strong></span>
            </div>
            {day.isDone && (
              <div className="meta-item posted">
                <HiCheck />
                <span>Posted</span>
              </div>
            )}
          </div>

          <div className="caption-section">
            <h3>LinkedIn Caption</h3>
            <div className="caption-box">
              <pre className="caption-text">{day.caption}</pre>
            </div>
          </div>

          <div className="hashtags-section">
            <h3>Recommended Hashtags</h3>
            <div className="hashtags-list">
              {day.hashtags?.map((tag, i) => (
                <span key={i} className="hashtag-chip">{tag}</span>
              ))}
            </div>
          </div>

          <div className="post-actions">
            <button className="btn btn-primary" onClick={handleCopy}>
              <HiClipboardCopy /> Copy Caption
            </button>
            <button className="btn btn-secondary" onClick={handleRegenerate} disabled={regenerating}>
              <HiRefresh className={regenerating ? 'spinning' : ''} />
              {regenerating ? 'Generating...' : 'Regenerate'}
            </button>
            {!day.isDone && (
              <button className="btn btn-highlight" onClick={handleMarkPosted}>
                <HiCheck /> Mark as Posted
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PostDetail;
