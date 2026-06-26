const Plan = require('../models/Plan');
const Progress = require('../models/Progress');
const User = require('../models/User');
const { generatePlan: generateDaysPlan } = require('../utils/captionGenerator');

exports.generatePlan = async (req, res) => {
  try {
    const { dreamRole, currentSituation, timeline } = req.body;
    const userId = req.user.id;

    if (!dreamRole || !timeline) {
      return res.status(400).json({ message: 'Dream role and timeline are required' });
    }

    // Update user profile with onboarding data
    await User.findByIdAndUpdate(userId, { dreamRole, currentSituation, timeline });

    // Delete any existing plan for this user
    await Plan.deleteMany({ userId });

    // Generate day-wise plan
    const days = generateDaysPlan(dreamRole, timeline);

    const plan = await Plan.create({
      userId,
      dreamRole,
      timeline,
      days,
    });

    // Reset progress
    await Progress.findOneAndUpdate(
      { userId },
      { totalDone: 0, currentStreak: 0, longestStreak: 0, lastPostedDate: null, activityLog: [] },
      { upsert: true }
    );

    res.status(201).json(plan);
  } catch (error) {
    console.error('Generate plan error:', error);
    res.status(500).json({ message: 'Server error generating plan' });
  }
};

exports.getPlan = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id;
    const plan = await Plan.findOne({ userId });
    if (!plan) {
      return res.status(404).json({ message: 'No plan found. Please complete onboarding first.' });
    }
    res.json(plan);
  } catch (error) {
    console.error('Get plan error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.markDone = async (req, res) => {
  try {
    const { dayNumber, isDone } = req.body;
    const userId = req.user.id;

    const plan = await Plan.findOne({ userId });
    if (!plan) {
      return res.status(404).json({ message: 'No plan found' });
    }

    const dayIndex = plan.days.findIndex((d) => d.dayNumber === dayNumber);
    if (dayIndex === -1) {
      return res.status(404).json({ message: 'Day not found in plan' });
    }

    const now = new Date();
    plan.days[dayIndex].isDone = isDone;
    plan.days[dayIndex].doneAt = isDone ? now : null;
    await plan.save();

    // Update progress
    const progress = await Progress.findOne({ userId });
    if (progress) {
      const totalDone = plan.days.filter((d) => d.isDone).length;
      progress.totalDone = totalDone;

      if (isDone) {
        const today = new Date().toDateString();
        const lastPosted = progress.lastPostedDate ? progress.lastPostedDate.toDateString() : null;

        if (lastPosted !== today) {
          // Add to activity log
          progress.activityLog.push(now);

          if (lastPosted) {
            const lastDate = new Date(progress.lastPostedDate);
            const diffDays = Math.floor((now - lastDate) / (1000 * 60 * 60 * 24));
            if (diffDays <= 1) {
              progress.currentStreak += 1;
            } else {
              progress.currentStreak = 1;
            }
          } else {
            progress.currentStreak = 1;
          }

          if (progress.currentStreak > progress.longestStreak) {
            progress.longestStreak = progress.currentStreak;
          }

          progress.lastPostedDate = now;
        }
      }

      await progress.save();
    }

    res.json({ plan, progress: await Progress.findOne({ userId }) });
  } catch (error) {
    console.error('Mark done error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
