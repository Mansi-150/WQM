
import axios from 'axios';
import { ArcElement, Chart, Legend, Tooltip } from 'chart.js';
import React, { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';

Chart.register(ArcElement, Tooltip, Legend);

const API_URL = 'http://localhost:8081/api/complaints';

const styles = {
    mainContainer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        width: '100%',
        gap: '20px',
    },

    container: {
        flex: '1',
        minWidth: '300px',
        margin: '20px 0',
        padding: '20px',
        backgroundColor: '#f0f0f0',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    },

    chartContainer: {
        flex: '0 0 350px',
        minWidth: '280px',
        height: '350px',
        margin: '20px 0',
        backgroundColor: '#fff',
        borderRadius: '15px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '25px',
        boxSizing: 'border-box',
    },

    summaryContainer: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: '12px',
        marginBottom: '20px',
    },

    summaryCard: {
        padding: '15px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
        textAlign: 'center',
    },

    summaryNumber: {
        fontSize: '26px',
        fontWeight: 'bold',
        margin: '8px 0',
    },

    searchInput: {
        width: '100%',
        padding: '12px',
        marginBottom: '15px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        fontSize: '15px',
        boxSizing: 'border-box',
    },

    filterSelect: {
        width: '100%',
        padding: '12px',
        marginBottom: '15px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        fontSize: '15px',
        backgroundColor: '#fff',
    },

    clearButton: {
        padding: '9px 18px',
        backgroundColor: '#6c757d',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        marginBottom: '15px',
    },

    exportButton: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#198754',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
        fontSize: '15px',
        fontWeight: 'bold',
        cursor: 'pointer',
        marginBottom: '20px',
    },

    complaintItem: {
        marginBottom: '20px',
        padding: '15px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        backgroundColor: '#fff',
    },

    buttonContainer: {
        marginTop: '10px',
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
    },

    button: {
        margin: '5px 10px',
        padding: '10px 20px',
        fontSize: '16px',
        cursor: 'pointer',
        border: 'none',
        borderRadius: '4px',
        color: '#fff',
    },

    acceptButton: {
        backgroundColor: 'green',
    },

    rejectButton: {
        backgroundColor: 'red',
    },

    acknowledgement: {
        marginTop: '10px',
        textAlign: 'center',
        fontWeight: 'bold',
    },

    complaintType: {
        fontWeight: 'bold',
        marginBottom: '10px',
    },
};

