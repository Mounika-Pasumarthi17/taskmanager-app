export default function TaskDetails({ task, goBack }) {
  return (
    <div className="task-details p-3 border rounded">
      <button className="btn btn-secondary mb-3" onClick={goBack}>
        ← Back to Tasks
      </button>
      <h3>{task.title}</h3>
      <p>
        <strong>Status:</strong> {task.status}
      </p>
      <p>
        <strong>Description:</strong> {task.description || "No description"}
      </p>
      <p>
        <strong>Created At:</strong>{" "}
        {task.created_at ? new Date(task.created_at).toLocaleString() : "N/A"}
      </p>
      <p>
        <strong>Due Date:</strong>{" "}
        {task.due_date ? new Date(task.due_date).toLocaleDateString() : "N/A"}
      </p>
    </div>
  );
}
