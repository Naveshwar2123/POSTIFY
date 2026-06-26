import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { generatePlanAPI } from '../api';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowRight, HiArrowLeft, HiSparkles } from 'react-icons/hi';
import './Onboarding.css';

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [dreamRole, setDreamRole] = useState('');
  const [currentSituation, setCurrentSituation] = useState('');
  const [timeline, setTimeline] = useState(0);
  const [loading, setLoading] = useState(false);
  const { updateUser } = useAuth();
  const navigate = useNavigate();

  const canNext = () => {
    if (step === 1) return dreamRole.trim().length > 0;
    if (step === 2) return currentSituation.length > 0;
    if (step === 3) return timeline > 0;
    return false;
  };

  const handleGenerate = async () => {
    if (!canNext()) return toast.error('Please complete all steps');
    setLoading(true);
    try {
      await generatePlanAPI({ dreamRole, currentSituation, timeline });
      updateUser({ dreamRole, currentSituation, timeline });
      toast.success('Your plan is ready! 🎉');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate plan');
    } finally {
      setLoading(false);
    }
  };

  const slideVariants = {
    enter: { x: 50, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 },
  };

  return (
    <div className="onboarding-page page-content">
      <div className="container">
        <motion.div className="onboarding-card card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          {/* Step Indicator */}
          <div className="step-indicator">
            {[1, 2, 3].map((s) => (
              <div key={s} className={`step-dot ${step >= s ? 'active' : ''} ${step === s ? 'current' : ''}`}>
                <span>{s}</span>
              </div>
            ))}
            <div className="step-line">
              <div className="step-line-fill" style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="step-content">
                <div className="step-header">
                  <span className="step-label">Step 1 of 3</span>
                  <h2>What's your dream role?</h2>
                  <p>Tell us the job title you're working towards</p>
                </div>
                <div className="input-group">
                  <input type="text" className="input-field onboarding-input" placeholder="e.g. Data Analyst, Product Manager, UX Designer" value={dreamRole} onChange={(e) => setDreamRole(e.target.value)} />
                </div>
                <div className="role-suggestions">
                  {['Data Analyst', 'Product Manager', 'Software Engineer', 'UX Designer', 'Digital Marketer', 'Business Analyst'].map((role) => (
                    <button key={role} className={`role-chip ${dreamRole === role ? 'active' : ''}`} onClick={() => setDreamRole(role)}>
                      {role}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="step-content">
                <div className="step-header">
                  <span className="step-label">Step 2 of 3</span>
                  <h2>Where are you currently?</h2>
                  <p>This helps us personalize your content plan</p>
                </div>
                <div className="situation-options">
                  {['Student', 'Fresher', 'Working Professional'].map((s) => (
                    <button key={s} className={`situation-btn ${currentSituation === s ? 'active' : ''}`} onClick={() => setCurrentSituation(s)}>
                      <span className="situation-icon">{s === 'Student' ? '🎓' : s === 'Fresher' ? '🌱' : '💼'}</span>
                      <span>{s}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="step-content">
                <div className="step-header">
                  <span className="step-label">Step 3 of 3</span>
                  <h2>Choose your timeline</h2>
                  <p>How long do you want your content plan to be?</p>
                </div>
                <div className="timeline-options">
                  {[30, 60, 90].map((t) => (
                    <button key={t} className={`timeline-btn ${timeline === t ? 'active' : ''}`} onClick={() => setTimeline(t)}>
                      <span className="timeline-days">{t}</span>
                      <span className="timeline-label">Days</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="onboarding-nav">
            {step > 1 && (
              <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>
                <HiArrowLeft /> Back
              </button>
            )}
            <div style={{ flex: 1 }}></div>
            {step < 3 ? (
              <button className="btn btn-primary" onClick={() => canNext() && setStep(step + 1)} disabled={!canNext()}>
                Next <HiArrowRight />
              </button>
            ) : (
              <button className="btn btn-highlight btn-lg" onClick={handleGenerate} disabled={loading || !canNext()}>
                {loading ? 'Generating...' : <><HiSparkles /> Generate My Plan</>}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Onboarding;
