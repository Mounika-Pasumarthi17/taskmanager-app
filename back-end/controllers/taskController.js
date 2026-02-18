const queries = require("../models/queries");

// ✅ Create Task with due_date & priority
exports.createTask = (req, res) => {
  const { title, due_date, priority } = req.body; // <-- new fields
  const userId = req.userId;

  queries.createTask(title, userId, due_date, priority, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Task created" });
  });
};

// ✅ Get tasks remains same
exports.getTasks = (req, res) => {
  queries.getTasksByUser(req.userId, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });  
};

// ✅ Update Task with due_date & priority
exports.updateTask = (req, res) => {
  const { title, description,status, due_date} = req.body; // <-- new fields

  queries.updateTask(
    req.params.id,
    title,
    description,
    status,
    due_date,
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Task updated" });
    }
  );
};

// ✅ Delete Task remains same
exports.deleteTask = (req, res) => {
  queries.deleteTask(req.params.id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Task deleted" });
  });
};
