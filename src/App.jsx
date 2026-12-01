import React, { useEffect, useMemo, useState } from 'react';
import { Activity, CalendarDays, LayoutDashboard, PlusCircle, TrendingUp } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ActivityForm from './components/ActivityForm';
import ActivityHistory from './components/ActivityHistory';
import WeeklyProgress from './components/WeeklyProgress';

const STORAGE_KEY = 'fittrack-activities-v1';
const today = () => new Date().toISOString().slice(0, 10);

const starterActivities = [
  { id: 'sample-1', date: today(), type: 'Walking', duration: 32, steps: 4200, calories: 165 },
  { id: 'sample-2', date: today(), type: 'Cycling', duration: 25, steps: 900, calories: 210 },
];

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [activities, setActivities] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === null ? starterActivities : JSON.parse(saved);
    } catch {
      return [];
    }
  });
  const [editingActivity, setEditingActivity] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
  }, [activities]);

  const todayStats = useMemo(() => {
    const todays = activities.filter(item => item.date === today());
    return {
      steps: todays.reduce((sum, item) => sum + Number(item.steps || 0), 0),
      calories: todays.reduce((sum, item) => sum + Number(item.calories || 0), 0),
      duration: todays.reduce((sum, item) => sum + Number(item.duration || 0), 0),
      workouts: todays.length,
    };
  }, [activities]);

  const saveActivity = (activity) => {
    if (editingActivity) {
      setActivities(current => current.map(item => item.id === editingActivity.id ? { ...activity, id: editingActivity.id } : item));
      setEditingActivity(null);
    } else {
      setActivities(current => [{ ...activity, id: crypto.randomUUID?.() || String(Date.now()) }, ...current]);
    }
    setPage('history');
  };

  const editActivity = (activity) => {
    setEditingActivity(activity);
    setPage('add');
  };

  const deleteActivity = (id) => {
    if (window.confirm('Delete this activity? This cannot be undone.')) {
      setActivities(current => current.filter(item => item.id !== id));
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'add', label: 'Add Activity', icon: PlusCircle },
    { id: 'history', label: 'Activity History', icon: CalendarDays },
    { id: 'weekly', label: 'Weekly Progress', icon: TrendingUp },
  ];

  const titles = {
    dashboard: ['Dashboard', 'Here’s your fitness overview for today.'],
    add: [editingActivity ? 'Edit Activity' : 'Add Activity', 'Log your workout and keep your progress moving.'],
    history: ['Activity History', 'Review and manage your recorded workouts.'],
    weekly: ['Weekly Progress', 'See how your activity adds up over the last seven days.'],
  };

  return (
    <div className="app-shell">
      <Sidebar items={navItems} activePage={page} onNavigate={(id) => { setEditingActivity(null); setPage(id); }} />
      <main className="main-area">
        <Navbar title={titles[page][0]} subtitle={titles[page][1]} />
        <div className="page-content">
          {page === 'dashboard' && <Dashboard stats={todayStats} activities={activities} onNavigate={setPage} />}
          {page === 'add' && <ActivityForm key={editingActivity?.id || 'new'} initialData={editingActivity} onSave={saveActivity} onCancel={() => { setEditingActivity(null); setPage('history'); }} />}
          {page === 'history' && <ActivityHistory activities={activities} onEdit={editActivity} onDelete={deleteActivity} />}
          {page === 'weekly' && <WeeklyProgress activities={activities} />}
        </div>
        <footer className="footer"><Activity size={14} /> FitTrack <span>·</span> Small steps. Stronger you.</footer>
      </main>
    </div>
  );
}
