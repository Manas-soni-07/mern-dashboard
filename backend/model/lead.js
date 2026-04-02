const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({
  company: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  tags: {
    type: [String],
    default: []
  },
  image: {
    type: String
  },
  status: {
    type: String,
    enum: ["New", "Contacted", "Qualified", "Lost"],
    default: "New"
  },
  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: false
  }
}, { timestamps: true });

module.exports = mongoose.model("Lead", leadSchema);