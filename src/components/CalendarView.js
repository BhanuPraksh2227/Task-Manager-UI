import React, { useEffect, useState } from 'react';
import { getTasks } from '../api/taskAPI';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './CalendarView.css';

export default function CalendarView() {
  const [tasks, setTasks] = useState([]);
  const [date, setDate] = useState(new Date());
  const [selectedTasks, setSelectedTasks] = useState([]);

  useEffect(() => {
    getTasks().then(res => setTasks(res.data));
  }, []);

  const getTasksForDate = (date) => {
    const day = date.getDate();
    const month = date.getMonth();
    const year = date.getFullYear();
    return tasks.filter(task => {
      const taskDate = new Date(task.dueDate);
      return (
        taskDate.getDate() === day &&
        taskDate.getMonth() === month &&
        taskDate.getFullYear() === year
      );
    });
  };

  // Calendar tile styling and icon logic
  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      const tasksOnDate = getTasksForDate(date);
      if (tasksOnDate.length > 0) {
        const today = new Date();
        if (date < today) {
          // Past dates: green if all completed, red if any incomplete
          return tasksOnDate.every(t => t.completed)
            ? 'calendar-task-completed'
            : 'calendar-task-incomplete';
        } else if (date.toDateString() === today.toDateString()) {
          // Today: green if all completed, red if any incomplete
          return tasksOnDate.every(t => t.completed)
            ? 'calendar-task-completed'
            : 'calendar-task-incomplete';
        } else {
          // Future dates: blue
          return 'calendar-task-future';
        }
      }
    }
    return null;
  };

  const tileContent = ({ date, view }) => {
    const tasksOnDate = getTasksForDate(date);
    if (view === 'month' && tasksOnDate.length > 0) {
      const today = new Date();
      if (date < today) {
        // Past: icon for completed/incomplete
        return (
          <span className="calendar-task-icon" title="Past tasks">
            {tasksOnDate.every(t => t.completed) ? '✅' : '⚠️'}
          </span>
        );
      } else if (date.toDateString() === today.toDateString()) {
        // Today: icon for completed/incomplete
        return (
          <span className="calendar-task-icon" title="Today tasks">
            {tasksOnDate.every(t => t.completed) ? '✅' : '⚠️'}
          </span>
        );
      } else {
        // Future: calendar icon
        return (
          <span className="calendar-task-icon" title="Upcoming tasks">
            📅
          </span>
        );
      }
    }
    return null;
  };

  return (
    <div className="calendar-container">
      <h2>Task Calendar</h2>
      <Calendar
        value={date}
        onChange={d => {
          setDate(d);
          setSelectedTasks(getTasksForDate(d));
        }}
        tileClassName={tileClassName}
        tileContent={tileContent}
      />
      {selectedTasks.length > 0 && (
        <div className="calendar-task-popup">
          <h3>Tasks on {date.toLocaleDateString()}</h3>
          <ul>
            {selectedTasks.map(task => (
              <li key={task._id}>
                <span style={{ color: task.completed ? 'green' : 'red', fontWeight: 600 }}>
                  {task.title}
                </span>
              </li>
            ))}
          </ul>
          <button className="close-popup-btn" onClick={() => setSelectedTasks([])}>Close</button>
        </div>
      )}
    </div>
  );
}
