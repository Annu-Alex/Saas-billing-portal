const mongoose = require("mongoose");

const billingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  plan: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    default: "Paid"
  },
  billingDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Billing", billingSchema);