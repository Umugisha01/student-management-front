import React from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
  const studentData = {
    name: 'John Doe',
    studentId: 'STU2024001',
    semester: 'Spring 2024',
    gpa: '3.85',
    totalCredits: 45,
    enrolledCourses: 5
  };

  const recentActivities = [
    { id: 1, activity: 'Assignment submitted for Web Development', time: '2 hours ago', type: 'success' },
    { id: 2, activity: 'New grade posted for Database Systems', time: '1 day ago', type: 'info' },
    { id: 3, activity: 'Upcoming exam: Software Engineering', time: '3 days', type: 'warning' },
    { id: 4, activity: 'Course registration opens', time: '1 week', type: 'info' }
  ];

  const upcomingEvents = [
    { id: 1, event: 'Midterm Exam - Web Technology', date: '2024-03-15', time: '09:00 AM' },
    { id: 2, event: 'Project Presentation - Software Engineering', date: '2024-03-18', time: '02:00 PM' },
    { id: 3, event: 'Assignment Due - Database Systems', date: '2024-03-20', time: '11:59 PM' }
  ];

  return (
    <div className="container fade-in">
      <div className="card">
        <h1 style={{ color: '#667eea', marginBottom: '0.5rem' }}>
          Welcome back, {studentData.name}! 👋
        </h1>
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          Here's what's happening with your studies today.
        </p>

        {/* Quick Stats */}
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="dashboard-icon" style={{ color: '#667eea' }}>📊</div>
            <h3>Current GPA</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea', margin: '0.5rem 0' }}>
              {studentData.gpa}
            </p>
            <p style={{ color: '#666' }}>Out of 4.0</p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon" style={{ color: '#28a745' }}>📚</div>
            <h3>Enrolled Courses</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#28a745', margin: '0.5rem 0' }}>
              {studentData.enrolledCourses}
            </p>
            <Link to="/courses" style={{ color: '#667eea', textDecoration: 'none' }}>
              View All Courses
            </Link>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon" style={{ color: '#ffc107' }}>🎓</div>
            <h3>Total Credits</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ffc107', margin: '0.5rem 0' }}>
              {studentData.totalCredits}
            </p>
            <p style={{ color: '#666' }}>Credits Earned</p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon" style={{ color: '#dc3545' }}>📅</div>
            <h3>Current Semester</h3>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#dc3545', margin: '0.5rem 0' }}>
              {studentData.semester}
            </p>
            <p style={{ color: '#666' }}>ID: {studentData.studentId}</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        {/* Recent Activities */}
        <div className="card">
          <h2 style={{ color: '#333', marginBottom: '1.5rem' }}>Recent Activities</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {recentActivities.map(activity => (
              <div key={activity.id} style={{
                padding: '1rem',
                borderRadius: '10px',
                backgroundColor: activity.type === 'success' ? '#d4edda' :
                                activity.type === 'warning' ? '#fff3cd' : '#d1ecf1',
                borderLeft: `4px solid ${activity.type === 'success' ? '#28a745' :
                                        activity.type === 'warning' ? '#ffc107' : '#17a2b8'}`
              }}>
                <p style={{ margin: 0, fontWeight: '500' }}>{activity.activity}</p>
                <small style={{ color: '#666' }}>{activity.time}</small>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="card">
          <h2 style={{ color: '#333', marginBottom: '1.5rem' }}>Upcoming Events</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {upcomingEvents.map(event => (
              <div key={event.id} style={{
                padding: '1rem',
                borderRadius: '10px',
                backgroundColor: '#f8f9fa',
                border: '1px solid #e9ecef'
              }}>
                <h4 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>{event.event}</h4>
                <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>
                  📅 {event.date} at {event.time}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card" style={{ marginTop: '2rem' }}>
        <h2 style={{ color: '#333', marginBottom: '1.5rem' }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/courses" className="btn btn-primary">View Courses</Link>
          <Link to="/profile" className="btn btn-secondary">Edit Profile</Link>
          <Link to="/academic-unit" className="btn btn-secondary">Academic Units</Link>
          <button className="btn btn-secondary">Download Transcript</button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;