import React, { useEffect, useState } from 'react';
import { getTasks, deleteTask, toggleComplete } from '../api/taskAPI';
import { io } from 'socket.io-client';
import './TaskCards.css';

const socket = io('http://localhost:5000');

export default function TaskCards() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = () => {
    getTasks().then(res => setTasks(res.data));
  };

  useEffect(() => {
    fetchTasks();

    socket.on('taskAdded', (task) => {
      setTasks(prev => [...prev, task]);
    });

    socket.on('taskDeleted', (id) => {
      setTasks(prev => prev.filter(task => task._id !== id));
    });

    socket.on('taskUpdated', (updatedTask) => {
      setTasks(prev =>
        prev.map(task => (task._id === updatedTask._id ? updatedTask : task))
      );
    });

    return () => {
      socket.off('taskAdded');
      socket.off('taskDeleted');
      socket.off('taskUpdated');
    };
  }, []);

  const handleDelete = async (id) => {
    await deleteTask(id);
    const res = await getTasks();
    setTasks(res.data);
  };

  const handleToggleComplete = async (id) => {
    try {
      await toggleComplete(id);
      setTasks(tasks.map(task =>
        task._id === id ? { ...task, completed: !task.completed } : task
      ));
    } catch (err) {
      alert(err.response?.data?.error || 'Error toggling task completion');
    }
  };

  return (
    <div>
      <h2>All Tasks</h2>
      <div className="cards-container">
        {tasks.map(task => (
          <div key={task._id} className={`task-card${task.completed ? ' completed' : ''}`}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p><strong>Due:</strong> {new Date(task.dueDate).toLocaleString()}</p>
            <p><strong>Priority:</strong> {task.priority || 'N/A'}</p>
            <div className="card-actions">
              <button className="delete-btn" onClick={() => handleDelete(task._id)}>Delete</button>
              <button className="toggle-btn" onClick={() => handleToggleComplete(task._id)}>
                {task.completed ? 'Mark Incomplete' : 'Mark Complete'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}