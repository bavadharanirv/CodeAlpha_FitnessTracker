import React from 'react';
import { useMemo, useState } from 'react';
import { Search, Pencil, Trash2, Dumbbell, Footprints, Flame, Clock3 } from 'lucide-react';

export default function ActivityHistory({ activities, onEdit, onDelete }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const filtered = useMemo(() => activities.filter(item => (filter === 'All' || item.type === filter) && `${item.type} ${item.date}`.toLowerCase().includes(search.toLowerCase())), [activities, filter, search]);
  const types = ['All', ...new Set(activities.map(item => item.type))];

  return <section className="panel history-panel">
    <div className="panel-heading"><div><h3>All activities</h3><p>{activities.length} {activities.length === 1 ? 'activity' : 'activities'} recorded</p></div><span className="count-badge">{activities.length} TOTAL</span></div>
    <div className="history-tools"><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search activities..." /></div><select className="filter-select" value={filter} onChange={e => setFilter(e.target.value)}>{types.map(type => <option key={type}>{type}</option>)}</select></div>
    {filtered.length ? <div className="table-scroll"><table className="activity-table"><thead><tr><th>ACTIVITY</th><th>DATE</th><th>DURATION</th><th>STEPS</th><th>CALORIES</th><th>ACTIONS</th></tr></thead><tbody>{filtered.map(item => <tr key={item.id}><td><div className="table-activity"><span className="activity-symbol"><Dumbbell size={17}/></span><strong>{item.type}</strong></div></td><td>{new Date(`${item.date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td><td><Clock3 size={14}/>{item.duration} min</td><td><Footprints size={14}/>{Number(item.steps).toLocaleString()}</td><td><Flame size={14}/>{Number(item.calories).toLocaleString()} kcal</td><td><div className="table-actions"><button aria-label="Edit activity" className="action-button edit" onClick={() => onEdit(item)}><Pencil size={16}/></button><button aria-label="Delete activity" className="action-button delete" onClick={() => onDelete(item.id)}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div> : <div className="empty-state">{activities.length ? 'No activities match your search.' : 'No activities recorded yet. Add an activity to see it here.'}</div>}
  </section>;
}
