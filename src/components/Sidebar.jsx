import React from 'react';
import { Dumbbell, X } from 'lucide-react';

export default function Sidebar({ items, activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Dumbbell size={22} /></div>
        <div><strong>fittrack</strong><small>YOUR FITNESS SPACE</small></div>
      </div>
      <div className="side-label">MENU</div>
      <nav className="nav-list">
        {items.map(({ id, label, icon: Icon }) => (
          <button key={id} className={`nav-link ${activePage === id ? 'active' : ''}`} onClick={() => onNavigate(id)}>
            <Icon size={19} strokeWidth={2} /><span>{label}</span>
            {activePage === id && <i />}
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="motivation-card">
          <div className="motivation-icon">✦</div>
          <strong>Keep showing up!</strong>
          <p>Consistency is the key to progress. Every move counts.</p>
        </div>
        <div className="sidebar-copy">© 2026 FitTrack</div>
      </div>
    </aside>
  );
}
