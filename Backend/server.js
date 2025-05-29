const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
}));

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root@123",
    database: "exam_portal",
});

db.connect((err) => {
    if (err) {
        console.error("❌ Database connection failed:", err.message);
        process.exit(1);
    }
    console.log("✅ Connected to MySQL Database");
});

// Login Route
app.post("/api/login", (req, res) => {
    const { username, password, role } = req.body;

    console.log("🔍 Incoming Login Request:", { username, role });

    if (!username || !password || !role) {
        return res.status(400).json({ success: false, message: "Missing credentials" });
    }

    const query = `SELECT * FROM users WHERE username = ? AND role = ?`;
    db.query(query, [username, role], (err, results) => {
        if (err) {
            console.error("❌ Database error:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }

        console.log("📊 Query Results:", results);

        if (results.length === 0) {
            console.log("❌ No user found for", username);
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        const user = results[0];

        // Password Check (plain text, but should use hashing in real-world apps)
        if (user.password !== password) {
            console.log("❌ Incorrect password for", username);
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        console.log("✅ Login successful:", username);
        res.json({ success: true, message: "Login successful" });
    });
});

// Start the Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
