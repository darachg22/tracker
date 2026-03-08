import React, { useState, useEffect } from 'react';
import CheckinForm from './components/CheckinForm';
import Dashboard from './components/Dashboard';
import TeacherView from './components/TeacherView';
import OwnerDashboard from './components/OwnerDashboard';
import Login from './components/Login';
import Register from './components/Register';
import CalendarApp from './components/CalendarApp';
import Courses from './components/Courses';
import Toolkit from './components/Toolkit';
import heroArt from './assets/hero_art.png';
import homeIcon from './assets/home_icon.png';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [authView, setAuthView] = useState('login'); // 'login' or 'register'
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
    setAuthView('login');
  };

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    if (loggedInUser.role === 'owner') setActiveTab('owner');
    else if (loggedInUser.role === 'teacher') setActiveTab('teacher');
    else setActiveTab('home'); // Student default
  };

  const [streak, setStreak] = useState(0);

  useEffect(() => {
    if (user?.role === 'student' && activeTab === 'home') {
      const fetchStreak = async () => {
        try {
          const res = await fetch(`http://192.168.1.18:5000/api/checkins/${user.id}`);
          const data = await res.json();
          if (data.length === 0) {
            setStreak(0);
            return;
          }

          const dates = data.map(c => new Date(c.created_at).toDateString());
          const uniqueDates = [...new Set(dates)].map(d => new Date(d));
          uniqueDates.sort((a, b) => b - a);

          let currentStreak = 0;
          const today = new Date();
          today.setHours(0, 0, 0, 0);

          const yesterday = new Date(today);
          yesterday.setDate(yesterday.getDate() - 1);

          let expectedDate = null;

          for (let i = 0; i < uniqueDates.length; i++) {
            const d = uniqueDates[i];
            d.setHours(0, 0, 0, 0);

            if (i === 0) {
              if (d.getTime() === today.getTime() || d.getTime() === yesterday.getTime()) {
                currentStreak++;
                expectedDate = new Date(d);
                expectedDate.setDate(expectedDate.getDate() - 1);
              } else {
                break;
              }
            } else {
              if (d.getTime() === expectedDate.getTime()) {
                currentStreak++;
                expectedDate.setDate(expectedDate.getDate() - 1);
              } else {
                break;
              }
            }
          }
          setStreak(currentStreak);
        } catch (err) {
          console.error(err);
        }
      };
      fetchStreak();
    }
  }, [user, activeTab]);

  const renderStudentHome = () => (
    <div className="vertical-menu">
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <h2>Welcome, {user.first_name || user.username}</h2>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', background: 'var(--bg-card)', padding: '0.5rem 1rem', borderRadius: '2rem', border: '1px solid var(--border-color)', fontWeight: 'bold' }}>
          🔥 Active Streak: <span style={{ color: 'var(--accent-blue)', fontSize: '1.1rem' }}>{streak} Days</span>
        </div>
      </div>

      <button className="menu-button log" onClick={() => setActiveTab('log')}>
        Check In
      </button>

      <button className="menu-button dashboard" onClick={() => setActiveTab('dashboard')}>
        Weekly Wrap
      </button>

      <button className="menu-button calendar" onClick={() => setActiveTab('calendar')}>
        Calendar View
      </button>

      <button className="menu-button courses" onClick={() => setActiveTab('courses')}>
        Learning Center
      </button>

      <button className="menu-button toolkit" onClick={() => setActiveTab('toolkit')}>
        Wellness Toolkit
      </button>

      <button className="menu-button logout" onClick={handleLogout} style={{ background: '#ef4444', color: 'white' }}>
        Logout
      </button>
    </div>
  );

  return (
    <div className="App">
      <header className="app-header">
        <img src={heroArt} alt="Bloom Logo" className="hero-art" style={{ maxWidth: '350px', marginBottom: '2rem' }} />

        {user && user.role !== 'student' && (
          <nav className="pill-nav">
            {user.role === 'owner' && (
              <button className={activeTab === 'owner' ? 'active' : ''} onClick={() => setActiveTab('owner')}>
                Owner Dashboard
              </button>
            )}

            {user.role === 'teacher' && (
              <button className={activeTab === 'teacher' ? 'active' : ''} onClick={() => setActiveTab('teacher')}>
                Teacher View
              </button>
            )}
            <button onClick={handleLogout} className="logout-button">Logout</button>
          </nav>
        )}
      </header>

      <main className="app-content">
        {!user ? (
          authView === 'login' ? (
            <Login onLogin={handleLogin} onNavigateRegister={() => setAuthView('register')} />
          ) : (
            <Register onNavigateLogin={() => setAuthView('login')} />
          )
        ) : activeTab === 'owner' && user.role === 'owner' ? (
          <OwnerDashboard />
        ) : activeTab === 'teacher' && user.role === 'teacher' ? (
          <TeacherView />
        ) : activeTab === 'home' && user.role === 'student' ? (
          renderStudentHome()
        ) : activeTab === 'dashboard' && user.role === 'student' ? (
          <Dashboard userId={user.id} />
        ) : activeTab === 'calendar' && user.role === 'student' ? (
          <CalendarApp userId={user.id} />
        ) : activeTab === 'log' && user.role === 'student' ? (
          <CheckinForm userId={user.id} sex={user.sex} onComplete={() => setActiveTab('home')} />
        ) : activeTab === 'courses' && user.role === 'student' ? (
          <Courses sex={user.sex} />
        ) : activeTab === 'toolkit' && user.role === 'student' ? (
          <Toolkit />
        ) : (
          <div className="empty-state">Invalid view for your role.</div>
        )}
      </main>

      {user?.role === 'student' && (
        <nav className="bottom-nav">
          <button
            className={`bottom-nav-item ${activeTab === 'home' || activeTab === 'dashboard' || activeTab === 'log' || activeTab === 'toolkit' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
            style={{ padding: 0 }}
          >
            <img src={homeIcon} alt="Home" className="icon-image" />
          </button>
        </nav>
      )}
    </div>
  );
}

export default App;
