import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard({ userId }) {
  const [checkins, setCheckins] = useState([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) return <div className="loading">Loading your wrap...</div>;

  // Prepare data for the last 7 checkins
  const chartData = [...checkins].reverse().slice(0, 7).map(c => ({
    name: new Date(c.created_at).toLocaleDateString(undefined, { weekday: 'short' }),
    sleep: c.sleep,
    stress: c.stress,
    water: c.water,
    steps: c.steps || 0
  }));

  return (
    <div className="dashboard-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Weekly Wrap</h2>
      </div>

      {checkins.length > 0 && (
        <div className="dashboard-charts-grid">

          <div style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)', fontSize: '1.1rem' }}>Sleep (Goal: 8hr)</h3>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} fontSize={12} />
                  <YAxis stroke="var(--border-color)" tick={{ fill: 'var(--text-secondary)' }} fontSize={12} />
                  <Tooltip contentStyle={{ borderRadius: '0.5rem' }} />
                  <Bar dataKey="sleep" fill="var(--accent-blue)" name="Sleep (hrs)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)', fontSize: '1.1rem' }}>Stress Level</h3>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} fontSize={12} />
                  <YAxis stroke="var(--border-color)" tick={{ fill: 'var(--text-secondary)' }} fontSize={12} domain={[0, 10]} />
                  <Tooltip contentStyle={{ borderRadius: '0.5rem' }} />
                  <Line type="monotone" dataKey="stress" stroke="#F28C8C" strokeWidth={3} name="Stress (1-10)" dot={{ fill: '#F28C8C', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)', fontSize: '1.1rem' }}>Water (Goal: 2000ml)</h3>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} fontSize={12} />
                  <YAxis stroke="var(--border-color)" tick={{ fill: 'var(--text-secondary)' }} fontSize={12} />
                  <Tooltip contentStyle={{ borderRadius: '0.5rem' }} />
                  <Area type="monotone" dataKey="water" fill="#6BA4E9" stroke="#6BA4E9" fillOpacity={0.3} name="Water (ml)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)', fontSize: '1.1rem' }}>Steps (Goal: 8k)</h3>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} fontSize={12} />
                  <YAxis stroke="var(--border-color)" tick={{ fill: 'var(--text-secondary)' }} fontSize={12} />
                  <Tooltip contentStyle={{ borderRadius: '0.5rem' }} />
                  <Bar dataKey="steps" fill="var(--accent-teal)" name="Steps" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      )}

      {checkins.length === 0 ? (
        <p className="empty-state">No checkins found. Start logging your vibe!</p>
      ) : (
        <div className="checkin-grid">
          {checkins.map((entry) => (
            <div key={entry.idCheckins} className="checkin-card">
              <div className="card-header">
                <span className={`mood-badge ${entry.mood}`}>{entry.mood}</span>
                <span className="date">
                  {new Date(entry.created_at).toLocaleDateString(undefined, {
                    month: 'short', day: 'numeric', year: 'numeric'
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
                  <span className="tag">👟 {entry.steps} Steps</span>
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
