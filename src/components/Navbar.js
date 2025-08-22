import { Link } from 'react-router-dom';
import './Navbar.css'; // Optional: create for custom styles

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/add-task">Add Task</Link>
      <Link to="/tasks">All Tasks</Link>
      <Link to="/calendar">Calendar</Link>
      <Link to="/analytics">Analytics</Link>
    </nav>
  );
}