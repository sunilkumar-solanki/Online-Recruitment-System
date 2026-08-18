const router = require("express").Router();
const controller = require("../controllers/jobController");
const { protect, adminOnly } = require("../middleware/authMiddleware");
router.get("/", controller.listJobs); router.get("/:id", controller.getJob);
router.post("/", protect, adminOnly, controller.createJob); router.put("/:id", protect, adminOnly, controller.updateJob); router.delete("/:id", protect, adminOnly, controller.deleteJob);
module.exports = router;
