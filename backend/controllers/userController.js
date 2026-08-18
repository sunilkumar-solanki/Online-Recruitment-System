const { pool } = require("../config/db");
const { publicUser } = require("./authController");
async function profile(req, res) { res.json({ success: true, user: publicUser(req.user) }); }
async function updateProfile(req, res, next) { try { const { name, phone } = req.body; if (!name) return res.status(400).json({ success: false, message: "Name is required" }); await pool.execute("UPDATE users SET name = ?, phone = ? WHERE id = ?", [name, phone || "", req.user.id]); const user = { ...req.user, name, phone: phone || "" }; res.json({ success: true, user: publicUser(user) }); } catch (error) { next(error); } }
module.exports = { profile, updateProfile };
