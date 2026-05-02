const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  name: String,
  summary: String,
  experience: String,
  skills: [String],
  linkedin: String,
  github: String,
  profilePic: String,
});

module.exports = mongoose.model("Profile", profileSchema);