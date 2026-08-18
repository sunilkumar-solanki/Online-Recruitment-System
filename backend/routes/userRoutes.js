const router = require("express").Router();
const { profile, updateProfile } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
router.get("/profile", protect, profile); router.put("/profile", protect, updateProfile);
module.exports = router;
