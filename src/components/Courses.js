import React, { useState } from 'react';

function Courses() {
  const [selectedSemester, setSelectedSemester] = useState('current');
  
  const courses = {
    current: [
      {
        id: 1,
        code: 'CS301',
        title: 'Web Technology and Internet',
        instructor: 'Dr. Smith Johnson',
        credits: 3,
        schedule: 'Mon, Wed, Fri 10:00-11:00 AM',
        grade: 'A-',
        progress: 85,
        description: 'Advanced web development concepts including React, Node.js, and modern web frameworks.'
      },
      {
        id: 2,
        code: 'CS302',
        title: 'Database Systems',
        instructor: 'Prof. Sarah Wilson',
        credits: 4,
        schedule: 'Tue, Thu 2:00-4:00 PM',
        grade: 'B+',
        progress: 78,
        description: 'Comprehensive study of database design, SQL, and database management systems.'
      },
      {
        id: 3,
        code: 'CS303',
        title: 'Software Engineering',
        instructor: 'Dr. Michael Brown',
        credits: 3,
        schedule: 'Mon, Wed 1:00-2:30 PM',
        grade: 'A',
        progress: 92,
        description: 'Software development lifecycle, project management, and engineering best practices.'
      },
      {
        id: 4,
        code: 'CS304',
        title: 'Computer Networks',
        instructor: 'Prof. Lisa Davis',
        credits: 3,
        schedule: 'Tue, Thu 10:00-11:30 AM',
        grade: 'B',
        progress: 70,
        description: 'Network protocols, architecture, and security in computer communications.'
      },
      {
        id: 5,
        code: 'MATH201',
        title: 'Discrete Mathematics',
        instructor: 'Dr. Robert Taylor',
        credits: 3,
        schedule: 'Mon, Wed, Fri 9:00-10:00 AM',
        grade: 'A-',
        progress: 88,
        description: 'Mathematical foundations for computer science including logic, sets, and graph theory.'
      }
    ],
    available: [
      {
        id: 6,
        code: 'CS401',
        title: 'Machine Learning',
        instructor: 'Dr. Emily Chen',
        credits: 4,
        schedule: 'Tue, Thu 3:00-5:00 PM',
        description: 'Introduction to machine learning algorithms, neural networks, and AI applications.'
      },
      {
        id: 7,
        code: 'CS402',
        title: 'Mobile App Development',
        instructor: 'Prof. James Lee',
        credits: 3,
        schedule: 'Mon, Wed 2:00-3:30 PM',
        description: 'Cross-platform mobile development using React Native and Flutter.'
      },
      {
        id: 8,
        code: 'CS403',
        title: 'Cybersecurity',
        instructor: 'Dr. Amanda White',
        credits: 3,
        schedule: 'Fri 1:00-4:00 PM',
        description: 'Network security, cryptography, and ethical hacking fundamentals.'
      }
    ]
  };

  const getGradeColor = (grade) => {
    if (grade?.startsWith('A')) return '#28a745';
    if (grade?.startsWith('B')) return '#17a2b8';
    if (grade?.startsWith('C')) return '#ffc107';
    return '#dc3545';
  };

  return (
    <div className="container fade-in">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ color: '#667eea', marginBottom: '0.5rem' }}>My Courses</h1>
            <p style={{ color: '#666' }}>Manage your enrolled courses and explore new ones</p>
          </div>
          <select 
            className="form-select" 
            style={{ width: 'auto' }}
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
          >
            <option value="current">Current Courses</option>
            <option value="available">Available Courses</option>
          </select>
        </div>

        {selectedSemester === 'current' && (
          <div style={{ marginBottom: '2rem', padding: '1rem', backgroundColor: '#e8f4fd', borderRadius: '10px' }}>
            <h3 style={{ color: '#0c5460', marginBottom: '1rem' }}>📊 Semester Overview</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea', margin: 0 }}>5</p>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>Enrolled Courses</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#28a745', margin: 0 }}>16</p>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>Total Credits</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ffc107', margin: 0 }}>82.6%</p>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>Avg Progress</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#dc3545', margin: 0 }}>3.7</p>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>Current GPA</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="courses-grid">
        {courses[selectedSemester].map(course => (
          <div key={course.id} className="course-card">
            <div className="course-header">
              <div className="course-title">{course.title}</div>
              <div className="course-code">{course.code}</div>
            </div>
            <div className="course-body">
              <p className="course-description">{course.description}</p>
              
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ margin: '0.5rem 0', color: '#666' }}>
                  👨‍🏫 <strong>Instructor:</strong> {course.instructor}
                </p>
                <p style={{ margin: '0.5rem 0', color: '#666' }}>
                  📅 <strong>Schedule:</strong> {course.schedule}
                </p>
                <p style={{ margin: '0.5rem 0', color: '#666' }}>
                  🎓 <strong>Credits:</strong> {course.credits}
                </p>
              </div>

              {selectedSemester === 'current' ? (
                <div>
                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontSize: '0.9rem', color: '#666' }}>Progress</span>
                      <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{course.progress}%</span>
                    </div>
                    <div style={{ 
                      width: '100%', 
                      height: '8px', 
                      backgroundColor: '#e9ecef', 
                      borderRadius: '4px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        width: `${course.progress}%`,
                        height: '100%',
                        backgroundColor: '#667eea',
                        transition: 'width 0.3s ease'
                      }}></div>
                    </div>
                  </div>

                  <div className="course-meta">
                    <span style={{ 
                      color: getGradeColor(course.grade), 
                      fontWeight: 'bold',
                      fontSize: '1.1rem'
                    }}>
                      Grade: {course.grade}
                    </span>
                    <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                      View Details
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#666', fontSize: '0.9rem' }}>
                    Available for enrollment
                  </span>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                    Enroll Now
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedSemester === 'current' && (
        <div className="card" style={{ marginTop: '2rem', textAlign: 'center' }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>Need Help with Your Courses?</h3>
          <p style={{ color: '#666', marginBottom: '1.5rem' }}>
            Access additional resources and support for your academic journey
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-secondary">Academic Advisor</button>
            <button className="btn btn-secondary">Tutoring Center</button>
            <button className="btn btn-secondary">Study Groups</button>
            <button className="btn btn-secondary">Course Materials</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Courses;