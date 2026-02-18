const db = require("../config/db");

// Users (unchanged)
exports.createUser = (fullname, email, password, callback) => {
  db.query(
    "INSERT INTO users (fullname,email,password) VALUES (?,?,?)",
    [fullname, email, password],
    callback
  );
};

exports.findUserByEmailOrName = (identifier, callback) => {
  const sql = "SELECT * FROM users WHERE email = ? OR fullname = ?";
  db.query(sql, [identifier, identifier], callback);
};


// ✅ Create Task with due_date and priority
exports.createTask = (title, userId, due_date, priority, callback) => {
  db.query(
    "INSERT INTO tasks (title, user_id, due_date, priority) VALUES (?,?,?,?)",
    [title, userId, due_date, priority],
    callback
  );
};

// ✅ Get tasks by user (unchanged)
exports.getTasksByUser = (userId, callback) => {
  db.query("SELECT * FROM tasks WHERE user_id=?", [userId], callback);
};

// ✅ Update Task with due_date and priority
exports.updateTask = (id, title, description, status, due_date, callback) => {
  db.query(
    "UPDATE tasks SET title=?, description=?, status=?, due_date=? WHERE id=?",
    [title, description, status, due_date, id],
    callback
  );
};


// Delete Task (unchanged)
exports.deleteTask = (id, callback) => {
  db.query("DELETE FROM tasks WHERE id=?", [id], callback);
};
