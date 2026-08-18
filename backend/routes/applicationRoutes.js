const router = require("express").Router();
const controller = require("../controllers/applicationController");
const { protect } = require("../middleware/authMiddleware");
router.post("/", protect, controller.createApplication);
router.get("/my-applications", protect, controller.myApplications);
router.get("/:id", protect, controller.getApplication);
module.exports = router;
