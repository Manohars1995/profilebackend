const File = require("../models/File");

exports.uploadFile = async (req, res) => {
  const { type } = req.body;

  const file = new File({
    filename: req.file.filename,
    path: req.file.path,
    type,
  });

  await file.save();
  res.json(file);
};

exports.getFiles = async (req, res) => {
  const files = await File.find();
  res.json(files);
};