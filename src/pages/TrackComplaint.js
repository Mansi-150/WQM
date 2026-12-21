
import React, { useState } from 'react';
import axios from 'axios';

const styles = {
  container: {
    maxWidth: '500px',
    margin: '50px auto',
    padding: '25px',
    backgroundColor: '#f0f0f0',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  input: {
    width: '100%',
    padding: '12px',
    fontSize: '16px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    boxSizing: 'border-box',
    marginBottom: '15px',
  },
  button: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
  },
  result: {
    marginTop: '25px',
    padding: '20px',
    backgroundColor: 'white',
    borderRadius: '8px',
  },
};

function TrackComplaint() {
  const [complaintId, setComplaintId] = useState('');
  const [complaint, setComplaint] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e) => {
    e.preventDefault();

    setComplaint(null);
    setError('');

    if (!complaintId.trim() || !/^\d+$/.test(complaintId.trim())) {
      setError('Please enter a valid Complaint ID.');
      return;
    }

    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:8081/api/complaints/${complaintId.trim()}`
      );

      setComplaint(response.data);

    } catch (err) {
      console.error('Tracking error:', err);
      setError('Complaint not found. Please check your Complaint ID.');

    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch ((status || 'pending').toLowerCase()) {
      case 'accepted':
        return 'green';
      case 'rejected':
        return 'red';
      default:
        return '#d69e00';
    }
  };

  return (
    <div style={styles.container}>
      <h1>Track Your Complaint</h1>

      <p>Enter your Complaint ID to check the current status.</p>

      <form onSubmit={handleTrack}>
        <input
          type="number"
          placeholder="Enter Complaint ID"
          value={complaintId}
          onChange={(e) => setComplaintId(e.target.value)}
          style={styles.input}
          min="1"
        />

        <button
          type="submit"
          style={styles.button}
          disabled={loading}
        >
          {loading ? 'Checking...' : 'Track Complaint'}
        </button>
      </form>

      {error && (
        <p style={{ color: 'red', marginTop: '15px' }}>
          {error}
        </p>
      )}

      {complaint && (
        <div style={styles.result}>
          <h2>Complaint Details</h2>

          <p><strong>Complaint ID:</strong> {complaint.id}</p>
          <p><strong>Name:</strong> {complaint.name}</p>
          <p><strong>Complaint Type:</strong> {complaint.complaintType}</p>
          <p><strong>Zone:</strong> {complaint.zone}</p>

          <h3>
            Status:
            {' '}
            <span style={{
              color: getStatusColor(complaint.status),
              textTransform: 'capitalize',
            }}>
              {complaint.status || 'Pending'}
            </span>
          </h3>
        </div>
      )}
    </div>
  );
}

export default TrackComplaint;
