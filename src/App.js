import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import TaskForm from './components/TaskForm';
import TaskCards from './components/TaskCards';
import Register from './components/Register';
import Login from './components/Login';
import CalendarView from './components/CalendarView';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import Home from './components/Home';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import Navbar from './components/Navbar';

function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem('token'));

  return (
    <Router>
      <AppContent auth={auth} setAuth={setAuth} />
    </Router>
  );
}

function AppContent({ auth, setAuth }) {
  const location = useLocation();
  const hideNavbar = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="App">
      <h1>Task Scheduler</h1>
      {!hideNavbar && location.pathname !== '/home' && <Navbar />}
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setAuth={setAuth} />} />
        <Route path="/tasks" element={auth ? <TaskCards /> : <Navigate to="/login" />} />
        <Route path="/add-task" element={auth ? <TaskForm /> : <Navigate to="/login" />} />
        <Route path="/calendar" element={auth ? <CalendarView /> : <Navigate to="/login" />} />
        <Route path="/analytics" element={auth ? <AnalyticsDashboard /> : <Navigate to="/login" />} />
      </Routes>
      <ToastContainer />
    </div>
  );
}

export default App;
