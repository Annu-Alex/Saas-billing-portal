const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const User = require("../models/User");
const Billing = require("../models/Billing");

const router = express.Router();

// Get logged-in user profile
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// Get billing history of logged-in user
router.get("/billing", authMiddleware, async (req, res) => {
  try {
    const bills = await Billing.find({ userId: req.user.id });
    res.json(bills);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;