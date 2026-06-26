const Plan = require('../models/Plan');
const { regenerateSingleCaption } = require('../utils/captionGenerator');

exports.getCaption = async (req, res) => {
  try {
    const { dayId } = req.params;
    const userId = req.user.id;

    const plan = await Plan.findOne({ userId });
    if (!plan) {
      return res.status(404).json({ message: 'No plan found' });
    }

    const day = plan.days.id(dayId) || plan.days.find(d => d.dayNumber === parseInt(dayId));
    if (!day) {
      return res.status(404).json({ message: 'Day not found' });
    }

    res.json(day);
  } catch (error) {
    console.error('Get caption error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.regenerateCaption = async (req, res) => {
  try {
    const { dayNumber } = req.body;
    const userId = req.user.id;

    const plan = await Plan.findOne({ userId });
    if (!plan) {
      return res.status(404).json({ message: 'No plan found' });
    }

    const dayIndex = plan.days.findIndex(d => d.dayNumber === dayNumber);
    if (dayIndex === -1) {
      return res.status(404).json({ message: 'Day not found' });
    }

    const day = plan.days[dayIndex];
    const newCaption = regenerateSingleCaption(plan.dreamRole, day.dayNumber, day.topic);
    plan.days[dayIndex].caption = newCaption;
    await plan.save();

    res.json(plan.days[dayIndex]);
  } catch (error) {
    console.error('Regenerate caption error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
