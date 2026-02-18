import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "./TaskForm.css"; // Import the CSS

export default function TaskForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");
  const [dueDate, setDueDate] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    // console.log("Sending token:", token);
   if (!token) {
      toast.error("Please login first");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title, description, status, due_date: dueDate })
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success("Task created successfully!");
      setTimeout(() => {
  navigate("/myschedule");
}, 1000);

      setTitle(""); 
      setDescription(""); 
      setStatus("pending"); 
      setDueDate("");
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Failed to create task");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
      <input className="form-control mb-2" value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required />
      <input className="form-control mb-2" value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
      <select className="form-select mb-2" value={status} onChange={e => setStatus(e.target.value)}>
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>
      <input type="date"  className="form-control mb-3"  value={dueDate} onChange={e => setDueDate(e.target.value)} />
      <button type="submit" className="btn btn-success w-100">Add Task</button>
    </form>
    </>
    
  );
}






