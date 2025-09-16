const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({
  subject: { type: mongoose.Schema.Types.ObjectId, ref: "subject", required: true },
  sclassName: { type: mongoose.Schema.Types.ObjectId, ref: "sclass", required: true },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "teacher", required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: "admin", required: true },

  startTime: { type: Date, default: Date.now },
  endTime: { type: Date },
  expiresAt: { type: Date, required: true },

  // Security/validation
  tokenHash: { type: String, required: true },
  active: { type: Boolean, default: true },

  // For analytics counters
  present: { type: Number, default: 0 },
  absent: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("session", sessionSchema);