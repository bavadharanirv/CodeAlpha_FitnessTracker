import React from 'react';
import { Bell, Search } from 'lucide-react';

export default function Navbar({ title, subtitle }) {
  return (
    <header className="topbar">
      <div><div className="eyebrow">FITNESS OVERVIEW</div><h1>{title}</h1><p>{subtitle}</p></div>
      <div className="topbar-actions">
        <div className="today-pill"><span className="live-dot" /> Today</div>
        <button className="icon-button" aria-label="Notifications"><Bell size={19} /></button>
        <div className="avatar">F</div>
      </div>
    </header>
  );
}
