require("dotenv").config();
const express = require("express");
const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");


const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
const JWT_SECRET =  "your_jwt_secret"; // use env var in production

// MySQL connection
const dbConfig = {
  host: "localhost",
  user: "root",
  password: "admin",
  database: "taskmanager",
  dateStrings: true
};

let connection;

async function initDB() {
  try {
    connection = await mysql.createConnection(dbConfig);
    console.log("✅ MySQL connected");

    // Create users table if not exists
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        fullname VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create tasks table if not exists
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        status ENUM('pending', 'in-progress', 'completed') DEFAULT 'pending',
        due_date DATE,
        priority ENUM('low','medium','high') DEFAULT 'medium',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);

    console.log("✅ Tables ready");
  } catch (err) {
    console.error("DB initialization failed:", err);
  }
}

initDB();

// ------------------ Registration ------------------
app.post("/api/auth/register", async (req, res) => {
  const { fullname, email, password } = req.body;

  if (!fullname || !email || !password) {
    return res.status(400).send("Missing fields");
  }

  try {
    // Check if email exists
    const [rows] = await connection.execute(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );
    if (rows.length > 0) return res.status(400).send("Email already registered");

    const hashedPassword = await bcrypt.hash(password, 10);
    await connection.execute(
      "INSERT INTO users (fullname, email, password) VALUES (?,?,?)",
      [fullname, email, hashedPassword]
    );

    res.status(201).send("Registration successful");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// ------------------ Login ------------------
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) return res.status(400).send("Missing email or password");

  try {
    const [rows] = await connection.execute(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );
    if (rows.length === 0) return res.status(401).send("Login failed: email not found");

    const user = rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(401).send("Login failed: incorrect password");

    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "1h" });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});





// ---------------Middleware to extract user ID from token
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).send("Unauthorized");

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    return res.status(401).send("Invalid token");
  }
};

// Get all tasks for logged-in user
app.get("/api/tasks", authenticate, async (req, res) => {
  try {
    const [rows] = await connection.execute(
  `SELECT 
     id,
     title,
     description,
     status,
     DATE_FORMAT(due_date, '%Y-%m-%d') AS due_date,
     created_at,
     updated_at
   FROM tasks 
   WHERE user_id = ?`,
  [req.userId]
);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// user profile
app.get("/api/auth/me", authenticate, async (req, res) => {
  try {
    const [rows] = await connection.execute(
      "SELECT id, fullname, email FROM users WHERE id = ?",
      [req.userId]
    );
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});


// ---------------Create new task
app.post("/api/tasks", authenticate, async (req, res) => {
  const { title, description, status, due_date } = req.body;

  if (!title) return res.status(400).send("Title is required");

  try {
    await connection.execute(
      "INSERT INTO tasks (title, description, status, due_date, user_id) VALUES (?,?,?,?,?)",
      [
        title,
        description || null,
        status || "pending",
        due_date || null,
        req.userId
      ]
    );

    res.status(201).send("Task created");
  } catch (err) {
    console.error("Task insert error:", err);
    res.status(500).send("Server error");
  }
});
// ------------update task
app.put("/api/tasks/:id", authenticate, async (req, res) => {
  const { title, description, status, due_date } = req.body;

  try {
    const [result]=await connection.execute(
      "UPDATE tasks SET title=?, description=?, status=?, due_date=? WHERE id=? AND user_id=?",
      [title, description || null, status || "pending", due_date || null, req.params.id, req.userId]
    );

   if (result.affectedRows === 0) {
      return res.status(404).send("Task not found or unauthorized");
    }

    res.send("Task updated successfully");
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).send("Server error");
  }
});

// ----------------delete task
app.delete("/api/tasks/:id", authenticate, async (req, res) => {
  try {
    const [result] = await connection.execute(
      "DELETE FROM tasks WHERE id=? AND user_id=?",
      [req.params.id, req.userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).send("Task not found");
    }

    res.send("Task deleted");
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).send("Server error");
  }
});

// -----------------run

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
