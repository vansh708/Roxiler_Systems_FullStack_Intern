const { User } = require('../models');
const jwt = require('jsonwebtoken');

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecret_key_for_production_level_jwt_token', {
    expiresIn: '30d',
  });
};

// Password Validation Regex
// 8-16 characters, 1 uppercase, 1 special character
const isValidPassword = (password) => {
  const regex = /^(?=.*[A-Z])(?=.*[!@#$%^&*_=+-]).{8,16}$/;
  return regex.test(password);
};

// @desc    Register a new normal user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;

    // Check password rules
    if (!isValidPassword(password)) {
      return res.status(400).json({ 
        message: 'Password must be 8-16 characters long, contain at least one uppercase letter and one special character.' 
      });
    }

    // Check if user exists
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user (password hashing is done automatically in Sequelize hook)
    const user = await User.create({
      name,
      email,
      password,
      address,
      role: 'NORMAL_USER' // Registration is only for normal users as per requirements
    });

    if (user) {
      res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user.id)
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });

    if (user && (await user.isValidPassword(password))) {
      res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user.id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update password
// @route   PUT /api/auth/update-password
// @access  Private (Logged In Users)
const updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findByPk(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check old password
    if (!(await user.isValidPassword(oldPassword))) {
      return res.status(401).json({ message: 'Incorrect old password' });
    }

    // Validate new password
    if (!isValidPassword(newPassword)) {
      return res.status(400).json({ 
        message: 'New Password must be 8-16 characters long, contain at least one uppercase letter and one special character.' 
      });
    }

    user.password = newPassword;
    await user.save(); // Will trigger hook to hash

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  updatePassword
};
