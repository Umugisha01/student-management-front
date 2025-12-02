import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="fade-in">
      <section className="hero">
        <div className="container">
          <h1>Welcome to Student Portal</h1>
          <p>Your gateway to academic excellence and seamless learning management</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/login" className="btn btn-primary">Get Started</Link>
            <Link to="/courses" className="btn btn-secondary">Browse Courses</Link>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="dashboard-icon">📚</div>
            <h3>Course Management</h3>
            <p>Access your courses, assignments, and academic materials in one place</p>
            <Link to="/courses" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              View Courses
            </Link>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon">📊</div>
            <h3>Academic Progress</h3>
            <p>Track your grades, attendance, and overall academic performance</p>
            <Link to="/dashboard" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              View Dashboard
            </Link>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon">🏛️</div>
            <h3>Academic Units</h3>
            <p>Manage and view information about different academic departments</p>
            <Link to="/academic-unit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              Explore Units
            </Link>
          </div>
        </div>

        <div className="card" style={{ marginTop: '3rem', textAlign: 'center' }}>
          <h2>Why Choose Our Student Portal?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
            <div>
              <h4>🚀 Modern Interface</h4>
              <p>Clean, intuitive design that makes navigation effortless</p>
            </div>
            <div>
              <h4>📱 Mobile Friendly</h4>
              <p>Access your portal from any device, anywhere, anytime</p>
            </div>
            <div>
              <h4>🔒 Secure & Reliable</h4>
              <p>Your data is protected with enterprise-grade security</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;