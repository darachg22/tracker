import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

export default function CalendarApp({ userId }) {
    const [checkins, setCheckins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDate, setSelectedDate] = useState(new Date());

    useEffect(() => {
        const fetchCheckins = async () => {
            try {
                const res = await fetch(`http://192.168.1.18:5000/api/checkins/${userId}`);
                const data = await res.json();
                setCheckins(data);
            } catch (err) {
                console.error('Failed to fetch checkins', err);
            } finally {
                setLoading(false);
            }
        };
        fetchCheckins();
    }, [userId]);

    if (loading) return <div className="loading">Loading calendar...</div>;

    const getTileContent = ({ date, view }) => {
        if (view === 'month') {
            const dayCheckins = checkins.filter(
                c => new Date(c.created_at).toDateString() === date.toDateString()
            );

            if (dayCheckins.length > 0) {
                const hasPeriod = dayCheckins.some(c => c.period === 1);

                return (
                    <div style={{ display: 'flex', gap: '4px', justifyContent: 'center', marginTop: '4px' }}>
                        <div className="calendar-indicator" />
                        {hasPeriod && <div className="calendar-indicator" style={{ background: '#F28C8C' }} />}
                    </div>
                );
            }
        }
        return null;
    };

    const filteredCheckins = checkins.filter(
        c => new Date(c.created_at).toDateString() === selectedDate.toDateString()
    );

    return (
        <div className="dashboard-container">
            <h2>Your Calendar</h2>

            <div className="calendar-wrapper">
                <Calendar
                    onChange={setSelectedDate}
                    value={selectedDate}
                    tileContent={getTileContent}
                    className="bloom-calendar"
                />
            </div>

            <div className="selected-date-header">
                <h3>Entries for {selectedDate.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</h3>
            </div>

            {filteredCheckins.length === 0 ? (
                <p className="empty-state">No checkins found for this day.</p>
            ) : (
                <div className="checkin-grid">
                    {filteredCheckins.map((entry) => (
                        <div key={entry.idCheckins} className="checkin-card">
                            <div className="card-header">
                                <span className={`mood-badge ${entry.mood}`}>{entry.mood}</span>
                                <span className="date">
                                    {new Date(entry.created_at).toLocaleTimeString(undefined, {
                                        hour: '2-digit', minute: '2-digit'
                                    })}
                                </span>
                            </div>
                            <div className="card-body">
                                <div className="metric">
                                    <span className="label">Sleep:</span>
                                    <span className="value">{entry.sleep} hrs</span>
                                </div>
                                <div className="metric">
                                    <span className="label">Stress Level:</span>
                                    <span className="value">
                                        <div className="progress-bar">
                                            <div className="progress" style={{ width: `${(entry.stress / 10) * 100}%` }}></div>
                                        </div>
                                        {entry.stress}/10
                                    </span>
                                </div>
                                <div className="metric row">
                                    <span className="tag">💧 {entry.water}ml Water</span>
                                    {entry.period === 1 && <span className="tag" style={{ background: '#F28C8C20', color: '#F28C8C', borderColor: '#F28C8C' }}>🩸 Period</span>}
                                    <span className="tag">{entry.exercise === 1 ? '🏃 Exercised' : 'No Exercise'}</span>
                                    <span className="tag">{entry.excluded === 1 ? '🧍 Felt Excluded' : 'Included'}</span>
                                    <span className="tag">{entry.talk === 1 ? '🗣️ Talked to someone' : 'Kept to self'}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
