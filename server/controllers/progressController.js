const Progress = require('../models/Progress');

exports.getProgress = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id;
    const progress = await Progress.findOne({ userId });
    if (!progress) {
      return res.status(404).json({ message: 'No progress data found' });
    }
    res.json(progress);
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
