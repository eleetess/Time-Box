import { useState, useEffect } from "react";
import "./App.scss";
import "./index.scss";

const hours = Array.from({ length: 16 }, (_, i) => i + 6);

function formatHour(hour) {
  const suffix = hour >= 12 ? "PM" : "AM";
  const adjustedHour = hour % 12 || 12;
  return `${adjustedHour}:00 ${suffix}`;
}

function App() {
  const [tasks, setTasks] = useState({});

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || {};
    setTasks(saved);
  }, []);

  const handleChange = (hour, value) => {
    const updated = { ...tasks, [hour]: value };
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  return (
    <div className="section-one">
      <h1>Time-Box</h1>
      {hours.map((hour) => (
        <div key={hour} className="time-block">
          {/* 👇 use formatted time */}
          <span>{formatHour(hour)}</span>
          <textarea
            value={tasks[hour] || ""}
            onChange={(e) => handleChange(hour, e.target.value)}
            placeholder="Add task..."
            rows={1} // start small
            className="task-box"
          />
        </div>
      ))}
    </div>
  );
}

export default App;
