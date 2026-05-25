const User = require("../models/User");
const jwt = require("jsonwebtoken");

// USER SIGNUP
// USER SIGNUP
exports.signup = async (req, res) => {

  try {

    const user = await User.create(req.body);

    const token = jwt.sign(
      {
        id: user._id,
        role: "user"
      },
      process.env.JWT_SECRET
    );

    res.json({
      token,
      user
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }

};

// USER LOGIN
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user || user.password !== password) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user._id, role: "user" },
    process.env.JWT_SECRET
  );

  res.json({ token });
};

// ADMIN LOGIN (ONLY KEY)
exports.adminLogin = (req, res) => {
  const { adminKey } = req.body;

  if (adminKey !== "1345") {
    return res.status(403).json({ message: "Wrong key" });
  }

  const token = jwt.sign(
    { role: "admin" },
    process.env.JWT_SECRET
  );

  res.json({ token });
};

// USER DASHBOARD
exports.getDashboard = async (req, res) => {
  const user = await User.findById(req.userId).select("-password");
  res.json(user);
};

// ADMIN → ALL USERS
exports.getAllUsers = async (req, res) => {
  if (req.userRole !== "admin") {
    return res.status(403).json({ message: "Not allowed" });
  }

  const users = await User.find().select("-password");
  res.json(users);
};


exports.deleteAccount = async (req, res) => {

  try {

    await User.findByIdAndDelete(req.userId);

    res.json({
      message: "Account deleted"
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }
};