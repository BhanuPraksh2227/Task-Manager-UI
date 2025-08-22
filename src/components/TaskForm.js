import { useState } from 'react';
import { createTask } from '../api/taskAPI';
import { useNavigate } from 'react-router-dom';
import './TaskForm.css';


export default function TaskForm({ onAdd }) {
  const [task, setTask] = useState({
    title: '', description: '', dueDate: '', userEmail: ''
  });
  const [priority, setPriority] = useState('Low');
  const navigate = useNavigate();

  const handleChange = (e) => setTask({ ...task, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createTask({ ...task, priority });
      onAdd && onAdd();
      setTask({ title: '', description: '', dueDate: '', userEmail: '' });
      setPriority('Low');
    } catch (err) {
      alert(err.response?.data?.error || 'Server error');
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input name="title" value={task.title} onChange={handleChange} placeholder="Title" required />
        <textarea name="description" value={task.description} onChange={handleChange} placeholder="Description" />
        <input name="userEmail" type="email" value={task.userEmail} onChange={handleChange} placeholder="Email" required />
        <input name="dueDate" type="datetime-local" value={task.dueDate} onChange={handleChange} />
        <select name="priority" value={priority} onChange={e => setPriority(e.target.value)}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <button type="submit">Add Task</button>
      </form>
      <button className="view-tasks-btn" onClick={() => navigate('/tasks')}>
        View All Tasks
      </button>
    </>
  );
}
