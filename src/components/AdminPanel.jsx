import React, { useState, useEffect } from 'react';
import { updateUserRole } from '../services/firebaseService';
import './AdminPanel.css';

const AdminPanel = ({ userProfile }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // This is a simplified version - in a real app, you'd fetch users from Firestore
  // For now, this shows how to update a user's role
  const handleUpdateRole = async (userId, newRole) => {
    if (!userProfile || userProfile.role !== 'admin') {
      setMessage('Only administrators can update user roles.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      await updateUserRole(userId, newRole);
      setMessage(`Successfully updated user role to ${newRole}`);
      
      // Refresh the page to reflect changes
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (error) {
      console.error('Error updating user role:', error);
      setMessage('Failed to update user role. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!userProfile || userProfile.role !== 'admin') {
    return (
      <div className="admin-panel">
        <div className="admin-access-denied">
          <h2>Access Denied</h2>
          <p>You need administrator privileges to access this panel.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <p>Manage user roles and system settings</p>
      </div>

      {message && (
        <div className={`admin-message ${message.includes('Successfully') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}

      <div className="admin-section">
        <h2>User Role Management</h2>
        <p>To manually update a user's role in the database:</p>
        
        <div className="role-instructions">
          <h3>Firebase Console Method:</h3>
          <ol>
            <li>Go to your Firebase Console</li>
            <li>Navigate to Firestore Database</li>
            <li>Find the "users" collection</li>
            <li>Locate the user document by their UID</li>
            <li>Update the "role" field to either "user" or "admin"</li>
            <li>Save the changes</li>
          </ol>
        </div>

        <div className="role-instructions">
          <h3>Programmatic Method:</h3>
          <p>You can also update roles programmatically using the Firebase Admin SDK or by calling the updateUserRole function directly.</p>
          <div className="code-example">
            <code>
              {`// Example: Update user role
await updateUserRole(userId, 'admin');`}
            </code>
          </div>
        </div>

        <div className="current-user-info">
          <h3>Current User Information:</h3>
          <p><strong>User ID:</strong> {userProfile.id}</p>
          <p><strong>Email:</strong> {userProfile.email}</p>
          <p><strong>Current Role:</strong> <span className={`role-badge ${userProfile.role}`}>{userProfile.role}</span></p>
        </div>
      </div>

      <div className="admin-section">
        <h2>System Information</h2>
        <p><strong>Admin Panel Version:</strong> 1.0.0</p>
        <p><strong>Last Updated:</strong> {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
};

export default AdminPanel;
