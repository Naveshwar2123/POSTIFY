import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiCheck, HiChevronDown, HiChevronUp } from 'react-icons/hi';
import toast from 'react-hot-toast';
import './Pricing.css';

const faqs = [
  { q: 'Can I switch from Free to Pro later?', a: 'Yes! You can upgrade anytime. Your existing plan and progress will be preserved.' },
  { q: 'What payment methods do you accept?', a: 'We accept UPI, credit/debit cards, and net banking via our secure payment gateway.' },
  { q: 'Can I cancel my Pro subscription?', a: 'Absolutely. Cancel anytime from your account settings. No questions asked.' },
  { q: 'Do I get AI-generated captions on the Free plan?', a: 'Free plan includes basic template captions. Pro plan unlocks advanced AI-powered captions tailored to your role.' },
  { q: 'Is my data secure?', a: 'Yes. We use industry-standard encryption and never share your data with third parties.' },
];

const Pricing = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="pricing-page page-content">
      <div className="container">
        <motion.div className="pricing-header" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1>Simple Pricing, Big Results</h1>
          <p>Choose the plan that fits your career goals</p>
        </motion.div>

        <div className="pricing-grid">
          {/* Free */}
          <motion.div className="pricing-card card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="plan-header"><h3>Free</h3><div className="plan-price"><span className="price-amount">₹0</span><span className="price-period">/forever</span></div></div>
            <ul className="plan-features">
              <li><HiCheck className="check" /> 7-day content plan</li>
              <li><HiCheck className="check" /> Basic template captions</li>
              <li><HiCheck className="check" /> 1 dream role</li>
              <li><HiCheck className="check" /> Progress tracking</li>
            </ul>
            <button className="btn btn-secondary" style={{ width: '100%' }} onClick={() => toast.success('You are on the Free plan!')}>Current Plan</button>
          </motion.div>

          {/* Pro */}
          <motion.div className="pricing-card card pro" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="popular-badge">Most Popular</div>
            <div className="plan-header"><h3>Pro</h3><div className="plan-price"><span className="price-amount">₹299</span><span className="price-period">/month</span></div></div>
            <ul className="plan-features">
              <li><HiCheck className="check" /> 90-day content plan</li>
              <li><HiCheck className="check" /> AI-powered captions</li>
              <li><HiCheck className="check" /> Multiple dream roles</li>
              <li><HiCheck className="check" /> Profile optimizer</li>
              <li><HiCheck className="check" /> Advanced progress tracker</li>
              <li><HiCheck className="check" /> Priority support</li>
            </ul>
            <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => toast('Coming soon! 🚀')}>Upgrade to Pro</button>
          </motion.div>
        </div>

        {/* FAQ */}
        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <div key={i} className={`faq-item card ${openFaq === i ? 'open' : ''}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div className="faq-q"><span>{f.q}</span>{openFaq === i ? <HiChevronUp /> : <HiChevronDown />}</div>
                {openFaq === i && <p className="faq-a">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
