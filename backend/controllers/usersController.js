const users = require('../models/users');
const { authenticateToken } = require('../middleware/auth');

const getProfile = [authenticateToken, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const { password, ...userProfile } = user;
  res.json(userProfile);
}];

const updateProfile = [authenticateToken, (req, res) => {
  const { name, email } = req.body;
  const userIndex = users.findIndex(u => u.id === req.user.id);

  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  users[userIndex].name = name || users[userIndex].name;
  users[userIndex].email = email || users[userIndex].email;

  const { password, ...userProfile } = users[userIndex];
  res.json({ message: 'Profile updated successfully', user: userProfile });
}];

module.exports = { getProfile, updateProfile };