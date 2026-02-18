import { useEffect, useState, useCallback } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import "./CalendarView.css";

export default function CalendarView() {
  const [tasks, setTasks] = useState([]);
  const token = localStorage.getItem("token");

  const fetchTasks = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
    }
  }, [token]);

  useEffect(() => {
    if (token) fetchTasks();
  }, [fetchTasks, token]);

  // Map tasks to calendar events
  const events = tasks.map((task) => ({
    id: task.id,
    title: task.title + ` (${task.status})`,
    start: task.due_date || new Date(),
    className:
      task.status === "completed"
        ? "event-completed"
        : task.status === "in-progress"
        ? "event-inprogress"
        : "event-pending",
  }));

  return (
    <div className="calendar-container">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        events={events}
        eventClick={(info) => alert(`Task: ${info.event.title}`)}
        height="auto"
      />
    </div>
  );
}
