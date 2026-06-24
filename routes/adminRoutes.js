const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const User = require("../models/User");
const Billing = require("../models/Billing");

const router = express.Router();

// Get all users
router.get("/users", authMiddleware, roleMiddleware("admin"), async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// Update user plan
router.put("/users/:id/plan", authMiddleware, roleMiddleware("admin"), async (req, res) => {
  try {
    const { plan } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { plan },
      { new: true }
    ).select("-password");

    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// Add billing record
router.post("/billing", authMiddleware, roleMiddleware("admin"), async (req, res) => {
  try {
    const { userId, plan, amount, status } = req.body;

    const billing = new Billing({
      userId,
      plan,
      amount,
      status
    });

    await billing.save();
    res.status(201).json({ msg: "Billing record added", billing });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;