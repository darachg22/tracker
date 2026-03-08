import React, { useState, useEffect } from 'react';

export default function TeacherView() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllCheckins = async () => {
            try {
                const res = await fetch(`http://192.168.1.18:5000/api/all-checkins`);
                const data = await res.json();
                setStudents(data);
            } catch (err) {
                console.error('Failed to fetch class checkins', err);
            } finally {
                setLoading(false);
            }
        };
        fetchAllCheckins();
    }, []);

    if (loading) return <div className="loading">Loading class wellbeing data...</div>;

    // Compute Statistics
    const totalSubmissions = students.length;
    const avgSleep = totalSubmissions > 0
        ? (students.reduce((acc, curr) => acc + curr.sleep, 0) / totalSubmissions).toFixed(1)
        : 0;

    const avgStress = totalSubmissions > 0
        ? (students.reduce((acc, curr) => acc + curr.stress, 0) / totalSubmissions).toFixed(1)
        : 0;

    const urgentCases = students.filter(s => s.stress >= 8 || s.excluded === 1 || s.talk === 1).length;

    return (
        <div className="teacher-container">
            <div className="stats-grid">
                <div className="stat-card blue">
                    <h3>Total Logs</h3>
                    <div className="stat-number">{totalSubmissions}</div>
                </div>
                <div className="stat-card purple">
                    <h3>Average Sleep</h3>
                    <div className="stat-number">{avgSleep} <span className="unit">hrs</span></div>
                </div>
                <div className="stat-card yellow">
                    <h3>Average Stress</h3>
                    <div className="stat-number">{avgStress} <span className="unit">/10</span></div>
                </div>
                <div className="stat-card red">
                    <h3>Need Attention</h3>
                    <div className="stat-number">{urgentCases} <span className="unit">students</span></div>
                </div>
            </div>

            <div className="teacher-panel">
                <div className="panel-header">
                    <h2>Class Recent Wellbeing Submissions</h2>
                </div>
                {students.length === 0 ? (
                    <p className="empty-state">No student check-ins found yet.</p>
                ) : (
                    <div className="table-responsive">
                        <table className="class-table">
                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>Date</th>
                                    <th>Mood</th>
                                    <th>Sleep (hrs)</th>
                                    <th>Stress (/10)</th>
                                    <th>Exercise</th>
                                    <th>Excluded</th>
                                    <th>Needs to Talk</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((log) => (
                                    <tr key={log.idCheckins} className={log.stress >= 8 || log.talk === 1 ? 'row-urgent' : ''}>
                                        <td className="student-name">
                                            <div className="avatar">{log.username.charAt(0).toUpperCase()}</div>
                                            {log.username}
                                        </td>
                                        <td className="date-cell">
                                            {new Date(log.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
                                        </td>
                                        <td><span className={`mood-badge ${log.mood}`}>{log.mood}</span></td>
                                        <td className="center-cell">{log.sleep}</td>
                                        <td className="center-cell">
                                            <span className={log.stress >= 8 ? 'text-red' : ''}><b>{log.stress}</b></span>
                                        </td>
                                        <td className="center-cell">{log.exercise === 1 ? '✅' : '❌'}</td>
                                        <td className="center-cell">{log.excluded === 1 ? 'Yes' : 'No'}</td>
                                        <td className="center-cell">{log.talk === 1 ? '🚩 Yes' : 'No'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
