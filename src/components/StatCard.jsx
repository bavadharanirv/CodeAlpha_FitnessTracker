import React from 'react';
export default function StatCard({ label, value, unit, icon: Icon, tone, note }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={21} /></div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{Number(value).toLocaleString()}<span>{unit}</span></div>
      <div className="stat-note">{note}</div>
    </article>
  );
}
