import React, { useState } from 'react';
import './App.css'; // Assuming your styles are in App.css

// Sample assignment data - in a real app, this would come from an API
const sampleAssignments = [
  { id: 'assign001', title: 'Introduction to Web Development', dueDate: '2024-08-15', status: 'Upcoming', description: 'Complete the initial setup and first module exercises.' },
  { id: 'assign002', title: 'Data Structures: Linked Lists', dueDate: '2024-08-10', status: 'Submitted', submissionDate: '2024-08-09', grade: 'Pending' },
  { id: 'assign003', title: 'Advanced Algorithms: Sorting', dueDate: '2024-08-01', status: 'Graded', submissionDate: '2024-07-30', grade: 'A' },
  { id: 'assign004', title: 'Cloud Computing Fundamentals', dueDate: '2024-08-20', status: 'Upcoming', description: 'Read chapters 1-3 and prepare a summary.' },
  { id: 'assign005', title: 'Machine Learning Basics', dueDate: '2024-08-05', status: 'Graded', submissionDate: '2024-08-04', grade: 'B+' },
];

const Assignments = () => {
  // In a real app, you'd fetch assignments, possibly with filtering
  const [assignments, setAssignments] = useState(sampleAssignments);
  const [filter, setFilter] = useState('All'); // 'All', 'Upcoming', 'Submitted', 'Graded'

  const filteredAssignments = assignments.filter(assignment => {
    if (filter === 'All') return true;
    return assignment.status === filter;
  });

  return (
    <div className="assignments-page-container">
      <header className="assignments-header">
        <h1>Your Assignments</h1>
        <p>Stay organized and keep track of your coursework.</p>
      </header>

      <div className="assignments-filter-controls">
        <button onClick={() => setFilter('All')} className={filter === 'All' ? 'active' : ''}>All</button>
        <button onClick={() => setFilter('Upcoming')} className={filter === 'Upcoming' ? 'active' : ''}>Upcoming</button>
        <button onClick={() => setFilter('Submitted')} className={filter === 'Submitted' ? 'active' : ''}>Submitted</button>
        <button onClick={() => setFilter('Graded')} className={filter === 'Graded' ? 'active' : ''}>Graded</button>
      </div>

      <section className="assignments-list-section">
        {filteredAssignments.length > 0 ? (
          filteredAssignments.map(assignment => (
            <div key={assignment.id} className={`assignment-item status-${assignment.status.toLowerCase()}`}>
              <div className="assignment-item-header">
                <h3>{assignment.title}</h3>
                <span className={`assignment-status-badge status-${assignment.status.toLowerCase()}`}>{assignment.status}</span>
              </div>
              <p className="assignment-due-date"><strong>Due Date:</strong> {assignment.dueDate}</p>
              {assignment.description && <p className="assignment-description"><em>{assignment.description}</em></p>}
              {assignment.status === 'Submitted' && (
                <p><strong>Submitted On:</strong> {assignment.submissionDate} | <strong>Grade:</strong> {assignment.grade}</p>
              )}
              {assignment.status === 'Graded' && (
                <p><strong>Submitted On:</strong> {assignment.submissionDate} | <strong>Grade:</strong> <span className="assignment-grade">{assignment.grade}</span></p>
              )}
              <div className="assignment-actions">
                {assignment.status === 'Upcoming' && <button className="action-button submit-button">Submit Work</button>}
                <button className="action-button view-details-button">View Details</button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-assignments-message">No assignments found for the selected filter.</p>
        )}
      </section>
    </div>
  );
};

export default Assignments;
