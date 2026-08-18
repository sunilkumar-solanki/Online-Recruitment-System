const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { pool } = require("../config/db");

function publicUser(user) { return { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role }; }
function tokenFor(user) { return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" }); }

async function register(req, res, next) {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success: false, message: "Name, email, and password are required" });
    const [existing] = await pool.execute("SELECT id FROM users WHERE email = ?", [email.toLowerCase()]);
    if (existing.length) return res.status(409).json({ success: false, message: "An account with this email already exists" });
    const hashed = await bcrypt.hash(password, 12);
    const [result] = await pool.execute("INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, 'Applicant')", [name, email.toLowerCase(), hashed, phone || ""]);
    const user = { id: result.insertId, name, email: email.toLowerCase(), phone: phone || "", role: "Applicant" };
    res.status(201).json({ success: true, message: "Registration successful", token: tokenFor(user), user: publicUser(user) });
  } catch (error) { next(error); }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const [users] = await pool.execute("SELECT id, name, email, phone, password, role FROM users WHERE email = ?", [email?.toLowerCase() || ""]);
    const user = users[0];
    if (!user || !(await bcrypt.compare(password || "", user.password))) return res.status(401).json({ success: false, message: "Invalid email or password" });
    res.json({ success: true, message: "Login successful", token: tokenFor(user), user: publicUser(user) });
  } catch (error) { next(error); }
}

module.exports = { register, login, publicUser };
