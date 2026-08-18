const jwt = require("jsonwebtoken");
const { pool } = require("../config/db");

async function protect(req, res, next) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) return res.status(401).json({ success: false, message: "Authentication required" });
  try {
    const decoded = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    const [users] = await pool.execute("SELECT id, name, email, phone, role FROM users WHERE id = ?", [decoded.id]);
    req.user = users[0];
    if (!req.user) return res.status(401).json({ success: false, message: "User no longer exists" });
    next();
  } catch (_) {
    res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
}

function adminOnly(req, res, next) {
  if (req.user?.role !== "Admin") return res.status(403).json({ success: false, message: "Admin access required" });
  next();
}

module.exports = { protect, adminOnly };
