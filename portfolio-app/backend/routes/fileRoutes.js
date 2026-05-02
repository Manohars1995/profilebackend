const router = require("express").Router();
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");
const {
  uploadFile,
  getFiles,
} = require("../controllers/fileController");

router.post("/", auth, upload.single("file"), uploadFile);
router.get("/", getFiles);

module.exports = router;