import { useState } from "react";
import API from "../api/api";

export default function EditTaskModal({ task, closeModal, refresh }) {
  const [title, setTitle] = useState(task.title);

  const updateTask = async () => {
    await API.put(`/tasks/${task.id}`, {
      title,
      completed: task.completed
    });
    closeModal();
    refresh();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Edit Task</h3>
        <input value={title} onChange={(e) => setTitle(e.target.value)}/>
        <div className="modal-buttons">
          <button onClick={updateTask}>Save</button>
          <button onClick={closeModal}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
