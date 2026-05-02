const Profile = require("../models/Profile");

exports.updateProfile = async (req, res) => {
  const data = req.body;

  const profile = await Profile.findOneAndUpdate({}, data, {
    new: true,
    upsert: true,
  });

  res.json(profile);
};

exports.getProfile = async (req, res) => {
  const profile = await Profile.findOne();
  res.json(profile);
};