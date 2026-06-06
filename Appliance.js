const mongoose = require("mongoose");

const applianceSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  name: String,
  power: Number,
  hours: Number,
  days: Number,
  units: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Appliance", applianceSchema);