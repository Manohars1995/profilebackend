const router = require("express").Router();
const auth = require("../middleware/auth");
const {
  updateProfile,
  getProfile,
} = require("../controllers/profileController");

router.post("/", auth, updateProfile);
router.get("/", getProfile);

module.exports = router;