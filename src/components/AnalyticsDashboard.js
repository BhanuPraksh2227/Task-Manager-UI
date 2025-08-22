import React from 'react';
import './AnalyticsDashboard.css';

export default function AnalyticsDashboard() {
  // Example stats
  const stats = {
    total: 10,
    completed: 7,
    overdue: 2
  };

  return (
    <div className="analytics-cards-container">
      <div className="analytics-circle-card total">
        <span className="analytics-value">{stats.total}</span>
        <span className="analytics-label">Total Tasks</span>
      </div>
      <div className="analytics-circle-card completed">
        <span className="analytics-value">{stats.completed}</span>
        <span className="analytics-label">Completed</span>
      </div>
      <div className="analytics-circle-card overdue">
        <span className="analytics-value">{stats.overdue}</span>
        <span className="analytics-label">Overdue</span>
      </div>
    </div>
  );
}