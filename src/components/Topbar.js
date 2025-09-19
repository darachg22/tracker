import React from 'react';

const Topbar = () => {
  return (
    <header className="topbar">
      <div>
        <div className="headline">Overview</div>
        <div className="muted">Welcome back — here's what's happening.</div>
      </div>
      <div>
        <input placeholder="Search..." style={{padding:'8px 10px',borderRadius:8,border:'1px solid rgba(255,255,255,0.04)',background:'transparent',color:'#fff'}} />
      </div>
    </header>
  );
};

export default Topbar;
