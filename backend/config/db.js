const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  
  waitForConnections: true,
  connectionLimit: 10,
});

async function connectDatabase() {
  if (!process.env.DB_USER || !process.env.DB_NAME) throw new Error("MySQL database environment variables are not configured");
  const connection = await pool.getConnection();
  connection.release();
  console.log("MySQL connected successfully");
}

module.exports = { pool, connectDatabase };
