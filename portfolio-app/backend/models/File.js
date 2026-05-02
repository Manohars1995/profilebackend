const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema({
  filename: String,
  path: String,
  type: {
    type: String,
    enum: ["certificate", "document", "resume"],
  },
});

module.exports = mongoose.model("File", fileSchema);