import React from 'react';
import { useMemo } from 'react';
import { Flame, Footprints, Clock3, Dumbbell, ArrowRight, Plus } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import StatCard from './StatCard';

const dateKey = (date) => date.toISOString().slice(0, 10);
const lastSeven = () => Array.from({ length: 7 }, (_, index) => {
  const date = new Date(); date.setDate(date.getDate() - (6 - index));
  return { date: dateKey(date), day: date.toLocaleDateString('en-US', { weekday: 'short' }) };
});

export default function Dashboard({ stats, activities, onNavigate }) {
  const chartData = useMemo(() => lastSeven().map(day => {
    const items = activities.filter(item => item.date === day.date);
    return { day: day.day, steps: items.reduce((sum, item) => sum + Number(item.steps), 0) };
  }), [activities]);
  const recent = activities.slice(0, 4);
  const goal = 10000;
  const progress = Math.min(100, Math.round(stats.steps / goal * 100));

  return (
    <>
      <section className="welcome-banner">
        <div><span className="banner-tag">YOUR DAILY JOURNEY</span><h2>Make today <em>count.</em></h2><p>Every step takes you closer to a healthier you.</p>
          <button className="primary-button banner-button" onClick={() => onNavigate('add')}><Plus size={17} /> Log an activity</button>
        </div>
        <div className="banner-art"><div className="art-circle"><Footprints size={74} strokeWidth={1.3} /></div><div className="art-caption">MOVE MORE. FEEL BETTER.</div></div>
      </section>

      <div className="section-heading"><div><h2>Today at a glance</h2><p>Your activity summary for today</p></div><span className="date-label">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</span></div>
      <section className="stats-grid">
        <StatCard label="Total Steps" value={stats.steps} unit="steps" icon={Footprints} tone="green" note="Daily goal: 10,000 steps" />
        <StatCard label="Calories Burned" value={stats.calories} unit="kcal" icon={Flame} tone="orange" note="Keep your energy up" />
        <StatCard label="Workout Time" value={stats.duration} unit="min" icon={Clock3} tone="blue" note="Time well spent" />
        <StatCard label="Activities" value={stats.workouts} unit="workouts" icon={Dumbbell} tone="purple" note="Sessions completed today" />
      </section>

      <section className="dashboard-grid">
        <article className="panel progress-panel">
          <div className="panel-heading"><div><h3>Daily step goal</h3><p>You’re making great progress</p></div><span className="goal-badge">10K GOAL</span></div>
          <div className="goal-number">{stats.steps.toLocaleString()} <span>/ 10,000 steps</span></div>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
          <div className="progress-meta"><strong>{progress}% completed</strong><span>{Math.max(0, goal - stats.steps).toLocaleString()} steps to go</span></div>
          <div className="goal-tip">✦ &nbsp;A little movement today makes a big difference tomorrow.</div>
        </article>
        <article className="panel chart-panel">
          <div className="panel-heading"><div><h3>Steps activity</h3><p>Your last 7 days</p></div><span className="chart-legend"><i /> Steps</span></div>
          <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}><defs><linearGradient id="stepsGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#25a879" stopOpacity={0.24}/><stop offset="95%" stopColor="#25a879" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="#edf1ef"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#89948f', fontSize: 11 }}/><Tooltip formatter={(value) => [`${Number(value).toLocaleString()} steps`, 'Steps']} contentStyle={{ border: '1px solid #edf1ef', borderRadius: 12, fontSize: 12 }}/><Area type="monotone" dataKey="steps" stroke="#20a477" strokeWidth={2.5} fill="url(#stepsGradient)" /></AreaChart></ResponsiveContainer></div>
        </article>
      </section>

      <section className="panel recent-panel">
        <div className="panel-heading"><div><h3>Recent activities</h3><p>Your latest fitness sessions</p></div><button className="text-button" onClick={() => onNavigate('history')}>View all <ArrowRight size={15}/></button></div>
        {recent.length ? <div className="recent-list">{recent.map(item => <div className="recent-row" key={item.id}><div className="activity-symbol"><Dumbbell size={18}/></div><div className="recent-name"><strong>{item.type}</strong><small>{new Date(`${item.date}T00:00:00`).toLocaleDateString()}</small></div><div className="recent-metric">{item.duration} min</div><div className="recent-metric">{Number(item.calories).toLocaleString()} kcal</div></div>)}</div> : <div className="empty-state">No activities yet. Add your first workout to get started.</div>}
      </section>
    </>
  );
}
