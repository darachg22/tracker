import React from 'react';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="brand">MyApp Dashboard</div>
      <div className="muted">A deployable React app for GitHub Pages</div>
      <nav className="nav" aria-label="Main navigation">
        <a href="#" className="active">Dashboard</a>
        <a href="#">Analytics</a>
        <a href="#">Projects</a>
        <a href="#">Settings</a>
      </nav>
    </aside>
  );
};

export default Sidebar;
