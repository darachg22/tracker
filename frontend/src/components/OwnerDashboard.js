import React, { useState, useEffect } from 'react';

export default function OwnerDashboard() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch('http://192.168.1.18:5000/api/users');
                if (!response.ok) {
                    throw new Error('Failed to fetch registered users.');
                }
                const data = await response.json();
                setUsers(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (loading) return <div className="loading">Loading user registry...</div>;
    if (error) return <div className="loading text-red">Error: {error}</div>;

    return (
        <div className="teacher-container">
            <div className="dashboard-container">
                <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Registered Users Directory</h2>

                <div className="stats-grid">
                    <div className="stat-card blue">
                        <h3>Total Users</h3>
                        <div className="stat-number">{users.length}</div>
                        <div className="unit">Registered Accounts</div>
                    </div>
                    <div className="stat-card purple">
                        <h3>Students</h3>
                        <div className="stat-number">{users.filter(u => u.role === 'student').length}</div>
                        <div className="unit">Active</div>
                    </div>
                    <div className="stat-card yellow">
                        <h3>Teachers</h3>
                        <div className="stat-number">{users.filter(u => u.role === 'teacher').length}</div>
                        <div className="unit">Active</div>
                    </div>
                </div>

                <div className="teacher-panel">
                    <div className="panel-header">
                        <h2>User Directory</h2>
                    </div>
                    <div className="table-responsive">
                        <table className="class-table">
                            <thead>
                                <tr>
                                    <th>Account ID</th>
                                    <th>Username</th>
                                    <th>Email Address</th>
                                    <th>Assigned Role</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.idUsers} className={user.role === 'owner' ? 'row-urgent' : ''}>
                                        <td className="center-cell">#{user.idUsers}</td>
                                        <td>
                                            <div className="student-name">
                                                <div className="avatar" style={{ background: user.role === 'teacher' ? 'linear-gradient(135deg, #a855f7, #7e22ce)' : user.role === 'owner' ? 'linear-gradient(135deg, #ef4444, #dc2626)' : 'var(--accent-gradient)' }}>
                                                    {user.username.charAt(0).toUpperCase()}
                                                </div>
                                                {user.username}
                                                {user.role === 'owner' && <span style={{ fontSize: '0.75rem', background: '#fee2e2', color: '#b91c1c', padding: '0.1rem 0.4rem', borderRadius: '1rem', marginLeft: '0.5rem' }}>Admin</span>}
                                            </div>
                                        </td>
                                        <td>{user.email}</td>
                                        <td><span className={`mood-badge ${user.role === 'student' ? 'happy' : user.role === 'teacher' ? 'sad' : 'stressed'}`}>{user.role}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
