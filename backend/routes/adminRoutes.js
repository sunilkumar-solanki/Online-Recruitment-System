const router = require("express").Router();
const controller = require("../controllers/adminController");
const { protect, adminOnly } = require("../middleware/authMiddleware");
router.use(protect, adminOnly);
router.get("/dashboard", controller.dashboard); router.get("/applications", controller.applications); router.put("/applications/:id/status", controller.updateStatus); router.get("/applicants", controller.applicants); router.get("/applicants/:id", controller.applicant);
module.exports = router;
