import React from 'react';
import { useMemo } from 'react';
import { Flame, Footprints, Clock3 } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import StatCard from './StatCard';

const buildDays = () => Array.from({ length: 7 }, (_, index) => {
  const date = new Date(); date.setHours(0,0,0,0); date.setDate(date.getDate() - (6 - index));
  return { date: date.toISOString().slice(0,10), day: date.toLocaleDateString('en-US', { weekday: 'short' }) };
});
export default function WeeklyProgress({ activities }) {
  const data = useMemo(() => buildDays().map(day => {
    const entries = activities.filter(item => item.date === day.date);
    return {
      ...day,
      steps: entries.reduce((sum, item) => sum + Number(item.steps || 0), 0),
      calories: entries.reduce((sum, item) => sum + Number(item.calories || 0), 0),
      duration: entries.reduce((sum, item) => sum + Number(item.duration || 0), 0),
    };
  }), [activities]);
  const totals = data.reduce((acc, day) => ({ steps: acc.steps + day.steps, calories: acc.calories + day.calories, duration: acc.duration + day.duration }), { steps: 0, calories: 0, duration: 0 });
  return <>
    <section className="stats-grid weekly-stats">
      <StatCard label="Weekly Steps" value={totals.steps} unit="steps" icon={Footprints} tone="green" note="Across the last 7 days"/>
      <StatCard label="Calories Burned" value={totals.calories} unit="kcal" icon={Flame} tone="orange" note="Your weekly total"/>
      <StatCard label="Workout Time" value={totals.duration} unit="min" icon={Clock3} tone="blue" note="Time invested in yourself"/>
    </section>
    <section className="charts-grid">
      <article className="panel large-chart"><div className="panel-heading"><div><h3>Daily steps</h3><p>Step count over the last seven days</p></div><span className="chart-legend"><i/> Steps</span></div><div className="chart-wrap tall"><ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 12, right: 8, left: -16, bottom: 0 }}><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="#edf1ef"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#89948f', fontSize: 12 }}/><YAxis axisLine={false} tickLine={false} tick={{ fill: '#89948f', fontSize: 11 }}/><Tooltip formatter={v => [`${Number(v).toLocaleString()} steps`, 'Steps']}/><Bar dataKey="steps" fill="#22a477" radius={[6,6,0,0]} maxBarSize={42}/></BarChart></ResponsiveContainer></div></article>
      <article className="panel large-chart"><div className="panel-heading"><div><h3>Calories burned</h3><p>Daily calorie activity</p></div><span className="chart-legend orange-legend"><i/> Calories</span></div><div className="chart-wrap tall"><ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 12, right: 8, left: -16, bottom: 0 }}><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="#edf1ef"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#89948f', fontSize: 12 }}/><YAxis axisLine={false} tickLine={false} tick={{ fill: '#89948f', fontSize: 11 }}/><Tooltip formatter={v => [`${v} kcal`, 'Calories']}/><Bar dataKey="calories" fill="#f4a34c" radius={[6,6,0,0]} maxBarSize={42}/></BarChart></ResponsiveContainer></div></article>
    </section>
    <article className="panel weekly-table-panel"><div className="panel-heading"><div><h3>Weekly breakdown</h3><p>A closer look at each day</p></div></div><div className="table-scroll"><table className="activity-table"><thead><tr><th>DAY</th><th>STEPS</th><th>CALORIES</th><th>WORKOUT TIME</th></tr></thead><tbody>{data.map(day => <tr key={day.date}><td><strong>{day.day}</strong><small className="muted-date">{new Date(`${day.date}T00:00:00`).toLocaleDateString('en-US',{month:'short',day:'numeric'})}</small></td><td>{day.steps.toLocaleString()}</td><td>{day.calories.toLocaleString()} kcal</td><td>{day.duration} min</td></tr>)}</tbody></table></div></article>
  </>;
}
