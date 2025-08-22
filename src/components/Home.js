import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import './Home.css';

export default function Home() {
  return (
    <div className="home-bg">
      <Navbar />
      <div className="home-content">
        <h1 className="home-title">Welcome to Task Scheduler</h1>
        <div className="home-desc">
          <h2>About Task Scheduler</h2>
          <p>
            Task Scheduler is a comprehensive productivity web application designed to help you organize, track, and manage your daily tasks efficiently. Built with the MERN stack (MongoDB, Express, React, Node.js), it offers a seamless experience for users to stay on top of their responsibilities.
          </p>
          <ul>
            <li><b>User Authentication:</b> Secure registration and login to keep your data private.</li>
            <li><b>Task Management:</b> Easily add, edit, and delete tasks with details like title, description, due date, priority, and completion status.</li>
            <li><b>Calendar Integration:</b> Visualize your tasks on an interactive calendar. Dates with tasks are highlighted, and you can view all tasks scheduled for any day.</li>
            <li><b>Task Analytics:</b> Get insights into your productivity with analytics cards showing total tasks, completed tasks, and overdue tasks.</li>
            <li><b>Email Reminders:</b> Receive automatic email notifications for upcoming tasks to ensure you never miss a deadline.</li>
            <li><b>Responsive Design:</b> Enjoy a modern, user-friendly interface that works smoothly on both desktop and mobile devices.</li>
            <li><b>Protected Routes:</b> Only authenticated users can access task management, calendar, and analytics features.</li>
          </ul>
          <p>
            <b>How to Use:</b><br />
            1. Register for a new account.<br />
            2. Login to access your dashboard.<br />
            3. Add tasks with relevant details.<br />
            4. View tasks in a list or on the calendar.<br />
            5. Mark tasks as completed or delete them as needed.<br />
            6. Check analytics to monitor your progress.<br />
            7. Get email reminders for tasks due soon.
          </p>
          <p>
            <b>Task Scheduler empowers you to plan your work, meet deadlines, and boost your productivity—all in one place!</b>
          </p>
        </div>
        <div className="home-features">
          <Link to="/add-task" className="home-btn fade-in">Add Task</Link>
          <Link to="/tasks" className="home-btn fade-in delay-1">View All Tasks</Link>
          <Link to="/calendar" className="home-btn fade-in delay-2">Calendar View</Link>
          <Link to="/analytics" className="home-btn fade-in delay-3">Analytics Dashboard</Link>
        </div>
      </div>
      <div className="home-anim-bg"></div>
    </div>
  );
}