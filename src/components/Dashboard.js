import React from 'react';

const StatCard = ({title, value, sub}) => (
  <div className="card">
    <div className="muted" style={{fontSize:12}}>{title}</div>
    <div style={{fontSize:20,fontWeight:700,marginTop:8}}>{value}</div>
    <div className="muted" style={{marginTop:6,fontSize:13}}>{sub}</div>
  </div>
);

const Dashboard = () => {
  const rows = [
    {id:1, name:'Alpha', status:'Active', users:120},
    {id:2, name:'Beta', status:'Paused', users:42},
    {id:3, name:'Gamma', status:'Active', users:312},
  ];
  return (
    <main className="dashboard-main">
      <section className="cards" aria-label="Key stats">
        <StatCard title="Users" value="4,120" sub="Total users (30d)" />
        <StatCard title="Revenue" value="$12,300" sub="Net (30d)" />
        <StatCard title="Uptime" value="99.97%" sub="Service level" />
      </section>

      <section style={{padding:20}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <h3 className="headline">Recent Projects</h3>
          <div className="muted">Updated just now</div>
        </div>
        <table className="table" role="table" aria-label="Projects table">
          <thead>
            <tr><th>Project</th><th>Status</th><th>Users</th></tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td style={{color:'#fff'}}>{r.name}</td>
                <td className="muted">{r.status}</td>
                <td className="muted">{r.users}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
};

export default Dashboard;
