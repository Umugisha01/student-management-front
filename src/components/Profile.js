import React, { useState } from 'react';

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    studentId: 'STU2024001',
    email: 'john.doe@university.edu',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1999-05-15',
    gender: 'male',
    address: '123 University Ave, College Town, ST 12345',
    major: 'Computer Science',
    year: 'Junior',
    gpa: '3.85',
    expectedGraduation: '2025-05-15',
    emergencyContact: 'Jane Doe - +1 (555) 987-6543'
  });

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset to original data if needed
  };

  return (
    <div className="container fade-in">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ color: '#667eea', marginBottom: '0.5rem' }}>Student Profile</h1>
            <p style={{ color: '#666' }}>Manage your personal information and academic details</p>
          </div>
          {!isEditing ? (
            <button 
              className="btn btn-primary"
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="btn btn-primary" onClick={handleSave}>
                Save Changes
              </button>
              <button className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Profile Picture Section */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '2rem', 
          marginBottom: '3rem',
          padding: '2rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '15px'
        }}>
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            backgroundColor: '#667eea',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '3rem',
            fontWeight: 'bold'
          }}>
            {profileData.firstName[0]}{profileData.lastName[0]}
          </div>
          <div>
            <h2 style={{ color: '#333', marginBottom: '0.5rem' }}>
              {profileData.firstName} {profileData.lastName}
            </h2>
            <p style={{ color: '#667eea', fontWeight: '600', marginBottom: '0.5rem' }}>
              {profileData.major} • {profileData.year}
            </p>
            <p style={{ color: '#666', marginBottom: '1rem' }}>
              Student ID: {profileData.studentId}
            </p>
            {isEditing && (
              <button className="btn btn-secondary" style={{ fontSize: '0.9rem' }}>
                Change Photo
              </button>
            )}
          </div>
        </div>

        {/* Personal Information */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div>
            <h3 style={{ color: '#333', marginBottom: '1.5rem', borderBottom: '2px solid #667eea', paddingBottom: '0.5rem' }}>
              Personal Information
            </h3>
            
            <div className="form-group">
              <label className="form-label">First Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="firstName"
                  className="form-input"
                  value={profileData.firstName}
                  onChange={handleChange}
                />
              ) : (
                <p style={{ padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: 0 }}>
                  {profileData.firstName}
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Last Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="lastName"
                  className="form-input"
                  value={profileData.lastName}
                  onChange={handleChange}
                />
              ) : (
                <p style={{ padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: 0 }}>
                  {profileData.lastName}
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Date of Birth</label>
              {isEditing ? (
                <input
                  type="date"
                  name="dateOfBirth"
                  className="form-input"
                  value={profileData.dateOfBirth}
                  onChange={handleChange}
                />
              ) : (
                <p style={{ padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: 0 }}>
                  {new Date(profileData.dateOfBirth).toLocaleDateString()}
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Gender</label>
              {isEditing ? (
                <select
                  name="gender"
                  className="form-select"
                  value={profileData.gender}
                  onChange={handleChange}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              ) : (
                <p style={{ padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: 0 }}>
                  {profileData.gender.charAt(0).toUpperCase() + profileData.gender.slice(1)}
                </p>
              )}
            </div>
          </div>

          <div>
            <h3 style={{ color: '#333', marginBottom: '1.5rem', borderBottom: '2px solid #667eea', paddingBottom: '0.5rem' }}>
              Contact Information
            </h3>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  value={profileData.email}
                  onChange={handleChange}
                />
              ) : (
                <p style={{ padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: 0 }}>
                  {profileData.email}
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              {isEditing ? (
                <input
                  type="tel"
                  name="phone"
                  className="form-input"
                  value={profileData.phone}
                  onChange={handleChange}
                />
              ) : (
                <p style={{ padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: 0 }}>
                  {profileData.phone}
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Address</label>
              {isEditing ? (
                <textarea
                  name="address"
                  className="form-input"
                  rows="3"
                  value={profileData.address}
                  onChange={handleChange}
                />
              ) : (
                <p style={{ padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: 0 }}>
                  {profileData.address}
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Emergency Contact</label>
              {isEditing ? (
                <input
                  type="text"
                  name="emergencyContact"
                  className="form-input"
                  value={profileData.emergencyContact}
                  onChange={handleChange}
                />
              ) : (
                <p style={{ padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: 0 }}>
                  {profileData.emergencyContact}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Academic Information */}
        <div style={{ marginTop: '3rem' }}>
          <h3 style={{ color: '#333', marginBottom: '1.5rem', borderBottom: '2px solid #667eea', paddingBottom: '0.5rem' }}>
            Academic Information
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div className="form-group">
              <label className="form-label">Major</label>
              <p style={{ padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: 0 }}>
                {profileData.major}
              </p>
            </div>

            <div className="form-group">
              <label className="form-label">Academic Year</label>
              <p style={{ padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: 0 }}>
                {profileData.year}
              </p>
            </div>

            <div className="form-group">
              <label className="form-label">Current GPA</label>
              <p style={{ padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: 0, color: '#28a745', fontWeight: 'bold' }}>
                {profileData.gpa} / 4.0
              </p>
            </div>

            <div className="form-group">
              <label className="form-label">Expected Graduation</label>
              <p style={{ padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: 0 }}>
                {new Date(profileData.expectedGraduation).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ marginTop: '3rem', padding: '2rem', backgroundColor: '#f8f9fa', borderRadius: '15px' }}>
          <h3 style={{ color: '#333', marginBottom: '1.5rem' }}>Quick Actions</h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-secondary">Download Transcript</button>
            <button className="btn btn-secondary">Change Password</button>
            <button className="btn btn-secondary">Privacy Settings</button>
            <button className="btn btn-secondary">Academic Records</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;