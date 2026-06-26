const User = require('../models/User');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { dreamRole, currentSituation, timeline, name } = req.body;
    const updateData = {};
    if (dreamRole !== undefined) updateData.dreamRole = dreamRole;
    if (currentSituation !== undefined) updateData.currentSituation = currentSituation;
    if (timeline !== undefined) updateData.timeline = timeline;
    if (name !== undefined) updateData.name = name;

    const user = await User.findByIdAndUpdate(req.user.id, updateData, {
      new: true,
    }).select('-password');

    res.json(user);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
