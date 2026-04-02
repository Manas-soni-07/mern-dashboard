const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  company: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phone: {
    type: String,
    required: true
  },
  position: {
    type: String,
    required: true
  },
  leads: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ["Active", "Inactive"],
    default: "Active"
  }
}, { timestamps: true });

module.exports = mongoose.model("Employee", employeeSchema);