function Admin() {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);
    const [error, setError] = useState('');

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    // Calculate complaint counts
    const statusCounts = {
        accepted: complaints.filter(
            c => (c.status || 'pending').toLowerCase() === 'accepted'
        ).length,

        rejected: complaints.filter(
            c => (c.status || 'pending').toLowerCase() === 'rejected'
        ).length,

        pending: complaints.filter(
            c => (c.status || 'pending').toLowerCase() === 'pending'
        ).length,
    };

    const totalComplaints = complaints.length;

    // Search and filter
    const filteredComplaints = complaints.filter(complaint => {
        const search = searchTerm.trim().toLowerCase();

        const matchesSearch =
            String(complaint.id).includes(search) ||
            (complaint.name || '').toLowerCase().includes(search);

        const currentStatus = (
            complaint.status || 'pending'
        ).toLowerCase();

        const matchesStatus =
            statusFilter === 'all' ||
            currentStatus === statusFilter;

        return matchesSearch && matchesStatus;
    });

    // Fetch complaints
    const fetchComplaints = async () => {
        try {
            setError('');

            const response = await axios.get(
                `${API_URL}/getAll`
            );

            setComplaints(response.data);
        } catch (err) {
            console.error('Error fetching complaints:', err);
            setError('Unable to load complaints. Please check the backend.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, []);

    // Update complaint status
    const updateComplaintStatus = async (id, status) => {
        try {
            setUpdatingId(id);
            setError('');

            const response = await axios.put(
                `${API_URL}/${id}/status`,
                { status }
            );

            setComplaints(prev =>
                prev.map(complaint =>
                    complaint.id === id
                        ? response.data
                        : complaint
                )
            );

        } catch (err) {
            console.error('Error updating complaint:', err);
            setError(
                `Could not update complaint ID ${id}. Please try again.`
            );
        } finally {
            setUpdatingId(null);
        }
    };

    // Export all complaints to CSV
    const exportToCSV = () => {
        if (complaints.length === 0) {
            alert('No complaints available to export.');
            return;
        }

        const headers = [
            'Complaint ID',
            'Name',
            'Address',
            'Zone',
            'Complaint Type',
            'Phone Number',
            'Email Address',
            'Status',
        ];

        const rows = complaints.map(complaint => [
            complaint.id,
            complaint.name,
            complaint.address,
            complaint.zone,
            complaint.complaintType,
            complaint.phoneNumber,
            complaint.emailAddress,
            complaint.status || 'pending',
        ]);

        // Escape CSV values safely
        const escapeCSV = (value) => {
            let text = String(value ?? '');

            // Prevent spreadsheet formula execution
            if (/^[\s]*[=+\-@]/.test(text)) {
                text = "'" + text;
            }

            return `"${text.replace(/"/g, '""')}"`;
        };

        const csvContent = [
            headers.map(escapeCSV).join(','),
            ...rows.map(row => row.map(escapeCSV).join(','))
        ].join('\r\n');

        // Add UTF-8 BOM for Excel compatibility
        const blob = new Blob(
            ['\uFEFF' + csvContent],
            { type: 'text/csv;charset=utf-8;' }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = 'Water_Quality_Complaints.csv';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    // Pie chart data
    const data = {
        labels: ['Accepted', 'Rejected', 'Pending'],

        datasets: [
            {
                data: [
                    statusCounts.accepted,
                    statusCounts.rejected,
                    statusCounts.pending,
                ],

                backgroundColor: [
                    '#28a745',
                    '#dc3545',
                    '#ffc107',
                ],
            },
        ],
    };

    const options = {
        plugins: {
            legend: {
                display: true,
                position: 'top',
            },

            tooltip: {
                callbacks: {
                    label: function (context) {
                        return `${context.label}: ${context.raw || 0}`;
                    },
                },
            },
        },

        maintainAspectRatio: false,
    };

    return (
        <div style={styles.mainContainer}>

            {/* Left Side - Dashboard */}

            <div style={styles.container}>

                <h2>Complaint Dashboard</h2>

                {error && (
                    <p style={{ color: 'red' }}>{error}</p>
                )}

                {/* Summary Cards */}

                <div style={styles.summaryContainer}>

                    <div style={styles.summaryCard}>
                        <h4>Total Complaints</h4>
                        <p style={styles.summaryNumber}>
                            {totalComplaints}
                        </p>
                    </div>

                    <div style={styles.summaryCard}>
                        <h4>Pending</h4>
                        <p style={{
                            ...styles.summaryNumber,
                            color: '#d69e00'
                        }}>
                            {statusCounts.pending}
                        </p>
                    </div>

                    <div style={styles.summaryCard}>
                        <h4>Accepted</h4>
                        <p style={{
                            ...styles.summaryNumber,
                            color: 'green'
                        }}>
                            {statusCounts.accepted}
                        </p>
                    </div>

                    <div style={styles.summaryCard}>
                        <h4>Rejected</h4>
                        <p style={{
                            ...styles.summaryNumber,
                            color: 'red'
                        }}>
                            {statusCounts.rejected}
                        </p>
                    </div>

                </div>

                {/* Export Button */}

                <button
                    style={styles.exportButton}
                    onClick={exportToCSV}
                    disabled={loading}
                >
                    📥 Export All Complaints to CSV
                </button>

                {/* Search */}

                <input
                    type="text"
                    placeholder="Search by Complaint ID or Name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={styles.searchInput}
                />

                {/* Status Filter */}

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    style={styles.filterSelect}
                >
                    <option value="all">All Complaints</option>
                    <option value="pending">Pending</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                </select>

                {/* Clear Filters */}

                <button
                    style={styles.clearButton}
                    onClick={() => {
                        setSearchTerm('');
                        setStatusFilter('all');
                    }}
                >
                    Clear Filters
                </button>

                <p>
                    Showing {filteredComplaints.length} of {totalComplaints} complaints
                </p>

                {/* Complaint List */}

                {loading ? (
                    <p>Loading complaints...</p>
                ) : filteredComplaints.length === 0 ? (
                    <p>No matching complaints found.</p>
                ) : (
                    filteredComplaints.map(complaint => (

                        <div
                            key={complaint.id}
                            style={styles.complaintItem}
                        >

                            <p>
                                <strong>Complaint ID:</strong> {complaint.id}
                            </p>

                            <p style={styles.complaintType}>
                                {complaint.complaintType}
                            </p>

                            <p>Name: {complaint.name}</p>
                            <p>Address: {complaint.address}</p>
                            <p>Zone: {complaint.zone}</p>
                            <p>Phone Number: {complaint.phoneNumber}</p>
                            <p>Email Address: {complaint.emailAddress}</p>

                            <p>
                                <strong>Status:</strong>{' '}
                                {complaint.status || 'pending'}
                            </p>

                            {/* Accept / Reject */}

                            <div style={styles.buttonContainer}>

                                <button
                                    style={{
                                        ...styles.button,
                                        ...styles.acceptButton,
                                    }}
                                    disabled={updatingId === complaint.id}
                                    onClick={() =>
                                        updateComplaintStatus(
                                            complaint.id,
                                            'accepted'
                                        )
                                    }
                                >
                                    {updatingId === complaint.id
                                        ? 'Updating...'
                                        : 'Accept'}
                                </button>

                                <button
                                    style={{
                                        ...styles.button,
                                        ...styles.rejectButton,
                                    }}
                                    disabled={updatingId === complaint.id}
                                    onClick={() =>
                                        updateComplaintStatus(
                                            complaint.id,
                                            'rejected'
                                        )
                                    }
                                >
                                    {updatingId === complaint.id
                                        ? 'Updating...'
                                        : 'Reject'}
                                </button>

                            </div>

                            {updatingId === complaint.id && (
                                <p style={styles.acknowledgement}>
                                    Updating status...
                                </p>
                            )}

                        </div>
                    ))
                )}

            </div>

            {/* Right Side - Pie Chart */}

            <div style={styles.chartContainer}>

                <h3>Complaints Status Overview</h3>

                <div style={{ width: '100%', height: '250px' }}>
                    <Pie
                        data={data}
                        options={options}
                    />
                </div>

            </div>

        </div>
    );
}

export default Admin;
